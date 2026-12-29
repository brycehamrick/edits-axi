import { AxiError } from 'axi-sdk-js';
import { AUTOMATION_SETUP_HINT, redact } from '../lib/env.js';
import { saveMediaArtifact } from '../lib/media-cache.js';
function parseMaybeJson(text) {
    const trimmed = text.trim();
    if (!trimmed)
        return null;
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
        try {
            return JSON.parse(trimmed);
        }
        catch {
            return text;
        }
    }
    return text;
}
function extractErrorMessage(result, token) {
    const parts = [];
    for (const block of result.content ?? []) {
        if (block.type === 'text' && block.text) {
            const parsed = parseMaybeJson(block.text);
            if (parsed && typeof parsed === 'object' && 'error' in parsed) {
                parts.push(String(parsed.error));
            }
            else {
                parts.push(block.text.trim());
            }
        }
    }
    const msg = parts.join('; ') || 'Edits MCP tool returned an error.';
    return redact(msg, token);
}
/**
 * Stateless JSON-RPC 2.0 client for the Edits by Meta desktop MCP server.
 *
 * Each CLI invocation performs a direct HTTP POST without an `initialize`
 * handshake or session ID — matching the verified stateless server behavior
 * and avoiding harness MCP connection-check blips.
 */
export class EditsMcpClient {
    config;
    fetchImpl;
    timeoutMs;
    nextId = 1;
    constructor(config, options = {}) {
        this.config = config;
        this.fetchImpl = options.fetchImpl ?? fetch;
        this.timeoutMs = options.timeoutMs ?? 60_000;
    }
    async rpc(method, params = {}) {
        const id = this.nextId++;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), this.timeoutMs);
        let res;
        try {
            res = await this.fetchImpl(this.config.url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json, text/event-stream',
                    Authorization: `Bearer ${this.config.token}`,
                },
                body: JSON.stringify({
                    jsonrpc: '2.0',
                    id,
                    method,
                    params,
                }),
                signal: controller.signal,
            });
        }
        catch (err) {
            const rawMsg = err instanceof Error ? err.message : String(err);
            const safeMsg = redact(rawMsg, this.config.token);
            if (err instanceof Error && err.name === 'AbortError') {
                throw new AxiError(`Request to Edits MCP timed out after ${this.timeoutMs}ms (${this.config.url}).`, 'NETWORK_ERROR', ['Confirm the Edits app is responsive and not blocked by a modal dialog.']);
            }
            throw new AxiError(`Could not reach Edits MCP at ${this.config.url}: ${safeMsg}`, 'NETWORK_ERROR', [
                AUTOMATION_SETUP_HINT,
                'Verify the Edits desktop app is running and listening on the configured port.',
            ]);
        }
        finally {
            clearTimeout(timer);
        }
        if (res.status === 401 || res.status === 403) {
            throw new AxiError(`Edits MCP rejected authentication (HTTP ${res.status}).`, 'AUTH_ERROR', [
                AUTOMATION_SETUP_HINT,
                'Verify EDITS_MCP_TOKEN matches the token shown in Edits -> Settings -> Automation.',
            ]);
        }
        if (!res.ok) {
            const body = redact(await res.text().catch(() => ''), this.config.token);
            throw new AxiError(`Edits MCP returned HTTP ${res.status}${body ? `: ${body.slice(0, 300)}` : ''}`, res.status >= 500 ? 'NETWORK_ERROR' : 'API_ERROR');
        }
        const rawText = await res.text();
        let payload;
        try {
            payload = JSON.parse(rawText);
        }
        catch {
            const dataLine = rawText.split(/\r?\n/).find((l) => l.startsWith('data:'));
            if (dataLine) {
                payload = JSON.parse(dataLine.slice(5).trim());
            }
            else {
                throw new AxiError(`Unexpected non-JSON response from Edits MCP: ${redact(rawText.slice(0, 200), this.config.token)}`, 'API_ERROR');
            }
        }
        if (payload.error) {
            throw new AxiError(`MCP error ${payload.error.code}: ${redact(payload.error.message, this.config.token)}`, payload.error.code === -32601 ? 'NOT_FOUND' : 'API_ERROR');
        }
        if (payload.result === undefined) {
            throw new AxiError('Edits MCP returned an empty JSON-RPC result.', 'API_ERROR');
        }
        return payload.result;
    }
    async listTools() {
        return this.rpc('tools/list', {});
    }
    async listResources() {
        return this.rpc('resources/list', {});
    }
    async readResource(uri) {
        return this.rpc('resources/read', { uri });
    }
    async callToolRaw(name, args = {}) {
        const result = await this.rpc('tools/call', {
            name,
            arguments: args,
        });
        if (result.isError) {
            const message = extractErrorMessage(result, this.config.token);
            const isUnknown = /unknown tool/i.test(message);
            throw new AxiError(message, isUnknown ? 'NOT_FOUND' : 'API_ERROR', isUnknown
                ? [
                    'The Edits tool set follows the active screen (home vs editor).',
                    'Open a project in Edits if this tool requires the editor screen.',
                ]
                : undefined);
        }
        return result;
    }
    /**
     * Calls an MCP tool and normalizes its response for token-efficient output:
     * - JSON text blocks are parsed into structured objects
     * - Base64 image/binary blocks are written to the TTL-managed temp cache so
     *   context is never flooded with base64 blobs.
     */
    async callTool(name, args = {}, options = {}) {
        const result = await this.callToolRaw(name, args);
        const saveMedia = options.saveMedia ?? true;
        const blocks = result.content ?? [];
        const textValues = [];
        const artifacts = [];
        for (const block of blocks) {
            if (block.type === 'text' && typeof block.text === 'string') {
                textValues.push(parseMaybeJson(block.text));
            }
            else if (saveMedia &&
                (block.type === 'image' || block.type === 'audio' || block.type === 'blob') &&
                typeof block.data === 'string' &&
                block.mimeType) {
                artifacts.push(saveMediaArtifact(block.data, block.mimeType, {
                    dir: this.config.mediaDir,
                    prefix: name,
                    ttlHours: this.config.mediaTtlHours,
                }));
            }
            else if (block.type === 'resource' && block.uri) {
                textValues.push({ resource: block.uri });
            }
        }
        let data;
        if (result.structuredContent !== undefined) {
            data = result.structuredContent;
        }
        else if (textValues.length === 1) {
            data = textValues[0];
        }
        else if (textValues.length > 1) {
            data = textValues;
        }
        else {
            data = { ok: true };
        }
        const out = { tool: name, data };
        if (artifacts.length > 0) {
            out.artifacts = artifacts;
        }
        return out;
    }
}

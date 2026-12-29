import { type EditsConfig } from '../lib/env.js';
import { type SavedMediaArtifact } from '../lib/media-cache.js';
export interface McpContentBlock {
    type: string;
    text?: string;
    data?: string;
    mimeType?: string;
    uri?: string;
}
export interface McpToolCallResult {
    content?: McpContentBlock[];
    isError?: boolean;
    structuredContent?: unknown;
}
export interface McpResourceItem {
    uri: string;
    name: string;
    title?: string;
    description?: string;
    mimeType?: string;
}
export interface NormalizedToolOutput {
    tool: string;
    data: unknown;
    artifacts?: SavedMediaArtifact[];
}
export interface McpClientOptions {
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
}
/**
 * Stateless JSON-RPC 2.0 client for the Edits by Meta desktop MCP server.
 *
 * Each CLI invocation performs a direct HTTP POST without an `initialize`
 * handshake or session ID — matching the verified stateless server behavior
 * and avoiding harness MCP connection-check blips.
 */
export declare class EditsMcpClient {
    private readonly config;
    private readonly fetchImpl;
    private readonly timeoutMs;
    private nextId;
    constructor(config: EditsConfig, options?: McpClientOptions);
    private rpc;
    listTools(): Promise<{
        tools: Array<{
            name: string;
            description?: string;
            inputSchema?: unknown;
        }>;
    }>;
    listResources(): Promise<{
        resources: McpResourceItem[];
    }>;
    readResource(uri: string): Promise<{
        contents: McpContentBlock[];
    }>;
    callToolRaw(name: string, args?: Record<string, unknown>): Promise<McpToolCallResult>;
    /**
     * Calls an MCP tool and normalizes its response for token-efficient output:
     * - JSON text blocks are parsed into structured objects
     * - Base64 image/binary blocks are written to the TTL-managed temp cache so
     *   context is never flooded with base64 blobs.
     */
    callTool(name: string, args?: Record<string, unknown>, options?: {
        saveMedia?: boolean;
    }): Promise<NormalizedToolOutput>;
}

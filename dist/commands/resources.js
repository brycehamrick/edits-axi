import { AxiError } from 'axi-sdk-js';
import { MCP_RESOURCES } from '../data/tools.js';
import { extractGlobalFlags } from '../lib/args.js';
import { normalizeForToon, stableRows } from '../lib/toon.js';
import { createClient } from './shared.js';
export const RESOURCES_HELP = [
    'edits-axi resources — read MCP resources from Edits',
    '',
    'Usage:',
    '  edits-axi resources list [--json]',
    '  edits-axi resources read <uri> [--json]',
    '',
    'Known URIs:',
    ...MCP_RESOURCES.map((r) => `  ${r.uri.padEnd(28)} [${r.scope}] ${r.desc}`),
].join('\n');
export async function resourcesCommand(args, ctx) {
    const globals = extractGlobalFlags(args);
    const sub = globals.rest[0];
    if (!sub || globals.help) {
        return RESOURCES_HELP;
    }
    const client = createClient(ctx);
    if (sub === 'list') {
        const res = await client.listResources();
        if (globals.json)
            return JSON.stringify(res, null, 2);
        return {
            resources: stableRows(res.resources.map((r) => ({
                uri: r.uri,
                name: r.name,
                mimeType: r.mimeType ?? null,
                description: r.description ?? null,
            }))),
            help: ['edits-axi resources read metapilot://app-state', 'edits-axi resources read metapilot://overview'],
        };
    }
    if (sub === 'read') {
        const uri = globals.rest[1];
        if (!uri) {
            throw new AxiError('Missing resource URI for edits-axi resources read <uri>.', 'VALIDATION_ERROR', ['Run edits-axi resources list to see available URIs.']);
        }
        const res = await client.readResource(uri);
        if (globals.json)
            return JSON.stringify(res, null, 2);
        const first = res.contents[0];
        if (!first)
            return { uri, data: null };
        if (first.text) {
            try {
                return { uri, data: normalizeForToon(JSON.parse(first.text)) };
            }
            catch {
                return { uri, text: first.text };
            }
        }
        return { uri, contents: normalizeForToon(res.contents) };
    }
    throw new AxiError(`Unknown resources subcommand "${sub}". Expected "list" or "read".`, 'VALIDATION_ERROR', ['Run edits-axi resources --help for usage.']);
}

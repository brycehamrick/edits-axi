import { AxiError } from 'axi-sdk-js';
import { findTool } from '../data/tools.js';
import { extractGlobalFlags } from '../lib/args.js';
import { normalizeForToon, stableRows } from '../lib/toon.js';
import { createClient, runToolCommand } from './shared.js';
export const RAW_HELP = [
    'edits-axi raw — direct escape hatch for any Edits MCP tool',
    '',
    'Usage:',
    '  edits-axi raw list-tools [--json] [--full]',
    '  edits-axi raw <toolName> [--params \'{...}\'] [--json] [--full] [--confirm]',
    '',
    'Use this when calling a newly added MetaPilot/Edits tool not yet in the',
    'generated registry, or when you already have an exact MCP tool name.',
].join('\n');
export async function rawCommand(args, ctx) {
    const globals = extractGlobalFlags(args);
    const sub = globals.rest[0];
    if (!sub || (globals.help && !sub)) {
        return RAW_HELP;
    }
    if (sub === 'list-tools') {
        const client = createClient(ctx);
        const res = await client.listTools();
        if (globals.json)
            return JSON.stringify(res, null, 2);
        const rows = res.tools.map((t) => ({
            name: t.name,
            description: (t.description ?? '').slice(0, 100),
        }));
        const shown = globals.full ? rows : rows.slice(0, 50);
        return {
            total: rows.length,
            tools: stableRows(shown),
            ...(globals.full || rows.length <= 50
                ? {}
                : { truncated: `${rows.length - 50} more (pass --full to see all)` }),
            help: ['edits-axi --help', 'edits-axi raw <toolName> --params \'{...}\''],
        };
    }
    // If the tool is in our registry, delegate so flags/validation/confirm all work.
    const known = findTool(null, sub);
    if (known && globals.paramsJson === undefined && globals.rest.length > 1) {
        return runToolCommand(known, args.slice(1), ctx);
    }
    if (known && globals.help) {
        return runToolCommand(known, args.slice(1), ctx);
    }
    let mcpArgs = {};
    if (globals.paramsJson !== undefined) {
        try {
            const parsed = JSON.parse(globals.paramsJson);
            if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
                throw new Error('not object');
            }
            mcpArgs = parsed;
        }
        catch {
            throw new AxiError('Flag --params must be a valid JSON object.', 'VALIDATION_ERROR');
        }
    }
    else if (globals.rest.length > 1) {
        throw new AxiError('Pass raw tool arguments as --params \'{...}\'.', 'VALIDATION_ERROR', [`Example: edits-axi raw ${sub} --params '{}'`]);
    }
    if (known?.destructive && !globals.confirm && !globals.dryRun) {
        throw new AxiError(`Tool ${known.name} is destructive and requires --confirm.`, 'VALIDATION_ERROR');
    }
    if (globals.dryRun) {
        mcpArgs.dryRun = true;
    }
    const client = createClient(ctx);
    if (globals.json) {
        const raw = await client.callToolRaw(sub, mcpArgs);
        return JSON.stringify(raw, null, 2);
    }
    const normalized = await client.callTool(sub, mcpArgs, { saveMedia: true });
    return {
        tool: sub,
        data: normalizeForToon(normalized.data),
        ...(normalized.artifacts ? { artifacts: stableRows(normalized.artifacts.map((a) => ({ ...a }))) } : {}),
    };
}

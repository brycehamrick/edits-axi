import { AxiError } from 'axi-sdk-js';
import { EditsMcpClient } from '../api/mcp-client.js';
import { TOOLS_BY_CATEGORY } from '../data/tools.js';
import { parseToolArgs } from '../lib/args.js';
import { resolveConfig } from '../lib/env.js';
import { normalizeForToon, stableRows } from '../lib/toon.js';
export function createClient(ctx) {
    const cfg = resolveConfig();
    return new EditsMcpClient(cfg, { fetchImpl: ctx?.fetchImpl });
}
export function formatToolHelp(tool) {
    const lines = [];
    lines.push(`edits-axi ${tool.category} ${tool.cmd}  (MCP: ${tool.name})`);
    lines.push('');
    lines.push(tool.desc);
    if (tool.deprecated) {
        lines.push('');
        lines.push(`DEPRECATED: ${tool.deprecated}`);
    }
    if (tool.destructive) {
        lines.push('');
        lines.push('NOTE: Destructive/irreversible action — requires --confirm.');
    }
    if (tool.dryRun) {
        lines.push('NOTE: Supports --dry-run to preview without mutating.');
    }
    lines.push('');
    if (tool.params.length === 0) {
        lines.push('Parameters: none');
    }
    else {
        lines.push('Parameters:');
        for (const p of tool.params) {
            const req = p.required ? ' (required)' : '';
            const enumTxt = p.enum ? ` [${p.enum.join('|')}]` : '';
            const desc = p.desc ? ` — ${p.desc}` : '';
            lines.push(`  --${p.flag} <${p.type}>${req}${enumTxt}${desc}`);
        }
    }
    lines.push('');
    lines.push('Common flags:');
    lines.push('  --params <json>  Pass MCP arguments as a JSON object');
    lines.push('  --json           Print raw MCP JSON response (no TOON compaction)');
    lines.push('  --full           Do not truncate long lists');
    if (tool.destructive)
        lines.push('  --confirm        Confirm destructive action');
    if (tool.dryRun)
        lines.push('  --dry-run        Preview changes without applying');
    return lines.join('\n');
}
export function formatCategoryHelp(category) {
    const list = TOOLS_BY_CATEGORY.get(category) ?? [];
    const lines = [];
    lines.push(`edits-axi ${category} — ${list.length} tools`);
    lines.push('');
    lines.push('Usage:');
    lines.push(`  edits-axi ${category} <tool> [flags] [--json] [--full]`);
    lines.push(`  edits-axi ${category} <tool> --help`);
    lines.push('');
    lines.push('Tools:');
    const sorted = [...list].sort((a, b) => a.cmd.localeCompare(b.cmd));
    for (const t of sorted) {
        const badges = [];
        if (t.destructive)
            badges.push('confirm');
        if (t.dryRun)
            badges.push('dry-run');
        if (t.deprecated)
            badges.push('deprecated');
        const suffix = badges.length ? ` [${badges.join(', ')}]` : '';
        const shortDesc = t.desc.length > 76 ? `${t.desc.slice(0, 73)}...` : t.desc;
        lines.push(`  ${t.cmd.padEnd(32)} ${shortDesc}${suffix}`);
    }
    return lines.join('\n');
}
export async function runToolCommand(tool, argv, ctx) {
    const parsed = parseToolArgs(tool, argv);
    if (parsed.help) {
        return formatToolHelp(tool);
    }
    const client = createClient(ctx);
    if (parsed.json) {
        const raw = await client.callToolRaw(tool.name, parsed.args);
        return JSON.stringify(raw, null, 2);
    }
    const normalized = await client.callTool(tool.name, parsed.args, { saveMedia: true });
    const payload = normalizeForToon(normalized.data);
    const out = {
        tool: tool.name,
    };
    if (tool.deprecated) {
        out.warning = `DEPRECATED: ${tool.deprecated}`;
    }
    if (payload !== null && typeof payload === 'object' && !Array.isArray(payload)) {
        const rec = payload;
        if (!parsed.full) {
            for (const [k, v] of Object.entries(rec)) {
                if (Array.isArray(v) && v.length > 50) {
                    out[k] = v.slice(0, 50);
                    out[`${k}_truncated`] = `${v.length - 50} more (pass --full to see all)`;
                }
                else {
                    out[k] = v;
                }
            }
        }
        else {
            Object.assign(out, rec);
        }
    }
    else if (Array.isArray(payload)) {
        const rows = parsed.full ? payload : payload.slice(0, 50);
        out.items = rows;
        if (!parsed.full && payload.length > 50) {
            out.truncated = `${payload.length - 50} more (pass --full to see all)`;
        }
    }
    else {
        out.result = payload;
    }
    if (normalized.artifacts && normalized.artifacts.length > 0) {
        out.artifacts = stableRows(normalized.artifacts.map((a) => ({ path: a.path, mimeType: a.mimeType, bytes: a.bytes })));
        out.help = ['edits-axi cache status', 'edits-axi cache clean'];
    }
    else {
        out.help = [`edits-axi ${tool.category} --help`, 'edits-axi inspection state'];
    }
    return out;
}
export function unknownToolError(category, name) {
    return new AxiError(`Unknown tool "${name}" in category "${category}".`, 'NOT_FOUND', [
        `Run edits-axi ${category} --help to list all tools in this category.`,
        `Or call edits-axi raw ${name} if it is a newly added Edits MCP tool.`,
    ]);
}

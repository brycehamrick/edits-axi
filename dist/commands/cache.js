import { AxiError } from 'axi-sdk-js';
import { extractGlobalFlags } from '../lib/args.js';
import { resolveMediaDir, resolveMediaTtlHours } from '../lib/env.js';
import { gcMediaCache, getMediaCacheStats } from '../lib/media-cache.js';
export const CACHE_HELP = [
    'edits-axi cache — inspect or garbage-collect temporary captured media files',
    '',
    'Usage:',
    '  edits-axi cache status [--json]',
    '  edits-axi cache clean [--older-than <hours>] [--all] [--json]',
    '',
    'Captured frames/sheets from tools like captureFrame or previewVideo are',
    'saved to a temp directory instead of flooding context with base64. Expired',
    'files are automatically garbage-collected on every write (default TTL: 24h).',
].join('\n');
export async function cacheCommand(args) {
    const globals = extractGlobalFlags(args);
    const sub = globals.rest[0] || 'status';
    if (globals.help || sub === '--help') {
        return CACHE_HELP;
    }
    const dir = resolveMediaDir();
    const defaultTtl = resolveMediaTtlHours();
    if (sub === 'status') {
        const stats = getMediaCacheStats(dir);
        const out = { ...stats, ttlHours: defaultTtl, help: ['edits-axi cache clean --all'] };
        return globals.json ? JSON.stringify(out, null, 2) : out;
    }
    if (sub === 'clean') {
        let ttlHours = defaultTtl;
        const rest = globals.rest.slice(1);
        for (let i = 0; i < rest.length; i++) {
            const tok = rest[i];
            if (tok === '--all') {
                ttlHours = 0;
            }
            else if (tok === '--older-than') {
                const val = rest[i + 1];
                const num = Number(val);
                if (val === undefined || !Number.isFinite(num) || num < 0) {
                    throw new AxiError('--older-than requires a non-negative number of hours.', 'VALIDATION_ERROR');
                }
                ttlHours = num;
                i++;
            }
            else if (tok.startsWith('--older-than=')) {
                const num = Number(tok.slice('--older-than='.length));
                if (!Number.isFinite(num) || num < 0) {
                    throw new AxiError('--older-than requires a non-negative number of hours.', 'VALIDATION_ERROR');
                }
                ttlHours = num;
            }
            else {
                throw new AxiError(`Unknown flag "${tok}" for edits-axi cache clean.`, 'VALIDATION_ERROR');
            }
        }
        const result = gcMediaCache(dir, { ttlHours });
        return globals.json ? JSON.stringify(result, null, 2) : { ...result };
    }
    throw new AxiError(`Unknown cache subcommand "${sub}". Expected "status" or "clean".`, 'VALIDATION_ERROR', ['Run edits-axi cache --help for usage.']);
}

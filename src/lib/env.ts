import { existsSync, readFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { AxiError } from 'axi-sdk-js';

export const DEFAULT_EDITS_MCP_URL = 'http://127.0.0.1:19501/mcp';
export const DEFAULT_MEDIA_TTL_HOURS = 24;

export interface EditsConfig {
  url: string;
  token: string;
  mediaDir: string;
  mediaTtlHours: number;
}

export const AUTOMATION_SETUP_HINT =
  'In Edits Desktop, open Settings -> Automation, select "Enable Automation Server", and set EDITS_MCP_URL and EDITS_MCP_TOKEN from the values shown there.';

/**
 * Loads a simple KEY=VALUE .env file from cwd if present without overwriting
 * variables already set in process.env.
 */
export function loadDotEnv(cwd: string = process.cwd()): void {
  const envPath = path.join(cwd, '.env');
  if (!existsSync(envPath)) return;
  let content: string;
  try {
    content = readFileSync(envPath, 'utf8');
  } catch {
    return;
  }
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    if (!key || process.env[key] !== undefined) continue;
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('\x22') && val.endsWith('\x22')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    process.env[key] = val;
  }
}

export function validateMcpUrl(rawUrl: string): string {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new AxiError(
      `Invalid EDITS_MCP_URL: "${rawUrl}" is not a valid URL.`,
      'VALIDATION_ERROR',
      [
        `Use a URL like ${DEFAULT_EDITS_MCP_URL}`,
        AUTOMATION_SETUP_HINT,
      ],
    );
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new AxiError(
      `Invalid EDITS_MCP_URL protocol "${parsed.protocol}". Expected http: or https:.`,
      'VALIDATION_ERROR',
      [`Use a URL like ${DEFAULT_EDITS_MCP_URL}`],
    );
  }
  if (parsed.username || parsed.password) {
    throw new AxiError(
      'EDITS_MCP_URL must not contain embedded credentials.',
      'VALIDATION_ERROR',
      ['Pass the bearer token via EDITS_MCP_TOKEN instead.'],
    );
  }
  if (parsed.search || parsed.hash) {
    throw new AxiError(
      'EDITS_MCP_URL must not contain a query string or fragment.',
      'VALIDATION_ERROR',
      [`Use a clean endpoint URL like ${DEFAULT_EDITS_MCP_URL}`],
    );
  }
  return parsed.toString();
}

export function redact(text: string, token?: string): string {
  let out = text;
  if (token && token.length >= 4) {
    out = out.split(token).join('[REDACTED]');
  }
  // Also redact any Bearer token pattern that may echo back
  out = out.replace(/Bearer\s+[A-Za-z0-9._~+/=-]{8,}/gi, 'Bearer [REDACTED]');
  return out;
}

export function resolveMediaDir(env: NodeJS.ProcessEnv = process.env): string {
  return env.EDITS_AXI_MEDIA_DIR?.trim() || path.join(os.tmpdir(), 'edits-axi', 'media');
}

export function resolveMediaTtlHours(env: NodeJS.ProcessEnv = process.env): number {
  const raw = env.EDITS_AXI_MEDIA_TTL_HOURS?.trim();
  if (!raw) return DEFAULT_MEDIA_TTL_HOURS;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) {
    throw new AxiError(
      `Invalid EDITS_AXI_MEDIA_TTL_HOURS: "${raw}". Must be a non-negative number.`,
      'VALIDATION_ERROR',
    );
  }
  return n;
}

export function resolveConfig(env: NodeJS.ProcessEnv = process.env): EditsConfig {
  const rawUrl = env.EDITS_MCP_URL?.trim() || DEFAULT_EDITS_MCP_URL;
  const url = validateMcpUrl(rawUrl);
  const token = env.EDITS_MCP_TOKEN?.trim() || '';
  if (!token) {
    throw new AxiError(
      'EDITS_MCP_TOKEN is not set.',
      'AUTH_ERROR',
      [
        AUTOMATION_SETUP_HINT,
        'Export EDITS_MCP_TOKEN in your shell or add it to a local .env file.',
      ],
    );
  }
  return {
    url,
    token,
    mediaDir: resolveMediaDir(env),
    mediaTtlHours: resolveMediaTtlHours(env),
  };
}

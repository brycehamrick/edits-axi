import { AxiError } from 'axi-sdk-js';
import type { ToolParamSpec, ToolSpec } from '../data/tools.js';

export interface ParsedGlobalFlags {
  json: boolean;
  full: boolean;
  confirm: boolean;
  dryRun: boolean;
  help: boolean;
  paramsJson?: string;
  rest: string[];
}

export interface ParsedToolCall {
  args: Record<string, unknown>;
  json: boolean;
  full: boolean;
  confirm: boolean;
  help: boolean;
}

function toCamelOrFlagMap(tool: ToolSpec): Map<string, ToolParamSpec> {
  const m = new Map<string, ToolParamSpec>();
  for (const p of tool.params) {
    m.set(p.flag.toLowerCase(), p);
    m.set(p.name.toLowerCase(), p);
  }
  return m;
}

/**
 * Strips known global flags from argv while preserving positional args and
 * tool-specific flags.
 */
export function extractGlobalFlags(argv: readonly string[]): ParsedGlobalFlags {
  let json = false;
  let full = false;
  let confirm = false;
  let dryRun = false;
  let help = false;
  let paramsJson: string | undefined;
  const rest: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--json') {
      json = true;
    } else if (token === '--full') {
      full = true;
    } else if (token === '--confirm') {
      confirm = true;
    } else if (token === '--dry-run' || token === '--dryRun') {
      dryRun = true;
    } else if (token === '--help' || token === '-h') {
      help = true;
    } else if (token === '--params') {
      const next = argv[i + 1];
      if (next === undefined) {
        throw new AxiError('Flag --params requires a JSON object argument.', 'VALIDATION_ERROR');
      }
      paramsJson = next;
      i++;
    } else if (token.startsWith('--params=')) {
      paramsJson = token.slice('--params='.length);
    } else {
      rest.push(token);
    }
  }

  return { json, full, confirm, dryRun, help, paramsJson, rest };
}

export function coerceValue(raw: string, spec: ToolParamSpec): unknown {
  const type = spec.type.toLowerCase();
  if (type === 'boolean') {
    if (raw === 'true' || raw === '1' || raw === 'yes') return true;
    if (raw === 'false' || raw === '0' || raw === 'no') return false;
    throw new AxiError(
      `Flag --${spec.flag} expects a boolean (true/false), got "${raw}".`,
      'VALIDATION_ERROR',
    );
  }
  if (type === 'integer' || type === 'number') {
    const num = Number(raw);
    if (!Number.isFinite(num)) {
      throw new AxiError(
        `Flag --${spec.flag} expects a ${type}, got "${raw}".`,
        'VALIDATION_ERROR',
      );
    }
    if (type === 'integer' && !Number.isInteger(num)) {
      throw new AxiError(
        `Flag --${spec.flag} expects an integer, got "${raw}".`,
        'VALIDATION_ERROR',
      );
    }
    return num;
  }
  if (type === 'array') {
    const trimmed = raw.trim();
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (!Array.isArray(parsed)) throw new Error('not array');
        return parsed;
      } catch {
        throw new AxiError(
          `Flag --${spec.flag} expects a JSON array or comma-separated list.`,
          'VALIDATION_ERROR',
        );
      }
    }
    return trimmed === '' ? [] : trimmed.split(',').map((s) => s.trim());
  }
  if (type === 'object') {
    try {
      const parsed = JSON.parse(raw);
      if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('not object');
      }
      return parsed;
    } catch {
      throw new AxiError(
        `Flag --${spec.flag} expects a JSON object string.`,
        'VALIDATION_ERROR',
      );
    }
  }
  return raw;
}

/**
 * Parses and strictly validates all CLI flags for a specific Edits MCP tool
 * BEFORE any network request is made.
 */
export function parseToolArgs(tool: ToolSpec, argv: readonly string[]): ParsedToolCall {
  const globals = extractGlobalFlags(argv);
  const args: Record<string, unknown> = {};

  if (globals.paramsJson !== undefined) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(globals.paramsJson);
    } catch {
      throw new AxiError(
        'Flag --params must be valid JSON object.',
        'VALIDATION_ERROR',
      );
    }
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new AxiError(
        'Flag --params must be a JSON object (e.g. \'{"id":"abc"}\').',
        'VALIDATION_ERROR',
      );
    }
    Object.assign(args, parsed as Record<string, unknown>);
  }

  const paramMap = toCamelOrFlagMap(tool);
  const tokens = globals.rest;

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!tok.startsWith('--')) {
      throw new AxiError(
        `Unexpected positional argument "${tok}" for ${tool.cmd}. Use named flags (--flag value) or --params '{...}'.`,
        'VALIDATION_ERROR',
        [`Run edits-axi ${tool.category} ${tool.cmd} --help to see flags.`],
      );
    }

    const body = tok.slice(2);
    const eq = body.indexOf('=');
    let rawKey: string;
    let inlineVal: string | undefined;
    if (eq >= 0) {
      rawKey = body.slice(0, eq);
      inlineVal = body.slice(eq + 1);
    } else {
      rawKey = body;
    }

    const spec = paramMap.get(rawKey.toLowerCase());
    if (!spec) {
      throw new AxiError(
        `Unknown flag --${rawKey} for tool ${tool.name}.`,
        'VALIDATION_ERROR',
        [`Run edits-axi ${tool.category} ${tool.cmd} --help to see valid flags.`],
      );
    }

    if (spec.type === 'boolean' && inlineVal === undefined) {
      const next = tokens[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        args[spec.name] = coerceValue(next, spec);
        i++;
      } else {
        args[spec.name] = true;
      }
      continue;
    }

    let rawVal: string;
    if (inlineVal !== undefined) {
      rawVal = inlineVal;
    } else {
      const next = tokens[i + 1];
      if (next === undefined) {
        throw new AxiError(
          `Flag --${spec.flag} requires a value.`,
          'VALIDATION_ERROR',
        );
      }
      rawVal = next;
      i++;
    }

    const val = coerceValue(rawVal, spec);
    if (spec.enum && !spec.enum.includes(val as string | number | boolean)) {
      throw new AxiError(
        `Invalid value "${String(val)}" for --${spec.flag}. Allowed: ${spec.enum.join(', ')}.`,
        'VALIDATION_ERROR',
      );
    }
    args[spec.name] = val;
  }

  if (globals.dryRun) {
    if (!tool.dryRun) {
      throw new AxiError(
        `Tool ${tool.name} does not support --dry-run.`,
        'VALIDATION_ERROR',
      );
    }
    args.dryRun = true;
  }

  if (!globals.help) {
    const missing = tool.params.filter((p) => p.required && args[p.name] === undefined);
    if (missing.length > 0) {
      throw new AxiError(
        `Missing required flag(s) for ${tool.name}: ${missing.map((m) => `--${m.flag}`).join(', ')}.`,
        'VALIDATION_ERROR',
        [`Run edits-axi ${tool.category} ${tool.cmd} --help for usage.`],
      );
    }

    if (tool.destructive && !globals.confirm && !args.dryRun) {
      throw new AxiError(
        `Tool ${tool.name} is destructive and requires --confirm.`,
        'VALIDATION_ERROR',
        [
          `Re-run with --confirm to execute ${tool.name}.`,
          ...(tool.dryRun ? ['Or preview with --dry-run first.'] : []),
        ],
      );
    }
  }

  return {
    args,
    json: globals.json,
    full: globals.full,
    confirm: globals.confirm,
    help: globals.help,
  };
}

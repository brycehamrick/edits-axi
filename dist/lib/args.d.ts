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
/**
 * Strips known global flags from argv while preserving positional args and
 * tool-specific flags.
 */
export declare function extractGlobalFlags(argv: readonly string[]): ParsedGlobalFlags;
export declare function coerceValue(raw: string, spec: ToolParamSpec): unknown;
/**
 * Parses and strictly validates all CLI flags for a specific Edits MCP tool
 * BEFORE any network request is made.
 */
export declare function parseToolArgs(tool: ToolSpec, argv: readonly string[]): ParsedToolCall;

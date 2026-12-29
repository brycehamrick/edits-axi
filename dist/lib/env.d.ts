export declare const DEFAULT_EDITS_MCP_URL = "http://127.0.0.1:19501/mcp";
export declare const DEFAULT_MEDIA_TTL_HOURS = 24;
export interface EditsConfig {
    url: string;
    token: string;
    mediaDir: string;
    mediaTtlHours: number;
}
export declare const AUTOMATION_SETUP_HINT = "In Edits Desktop, open Settings -> Automation, select \"Enable Automation Server\", and set EDITS_MCP_URL and EDITS_MCP_TOKEN from the values shown there.";
/**
 * Loads a simple KEY=VALUE .env file from cwd if present without overwriting
 * variables already set in process.env.
 */
export declare function loadDotEnv(cwd?: string): void;
export declare function validateMcpUrl(rawUrl: string): string;
export declare function redact(text: string, token?: string): string;
export declare function resolveMediaDir(env?: NodeJS.ProcessEnv): string;
export declare function resolveMediaTtlHours(env?: NodeJS.ProcessEnv): number;
export declare function resolveConfig(env?: NodeJS.ProcessEnv): EditsConfig;

import { AxiError } from 'axi-sdk-js';
import { EditsMcpClient } from '../api/mcp-client.js';
import { type ToolCategory, type ToolSpec } from '../data/tools.js';
export interface CliContext {
    fetchImpl?: typeof fetch;
}
export declare function createClient(ctx?: CliContext): EditsMcpClient;
export declare function formatToolHelp(tool: ToolSpec): string;
export declare function formatCategoryHelp(category: ToolCategory): string;
export declare function runToolCommand(tool: ToolSpec, argv: string[], ctx?: CliContext): Promise<string | Record<string, unknown>>;
export declare function unknownToolError(category: ToolCategory, name: string): AxiError;

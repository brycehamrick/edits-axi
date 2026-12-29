import { type AxiCliCommand } from 'axi-sdk-js';
import { type CliContext } from './commands/shared.js';
export declare const TOP_LEVEL_HELP: string;
export declare function buildCommands(): Record<string, AxiCliCommand<CliContext>>;
export declare function homeCommand(args: string[], ctx?: CliContext): Promise<string | Record<string, unknown>>;
export declare function main(argv?: string[], ctx?: CliContext): Promise<void>;

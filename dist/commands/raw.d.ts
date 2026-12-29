import { type CliContext } from './shared.js';
export declare const RAW_HELP: string;
export declare function rawCommand(args: string[], ctx?: CliContext): Promise<string | Record<string, unknown>>;

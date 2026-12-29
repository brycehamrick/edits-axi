import { type CliContext } from './shared.js';
export declare const RESOURCES_HELP: string;
export declare function resourcesCommand(args: string[], ctx?: CliContext): Promise<string | Record<string, unknown>>;

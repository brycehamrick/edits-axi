import { type ToolCategory } from '../data/tools.js';
import { type CliContext } from './shared.js';
export declare function makeCategoryCommand(category: ToolCategory): (args: string[], ctx?: CliContext) => Promise<string | Record<string, unknown>>;

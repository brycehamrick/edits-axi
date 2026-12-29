import { findTool, type ToolCategory } from '../data/tools.js';
import { type CliContext, formatCategoryHelp, runToolCommand, unknownToolError } from './shared.js';

export function makeCategoryCommand(category: ToolCategory) {
  return async (args: string[], ctx?: CliContext): Promise<string | Record<string, unknown>> => {
    const sub = args[0];
    if (!sub || sub === '--help' || sub === '-h') {
      return formatCategoryHelp(category);
    }
    const tool = findTool(category, sub);
    if (!tool) {
      throw unknownToolError(category, sub);
    }
    return runToolCommand(tool, args.slice(1), ctx);
  };
}

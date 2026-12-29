import { findTool } from '../data/tools.js';
import { formatCategoryHelp, runToolCommand, unknownToolError } from './shared.js';
export function makeCategoryCommand(category) {
    return async (args, ctx) => {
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

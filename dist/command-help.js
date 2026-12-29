import { TOOL_CATEGORIES } from './data/tools.js';
import { CACHE_HELP } from './commands/cache.js';
import { RAW_HELP } from './commands/raw.js';
import { RESOURCES_HELP } from './commands/resources.js';
import { formatCategoryHelp } from './commands/shared.js';
export const COMMAND_NAMES = [
    ...TOOL_CATEGORIES,
    'resources',
    'raw',
    'cache',
];
export const COMMAND_HELP = (() => {
    const map = {};
    for (const cat of TOOL_CATEGORIES) {
        map[cat] = formatCategoryHelp(cat);
    }
    map.resources = RESOURCES_HELP;
    map.raw = RAW_HELP;
    map.cache = CACHE_HELP;
    return map;
})();

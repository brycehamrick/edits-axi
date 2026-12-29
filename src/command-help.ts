import { TOOL_CATEGORIES, type ToolCategory } from './data/tools.js';
import { CACHE_HELP } from './commands/cache.js';
import { RAW_HELP } from './commands/raw.js';
import { RESOURCES_HELP } from './commands/resources.js';
import { formatCategoryHelp } from './commands/shared.js';

export const COMMAND_NAMES: readonly string[] = [
  ...TOOL_CATEGORIES,
  'resources',
  'raw',
  'cache',
] as const;

export const COMMAND_HELP: Readonly<Record<string, string>> = (() => {
  const map: Record<string, string> = {};
  for (const cat of TOOL_CATEGORIES) {
    map[cat] = formatCategoryHelp(cat as ToolCategory);
  }
  map.resources = RESOURCES_HELP;
  map.raw = RAW_HELP;
  map.cache = CACHE_HELP;
  return map;
})();

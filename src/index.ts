import { readFileSync } from 'node:fs';
import { type AxiCliCommand, runAxiCli } from 'axi-sdk-js';
import { COMMAND_HELP } from './command-help.js';
import { cacheCommand } from './commands/cache.js';
import { makeCategoryCommand } from './commands/category.js';
import { rawCommand } from './commands/raw.js';
import { resourcesCommand } from './commands/resources.js';
import { type CliContext, createClient } from './commands/shared.js';
import { TOOL_CATEGORIES, TOOL_SPECS, TOOLS_BY_CATEGORY } from './data/tools.js';
import { extractGlobalFlags } from './lib/args.js';
import { AUTOMATION_SETUP_HINT, loadDotEnv } from './lib/env.js';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
  name: string;
  version: string;
};

export const TOP_LEVEL_HELP = [
  `edits-axi v${pkg.version} — AXI CLI wrapper for the Edits by Meta desktop MCP server (${TOOL_SPECS.length} tools)`,
  '',
  'Setup:',
  `  ${AUTOMATION_SETUP_HINT}`,
  '',
  'Categories:',
  ...TOOL_CATEGORIES.map((cat) => {
    const count = TOOLS_BY_CATEGORY.get(cat)?.length ?? 0;
    return `  ${cat.padEnd(14)} (${String(count).padStart(2)} tools)  edits-axi ${cat} --help`;
  }),
  '',
  'Other commands:',
  '  resources      Read MCP resources (metapilot://app-state, clips, elements, overview)',
  '  raw            Direct escape hatch for any Edits MCP tool / live tool list',
  '  cache          Inspect or clean temporary captured frame/media artifacts',
  '',
  'Global flags:',
  '  --help         Show help for a category or tool',
  '  --json         Emit raw MCP JSON response',
  '  --full         Disable list truncation',
  '  --confirm      Required for destructive operations',
  '  --dry-run      Preview supported mutations without applying',
].join('\n');

export function buildCommands(): Record<string, AxiCliCommand<CliContext>> {
  const commands: Record<string, AxiCliCommand<CliContext>> = {};
  for (const cat of TOOL_CATEGORIES) {
    commands[cat] = makeCategoryCommand(cat);
  }
  commands.resources = resourcesCommand;
  commands.raw = rawCommand;
  commands.cache = cacheCommand;
  return commands;
}

export async function homeCommand(
  args: string[],
  ctx?: CliContext,
): Promise<string | Record<string, unknown>> {
  const globals = extractGlobalFlags(args);
  if (globals.help) {
    return TOP_LEVEL_HELP;
  }

  // If no token is configured yet, return a helpful offline overview instead of crashing.
  if (!process.env.EDITS_MCP_TOKEN?.trim()) {
    return {
      name: pkg.name,
      version: pkg.version,
      tools: TOOL_SPECS.length,
      configured: false,
      setup: AUTOMATION_SETUP_HINT,
      help: ['edits-axi --help', 'edits-axi navigation --help', 'edits-axi cache status'],
    };
  }

  const client = createClient(ctx);
  const appState = await client.callTool('appState', {});
  const data = (appState.data ?? {}) as Record<string, unknown>;
  return {
    name: pkg.name,
    version: pkg.version,
    tools: TOOL_SPECS.length,
    configured: true,
    screen: data.screen ?? null,
    ok: data.ok ?? true,
    help: [
      'edits-axi inspection state',
      'edits-axi navigation projects',
      'edits-axi --help',
    ],
  };
}

export async function main(argv: string[] = process.argv.slice(2), ctx?: CliContext): Promise<void> {
  loadDotEnv();
  await runAxiCli<CliContext>({
    description: 'AXI-compliant CLI wrapper for the Edits by Meta desktop MCP server',
    version: pkg.version,
    packageName: pkg.name,
    argv,
    topLevelHelp: TOP_LEVEL_HELP,
    commands: buildCommands(),
    home: homeCommand,
    getCommandHelp: (cmd) => COMMAND_HELP[cmd] ?? null,
    resolveContext: () => ctx ?? {},
  });
}

if (process.argv[1]?.endsWith('index.js')) {
  await main();
}

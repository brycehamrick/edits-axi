# edits-axi

An [AXI](https://axi.md/)-compliant CLI wrapper for the official **Edits by Meta** desktop MCP server (`280` tools across `18` domain categories, plus `4` MCP resources and a `raw` escape hatch).

## Why Wrap the Edits MCP?

1. **Reliable stateless connectivity:** Every `edits-axi` invocation performs a direct JSON-RPC 2.0 HTTP `POST` without an `initialize` handshake or session ID — eliminating intermittent harness MCP connection-check failures.
2. **Token efficiency (TOON + progressive discovery):** Instead of injecting 280 MCP tool schemas into every prompt, agents discover commands on demand via `--help` and receive compact TOON responses. Binary/image results (captured frames and sheets) are saved to a TTL-managed temp cache instead of flooding context with base64.

## Prerequisites & Setup

1. Install and open **Edits by Meta for Desktop**.
2. Go to **Settings → Automation**.
3. Select **"Enable Automation Server"**.
4. Copy the displayed URL and bearer token into your environment (or a local `.env` file):

```bash
export EDITS_MCP_URL="http://127.0.0.1:19501/mcp"
export EDITS_MCP_TOKEN="<token-from-settings-automation>"
```

See [`.env.example`](.env.example) for optional cache settings:
- `EDITS_AXI_MEDIA_DIR` — temp directory for captured frame/image artifacts (default: `<tmpdir>/edits-axi/media`)
- `EDITS_AXI_MEDIA_TTL_HOURS` — automatic lazy garbage-collection TTL in hours (default: `24`)

## Install

```bash
npm install -g edits-axi
```

Install the agent skill:

```bash
npx -y skills@latest add brycehamrick/edits-axi --skill edits-axi -g
```

## Quick Start

```bash
# Check status and current Edits screen (home vs editor)
edits-axi

# Browse all 18 categories
edits-axi --help

# Browse tools in a category
edits-axi inspection --help

# Inspect a tool's exact flags
edits-axi editing set-color-grade --help

# Call tools
edits-axi navigation projects
edits-axi inspection state
edits-axi inspection capture-frame --max-width 640

# Manage temporary captured media files
edits-axi cache status
edits-axi cache clean --older-than 12
edits-axi cache clean --all

# Read MCP resources
edits-axi resources list
edits-axi resources read metapilot://overview

# Escape hatch for newly added Edits MCP tools
edits-axi raw list-tools
edits-axi raw someNewTool --params '{"id":"..."}'
```

## Flags

- `--help` — show help for top-level, category, or individual tool
- `--json` — print the raw MCP JSON response (bypasses TOON compaction)
- `--full` — disable list truncation
- `--confirm` — required for destructive/irreversible actions (`delete`, `delete-project`, `export`, etc.)
- `--dry-run` — preview supported mutations without applying (available on 10 tools)
- `--params '<json>'` — pass MCP arguments directly as a JSON object

## Full Capability Map

See [`docs/mcp-capability-map.md`](docs/mcp-capability-map.md) for the complete protocol analysis and 280-tool inventory.

## Development

```bash
npm install
npm run build
npm test
npm run skill:check
```

## License

MIT © Bryce Hamrick

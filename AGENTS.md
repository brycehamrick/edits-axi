# AGENTS.md — edits-axi

## Purpose

AXI-compliant Node.js (`>= 20`, ESM, TypeScript) CLI wrapper around the official **Edits by Meta** desktop MCP server. Provides full 280-tool coverage across 18 categories, 4 MCP resources, and a `raw` escape hatch using stateless per-call JSON-RPC 2.0 over HTTP POST and TOON output compression via `axi-sdk-js`.

## Conventions

- Single runtime dependency: `axi-sdk-js`.
- `src/api/mcp-client.ts` is the ONLY file that calls `fetch`.
- Validate flags locally BEFORE checking credentials or making network calls; throw `AxiError(..., 'VALIDATION_ERROR')` (exit code 2).
- Never commit or echo `EDITS_MCP_TOKEN` or `.agents/plugins/edits/mcp_config.json`.
- `dist/` is built with `tsc` and committed.
- Skill lives at `skills/edits-axi/SKILL.md` (never a root `SKILL.md`), with quoted YAML `description`. Verify with `npm run skill:check` and `npx -y skills@latest add . --list`.
- Temporary image/media artifacts returned by MCP are saved under `EDITS_AXI_MEDIA_DIR` (default `<tmpdir>/edits-axi/media`) with lazy TTL garbage collection (`EDITS_AXI_MEDIA_TTL_HOURS`, default `24`).
- Full MCP reference: `docs/mcp-capability-map.md`.
- Do NOT open a PR to `kunchenguid/axi` until Bryce explicitly requests it; keep catalog metadata in `catalog-contribution/`.

## Verification

```bash
npm run typecheck
npm test
npm run skill:check
npx -y skills@latest add . --list
```

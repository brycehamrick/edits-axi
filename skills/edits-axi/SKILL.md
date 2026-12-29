---
name: edits-axi
description: "Use edits-axi to automate Edits by Meta (Instagram Edits Desktop) video editing, playback, inspection, media, captions, audio, color, and export through a stateless CLI wrapper with TOON output instead of calling the Edits MCP server directly."
---

# edits-axi

`edits-axi` is a stateless, TOON-compressed AXI CLI wrapper around the official **Edits by Meta** desktop MCP server (`280` tools across `18` domain categories, plus `4` MCP resources and a `raw` escape hatch). Every CLI invocation sends a direct JSON-RPC 2.0 HTTP POST with no `initialize` handshake or session state, avoiding harness MCP connection-check blips and eliminating upfront tool-schema token overhead.

## Setup & Authentication

1. Open **Edits Desktop → Settings → Automation**.
2. Select **"Enable Automation Server"**.
3. Copy the displayed URL and bearer token into your environment (or a gitignored `.env` file):

```bash
export EDITS_MCP_URL="http://127.0.0.1:19501/mcp"
export EDITS_MCP_TOKEN="<token-from-settings-automation>"
```

Optional temp-media settings for captured frames/sheets:

- `EDITS_AXI_MEDIA_DIR` — override output directory (default: `<tmpdir>/edits-axi/media`)
- `EDITS_AXI_MEDIA_TTL_HOURS` — lazy garbage-collection TTL in hours (default: `24`)

Never commit or echo `EDITS_MCP_TOKEN`.

## When to Use

- Inspecting or editing open projects, timelines, clips, elements, text, stickers, keyframes, transitions, effects, filters, LUTs, captions, audio, color, or voiceovers in Edits Desktop.
- Running media analysis (loudness, pauses, quiet points, onsets, chords, cuts, frame sampling).
- Exporting videos or managing projects from the Edits home screen.

## Invocation

Start with progressive discovery instead of loading tool schemas into context:

```bash
edits-axi
edits-axi --help
edits-axi <category> --help
edits-axi <category> <tool> --help
```

### Command Categories

- `edits-axi navigation` — project lifecycle (`projects`, `new-project`, `open-project`, `save-project`, `delete-project`, `rename-project`, `app-state`, `title`).
- `edits-axi inspection` — read-only state & catalogs (`state`, `tracks`, `clips`, `elements`, `media-bin`, `get-capabilities`, `list-catalog-kinds`, `list-catalog`, `capture-frame`, `preview-video`).
- `edits-axi playback` — transport (`play`, `pause`, `toggle-playback`, `seek`, `step`, `jump-to-next-clip`, `jump-to-previous-clip`, `set-loop`).
- `edits-axi editing` — timeline mutations, transforms, keyframes, text, overlays, stickers, beat markers (`split`, `trim`, `move`, `delete`, `group`, `undo`, `redo`, `set-transform`, `set-color-grade`).
- `edits-axi media` — media bin, music library, and sound effects (`import-media`, `add-media`, `add-music-track`, `search-music`, `add-sound-effect`).
- `edits-axi tools` — clip tool panels (`set-crop`, `set-mask`, `set-speed`, `set-speed-curve`, `reverse-clip`, `set-volume`, `set-fade`, `set-opacity`, `set-voice-enhance`).
- `edits-axi captions` — caption generation, editing, splitting, merging, styling, and highlights.
- `edits-axi text` — account fonts, text stickers, visibility, and text-to-speech application.
- `edits-axi color` — color wheel, HSL, curves, and `get-color`.
- `edits-axi audio` — clip sound state, settings, and audio processing.
- `edits-axi analysis` — audio levels, loudness, pauses, quiet points, onsets, chords, spectrum, cut detection, frame sheets, and probing.
- `edits-axi ai` — `describe-clip`, `track-object`, and `transcribe-clip`.
- `edits-axi voiceover` — recording lifecycle, clips, levels, volume, countdown, and teleprompter scripts.
- `edits-axi settings` — aspect ratio, frame rate, and dynamic range.
- `edits-axi export` — export settings, start, status, and cancel.
- `edits-axi zoom` — timeline zoom get/set.
- `edits-axi tts` — `list-tts-voices`.
- `edits-axi utility` — explicit `wait` helper.
- `edits-axi resources` — `list` or `read` MCP resources (`metapilot://app-state`, `metapilot://clips`, `metapilot://elements`, `metapilot://overview`).
- `edits-axi raw` — `list-tools` or direct `<toolName> --params '{...}'` escape hatch for newly added Edits MCP tools.
- `edits-axi cache` — `status` or `clean [--older-than <hours> | --all]` for temporary captured image/media artifacts.

## Conventions

- **Flags:** Every tool accepts kebab-case (`--start-seconds`) or camelCase (`--startSeconds`) flags, or `--params '<json>'`.
- **Output:** Default output is compact TOON. Pass `--json` for raw MCP JSON or `--full` to disable list truncation.
- **Safety:** Destructive actions (`delete`, `delete-project`, `export`, etc.) require `--confirm`. The 10 tools that support native preview accept `--dry-run`.
- **Binary artifacts:** Captured frames/sheets are saved to the TTL-managed temp cache and returned as `{ path, mimeType, bytes }` metadata instead of base64 blobs. Run `edits-axi cache clean --all` to remove them immediately.
- **Screen awareness:** Edits' tool manifest follows the active screen (`home` vs `editor`). If a tool reports unknown, open a project in Edits first.
- **Conventions:** Time is in seconds (unless `*SourceSeconds` or `*Ms`); canvas is normalized `0-1` top-left origin; rotation is degrees clockwise; colors are `#RRGGBB` or `#RRGGBBAA`.
- **Avoid deprecated tools:** Prefer `set-speed-curve` over `drag-speed-panel-curve` and `select-speed-panel-preset`.

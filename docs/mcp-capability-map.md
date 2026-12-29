# Edits (BaselMac) MCP Capability Map

Generated from live introspection of the official Edits for Desktop MCP server (`serverInfo: { name: "edits", version: "1.0.0" }`, `protocolVersion: "2025-03-26"`).
Contains **no secrets, tokens, or project IDs**.

---

## 1. Transport & Protocol Findings

| Property | Observed Value | Implication for `edits-axi` |
| --- | --- | --- |
| Endpoint | Local HTTP MCP server (default port `19501`, path `/mcp`) | Configurable via env / local config; validate loopback HTTP URL before calling. |
| Auth | `Authorization: Bearer <token>` header | Read from env (e.g. `EDITS_MCP_TOKEN`) or local MCP config; never log or commit. |
| Protocol | JSON-RPC 2.0 over HTTP `POST`, `Content-Type: application/json`, returns `application/json` | Plain `fetch()` — no MCP SDK or SSE client required. |
| Statelessness | **No `initialize` handshake or `Mcp-Session-Id` required.** Direct `tools/list` and `tools/call` return `200 OK`. | Eliminates harness MCP connection-check blips completely: every CLI invocation is a fresh stateless HTTP POST. |
| Capabilities | `tools: { listChanged: true }`, `resources: {}` (`prompts/list` returns `-32601 Method not found`) | Support `tools/call`, `tools/list`, and `resources/read` (`resources/list`). Ignore prompts. |
| Screen awareness | Instructions: *"The tool set follows the app's current screen (home/editor)."* | When on `home`, editor-only tools will be absent from the manifest; surface a clear hint to open a project. |
| Error shape | HTTP `200 OK` with `result.isError: true` and `content[0].text` (either plain text or JSON `{"error": "..."}`) | Detect `isError`, parse JSON error strings when present, and map to AXI error codes. |
| Argument style | Underlying MetaPilot CLI errors mention `--id <id>` flags | The MCP server wraps Edits' internal MetaPilot command layer. |

### Global Conventions (from `getCapabilities`, schemaVersion `2026.10.19-1`)

- **Time:** Seconds on the composition timeline, unless a parameter name specifies otherwise (`*SourceSeconds`, `*Ms`).
- **Canvas:** Normalized `0-1`, origin top-left, `+y` down, `x`/`y` = element center.
- **Rotation:** Degrees clockwise.
- **Color:** `#RRGGBB` or `#RRGGBBAA`.

### Catalogs (11 dynamic catalogs via `listCatalogKinds` / `listCatalog` / `getCatalogItem`)

| Kind | Display Name | Count | Applies To | Apply Tool (`param`) |
| --- | --- | ---: | --- | --- |
| `transition` | Transitions | 52 | `videoBoundary` | `addTransition` (`filterId`) |
| `videoEffect` | Video effects | 124 | `video` | `applyEffect` (`effect`) |
| `filter` | Filters | 81 | `video` | `applyFilter` (`filter`) |
| `lut` | LUTs | 16 | `video`, `adjustmentLayer` | `applyLUT` (`table`) |
| `textAnimation` | Text animations | 90 | `text` | `setTextAnimation` (`animation`) |
| `textPreset` | Text presets | 37 | `text` | `applyTextPreset` (`name`) |
| `captionStyle` | Caption styles | 46 | `captions` | `setCaptionStyle` (`style`) |
| `speedCurvePreset` | Speed curve presets | 8 | `video` | `setSpeedCurve` (`preset`) |
| `font` | Fonts | 384 | `text` | `setTextFont` (`family`) |
| `emphasisStyle` | Emphasis styles | 6 | `text` | `setEmphasis` (`style`) |
| `maskShape` | Mask shapes | 5 | `element` | `setMask` (`shape`) |

### MCP Resources (4)

| URI | Name | Scope | Description |
| --- | --- | --- | --- |
| `metapilot://app-state` | `app-state` | `home+editor` | Current screen plus available actions |
| `metapilot://clips` | `clips` | `editor` | Clip details for the open project |
| `metapilot://elements` | `elements` | `editor` | All timeline elements with metadata |
| `metapilot://overview` | `overview` | `home+editor` | Capabilities, conventions, catalogs and recipes (`getCapabilities`) |

### Actions in `appState.availableActions` Not Exposed as MCP Tools (16 of 296)

The editor screen reports 296 `availableActions` while `tools/list` exposes 280 tools. The 16 excluded actions are:

- **Low-level UI input (9):** `tap`, `double-click`, `right-click`, `drag`, `synthDrag`, `synthTap`, `keystroke`, `scroll`, `magnify`
- **Streaming control (2):** `stream/config`, `stream/stop`
- **Range management (5):** `listRanges`, `addRange`, `updateRange`, `deleteRange`, `reorderRanges`

### Deprecated / Unsafe MCP Tools (2)

- `dragSpeedPanelCurve` — **DEPRECATED**, prefer `setSpeedCurve({id, preset})`. Refused because it crashed the app via reflection.
- `selectSpeedPanelPreset` — **DEPRECATED**, prefer `setSpeedCurve({id, preset})`. Refused because it crashed the app via reflection.

---

## 2. Proposed `edits-axi` Architecture & TOON Strategy

### Why This Helps Token Efficiency

- Loading all **280 MCP tool schemas** into a harness prompt costs tens of thousands of tokens every turn.
- With `edits-axi`, the agent discovers commands progressively via `edits-axi --help`, `edits-axi <family> --help`, and `help[]` next steps — **zero upfront schema tax**.
- Responses are compacted to **TOON** via `axi-sdk-js`, with `--json` for raw MCP JSON and `--full` to disable truncation.
- List outputs pass through a `stableRows()` helper so TOON keeps compact tabular form instead of falling back to verbose object lists.
- Binary / image-returning tools (`captureFrame`, `captureSourceFrames`, `frameSheet`, `previewVideo`, `previewVideoFrames`, `sampleFrames`) should write image artifacts to disk (or summarize metadata in TOON) instead of flooding context with base64 unless `--raw`/`--json` is requested.

### High-Value Command Families (Full 280-Tool Coverage)

| MCP Tag | Tool Count | Proposed CLI Family | Notes |
| --- | ---: | --- | --- |
| `editing` | 74 | `edit / timeline / transform / text / keyframe / beat` | Core timeline mutations (`split`, `trim`, `move`, `delete`, `group`, `undo`, `redo`), transforms, keyframes, text, stickers, overlays, beat markers. |
| `media` | 44 | `media / music / sfx` | Media bin import/relink/search, Music library & tracks, Sound effects library & tracks. |
| `inspection` | 43 | `inspect / catalog / state` | Read-only queries (`state`, `tracks`, `clips`, `elements`, `media-bin`, `capabilities`, `catalog`, `preview`, `capture`). |
| `tools` | 27 | `clip / mask / speed / volume` | Per-clip tool operations (crop, mask, speed, curve, reverse, volume, fade, opacity, voice enhance). |
| `voiceover` | 20 | `voiceover / teleprompter` | Recording lifecycle, clips, levels, volume, countdown, and teleprompter scripts. |
| `navigation` | 13 | `projects / home / app` | Project lifecycle (`list`, `new`, `open`, `close`, `save`, `delete`, `rename`, `favorite`, `pin`), `title`, `appState`. |
| `analysis` | 11 | `analyze` | Audio levels/loudness/onsets/chords/spectrum/pauses/quiet points, cut detection, frame sampling/sheets, media probing. |
| `playback` | 10 | `playback` | Playhead & transport (`play`, `pause`, `toggle`, `seek`, `step`, `next`, `prev`, `loop`). |
| `captions` | 9 | `captions` | Generate, list, edit, split, merge, delete, style, and highlight captions. |
| `text` | 7 | `text / fonts / tts` | Account fonts, text stickers, visibility, TTS application. |
| `export` | 4 | `export` | Export settings, start, status, cancel. |
| `color` | 4 | `color` | Color wheel, HSL, curves, and `getColor` (plus `setColorGrade` from editing). |
| `settings` | 4 | `settings` | Aspect ratio, frame rate, dynamic range. |
| `ai` | 3 | `ai` | `describeClip`, `trackObject`, `transcribeClip`. |
| `audio` | 3 | `audio` | Clip sound state, settings, and processing. |
| `zoom` | 2 | `zoom` | Timeline zoom get/set. |
| `tts` | 1 | `tts` | `listTTSVoices`. |
| `utility` | 1 | `wait` | Explicit delay/wait helper. |

### Mutation & Safety Conventions

- All read-only tools execute directly.
- Destructive / irreversible tools (`deleteProject`, `delete`, `deleteCaptions`, `deleteAccountFont`, `deleteSoundEffect`, `deleteVoiceoverClip`, `removeCatalogItem`, `export`, etc.) require `--confirm`.
- Support `--dry-run` passthrough on the 10 tools that expose `dryRun` natively: `addTransition`, `applyEffect`, `applyFilter`, `applyLUT`, `applyTextPreset`, `setBeatDensity`, `setCaptionStyle`, `setEmphasis`, `setMask`, `setTextAnimation`.
- Provide a generic escape hatch (e.g. `edits-axi raw <tool> [json-or-flags]`) so newly added MetaPilot/Edits tools are immediately usable before a dedicated subcommand wrapper exists.
- Keep `bin/edits-axi.js` as a compliant Node.js (`>= 20`) ESM executable using `axi-sdk-js`.
- Ship `skills/edits-axi/SKILL.md` (with quoted YAML `description`, no root `SKILL.md`) for `npx -y skills@latest add brycehamrick/edits-axi --skill edits-axi -g`.

---

## 3. Complete MCP Tool Inventory (280 Tools)

Required parameters are marked with `*`.

### `[editing]` (74 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `addAdjustmentLayer` | `durationSeconds`, `kind`, `startSeconds` | Insert an adjustment layer; without a range the first spans the composition and later ones run 4s at the playhead |
| `addBeatMarker` | `id*`, `seconds*` | Add a hand-placed beat marker to a music, sound effect or voiceover element at a source-audio time in seconds |
| `addOverlay` | `path*`, `scale*`, `startSeconds*`, `x*`, `y*` | Import a video or photo file as a picture-in-picture overlay on a new track at a start time, canvas position and scale |
| `addShape` | `color`, `cornerRadius`, `duration`, `height*`, `opacity`, `startSeconds`, `width*`, `x`, `y` | Add a filled rectangle (optionally rounded and translucent) as an overlay on a new top layer, e.g. a box behind a title or a scrim |
| `addSticker` | `atSeconds`, `duration`, `path`, `sticker` | Add a bitmap sticker overlay at the playhead |
| `addStickerFromCutout` | `id*` | Cut the subject out of an element into a masked overlay |
| `addText` | `atSeconds`, `duration`, `style`, `text*` | Add a text overlay at the playhead |
| `addTransition` | `dryRun`, `durationSeconds`, `filterId`, `fromId`, `toId` | Add a transition at a video-track boundary |
| `applyAdjust` | `adjust`, `id`, `value`, `valueDelta` | Set one Adjust slider on a video clip or adjustment layer by id, in the Adjust tool's units (-100...100). On a part-strength grade, the value you set also renders at that strength. The reply's `enabled` and `effectIntensity` give the grade's state. When `enabled.grade` is false, the change is saved but not visible: tell the person to turn Adjust back on with the panel's bypass switch, since no tool can, and don't remove the grade to get around it. Relative requests — warmer/cooler, brighter/darker, more or less contrast, more or less vivid — use `valueDelta`, which adds to the current value of the named slider in the same units; absolute `value` is only for an explicit 'set X to N'. A positive `valueDelta` on temperature is warmer, a negative one cooler. The reply's `changes` list gives the slider's `previous` and `applied` values, plus `clamped: true` where it clamped. `valueDelta` outside -100...100 is rejected, like `value`. Relative to the stored value; on a part-strength grade the visible change is scaled by its strength. A call that changes nothing answers `ok: false` with the reason as the `error`, and keeps `unchanged: true` alongside. The reply's `grade` gives the resulting value for the named slider, in model units. Put every slider of one request in one `setColorGrade` call: a slider already at its limit is reported in `held` while the others move. A call that changes nothing fails and stops the rest of its batch, and a delta adds again if re-sent, so after a failed batch re-send only the commands that did not run |
| `applyEdits` | `edits*` | Apply up to 128 trim, slip, move, setSpeed and setVolume edits in order as one undo step; per-edit results, ok false if any edit failed |
| `applyEffect` | `dryRun`, `effect*`, `id*` | Apply a video effect to a video clip, replacing any existing effect; ids come from listEffects |
| `applyFilter` | `dryRun`, `filter*`, `id*`, `intensity` | Apply a catalog filter to a video clip by id |
| `applyLUT` | `dryRun`, `id`, `table*` | Apply a built-in log-conversion LUT to the clip or Adjust layer with this id; without id, to the selected clips, else the selected Adjust layer, else a new adjustment layer. The result names each element that got it, with its time range. Opens Adjust Presets beside the left rail if it isn't open, replacing the panel shown there |
| `applySubjectEffect` | `effect*`, `id*`, `storePath*` | Import a CutoutMaskStore as a clip's subject mask and apply a subject effect |
| `applyTextPreset` | `dryRun`, `ids`, `name*` | Apply a named text style preset (font, colour, effect, animation) from the app's text styles, e.g. to all titles at once |
| `autoReframe` | `follow`, `ids`, `lookAhead`, `motion`, `subject`, `wideShotPolicy`, `wideThreshold` | Fill the canvas with each video, subject kept in frame, one undo step; wide shots can become stack2. Returns subjectCoverage. A video already in a split screen fails; undo first |
| `beatMarkers` | `id*` | List an audio element's visible beat markers with timeline and source times |
| `clearSelection` | — | Deselect all elements |
| `convertToMain` | `id*` | Convert an overlay clip back to a main lane |
| `convertToOverlay` | `id*` | Convert a main-track clip to an overlay lane |
| `copy` | `ids` | Copy elements by ids to this project's clipboard for a later paste, leaving the selection alone; omit ids to copy the selected elements. Fails whole when an id is unknown, before changing anything. Naming one group member copies the whole group (groupedIds names the rest) |
| `cut` | `ids` | Copy elements by ids to the clipboard and remove them, leaving the selection alone except for the cut ids; omit ids to cut the selected elements. Fails whole when an id is unknown, before changing anything. Naming one group member cuts the whole group (groupedIds names the rest). Gaps on the main track close. Other elements it changes come back as trim describes (shifted, alsoChanged); overlays anchored to a cut main clip may go with it, and paste does not bring them back |
| `delete` | `ids` | Delete elements by ids, leaving the selection alone except for the deleted ids; omit ids to delete the selected elements. Fails whole when an id is unknown, before changing anything, and fails when it removes nothing (nothing selected or nothing deletable). Naming one group member acts on the whole group (groupedIds names the rest). Other elements it changes come back as trim describes (shifted, alsoChanged); overlays anchored to a deleted main clip may go with it |
| `dismissToast` | — | Dismiss the currently visible tool-toast, if any |
| `duplicate` | `id*`, `placement`, `rippleMainTrack` | Duplicate an element by id; returns cloneId, trackId, start/end, sourceIn/sourceOut (s). Main-track clips shift only with rippleMainTrack; other elements it changes come back as trim describes (shifted, alsoChanged) |
| `editText` | `id*`, `text*` | Replace the text content of a text element by id |
| `extractAudio` | `id*` | Extract a video clip's audio onto a new music track; runs in the background, so check elements for the new clip |
| `group` | `ids*` | Group elements by ids, as hand Group: one new link group for the listed elements, merging whole pre-existing groups. Selection unchanged. Refused for empty ids, unknown ids, fewer than two elements, or elements already in one link group. Returns {linkGroupId, members} (id, kind, name, start, duration, track, sourceStart, sourceEnd, sourceDuration, speed, seconds); positions and offsets kept |
| `importLUT` | `id`, `path*` | Import a .cube LUT file into the LUT library, as Adjust > Presets > LUTs > Import LUT does for one file, then apply it to the clip or Adjust layer with this id; without id, to the selected clips, else the selected Adjust layer, else a new adjustment layer. Only sandbox-reachable paths work: user-selected files or ~/Movies; a refused file or target imports nothing |
| `move` | `id*`, `toSeconds*` | Move an element to a new start time by id; moving a clip also moves its linked partners (such as its detached audio) the way a hand drag does; don't move them separately. The result lists them and names any partner left at a new offset. If its new span overlaps another element on its track, the moved element goes to the last other track of that type with room, else a new track (a main-track clip reorders the main track instead; reorderClip reorders the main track). Other elements it changes come back as trim describes (shifted, alsoChanged) |
| `moveToLayer` | `id*`, `toLayer*` | Move an element to another track (layer index in composition track order), keeping its start time |
| `muteTrack` | `id*` | Mute one clip with sound by id: sets its mute flag and keeps its volume, so unmuteTrack restores the mix |
| `paste` | — | Paste the clipboard at the playhead (on the main track, at the clip edge nearest the playhead) and select the pasted elements; needs a copy or cut in this project first. Other elements it changes come back as trim describes (shifted, alsoChanged) |
| `redo` | — | Redo the newest undone step: everything Eddy did for one earlier message, or the person's own last undone edit. Only when the person asks. |
| `removeBeatMarker` | `id*`, `index`, `markerId` | Remove a beat marker by marker id or zero-based index (time-sorted) from a music, sound effect or voiceover element |
| `removeCatalogItem` | `elementId*`, `instanceId*` | Remove one applied catalog item (filter, LUT, effect) by instance id, without undoing other work |
| `removeTransformKeyframe` | `id*`, `time*` | Remove an element's transform keyframe at a timeline time; removing the last keeps its pose as static. One undo step; fails while another edit is in progress, retry |
| `reorderClip` | `id*`, `position*` | Move a main-track clip to a zero-based position in the main track order; out-of-range positions clamp; moving a clip also moves its linked partners (such as its detached audio) the way a hand drag does; don't move them separately. The result lists them and names any partner left at a new offset. Other elements it changes come back as trim describes (shifted, alsoChanged) |
| `select` | — | Select the video-track clip(s) under the playhead after any earlier seek lands, replacing the selection; no change if none is under it |
| `selectAll` | — | Select every element on every track |
| `selectById` | `addToSelection`, `id*` | Select an element by id (and its group members), optionally adding to the current selection |
| `selectTimeRange` | `allTracks`, `end*`, `start*` | Select every main-track clip inside a timeline span in one call, replacing the selection, so one delete, copy or cut acts on them all; allTracks takes every element inside it. Grouped elements come along with their group, even past the span. Returns the ids inside the span in timeline order, and groupedIds for the rest |
| `setBeatDensity` | `density*`, `dryRun`, `id*` | Set which detected beats are shown on a music, sound effect or voiceover element (off to extreme); hand-placed beats always show |
| `setCanvas` | `aspect`, `frameRate` | Change the project canvas aspect and/or frame rate in one undo step; element transforms keep their normalized positions |
| `setColorGrade` | `blacks`, `blacksDelta`, `brightness`, `brightnessDelta`, `clarity`, `clarityDelta`, `contrast`, `contrastDelta`, `exposure`, `exposureDelta`, `highlights`, `highlightsDelta`, `id*`, `saturation`, `saturationDelta`, `shadows`, `shadowsDelta`, `temperature`, `temperatureDelta`, `tint`, `tintDelta`, `vibrance`, `vibranceDelta`, `whites`, `whitesDelta` | Set color-grade values on a video clip or adjustment layer; merges onto the existing grade, omitted fields unchanged, and keeps the existing grade's bypass (enabled state) and intensity — a tweak never un-bypasses a grade or resets it to full strength. On a part-strength grade, the value you set also renders at that strength. The reply's `enabled` and `effectIntensity` give the grade's state. When `enabled.grade` is false, the change is saved but not visible: tell the person to turn Adjust back on with the panel's bypass switch, since no tool can, and don't remove the grade to get around it. Relative requests — warmer/cooler, brighter/darker, more or less contrast, more or less vivid — use the `<slider>Delta` form, which adds to the current value in the same units as the absolute; absolute values are only for an explicit 'set X to N'. A positive `temperatureDelta` is warmer, a negative one cooler. The reply's `changes` list gives each changed slider's `previous` and `applied` values, plus `clamped: true` where it clamped. Relative to the stored value; on a part-strength grade the visible change is scaled by its strength. A call that changes nothing answers `ok: false` with the reason as the `error`, and keeps `unchanged: true` alongside. The reply's `grade` gives the resulting value for every slider the call named. Put every slider of one request in one `setColorGrade` call: a slider already at its limit is reported in `held` while the others move. A call that changes nothing fails and stops the rest of its batch, and a delta adds again if re-sent, so after a failed batch re-send only the commands that did not run |
| `setDucking` | `behavior*`, `id*`, `level` | Set auto-ducking on a music, sound effect or voiceover element: which audio it ducks under and the ducked volume |
| `setEmphasis` | `color`, `dryRun`, `id*`, `style*` | Set a text element's emphasis style, e.g. `backgroundPill` for a background behind the text |
| `setFlip` | `horizontal`, `id*`, `vertical` | Mirror a visual element by id horizontally and/or vertically; pass at least one flag, omitted flags are unchanged |
| `setKeyframeEasing` | `id*`, `preset*`, `seconds*` | Set the easing curve on an element's existing keyframe at a time; it shapes the transition out of that keyframe |
| `setLayerVisibility` | `layer`, `visible` | Set a timeline layer visible or hidden by index |
| `setMediaPanelFilter` | `filter*` | Set the Media Panel type filter (opening the panel if closed); all shows every type |
| `setMediaPanelSort` | `ascending`, `criterion*` | Set the Media Panel sort (opening the panel if closed), as its sort menu does; the choice is saved with the project |
| `setRippleTiers` | `tier1*`, `tier2*` | Set both ripple tier toggles |
| `setTextAnimation` | `animation*`, `dryRun`, `id*` | Set a text element's animation by id; use an id from listTextAnimations, or none to clear |
| `setTextFont` | `family*`, `id*` | Set a text element's font by family or PostScript name (see listFonts); the font must be installed on this Mac |
| `setTextPosition` | `id*`, `keyframes`, `x*`, `y*` | Move a text element by id to normalized canvas coordinates (0...1, top-left origin, 0.5/0.5 centered). One undo step; fails while another edit is in progress, retry |
| `setTextStyle` | `alignment`, `bold`, `boxWidth`, `color`, `id*`, `italic`, `letterSpacing`, `size` | Set a text element's font size, bold, italic, color, alignment, letter spacing, or box width by id; omitted fields stay unchanged |
| `setTransform` | `allowBeyondCanvas`, `fitMode`, `focusX`, `focusY`, `id*`, `keyframes`, `rotationDegrees`, `scale`, `x`, `y` | Set an element's position, scale, rotation by id, or fit/fill it around a source focus point; returns appliedScale and clamped. One undo step; fails while another edit is in progress, retry |
| `setTransformKeyframe` | `easing`, `id*`, `rotationDegrees`, `scale`, `time*`, `x`, `y` | Add or update a transform keyframe at a timeline time; unset fields keep the pose shown at that time. One undo step; fails while another edit is in progress, retry |
| `setTransformKeyframes` | `id*`, `keyframes*` | Replace a clip's keyframes with position, scale and rotation keyframes at clip-relative times |
| `setTransforms` | `items*` | Apply setTransform to many elements in one undo step; returns per-item results, ok false if any item failed |
| `slipClip` | `deltaSeconds*`, `id*` | Shift a media clip's source window by deltaSeconds without changing its timeline position or duration |
| `split` | — | Split selected clips (main-track clip if none) at the playhead after earlier seeks; selects right halves; ok false if none cut, else newIds and pieces (id, start, end); other elements it changes (a main-track split closes gaps) come back as trim describes (shifted, alsoChanged) |
| `splitAt` | `id*`, `snap`, `times*` | Split one element at many times in one undo step; returns pieces by start and skipped times. Playhead untouched; a selected element's pieces stay selected. Other elements it changes (a main-track split closes gaps) come back as trim describes (shifted, alsoChanged) |
| `splitClip` | `id*` | Split a clip by id at its midpoint; didSplit, newIds and pieces (id, start, end) report the cut, ok false while playing, or if the id is unknown or the playhead cannot reach the midpoint; other elements it changes (a main-track split closes gaps) come back as trim describes (shifted, alsoChanged) |
| `splitScreen` | `background`, `gap`, `id*`, `layout`, `panels` | Two-panel layout from one video/photo in one undo step: muted copy on a new track above, optional background below |
| `toggleKeyframe` | `id*`, `property*` | Toggle an opacity or transform keyframe on an element at the playhead: removes one there, else adds one at the current value |
| `trim` | `deltaSeconds*`, `id*`, `side*` | Trim an element's in or out point by id; returns startTime, duration, source in/out points (seconds). Trimming a clip also trims its linked partners (such as its detached audio) the way a hand trim does; don't trim them separately. The result lists them and names any partner left at a new offset. If other elements changed: shifted {count, bySeconds (negative = earlier), fromSeconds (earliest start)} summarizes the largest group of 2+ that moved by one amount; alsoChanged lists the rest (removed, added, resized first), at most 20 (alsoChangedCount, only when cut, is the full count); sideEffectsMayIncludeOtherEdits means a concurrent edit may be mixed in. On a successful trim stopped by a wall, an unlinked clip's result reports clamped, clampReason and appliedDeltaSeconds, the delta actually applied at that edge (same sign as deltaSeconds); if the source runs out, report the shortfall instead of changing speed or other settings to make up the length. |
| `trimEnd` | — | Trim the selected clips, or with nothing selected the main-track clip under the playhead, removing their content after the playhead. Reports ok even when it trimmed nothing; other elements it changes come back as trim describes (shifted, alsoChanged) |
| `trimStart` | — | Trim the selected clips, or with nothing selected the main-track clip under the playhead, removing their content before the playhead. Reports ok even when it trimmed nothing; other elements it changes come back as trim describes (shifted, alsoChanged) |
| `undo` | — | Undo the newest undo step: everything Eddy did for one earlier message, or the person's own last edit. Only when the person asks. |
| `ungroup` | `ids*` | Ungroup elements by ids, as hand Ungroup: clears the link group of every group a listed element belongs to, whole group included. Selection unchanged. Refused for empty ids, unknown ids, or no grouped element. Returns ungrouped [{linkGroupId, members}] (id, kind, name, start, duration, track, sourceStart, sourceEnd, sourceDuration, speed, seconds) |
| `unmuteTrack` | `id*` | Unmute one clip by id: clears its mute flag and never changes the volume; ok false naming the cause if still silent (volume at 0, lane muted, hidden or at 0, another lane soloed, clip disabled) |
| `updateCatalogItem` | `elementId*`, `instanceId*`, `intensity*` | Change one applied catalog item's intensity by instance id |

### `[media]` (44 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `addGif` | `path*` | Import a .gif file and add it at the playhead as an animated GIF element; other elements it changes come back as trim describes (shifted, alsoChanged) |
| `addLibraryMedia` | `ids*` | Add media library items to the timeline at the playhead, as the media panel's Add does (addMediaPanelItemsToTimeline's atEnd puts one at the end); other elements it changes come back as trim describes (shifted, alsoChanged) |
| `addMedia` | `audioKind`, `path*` | Import a media file from disk and add it to the timeline. A video or photo goes on the main track at the cut nearest the playhead, and the playhead moves to its end. Audio leaves the playhead alone: with no music or imported audio yet, it starts at 0 and runs to the timeline's end (on an empty timeline, the whole song); otherwise it starts where the first audio track ends and runs to the timeline's end, at least 3 s; either way never past the song's end. The answer gives the clip's start and end; other elements it changes come back as trim describes (shifted, alsoChanged). To place it elsewhere, importToMediaBin it, then addMediaPanelItemsToTimeline with atEnd for the end of the timeline, or startTime for a set time (on a new overlay or audio track) |
| `addMediaPanelItemsToTimeline` | `aliasIds*`, `asOverlay`, `atEnd`, `fill`, `sourceIn`, `sourceOut`, `startTime`, `trackId` | Add mediaBin alias ids to the timeline in order, at the playhead (video snaps to the nearest cut; asOverlay alone goes at 0; one audio item in a project with no music yet starts at 0 and spans it). atEnd puts one at the end; returns each item's start/end and sourceIn/sourceOut (s); other elements it changes come back as trim describes (shifted, alsoChanged) |
| `addMusicTrack` | `audioAssetId`, `replaceIds`, `track`, `type` | Add a library song as a music clip, royalty-free or licensed: any track this account may create with, by exact audioAssetId from listMusicTracks or by title (an exact title, else the first search hit). The project's existing music stays: a clip that takes the licensed window starts at 0 if the project has no music clip yet, else at the playhead (to start it at 0 in a project that already has music, move the playhead to 0 first); a track without the licensed flag (e.g. an original sound, type unknown) is added at the playhead. To replace music, pass its clips in replaceIds instead of removing them first; the swap asks the person on its own approval card; a declined card or a refused song changes nothing. Never remove the project's music to add a song. A track the account may not create with, or not of the requested type, is refused and nothing is added. A song longer than 90 s may be added as a 90 s clip (the result's duration is the clip's length); warning "duration" means a licensed song is over the per-song share cap |
| `addSongToComposition` | `audioAssetId`, `replaceIds`, `track` | Add a library song as a music clip, by exact audioAssetId from listMusicTracks or by title (first hit). The project's existing music stays: a clip that takes the licensed window starts at 0 if the project has no music clip yet, else at the playhead (to start it at 0 in a project that already has music, move the playhead to 0 first); a track without the licensed flag (e.g. an original sound) is added at the playhead. To replace music, pass its clips in replaceIds instead of removing them first; the swap asks the person on its own approval card; a declined card or a refused song changes nothing. Never remove the project's music to add a song. A track this account may not create with is refused and nothing is added; licensed true means the clip took the licensed window |
| `addSoundEffect` | `atSeconds`, `effect*` | Add a sound effect at the playhead by catalog id or exact title from searchSoundEffects; answers its start and end |
| `browseMusicCategories` | — | List the music library's browse categories |
| `clipMetadata` | `id*` | Capture metadata from a clip's source file: date and time shot, GPS location, camera and lens, resolution, frame rate, codec, HDR, audio format |
| `cropClip` | `aspect`, `id`, `rect` | Crop a clip (the selected one when no id is given) to a rect of normalized left, top, right and bottom edges; without a rect, each edge is inset by 10%. Pass aspect instead of rect to crop to a shape; the result reports sourceSize and cropSize next to cropRect, reported when the source size is known (always for aspect crops) |
| `deleteSoundEffect` | `id` | Delete a sound effect from the timeline |
| `dismissVolumePanel` | — | Dismiss the Volume panel |
| `dragSoundEffectTrack` | `delta`, `id`, `newTrack` | Move a sound effect by delta seconds and, with newTrack, onto a track of its own. The result says whether its start or its track changed |
| `expandMusicClip` | `duration`, `id*` | Set a music or local audio clip's length by moving its end, as dragging the trailing edge of that clip alone does. The end stops at the end of the song and at the next clip on its track, and clampReason says which, or frameRounding when the editor rounds the length to its frames; a length below the editor's minimum is refused, and clips grouped with it stay put |
| `favoriteMusicTrack` | `track` | Save a catalog track, by id or exact title, to the account's saved music |
| `getAudioState` | `id` | Get audio state — speed, volume and mute flag read from the clip |
| `getMusicTrackDetails` | `track` | Get music track details from the track catalog by id or exact title |
| `getMusicTrackList` | `tab` | Get music track list for a tab from the track catalog |
| `getSavedTracks` | — | List the account's saved music tracks |
| `getSyncState` | — | Get sync state — reads real playback and mix state (was hardcoded) |
| `importMedia` | `path` | Import media onto the timeline — uses real addMediaFromPath. Only sandbox-reachable paths work: bundled assets, user-selected files, or ~/Movies; failures name the exact cause. Other elements it changes come back as trim describes (shifted, alsoChanged) |
| `importToMediaBin` | `path*` | Import a media file into the project's media library without adding it to the timeline; returns its alias id |
| `importToMediaPanel` | `folderId`, `path*` | Import a media file into the Media Panel only (opening the panel if closed), as its Import button does. Only sandbox-reachable paths work: bundled assets, user-selected files, or ~/Movies; failures name the exact cause and show no dialog |
| `listMusicTracks` | `license`, `query`, `tab` | List music library songs (max 50) with id, title, artist, duration, licensed/royalty-free flags and audioAssetId |
| `listSoundEffects` | — | List bundled sound-effect names; searchSoundEffects discovers the server catalog |
| `muteSoundEffect` | `id` | Mute a sound effect by id, as muteTrack does: sets its mute flag and keeps its volume |
| `openMediaManager` | `type` | Open the Media Panel in the sidebar, as the toolbar's Media button does; fails if it doesn't open |
| `openMusicLibrary` | — | Open the music library (the toolbar's Audio tool) in the sidebar, or keep it open; returns its tabs, and fails if it doesn't open |
| `openSoundEffectsLibrary` | — | Open the sound effects tool in the sidebar |
| `openVolumePanel` | `id*` | Select a clip and open the Volume panel; returns the clip's volume in panel units (0-100) |
| `previewMusicTrack` | `track` | Preview a catalog track by id or exact title through the product preview player |
| `previewSoundEffect` | `effect` | Play the preview of a sound effect, by catalog id or title |
| `relinkMedia` | `aliasId*`, `path*` | Relink offline media to the file at an absolute path, as Relink Media does once its file picker returns that file: every clip playing it follows, and it can't be undone. Only sandbox-reachable paths work: user-selected files or ~/Movies; a refusal (online media, media the app keeps for a clip, AI-generated media, another media kind, the Trash, a missing or unreadable file) leaves the media as it was |
| `removeMusicTrack` | `id*` | Delete a music clip from the timeline, only when the user asks to remove music; to replace a song, use replaceIds on addMusicTrack |
| `replaceAudio` | `id*`, `path*` | Replace a music clip's audio, as the audio tool's replace flow does |
| `replaceElementMedia` | `id*`, `path*`, `refuseIfRemoving` | Replace a visual clip's source media with another video or photo file, keeping its timeline position, and its length where the new source is long enough; other elements it changes come back as trim describes (shifted, alsoChanged) |
| `replaceSoundEffect` | `effect`, `id` | Replace a sound effect clip's audio with another effect, by catalog id or exact title from searchSoundEffects |
| `searchMedia` | `kind`, `query` | Search the project's imported timeline media by name |
| `searchMusic` | `query*` | Search the music library by text and return up to 20 song titles; listMusicTracks returns ids and metadata |
| `searchSoundEffects` | `category`, `countAllPages`, `query` | Search the sound-effects catalog by text, or browse one category; returns up to 20 ids/titles for addSoundEffect or replaceSoundEffect |
| `showAdjust` | `id` | Show Adjust — scrolls right side panel to bring Adjust tool into view and opens panel with sliders at default |
| `splitSoundEffect` | `id`, `position` | Split a sound effect clip at a time, the playhead by default |
| `trimClip` | `delta`, `id`, `side`, `trim` | Trim a clip's left or right edge by a number of seconds; other elements it changes come back as trim describes (shifted, alsoChanged) |
| `trimMusicClip` | `id*`, `trimEnd` | Trim music clip — now trims via real adapter (was stub) |

### `[inspection]` (43 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `captureFrame` | `atSeconds`, `maxWidth`, `times` | Render the exact composition frame at atSeconds (default: playhead), or one per times entry; images and frames[] follow request order |
| `captureSourceFrames` | `aliasId`, `grid`, `id`, `maxWidth`, `tile`, `times*` | Raw source frames (no transform, crop or effects) of a library item or element at given times; one image per time, in request order. On status running, poll jobStatus |
| `clips` | `fields`, `limit`, `offset`, `rangeEnd`, `rangeStart`, `trackId` | List video clips (id, trackId, start/end, source in/out seconds); filter, project fields, page via nextOffset |
| `detectShots` | `aliasId`, `id`, `includeDissolves`, `minShotSeconds`, `sensitivity` | Cuts in up to 15 min of video: exact source-frame times, project-grid timelineTime to split at, shots, dissolves. If variableFrameRate is true, split at timelineTime rather than sourceTime with sourceFrameCeil. On status running, poll jobStatus |
| `detectSubjects` | `aliasId`, `end`, `id`, `kinds`, `sampleEvery`, `start` | Face/person boxes (0-1, top-left origin, source frame) sampled over a range of at most 600 s; trackId follows a subject within a shot, new after cuts. On status running, poll jobStatus |
| `elements` | `fields`, `limit`, `offset`, `rangeEnd`, `rangeStart`, `trackId` | List timeline elements with metadata (seconds; a text's textPosition is where its anchor (its center unless transformAnchor says otherwise) sits, in normalized canvas [x, y], top-left origin, [0.5, 0.5] centered, omitted when it has transform keyframes); filter by trackId/rangeStart/rangeEnd, project fields, page via nextOffset |
| `exactElementValues` | — | List every element's stored opacity, volume (linear gain) and alpha keyframes as exact decimal text |
| `getAdjustState` | `id` | Get Adjust filter state for selected element — verifies sliders at default (0) |
| `getCanvas` | — | Get the project canvas: width/height in pixels, aspect label (e.g. 9:16) and frameRate in fps |
| `getCapabilities` | — | Global rules for driving the editor: schema version, time/canvas/rotation/color conventions, catalogs and recipes |
| `getCatalogItem` | `id*`, `kind*` | Describe one catalog item: its apply tool/param plus the params the apply tool accepts for it |
| `getElement` | `id*` | One element by id, with applied catalog items and (for text) content, color, alignment, animation and textPosition: where the text's anchor (its center unless transformAnchor says otherwise) sits, in setTextPosition's normalized canvas [x, y] (top-left origin, [0.5, 0.5] centered, 0...1 spans the canvas), omitted when the text has transform keyframes (read getTransform) |
| `getMediaPanelItems` | — | List the Media Panel grid's items in display order |
| `getMediaPanelSort` | — | Get Media Panel sort/filter UI state plus the persisted Project.db values |
| `getToast` | — | Read the currently visible tool-toast, if any |
| `getTransform` | `id*` | Read the pose an element shows at the playhead, by id: normalized canvas x/y (top-left origin, 0.5/0.5 centered, 0...1 spans the canvas), scale (plus scaleY when the height differs), rotation in degrees and mirror flags. hasKeyframes is true when it has transform keyframes, even ones trimmed out of view; a keyframed pose's x/y is the content's centre, and outside the clip it holds the nearest keyframe |
| `getTransformKeyframes` | `id*` | List an element's transform keyframes by id: timeline time, normalized x/y, scale, rotationDegrees, easing |
| `getVolume` | `id*` | Read an element's volume as linear gain 0...10 (0 silent, 1 unity/0 dB, 10 = +20 dB) |
| `jobStatus` | `id*` | Result of a tool call that returned status running, kept for 5 minutes after it finishes; or status running again with progress 0-1 |
| `licensedMusicStatus` | — | Per licensed-music clip: the alias's resolved asset (licensed flag, audioAssetID, availability, window completeness) and the library's managed rows for the song |
| `listCaptionStyles` | — | List style preset names accepted by setCaptionStyle, with category (caption/text/title) and animation |
| `listCatalog` | `category`, `cursor`, `kind*`, `limit`, `query` | List items of one catalog kind, with query / category filtering and cursor paging |
| `listCatalogKinds` | — | List every catalog kind listCatalog serves, with the tool and param that applies each kind |
| `listEffects` | — | List video effect ids applyEffect accepts; the first entry, 'none', clears an effect |
| `listFilters` | — | List color filters applyFilter accepts, with default intensity; 'normal' clears a filter |
| `listFonts` | `limit`, `query`, `tab` | List product catalog fonts (name for setTextFont, display name) for a font tab, optionally filtered by name |
| `listSpeedCurvePresets` | — | List speed-ramp curve preset ids setSpeedCurve accepts |
| `listTextAnimations` | — | List every text animation id setTextAnimation accepts, with display names |
| `listTextPresets` | — | List text style preset names with their category (caption, text, title) and built-in animation |
| `listTransitionsCatalog` | — | List transition ids addTransition accepts as filterId; 'normal' removes a transition |
| `mediaBin` | `includeReferenced` | List media-panel assets available to the open project |
| `mediaStatus` | — | Report whether each clip's source media and text-to-speech audio resolve to a file on disk; ids are 8-character prefixes |
| `operationEntries` | `id*` | List a clip's background operations (e.g. reverse) oldest first, with status and progress fraction |
| `previewVideo` | `aliasId`, `clipMaxWidth`, `durationSeconds`, `frameCount`, `includeClip`, `maxWidth`, `sourceStartSeconds`, `startSeconds` | Render a timeline range (or a media-library asset by aliasId) and return evenly sampled frames as images |
| `previewVideoFrames` | `resultId*` | Fetch a finished previewVideo render's frames by resultId |
| `previewVideoStatus` | `includeFrames` | Poll previewVideo render state (lightweight by default; includeFrames=true for the full result) |
| `rippleState` | — | Get the ripple tier toggles plus the magnet and snap flags |
| `sampleOutputLevel` | `seconds` | Sample the playback output metering tap for N seconds and report peak levels; start playback first |
| `speedPanel` | — | Read the Speed panel's tab, Curves tab visibility and reversed-clip state when presented; always answers selectedIds (the panel edits only these), selectionHasSpeedCurve (true when any selected clip has a speed curve), selectionSpeedCurves (those clips: id, speedCurvePointCount, and speedCurvePreset for a preset), and speedCurves, every clip with a curve (setSpeed removes one). Only selectionHasSpeedCurve says whether the selection has a curve: a flat selection still answers presetRowSelection cell(custom) and hasCurveEditorSession true, which mean the Custom editor is ready, not that a curve exists |
| `state` | — | Get current editor state for the open project |
| `tracks` | — | List timeline tracks for the open project |
| `transitions` | — | List every transition on the composition with its track, adjoining element ids, shader id and duration in seconds |
| `valueFields` | — | List the text each visible tool value field (MCEDraggableValue) shows |

### `[tools]` (27 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `cancelReverse` | `id*` | Cancel a clip's in-flight reverse transcode; returns cancelled and reversed (the clip's state when the cancel was issued; a reverse already applying can still land). Fails with "no reverse in flight" when nothing is running (reversed then says whether an earlier reverse already finished) |
| `clearCrop` | `id*` | Remove any crop from an element by id, restoring its full frame and resetting its crop rotation; result reports sourceSize and cropSize (== sourceSize) next to cropRect, reported when the source size is known |
| `dismissOpacityPanel` | — | Dismiss the Opacity panel |
| `dismissSpeedPanel` | — | Dismiss the Speed panel |
| `dismissTool` | — | Close toolbar tools and non-inspector panels; returns dismissed. Inspector panels (text, transform, volume, speed, opacity, mask, adjust and the like) stay open, even when selectTool opened them. Fails with "no tool to dismiss" and openPanels when nothing like that is open |
| `dismissTransformPanel` | — | Dismiss the Transform panel |
| `dragSpeedPanelCurve` | `preset*`, `settle*` | DEPRECATED: prefer setSpeedCurve({id, preset}). This drives the Speed panel's internal callback, which is currently refused (it crashed the app twice via reflection). |
| `editValueField` | `arrow`, `index`, `match*`, `text` | Type into, or arrow-step, a tool value field through the field's own delegate callbacks |
| `removeSpeedPanelCurves` | — | Clear the curves of the presented Speed panel's selection, as its Remove speed curve button does |
| `reverseClip` | `id*` | Start reversing a video clip without waiting for the transcode; returns the operationIds this call submitted. Fails when the clip is already reversed or nothing was submitted |
| `scrollToTool` | `tool*` | Scroll the right sidebar so the given tool panel is at the top (or closest); a tool on the left rail opens in the panel beside the rail instead |
| `selectSpeedPanelPreset` | `preset*` | DEPRECATED: prefer setSpeedCurve({id, preset}) — the direct path. This drives the Speed panel's internal callback, which is currently refused (it crashed the app twice via reflection). |
| `selectSpeedTab` | `tab*` | Switch the presented Speed panel's tab, as its tab bar does |
| `selectTool` | `tool*` | Open a tool by identifier. A tool on the left rail opens in the panel beside the rail, replacing the panel shown there; other tools open in the right sidebar. Action tools such as reverse run instead of opening a panel |
| `selectVolumeTab` | `tab*` | Switch the presented Volume panel's tab, as its tab bar does |
| `setCrop` | `aspect`, `bottom`, `id*`, `left`, `right`, `top` | Crop zooms the element into a normalized rect (0...1, top-left origin); its on-canvas size is unchanged. Omitted edges use a 10% inset. To crop to a shape or aspect ratio, pass aspect instead of edges. setCrop keeps the element's crop rotation. Results report sourceSize (oriented source pixels) and cropSize (the crop frame in source pixels) next to cropRect, reported when the source size is known (always for aspect crops) |
| `setFade` | `fadeIn`, `fadeOut`, `id*` | Set the audio fade-in and fade-out durations of an element by id; an omitted side is set to 0, removing that fade |
| `setMask` | `centerX`, `centerY`, `cornerRadius`, `dryRun`, `feather`, `id*`, `invert`, `rotation`, `shape*`, `sizeH`, `sizeW` | Shape mask by id in normalized content coords; rectangle masks in place (size kept, outside transparent), unlike setCrop. none removes it |
| `setOpacity` | `id*`, `opacity*` | Set an element's opacity by id; if it has opacity keyframes, edits the keyframe at the playhead |
| `setReversed` | `id*`, `reversed*` | Reverse or restore playback of a video clip by id; selects the clip and can take up to a minute to transcode |
| `setSoundBypass` | `enabled*` | Flip the presented Volume panel's on/off toggle for the selection, as its header switch does |
| `setSpeed` | `id*`, `speed*` | Set an element's constant speed multiplier by id (1 = normal, 2 = 2x faster, shortens the clip); removes any speed curve; other elements it changes come back as trim describes (shifted, alsoChanged) |
| `setSpeedCurve` | `id*`, `preset*` | Apply a speed-ramp curve preset to a video clip by id (resets constant speed to 1x); preset ids from listSpeedCurvePresets; other elements it changes come back as trim describes (shifted, alsoChanged) |
| `setVoiceEnhance` | `enhanceVoice*`, `reduceNoise*` | Commit both Voice Enhance amounts for the selection through the presented Volume panel |
| `setVolume` | `id*`, `volume*` | Set the volume of an element by id as a linear gain (1 = unity) |
| `toggleMaskKeyframe` | `active*` | Add or remove the mask keyframe at the playhead through the open mask tool, on the one selected clip. Adding needs the playhead inside that clip and a shape mask on it; every failure says why |
| `tools` | — | List tool ids and the open tool panels; each presentedTools entry's surface is toolbar (the panel beside the left rail) or inspector (the right sidebar) |

### `[voiceover]` (20 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `cancelVoiceoverRecording` | — | Cancel the voiceover countdown or recording without saving. Fails with "not recording" when neither is in progress |
| `closeTeleprompter` | — | Close the teleprompter overlay |
| `deleteVoiceoverClip` | `id*` | Delete a voiceover clip by its element UUID |
| `getCountdownEnabled` | — | Get whether the recording countdown is enabled and its duration |
| `getTeleprompterText` | — | Get the current teleprompter text and settings |
| `getVoiceoverAudioLevels` | — | Get the current voiceover audio level |
| `getVoiceoverPanelState` | `applyAll`, `enabled` | Get voiceover panel state — reads the panel mode (no product backing) |
| `getVoiceoverRecordingState` | — | Get the current voiceover recording state, duration, and audio level |
| `getVoiceoverState` | — | Read the voiceover clips' volumes |
| `listTeleprompterScriptKeys` | — | List persisted teleprompter scripts by composition ID |
| `listVoiceoverClips` | — | List all voiceover clips in the composition |
| `openTeleprompter` | — | Open the teleprompter overlay |
| `recordVoiceover` | `count`, `duration`, `effect` | Record voiceover — now imports count clips as real voiceover (was stub) |
| `setCountdownEnabled` | `duration`, `enabled*` | Enable or disable the recording countdown |
| `setTeleprompterText` | `fontSize`, `scrollSpeed`, `text*` | Set the teleprompter text content |
| `setVoiceoverVolume` | `applyAll`, `id`, `volume` | Set the volume (0-100) of one voiceover clip, or of every voiceover clip |
| `slipVoiceover` | `id*`, `offset` | Move a voiceover clip along the timeline by an offset in seconds |
| `startVoiceoverRecording` | — | Start recording voiceover audio; returns once recording begins, after the countdown if it is on. Fails with the reason (e.g. microphone access denied, no microphone available, a take already in progress) when no take starts |
| `stopVoiceoverRecording` | — | Stop recording voiceover audio and add the take to the timeline. Fails with the reason (e.g. not recording, the take had no usable audio) when no clip is added |
| `toggleApplyAll` | `enabled` | Toggle apply all — sets the voiceover panel mode (no product backing) |

### `[navigation]` (13 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `appState` | — | Get current app screen (home/editor/loading) |
| `closeProject` | — | Close the current project and return to home |
| `deleteProject` | `id*` | Delete a project by ID |
| `homeSelection` | — | Get home-grid bulk selection (mode + selected project IDs) |
| `newProject` | — | Create and open a new project |
| `openProject` | `id`, `name` | Open an existing project by ID or name |
| `projects` | — | List available projects with names and dates |
| `renameProject` | `id*`, `name*` | Rename a project by ID |
| `saveProject` | — | Save the current project composition to the library database |
| `setTitle` | `name*` | Rename the current project |
| `title` | — | Get the current project title |
| `toggleFavorite` | `id`, `value` | Set a project's favorite status with value, or flip it when value is omitted; the open project when no id is given. Returns isFavorite and changed |
| `togglePin` | `id`, `value` | Set a project's pinned status with value, or flip it when value is omitted; the open project when no id is given. Returns isPinned and changed |

### `[analysis]` (11 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `audioChords` | `duration`, `hop`, `id`, `minDuration`, `start` | Chords over time from 12-bin chroma matched to major, minor, sus and seventh shapes |
| `audioLevels` | `duration`, `hop`, `id`, `start` | RMS level envelope in dBFS for a clip or library item, with its noise floor and speech level |
| `audioOnsets` | `duration`, `id`, `start` | Note and hit onsets in a clip's audio, and the tempo that best fits them |
| `audioSpectrum` | `duration`, `id`, `limit`, `maxHz`, `minHz`, `minProminenceDb`, `resolutionHz`, `start` | Steady tones that stand out of a clip's average spectrum (hum, whine), with frequency, level and prominence |
| `detectCuts` | `duration`, `id`, `sensitivity`, `start` | Camera cuts in a clip or library item, and its shots grouped by angle (e.g. wide and two close-ups) |
| `findPauses` | `duration`, `id`, `minDuration`, `start`, `thresholdDb` | Stretches of near-silence in a clip or library item |
| `frameSheet` | `cellWidth`, `columns`, `id`, `times` | A labelled contact sheet in one image (returned inline, and saved as a PNG): the rendered edit at timeline times, a clip, library item or photo, or many library items at once (one cell each, labelled with its name; items lists them in order) |
| `loudness` | `id` | Integrated loudness (LUFS, ITU-R BS.1770) and sample peak of a clip's span or a library item, measured from the source before any volume. For a timeline clip, integratedLufsAfterVolume is what it plays at after its clip and track volume; set levels from that |
| `probeMedia` | `id` | What a clip's or library item's media holds: duration, whether it has audio and video, channels, sample rate, size and frame rate |
| `quietPoint` | `id`, `seconds*`, `window` | The quietest 10 ms near a time, for landing a cut between words |
| `sampleFrames` | `id`, `maxEdge`, `times*` | Source frames of a clip or library item at given times, as PNGs (the unedited media; use frameSheet with no id, or captureFrame, for the edit) |

### `[playback]` (10 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `getLoop` | — | Get whether looping is enabled |
| `jumpToNextClip` | — | Jump the playhead forward to the next clip boundary on the selected clips' tracks, or the main video track when nothing is selected. Returns `isPlaying` and `playhead` (seconds, or null without an editor) after the jump lands. When playback is not ready, or the playhead is at or past the end of the last clip on those tracks, the jump does not run: `ok: false` with `status` and `error`, and the playhead stays (playback still pauses at the end). If it does not run, retry once when not ready, else tell the creator; never substitute `seek` or another jump |
| `jumpToPreviousClip` | — | Jump the playhead back to the previous clip boundary on the selected clips' tracks, or the main video track when nothing is selected. Returns `isPlaying` and `playhead` (seconds, or null without an editor) after the jump lands. At the very start it runs and stays: `ok: true` with `playhead` unchanged. When playback is not ready, the jump does not run: `ok: false` with `status` and `error`, and the playhead stays. If it does not run, retry once when not ready, else tell the creator; never substitute `seek` or another jump |
| `pause` | — | Pause playback. Returns `isPlaying` and `playhead` (seconds, or null without an editor) after the pause. During a Voiceover take the pause is refused with `ok: false` |
| `play` | — | Start playback. Returns once playback runs, or with ok false when the press was refused, dropped, or unresolved after 20 s. A press made while the player loads, as right after an edit, is held until the load lands; waitedMs says how long. Returns `isPlaying`. |
| `playFromStart` | — | Seek to the beginning and start playback. Waits for playback to start, as `play` does, with `ok: false` plus `error` (and `held` when the press is still held) when the start is refused, dropped, or unresolved after 20 s; refusals answer at once. Returns `isPlaying` and `playhead` (seconds, or null without an editor) once playback starts |
| `seek` | `seconds*` | Move the playhead to a time in seconds, clamped to 0...duration; returns once it is there with playhead, else ok false. While playing returns at once with playing true |
| `setLoop` | `enabled*` | Set looping on or off |
| `step` | `direction`, `frames` | Step the playhead forward or backward by a number of frames from its current position. Returns `isPlaying` and `playhead` (seconds, or null without an editor) after the step. When a preview-override tool stays open, or a recording take is in progress, the step is refused with `ok: false` |
| `togglePlayback` | — | Toggle between play and pause. Toggling to play waits for playback to start, as `play` does, with `ok: false` plus `error` (and `held` when the press is still held) when the start is refused, dropped, or unresolved after 20 s; refusals answer at once. Toggling to pause answers at once. Returns `isPlaying` and `playhead` (seconds, or null without an editor) after the toggle |

### `[captions]` (9 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `captions` | — | List all caption elements with id, text, start/end time in seconds, font, highlight color, and word tokens |
| `deleteCaptions` | `id` | Delete one caption by id, or every caption when id is omitted |
| `editCaption` | `id*`, `text*` | Replace the text of one caption element by id; word timings are re-aligned to the new text |
| `generateCaptions` | `curseWords`, `language`, `source`, `style`, `targetLanguage` | Transcribe the composition's audio into timed caption elements using speech recognition; can take a while |
| `mergeCaptions` | `direction*`, `id*` | Merge a caption with its neighbor to the left or right into one caption; returns the merged caption id |
| `setCaptionHighlightColor` | `color*` | Set the highlight (emphasis) color on every caption; fails when the project has no captions |
| `setCaptionHighlights` | `id*`, `words` | Highlight exactly these words of a caption, as clicking words in the transcript does |
| `setCaptionStyle` | `dryRun`, `id`, `style*` | Apply a named style preset (font, colors, effect, animation) to one caption by id, or to all captions |
| `splitCaption` | `id*`, `time*` | Split one caption into two at a timeline time in seconds; time must fall between its words. Returns the two new ids |

### `[text]` (7 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `applyTextToSpeech` | `id*`, `voice` | Synthesize a text element's text as speech and attach it as that element's voiceover |
| `createTextSticker` | — | Create text sticker — now inserts a real sticker (was stub) |
| `deleteAccountFont` | `id*` | Delete an entry from the account's imported-font library |
| `dragTextHorizontallyBlocked` | — | Drag text horizontally blocked — now verifies real element count via getAllElements (was stub) |
| `importAccountFont` | `path*`, `textId` | Import a font file into the account's imported-font library, which the font picker lists under Imported the next time it opens; with textId, also set it on that text element as picking it there does. Only sandbox-reachable paths work: user-selected files or ~/Movies |
| `listAccountFonts` | — | List the account's imported fonts with the md5 of each stored file |
| `setTextVisibility` | `id*`, `visible` | Show or hide a text element by setting its opacity to 1 or 0 |

### `[export]` (4 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `cancelExport` | — | Cancel an in-progress export |
| `export` | `path*` | Export the current project to a video file |
| `exportStatus` | — | Get current export progress and state |
| `setExportSettings` | `aspectRatio`, `bitrate`, `codec`, `dynamicRange`, `frameRate`, `quality`, `resolution`, `resolutionType` | Set encoder settings for the next export |

### `[color]` (4 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `getColor` | `id*` | Read a clip's colour tools in model units: grade sliders, colour wheels, HSL per band, and tone-curve knots; each tool present also reports its enabled state and intensity in `enabled`/`effectIntensity` — a bypassed grade reads as `enabled: false`, not as no grade. Values are stored before `effectIntensity`; the clip shows value × intensity (hues unscaled). Wheels share the grade's state; a tool missing from `enabled` isn't on the clip; `wheels.*.intensity` is the wheel's own amount |
| `setColorWheel` | `hue`, `id*`, `intensity`, `wheel*` | Set the hue or intensity of one of a clip's colour wheels (shadows, midtones, highlights, global) |
| `setCurve` | `channel*`, `id*`, `knots*` | Replace one channel of a clip's tone curve with the given knots; other channels are kept |
| `setHSL` | `band*`, `hue`, `id*`, `luminance`, `saturation` | Set hue, saturation or luminance for one colour band of a clip's HSL tool; other bands and fields are kept |

### `[settings]` (4 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `projectDynamicRange` | — | Get the open composition's dynamic range |
| `setAspectRatio` | `ratio*` | Set the project aspect ratio (canvas shape) |
| `setFrameRate` | `fps*` | Set the project frame rate |
| `setProjectDynamicRange` | `range*` | Set the project dynamic range (SDR/HDR picker); confirm with projectDynamicRange |

### `[ai]` (3 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `describeClip` | `frames`, `id*` | List what's in a clip, library item or photo with on-device MetaAISceneX: caption categories, captions, topics and vibes with scores, plus an aesthetic score. Use the labels as trackObject prompts |
| `trackObject` | `id*`, `prompt*`, `sampleEvery`, `saveMasks` | Track an object described in words through a clip with SAM 3; returns its normalized box (origin top-left) per sampled frame |
| `transcribeClip` | `background`, `id*`, `language`, `mergeSplitWords` | Transcribe a clip's audio with the captions model, in parallel 3-minute pieces for long recordings; returns each word with start and end (timeline seconds for a clip, source seconds for a library item), without adding captions. A library item goes on the main track first when the timeline holds no other footage, so the person sees it while it transcribes, and is taken off again if transcription fails; clipId is the item's clip on the timeline, for transcriptJumpCut; it also returns lines (phrases with their word ranges, for choosing transcriptJumpCut lines; not for showing the person) and the transcriptId transcriptJumpCut needs |

### `[audio]` (3 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `getSound` | `id*` | Read a clip's volume in dB and its Voice Enhance settings (reduce noise, enhance voice, 0-100) |
| `processAudio` | `chain*`, `id*`, `mode` | Render a clip's or library item's audio through EQ, notches, voice isolation, gain and loudness normalisation, keeping the picture untouched |
| `setSound` | `enhanceVoice`, `id*`, `reduceNoise`, `volumeDb` | Set a clip's volume in dB (boosts above 0 dB) and its Voice Enhance settings, as the Sound panel does |

### `[zoom]` (2 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `getZoom` | — | Get the current zoom level |
| `setZoom` | `level*` | Set the zoom level |

### `[tts]` (1 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `listTTSVoices` | — | List all available text-to-speech voices |

### `[utility]` (1 tools)

| Tool | Parameters | Description |
| --- | --- | --- |
| `wait` | `seconds` | Wait for a specified duration (server-side sleep for deterministic timing in batch mode) |

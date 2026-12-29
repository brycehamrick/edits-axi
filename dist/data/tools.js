// Auto-generated from Edits (BaselMac) MCP tool schemas (280 tools).
// Contains no secrets, tokens, or project IDs.
export const TOOL_CATEGORIES = [
    'navigation',
    'inspection',
    'playback',
    'editing',
    'media',
    'tools',
    'captions',
    'text',
    'color',
    'audio',
    'analysis',
    'ai',
    'voiceover',
    'settings',
    'export',
    'zoom',
    'tts',
    'utility',
];
export const MCP_RESOURCES = [
    { uri: 'metapilot://app-state', name: 'app-state', scope: 'home+editor', desc: 'Current screen plus available actions' },
    { uri: 'metapilot://clips', name: 'clips', scope: 'editor', desc: 'Clip details for the open project' },
    { uri: 'metapilot://elements', name: 'elements', scope: 'editor', desc: 'All timeline elements with metadata' },
    { uri: 'metapilot://overview', name: 'overview', scope: 'home+editor', desc: 'Capabilities, conventions, catalogs and recipes' },
];
export const TOOL_SPECS = [
    {
        "name": "addAdjustmentLayer",
        "cmd": "add-adjustment-layer",
        "category": "editing",
        "desc": "Insert an adjustment layer; without a range the first spans the composition and later ones run 4s at the playhead",
        "params": [
            {
                "name": "durationSeconds",
                "flag": "duration-seconds",
                "type": "number",
                "required": false,
                "desc": "Layer length in seconds (> 0); give with startSeconds, or omit both for the default range"
            },
            {
                "name": "kind",
                "flag": "kind",
                "type": "string",
                "required": false,
                "desc": "Layer kind (case-insensitive)",
                "enum": [
                    "adjust",
                    "filter",
                    "effect"
                ]
            },
            {
                "name": "startSeconds",
                "flag": "start-seconds",
                "type": "number",
                "required": false,
                "desc": "Layer start in seconds (>= 0); give with durationSeconds, or omit both for the default range"
            }
        ]
    },
    {
        "name": "addBeatMarker",
        "cmd": "add-beat-marker",
        "category": "editing",
        "desc": "Add a hand-placed beat marker to a music, sound effect or voiceover element at a source-audio time in seconds",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Audio element UUID (music, sound effect, voiceover)"
            },
            {
                "name": "seconds",
                "flag": "seconds",
                "type": "number",
                "required": true,
                "desc": "Marker position in seconds of the source audio (not timeline time)"
            }
        ]
    },
    {
        "name": "addGif",
        "cmd": "add-gif",
        "category": "media",
        "desc": "Import a .gif file and add it at the playhead as an animated GIF element; other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true,
                "desc": "Absolute path to a file with a .gif extension"
            }
        ]
    },
    {
        "name": "addLibraryMedia",
        "cmd": "add-library-media",
        "category": "media",
        "desc": "Add media library items to the timeline at the playhead, as the media panel's Add does (addMediaPanelItemsToTimeline's atEnd puts one at the end); other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "ids",
                "flag": "ids",
                "type": "array",
                "required": true
            }
        ]
    },
    {
        "name": "addMedia",
        "cmd": "add-media",
        "category": "media",
        "desc": "Import a media file from disk and add it to the timeline. A video or photo goes on the main track at the cut nearest the playhead, and the playhead moves to its end. Audio leaves the playhead alone: with no music or imported audio yet, it starts at 0 and runs to the timeline's end (on an empty timeline, the whole song); otherwise it starts where the first audio track ends and runs to the timeline's end, at least 3 s; either way never past the song's end. The answer gives the clip's start and end; other elements it changes come back as trim describes (shifted, alsoChanged). To place it elsewhere, importToMediaBin it, then addMediaPanelItemsToTimeline with atEnd for the end of the timeline, or startTime for a set time (on a new overlay or audio track)",
        "params": [
            {
                "name": "audioKind",
                "flag": "audio-kind",
                "type": "string",
                "required": false,
                "desc": "For an audio file, the kind of clip to create; omit to keep it as imported audio",
                "enum": [
                    "music",
                    "soundEffect",
                    "voiceover"
                ]
            },
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true,
                "desc": "Absolute path to a video, photo, or audio file"
            }
        ]
    },
    {
        "name": "addMediaPanelItemsToTimeline",
        "cmd": "add-media-panel-items-to-timeline",
        "category": "media",
        "desc": "Add mediaBin alias ids to the timeline in order, at the playhead (video snaps to the nearest cut; asOverlay alone goes at 0; one audio item in a project with no music yet starts at 0 and spans it). atEnd puts one at the end; returns each item's start/end and sourceIn/sourceOut (s); other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "aliasIds",
                "flag": "alias-ids",
                "type": "array",
                "required": true,
                "desc": "Media alias UUIDs from mediaBin, in insert order; must be non-empty"
            },
            {
                "name": "asOverlay",
                "flag": "as-overlay",
                "type": "boolean",
                "required": false,
                "desc": "Place the item on a new overlay track instead of the main track: at 0 when no other placement field is given, otherwise at startTime, at the"
            },
            {
                "name": "atEnd",
                "flag": "at-end",
                "type": "boolean",
                "required": false,
                "desc": "Put the item at the end of the timeline instead of the playhead: a video or photo after the main track's last clip; audio, or anything with "
            },
            {
                "name": "fill",
                "flag": "fill",
                "type": "boolean",
                "required": false,
                "desc": "Zoom main-track clips that leave bars to fill the frame; false keeps the whole shot, e.g. when the person asked to see all of it"
            },
            {
                "name": "sourceIn",
                "flag": "source-in",
                "type": "number",
                "required": false,
                "desc": "Source in-point in seconds (default 0 when sourceOut is set); one alias only. With no startTime, trackId or asOverlay, a trimmed video or ph"
            },
            {
                "name": "sourceOut",
                "flag": "source-out",
                "type": "number",
                "required": false,
                "desc": "Source out-point in seconds, after sourceIn and within the source (default source end); one alias only"
            },
            {
                "name": "startTime",
                "flag": "start-time",
                "type": "number",
                "required": false,
                "desc": "Timeline start in seconds; one alias only, placed on trackId or a new overlay or audio track, never rippling. For the end of the timeline, p"
            },
            {
                "name": "trackId",
                "flag": "track-id",
                "type": "string",
                "required": false,
                "desc": "Existing overlay (or audio, for audio) track from tracks; fails if the range there is occupied. Omit for a new track"
            }
        ]
    },
    {
        "name": "addMusicTrack",
        "cmd": "add-music-track",
        "category": "media",
        "desc": "Add a library song as a music clip, royalty-free or licensed: any track this account may create with, by exact audioAssetId from listMusicTracks or by title (an exact title, else the first search hit). The project's existing music stays: a clip that takes the licensed window starts at 0 if the project has no music clip yet, else at the playhead (to start it at 0 in a project that already has music, move the playhead to 0 first); a track without the licensed flag (e.g. an original sound, type unknown) is added at the playhead. To replace music, pass its clips in replaceIds instead of removing them first; the swap asks the person on its own approval card; a declined card or a refused song changes nothing. Never remove the project's music to add a song. A track the account may not create with, or not of the requested type, is refused and nothing is added. A song longer than 90 s may be added as a 90 s clip (the result's duration is the clip's length); warning \"duration\" means a licensed song is over the per-song share cap",
        "params": [
            {
                "name": "audioAssetId",
                "flag": "audio-asset-id",
                "type": "string",
                "required": false,
                "desc": "Track id or audio asset id from listMusicTracks (wins over track when given)"
            },
            {
                "name": "replaceIds",
                "flag": "replace-ids",
                "type": "array",
                "required": false,
                "desc": "Music clip ids (from elements) this song replaces in one undo step: they go only if the song is added, and it is placed as if they were gone"
            },
            {
                "name": "track",
                "flag": "track",
                "type": "string",
                "required": false,
                "desc": "Song title, used when audioAssetId is omitted: an exact title wins, else the first search hit; \"sample\" takes the first playable royalty-fre"
            },
            {
                "name": "type",
                "flag": "type",
                "type": "string",
                "required": false,
                "desc": "License kind the track must have: any (default), royalty-free or licensed; a track of another kind is refused",
                "enum": [
                    "any",
                    "royalty-free",
                    "licensed"
                ]
            }
        ]
    },
    {
        "name": "addOverlay",
        "cmd": "add-overlay",
        "category": "editing",
        "desc": "Import a video or photo file as a picture-in-picture overlay on a new track at a start time, canvas position and scale",
        "params": [
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true,
                "desc": "Absolute path to a video or photo file (audio is rejected)"
            },
            {
                "name": "scale",
                "flag": "scale",
                "type": "number",
                "required": true,
                "desc": "Uniform scale relative to the canvas, greater than 0 and at most 1"
            },
            {
                "name": "startSeconds",
                "flag": "start-seconds",
                "type": "number",
                "required": true,
                "desc": "Overlay start time in seconds"
            },
            {
                "name": "x",
                "flag": "x",
                "type": "number",
                "required": true,
                "desc": "Horizontal canvas position, normalized 0 to 1; 0.5 centers"
            },
            {
                "name": "y",
                "flag": "y",
                "type": "number",
                "required": true,
                "desc": "Vertical canvas position, normalized 0 to 1; 0.5 centers"
            }
        ]
    },
    {
        "name": "addShape",
        "cmd": "add-shape",
        "category": "editing",
        "desc": "Add a filled rectangle (optionally rounded and translucent) as an overlay on a new top layer, e.g. a box behind a title or a scrim",
        "params": [
            {
                "name": "color",
                "flag": "color",
                "type": "string",
                "required": false,
                "desc": "Fill colour, #RRGGBB or #RRGGBBAA (default white)"
            },
            {
                "name": "cornerRadius",
                "flag": "corner-radius",
                "type": "number",
                "required": false,
                "desc": "Corner radius as a fraction of the canvas width (default 0)"
            },
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false,
                "desc": "Duration in seconds (default 3)"
            },
            {
                "name": "height",
                "flag": "height",
                "type": "number",
                "required": true,
                "desc": "Height as a fraction of the canvas height, above 0 and at most 1, not pixels (300 px on a 2560 px canvas is 0.117)"
            },
            {
                "name": "opacity",
                "flag": "opacity",
                "type": "number",
                "required": false,
                "desc": "Opacity 0-1 (default 1)"
            },
            {
                "name": "startSeconds",
                "flag": "start-seconds",
                "type": "number",
                "required": false,
                "desc": "Timeline start in seconds (default 0)"
            },
            {
                "name": "width",
                "flag": "width",
                "type": "number",
                "required": true,
                "desc": "Width as a fraction of the canvas width, above 0 and at most 1, not pixels (400 px on a 1440 px canvas is 0.278)"
            },
            {
                "name": "x",
                "flag": "x",
                "type": "number",
                "required": false,
                "desc": "Centre x of the box as a canvas fraction, 0-1 from the left edge of the canvas (default 0.5), not pixels. Flush against the top-left corner "
            },
            {
                "name": "y",
                "flag": "y",
                "type": "number",
                "required": false,
                "desc": "Centre y of the box as a canvas fraction, 0-1 from the top edge of the canvas (default 0.5), not pixels. Flush against the top-left corner i"
            }
        ]
    },
    {
        "name": "addSongToComposition",
        "cmd": "add-song-to-composition",
        "category": "media",
        "desc": "Add a library song as a music clip, by exact audioAssetId from listMusicTracks or by title (first hit). The project's existing music stays: a clip that takes the licensed window starts at 0 if the project has no music clip yet, else at the playhead (to start it at 0 in a project that already has music, move the playhead to 0 first); a track without the licensed flag (e.g. an original sound) is added at the playhead. To replace music, pass its clips in replaceIds instead of removing them first; the swap asks the person on its own approval card; a declined card or a refused song changes nothing. Never remove the project's music to add a song. A track this account may not create with is refused and nothing is added; licensed true means the clip took the licensed window",
        "params": [
            {
                "name": "audioAssetId",
                "flag": "audio-asset-id",
                "type": "string",
                "required": false,
                "desc": "Exact audio asset id from listMusicTracks; wins over track"
            },
            {
                "name": "replaceIds",
                "flag": "replace-ids",
                "type": "array",
                "required": false,
                "desc": "Music clip ids (from elements) this song replaces in one undo step: they go only if the song is added, and it is placed as if they were gone"
            },
            {
                "name": "track",
                "flag": "track",
                "type": "string",
                "required": false,
                "desc": "Song title to search; the first hit is added. Used when audioAssetId is omitted"
            }
        ]
    },
    {
        "name": "addSoundEffect",
        "cmd": "add-sound-effect",
        "category": "media",
        "desc": "Add a sound effect at the playhead by catalog id or exact title from searchSoundEffects; answers its start and end",
        "params": [
            {
                "name": "atSeconds",
                "flag": "at-seconds",
                "type": "number",
                "required": false,
                "desc": "Timeline seconds to start at; omit for the playhead, refused at or past the end of a timeline with content (where addMedia leaves it), and s"
            },
            {
                "name": "effect",
                "flag": "effect",
                "type": "string",
                "required": true,
                "desc": "Sound effect id, audioAssetId, or exact title from searchSoundEffects"
            }
        ]
    },
    {
        "name": "addSticker",
        "cmd": "add-sticker",
        "category": "editing",
        "desc": "Add a bitmap sticker overlay at the playhead",
        "params": [
            {
                "name": "atSeconds",
                "flag": "at-seconds",
                "type": "number",
                "required": false,
                "desc": "Timeline seconds to start at; omit for the playhead"
            },
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false,
                "desc": "Seconds on screen, default 5, cut short at the end of the timeline"
            },
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": false,
                "desc": "Required: the sticker's image file, PNG, WebP or GIF (a JPEG is refused)"
            },
            {
                "name": "sticker",
                "flag": "sticker",
                "type": "string",
                "required": false,
                "desc": "Required: any non-empty id you choose; the sticker keeps it"
            }
        ]
    },
    {
        "name": "addStickerFromCutout",
        "cmd": "add-sticker-from-cutout",
        "category": "editing",
        "desc": "Cut the subject out of an element into a masked overlay",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "addText",
        "cmd": "add-text",
        "category": "editing",
        "desc": "Add a text overlay at the playhead",
        "params": [
            {
                "name": "atSeconds",
                "flag": "at-seconds",
                "type": "number",
                "required": false,
                "desc": "Timeline time in seconds to insert at; omit for the playhead"
            },
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false,
                "desc": "Duration in seconds (default 5)"
            },
            {
                "name": "style",
                "flag": "style",
                "type": "string",
                "required": false,
                "desc": "Text style preset name (listTextPresets) the text arrives in, so it never shows in another look; omit for the app's default style"
            },
            {
                "name": "text",
                "flag": "text",
                "type": "string",
                "required": true,
                "desc": "Text content"
            }
        ]
    },
    {
        "name": "addTransition",
        "cmd": "add-transition",
        "category": "editing",
        "desc": "Add a transition at a video-track boundary",
        "params": [
            {
                "name": "dryRun",
                "flag": "dry-run",
                "type": "boolean",
                "required": false,
                "desc": "Validate the call without applying it"
            },
            {
                "name": "durationSeconds",
                "flag": "duration-seconds",
                "type": "number",
                "required": false,
                "desc": "Stored duration in seconds (default 0.5)"
            },
            {
                "name": "filterId",
                "flag": "filter-id",
                "type": "string",
                "required": false,
                "desc": "Transition shader id (default transition_dissolve); normal removes the transition at the boundary"
            },
            {
                "name": "fromId",
                "flag": "from-id",
                "type": "string",
                "required": false,
                "desc": "Element UUID on the outgoing side. Omit for a composition-START fade."
            },
            {
                "name": "toId",
                "flag": "to-id",
                "type": "string",
                "required": false,
                "desc": "Element UUID on the incoming side. Omit for a composition-END fade."
            }
        ],
        "dryRun": true
    },
    {
        "name": "appState",
        "cmd": "app-state",
        "category": "navigation",
        "desc": "Get current app screen (home/editor/loading)",
        "params": []
    },
    {
        "name": "applyAdjust",
        "cmd": "apply-adjust",
        "category": "editing",
        "desc": "Set one Adjust slider on a video clip or adjustment layer by id, in the Adjust tool's units (-100...100). On a part-strength grade, the value you set also renders at that strength. The reply's `enabled` and `effectIntensity` give the grade's state. When `enabled.grade` is false, the change is saved but not visible: tell the person to turn Adjust back on with the panel's bypass switch, since no tool can, and don't remove the grade to get around it. Relative requests — warmer/cooler, brighter/darker, more or less contrast, more or less vivid — use `valueDelta`, which adds to the current value of the named slider in the same units; absolute `value` is only for an explicit 'set X to N'. A positive `valueDelta` on temperature is warmer, a negative one cooler. The reply's `changes` list gives the slider's `previous` and `applied` values, plus `clamped: true` where it clamped. `valueDelta` outside -100...100 is rejected, like `value`. Relative to the stored value; on a part-strength grade the visible change is scaled by its strength. A call that changes nothing answers `ok: false` with the reason as the `error`, and keeps `unchanged: true` alongside. The reply's `grade` gives the resulting value for the named slider, in model units. Put every slider of one request in one `setColorGrade` call: a slider already at its limit is reported in `held` while the others move. A call that changes nothing fails and stops the rest of its batch, and a delta adds again if re-sent, so after a failed batch re-send only the commands that did not run",
        "params": [
            {
                "name": "adjust",
                "flag": "adjust",
                "type": "string",
                "required": false,
                "desc": "Slider to set (case-insensitive); temperature is Warmth, where positive is warmer; none does nothing; use `valueDelta` for a relative step",
                "enum": [
                    "none",
                    "exposure",
                    "contrast",
                    "saturation",
                    "temperature",
                    "tint",
                    "highlights",
                    "shadows",
                    "vibrance",
                    "brightness",
                    "clarity",
                    "whites",
                    "blacks"
                ]
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Video clip or adjustment-layer UUID; omit to target the first timeline element"
            },
            {
                "name": "value",
                "flag": "value",
                "type": "number",
                "required": false,
                "desc": "Slider value in UI units; out-of-range values are rejected. Absolute target — only when the creator names a number; for a relative change us"
            },
            {
                "name": "valueDelta",
                "flag": "value-delta",
                "type": "number",
                "required": false,
                "desc": "Relative step added to the current value of the named slider, in the Adjust tool's units (-100...100); result clamped to the slider's range."
            }
        ]
    },
    {
        "name": "applyEdits",
        "cmd": "apply-edits",
        "category": "editing",
        "desc": "Apply up to 128 trim, slip, move, setSpeed and setVolume edits in order as one undo step; per-edit results, ok false if any edit failed",
        "params": [
            {
                "name": "edits",
                "flag": "edits",
                "type": "string",
                "required": true,
                "desc": "A string holding a JSON array of 1 to 128 edits, applied in order. Each is {\"op\": \"trim\" | \"slip\" | \"move\" | \"setSpeed\" | \"setVolume\"} plus "
            }
        ]
    },
    {
        "name": "applyEffect",
        "cmd": "apply-effect",
        "category": "editing",
        "desc": "Apply a video effect to a video clip, replacing any existing effect; ids come from listEffects",
        "params": [
            {
                "name": "dryRun",
                "flag": "dry-run",
                "type": "boolean",
                "required": false,
                "desc": "Validate the call without applying it"
            },
            {
                "name": "effect",
                "flag": "effect",
                "type": "string",
                "required": true,
                "desc": "Exact effect id from listEffects (e.g. video_shake), or 'none' to remove the clip's effect"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Video clip element UUID"
            }
        ],
        "dryRun": true
    },
    {
        "name": "applyFilter",
        "cmd": "apply-filter",
        "category": "editing",
        "desc": "Apply a catalog filter to a video clip by id",
        "params": [
            {
                "name": "dryRun",
                "flag": "dry-run",
                "type": "boolean",
                "required": false,
                "desc": "Validate the call without applying it"
            },
            {
                "name": "filter",
                "flag": "filter",
                "type": "string",
                "required": true,
                "desc": "Catalog filter id (e.g. subtle), or normal to clear"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Video element UUID"
            },
            {
                "name": "intensity",
                "flag": "intensity",
                "type": "number",
                "required": false,
                "desc": "Intensity, 0...1 (defaults to the catalog default)"
            }
        ],
        "dryRun": true
    },
    {
        "name": "applyLUT",
        "cmd": "apply-lut",
        "category": "editing",
        "desc": "Apply a built-in log-conversion LUT to the clip or Adjust layer with this id; without id, to the selected clips, else the selected Adjust layer, else a new adjustment layer. The result names each element that got it, with its time range. Opens Adjust Presets beside the left rail if it isn't open, replacing the panel shown there",
        "params": [
            {
                "name": "dryRun",
                "flag": "dry-run",
                "type": "boolean",
                "required": false,
                "desc": "Validate the call without applying it"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Video, photo or GIF clip, or Adjust layer, to apply the LUT to; omit to use the selection"
            },
            {
                "name": "table",
                "flag": "table",
                "type": "string",
                "required": true,
                "desc": "LUT name, e.g. SONY_SLOG3_SGAMUT3_TO_REC709 (case-insensitive); invalid names return the valid list"
            }
        ],
        "dryRun": true
    },
    {
        "name": "applySubjectEffect",
        "cmd": "apply-subject-effect",
        "category": "editing",
        "desc": "Import a CutoutMaskStore as a clip's subject mask and apply a subject effect",
        "params": [
            {
                "name": "effect",
                "flag": "effect",
                "type": "string",
                "required": true,
                "desc": "Subject effect filter id, e.g. video_cutout_outline"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Video clip UUID"
            },
            {
                "name": "storePath",
                "flag": "store-path",
                "type": "string",
                "required": true,
                "desc": "Directory holding a CutoutMaskStore exported from iOS: <id>_CutoutMaskStore.data and its <id>/ mask PNGs"
            }
        ]
    },
    {
        "name": "applyTextPreset",
        "cmd": "apply-text-preset",
        "category": "editing",
        "desc": "Apply a named text style preset (font, colour, effect, animation) from the app's text styles, e.g. to all titles at once",
        "params": [
            {
                "name": "dryRun",
                "flag": "dry-run",
                "type": "boolean",
                "required": false
            },
            {
                "name": "ids",
                "flag": "ids",
                "type": "string",
                "required": false,
                "desc": "Comma-separated text overlay UUIDs to restyle together (not captions); opens the presets tool itself. Omit to restyle the selection"
            },
            {
                "name": "name",
                "flag": "name",
                "type": "string",
                "required": true
            }
        ],
        "dryRun": true
    },
    {
        "name": "applyTextToSpeech",
        "cmd": "apply-text-to-speech",
        "category": "text",
        "desc": "Synthesize a text element's text as speech and attach it as that element's voiceover",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Text element UUID (must contain text)"
            },
            {
                "name": "voice",
                "flag": "voice",
                "type": "string",
                "required": false,
                "desc": "Voice id; default picks alex"
            }
        ]
    },
    {
        "name": "audioChords",
        "cmd": "audio-chords",
        "category": "analysis",
        "desc": "Chords over time from 12-bin chroma matched to major, minor, sus and seventh shapes",
        "params": [
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false
            },
            {
                "name": "hop",
                "flag": "hop",
                "type": "number",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "minDuration",
                "flag": "min-duration",
                "type": "number",
                "required": false
            },
            {
                "name": "start",
                "flag": "start",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "audioLevels",
        "cmd": "audio-levels",
        "category": "analysis",
        "desc": "RMS level envelope in dBFS for a clip or library item, with its noise floor and speech level",
        "params": [
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false
            },
            {
                "name": "hop",
                "flag": "hop",
                "type": "number",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "start",
                "flag": "start",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "audioOnsets",
        "cmd": "audio-onsets",
        "category": "analysis",
        "desc": "Note and hit onsets in a clip's audio, and the tempo that best fits them",
        "params": [
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "start",
                "flag": "start",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "audioSpectrum",
        "cmd": "audio-spectrum",
        "category": "analysis",
        "desc": "Steady tones that stand out of a clip's average spectrum (hum, whine), with frequency, level and prominence",
        "params": [
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "limit",
                "flag": "limit",
                "type": "integer",
                "required": false
            },
            {
                "name": "maxHz",
                "flag": "max-hz",
                "type": "number",
                "required": false
            },
            {
                "name": "minHz",
                "flag": "min-hz",
                "type": "number",
                "required": false
            },
            {
                "name": "minProminenceDb",
                "flag": "min-prominence-db",
                "type": "number",
                "required": false
            },
            {
                "name": "resolutionHz",
                "flag": "resolution-hz",
                "type": "number",
                "required": false
            },
            {
                "name": "start",
                "flag": "start",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "autoReframe",
        "cmd": "auto-reframe",
        "category": "editing",
        "desc": "Fill the canvas with each video, subject kept in frame, one undo step; wide shots can become stack2. Returns subjectCoverage. A video already in a split screen fails; undo first",
        "params": [
            {
                "name": "follow",
                "flag": "follow",
                "type": "number",
                "required": false,
                "desc": "heading: share of the trail's offset from centre the crop follows: 0 stays centred, 1 centres the trail"
            },
            {
                "name": "ids",
                "flag": "ids",
                "type": "array",
                "required": false,
                "desc": "Element UUIDs; omit for every video on the main track"
            },
            {
                "name": "lookAhead",
                "flag": "look-ahead",
                "type": "number",
                "required": false,
                "desc": "heading: seconds of footage ahead whose position marks the trail"
            },
            {
                "name": "motion",
                "flag": "motion",
                "type": "string",
                "required": false,
                "desc": "static: one focus point. follow: smoothed position keyframes. heading always follows the trail",
                "enum": [
                    "static",
                    "follow"
                ]
            },
            {
                "name": "subject",
                "flag": "subject",
                "type": "string",
                "required": false,
                "desc": "largestFace, largestPerson, center, heading (the trail ahead of forward-moving POV footage), or {\"trackId\": N} from detectSubjects(id) on th"
            },
            {
                "name": "wideShotPolicy",
                "flag": "wide-shot-policy",
                "type": "string",
                "required": false,
                "desc": "When subjects don't fit one crop: crop (fill anyway) or stack2 (split screen)",
                "enum": [
                    "crop",
                    "stack2"
                ]
            },
            {
                "name": "wideThreshold",
                "flag": "wide-threshold",
                "type": "number",
                "required": false,
                "desc": "Wide when the median subjects' span / fill crop width exceeds this; > 0"
            }
        ]
    },
    {
        "name": "beatMarkers",
        "cmd": "beat-markers",
        "category": "editing",
        "desc": "List an audio element's visible beat markers with timeline and source times",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "browseMusicCategories",
        "cmd": "browse-music-categories",
        "category": "media",
        "desc": "List the music library's browse categories",
        "params": []
    },
    {
        "name": "cancelExport",
        "cmd": "cancel-export",
        "category": "export",
        "desc": "Cancel an in-progress export",
        "params": [],
        "destructive": true
    },
    {
        "name": "cancelReverse",
        "cmd": "cancel-reverse",
        "category": "tools",
        "desc": "Cancel a clip's in-flight reverse transcode; returns cancelled and reversed (the clip's state when the cancel was issued; a reverse already applying can still land). Fails with \"no reverse in flight\" when nothing is running (reversed then says whether an earlier reverse already finished)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ],
        "destructive": true
    },
    {
        "name": "cancelVoiceoverRecording",
        "cmd": "cancel-voiceover-recording",
        "category": "voiceover",
        "desc": "Cancel the voiceover countdown or recording without saving. Fails with \"not recording\" when neither is in progress",
        "params": [],
        "destructive": true
    },
    {
        "name": "captions",
        "cmd": "captions",
        "category": "captions",
        "desc": "List all caption elements with id, text, start/end time in seconds, font, highlight color, and word tokens",
        "params": []
    },
    {
        "name": "captureFrame",
        "cmd": "capture-frame",
        "category": "inspection",
        "desc": "Render the exact composition frame at atSeconds (default: playhead), or one per times entry; images and frames[] follow request order",
        "params": [
            {
                "name": "atSeconds",
                "flag": "at-seconds",
                "type": "number",
                "required": false,
                "desc": "Timeline time in seconds to render; defaults to the current playhead; clamped to the visual content range"
            },
            {
                "name": "maxWidth",
                "flag": "max-width",
                "type": "integer",
                "required": false,
                "desc": "Maximum output width in pixels; aspect ratio preserved"
            },
            {
                "name": "times",
                "flag": "times",
                "type": "string",
                "required": false,
                "desc": "Comma-separated timeline times in seconds; renders one frame per time instead of the single atSeconds frame"
            }
        ]
    },
    {
        "name": "captureSourceFrames",
        "cmd": "capture-source-frames",
        "category": "inspection",
        "desc": "Raw source frames (no transform, crop or effects) of a library item or element at given times; one image per time, in request order. On status running, poll jobStatus",
        "params": [
            {
                "name": "aliasId",
                "flag": "alias-id",
                "type": "string",
                "required": false,
                "desc": "Media-library alias UUID from mediaBin; times are source seconds. Pass this or id"
            },
            {
                "name": "grid",
                "flag": "grid",
                "type": "integer",
                "required": false,
                "desc": "Draw N-1 evenly spaced guide lines each way; 10 gives 10% guides; 0 draws none"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Timeline element UUID; times are timeline seconds mapped through its source in-point and speed"
            },
            {
                "name": "maxWidth",
                "flag": "max-width",
                "type": "integer",
                "required": false,
                "desc": "Maximum width of each frame in pixels; aspect preserved, never upscaled"
            },
            {
                "name": "tile",
                "flag": "tile",
                "type": "string",
                "required": false,
                "desc": "JSON {\"columns\": N}, N 1-12: return one image with the frames in reading order, each labelled with its time; frames shrink so the image stay"
            },
            {
                "name": "times",
                "flag": "times",
                "type": "array",
                "required": true,
                "desc": "Times in seconds within [start, end) of the element (id) or media (aliasId), at most 64; images come back in this order"
            }
        ]
    },
    {
        "name": "clearCrop",
        "cmd": "clear-crop",
        "category": "tools",
        "desc": "Remove any crop from an element by id, restoring its full frame and resetting its crop rotation; result reports sourceSize and cropSize (== sourceSize) next to cropRect, reported when the source size is known",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            }
        ],
        "destructive": true
    },
    {
        "name": "clearSelection",
        "cmd": "clear-selection",
        "category": "editing",
        "desc": "Deselect all elements",
        "params": [],
        "destructive": true
    },
    {
        "name": "clipMetadata",
        "cmd": "clip-metadata",
        "category": "media",
        "desc": "Capture metadata from a clip's source file: date and time shot, GPS location, camera and lens, resolution, frame rate, codec, HDR, audio format",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "clips",
        "cmd": "clips",
        "category": "inspection",
        "desc": "List video clips (id, trackId, start/end, source in/out seconds); filter, project fields, page via nextOffset",
        "params": [
            {
                "name": "fields",
                "flag": "fields",
                "type": "array",
                "required": false,
                "desc": "Keys to return per clip, e.g. id,startTime,endTime,sourceInPoint; omit for all"
            },
            {
                "name": "limit",
                "flag": "limit",
                "type": "integer",
                "required": false,
                "desc": "Maximum rows per page; nextOffset is returned when more remain"
            },
            {
                "name": "offset",
                "flag": "offset",
                "type": "integer",
                "required": false,
                "desc": "Index of the first row (from a previous nextOffset)"
            },
            {
                "name": "rangeEnd",
                "flag": "range-end",
                "type": "number",
                "required": false,
                "desc": "Seconds; pass with rangeStart"
            },
            {
                "name": "rangeStart",
                "flag": "range-start",
                "type": "number",
                "required": false,
                "desc": "Seconds; with rangeEnd, only clips overlapping [rangeStart, rangeEnd)"
            },
            {
                "name": "trackId",
                "flag": "track-id",
                "type": "string",
                "required": false,
                "desc": "Only clips on this track (UUID from tracks)"
            }
        ]
    },
    {
        "name": "closeProject",
        "cmd": "close-project",
        "category": "navigation",
        "desc": "Close the current project and return to home",
        "params": [],
        "destructive": true
    },
    {
        "name": "closeTeleprompter",
        "cmd": "close-teleprompter",
        "category": "voiceover",
        "desc": "Close the teleprompter overlay",
        "params": []
    },
    {
        "name": "convertToMain",
        "cmd": "convert-to-main",
        "category": "editing",
        "desc": "Convert an overlay clip back to a main lane",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "convertToOverlay",
        "cmd": "convert-to-overlay",
        "category": "editing",
        "desc": "Convert a main-track clip to an overlay lane",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "copy",
        "cmd": "copy",
        "category": "editing",
        "desc": "Copy elements by ids to this project's clipboard for a later paste, leaving the selection alone; omit ids to copy the selected elements. Fails whole when an id is unknown, before changing anything. Naming one group member copies the whole group (groupedIds names the rest)",
        "params": [
            {
                "name": "ids",
                "flag": "ids",
                "type": "array",
                "required": false,
                "desc": "Element UUIDs to copy; omit to copy the selected elements"
            }
        ]
    },
    {
        "name": "createTextSticker",
        "cmd": "create-text-sticker",
        "category": "text",
        "desc": "Create text sticker — now inserts a real sticker (was stub)",
        "params": []
    },
    {
        "name": "cropClip",
        "cmd": "crop-clip",
        "category": "media",
        "desc": "Crop a clip (the selected one when no id is given) to a rect of normalized left, top, right and bottom edges; without a rect, each edge is inset by 10%. Pass aspect instead of rect to crop to a shape; the result reports sourceSize and cropSize next to cropRect, reported when the source size is known (always for aspect crops)",
        "params": [
            {
                "name": "aspect",
                "flag": "aspect",
                "type": "string",
                "required": false,
                "desc": "Crop to this shape instead of rect: aspect \"W:H\" with two positive numbers, e.g. \"1:1\", \"4:5\", \"9:16\", \"16:9\". Cannot be combined with rect."
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "rect",
                "flag": "rect",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "cut",
        "cmd": "cut",
        "category": "editing",
        "desc": "Copy elements by ids to the clipboard and remove them, leaving the selection alone except for the cut ids; omit ids to cut the selected elements. Fails whole when an id is unknown, before changing anything. Naming one group member cuts the whole group (groupedIds names the rest). Gaps on the main track close. Other elements it changes come back as trim describes (shifted, alsoChanged); overlays anchored to a cut main clip may go with it, and paste does not bring them back",
        "params": [
            {
                "name": "ids",
                "flag": "ids",
                "type": "array",
                "required": false,
                "desc": "Element UUIDs to cut in one undo step; omit to cut the selected elements"
            }
        ]
    },
    {
        "name": "delete",
        "cmd": "delete",
        "category": "editing",
        "desc": "Delete elements by ids, leaving the selection alone except for the deleted ids; omit ids to delete the selected elements. Fails whole when an id is unknown, before changing anything, and fails when it removes nothing (nothing selected or nothing deletable). Naming one group member acts on the whole group (groupedIds names the rest). Other elements it changes come back as trim describes (shifted, alsoChanged); overlays anchored to a deleted main clip may go with it",
        "params": [
            {
                "name": "ids",
                "flag": "ids",
                "type": "array",
                "required": false,
                "desc": "Element UUIDs to delete in one undo step; omit to delete the selected elements"
            }
        ],
        "destructive": true
    },
    {
        "name": "deleteAccountFont",
        "cmd": "delete-account-font",
        "category": "text",
        "desc": "Delete an entry from the account's imported-font library",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ],
        "destructive": true
    },
    {
        "name": "deleteCaptions",
        "cmd": "delete-captions",
        "category": "captions",
        "desc": "Delete one caption by id, or every caption when id is omitted",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Caption element UUID; omit to delete all captions"
            }
        ],
        "destructive": true
    },
    {
        "name": "deleteProject",
        "cmd": "delete-project",
        "category": "navigation",
        "desc": "Delete a project by ID",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ],
        "destructive": true
    },
    {
        "name": "deleteSoundEffect",
        "cmd": "delete-sound-effect",
        "category": "media",
        "desc": "Delete a sound effect from the timeline",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            }
        ],
        "destructive": true
    },
    {
        "name": "deleteVoiceoverClip",
        "cmd": "delete-voiceover-clip",
        "category": "voiceover",
        "desc": "Delete a voiceover clip by its element UUID",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ],
        "destructive": true
    },
    {
        "name": "describeClip",
        "cmd": "describe-clip",
        "category": "ai",
        "desc": "List what's in a clip, library item or photo with on-device MetaAISceneX: caption categories, captions, topics and vibes with scores, plus an aesthetic score. Use the labels as trackObject prompts",
        "params": [
            {
                "name": "frames",
                "flag": "frames",
                "type": "integer",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "detectCuts",
        "cmd": "detect-cuts",
        "category": "analysis",
        "desc": "Camera cuts in a clip or library item, and its shots grouped by angle (e.g. wide and two close-ups)",
        "params": [
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "sensitivity",
                "flag": "sensitivity",
                "type": "number",
                "required": false
            },
            {
                "name": "start",
                "flag": "start",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "detectShots",
        "cmd": "detect-shots",
        "category": "inspection",
        "desc": "Cuts in up to 15 min of video: exact source-frame times, project-grid timelineTime to split at, shots, dissolves. If variableFrameRate is true, split at timelineTime rather than sourceTime with sourceFrameCeil. On status running, poll jobStatus",
        "params": [
            {
                "name": "aliasId",
                "flag": "alias-id",
                "type": "string",
                "required": false,
                "desc": "Media-library alias UUID from mediaBin. Pass this or id"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Timeline element UUID; timeline times map through its in-point, speed and reversal. Speed-ramped clips are refused"
            },
            {
                "name": "includeDissolves",
                "flag": "include-dissolves",
                "type": "boolean",
                "required": false,
                "desc": "Report fades and dissolves as start-end ranges instead of cuts at their midpoint"
            },
            {
                "name": "minShotSeconds",
                "flag": "min-shot-seconds",
                "type": "number",
                "required": false,
                "desc": "Cuts closer than this many seconds merge, keeping the stronger"
            },
            {
                "name": "sensitivity",
                "flag": "sensitivity",
                "type": "number",
                "required": false,
                "desc": "Higher finds more cuts, including between similar-looking shots"
            }
        ]
    },
    {
        "name": "detectSubjects",
        "cmd": "detect-subjects",
        "category": "inspection",
        "desc": "Face/person boxes (0-1, top-left origin, source frame) sampled over a range of at most 600 s; trackId follows a subject within a shot, new after cuts. On status running, poll jobStatus",
        "params": [
            {
                "name": "aliasId",
                "flag": "alias-id",
                "type": "string",
                "required": false,
                "desc": "Media-library alias UUID from mediaBin; times are source seconds. Pass this or id"
            },
            {
                "name": "end",
                "flag": "end",
                "type": "number",
                "required": false,
                "desc": "Last sample time in seconds; omit for the end of the media or element"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Timeline element UUID; times are timeline seconds"
            },
            {
                "name": "kinds",
                "flag": "kinds",
                "type": "array",
                "required": false,
                "desc": "Any of \"face\", \"person\"; default both"
            },
            {
                "name": "sampleEvery",
                "flag": "sample-every",
                "type": "number",
                "required": false,
                "desc": "Seconds between samples; at most 2400 samples per call"
            },
            {
                "name": "start",
                "flag": "start",
                "type": "number",
                "required": false,
                "desc": "First sample time in seconds; omit for the start of the media or element"
            }
        ]
    },
    {
        "name": "dismissOpacityPanel",
        "cmd": "dismiss-opacity-panel",
        "category": "tools",
        "desc": "Dismiss the Opacity panel",
        "params": []
    },
    {
        "name": "dismissSpeedPanel",
        "cmd": "dismiss-speed-panel",
        "category": "tools",
        "desc": "Dismiss the Speed panel",
        "params": []
    },
    {
        "name": "dismissToast",
        "cmd": "dismiss-toast",
        "category": "editing",
        "desc": "Dismiss the currently visible tool-toast, if any",
        "params": []
    },
    {
        "name": "dismissTool",
        "cmd": "dismiss-tool",
        "category": "tools",
        "desc": "Close toolbar tools and non-inspector panels; returns dismissed. Inspector panels (text, transform, volume, speed, opacity, mask, adjust and the like) stay open, even when selectTool opened them. Fails with \"no tool to dismiss\" and openPanels when nothing like that is open",
        "params": []
    },
    {
        "name": "dismissTransformPanel",
        "cmd": "dismiss-transform-panel",
        "category": "tools",
        "desc": "Dismiss the Transform panel",
        "params": []
    },
    {
        "name": "dismissVolumePanel",
        "cmd": "dismiss-volume-panel",
        "category": "media",
        "desc": "Dismiss the Volume panel",
        "params": []
    },
    {
        "name": "dragSoundEffectTrack",
        "cmd": "drag-sound-effect-track",
        "category": "media",
        "desc": "Move a sound effect by delta seconds and, with newTrack, onto a track of its own. The result says whether its start or its track changed",
        "params": [
            {
                "name": "delta",
                "flag": "delta",
                "type": "number",
                "required": false,
                "desc": "Seconds to move its start by; negative moves it earlier"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Element id of the sound effect"
            },
            {
                "name": "newTrack",
                "flag": "new-track",
                "type": "boolean",
                "required": false,
                "desc": "Also move it onto a track of its own; an effect already alone on its track keeps it"
            }
        ]
    },
    {
        "name": "dragSpeedPanelCurve",
        "cmd": "drag-speed-panel-curve",
        "category": "tools",
        "desc": "DEPRECATED: prefer setSpeedCurve({id, preset}). This drives the Speed panel's internal callback, which is currently refused (it crashed the app twice via reflection).",
        "params": [
            {
                "name": "preset",
                "flag": "preset",
                "type": "string",
                "required": true
            },
            {
                "name": "settle",
                "flag": "settle",
                "type": "boolean",
                "required": true
            }
        ],
        "deprecated": "Use setSpeedCurve instead (reflection callback crashes the app)."
    },
    {
        "name": "dragTextHorizontallyBlocked",
        "cmd": "drag-text-horizontally-blocked",
        "category": "text",
        "desc": "Drag text horizontally blocked — now verifies real element count via getAllElements (was stub)",
        "params": []
    },
    {
        "name": "duplicate",
        "cmd": "duplicate",
        "category": "editing",
        "desc": "Duplicate an element by id; returns cloneId, trackId, start/end, sourceIn/sourceOut (s). Main-track clips shift only with rippleMainTrack; other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "placement",
                "flag": "placement",
                "type": "string",
                "required": false,
                "desc": "afterOriginal: starts at the original's end; newTrackSameTime: same start on a new track; atPlayhead: starts at the playhead",
                "enum": [
                    "afterOriginal",
                    "newTrackSameTime",
                    "atPlayhead"
                ]
            },
            {
                "name": "rippleMainTrack",
                "flag": "ripple-main-track",
                "type": "boolean",
                "required": false,
                "desc": "Insert into the main track and push later clips back; when false a clone that would shift clips goes on a new track"
            }
        ]
    },
    {
        "name": "editCaption",
        "cmd": "edit-caption",
        "category": "captions",
        "desc": "Replace the text of one caption element by id; word timings are re-aligned to the new text",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Caption element UUID (from captions)"
            },
            {
                "name": "text",
                "flag": "text",
                "type": "string",
                "required": true,
                "desc": "New caption text"
            }
        ]
    },
    {
        "name": "editText",
        "cmd": "edit-text",
        "category": "editing",
        "desc": "Replace the text content of a text element by id",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Text element UUID; non-text elements are rejected"
            },
            {
                "name": "text",
                "flag": "text",
                "type": "string",
                "required": true,
                "desc": "New text content"
            }
        ]
    },
    {
        "name": "editValueField",
        "cmd": "edit-value-field",
        "category": "tools",
        "desc": "Type into, or arrow-step, a tool value field through the field's own delegate callbacks",
        "params": [
            {
                "name": "arrow",
                "flag": "arrow",
                "type": "string",
                "required": false,
                "desc": "Arrow key to send, stepping the value. Pass exactly one of text or arrow",
                "enum": [
                    "up",
                    "down"
                ]
            },
            {
                "name": "index",
                "flag": "index",
                "type": "integer",
                "required": false,
                "desc": "Which of the fields showing match, 0-based in view order"
            },
            {
                "name": "match",
                "flag": "match",
                "type": "string",
                "required": true,
                "desc": "The text the field shows now, exactly. Exactly one visible field must show it unless index picks one; a refusal lists every field's text"
            },
            {
                "name": "text",
                "flag": "text",
                "type": "string",
                "required": false,
                "desc": "Text to type, committed as Return does. Pass exactly one of text or arrow"
            }
        ]
    },
    {
        "name": "elements",
        "cmd": "elements",
        "category": "inspection",
        "desc": "List timeline elements with metadata (seconds; a text's textPosition is where its anchor (its center unless transformAnchor says otherwise) sits, in normalized canvas [x, y], top-left origin, [0.5, 0.5] centered, omitted when it has transform keyframes); filter by trackId/rangeStart/rangeEnd, project fields, page via nextOffset",
        "params": [
            {
                "name": "fields",
                "flag": "fields",
                "type": "array",
                "required": false,
                "desc": "Keys to return per element, e.g. id,startTime,endTime,sourceInPoint; omit for all"
            },
            {
                "name": "limit",
                "flag": "limit",
                "type": "integer",
                "required": false,
                "desc": "Maximum rows per page; nextOffset is returned when more remain"
            },
            {
                "name": "offset",
                "flag": "offset",
                "type": "integer",
                "required": false,
                "desc": "Index of the first row (from a previous nextOffset)"
            },
            {
                "name": "rangeEnd",
                "flag": "range-end",
                "type": "number",
                "required": false,
                "desc": "Seconds; pass with rangeStart"
            },
            {
                "name": "rangeStart",
                "flag": "range-start",
                "type": "number",
                "required": false,
                "desc": "Seconds; with rangeEnd, only elements overlapping [rangeStart, rangeEnd)"
            },
            {
                "name": "trackId",
                "flag": "track-id",
                "type": "string",
                "required": false,
                "desc": "Only elements on this track (UUID from tracks)"
            }
        ]
    },
    {
        "name": "exactElementValues",
        "cmd": "exact-element-values",
        "category": "inspection",
        "desc": "List every element's stored opacity, volume (linear gain) and alpha keyframes as exact decimal text",
        "params": []
    },
    {
        "name": "expandMusicClip",
        "cmd": "expand-music-clip",
        "category": "media",
        "desc": "Set a music or local audio clip's length by moving its end, as dragging the trailing edge of that clip alone does. The end stops at the end of the song and at the next clip on its track, and clampReason says which, or frameRounding when the editor rounds the length to its frames; a length below the editor's minimum is refused, and clips grouped with it stay put",
        "params": [
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false,
                "desc": "Seconds the clip lasts afterwards"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element id of the music or local audio clip"
            }
        ]
    },
    {
        "name": "export",
        "cmd": "export",
        "category": "export",
        "desc": "Export the current project to a video file",
        "params": [
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true,
                "desc": "Absolute path for the output file. Export writes only a new file: pick a path where nothing exists yet, or the export is refused; an existin"
            }
        ],
        "destructive": true
    },
    {
        "name": "exportStatus",
        "cmd": "export-status",
        "category": "export",
        "desc": "Get current export progress and state",
        "params": []
    },
    {
        "name": "extractAudio",
        "cmd": "extract-audio",
        "category": "editing",
        "desc": "Extract a video clip's audio onto a new music track; runs in the background, so check elements for the new clip",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Video clip UUID (must have source media)"
            }
        ]
    },
    {
        "name": "favoriteMusicTrack",
        "cmd": "favorite-music-track",
        "category": "media",
        "desc": "Save a catalog track, by id or exact title, to the account's saved music",
        "params": [
            {
                "name": "track",
                "flag": "track",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "findPauses",
        "cmd": "find-pauses",
        "category": "analysis",
        "desc": "Stretches of near-silence in a clip or library item",
        "params": [
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "minDuration",
                "flag": "min-duration",
                "type": "number",
                "required": false
            },
            {
                "name": "start",
                "flag": "start",
                "type": "number",
                "required": false
            },
            {
                "name": "thresholdDb",
                "flag": "threshold-db",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "frameSheet",
        "cmd": "frame-sheet",
        "category": "analysis",
        "desc": "A labelled contact sheet in one image (returned inline, and saved as a PNG): the rendered edit at timeline times, a clip, library item or photo, or many library items at once (one cell each, labelled with its name; items lists them in order)",
        "params": [
            {
                "name": "cellWidth",
                "flag": "cell-width",
                "type": "integer",
                "required": false
            },
            {
                "name": "columns",
                "flag": "columns",
                "type": "integer",
                "required": false,
                "desc": "Columns in the contact sheet, 1 to 48"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Timeline clip or library item id, or several comma-separated for one cell each (a video's middle frame); omit to render the edit"
            },
            {
                "name": "times",
                "flag": "times",
                "type": "string",
                "required": false,
                "desc": "Comma-separated times: timeline seconds for the edit or a clip, source seconds for a library item; omit for six across a clip. Ignored for a"
            }
        ]
    },
    {
        "name": "generateCaptions",
        "cmd": "generate-captions",
        "category": "captions",
        "desc": "Transcribe the composition's audio into timed caption elements using speech recognition; can take a while",
        "params": [
            {
                "name": "curseWords",
                "flag": "curse-words",
                "type": "boolean",
                "required": false,
                "desc": "Keep profanity as spoken; false censors it"
            },
            {
                "name": "language",
                "flag": "language",
                "type": "string",
                "required": false,
                "desc": "BCP 47 transcription language, e.g. en; omit for the device language"
            },
            {
                "name": "source",
                "flag": "source",
                "type": "string",
                "required": false,
                "desc": "Audio to transcribe",
                "enum": [
                    "video",
                    "voiceover",
                    "importedAudio",
                    "all"
                ]
            },
            {
                "name": "style",
                "flag": "style",
                "type": "string",
                "required": false,
                "desc": "Caption style preset name (listCaptionStyles) the captions arrive in, so they never show in another look; omit for the captions panel's firs"
            },
            {
                "name": "targetLanguage",
                "flag": "target-language",
                "type": "string",
                "required": false,
                "desc": "BCP 47 language to add a translated caption track in, e.g. es; omit for none"
            }
        ]
    },
    {
        "name": "getAdjustState",
        "cmd": "get-adjust-state",
        "category": "inspection",
        "desc": "Get Adjust filter state for selected element — verifies sliders at default (0)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "getAudioState",
        "cmd": "get-audio-state",
        "category": "media",
        "desc": "Get audio state — speed, volume and mute flag read from the clip",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "getCanvas",
        "cmd": "get-canvas",
        "category": "inspection",
        "desc": "Get the project canvas: width/height in pixels, aspect label (e.g. 9:16) and frameRate in fps",
        "params": []
    },
    {
        "name": "getCapabilities",
        "cmd": "get-capabilities",
        "category": "inspection",
        "desc": "Global rules for driving the editor: schema version, time/canvas/rotation/color conventions, catalogs and recipes",
        "params": []
    },
    {
        "name": "getCatalogItem",
        "cmd": "get-catalog-item",
        "category": "inspection",
        "desc": "Describe one catalog item: its apply tool/param plus the params the apply tool accepts for it",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "kind",
                "flag": "kind",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "getColor",
        "cmd": "get-color",
        "category": "color",
        "desc": "Read a clip's colour tools in model units: grade sliders, colour wheels, HSL per band, and tone-curve knots; each tool present also reports its enabled state and intensity in `enabled`/`effectIntensity` — a bypassed grade reads as `enabled: false`, not as no grade. Values are stored before `effectIntensity`; the clip shows value × intensity (hues unscaled). Wheels share the grade's state; a tool missing from `enabled` isn't on the clip; `wheels.*.intensity` is the wheel's own amount",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "getCountdownEnabled",
        "cmd": "get-countdown-enabled",
        "category": "voiceover",
        "desc": "Get whether the recording countdown is enabled and its duration",
        "params": []
    },
    {
        "name": "getElement",
        "cmd": "get-element",
        "category": "inspection",
        "desc": "One element by id, with applied catalog items and (for text) content, color, alignment, animation and textPosition: where the text's anchor (its center unless transformAnchor says otherwise) sits, in setTextPosition's normalized canvas [x, y] (top-left origin, [0.5, 0.5] centered, 0...1 spans the canvas), omitted when the text has transform keyframes (read getTransform)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "getLoop",
        "cmd": "get-loop",
        "category": "playback",
        "desc": "Get whether looping is enabled",
        "params": []
    },
    {
        "name": "getMediaPanelItems",
        "cmd": "get-media-panel-items",
        "category": "inspection",
        "desc": "List the Media Panel grid's items in display order",
        "params": []
    },
    {
        "name": "getMediaPanelSort",
        "cmd": "get-media-panel-sort",
        "category": "inspection",
        "desc": "Get Media Panel sort/filter UI state plus the persisted Project.db values",
        "params": []
    },
    {
        "name": "getMusicTrackDetails",
        "cmd": "get-music-track-details",
        "category": "media",
        "desc": "Get music track details from the track catalog by id or exact title",
        "params": [
            {
                "name": "track",
                "flag": "track",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "getMusicTrackList",
        "cmd": "get-music-track-list",
        "category": "media",
        "desc": "Get music track list for a tab from the track catalog",
        "params": [
            {
                "name": "tab",
                "flag": "tab",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "getSavedTracks",
        "cmd": "get-saved-tracks",
        "category": "media",
        "desc": "List the account's saved music tracks",
        "params": []
    },
    {
        "name": "getSound",
        "cmd": "get-sound",
        "category": "audio",
        "desc": "Read a clip's volume in dB and its Voice Enhance settings (reduce noise, enhance voice, 0-100)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "getSyncState",
        "cmd": "get-sync-state",
        "category": "media",
        "desc": "Get sync state — reads real playback and mix state (was hardcoded)",
        "params": []
    },
    {
        "name": "getTeleprompterText",
        "cmd": "get-teleprompter-text",
        "category": "voiceover",
        "desc": "Get the current teleprompter text and settings",
        "params": []
    },
    {
        "name": "getToast",
        "cmd": "get-toast",
        "category": "inspection",
        "desc": "Read the currently visible tool-toast, if any",
        "params": []
    },
    {
        "name": "getTransform",
        "cmd": "get-transform",
        "category": "inspection",
        "desc": "Read the pose an element shows at the playhead, by id: normalized canvas x/y (top-left origin, 0.5/0.5 centered, 0...1 spans the canvas), scale (plus scaleY when the height differs), rotation in degrees and mirror flags. hasKeyframes is true when it has transform keyframes, even ones trimmed out of view; a keyframed pose's x/y is the content's centre, and outside the clip it holds the nearest keyframe",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            }
        ]
    },
    {
        "name": "getTransformKeyframes",
        "cmd": "get-transform-keyframes",
        "category": "inspection",
        "desc": "List an element's transform keyframes by id: timeline time, normalized x/y, scale, rotationDegrees, easing",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            }
        ]
    },
    {
        "name": "getVoiceoverAudioLevels",
        "cmd": "get-voiceover-audio-levels",
        "category": "voiceover",
        "desc": "Get the current voiceover audio level",
        "params": []
    },
    {
        "name": "getVoiceoverPanelState",
        "cmd": "get-voiceover-panel-state",
        "category": "voiceover",
        "desc": "Get voiceover panel state — reads the panel mode (no product backing)",
        "params": [
            {
                "name": "applyAll",
                "flag": "apply-all",
                "type": "string",
                "required": false
            },
            {
                "name": "enabled",
                "flag": "enabled",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "getVoiceoverRecordingState",
        "cmd": "get-voiceover-recording-state",
        "category": "voiceover",
        "desc": "Get the current voiceover recording state, duration, and audio level",
        "params": []
    },
    {
        "name": "getVoiceoverState",
        "cmd": "get-voiceover-state",
        "category": "voiceover",
        "desc": "Read the voiceover clips' volumes",
        "params": []
    },
    {
        "name": "getVolume",
        "cmd": "get-volume",
        "category": "inspection",
        "desc": "Read an element's volume as linear gain 0...10 (0 silent, 1 unity/0 dB, 10 = +20 dB)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            }
        ]
    },
    {
        "name": "getZoom",
        "cmd": "get-zoom",
        "category": "zoom",
        "desc": "Get the current zoom level",
        "params": []
    },
    {
        "name": "group",
        "cmd": "group",
        "category": "editing",
        "desc": "Group elements by ids, as hand Group: one new link group for the listed elements, merging whole pre-existing groups. Selection unchanged. Refused for empty ids, unknown ids, fewer than two elements, or elements already in one link group. Returns {linkGroupId, members} (id, kind, name, start, duration, track, sourceStart, sourceEnd, sourceDuration, speed, seconds); positions and offsets kept",
        "params": [
            {
                "name": "ids",
                "flag": "ids",
                "type": "array",
                "required": true,
                "desc": "Element UUIDs to link under one new link group"
            }
        ]
    },
    {
        "name": "homeSelection",
        "cmd": "home-selection",
        "category": "navigation",
        "desc": "Get home-grid bulk selection (mode + selected project IDs)",
        "params": []
    },
    {
        "name": "importAccountFont",
        "cmd": "import-account-font",
        "category": "text",
        "desc": "Import a font file into the account's imported-font library, which the font picker lists under Imported the next time it opens; with textId, also set it on that text element as picking it there does. Only sandbox-reachable paths work: user-selected files or ~/Movies",
        "params": [
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true,
                "desc": "Absolute path of a .ttf or .otf file, or ~/ for the app's home (~/Movies reaches the user's Movies)"
            },
            {
                "name": "textId",
                "flag": "text-id",
                "type": "string",
                "required": false,
                "desc": "Text element to set the imported font on; checked before anything is imported"
            }
        ]
    },
    {
        "name": "importLUT",
        "cmd": "import-lut",
        "category": "editing",
        "desc": "Import a .cube LUT file into the LUT library, as Adjust > Presets > LUTs > Import LUT does for one file, then apply it to the clip or Adjust layer with this id; without id, to the selected clips, else the selected Adjust layer, else a new adjustment layer. Only sandbox-reachable paths work: user-selected files or ~/Movies; a refused file or target imports nothing",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Video, photo or GIF clip, or Adjust layer, to apply the LUT to; omit to use the selection"
            },
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true,
                "desc": "Absolute path of a .cube LUT file, or ~/ for the app's home (~/Movies reaches the user's Movies)"
            }
        ]
    },
    {
        "name": "importMedia",
        "cmd": "import-media",
        "category": "media",
        "desc": "Import media onto the timeline — uses real addMediaFromPath. Only sandbox-reachable paths work: bundled assets, user-selected files, or ~/Movies; failures name the exact cause. Other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "importToMediaBin",
        "cmd": "import-to-media-bin",
        "category": "media",
        "desc": "Import a media file into the project's media library without adding it to the timeline; returns its alias id",
        "params": [
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true,
                "desc": "Absolute path to a video, photo, or audio file"
            }
        ]
    },
    {
        "name": "importToMediaPanel",
        "cmd": "import-to-media-panel",
        "category": "media",
        "desc": "Import a media file into the Media Panel only (opening the panel if closed), as its Import button does. Only sandbox-reachable paths work: bundled assets, user-selected files, or ~/Movies; failures name the exact cause and show no dialog",
        "params": [
            {
                "name": "folderId",
                "flag": "folder-id",
                "type": "string",
                "required": false
            },
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "jobStatus",
        "cmd": "job-status",
        "category": "inspection",
        "desc": "Result of a tool call that returned status running, kept for 5 minutes after it finishes; or status running again with progress 0-1",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "The jobId from the running response"
            }
        ]
    },
    {
        "name": "jumpToNextClip",
        "cmd": "jump-to-next-clip",
        "category": "playback",
        "desc": "Jump the playhead forward to the next clip boundary on the selected clips' tracks, or the main video track when nothing is selected. Returns `isPlaying` and `playhead` (seconds, or null without an editor) after the jump lands. When playback is not ready, or the playhead is at or past the end of the last clip on those tracks, the jump does not run: `ok: false` with `status` and `error`, and the playhead stays (playback still pauses at the end). If it does not run, retry once when not ready, else tell the creator; never substitute `seek` or another jump",
        "params": []
    },
    {
        "name": "jumpToPreviousClip",
        "cmd": "jump-to-previous-clip",
        "category": "playback",
        "desc": "Jump the playhead back to the previous clip boundary on the selected clips' tracks, or the main video track when nothing is selected. Returns `isPlaying` and `playhead` (seconds, or null without an editor) after the jump lands. At the very start it runs and stays: `ok: true` with `playhead` unchanged. When playback is not ready, the jump does not run: `ok: false` with `status` and `error`, and the playhead stays. If it does not run, retry once when not ready, else tell the creator; never substitute `seek` or another jump",
        "params": []
    },
    {
        "name": "licensedMusicStatus",
        "cmd": "licensed-music-status",
        "category": "inspection",
        "desc": "Per licensed-music clip: the alias's resolved asset (licensed flag, audioAssetID, availability, window completeness) and the library's managed rows for the song",
        "params": []
    },
    {
        "name": "listAccountFonts",
        "cmd": "list-account-fonts",
        "category": "text",
        "desc": "List the account's imported fonts with the md5 of each stored file",
        "params": []
    },
    {
        "name": "listCaptionStyles",
        "cmd": "list-caption-styles",
        "category": "inspection",
        "desc": "List style preset names accepted by setCaptionStyle, with category (caption/text/title) and animation",
        "params": []
    },
    {
        "name": "listCatalog",
        "cmd": "list-catalog",
        "category": "inspection",
        "desc": "List items of one catalog kind, with query / category filtering and cursor paging",
        "params": [
            {
                "name": "category",
                "flag": "category",
                "type": "string",
                "required": false
            },
            {
                "name": "cursor",
                "flag": "cursor",
                "type": "string",
                "required": false
            },
            {
                "name": "kind",
                "flag": "kind",
                "type": "string",
                "required": true
            },
            {
                "name": "limit",
                "flag": "limit",
                "type": "integer",
                "required": false
            },
            {
                "name": "query",
                "flag": "query",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "listCatalogKinds",
        "cmd": "list-catalog-kinds",
        "category": "inspection",
        "desc": "List every catalog kind listCatalog serves, with the tool and param that applies each kind",
        "params": []
    },
    {
        "name": "listEffects",
        "cmd": "list-effects",
        "category": "inspection",
        "desc": "List video effect ids applyEffect accepts; the first entry, 'none', clears an effect",
        "params": []
    },
    {
        "name": "listFilters",
        "cmd": "list-filters",
        "category": "inspection",
        "desc": "List color filters applyFilter accepts, with default intensity; 'normal' clears a filter",
        "params": []
    },
    {
        "name": "listFonts",
        "cmd": "list-fonts",
        "category": "inspection",
        "desc": "List product catalog fonts (name for setTextFont, display name) for a font tab, optionally filtered by name",
        "params": [
            {
                "name": "limit",
                "flag": "limit",
                "type": "integer",
                "required": false,
                "desc": "Max fonts to return; values below 1 are treated as 1"
            },
            {
                "name": "query",
                "flag": "query",
                "type": "string",
                "required": false,
                "desc": "Case-insensitive substring filter on font or display name; empty returns all"
            },
            {
                "name": "tab",
                "flag": "tab",
                "type": "string",
                "required": false,
                "desc": "Font tab id or title, case-insensitive; empty uses the default tab"
            }
        ]
    },
    {
        "name": "listMusicTracks",
        "cmd": "list-music-tracks",
        "category": "media",
        "desc": "List music library songs (max 50) with id, title, artist, duration, licensed/royalty-free flags and audioAssetId",
        "params": [
            {
                "name": "license",
                "flag": "license",
                "type": "string",
                "required": false,
                "desc": "Keep only royalty-free or only licensed songs",
                "enum": [
                    "any",
                    "royaltyFree",
                    "licensed"
                ]
            },
            {
                "name": "query",
                "flag": "query",
                "type": "string",
                "required": false,
                "desc": "Search text; when given it wins over tab"
            },
            {
                "name": "tab",
                "flag": "tab",
                "type": "string",
                "required": false,
                "desc": "Feed to browse when query is omitted",
                "enum": [
                    "for-you",
                    "trending",
                    "original-audio",
                    "royalty-free",
                    "saved"
                ]
            }
        ]
    },
    {
        "name": "listSoundEffects",
        "cmd": "list-sound-effects",
        "category": "media",
        "desc": "List bundled sound-effect names; searchSoundEffects discovers the server catalog",
        "params": []
    },
    {
        "name": "listSpeedCurvePresets",
        "cmd": "list-speed-curve-presets",
        "category": "inspection",
        "desc": "List speed-ramp curve preset ids setSpeedCurve accepts",
        "params": []
    },
    {
        "name": "listTTSVoices",
        "cmd": "list-tts-voices",
        "category": "tts",
        "desc": "List all available text-to-speech voices",
        "params": []
    },
    {
        "name": "listTeleprompterScriptKeys",
        "cmd": "list-teleprompter-script-keys",
        "category": "voiceover",
        "desc": "List persisted teleprompter scripts by composition ID",
        "params": []
    },
    {
        "name": "listTextAnimations",
        "cmd": "list-text-animations",
        "category": "inspection",
        "desc": "List every text animation id setTextAnimation accepts, with display names",
        "params": []
    },
    {
        "name": "listTextPresets",
        "cmd": "list-text-presets",
        "category": "inspection",
        "desc": "List text style preset names with their category (caption, text, title) and built-in animation",
        "params": []
    },
    {
        "name": "listTransitionsCatalog",
        "cmd": "list-transitions-catalog",
        "category": "inspection",
        "desc": "List transition ids addTransition accepts as filterId; 'normal' removes a transition",
        "params": []
    },
    {
        "name": "listVoiceoverClips",
        "cmd": "list-voiceover-clips",
        "category": "voiceover",
        "desc": "List all voiceover clips in the composition",
        "params": []
    },
    {
        "name": "loudness",
        "cmd": "loudness",
        "category": "analysis",
        "desc": "Integrated loudness (LUFS, ITU-R BS.1770) and sample peak of a clip's span or a library item, measured from the source before any volume. For a timeline clip, integratedLufsAfterVolume is what it plays at after its clip and track volume; set levels from that",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "mediaBin",
        "cmd": "media-bin",
        "category": "inspection",
        "desc": "List media-panel assets available to the open project",
        "params": [
            {
                "name": "includeReferenced",
                "flag": "include-referenced",
                "type": "boolean",
                "required": false,
                "desc": "Include assets already referenced by timeline clips (default false: unreferenced only)"
            }
        ]
    },
    {
        "name": "mediaStatus",
        "cmd": "media-status",
        "category": "inspection",
        "desc": "Report whether each clip's source media and text-to-speech audio resolve to a file on disk; ids are 8-character prefixes",
        "params": []
    },
    {
        "name": "mergeCaptions",
        "cmd": "merge-captions",
        "category": "captions",
        "desc": "Merge a caption with its neighbor to the left or right into one caption; returns the merged caption id",
        "params": [
            {
                "name": "direction",
                "flag": "direction",
                "type": "string",
                "required": true,
                "desc": "Which neighbor to merge with: left or right",
                "enum": [
                    "left",
                    "right"
                ]
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Caption element UUID (from captions)"
            }
        ]
    },
    {
        "name": "move",
        "cmd": "move",
        "category": "editing",
        "desc": "Move an element to a new start time by id; moving a clip also moves its linked partners (such as its detached audio) the way a hand drag does; don't move them separately. The result lists them and names any partner left at a new offset. If its new span overlaps another element on its track, the moved element goes to the last other track of that type with room, else a new track (a main-track clip reorders the main track instead; reorderClip reorders the main track). Other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "toSeconds",
                "flag": "to-seconds",
                "type": "number",
                "required": true,
                "desc": "New start time in seconds"
            }
        ]
    },
    {
        "name": "moveToLayer",
        "cmd": "move-to-layer",
        "category": "editing",
        "desc": "Move an element to another track (layer index in composition track order), keeping its start time",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "toLayer",
                "flag": "to-layer",
                "type": "integer",
                "required": true,
                "desc": "Zero-based destination track index in composition track order; must be an existing track"
            }
        ]
    },
    {
        "name": "muteSoundEffect",
        "cmd": "mute-sound-effect",
        "category": "media",
        "desc": "Mute a sound effect by id, as muteTrack does: sets its mute flag and keeps its volume",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "muteTrack",
        "cmd": "mute-track",
        "category": "editing",
        "desc": "Mute one clip with sound by id: sets its mute flag and keeps its volume, so unmuteTrack restores the mix",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            }
        ]
    },
    {
        "name": "newProject",
        "cmd": "new-project",
        "category": "navigation",
        "desc": "Create and open a new project",
        "params": []
    },
    {
        "name": "openMediaManager",
        "cmd": "open-media-manager",
        "category": "media",
        "desc": "Open the Media Panel in the sidebar, as the toolbar's Media button does; fails if it doesn't open",
        "params": [
            {
                "name": "type",
                "flag": "type",
                "type": "string",
                "required": false,
                "desc": "Echoed back; doesn't change what opens"
            }
        ]
    },
    {
        "name": "openMusicLibrary",
        "cmd": "open-music-library",
        "category": "media",
        "desc": "Open the music library (the toolbar's Audio tool) in the sidebar, or keep it open; returns its tabs, and fails if it doesn't open",
        "params": []
    },
    {
        "name": "openProject",
        "cmd": "open-project",
        "category": "navigation",
        "desc": "Open an existing project by ID or name",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "name",
                "flag": "name",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "openSoundEffectsLibrary",
        "cmd": "open-sound-effects-library",
        "category": "media",
        "desc": "Open the sound effects tool in the sidebar",
        "params": []
    },
    {
        "name": "openTeleprompter",
        "cmd": "open-teleprompter",
        "category": "voiceover",
        "desc": "Open the teleprompter overlay",
        "params": []
    },
    {
        "name": "openVolumePanel",
        "cmd": "open-volume-panel",
        "category": "media",
        "desc": "Select a clip and open the Volume panel; returns the clip's volume in panel units (0-100)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "operationEntries",
        "cmd": "operation-entries",
        "category": "inspection",
        "desc": "List a clip's background operations (e.g. reverse) oldest first, with status and progress fraction",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            }
        ]
    },
    {
        "name": "paste",
        "cmd": "paste",
        "category": "editing",
        "desc": "Paste the clipboard at the playhead (on the main track, at the clip edge nearest the playhead) and select the pasted elements; needs a copy or cut in this project first. Other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": []
    },
    {
        "name": "pause",
        "cmd": "pause",
        "category": "playback",
        "desc": "Pause playback. Returns `isPlaying` and `playhead` (seconds, or null without an editor) after the pause. During a Voiceover take the pause is refused with `ok: false`",
        "params": []
    },
    {
        "name": "play",
        "cmd": "play",
        "category": "playback",
        "desc": "Start playback. Returns once playback runs, or with ok false when the press was refused, dropped, or unresolved after 20 s. A press made while the player loads, as right after an edit, is held until the load lands; waitedMs says how long. Returns `isPlaying`.",
        "params": []
    },
    {
        "name": "playFromStart",
        "cmd": "play-from-start",
        "category": "playback",
        "desc": "Seek to the beginning and start playback. Waits for playback to start, as `play` does, with `ok: false` plus `error` (and `held` when the press is still held) when the start is refused, dropped, or unresolved after 20 s; refusals answer at once. Returns `isPlaying` and `playhead` (seconds, or null without an editor) once playback starts",
        "params": []
    },
    {
        "name": "previewMusicTrack",
        "cmd": "preview-music-track",
        "category": "media",
        "desc": "Preview a catalog track by id or exact title through the product preview player",
        "params": [
            {
                "name": "track",
                "flag": "track",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "previewSoundEffect",
        "cmd": "preview-sound-effect",
        "category": "media",
        "desc": "Play the preview of a sound effect, by catalog id or title",
        "params": [
            {
                "name": "effect",
                "flag": "effect",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "previewVideo",
        "cmd": "preview-video",
        "category": "inspection",
        "desc": "Render a timeline range (or a media-library asset by aliasId) and return evenly sampled frames as images",
        "params": [
            {
                "name": "aliasId",
                "flag": "alias-id",
                "type": "string",
                "required": false,
                "desc": "Media-library alias UUID from mediaBin; renders that asset instead of the timeline"
            },
            {
                "name": "clipMaxWidth",
                "flag": "clip-max-width",
                "type": "integer",
                "required": false,
                "desc": "Maximum width in pixels of the optional MP4 clip only; defaults to maxWidth"
            },
            {
                "name": "durationSeconds",
                "flag": "duration-seconds",
                "type": "number",
                "required": false,
                "desc": "Range duration in seconds"
            },
            {
                "name": "frameCount",
                "flag": "frame-count",
                "type": "integer",
                "required": false,
                "desc": "Number of evenly sampled frames to return"
            },
            {
                "name": "includeClip",
                "flag": "include-clip",
                "type": "boolean",
                "required": false,
                "desc": "Also encode an MP4 of the range to disk; frames alone are enough to judge an edit"
            },
            {
                "name": "maxWidth",
                "flag": "max-width",
                "type": "integer",
                "required": false,
                "desc": "Maximum frame width in pixels"
            },
            {
                "name": "sourceStartSeconds",
                "flag": "source-start-seconds",
                "type": "number",
                "required": false,
                "desc": "Asset source start in seconds when aliasId is set; overrides startSeconds, which it falls back to"
            },
            {
                "name": "startSeconds",
                "flag": "start-seconds",
                "type": "number",
                "required": false,
                "desc": "Range start in seconds; defaults to the playhead (0 with aliasId)"
            }
        ]
    },
    {
        "name": "previewVideoFrames",
        "cmd": "preview-video-frames",
        "category": "inspection",
        "desc": "Fetch a finished previewVideo render's frames by resultId",
        "params": [
            {
                "name": "resultId",
                "flag": "result-id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "previewVideoStatus",
        "cmd": "preview-video-status",
        "category": "inspection",
        "desc": "Poll previewVideo render state (lightweight by default; includeFrames=true for the full result)",
        "params": [
            {
                "name": "includeFrames",
                "flag": "include-frames",
                "type": "boolean",
                "required": false
            }
        ]
    },
    {
        "name": "probeMedia",
        "cmd": "probe-media",
        "category": "analysis",
        "desc": "What a clip's or library item's media holds: duration, whether it has audio and video, channels, sample rate, size and frame rate",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "processAudio",
        "cmd": "process-audio",
        "category": "audio",
        "desc": "Render a clip's or library item's audio through EQ, notches, voice isolation, gain and loudness normalisation, keeping the picture untouched",
        "params": [
            {
                "name": "chain",
                "flag": "chain",
                "type": "string",
                "required": true,
                "desc": "JSON array of steps. Filters (highpass, lowpass, notch, eq) run first as one EQ, then isolation, then the summed gain; normalize runs last a"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Timeline clip id, or a library item id to process the whole file"
            },
            {
                "name": "mode",
                "flag": "mode",
                "type": "string",
                "required": false,
                "desc": "replace swaps the result in (a library item is retargeted, so every clip using it updates); add keeps the original and adds the result. Defa",
                "enum": [
                    "replace",
                    "add"
                ]
            }
        ]
    },
    {
        "name": "projectDynamicRange",
        "cmd": "project-dynamic-range",
        "category": "settings",
        "desc": "Get the open composition's dynamic range",
        "params": []
    },
    {
        "name": "projects",
        "cmd": "projects",
        "category": "navigation",
        "desc": "List available projects with names and dates",
        "params": []
    },
    {
        "name": "quietPoint",
        "cmd": "quiet-point",
        "category": "analysis",
        "desc": "The quietest 10 ms near a time, for landing a cut between words",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "seconds",
                "flag": "seconds",
                "type": "number",
                "required": true,
                "desc": "Time to search around, inside the clip: timeline seconds for a timeline clip, source seconds for a library item"
            },
            {
                "name": "window",
                "flag": "window",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "recordVoiceover",
        "cmd": "record-voiceover",
        "category": "voiceover",
        "desc": "Record voiceover — now imports count clips as real voiceover (was stub)",
        "params": [
            {
                "name": "count",
                "flag": "count",
                "type": "integer",
                "required": false
            },
            {
                "name": "duration",
                "flag": "duration",
                "type": "number",
                "required": false
            },
            {
                "name": "effect",
                "flag": "effect",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "redo",
        "cmd": "redo",
        "category": "editing",
        "desc": "Redo the newest undone step: everything Eddy did for one earlier message, or the person's own last undone edit. Only when the person asks.",
        "params": []
    },
    {
        "name": "relinkMedia",
        "cmd": "relink-media",
        "category": "media",
        "desc": "Relink offline media to the file at an absolute path, as Relink Media does once its file picker returns that file: every clip playing it follows, and it can't be undone. Only sandbox-reachable paths work: user-selected files or ~/Movies; a refusal (online media, media the app keeps for a clip, AI-generated media, another media kind, the Trash, a missing or unreadable file) leaves the media as it was",
        "params": [
            {
                "name": "aliasId",
                "flag": "alias-id",
                "type": "string",
                "required": true,
                "desc": "Media library alias UUID (aliasId in elements or getMediaPanelItems)"
            },
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true,
                "desc": "Absolute path of the file to relink to, or ~/ for the app's home (~/Movies reaches the user's Movies)"
            }
        ]
    },
    {
        "name": "removeBeatMarker",
        "cmd": "remove-beat-marker",
        "category": "editing",
        "desc": "Remove a beat marker by marker id or zero-based index (time-sorted) from a music, sound effect or voiceover element",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Audio element UUID (music, sound effect, voiceover)"
            },
            {
                "name": "index",
                "flag": "index",
                "type": "integer",
                "required": false,
                "desc": "Zero-based index into the element's time-sorted beats; omit when markerId is given"
            },
            {
                "name": "markerId",
                "flag": "marker-id",
                "type": "string",
                "required": false,
                "desc": "Stable marker id (m_<index>); wins over index when given"
            }
        ],
        "destructive": true
    },
    {
        "name": "removeCatalogItem",
        "cmd": "remove-catalog-item",
        "category": "editing",
        "desc": "Remove one applied catalog item (filter, LUT, effect) by instance id, without undoing other work",
        "params": [
            {
                "name": "elementId",
                "flag": "element-id",
                "type": "string",
                "required": true
            },
            {
                "name": "instanceId",
                "flag": "instance-id",
                "type": "string",
                "required": true
            }
        ],
        "destructive": true
    },
    {
        "name": "removeMusicTrack",
        "cmd": "remove-music-track",
        "category": "media",
        "desc": "Delete a music clip from the timeline, only when the user asks to remove music; to replace a song, use replaceIds on addMusicTrack",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ],
        "destructive": true
    },
    {
        "name": "removeSpeedPanelCurves",
        "cmd": "remove-speed-panel-curves",
        "category": "tools",
        "desc": "Clear the curves of the presented Speed panel's selection, as its Remove speed curve button does",
        "params": [],
        "destructive": true
    },
    {
        "name": "removeTransformKeyframe",
        "cmd": "remove-transform-keyframe",
        "category": "editing",
        "desc": "Remove an element's transform keyframe at a timeline time; removing the last keeps its pose as static. One undo step; fails while another edit is in progress, retry",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "time",
                "flag": "time",
                "type": "number",
                "required": true,
                "desc": "Keyframe time in timeline seconds as returned by getTransformKeyframes (one-frame tolerance)"
            }
        ],
        "destructive": true
    },
    {
        "name": "renameProject",
        "cmd": "rename-project",
        "category": "navigation",
        "desc": "Rename a project by ID",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "name",
                "flag": "name",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "reorderClip",
        "cmd": "reorder-clip",
        "category": "editing",
        "desc": "Move a main-track clip to a zero-based position in the main track order; out-of-range positions clamp; moving a clip also moves its linked partners (such as its detached audio) the way a hand drag does; don't move them separately. The result lists them and names any partner left at a new offset. Other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID of a clip on the main video track"
            },
            {
                "name": "position",
                "flag": "position",
                "type": "integer",
                "required": true,
                "desc": "Zero-based target index in the main track; clamped to the track"
            }
        ]
    },
    {
        "name": "replaceAudio",
        "cmd": "replace-audio",
        "category": "media",
        "desc": "Replace a music clip's audio, as the audio tool's replace flow does",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "replaceElementMedia",
        "cmd": "replace-element-media",
        "category": "media",
        "desc": "Replace a visual clip's source media with another video or photo file, keeping its timeline position, and its length where the new source is long enough; other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "UUID of the video/photo clip to replace; audio, text, sticker and adjustment elements are rejected"
            },
            {
                "name": "path",
                "flag": "path",
                "type": "string",
                "required": true,
                "desc": "Absolute path to the replacement video or photo file (audio files are rejected)"
            },
            {
                "name": "refuseIfRemoving",
                "flag": "refuse-if-removing",
                "type": "boolean",
                "required": false,
                "desc": "true: if replacing would remove any other element (cut off by shorter media), change nothing and say what it would remove instead of asking"
            }
        ]
    },
    {
        "name": "replaceSoundEffect",
        "cmd": "replace-sound-effect",
        "category": "media",
        "desc": "Replace a sound effect clip's audio with another effect, by catalog id or exact title from searchSoundEffects",
        "params": [
            {
                "name": "effect",
                "flag": "effect",
                "type": "string",
                "required": false,
                "desc": "Sound effect id, audioAssetId, or exact title from searchSoundEffects"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Timeline id of the sound effect clip to replace"
            }
        ]
    },
    {
        "name": "reverseClip",
        "cmd": "reverse-clip",
        "category": "tools",
        "desc": "Start reversing a video clip without waiting for the transcode; returns the operationIds this call submitted. Fails when the clip is already reversed or nothing was submitted",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "rippleState",
        "cmd": "ripple-state",
        "category": "inspection",
        "desc": "Get the ripple tier toggles plus the magnet and snap flags",
        "params": []
    },
    {
        "name": "sampleFrames",
        "cmd": "sample-frames",
        "category": "analysis",
        "desc": "Source frames of a clip or library item at given times, as PNGs (the unedited media; use frameSheet with no id, or captureFrame, for the edit)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "maxEdge",
                "flag": "max-edge",
                "type": "integer",
                "required": false
            },
            {
                "name": "times",
                "flag": "times",
                "type": "string",
                "required": true,
                "desc": "Comma-separated times, in timeline seconds for a clip or source seconds for a library item"
            }
        ]
    },
    {
        "name": "sampleOutputLevel",
        "cmd": "sample-output-level",
        "category": "inspection",
        "desc": "Sample the playback output metering tap for N seconds and report peak levels; start playback first",
        "params": [
            {
                "name": "seconds",
                "flag": "seconds",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "saveProject",
        "cmd": "save-project",
        "category": "navigation",
        "desc": "Save the current project composition to the library database",
        "params": []
    },
    {
        "name": "scrollToTool",
        "cmd": "scroll-to-tool",
        "category": "tools",
        "desc": "Scroll the right sidebar so the given tool panel is at the top (or closest); a tool on the left rail opens in the panel beside the rail instead",
        "params": [
            {
                "name": "tool",
                "flag": "tool",
                "type": "string",
                "required": true,
                "desc": "Panel tool to scroll to; it opens first if needed, and fails when it's turned off or the current selection can't show it"
            }
        ]
    },
    {
        "name": "searchMedia",
        "cmd": "search-media",
        "category": "media",
        "desc": "Search the project's imported timeline media by name",
        "params": [
            {
                "name": "kind",
                "flag": "kind",
                "type": "string",
                "required": false
            },
            {
                "name": "query",
                "flag": "query",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "searchMusic",
        "cmd": "search-music",
        "category": "media",
        "desc": "Search the music library by text and return up to 20 song titles; listMusicTracks returns ids and metadata",
        "params": [
            {
                "name": "query",
                "flag": "query",
                "type": "string",
                "required": true,
                "desc": "Search text"
            }
        ]
    },
    {
        "name": "searchSoundEffects",
        "cmd": "search-sound-effects",
        "category": "media",
        "desc": "Search the sound-effects catalog by text, or browse one category; returns up to 20 ids/titles for addSoundEffect or replaceSoundEffect",
        "params": [
            {
                "name": "category",
                "flag": "category",
                "type": "string",
                "required": false,
                "desc": "Category to browse when query is omitted",
                "enum": [
                    "forYou",
                    "cinematic",
                    "seasonal",
                    "transitions",
                    "action",
                    "comedy",
                    "reactions",
                    "game",
                    "alerts",
                    "nature",
                    "background",
                    "mechanical",
                    "musical",
                    "asmr",
                    "urban"
                ]
            },
            {
                "name": "countAllPages",
                "flag": "count-all-pages",
                "type": "boolean",
                "required": false,
                "desc": "With a category, also follow its pages to the end and count the effects (catalogCount)"
            },
            {
                "name": "query",
                "flag": "query",
                "type": "string",
                "required": false,
                "desc": "Search text; when given it wins over category"
            }
        ]
    },
    {
        "name": "seek",
        "cmd": "seek",
        "category": "playback",
        "desc": "Move the playhead to a time in seconds, clamped to 0...duration; returns once it is there with playhead, else ok false. While playing returns at once with playing true",
        "params": [
            {
                "name": "seconds",
                "flag": "seconds",
                "type": "number",
                "required": true,
                "desc": "Target playhead time in seconds (0 = start)"
            }
        ]
    },
    {
        "name": "select",
        "cmd": "select",
        "category": "editing",
        "desc": "Select the video-track clip(s) under the playhead after any earlier seek lands, replacing the selection; no change if none is under it",
        "params": []
    },
    {
        "name": "selectAll",
        "cmd": "select-all",
        "category": "editing",
        "desc": "Select every element on every track",
        "params": []
    },
    {
        "name": "selectById",
        "cmd": "select-by-id",
        "category": "editing",
        "desc": "Select an element by id (and its group members), optionally adding to the current selection",
        "params": [
            {
                "name": "addToSelection",
                "flag": "add-to-selection",
                "type": "boolean",
                "required": false,
                "desc": "Add to the current selection instead of replacing it"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            }
        ]
    },
    {
        "name": "selectSpeedPanelPreset",
        "cmd": "select-speed-panel-preset",
        "category": "tools",
        "desc": "DEPRECATED: prefer setSpeedCurve({id, preset}) — the direct path. This drives the Speed panel's internal callback, which is currently refused (it crashed the app twice via reflection).",
        "params": [
            {
                "name": "preset",
                "flag": "preset",
                "type": "string",
                "required": true
            }
        ],
        "deprecated": "Use setSpeedCurve instead (reflection callback crashes the app)."
    },
    {
        "name": "selectSpeedTab",
        "cmd": "select-speed-tab",
        "category": "tools",
        "desc": "Switch the presented Speed panel's tab, as its tab bar does",
        "params": [
            {
                "name": "tab",
                "flag": "tab",
                "type": "string",
                "required": true,
                "desc": "Speed panel tab",
                "enum": [
                    "speed",
                    "curves"
                ]
            }
        ]
    },
    {
        "name": "selectTimeRange",
        "cmd": "select-time-range",
        "category": "editing",
        "desc": "Select every main-track clip inside a timeline span in one call, replacing the selection, so one delete, copy or cut acts on them all; allTracks takes every element inside it. Grouped elements come along with their group, even past the span. Returns the ids inside the span in timeline order, and groupedIds for the rest",
        "params": [
            {
                "name": "allTracks",
                "flag": "all-tracks",
                "type": "boolean",
                "required": false,
                "desc": "Also take overlays, text, audio and captions inside the span"
            },
            {
                "name": "end",
                "flag": "end",
                "type": "number",
                "required": true,
                "desc": "Span end in seconds"
            },
            {
                "name": "start",
                "flag": "start",
                "type": "number",
                "required": true,
                "desc": "Span start in seconds"
            }
        ]
    },
    {
        "name": "selectTool",
        "cmd": "select-tool",
        "category": "tools",
        "desc": "Open a tool by identifier. A tool on the left rail opens in the panel beside the rail, replacing the panel shown there; other tools open in the right sidebar. Action tools such as reverse run instead of opening a panel",
        "params": [
            {
                "name": "tool",
                "flag": "tool",
                "type": "string",
                "required": true,
                "desc": "Panel tool to open; refused as not eligible when it's turned off or the current selection can't use it, and as not open or needing a signed-"
            }
        ]
    },
    {
        "name": "selectVolumeTab",
        "cmd": "select-volume-tab",
        "category": "tools",
        "desc": "Switch the presented Volume panel's tab, as its tab bar does",
        "params": [
            {
                "name": "tab",
                "flag": "tab",
                "type": "string",
                "required": true,
                "desc": "Volume panel tab",
                "enum": [
                    "volume",
                    "voiceEnhance",
                    "fade",
                    "audioFx"
                ]
            }
        ]
    },
    {
        "name": "setAspectRatio",
        "cmd": "set-aspect-ratio",
        "category": "settings",
        "desc": "Set the project aspect ratio (canvas shape)",
        "params": [
            {
                "name": "ratio",
                "flag": "ratio",
                "type": "string",
                "required": true,
                "desc": "Width:height",
                "enum": [
                    "9:16",
                    "16:9",
                    "4:5",
                    "1:1",
                    "5:4",
                    "4:3",
                    "3:4"
                ]
            }
        ]
    },
    {
        "name": "setBeatDensity",
        "cmd": "set-beat-density",
        "category": "editing",
        "desc": "Set which detected beats are shown on a music, sound effect or voiceover element (off to extreme); hand-placed beats always show",
        "params": [
            {
                "name": "density",
                "flag": "density",
                "type": "string",
                "required": true,
                "desc": "Beat density filter",
                "enum": [
                    "off",
                    "lowest",
                    "low",
                    "medium",
                    "high",
                    "extreme"
                ]
            },
            {
                "name": "dryRun",
                "flag": "dry-run",
                "type": "boolean",
                "required": false,
                "desc": "Validate the call without applying it"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Audio element UUID (music, sound effect, voiceover)"
            }
        ],
        "dryRun": true
    },
    {
        "name": "setCanvas",
        "cmd": "set-canvas",
        "category": "editing",
        "desc": "Change the project canvas aspect and/or frame rate in one undo step; element transforms keep their normalized positions",
        "params": [
            {
                "name": "aspect",
                "flag": "aspect",
                "type": "string",
                "required": false,
                "desc": "Canvas aspect; pass this, frameRate, or both",
                "enum": [
                    "9:16",
                    "16:9",
                    "1:1",
                    "4:5"
                ]
            },
            {
                "name": "frameRate",
                "flag": "frame-rate",
                "type": "integer",
                "required": false,
                "desc": "Project frame rate in fps: 24, 30 or 60"
            }
        ]
    },
    {
        "name": "setCaptionHighlightColor",
        "cmd": "set-caption-highlight-color",
        "category": "captions",
        "desc": "Set the highlight (emphasis) color on every caption; fails when the project has no captions",
        "params": [
            {
                "name": "color",
                "flag": "color",
                "type": "string",
                "required": true,
                "desc": "Hex color as RRGGBB or RRGGBBAA, leading # optional, e.g. #FF8800"
            }
        ]
    },
    {
        "name": "setCaptionHighlights",
        "cmd": "set-caption-highlights",
        "category": "captions",
        "desc": "Highlight exactly these words of a caption, as clicking words in the transcript does",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "words",
                "flag": "words",
                "type": "string",
                "required": false,
                "desc": "Comma-separated zero-based indices of the words to highlight, as listed in `captions` tokens (not the words' text); replaces the current hig"
            }
        ]
    },
    {
        "name": "setCaptionStyle",
        "cmd": "set-caption-style",
        "category": "captions",
        "desc": "Apply a named style preset (font, colors, effect, animation) to one caption by id, or to all captions",
        "params": [
            {
                "name": "dryRun",
                "flag": "dry-run",
                "type": "boolean",
                "required": false,
                "desc": "Validate the call without applying it"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Caption element UUID; omit to style every caption"
            },
            {
                "name": "style",
                "flag": "style",
                "type": "string",
                "required": true,
                "desc": "Preset name from listCaptionStyles (case-insensitive)"
            }
        ],
        "dryRun": true
    },
    {
        "name": "setColorGrade",
        "cmd": "set-color-grade",
        "category": "editing",
        "desc": "Set color-grade values on a video clip or adjustment layer; merges onto the existing grade, omitted fields unchanged, and keeps the existing grade's bypass (enabled state) and intensity — a tweak never un-bypasses a grade or resets it to full strength. On a part-strength grade, the value you set also renders at that strength. The reply's `enabled` and `effectIntensity` give the grade's state. When `enabled.grade` is false, the change is saved but not visible: tell the person to turn Adjust back on with the panel's bypass switch, since no tool can, and don't remove the grade to get around it. Relative requests — warmer/cooler, brighter/darker, more or less contrast, more or less vivid — use the `<slider>Delta` form, which adds to the current value in the same units as the absolute; absolute values are only for an explicit 'set X to N'. A positive `temperatureDelta` is warmer, a negative one cooler. The reply's `changes` list gives each changed slider's `previous` and `applied` values, plus `clamped: true` where it clamped. Relative to the stored value; on a part-strength grade the visible change is scaled by its strength. A call that changes nothing answers `ok: false` with the reason as the `error`, and keeps `unchanged: true` alongside. The reply's `grade` gives the resulting value for every slider the call named. Put every slider of one request in one `setColorGrade` call: a slider already at its limit is reported in `held` while the others move. A call that changes nothing fails and stops the rest of its batch, and a delta adds again if re-sent, so after a failed batch re-send only the commands that did not run",
        "params": [
            {
                "name": "blacks",
                "flag": "blacks",
                "type": "number",
                "required": false,
                "desc": "Blacks, clamped to -1...1. Absolute target — only when the creator names a number; for brighter/darker blacks use blacksDelta"
            },
            {
                "name": "blacksDelta",
                "flag": "blacks-delta",
                "type": "number",
                "required": false,
                "desc": "Relative blacks step added to the current blacks; result clamped to -1...1. Can't combine with blacks. Relative to the stored value; on a pa"
            },
            {
                "name": "brightness",
                "flag": "brightness",
                "type": "number",
                "required": false,
                "desc": "Brightness, clamped to -1...1. Absolute target — only when the creator names a number; for brighter/darker use brightnessDelta"
            },
            {
                "name": "brightnessDelta",
                "flag": "brightness-delta",
                "type": "number",
                "required": false,
                "desc": "Relative brightness step added to the current brightness; result clamped to -1...1. Can't combine with brightness. Relative to the stored va"
            },
            {
                "name": "clarity",
                "flag": "clarity",
                "type": "number",
                "required": false,
                "desc": "Clarity, clamped to -1...1. Absolute target — only when the creator names a number; for more/less clarity use clarityDelta"
            },
            {
                "name": "clarityDelta",
                "flag": "clarity-delta",
                "type": "number",
                "required": false,
                "desc": "Relative clarity step added to the current clarity; result clamped to -1...1. Can't combine with clarity. Relative to the stored value; on a"
            },
            {
                "name": "contrast",
                "flag": "contrast",
                "type": "number",
                "required": false,
                "desc": "Contrast, clamped to -1...1. Absolute target — only when the creator names a number; for more/less contrast use contrastDelta"
            },
            {
                "name": "contrastDelta",
                "flag": "contrast-delta",
                "type": "number",
                "required": false,
                "desc": "Relative contrast step added to the current contrast, in the same units as contrast; result clamped to -1...1. Can't combine with contrast. "
            },
            {
                "name": "exposure",
                "flag": "exposure",
                "type": "number",
                "required": false,
                "desc": "Exposure, clamped to -2...2. Absolute target — only when the creator names a number; for brighter/darker use exposureDelta"
            },
            {
                "name": "exposureDelta",
                "flag": "exposure-delta",
                "type": "number",
                "required": false,
                "desc": "Relative exposure step added to the current exposure, in the same units as exposure; result clamped to -2...2. Can't combine with exposure. "
            },
            {
                "name": "highlights",
                "flag": "highlights",
                "type": "number",
                "required": false,
                "desc": "Highlights, clamped to -1...1. Absolute target — only when the creator names a number; for brighter/darker highlights use highlightsDelta"
            },
            {
                "name": "highlightsDelta",
                "flag": "highlights-delta",
                "type": "number",
                "required": false,
                "desc": "Relative highlights step added to the current highlights; result clamped to -1...1. Can't combine with highlights. Relative to the stored va"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Video clip or adjustment-layer element UUID"
            },
            {
                "name": "saturation",
                "flag": "saturation",
                "type": "number",
                "required": false,
                "desc": "Saturation multiplier, clamped to 0...2 (1 = unchanged). Absolute target — only when the creator names a number; for more/less vivid use sat"
            },
            {
                "name": "saturationDelta",
                "flag": "saturation-delta",
                "type": "number",
                "required": false,
                "desc": "Relative saturation step added to the current saturation, in the same units as saturation; result clamped to 0...2. Can't combine with satur"
            },
            {
                "name": "shadows",
                "flag": "shadows",
                "type": "number",
                "required": false,
                "desc": "Shadows, clamped to -1...1. Absolute target — only when the creator names a number; for brighter/darker shadows use shadowsDelta"
            },
            {
                "name": "shadowsDelta",
                "flag": "shadows-delta",
                "type": "number",
                "required": false,
                "desc": "Relative shadows step added to the current shadows; result clamped to -1...1. Can't combine with shadows. Relative to the stored value; on a"
            },
            {
                "name": "temperature",
                "flag": "temperature",
                "type": "number",
                "required": false,
                "desc": "Warmth (color temperature): positive is warmer, negative cooler; clamped to -100...100. Absolute target — only when the creator names a numb"
            },
            {
                "name": "temperatureDelta",
                "flag": "temperature-delta",
                "type": "number",
                "required": false,
                "desc": "Relative warmth step added to the current temperature: positive is warmer, negative cooler; result clamped to -100...100. Can't combine with"
            },
            {
                "name": "tint",
                "flag": "tint",
                "type": "number",
                "required": false,
                "desc": "Tint, clamped to -100...100. Absolute target — only when the creator names a number; for a relative tint shift use tintDelta"
            },
            {
                "name": "tintDelta",
                "flag": "tint-delta",
                "type": "number",
                "required": false,
                "desc": "Relative tint step added to the current tint; result clamped to -100...100. Can't combine with tint. Relative to the stored value; on a part"
            },
            {
                "name": "vibrance",
                "flag": "vibrance",
                "type": "number",
                "required": false,
                "desc": "Vibrance, clamped to -1...1. Absolute target — only when the creator names a number; for more/less vivid use vibranceDelta"
            },
            {
                "name": "vibranceDelta",
                "flag": "vibrance-delta",
                "type": "number",
                "required": false,
                "desc": "Relative vibrance step added to the current vibrance; result clamped to -1...1. Can't combine with vibrance. Relative to the stored value; o"
            },
            {
                "name": "whites",
                "flag": "whites",
                "type": "number",
                "required": false,
                "desc": "Whites, clamped to -1...1. Absolute target — only when the creator names a number; for brighter/darker whites use whitesDelta"
            },
            {
                "name": "whitesDelta",
                "flag": "whites-delta",
                "type": "number",
                "required": false,
                "desc": "Relative whites step added to the current whites; result clamped to -1...1. Can't combine with whites. Relative to the stored value; on a pa"
            }
        ]
    },
    {
        "name": "setColorWheel",
        "cmd": "set-color-wheel",
        "category": "color",
        "desc": "Set the hue or intensity of one of a clip's colour wheels (shadows, midtones, highlights, global)",
        "params": [
            {
                "name": "hue",
                "flag": "hue",
                "type": "number",
                "required": false,
                "desc": "Wheel hue as a fraction of a turn around the colour circle, 0...1, not degrees. Pass hue, intensity or both"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Video clip UUID"
            },
            {
                "name": "intensity",
                "flag": "intensity",
                "type": "number",
                "required": false,
                "desc": "Wheel intensity, 0...1, not a percentage"
            },
            {
                "name": "wheel",
                "flag": "wheel",
                "type": "string",
                "required": true,
                "desc": "The wheel to set",
                "enum": [
                    "shadows",
                    "midtones",
                    "highlights",
                    "global"
                ]
            }
        ]
    },
    {
        "name": "setCountdownEnabled",
        "cmd": "set-countdown-enabled",
        "category": "voiceover",
        "desc": "Enable or disable the recording countdown",
        "params": [
            {
                "name": "duration",
                "flag": "duration",
                "type": "integer",
                "required": false
            },
            {
                "name": "enabled",
                "flag": "enabled",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "setCrop",
        "cmd": "set-crop",
        "category": "tools",
        "desc": "Crop zooms the element into a normalized rect (0...1, top-left origin); its on-canvas size is unchanged. Omitted edges use a 10% inset. To crop to a shape or aspect ratio, pass aspect instead of edges. setCrop keeps the element's crop rotation. Results report sourceSize (oriented source pixels) and cropSize (the crop frame in source pixels) next to cropRect, reported when the source size is known (always for aspect crops)",
        "params": [
            {
                "name": "aspect",
                "flag": "aspect",
                "type": "string",
                "required": false,
                "desc": "Crop to this shape instead of edges: aspect \"W:H\" with two positive numbers, e.g. \"1:1\", \"4:5\", \"9:16\", \"16:9\". Applies the largest rect of "
            },
            {
                "name": "bottom",
                "flag": "bottom",
                "type": "number",
                "required": false,
                "desc": "Bottom edge 0...1, must be > top; omit all edges when aspect is given"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "left",
                "flag": "left",
                "type": "number",
                "required": false,
                "desc": "Left edge 0...1, must be < right; omit all edges when aspect is given"
            },
            {
                "name": "right",
                "flag": "right",
                "type": "number",
                "required": false,
                "desc": "Right edge 0...1, must be > left; omit all edges when aspect is given"
            },
            {
                "name": "top",
                "flag": "top",
                "type": "number",
                "required": false,
                "desc": "Top edge 0...1, must be < bottom; omit all edges when aspect is given"
            }
        ]
    },
    {
        "name": "setCurve",
        "cmd": "set-curve",
        "category": "color",
        "desc": "Replace one channel of a clip's tone curve with the given knots; other channels are kept",
        "params": [
            {
                "name": "channel",
                "flag": "channel",
                "type": "string",
                "required": true,
                "desc": "The curve to replace; rgb is the master curve",
                "enum": [
                    "rgb",
                    "red",
                    "green",
                    "blue"
                ]
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Video clip UUID"
            },
            {
                "name": "knots",
                "flag": "knots",
                "type": "string",
                "required": true,
                "desc": "JSON array of 2 to 24 [x, y] knots in 0...1 with strictly ascending x, e.g. [[0,0],[0.5,0.55],[1,1]]"
            }
        ]
    },
    {
        "name": "setDucking",
        "cmd": "set-ducking",
        "category": "editing",
        "desc": "Set auto-ducking on a music, sound effect or voiceover element: which audio it ducks under and the ducked volume",
        "params": [
            {
                "name": "behavior",
                "flag": "behavior",
                "type": "string",
                "required": true,
                "desc": "What triggers ducking: none, voiceover, video audio, or any audio",
                "enum": [
                    "none",
                    "voiceover",
                    "video",
                    "any"
                ]
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Audio element UUID (music, sound effect, voiceover)"
            },
            {
                "name": "level",
                "flag": "level",
                "type": "number",
                "required": false,
                "desc": "Ducked-to volume multiplier 0...1; omit to keep the current level"
            }
        ]
    },
    {
        "name": "setEmphasis",
        "cmd": "set-emphasis",
        "category": "editing",
        "desc": "Set a text element's emphasis style, e.g. `backgroundPill` for a background behind the text",
        "params": [
            {
                "name": "color",
                "flag": "color",
                "type": "string",
                "required": false
            },
            {
                "name": "dryRun",
                "flag": "dry-run",
                "type": "boolean",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "style",
                "flag": "style",
                "type": "string",
                "required": true
            }
        ],
        "dryRun": true
    },
    {
        "name": "setExportSettings",
        "cmd": "set-export-settings",
        "category": "export",
        "desc": "Set encoder settings for the next export",
        "params": [
            {
                "name": "aspectRatio",
                "flag": "aspect-ratio",
                "type": "string",
                "required": false,
                "desc": "Quality row field: the first call must set resolutionType, aspectRatio, quality, dynamicRange and frameRate together; later calls may change",
                "enum": [
                    "nineBySixteen",
                    "sixteenByNine",
                    "fourByFive",
                    "oneByOne",
                    "fiveByFour",
                    "fourByThree",
                    "threeByFour"
                ]
            },
            {
                "name": "bitrate",
                "flag": "bitrate",
                "type": "integer",
                "required": false
            },
            {
                "name": "codec",
                "flag": "codec",
                "type": "string",
                "required": false
            },
            {
                "name": "dynamicRange",
                "flag": "dynamic-range",
                "type": "string",
                "required": false,
                "desc": "Quality row field: the first call must set resolutionType, aspectRatio, quality, dynamicRange and frameRate together; later calls may change",
                "enum": [
                    "SDR",
                    "HDR"
                ]
            },
            {
                "name": "frameRate",
                "flag": "frame-rate",
                "type": "integer",
                "required": false,
                "desc": "Quality row field: the first call must set resolutionType, aspectRatio, quality, dynamicRange and frameRate together; later calls may change"
            },
            {
                "name": "quality",
                "flag": "quality",
                "type": "string",
                "required": false,
                "desc": "Quality row field: the first call must set resolutionType, aspectRatio, quality, dynamicRange and frameRate together; later calls may change",
                "enum": [
                    "Low",
                    "Med",
                    "High"
                ]
            },
            {
                "name": "resolution",
                "flag": "resolution",
                "type": "string",
                "required": false
            },
            {
                "name": "resolutionType",
                "flag": "resolution-type",
                "type": "string",
                "required": false,
                "desc": "Quality row field: the first call must set resolutionType, aspectRatio, quality, dynamicRange and frameRate together; later calls may change",
                "enum": [
                    "720p",
                    "HD",
                    "2K",
                    "4K"
                ]
            }
        ]
    },
    {
        "name": "setFade",
        "cmd": "set-fade",
        "category": "tools",
        "desc": "Set the audio fade-in and fade-out durations of an element by id; an omitted side is set to 0, removing that fade",
        "params": [
            {
                "name": "fadeIn",
                "flag": "fade-in",
                "type": "number",
                "required": false,
                "desc": "Fade-in duration in seconds; 0 or omitted removes the fade-in"
            },
            {
                "name": "fadeOut",
                "flag": "fade-out",
                "type": "number",
                "required": false,
                "desc": "Fade-out duration in seconds; 0 or omitted removes the fade-out"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID (video, music, sound effect, voiceover, or text with TTS)"
            }
        ]
    },
    {
        "name": "setFlip",
        "cmd": "set-flip",
        "category": "editing",
        "desc": "Mirror a visual element by id horizontally and/or vertically; pass at least one flag, omitted flags are unchanged",
        "params": [
            {
                "name": "horizontal",
                "flag": "horizontal",
                "type": "boolean",
                "required": false,
                "desc": "true mirrors left-right, false restores; omit to leave unchanged"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID (video, photo, gif, text, sticker, or compound)"
            },
            {
                "name": "vertical",
                "flag": "vertical",
                "type": "boolean",
                "required": false,
                "desc": "true mirrors top-bottom, false restores; omit to leave unchanged"
            }
        ]
    },
    {
        "name": "setFrameRate",
        "cmd": "set-frame-rate",
        "category": "settings",
        "desc": "Set the project frame rate",
        "params": [
            {
                "name": "fps",
                "flag": "fps",
                "type": "integer",
                "required": true
            }
        ]
    },
    {
        "name": "setHSL",
        "cmd": "set-hsl",
        "category": "color",
        "desc": "Set hue, saturation or luminance for one colour band of a clip's HSL tool; other bands and fields are kept",
        "params": [
            {
                "name": "band",
                "flag": "band",
                "type": "string",
                "required": true
            },
            {
                "name": "hue",
                "flag": "hue",
                "type": "number",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "luminance",
                "flag": "luminance",
                "type": "number",
                "required": false
            },
            {
                "name": "saturation",
                "flag": "saturation",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "setKeyframeEasing",
        "cmd": "set-keyframe-easing",
        "category": "editing",
        "desc": "Set the easing curve on an element's existing keyframe at a time; it shapes the transition out of that keyframe",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "preset",
                "flag": "preset",
                "type": "integer",
                "required": true,
                "desc": "Easing raw value: 0 linear, 1-3 ease in/out/in-out, 4-12 sine/quad/cubic, 13-14 back, 15-20 bounce, 21 flow"
            },
            {
                "name": "seconds",
                "flag": "seconds",
                "type": "number",
                "required": true,
                "desc": "Keyframe time in seconds as stored on the element (1ms tolerance); a miss returns the element's keyframeTimes"
            }
        ]
    },
    {
        "name": "setLayerVisibility",
        "cmd": "set-layer-visibility",
        "category": "editing",
        "desc": "Set a timeline layer visible or hidden by index",
        "params": [
            {
                "name": "layer",
                "flag": "layer",
                "type": "integer",
                "required": false
            },
            {
                "name": "visible",
                "flag": "visible",
                "type": "boolean",
                "required": false
            }
        ]
    },
    {
        "name": "setLoop",
        "cmd": "set-loop",
        "category": "playback",
        "desc": "Set looping on or off",
        "params": [
            {
                "name": "enabled",
                "flag": "enabled",
                "type": "boolean",
                "required": true
            }
        ]
    },
    {
        "name": "setMask",
        "cmd": "set-mask",
        "category": "tools",
        "desc": "Shape mask by id in normalized content coords; rectangle masks in place (size kept, outside transparent), unlike setCrop. none removes it",
        "params": [
            {
                "name": "centerX",
                "flag": "center-x",
                "type": "number",
                "required": false,
                "desc": "Mask center x as a fraction of the content width (default 0.5 = centered)"
            },
            {
                "name": "centerY",
                "flag": "center-y",
                "type": "number",
                "required": false,
                "desc": "Mask center y as a fraction of the content height (default 0.5 = centered)"
            },
            {
                "name": "cornerRadius",
                "flag": "corner-radius",
                "type": "number",
                "required": false,
                "desc": "Corner radius as a fraction of the content's shorter side (default 0)"
            },
            {
                "name": "dryRun",
                "flag": "dry-run",
                "type": "boolean",
                "required": false,
                "desc": "Validate the call without applying it"
            },
            {
                "name": "feather",
                "flag": "feather",
                "type": "number",
                "required": false,
                "desc": "Edge feather amount (default 0 = hard edge)"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "invert",
                "flag": "invert",
                "type": "boolean",
                "required": false,
                "desc": "Show the content outside the mask instead of inside"
            },
            {
                "name": "rotation",
                "flag": "rotation",
                "type": "number",
                "required": false,
                "desc": "Mask rotation in degrees (default 0)"
            },
            {
                "name": "shape",
                "flag": "shape",
                "type": "string",
                "required": true,
                "desc": "Mask shape; none clears the mask",
                "enum": [
                    "rectangle",
                    "ellipse",
                    "line",
                    "shutter",
                    "none"
                ]
            },
            {
                "name": "sizeH",
                "flag": "size-h",
                "type": "number",
                "required": false,
                "desc": "Mask height as a fraction of the content height (default 0.5)"
            },
            {
                "name": "sizeW",
                "flag": "size-w",
                "type": "number",
                "required": false,
                "desc": "Mask width as a fraction of the content width (default 0.5)"
            }
        ],
        "dryRun": true
    },
    {
        "name": "setMediaPanelFilter",
        "cmd": "set-media-panel-filter",
        "category": "editing",
        "desc": "Set the Media Panel type filter (opening the panel if closed); all shows every type",
        "params": [
            {
                "name": "filter",
                "flag": "filter",
                "type": "string",
                "required": true,
                "desc": "Item type to show",
                "enum": [
                    "all",
                    "video",
                    "audio",
                    "images"
                ]
            }
        ]
    },
    {
        "name": "setMediaPanelSort",
        "cmd": "set-media-panel-sort",
        "category": "editing",
        "desc": "Set the Media Panel sort (opening the panel if closed), as its sort menu does; the choice is saved with the project",
        "params": [
            {
                "name": "ascending",
                "flag": "ascending",
                "type": "boolean",
                "required": false,
                "desc": "Sort ascending (default true)"
            },
            {
                "name": "criterion",
                "flag": "criterion",
                "type": "string",
                "required": true,
                "desc": "Sort key",
                "enum": [
                    "name",
                    "date_imported",
                    "date_created",
                    "type",
                    "duration"
                ]
            }
        ]
    },
    {
        "name": "setOpacity",
        "cmd": "set-opacity",
        "category": "tools",
        "desc": "Set an element's opacity by id; if it has opacity keyframes, edits the keyframe at the playhead",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "opacity",
                "flag": "opacity",
                "type": "number",
                "required": true,
                "desc": "Opacity 0...1 (0 = transparent, 1 = fully opaque); out-of-range values are clamped"
            }
        ]
    },
    {
        "name": "setProjectDynamicRange",
        "cmd": "set-project-dynamic-range",
        "category": "settings",
        "desc": "Set the project dynamic range (SDR/HDR picker); confirm with projectDynamicRange",
        "params": [
            {
                "name": "range",
                "flag": "range",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "setReversed",
        "cmd": "set-reversed",
        "category": "tools",
        "desc": "Reverse or restore playback of a video clip by id; selects the clip and can take up to a minute to transcode",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Video element UUID"
            },
            {
                "name": "reversed",
                "flag": "reversed",
                "type": "boolean",
                "required": true,
                "desc": "true plays the clip backwards, false restores normal playback"
            }
        ]
    },
    {
        "name": "setRippleTiers",
        "cmd": "set-ripple-tiers",
        "category": "editing",
        "desc": "Set both ripple tier toggles",
        "params": [
            {
                "name": "tier1",
                "flag": "tier1",
                "type": "boolean",
                "required": true
            },
            {
                "name": "tier2",
                "flag": "tier2",
                "type": "boolean",
                "required": true
            }
        ]
    },
    {
        "name": "setSound",
        "cmd": "set-sound",
        "category": "audio",
        "desc": "Set a clip's volume in dB (boosts above 0 dB) and its Voice Enhance settings, as the Sound panel does",
        "params": [
            {
                "name": "enhanceVoice",
                "flag": "enhance-voice",
                "type": "number",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "reduceNoise",
                "flag": "reduce-noise",
                "type": "number",
                "required": false
            },
            {
                "name": "volumeDb",
                "flag": "volume-db",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "setSoundBypass",
        "cmd": "set-sound-bypass",
        "category": "tools",
        "desc": "Flip the presented Volume panel's on/off toggle for the selection, as its header switch does",
        "params": [
            {
                "name": "enabled",
                "flag": "enabled",
                "type": "boolean",
                "required": true
            }
        ]
    },
    {
        "name": "setSpeed",
        "cmd": "set-speed",
        "category": "tools",
        "desc": "Set an element's constant speed multiplier by id (1 = normal, 2 = 2x faster, shortens the clip); removes any speed curve; other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "speed",
                "flag": "speed",
                "type": "number",
                "required": true,
                "desc": "Speed multiplier: 0.1 to 100.0 for video and audio extracted from a video, 0.5 to 3.0 for the user's other audio (values outside are clamped"
            }
        ]
    },
    {
        "name": "setSpeedCurve",
        "cmd": "set-speed-curve",
        "category": "tools",
        "desc": "Apply a speed-ramp curve preset to a video clip by id (resets constant speed to 1x); preset ids from listSpeedCurvePresets; other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Video element UUID"
            },
            {
                "name": "preset",
                "flag": "preset",
                "type": "string",
                "required": true,
                "desc": "Exact, case-sensitive preset id from listSpeedCurvePresets (e.g. MONTAGE, HERO, BULLET)"
            }
        ]
    },
    {
        "name": "setTeleprompterText",
        "cmd": "set-teleprompter-text",
        "category": "voiceover",
        "desc": "Set the teleprompter text content",
        "params": [
            {
                "name": "fontSize",
                "flag": "font-size",
                "type": "number",
                "required": false
            },
            {
                "name": "scrollSpeed",
                "flag": "scroll-speed",
                "type": "number",
                "required": false
            },
            {
                "name": "text",
                "flag": "text",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "setTextAnimation",
        "cmd": "set-text-animation",
        "category": "editing",
        "desc": "Set a text element's animation by id; use an id from listTextAnimations, or none to clear",
        "params": [
            {
                "name": "animation",
                "flag": "animation",
                "type": "string",
                "required": true,
                "desc": "Exact animation id from listTextAnimations (case-sensitive), e.g. typewriter, fadeIn, none"
            },
            {
                "name": "dryRun",
                "flag": "dry-run",
                "type": "boolean",
                "required": false,
                "desc": "Validate the call without applying it"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Text element UUID"
            }
        ],
        "dryRun": true
    },
    {
        "name": "setTextFont",
        "cmd": "set-text-font",
        "category": "editing",
        "desc": "Set a text element's font by family or PostScript name (see listFonts); the font must be installed on this Mac",
        "params": [
            {
                "name": "family",
                "flag": "family",
                "type": "string",
                "required": true,
                "desc": "Font family or PostScript name, e.g. Helvetica Neue or HelveticaNeue-Bold"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Text element UUID"
            }
        ]
    },
    {
        "name": "setTextPosition",
        "cmd": "set-text-position",
        "category": "editing",
        "desc": "Move a text element by id to normalized canvas coordinates (0...1, top-left origin, 0.5/0.5 centered). One undo step; fails while another edit is in progress, retry",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Text element UUID"
            },
            {
                "name": "keyframes",
                "flag": "keyframes",
                "type": "string",
                "required": false,
                "desc": "With transform keyframes: reject; offsetAll shifts each by (value - getTransform value) so the content's centre lands on x/y, returns offset",
                "enum": [
                    "reject",
                    "offsetAll",
                    "clear"
                ]
            },
            {
                "name": "x",
                "flag": "x",
                "type": "number",
                "required": true,
                "desc": "Horizontal position, 0 = left edge, 1 = right edge"
            },
            {
                "name": "y",
                "flag": "y",
                "type": "number",
                "required": true,
                "desc": "Vertical position, 0 = top edge, 1 = bottom edge"
            }
        ]
    },
    {
        "name": "setTextStyle",
        "cmd": "set-text-style",
        "category": "editing",
        "desc": "Set a text element's font size, bold, italic, color, alignment, letter spacing, or box width by id; omitted fields stay unchanged",
        "params": [
            {
                "name": "alignment",
                "flag": "alignment",
                "type": "string",
                "required": false,
                "desc": "Text alignment",
                "enum": [
                    "left",
                    "center",
                    "right"
                ]
            },
            {
                "name": "bold",
                "flag": "bold",
                "type": "boolean",
                "required": false,
                "desc": "Bold on or off"
            },
            {
                "name": "boxWidth",
                "flag": "box-width",
                "type": "number",
                "required": false,
                "desc": "Plain text only: text box width as a fraction of the canvas width before the element's scale, at least one em; lines wrap inside it. 0 resto"
            },
            {
                "name": "color",
                "flag": "color",
                "type": "string",
                "required": false,
                "desc": "Text color hex, #RRGGBB or #RRGGBBAA"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Text element UUID"
            },
            {
                "name": "italic",
                "flag": "italic",
                "type": "boolean",
                "required": false,
                "desc": "Italic on or off"
            },
            {
                "name": "letterSpacing",
                "flag": "letter-spacing",
                "type": "number",
                "required": false,
                "desc": "Plain text only: letter spacing in points, as the text tool's slider sets it; 0 removes it. A non-zero value blocks .mcomp export, as the sl"
            },
            {
                "name": "size",
                "flag": "size",
                "type": "number",
                "required": false,
                "desc": "Font size in points; must be greater than 0"
            }
        ]
    },
    {
        "name": "setTextVisibility",
        "cmd": "set-text-visibility",
        "category": "text",
        "desc": "Show or hide a text element by setting its opacity to 1 or 0",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "visible",
                "flag": "visible",
                "type": "boolean",
                "required": false
            }
        ]
    },
    {
        "name": "setTitle",
        "cmd": "set-title",
        "category": "navigation",
        "desc": "Rename the current project",
        "params": [
            {
                "name": "name",
                "flag": "name",
                "type": "string",
                "required": true
            }
        ]
    },
    {
        "name": "setTransform",
        "cmd": "set-transform",
        "category": "editing",
        "desc": "Set an element's position, scale, rotation by id, or fit/fill it around a source focus point; returns appliedScale and clamped. One undo step; fails while another edit is in progress, retry",
        "params": [
            {
                "name": "allowBeyondCanvas",
                "flag": "allow-beyond-canvas",
                "type": "boolean",
                "required": false,
                "desc": "Allow x/y outside 0...1, and skip the focus clamp that keeps the canvas covered"
            },
            {
                "name": "fitMode",
                "flag": "fit-mode",
                "type": "string",
                "required": false,
                "desc": "fill covers the canvas, fit shows the whole frame; replaces scale and centers unless x/y or focus given. Video/photo/gif only",
                "enum": [
                    "fit",
                    "fill",
                    "none"
                ]
            },
            {
                "name": "focusX",
                "flag": "focus-x",
                "type": "number",
                "required": false,
                "desc": "Source-frame x (0...1) to place at the canvas center; default 0.5; not with x/y"
            },
            {
                "name": "focusY",
                "flag": "focus-y",
                "type": "number",
                "required": false,
                "desc": "Source-frame y (0...1) to place at the canvas center; default 0.5; not with x/y"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "keyframes",
                "flag": "keyframes",
                "type": "string",
                "required": false,
                "desc": "With transform keyframes: reject; offsetAll shifts each by (value - getTransform value), returns offset, no fitMode/focus; clear flattens",
                "enum": [
                    "reject",
                    "offsetAll",
                    "clear"
                ]
            },
            {
                "name": "rotationDegrees",
                "flag": "rotation-degrees",
                "type": "number",
                "required": false,
                "desc": "Absolute rotation in degrees"
            },
            {
                "name": "scale",
                "flag": "scale",
                "type": "number",
                "required": false,
                "desc": "Uniform scale multiplier (1 = original size); must be greater than 0"
            },
            {
                "name": "x",
                "flag": "x",
                "type": "number",
                "required": false,
                "desc": "Normalized canvas x of the element center (0 = left, 1 = right); pass together with y"
            },
            {
                "name": "y",
                "flag": "y",
                "type": "number",
                "required": false,
                "desc": "Normalized canvas y of the element center (0 = top, 1 = bottom); pass together with x"
            }
        ]
    },
    {
        "name": "setTransformKeyframe",
        "cmd": "set-transform-keyframe",
        "category": "editing",
        "desc": "Add or update a transform keyframe at a timeline time; unset fields keep the pose shown at that time. One undo step; fails while another edit is in progress, retry",
        "params": [
            {
                "name": "easing",
                "flag": "easing",
                "type": "string",
                "required": false,
                "desc": "Easing out of this keyframe, e.g. linear, easeIn, easeOut, easeInOut, easeInOutSine, easeInOutCubic; unset keeps it"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Visual element UUID"
            },
            {
                "name": "rotationDegrees",
                "flag": "rotation-degrees",
                "type": "number",
                "required": false,
                "desc": "Absolute rotation in degrees"
            },
            {
                "name": "scale",
                "flag": "scale",
                "type": "number",
                "required": false,
                "desc": "Uniform scale multiplier (1 = original size); must be greater than 0"
            },
            {
                "name": "time",
                "flag": "time",
                "type": "number",
                "required": true,
                "desc": "Timeline seconds, within the element's start...end"
            },
            {
                "name": "x",
                "flag": "x",
                "type": "number",
                "required": false,
                "desc": "Normalized canvas x of the element center (0 = left, 1 = right)"
            },
            {
                "name": "y",
                "flag": "y",
                "type": "number",
                "required": false,
                "desc": "Normalized canvas y of the element center (0 = top, 1 = bottom)"
            }
        ]
    },
    {
        "name": "setTransformKeyframes",
        "cmd": "set-transform-keyframes",
        "category": "editing",
        "desc": "Replace a clip's keyframes with position, scale and rotation keyframes at clip-relative times",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "keyframes",
                "flag": "keyframes",
                "type": "string",
                "required": true,
                "desc": "JSON array of {\"time\": seconds from clip start, \"x\": 0...1, \"y\": 0...1, \"scale\": >0, \"rotationDegrees\": optional, clockwise}; x/y are the cl"
            }
        ]
    },
    {
        "name": "setTransforms",
        "cmd": "set-transforms",
        "category": "editing",
        "desc": "Apply setTransform to many elements in one undo step; returns per-item results, ok false if any item failed",
        "params": [
            {
                "name": "items",
                "flag": "items",
                "type": "string",
                "required": true,
                "desc": "JSON array of {\"id\", plus any setTransform fields: x, y, scale, rotationDegrees, fitMode, focusX, focusY, allowBeyondCanvas, keyframes}"
            }
        ]
    },
    {
        "name": "setVoiceEnhance",
        "cmd": "set-voice-enhance",
        "category": "tools",
        "desc": "Commit both Voice Enhance amounts for the selection through the presented Volume panel",
        "params": [
            {
                "name": "enhanceVoice",
                "flag": "enhance-voice",
                "type": "number",
                "required": true
            },
            {
                "name": "reduceNoise",
                "flag": "reduce-noise",
                "type": "number",
                "required": true
            }
        ]
    },
    {
        "name": "setVoiceoverVolume",
        "cmd": "set-voiceover-volume",
        "category": "voiceover",
        "desc": "Set the volume (0-100) of one voiceover clip, or of every voiceover clip",
        "params": [
            {
                "name": "applyAll",
                "flag": "apply-all",
                "type": "boolean",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "volume",
                "flag": "volume",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "setVolume",
        "cmd": "set-volume",
        "category": "tools",
        "desc": "Set the volume of an element by id as a linear gain (1 = unity)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "volume",
                "flag": "volume",
                "type": "number",
                "required": true,
                "desc": "Linear gain 0...10 (0 = silent, 1 = unity/0 dB, 10 = +20 dB). Out-of-range values are rejected."
            }
        ]
    },
    {
        "name": "setZoom",
        "cmd": "set-zoom",
        "category": "zoom",
        "desc": "Set the zoom level",
        "params": [
            {
                "name": "level",
                "flag": "level",
                "type": "number",
                "required": true
            }
        ]
    },
    {
        "name": "showAdjust",
        "cmd": "show-adjust",
        "category": "media",
        "desc": "Show Adjust — scrolls right side panel to bring Adjust tool into view and opens panel with sliders at default",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            }
        ]
    },
    {
        "name": "slipClip",
        "cmd": "slip-clip",
        "category": "editing",
        "desc": "Shift a media clip's source window by deltaSeconds without changing its timeline position or duration",
        "params": [
            {
                "name": "deltaSeconds",
                "flag": "delta-seconds",
                "type": "number",
                "required": true,
                "desc": "Source shift in seconds; positive moves later in the source. Non-zero; must stay within the source"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID of a source-backed media clip"
            }
        ]
    },
    {
        "name": "slipVoiceover",
        "cmd": "slip-voiceover",
        "category": "voiceover",
        "desc": "Move a voiceover clip along the timeline by an offset in seconds",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "offset",
                "flag": "offset",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "speedPanel",
        "cmd": "speed-panel",
        "category": "inspection",
        "desc": "Read the Speed panel's tab, Curves tab visibility and reversed-clip state when presented; always answers selectedIds (the panel edits only these), selectionHasSpeedCurve (true when any selected clip has a speed curve), selectionSpeedCurves (those clips: id, speedCurvePointCount, and speedCurvePreset for a preset), and speedCurves, every clip with a curve (setSpeed removes one). Only selectionHasSpeedCurve says whether the selection has a curve: a flat selection still answers presetRowSelection cell(custom) and hasCurveEditorSession true, which mean the Custom editor is ready, not that a curve exists",
        "params": []
    },
    {
        "name": "split",
        "cmd": "split",
        "category": "editing",
        "desc": "Split selected clips (main-track clip if none) at the playhead after earlier seeks; selects right halves; ok false if none cut, else newIds and pieces (id, start, end); other elements it changes (a main-track split closes gaps) come back as trim describes (shifted, alsoChanged)",
        "params": []
    },
    {
        "name": "splitAt",
        "cmd": "split-at",
        "category": "editing",
        "desc": "Split one element at many times in one undo step; returns pieces by start and skipped times. Playhead untouched; a selected element's pieces stay selected. Other elements it changes (a main-track split closes gaps) come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID to split"
            },
            {
                "name": "snap",
                "flag": "snap",
                "type": "string",
                "required": false,
                "desc": "projectFrame: nearest project frame. sourceFrameCeil: times are source seconds, cut at first project frame at/after that source frame (video",
                "enum": [
                    "projectFrame",
                    "sourceFrameCeil",
                    "none"
                ]
            },
            {
                "name": "times",
                "flag": "times",
                "type": "array",
                "required": true,
                "desc": "Up to 1000 times in seconds, any order: timeline time, or source time (detectShots sourceTime) with sourceFrameCeil. Edge/outside/duplicate "
            }
        ]
    },
    {
        "name": "splitCaption",
        "cmd": "split-caption",
        "category": "captions",
        "desc": "Split one caption into two at a timeline time in seconds; time must fall between its words. Returns the two new ids",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Caption element UUID (from captions)"
            },
            {
                "name": "time",
                "flag": "time",
                "type": "number",
                "required": true,
                "desc": "Timeline time in seconds within the caption's startTime..endTime"
            }
        ]
    },
    {
        "name": "splitClip",
        "cmd": "split-clip",
        "category": "editing",
        "desc": "Split a clip by id at its midpoint; didSplit, newIds and pieces (id, start, end) report the cut, ok false while playing, or if the id is unknown or the playhead cannot reach the midpoint; other elements it changes (a main-track split closes gaps) come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            }
        ]
    },
    {
        "name": "splitScreen",
        "cmd": "split-screen",
        "category": "editing",
        "desc": "Two-panel layout from one video/photo in one undo step: muted copy on a new track above, optional background below",
        "params": [
            {
                "name": "background",
                "flag": "background",
                "type": "string",
                "required": false,
                "desc": "black, blur (blurred filled copy underneath), or {\"color\": \"#RRGGBB\"}"
            },
            {
                "name": "gap",
                "flag": "gap",
                "type": "number",
                "required": false,
                "desc": "Space between panels as a fraction of the canvas height (width for sideBySide2)"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Source element UUID; it becomes panel 0"
            },
            {
                "name": "layout",
                "flag": "layout",
                "type": "string",
                "required": false,
                "desc": "stack2: full-width panels stacked at the centre. stack2Fill: each fills half the height, sides cropped. sideBySide2: left/right",
                "enum": [
                    "stack2",
                    "stack2Fill",
                    "sideBySide2"
                ]
            },
            {
                "name": "panels",
                "flag": "panels",
                "type": "string",
                "required": false,
                "desc": "JSON array, up to 2: [{\"crop\"?: {left,top,right,bottom} 0...1 source rect, \"sourceOffset\"?: source seconds}]"
            }
        ]
    },
    {
        "name": "splitSoundEffect",
        "cmd": "split-sound-effect",
        "category": "media",
        "desc": "Split a sound effect clip at a time, the playhead by default",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "position",
                "flag": "position",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "startVoiceoverRecording",
        "cmd": "start-voiceover-recording",
        "category": "voiceover",
        "desc": "Start recording voiceover audio; returns once recording begins, after the countdown if it is on. Fails with the reason (e.g. microphone access denied, no microphone available, a take already in progress) when no take starts",
        "params": []
    },
    {
        "name": "state",
        "cmd": "state",
        "category": "inspection",
        "desc": "Get current editor state for the open project",
        "params": []
    },
    {
        "name": "step",
        "cmd": "step",
        "category": "playback",
        "desc": "Step the playhead forward or backward by a number of frames from its current position. Returns `isPlaying` and `playhead` (seconds, or null without an editor) after the step. When a preview-override tool stays open, or a recording take is in progress, the step is refused with `ok: false`",
        "params": [
            {
                "name": "direction",
                "flag": "direction",
                "type": "string",
                "required": false,
                "desc": "Overrides the sign of frames",
                "enum": [
                    "forward",
                    "backward"
                ]
            },
            {
                "name": "frames",
                "flag": "frames",
                "type": "integer",
                "required": false,
                "desc": "Frames to step; negative steps backward unless direction is given"
            }
        ]
    },
    {
        "name": "stopVoiceoverRecording",
        "cmd": "stop-voiceover-recording",
        "category": "voiceover",
        "desc": "Stop recording voiceover audio and add the take to the timeline. Fails with the reason (e.g. not recording, the take had no usable audio) when no clip is added",
        "params": []
    },
    {
        "name": "title",
        "cmd": "title",
        "category": "navigation",
        "desc": "Get the current project title",
        "params": []
    },
    {
        "name": "toggleApplyAll",
        "cmd": "toggle-apply-all",
        "category": "voiceover",
        "desc": "Toggle apply all — sets the voiceover panel mode (no product backing)",
        "params": [
            {
                "name": "enabled",
                "flag": "enabled",
                "type": "boolean",
                "required": false
            }
        ]
    },
    {
        "name": "toggleFavorite",
        "cmd": "toggle-favorite",
        "category": "navigation",
        "desc": "Set a project's favorite status with value, or flip it when value is omitted; the open project when no id is given. Returns isFavorite and changed",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Project UUID; omit for the open project"
            },
            {
                "name": "value",
                "flag": "value",
                "type": "boolean",
                "required": false,
                "desc": "true makes the project a favorite and false removes it from favorites, whatever it was; omit to flip it"
            }
        ]
    },
    {
        "name": "toggleKeyframe",
        "cmd": "toggle-keyframe",
        "category": "editing",
        "desc": "Toggle an opacity or transform keyframe on an element at the playhead: removes one there, else adds one at the current value",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "property",
                "flag": "property",
                "type": "string",
                "required": true,
                "desc": "Keyframed property",
                "enum": [
                    "opacity",
                    "transform"
                ]
            }
        ]
    },
    {
        "name": "toggleMaskKeyframe",
        "cmd": "toggle-mask-keyframe",
        "category": "tools",
        "desc": "Add or remove the mask keyframe at the playhead through the open mask tool, on the one selected clip. Adding needs the playhead inside that clip and a shape mask on it; every failure says why",
        "params": [
            {
                "name": "active",
                "flag": "active",
                "type": "boolean",
                "required": true
            }
        ]
    },
    {
        "name": "togglePin",
        "cmd": "toggle-pin",
        "category": "navigation",
        "desc": "Set a project's pinned status with value, or flip it when value is omitted; the open project when no id is given. Returns isPinned and changed",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false,
                "desc": "Project UUID; omit for the open project"
            },
            {
                "name": "value",
                "flag": "value",
                "type": "boolean",
                "required": false,
                "desc": "true pins the project and false unpins it, whatever it was; omit to flip it"
            }
        ]
    },
    {
        "name": "togglePlayback",
        "cmd": "toggle-playback",
        "category": "playback",
        "desc": "Toggle between play and pause. Toggling to play waits for playback to start, as `play` does, with `ok: false` plus `error` (and `held` when the press is still held) when the start is refused, dropped, or unresolved after 20 s; refusals answer at once. Toggling to pause answers at once. Returns `isPlaying` and `playhead` (seconds, or null without an editor) after the toggle",
        "params": []
    },
    {
        "name": "tools",
        "cmd": "tools",
        "category": "tools",
        "desc": "List tool ids and the open tool panels; each presentedTools entry's surface is toolbar (the panel beside the left rail) or inspector (the right sidebar)",
        "params": []
    },
    {
        "name": "trackObject",
        "cmd": "track-object",
        "category": "ai",
        "desc": "Track an object described in words through a clip with SAM 3; returns its normalized box (origin top-left) per sampled frame",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "prompt",
                "flag": "prompt",
                "type": "string",
                "required": true
            },
            {
                "name": "sampleEvery",
                "flag": "sample-every",
                "type": "number",
                "required": false
            },
            {
                "name": "saveMasks",
                "flag": "save-masks",
                "type": "boolean",
                "required": false
            }
        ]
    },
    {
        "name": "tracks",
        "cmd": "tracks",
        "category": "inspection",
        "desc": "List timeline tracks for the open project",
        "params": []
    },
    {
        "name": "transcribeClip",
        "cmd": "transcribe-clip",
        "category": "ai",
        "desc": "Transcribe a clip's audio with the captions model, in parallel 3-minute pieces for long recordings; returns each word with start and end (timeline seconds for a clip, source seconds for a library item), without adding captions. A library item goes on the main track first when the timeline holds no other footage, so the person sees it while it transcribes, and is taken off again if transcription fails; clipId is the item's clip on the timeline, for transcriptJumpCut; it also returns lines (phrases with their word ranges, for choosing transcriptJumpCut lines; not for showing the person) and the transcriptId transcriptJumpCut needs",
        "params": [
            {
                "name": "background",
                "flag": "background",
                "type": "boolean",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "language",
                "flag": "language",
                "type": "string",
                "required": false
            },
            {
                "name": "mergeSplitWords",
                "flag": "merge-split-words",
                "type": "boolean",
                "required": false
            }
        ]
    },
    {
        "name": "transitions",
        "cmd": "transitions",
        "category": "inspection",
        "desc": "List every transition on the composition with its track, adjoining element ids, shader id and duration in seconds",
        "params": []
    },
    {
        "name": "trim",
        "cmd": "trim",
        "category": "editing",
        "desc": "Trim an element's in or out point by id; returns startTime, duration, source in/out points (seconds). Trimming a clip also trims its linked partners (such as its detached audio) the way a hand trim does; don't trim them separately. The result lists them and names any partner left at a new offset. If other elements changed: shifted {count, bySeconds (negative = earlier), fromSeconds (earliest start)} summarizes the largest group of 2+ that moved by one amount; alsoChanged lists the rest (removed, added, resized first), at most 20 (alsoChangedCount, only when cut, is the full count); sideEffectsMayIncludeOtherEdits means a concurrent edit may be mixed in. On a successful trim stopped by a wall, an unlinked clip's result reports clamped, clampReason and appliedDeltaSeconds, the delta actually applied at that edge (same sign as deltaSeconds); if the source runs out, report the shortfall instead of changing speed or other settings to make up the length.",
        "params": [
            {
                "name": "deltaSeconds",
                "flag": "delta-seconds",
                "type": "number",
                "required": true,
                "desc": "How many seconds to take off that end: positive shortens, negative lengthens. To make a 10 s element 3 s long, trim right by 7"
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            },
            {
                "name": "side",
                "flag": "side",
                "type": "string",
                "required": true,
                "desc": "'left' or 'right'",
                "enum": [
                    "left",
                    "right"
                ]
            }
        ]
    },
    {
        "name": "trimClip",
        "cmd": "trim-clip",
        "category": "media",
        "desc": "Trim a clip's left or right edge by a number of seconds; other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": [
            {
                "name": "delta",
                "flag": "delta",
                "type": "number",
                "required": false
            },
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": false
            },
            {
                "name": "side",
                "flag": "side",
                "type": "string",
                "required": false
            },
            {
                "name": "trim",
                "flag": "trim",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "trimEnd",
        "cmd": "trim-end",
        "category": "editing",
        "desc": "Trim the selected clips, or with nothing selected the main-track clip under the playhead, removing their content after the playhead. Reports ok even when it trimmed nothing; other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": []
    },
    {
        "name": "trimMusicClip",
        "cmd": "trim-music-clip",
        "category": "media",
        "desc": "Trim music clip — now trims via real adapter (was stub)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true
            },
            {
                "name": "trimEnd",
                "flag": "trim-end",
                "type": "number",
                "required": false
            }
        ]
    },
    {
        "name": "trimStart",
        "cmd": "trim-start",
        "category": "editing",
        "desc": "Trim the selected clips, or with nothing selected the main-track clip under the playhead, removing their content before the playhead. Reports ok even when it trimmed nothing; other elements it changes come back as trim describes (shifted, alsoChanged)",
        "params": []
    },
    {
        "name": "undo",
        "cmd": "undo",
        "category": "editing",
        "desc": "Undo the newest undo step: everything Eddy did for one earlier message, or the person's own last edit. Only when the person asks.",
        "params": []
    },
    {
        "name": "ungroup",
        "cmd": "ungroup",
        "category": "editing",
        "desc": "Ungroup elements by ids, as hand Ungroup: clears the link group of every group a listed element belongs to, whole group included. Selection unchanged. Refused for empty ids, unknown ids, or no grouped element. Returns ungrouped [{linkGroupId, members}] (id, kind, name, start, duration, track, sourceStart, sourceEnd, sourceDuration, speed, seconds)",
        "params": [
            {
                "name": "ids",
                "flag": "ids",
                "type": "array",
                "required": true,
                "desc": "Element UUIDs; a listed element's whole link group is cleared"
            }
        ]
    },
    {
        "name": "unmuteTrack",
        "cmd": "unmute-track",
        "category": "editing",
        "desc": "Unmute one clip by id: clears its mute flag and never changes the volume; ok false naming the cause if still silent (volume at 0, lane muted, hidden or at 0, another lane soloed, clip disabled)",
        "params": [
            {
                "name": "id",
                "flag": "id",
                "type": "string",
                "required": true,
                "desc": "Element UUID"
            }
        ]
    },
    {
        "name": "updateCatalogItem",
        "cmd": "update-catalog-item",
        "category": "editing",
        "desc": "Change one applied catalog item's intensity by instance id",
        "params": [
            {
                "name": "elementId",
                "flag": "element-id",
                "type": "string",
                "required": true
            },
            {
                "name": "instanceId",
                "flag": "instance-id",
                "type": "string",
                "required": true
            },
            {
                "name": "intensity",
                "flag": "intensity",
                "type": "number",
                "required": true
            }
        ]
    },
    {
        "name": "valueFields",
        "cmd": "value-fields",
        "category": "inspection",
        "desc": "List the text each visible tool value field (MCEDraggableValue) shows",
        "params": []
    },
    {
        "name": "wait",
        "cmd": "wait",
        "category": "utility",
        "desc": "Wait for a specified duration (server-side sleep for deterministic timing in batch mode)",
        "params": [
            {
                "name": "seconds",
                "flag": "seconds",
                "type": "number",
                "required": false
            }
        ]
    }
];
export const TOOLS_BY_NAME = new Map(TOOL_SPECS.map((t) => [t.name, t]));
export const TOOLS_BY_CATEGORY = (() => {
    const m = new Map();
    for (const cat of TOOL_CATEGORIES)
        m.set(cat, []);
    for (const t of TOOL_SPECS) {
        m.get(t.category).push(t);
    }
    return m;
})();
export function findTool(category, nameOrCmd) {
    const needle = nameOrCmd.toLowerCase();
    const pool = category ? (TOOLS_BY_CATEGORY.get(category) ?? []) : TOOL_SPECS;
    return pool.find((t) => t.name === nameOrCmd || t.cmd === needle || t.name.toLowerCase() === needle);
}

export interface ToolParamSpec {
    readonly name: string;
    readonly flag: string;
    readonly type: string;
    readonly required: boolean;
    readonly desc?: string;
    readonly enum?: readonly (string | number | boolean)[];
}
export interface ToolSpec {
    readonly name: string;
    readonly cmd: string;
    readonly category: ToolCategory;
    readonly desc: string;
    readonly params: readonly ToolParamSpec[];
    readonly dryRun?: boolean;
    readonly destructive?: boolean;
    readonly deprecated?: string;
}
export type ToolCategory = 'editing' | 'media' | 'inspection' | 'tools' | 'voiceover' | 'navigation' | 'analysis' | 'playback' | 'captions' | 'text' | 'export' | 'color' | 'settings' | 'ai' | 'audio' | 'zoom' | 'tts' | 'utility';
export declare const TOOL_CATEGORIES: readonly ToolCategory[];
export declare const MCP_RESOURCES: readonly [{
    readonly uri: "metapilot://app-state";
    readonly name: "app-state";
    readonly scope: "home+editor";
    readonly desc: "Current screen plus available actions";
}, {
    readonly uri: "metapilot://clips";
    readonly name: "clips";
    readonly scope: "editor";
    readonly desc: "Clip details for the open project";
}, {
    readonly uri: "metapilot://elements";
    readonly name: "elements";
    readonly scope: "editor";
    readonly desc: "All timeline elements with metadata";
}, {
    readonly uri: "metapilot://overview";
    readonly name: "overview";
    readonly scope: "home+editor";
    readonly desc: "Capabilities, conventions, catalogs and recipes";
}];
export declare const TOOL_SPECS: readonly ToolSpec[];
export declare const TOOLS_BY_NAME: ReadonlyMap<string, ToolSpec>;
export declare const TOOLS_BY_CATEGORY: ReadonlyMap<ToolCategory, readonly ToolSpec[]>;
export declare function findTool(category: ToolCategory | null, nameOrCmd: string): ToolSpec | undefined;

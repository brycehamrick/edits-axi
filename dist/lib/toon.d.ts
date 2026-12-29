/**
 * Normalizes an array of row objects so every row shares the exact union of
 * keys (filling missing cells with null). This keeps axi-sdk-js TOON output in
 * compact tabular format instead of collapsing into a verbose object list.
 */
export declare function stableRows<T extends Record<string, unknown>>(rows: readonly T[]): Record<string, unknown>[];
/**
 * Recursively replaces undefined values with null and normalizes arrays of
 * plain objects through stableRows() for compact TOON rendering.
 */
export declare function normalizeForToon(value: unknown): unknown;
/**
 * Truncates long arrays unless full=true, returning a compact summary note.
 */
export declare function capArray<T>(items: readonly T[], limit: number, full: boolean): {
    items: T[];
    truncated: boolean;
    total: number;
};

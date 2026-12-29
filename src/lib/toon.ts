/**
 * Normalizes an array of row objects so every row shares the exact union of
 * keys (filling missing cells with null). This keeps axi-sdk-js TOON output in
 * compact tabular format instead of collapsing into a verbose object list.
 */
export function stableRows<T extends Record<string, unknown>>(rows: readonly T[]): Record<string, unknown>[] {
  if (rows.length === 0) return [];
  const keySet = new Set<string>();
  for (const row of rows) {
    for (const k of Object.keys(row)) keySet.add(k);
  }
  const keys = [...keySet];
  return rows.map((row) => {
    const out: Record<string, unknown> = {};
    for (const k of keys) {
      out[k] = row[k] === undefined ? null : row[k];
    }
    return out;
  });
}

/**
 * Recursively replaces undefined values with null and normalizes arrays of
 * plain objects through stableRows() for compact TOON rendering.
 */
export function normalizeForToon(value: unknown): unknown {
  if (value === undefined) return null;
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) {
    const mapped = value.map((item) => normalizeForToon(item));
    const allPlainObjects =
      mapped.length > 0 &&
      mapped.every((item) => item !== null && typeof item === 'object' && !Array.isArray(item));
    if (allPlainObjects) {
      return stableRows(mapped as Record<string, unknown>[]);
    }
    return mapped;
  }
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    out[k] = normalizeForToon(v);
  }
  return out;
}

/**
 * Truncates long arrays unless full=true, returning a compact summary note.
 */
export function capArray<T>(
  items: readonly T[],
  limit: number,
  full: boolean,
): { items: T[]; truncated: boolean; total: number } {
  if (full || items.length <= limit) {
    return { items: [...items], truncated: false, total: items.length };
  }
  return { items: items.slice(0, limit), truncated: true, total: items.length };
}

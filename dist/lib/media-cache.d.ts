export declare const DEFAULT_MAX_FILES = 200;
export interface SavedMediaArtifact {
    path: string;
    mimeType: string;
    bytes: number;
}
export interface CacheStats {
    dir: string;
    files: number;
    bytes: number;
    oldestAgeHours: number | null;
}
export interface CacheCleanResult {
    dir: string;
    removedFiles: number;
    removedBytes: number;
    remainingFiles: number;
}
/**
 * Removes expired temp media files (older than ttlHours) and enforces maxFiles
 * by evicting oldest files first. Safe to call when the directory does not exist.
 */
export declare function gcMediaCache(dir: string, options?: {
    ttlHours?: number;
    maxFiles?: number;
    nowMs?: number;
}): CacheCleanResult;
/**
 * Saves a base64-encoded media block to the cache directory and lazily runs
 * garbage collection so temporary files never accumulate unboundedly.
 */
export declare function saveMediaArtifact(base64Data: string, mimeType: string, options: {
    dir: string;
    prefix?: string;
    ttlHours?: number;
    maxFiles?: number;
}): SavedMediaArtifact;
export declare function getMediaCacheStats(dir: string, nowMs?: number): CacheStats;

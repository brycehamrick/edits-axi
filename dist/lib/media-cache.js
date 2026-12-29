import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
export const DEFAULT_MAX_FILES = 200;
function extForMime(mimeType) {
    const norm = mimeType.toLowerCase().split(';')[0].trim();
    if (norm === 'image/png')
        return '.png';
    if (norm === 'image/jpeg' || norm === 'image/jpg')
        return '.jpg';
    if (norm === 'image/webp')
        return '.webp';
    if (norm === 'image/gif')
        return '.gif';
    if (norm === 'audio/mpeg' || norm === 'audio/mp3')
        return '.mp3';
    if (norm === 'audio/wav')
        return '.wav';
    if (norm === 'video/mp4')
        return '.mp4';
    return '.bin';
}
function listFilesSortedByMtime(dir) {
    if (!fs.existsSync(dir))
        return [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
        if (!entry.isFile())
            continue;
        const filePath = path.join(dir, entry.name);
        try {
            const st = fs.statSync(filePath);
            files.push({ filePath, size: st.size, mtimeMs: st.mtimeMs });
        }
        catch {
            // File may have been removed concurrently
        }
    }
    return files.sort((a, b) => a.mtimeMs - b.mtimeMs);
}
/**
 * Removes expired temp media files (older than ttlHours) and enforces maxFiles
 * by evicting oldest files first. Safe to call when the directory does not exist.
 */
export function gcMediaCache(dir, options = {}) {
    const nowMs = options.nowMs ?? Date.now();
    const ttlHours = options.ttlHours ?? 24;
    const maxFiles = options.maxFiles ?? DEFAULT_MAX_FILES;
    const cutoffMs = nowMs - ttlHours * 3_600_000;
    const files = listFilesSortedByMtime(dir);
    let removedFiles = 0;
    let removedBytes = 0;
    const kept = [];
    for (const f of files) {
        if (ttlHours === 0 || f.mtimeMs < cutoffMs) {
            try {
                fs.unlinkSync(f.filePath);
                removedFiles++;
                removedBytes += f.size;
            }
            catch {
                kept.push(f);
            }
        }
        else {
            kept.push(f);
        }
    }
    while (kept.length > maxFiles) {
        const oldest = kept.shift();
        try {
            fs.unlinkSync(oldest.filePath);
            removedFiles++;
            removedBytes += oldest.size;
        }
        catch {
            break;
        }
    }
    return {
        dir,
        removedFiles,
        removedBytes,
        remainingFiles: kept.length,
    };
}
/**
 * Saves a base64-encoded media block to the cache directory and lazily runs
 * garbage collection so temporary files never accumulate unboundedly.
 */
export function saveMediaArtifact(base64Data, mimeType, options) {
    fs.mkdirSync(options.dir, { recursive: true });
    gcMediaCache(options.dir, {
        ttlHours: options.ttlHours ?? 24,
        maxFiles: options.maxFiles ?? DEFAULT_MAX_FILES,
    });
    const buf = Buffer.from(base64Data, 'base64');
    const ext = extForMime(mimeType);
    const safePrefix = (options.prefix || 'artifact').replace(/[^a-zA-Z0-9_-]/g, '-');
    const hash = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
    const fileName = `${safePrefix}-${Date.now()}-${hash}${ext}`;
    const filePath = path.join(options.dir, fileName);
    fs.writeFileSync(filePath, buf);
    return {
        path: filePath,
        mimeType,
        bytes: buf.length,
    };
}
export function getMediaCacheStats(dir, nowMs = Date.now()) {
    const files = listFilesSortedByMtime(dir);
    let bytes = 0;
    for (const f of files)
        bytes += f.size;
    const oldestAgeHours = files.length > 0 ? Math.round(((nowMs - files[0].mtimeMs) / 3_600_000) * 100) / 100 : null;
    return {
        dir,
        files: files.length,
        bytes,
        oldestAgeHours,
    };
}

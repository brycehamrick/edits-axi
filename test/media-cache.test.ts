import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { gcMediaCache, getMediaCacheStats, saveMediaArtifact } from '../src/lib/media-cache.js';

const tmpDirs: string[] = [];

function makeTempDir(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'edits-axi-test-'));
  tmpDirs.push(dir);
  return dir;
}

afterEach(() => {
  for (const dir of tmpDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe('media-cache', () => {
  it('saves base64 PNG artifacts and reports stats', () => {
    const dir = makeTempDir();
    const pngBase64 = Buffer.from('fake-png-bytes').toString('base64');
    const saved = saveMediaArtifact(pngBase64, 'image/png', { dir, prefix: 'captureFrame' });
    expect(saved.path.endsWith('.png')).toBe(true);
    expect(saved.bytes).toBe(14);
    expect(fs.existsSync(saved.path)).toBe(true);

    const stats = getMediaCacheStats(dir);
    expect(stats.files).toBe(1);
    expect(stats.bytes).toBe(14);
  });

  it('garbage-collects files older than ttlHours', () => {
    const dir = makeTempDir();
    const oldFile = path.join(dir, 'old.png');
    const freshFile = path.join(dir, 'fresh.png');
    fs.writeFileSync(oldFile, '1234');
    fs.writeFileSync(freshFile, '56789');

    const now = Date.now();
    const oldTime = new Date(now - 30 * 3_600_000);
    fs.utimesSync(oldFile, oldTime, oldTime);

    const res = gcMediaCache(dir, { ttlHours: 24, nowMs: now });
    expect(res.removedFiles).toBe(1);
    expect(res.remainingFiles).toBe(1);
    expect(fs.existsSync(oldFile)).toBe(false);
    expect(fs.existsSync(freshFile)).toBe(true);
  });

  it('enforces maxFiles cap by evicting oldest first', () => {
    const dir = makeTempDir();
    const now = Date.now();
    for (let i = 0; i < 5; i++) {
      const p = path.join(dir, `f${i}.png`);
      fs.writeFileSync(p, 'x');
      const t = new Date(now - (5 - i) * 60_000);
      fs.utimesSync(p, t, t);
    }
    const res = gcMediaCache(dir, { ttlHours: 24, maxFiles: 2, nowMs: now });
    expect(res.removedFiles).toBe(3);
    expect(res.remainingFiles).toBe(2);
    expect(fs.existsSync(path.join(dir, 'f0.png'))).toBe(false);
    expect(fs.existsSync(path.join(dir, 'f4.png'))).toBe(true);
  });
});

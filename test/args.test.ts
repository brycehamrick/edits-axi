import { describe, expect, it } from 'vitest';
import { findTool } from '../src/data/tools.js';
import { parseToolArgs } from '../src/lib/args.js';

describe('parseToolArgs', () => {
  it('parses kebab-case and camelCase flags and coerces numbers', () => {
    const tool = findTool('inspection', 'capture-frame')!;
    const parsed = parseToolArgs(tool, ['--max-width', '640']);
    expect(parsed.args.maxWidth).toBe(640);
  });

  it('rejects unknown flags before any network call', () => {
    const tool = findTool('inspection', 'state')!;
    expect(() => parseToolArgs(tool, ['--bogus', '123'])).toThrow(/Unknown flag --bogus/);
  });

  it('enforces required flags locally with VALIDATION_ERROR', () => {
    const tool = findTool('inspection', 'get-element')!;
    try {
      parseToolArgs(tool, []);
      expect.unreachable('should have thrown');
    } catch (err: unknown) {
      const e = err as { code?: string; message?: string };
      expect(e.code).toBe('VALIDATION_ERROR');
      expect(e.message).toMatch(/Missing required flag/);
    }
  });

  it('enforces --confirm on destructive tools unless --dry-run', () => {
    const del = findTool('editing', 'delete')!;
    expect(() => parseToolArgs(del, [])).toThrow(/requires --confirm/);
    const ok = parseToolArgs(del, ['--confirm']);
    expect(ok.confirm).toBe(true);
  });

  it('passes --dry-run only on tools that support dryRun', () => {
    const mask = findTool('tools', 'set-mask')!;
    const preview = parseToolArgs(mask, ['--id', 'clip-1', '--shape', 'ellipse', '--dry-run']);
    expect(preview.args.dryRun).toBe(true);

    const state = findTool('inspection', 'state')!;
    expect(() => parseToolArgs(state, ['--dry-run'])).toThrow(/does not support --dry-run/);
  });

  it('accepts --params JSON objects and merges cleanly', () => {
    const tool = findTool('editing', 'set-color-grade')!;
    const parsed = parseToolArgs(tool, ['--params', '{"id":"c1","exposure":0.25}']);
    expect(parsed.args).toEqual({ id: 'c1', exposure: 0.25 });
  });

  it('rejects invalid JSON in --params', () => {
    const tool = findTool('inspection', 'state')!;
    expect(() => parseToolArgs(tool, ['--params', '{bad}'])).toThrow(/valid JSON object/);
  });
});

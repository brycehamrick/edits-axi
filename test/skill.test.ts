import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { COMMAND_NAMES } from '../src/command-help.js';

describe('skill packaging', () => {
  const root = process.cwd();
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const skillPath = path.join(root, 'skills', pkg.name, 'SKILL.md');

  it('does not have a root SKILL.md that shadows skills/<name>/SKILL.md', () => {
    expect(fs.existsSync(path.join(root, 'SKILL.md'))).toBe(false);
  });

  it('has valid quoted YAML frontmatter matching package name', () => {
    const raw = fs.readFileSync(skillPath, 'utf8');
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    expect(match).not.toBeNull();
    const fm = parse(match![1]);
    expect(fm.name).toBe(pkg.name);
    expect(typeof fm.description).toBe('string');
    expect(fm.description.length).toBeLessThanOrEqual(1024);
  });

  it('documents every COMMAND_NAMES entry and no stale commands', () => {
    const raw = fs.readFileSync(skillPath, 'utf8');
    const body = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n([\s\S]*)$/)![1];
    const valid = new Set(COMMAND_NAMES);
    for (const cmd of COMMAND_NAMES) {
      expect(body).toMatch(new RegExp(`\\bedits-axi\\s+${cmd}\\b`));
    }
    for (const m of body.matchAll(/\bedits-axi[ \t]+([a-z][a-z0-9-]*)\b/g)) {
      expect(valid.has(m[1]), `unknown command "edits-axi ${m[1]}"`).toBe(true);
    }
  });
});

import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const root = process.cwd();
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const skillPath = path.join(root, 'skills', pkg.name, 'SKILL.md');
const rootSkillPath = path.join(root, 'SKILL.md');

const errors = [];

if (fs.existsSync(rootSkillPath)) {
  errors.push('Root SKILL.md exists and will shadow skills/<name>/SKILL.md in the skills CLI.');
}

if (!fs.existsSync(skillPath)) {
  errors.push(`Missing skill file at ${skillPath}`);
} else {
  const raw = fs.readFileSync(skillPath, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    errors.push('SKILL.md is missing valid YAML frontmatter delimited by ---');
  } else {
    let frontmatter;
    try {
      frontmatter = parse(match[1]);
    } catch (err) {
      errors.push(`SKILL.md frontmatter YAML parse error: ${err.message}`);
    }
    if (frontmatter) {
      if (frontmatter.name !== pkg.name) {
        errors.push(`Frontmatter name "${frontmatter.name}" must match package name "${pkg.name}"`);
      }
      if (typeof frontmatter.description !== 'string' || !frontmatter.description.trim()) {
        errors.push('Frontmatter description must be a non-empty string');
      } else if (frontmatter.description.length > 1024) {
        errors.push(`Frontmatter description exceeds 1024 chars (${frontmatter.description.length})`);
      }
    }

    const body = match[2];
    const { COMMAND_NAMES } = await import(path.join(root, 'dist', 'command-help.js'));
    const commandSet = new Set(COMMAND_NAMES);
    const bin = Object.keys(pkg.bin)[0];

    for (const cmd of COMMAND_NAMES) {
      const pattern = new RegExp(`\\b${bin}\\s+${cmd}\\b`);
      if (!pattern.test(body)) {
        errors.push(`SKILL.md body does not mention "${bin} ${cmd}"`);
      }
    }

    // Check for stale `<bin> <word>` mentions in body (ignore flags/placeholders)
    const mentionRegex = new RegExp(`\\b${bin}[ \\t]+([a-z][a-z0-9-]*)\\b`, 'g');
    let m;
    while ((m = mentionRegex.exec(body)) !== null) {
      const word = m[1];
      if (!commandSet.has(word)) {
        errors.push(`SKILL.md mentions unknown command "${bin} ${word}"`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('Skill check FAILED:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Skill check PASSED for ${pkg.name} (${skillPath})`);

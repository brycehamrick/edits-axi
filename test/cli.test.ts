import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const binPath = path.join(process.cwd(), 'bin', 'edits-axi.js');

function runCli(args: string[]) {
  const env = { ...process.env };
  delete env.EDITS_MCP_URL;
  delete env.EDITS_MCP_TOKEN;
  return spawnSync(process.execPath, [binPath, ...args], {
    env,
    encoding: 'utf8',
  });
}

describe('built CLI smoke test', () => {
  it('supports --version fast path', () => {
    const res = runCli(['--version']);
    expect(res.status).toBe(0);
    expect(res.stdout.trim()).toBe('0.1.0');
  });

  it('prints offline home status without credentials', () => {
    const res = runCli([]);
    expect(res.status).toBe(0);
    expect(res.stdout).toMatch(/Enable Automation Server/);
    expect(res.stdout).toMatch(/280/);
  });

  it('prints category help with all tools', () => {
    const res = runCli(['inspection', '--help']);
    expect(res.status).toBe(0);
    expect(res.stdout).toMatch(/capture-frame/);
  });

  it('returns exit code 2 on local validation error', () => {
    const res = runCli(['inspection', 'get-element']);
    expect(res.status).toBe(2);
    expect(res.stdout + res.stderr).toMatch(/VALIDATION_ERROR|Missing required flag/);
  });

  it('runs cache status without credentials', () => {
    const res = runCli(['cache', 'status']);
    expect(res.status).toBe(0);
    expect(res.stdout).toMatch(/ttlHours/);
  });
});

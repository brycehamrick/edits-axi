import { describe, expect, it } from 'vitest';
import { redact, resolveConfig, validateMcpUrl } from '../src/lib/env.js';

describe('env helpers', () => {
  it('validates clean http/https URLs', () => {
    expect(validateMcpUrl('http://127.0.0.1:19501/mcp')).toBe('http://127.0.0.1:19501/mcp');
  });

  it('rejects bad protocols, embedded creds, and query strings', () => {
    expect(() => validateMcpUrl('ftp://127.0.0.1/mcp')).toThrow(/protocol/);
    expect(() => validateMcpUrl('http://user:pass@127.0.0.1/mcp')).toThrow(/credentials/);
    expect(() => validateMcpUrl('http://127.0.0.1/mcp?token=x')).toThrow(/query string/);
  });

  it('requires EDITS_MCP_TOKEN with setup hint', () => {
    expect(() => resolveConfig({})).toThrow(/EDITS_MCP_TOKEN/);
  });

  it('redacts tokens and bearer headers', () => {
    expect(redact('token=abc123xyz Bearer abcdef123456', 'abc123xyz')).toBe(
      'token=[REDACTED] Bearer [REDACTED]',
    );
  });
});

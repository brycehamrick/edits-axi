import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { EditsMcpClient } from '../src/api/mcp-client.js';
import type { EditsConfig } from '../src/lib/env.js';

const tmpDirs: string[] = [];

function makeConfig(): EditsConfig {
  const mediaDir = fs.mkdtempSync(path.join(os.tmpdir(), 'edits-axi-client-'));
  tmpDirs.push(mediaDir);
  return {
    url: 'http://127.0.0.1:19501/mcp',
    token: 'super-secret-token-12345',
    mediaDir,
    mediaTtlHours: 24,
  };
}

afterEach(() => {
  for (const dir of tmpDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe('EditsMcpClient', () => {
  it('sends stateless JSON-RPC POST without initialize handshake', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          result: { content: [{ type: 'text', text: '{"ok":true,"screen":"editor"}' }] },
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      ),
    );

    const client = new EditsMcpClient(makeConfig(), { fetchImpl: fetchMock as typeof fetch });
    const out = await client.callTool('appState', {});
    expect(out.data).toEqual({ ok: true, screen: 'editor' });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://127.0.0.1:19501/mcp');
    const body = JSON.parse(init.body as string);
    expect(body.method).toBe('tools/call');
    expect(body.params).toEqual({ name: 'appState', arguments: {} });
    expect((init.headers as Record<string, string>)['mcp-session-id']).toBeUndefined();
  });

  it('saves base64 image blocks to temp cache instead of returning raw data', async () => {
    const pngData = Buffer.from('binary-image').toString('base64');
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          result: {
            content: [
              { type: 'text', text: '{"ok":true,"width":100}' },
              { type: 'image', mimeType: 'image/png', data: pngData },
            ],
          },
        }),
        { status: 200 },
      ),
    );

    const client = new EditsMcpClient(makeConfig(), { fetchImpl: fetchMock as typeof fetch });
    const out = await client.callTool('captureFrame', {});
    expect(out.data).toEqual({ ok: true, width: 100 });
    expect(out.artifacts).toHaveLength(1);
    expect(fs.existsSync(out.artifacts![0].path)).toBe(true);
  });

  it('parses JSON isError responses and redacts secrets', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          result: {
            isError: true,
            content: [
              {
                type: 'text',
                text: '{"error":"Bad call with super-secret-token-12345"}',
              },
            ],
          },
        }),
        { status: 200 },
      ),
    );

    const client = new EditsMcpClient(makeConfig(), { fetchImpl: fetchMock as typeof fetch });
    await expect(client.callTool('getElement', {})).rejects.toThrow(/\[REDACTED\]/);
  });

  it('maps HTTP 401 to AUTH_ERROR with Automation Server hint', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('unauthorized', { status: 401 }));
    const client = new EditsMcpClient(makeConfig(), { fetchImpl: fetchMock as typeof fetch });
    try {
      await client.callTool('appState', {});
      expect.unreachable('should have thrown');
    } catch (err: unknown) {
      const e = err as { code?: string; suggestions?: string[] };
      expect(e.code).toBe('AUTH_ERROR');
      expect(e.suggestions?.join(' ')).toMatch(/Enable Automation Server/);
    }
  });
});

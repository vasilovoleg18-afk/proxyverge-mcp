import test from 'node:test';
import assert from 'node:assert/strict';
import { PassThrough } from 'node:stream';
import {
  createStdioBridge,
  DEFAULT_AUTH_URL,
  DEFAULT_PUBLIC_URL,
  extractSsePayloads,
  resolveBridgeConfig
} from '../src/bridge.mjs';

test('resolveBridgeConfig picks Zero-Key public URL by default and authenticated URL with key', () => {
  const pub = resolveBridgeConfig({ env: {}, argv: [] });
  assert.equal(pub.url, DEFAULT_PUBLIC_URL);
  assert.equal(pub.mode, 'public');
  assert.equal(pub.apiKey, '');

  const auth = resolveBridgeConfig({ env: { PROXYVERGE_API_KEY: 'pv_live_test123' }, argv: [] });
  assert.equal(auth.url, DEFAULT_AUTH_URL);
  assert.equal(auth.mode, 'authenticated');
  assert.equal(auth.apiKey, 'pv_live_test123');

  const forced = resolveBridgeConfig({ env: { PROXYVERGE_API_KEY: 'pv_live_test123' }, argv: ['--public'] });
  assert.equal(forced.url, DEFAULT_PUBLIC_URL);
  assert.equal(forced.mode, 'public');
  assert.equal(forced.apiKey, '');
});

test('extractSsePayloads parses multi-event SSE responses cleanly', () => {
  const raw = 'event: message\ndata: {"jsonrpc":"2.0","id":1,"result":{"ok":true}}\n\nevent: message\ndata: [DONE]\n\n';
  assert.deepEqual(extractSsePayloads(raw), ['{"jsonrpc":"2.0","id":1,"result":{"ok":true}}']);
});

test('createStdioBridge forwards JSON-RPC, tracks session header, ignores 202 notifications, and wraps HTTP errors', async () => {
  const calls = [];
  const stdin = new PassThrough();
  const stdout = new PassThrough();
  const chunks = [];
  stdout.on('data', d => chunks.push(d.toString('utf8')));

  const fakeFetch = async (url, init) => {
    calls.push({ url, headers: init.headers, body: JSON.parse(init.body) });
    const req = JSON.parse(init.body);
    if (req.method === 'initialize') {
      return new Response(JSON.stringify({ jsonrpc: '2.0', id: req.id, result: { protocolVersion: '2025-03-26', capabilities: { tools: {} } } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Mcp-Session-Id': 'sess-42' }
      });
    }
    if (req.method === 'notifications/initialized') {
      return new Response(null, { status: 202 });
    }
    if (req.method === 'tools/fail') {
      return new Response('Upstream gateway timeout', { status: 502, headers: { 'Content-Type': 'text/plain' } });
    }
    return new Response('event: message\ndata: {"jsonrpc":"2.0","id":2,"result":{"tools":[{"name":"list_products"}]}}\n\n', {
      status: 200,
      headers: { 'Content-Type': 'text/event-stream' }
    });
  };

  const bridge = createStdioBridge({
    url: DEFAULT_AUTH_URL,
    apiKey: 'pv_live_secret',
    fetchImpl: fakeFetch,
    stdin,
    stdout
  });

  const done = bridge.start();
  stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } }) + '\n');
  stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
  stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list' }) + '\n');
  stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'tools/fail' }) + '\n');
  stdin.end();
  await done;

  const lines = chunks.join('').trim().split('\n').map(l => JSON.parse(l));
  assert.equal(lines.length, 3);
  assert.equal(lines[0].id, 1);
  assert.equal(lines[1].id, 2);
  assert.equal(lines[1].result.tools[0].name, 'list_products');
  assert.equal(lines[2].id, 3);
  assert.equal(lines[2].error.code, -32000);
  assert.equal(calls[0].headers.Authorization, 'Bearer pv_live_secret');
  assert.equal(calls[2].headers['Mcp-Session-Id'], 'sess-42');
});

test('live Zero-Key smoke test against https://proxyverge.com/api/mcp/public', async () => {
  const stdin = new PassThrough();
  const stdout = new PassThrough();
  const chunks = [];
  stdout.on('data', d => chunks.push(d.toString('utf8')));

  const bridge = createStdioBridge({ url: DEFAULT_PUBLIC_URL, stdin, stdout });
  const done = bridge.start();
  stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 10, method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'test', version: '1.0.0' } } }) + '\n');
  stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 11, method: 'tools/list', params: {} }) + '\n');
  stdin.end();
  await done;

  const responses = chunks.join('').trim().split('\n').map(l => JSON.parse(l));
  assert.equal(responses.length, 2);
  assert.equal(responses[0].id, 10);
  const names = responses[1].result.tools.map(t => t.name);
  assert.ok(names.includes('list_products'));
  assert.ok(names.includes('recommend_proxies'));
  assert.ok(names.includes('quote_order'));
});

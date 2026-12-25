// Zero-dependency stdio <-> Streamable HTTP bridge for the official ProxyVerge MCP server.
// Works out of the box in Zero-Key public discovery mode (https://proxyverge.com/api/mcp/public)
// or authenticated mode (https://proxyverge.com/api/mcp) when PROXYVERGE_API_KEY is set.

import { createInterface } from 'node:readline';

export const DEFAULT_AUTH_URL = 'https://proxyverge.com/api/mcp';
export const DEFAULT_PUBLIC_URL = 'https://proxyverge.com/api/mcp/public';
export const DEFAULT_PROTOCOL_VERSION = '2025-03-26';

export function resolveBridgeConfig({ env = process.env, argv = [] } = {}) {
  let apiKey = String(env.PROXYVERGE_API_KEY || '').trim();
  let customUrl = String(env.PROXYVERGE_MCP_URL || '').trim();
  let forcePublic = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--public') {
      forcePublic = true;
    } else if (arg === '--api-key' && i + 1 < argv.length) {
      apiKey = String(argv[++i] || '').trim();
    } else if (arg.startsWith('--api-key=')) {
      apiKey = arg.slice('--api-key='.length).trim();
    } else if (arg === '--url' && i + 1 < argv.length) {
      customUrl = String(argv[++i] || '').trim();
    } else if (arg.startsWith('--url=')) {
      customUrl = arg.slice('--url='.length).trim();
    }
  }

  if (forcePublic) apiKey = '';
  const url = customUrl || (apiKey ? DEFAULT_AUTH_URL : DEFAULT_PUBLIC_URL);
  return {
    url,
    apiKey,
    mode: apiKey ? 'authenticated' : 'public'
  };
}

export function extractSsePayloads(bodyText) {
  const payloads = [];
  const blocks = String(bodyText || '').split(/\r?\n\r?\n/);
  for (const block of blocks) {
    const dataLines = [];
    for (const line of block.split(/\r?\n/)) {
      if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).trimStart());
      }
    }
    if (!dataLines.length) continue;
    const raw = dataLines.join('\n').trim();
    if (!raw || raw === '[DONE]') continue;
    payloads.push(raw);
  }
  return payloads;
}

export function createStdioBridge({
  url,
  apiKey = '',
  fetchImpl = globalThis.fetch,
  stdin = process.stdin,
  stdout = process.stdout,
  stderr = process.stderr,
  timeoutMs = 30000
}) {
  if (typeof fetchImpl !== 'function') {
    throw new Error('Global fetch is required (Node.js >= 18)');
  }

  let sessionId = '';
  let protocolVersion = DEFAULT_PROTOCOL_VERSION;

  function emitLine(objOrString) {
    const line = typeof objOrString === 'string' ? objOrString.trim() : JSON.stringify(objOrString);
    if (line) stdout.write(line + '\n');
  }

  async function forwardMessage(rawLine) {
    const trimmed = String(rawLine || '').trim();
    if (!trimmed) return;

    let msg;
    try {
      msg = JSON.parse(trimmed);
    } catch (err) {
      emitLine({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: `Parse error: ${err.message}` }
      });
      return;
    }

    const hasId = msg && typeof msg === 'object' && !Array.isArray(msg) && Object.hasOwn(msg, 'id') && msg.id !== undefined;
    if (msg?.method === 'initialize' && msg?.params?.protocolVersion) {
      protocolVersion = String(msg.params.protocolVersion);
    }

    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'MCP-Protocol-Version': protocolVersion
    };
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
    if (sessionId) headers['Mcp-Session-Id'] = sessionId;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetchImpl(url, {
        method: 'POST',
        headers,
        body: trimmed,
        signal: controller.signal
      });

      const returnedSession = res.headers?.get?.('mcp-session-id');
      if (returnedSession) sessionId = returnedSession;

      const text = await res.text();

      if (res.status === 202 || res.status === 204 || !text.trim()) {
        if (!res.ok && hasId) {
          emitLine({
            jsonrpc: '2.0',
            id: msg.id,
            error: { code: -32000, message: `Remote MCP HTTP ${res.status}` }
          });
        }
        return;
      }

      const contentType = String(res.headers?.get?.('content-type') || '').toLowerCase();
      if (contentType.includes('text/event-stream')) {
        for (const payload of extractSsePayloads(text)) {
          emitLine(payload);
        }
        return;
      }

      try {
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === 'object' && (parsed.jsonrpc === '2.0' || Array.isArray(parsed))) {
          emitLine(parsed);
          return;
        }
        if (hasId) {
          emitLine({
            jsonrpc: '2.0',
            id: msg.id,
            error: {
              code: -32000,
              message: parsed?.error?.message || parsed?.error || `Unexpected MCP response (HTTP ${res.status})`
            }
          });
        }
      } catch {
        if (hasId) {
          emitLine({
            jsonrpc: '2.0',
            id: msg.id,
            error: {
              code: -32000,
              message: `Remote MCP HTTP ${res.status}: ${text.slice(0, 240)}`
            }
          });
        }
      }
    } catch (err) {
      const message = err?.name === 'AbortError' ? `Remote MCP request timed out after ${timeoutMs}ms` : String(err?.message || err);
      if (hasId) {
        emitLine({
          jsonrpc: '2.0',
          id: msg.id,
          error: { code: -32000, message }
        });
      } else if (stderr?.write) {
        stderr.write(`[proxyverge-mcp] ${message}\n`);
      }
    } finally {
      clearTimeout(timer);
    }
  }

  function start() {
    const rl = createInterface({ input: stdin, crlfDelay: Infinity });
    let queue = Promise.resolve();
    rl.on('line', line => {
      queue = queue.then(() => forwardMessage(line));
    });
    return new Promise(resolve => {
      rl.on('close', () => {
        queue.finally(resolve);
      });
    });
  }

  return { forwardMessage, start };
}

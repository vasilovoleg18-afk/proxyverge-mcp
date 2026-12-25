#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { createStdioBridge, DEFAULT_AUTH_URL, DEFAULT_PUBLIC_URL, resolveBridgeConfig } from '../src/bridge.mjs';

const args = process.argv.slice(2);

if (args.includes('-h') || args.includes('--help')) {
  console.log(`proxyverge-mcp — Official ProxyVerge MCP stdio bridge

Usage:
  npx -y proxyverge-mcp                         Zero-Key public discovery mode (${DEFAULT_PUBLIC_URL})
  PROXYVERGE_API_KEY=pv_live_... npx -y proxyverge-mcp   Authenticated mode (${DEFAULT_AUTH_URL})

Options:
  --public           Force Zero-Key public discovery mode even if PROXYVERGE_API_KEY is set
  --api-key <key>    Pass ProxyVerge retail API key (prefer PROXYVERGE_API_KEY env var)
  --url <endpoint>   Override remote Streamable HTTP MCP endpoint
  -v, --version      Print package version
  -h, --help         Show this help

Docs & Live Specs:
  https://proxyverge.com/mcp
  https://proxyverge.com/.well-known/mcp.json
  https://proxyverge.com/llms-full.txt`);
  process.exit(0);
}

if (args.includes('-v') || args.includes('--version')) {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  console.log(pkg.version);
  process.exit(0);
}

const config = resolveBridgeConfig({ env: process.env, argv: args });
const bridge = createStdioBridge({
  url: config.url,
  apiKey: config.apiKey
});

await bridge.start();

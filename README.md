# proxyverge-mcp

[![CI](https://github.com/vasilovoleg18-afk/proxyverge-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/vasilovoleg18-afk/proxyverge-mcp/actions/workflows/ci.yml)
[![Glama Score](https://glama.ai/mcp/servers/vasilovoleg18-afk/proxyverge-mcp/badges/score.svg)](https://glama.ai/mcp/servers/vasilovoleg18-afk/proxyverge-mcp)

**English** | [简体中文](./README.zh-CN.md) | [Русский](./README.ru.md)

Official zero-dependency **Model Context Protocol (MCP)** stdio bridge for **[ProxyVerge](https://proxyverge.com/mcp?utm_source=github&utm_medium=repo&utm_campaign=mcp)** — connect Claude Desktop, Claude Code, Cursor, Windsurf, VS Code, or any MCP client to live proxy carrier stock, instant pricing quotes, code generation, and spend-capped infrastructure ordering.

- **Official MCP Registry:** [`com.proxyverge/mcp`](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.proxyverge/mcp)
- **Glama MCP Directory (Grade A · Maintenance B):** [`vasilovoleg18-afk/proxyverge-mcp`](https://glama.ai/mcp/servers/vasilovoleg18-afk/proxyverge-mcp)
- **mcpservers.org:** [`proxyverge-com-mcp`](https://mcpservers.org/servers/proxyverge-com-mcp)
- **LobeHub MCP Marketplace (EN/ZH/RU/JA):** [`vasilovoleg18-afk-proxyverge-mcp`](https://lobehub.com/mcp/vasilovoleg18-afk-proxyverge-mcp)
- **Grok Build Directory:** [`proxyverge-mcp`](https://grok-build.directory/plugins/proxyverge-mcp)
- **mcprush.com (Grade A · 99/100 Trust Score):** [`proxyverge/proxyverge-mcp`](https://mcprush.com/proxyverge/proxyverge-mcp)
- **SealKeeper (Owner verified · 6 tools):** [`proxyverge-com`](https://sealkeeper.run/services/proxyverge.com/proxyverge-com)
- **npm Package:** [`proxyverge-mcp`](https://www.npmjs.com/package/proxyverge-mcp)
- **AI Agent Skill (`SKILL.md`):** [`https://proxyverge.com/skill.md`](https://proxyverge.com/skill.md) ([`skills/proxyverge/SKILL.md`](./skills/proxyverge/SKILL.md))
- **Remote Streamable HTTP MCP (Zero-Key Public Discovery):** `https://proxyverge.com/api/mcp/public`
- **Remote Streamable HTTP MCP (Authenticated):** `https://proxyverge.com/api/mcp`
- **MCP Manifest:** `https://proxyverge.com/.well-known/mcp.json`
- **OpenAPI 3.1 Spec:** `https://proxyverge.com/openapi.json`
- **Full LLM Reference:** `https://proxyverge.com/llms-full.txt`

## Inspect & Try Online on Glama

[![ProxyVerge MCP server](https://glama.ai/mcp/servers/vasilovoleg18-afk/proxyverge-mcp/badges/card.svg)](https://glama.ai/mcp/servers/vasilovoleg18-afk/proxyverge-mcp)

Visit the **[ProxyVerge MCP Server listing on Glama](https://glama.ai/mcp/servers/vasilovoleg18-afk/proxyverge-mcp)** before installing locally to:
- browse all 18 exposed MCP tools, schemas, and quality score;
- test the Zero-Key endpoint interactively using [MCP Inspector](https://glama.ai/mcp/inspector).

## AI Agent Skill (`SKILL.md`)

Give coding and autonomous agents standardized instructions for live ProxyVerge pricing, Zero-Key MCP discovery, `socks5h://` snippets, and spend-capped ordering:

```bash
npx skills add vasilovoleg18-afk/proxyverge-mcp
```

- Live dynamic mirror (always synced with catalog prices): [`https://proxyverge.com/skill.md`](https://proxyverge.com/skill.md)
- Repository source: [`skills/proxyverge/SKILL.md`](./skills/proxyverge/SKILL.md)

## Supported Infrastructure (Live Catalog)

- **Proxy Trio** — `$1.95/GB` (from 1 GB), single non-expiring balance shared across Residential (148), Mobile (150), and Datacenter (71) countries.
- **Residential Pro** — `$1.40/GB` (from 5 GB / `$7.00`), 190+ countries, non-expiring rollover traffic, country + city/region or ASN targeting, HTTP & SOCKS5 (`socks5h`).
- **Mobile 4G/5G Pro** — `$2.35/GB` (from 5 GB / `$11.75`), 155 countries, non-expiring rollover traffic, real mobile carrier CGNAT pools + ASN targeting.
- **Static ISP Proxies** — `$1.79/IP` (from 5 IPs / `$8.95` per 30 days), unlimited bandwidth, US (Comcast, Verizon, Spectrum, Cox, Frontier, Windstream, RCN), Canada (Telus), UK (Deutsche Telekom), France (Orange), plus dedicated **US AT&T Static ISP (`AS7018`)** at `$2.75/IP` (`$13.75` / 5 IPs). Switch between HTTP, SOCKS5, and IP Whitelist (up to 20 IPv4) anytime without replacing IPs.
- **Dedicated ISP Subnets `/24`** — `$475.00` / 30 days (255, 510, or 1,020 dedicated static IPv4), unlimited bandwidth.
- **Virginia AMD EPYC VPS & 100 Gbps VDS** — AMD EPYC NVMe VPS (`$32.90–$192.00/mo`) and Dual Intel Xeon E5 100 Gbps VDS (`$169.00–$215.00/mo`) in Virginia, USA.
- **Billing:** Unified USD account balance topped up via cryptocurrency (USDT, USDC, BTC, ETH, LTC, and more) from `$1`.

---

## Quick Start (Zero-Key Mode — No Account Required)

Run immediately without an API key to inspect live pricing, carrier stock, recommendations, quotes, and code snippets:

### Claude Desktop / Cursor / Windsurf (`mcpServers`)

```json
{
  "mcpServers": {
    "proxyverge": {
      "command": "npx",
      "args": ["-y", "proxyverge-mcp"]
    }
  }
}
```

### Direct Streamable HTTP (Claude Code / Native HTTP Clients)

```bash
claude mcp add --transport http proxyverge https://proxyverge.com/api/mcp/public
```

---

## Authenticated Mode (Order, Renew, Top-Up, Manage Servers)

Create a free retail API key (`$0` minimum deposit) with server-side per-order (`maxOrderCents`), 24-hour (`dailyCapCents`), and `readOnly` guardrails in **[ProxyVerge Dashboard → API & MCP](https://proxyverge.com/account?tab=developers)**.

```json
{
  "mcpServers": {
    "proxyverge": {
      "command": "npx",
      "args": ["-y", "proxyverge-mcp"],
      "env": {
        "PROXYVERGE_API_KEY": "pv_live_your_api_key"
      }
    }
  }
}
```

---

## Available MCP Tools

### Zero-Key Discovery Tools (6)
- `list_products` — Live active plans, prices, minimums, Static ISP carrier stock, and server OS options
- `list_locations` — Countries, regions, cities, and carrier ASNs for Proxy Trio, Residential Pro, and Mobile Pro
- `recommend_proxies` — Workload-based plan recommendations using live pricing
- `quote_order` — Exact USD order quotes before purchasing
- `get_checkout_link` — Direct pre-filled checkout URLs
- `generate_code_snippet` — Ready-to-run `cURL`, Python `requests`/`httpx`, Node.js, and Playwright snippets

### Authenticated Management Tools (12)
- `get_account`, `list_orders`, `get_order`, `buy_order` (two-step confirmation + `max_total_usd` + 24h `idempotency_key`), `get_proxies`, `set_isp_auth` (HTTP / SOCKS5 / IP Whitelist), `renew_order`, `topup_order`, `get_usage`, `get_server_status`, `server_power`, `check_proxy`

## License

MIT

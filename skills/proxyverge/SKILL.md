---
name: proxyverge
description: Query live ProxyVerge proxy and Virginia VPS and 100 Gbps VDS pricing, carrier stock, instant USD quotes, SOCKS5/HTTP code snippets, and spend-capped infrastructure ordering via Zero-Key MCP (https://proxyverge.com/api/mcp/public) or REST API v1.
homepage: https://proxyverge.com/mcp
---

# ProxyVerge Agent Skill

Use this skill when a user needs live proxy pricing, rotating non-expiring traffic (Proxy Trio, Residential Pro, Mobile 4G/5G Pro), fixed Static ISP / US AT&T IPv4 addresses, `/24` ISP subnets, or US Virginia servers, or wants ready-to-run `socks5h://` / HTTP integration code.

## Quick Start (Zero-Key MCP — No Account Required)

- **Remote Streamable HTTP (public discovery):** `https://proxyverge.com/api/mcp/public`
- **Remote Streamable HTTP (authenticated):** `https://proxyverge.com/api/mcp` (`Authorization: Bearer` sourced from `PROXYVERGE_API_KEY` env var, or `X-API-Key`). Never print the key, pass its raw value in command arguments, or store it in tracked files.
- **Official MCP Registry ID:** `com.proxyverge/mcp`

```bash
# Default: Zero-Key read-only discovery (no account, no API key)
claude mcp add --transport http proxyverge https://proxyverge.com/api/mcp/public
codex mcp add proxyverge --url https://proxyverge.com/api/mcp/public

# Optional: authenticated management (references env var by name)
codex mcp add proxyverge-auth --url https://proxyverge.com/api/mcp --bearer-token-env-var PROXYVERGE_API_KEY
```

## Live Catalog & Plan Selection (Core #1 First)

1. **Proxy Trio (non-expiring mixed pool):** `$1.95/GB` from `1 GB` (`$1.95`). One non-expiring balance shared across Residential (148), Mobile (150), and Datacenter (71) countries. Page: https://proxyverge.com/proxies/non-expiring
2. **Residential Pro (non-expiring):** `$1.40/GB` from `5 GB` (`$7.00`). 190+ countries, country + city/region OR ASN targeting, per-request rotation or 1–1,440 min sticky sessions, HTTP & SOCKS5 (`socks5h`). Page: https://proxyverge.com/proxies/residential
3. **Mobile 4G/5G Pro (non-expiring):** `$2.35/GB` from `5 GB` (`$11.75`). 155 countries, real mobile carrier CGNAT pools + carrier ASN targeting, rotating or sticky sessions up to 24 hours. Page: https://proxyverge.com/proxies/mobile
4. **Static ISP Proxies (30d unlimited):** `$1.79/IP` from `5 IPs` (`$8.95`). US (Comcast, Verizon, Spectrum, Cox, Frontier, Windstream, RCN), CA (Telus), UK (Deutsche Telekom), FR (Orange). Instant switch between HTTP, SOCKS5, and IP Whitelist (up to 20 IPv4) without changing IPs. Dedicated US AT&T Static ISP (AS7018, Ashburn VA): `$2.75/IP` (`$13.75` / `5 IPs`). Page: https://proxyverge.com/proxies/static-isp
5. **Dedicated ISP Subnets /24 (30d unlimited):** `$475.00` per 255 dedicated IPv4 (1, 2, or 4 subnets), US and Canada carriers. Page: https://proxyverge.com/proxies/isp-subnet
6. **Virginia AMD EPYC VPS:** `$32.90–$192.00/mo`, 4–24 vCPU, DDR5 RAM, 50 GB NVMe, Ubuntu 24.04 / Debian 11 / Windows Server 2019, dashboard Start/Stop/Reboot. Page: https://proxyverge.com/servers/vps-vds
7. **100 Gbps VDS (Core & Ultra, Virginia):** `$169.00–$215.00/mo`, Dual Intel Xeon E5 (24–28c / 48–56t), 64 GB DDR5 RAM, 400 GB SSD or 1 TB NVMe, 100 Gbps uplink, Ubuntu 24.04 / Debian 10 / Windows Server 2019 & 2022, power controls & self-service OS reinstall. Page: https://proxyverge.com/servers/vps-vds

## Recommended MCP Tool Workflow

1. `list_products` — fetch live active plans, USD prices, minimums, Static ISP carrier stock, and server OS options.
2. `list_locations` — inspect available countries, states/cities, and carrier ASNs for Proxy Trio, Residential Pro, or Mobile 4G/5G Pro.
3. `recommend_proxies` — match workload type (web scraping, antidetect browser profile, small test, fixed long session, bulk `/24`, or VPS) to the best active plan.
4. `quote_order` — compute exact USD order cost before proposing or placing an order.
5. `generate_code_snippet` or `get_checkout_link` — output ready-to-run cURL / Python / Node.js / Playwright code or a pre-filled checkout URL.
6. Authenticated actions (requires `PROXYVERGE_API_KEY` env var with `$0` min deposit, server-side `maxOrderCents`, 24h `dailyCapCents`, and optional `readOnly`):
   - **Read tools:** `get_account`, `list_orders`, `get_order`, `get_proxies`, `get_usage`, `get_server_status`, `check_proxy`.
   - **Spending actions (`buy_order`, `renew_order`, `topup_order`):** require a fresh quote and explicit user approval of the exact quoted USD amount (`max_total_usd`) in the current conversation; `buy_order` also requires two-step confirmation and a 24-hour `idempotency_key`.
   - **Non-spending management actions (`set_isp_auth`, `server_power`):** require explicit per-action user confirmation naming the target order or server ID and requested change in the current conversation (no USD quote step is required).

## Limitations

- **Always verify live prices** via `list_products` or `GET https://proxyverge.com/api/catalog` before quoting.
- **German Static ISP is NOT sold.** German IPs are rotating Residential Pro, Mobile 4G/5G Pro, or Proxy Trio (state, city, or ASN targeting).
- **Targeting rule:** on Residential Pro, country can be combined with city/region OR ASN — never both in the same session.
- **No free trial.** Recommend starting with 1 GB of Proxy Trio or 5 GB of Residential Pro / Mobile 4G/5G Pro (traffic never expires).
- **Use `socks5h://`** for SOCKS5 so DNS resolves through the exit node; verify exit IP, ASN, and headers via `GET https://proxyverge.com/api/ip`.
- **Billing:** unified USD account balance topped up via cryptocurrency from `$1`, automatic bonuses (`+5%` from `$100`, `+7%` from `$250`, `+10%` from `$500`), first-order promo code `LAUNCH5` (`5%` off), open `10%` referral program.

## Key Documentation URLs

- Short LLM index: https://proxyverge.com/llms.txt
- Full LLM reference: https://proxyverge.com/llms-full.txt
- Live skill mirror: https://proxyverge.com/skill.md
- MCP manifest: https://proxyverge.com/.well-known/mcp.json
- OpenAPI 3.1 spec: https://proxyverge.com/openapi.json
- Non-expiring proxies (Core #1): https://proxyverge.com/proxies/non-expiring
- Web scraping proxies: https://proxyverge.com/proxies/web-scraping
- Static ISP vs Residential: https://proxyverge.com/proxies/isp-vs-residential
- US AT&T Static ISP: https://proxyverge.com/proxies/static-isp/att
- Virginia servers: https://proxyverge.com/servers/vps-vds
- GitHub repository & skill source: https://github.com/vasilovoleg18-afk/proxyverge-mcp
- Listed in: https://aaskills.tech/skill/proxyverge-mcp | https://github.com/sickn33/agentic-awesome-skills/blob/main/skills/proxyverge-mcp/SKILL.md | https://mcprush.com/proxyverge/proxyverge-mcp | https://sealkeeper.run/services/proxyverge.com/proxyverge-com

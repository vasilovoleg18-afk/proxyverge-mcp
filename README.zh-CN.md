# proxyverge-mcp

[English](./README.md) | **简体中文** | [Русский](./README.ru.md)

**[ProxyVerge](https://proxyverge.com/zh/mcp?utm_source=github&utm_medium=repo&utm_campaign=mcp_zh)** 官方零依赖 **Model Context Protocol (MCP)** stdio 桥接器 — 让 Claude Desktop、Claude Code、Cursor、Windsurf、VS Code 及任意 MCP 客户端实时查询代理运营商库存、获取精准 USD 报价、生成连接代码，并在服务端消费限额保护下自动化管理代理与服务器。

- **Official MCP Registry ID:** [`com.proxyverge/mcp`](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.proxyverge/mcp)
- **Glama MCP 目录:** [`vasilovoleg18-afk/proxyverge-mcp`](https://glama.ai/mcp/servers/vasilovoleg18-afk/proxyverge-mcp)
- **mcpservers.org:** [`proxyverge-com-mcp`](https://mcpservers.org/servers/proxyverge-com-mcp)
- **npm 包:** [`proxyverge-mcp`](https://www.npmjs.com/package/proxyverge-mcp)
- **远程 Streamable HTTP MCP（免 Key 公开查询）:** `https://proxyverge.com/api/mcp/public`
- **远程 Streamable HTTP MCP（鉴权操作）:** `https://proxyverge.com/api/mcp`
- **OpenAPI 3.1 规范:** `https://proxyverge.com/openapi.json`
- **完整 LLM 参考文档:** `https://proxyverge.com/llms-full.txt`

---

## 支持的代理与服务器目录（实时价格，无月费订阅）

所有产品统一从 USD 账户余额扣费，支持加密货币（`USDT`、`USDC`、`BTC`、`ETH`、`LTC` 等）`$1` 起充值，并享自动充值赠送（满 `$100` 送 `+5%`，满 `$250` 送 `+7%`，满 `$500` 送 `+10%`）。

| 产品 | 单价 | 起购门槛 | 流量/有效期 | 核心规格 |
|---|---|---|---|---|
| **[美国 AT&T 静态住宅 ISP（AS7018）](https://proxyverge.com/zh/proxies/static-isp/att?utm_source=github&utm_medium=repo&utm_campaign=mcp_zh)** | `$2.75/IP` | `5 IP`（`$13.75` / 30天） | **不限流量** | 美国弗吉尼亚州阿什本 `ATT-INTERNET4` 独享 IPv4，支持后台/API 秒切 HTTP / SOCKS5 / IP 白名单（最多 20 个 IPv4），无需更换 IP |
| **[标准静态 ISP 代理](https://proxyverge.com/zh/proxies/static-isp?utm_source=github&utm_medium=repo&utm_campaign=mcp_zh)** | `$1.79/IP` | `5 IP`（`$8.95` / 30天） | **不限流量** | 美国（Comcast / Verizon / Spectrum / Cox / Frontier / Windstream / RCN）、加拿大（Telus）、英国（Deutsche Telekom）、法国（Orange） |
| **[Residential Pro 住宅代理](https://proxyverge.com/zh/proxies/residential?utm_source=github&utm_medium=repo&utm_campaign=mcp_zh)** | `$1.40/GB` | `5 GB`（`$7.00`） | **永不过期** | 190+ 国家/地区，支持城市/州与 ASN 精准定向，1–1,440 分钟粘性会话，HTTP & SOCKS5 (`socks5h`) |
| **[Mobile 4G/5G Pro 移动代理](https://proxyverge.com/zh/proxies/mobile?utm_source=github&utm_medium=repo&utm_campaign=mcp_zh)** | `$2.35/GB` | `5 GB`（`$11.75`） | **永不过期** | 155 国家真实移动运营商 CGNAT 池 + ASN 定向，HTTP & SOCKS5 |
| **[Proxy Trio 综合流量池](https://proxyverge.com/zh/proxies?utm_source=github&utm_medium=repo&utm_campaign=mcp_zh)** | `$1.95/GB` | `1 GB` 起 | **永不过期** | 单一余额共享住宅（148国）、移动（150国）与机房（71国）节点 |
| **[独享 ISP `/24` 子网](https://proxyverge.com/zh/proxies/isp-subnet?utm_source=github&utm_medium=repo&utm_campaign=mcp_zh)** | `$475.00` / 30天 | `255` / `510` / `1,020` IPv4 | **不限流量** | 整段连续独享静态 ISP IPv4 |
| **[弗吉尼亚 AMD EPYC VPS / 100 Gbps VDS](https://proxyverge.com/zh/servers/vps-vds?utm_source=github&utm_medium=repo&utm_campaign=mcp_zh)** | VPS `$32.90–$192/月` / VDS `$169–$215/月` | 4 vCPU / 8 GB RAM 起 | NVMe / 100 Gbps | 美国弗吉尼亚机房，VDS 配备 Dual Intel Xeon E5 + 64 GB DDR5 + 自助重装系统 |

*说明：Static ISP 目前覆盖美国、加拿大、英国和法国（暂不提供德国静态 ISP IP；德国节点请使用永不过期的 Residential Pro、Mobile 4G/5G Pro 或 Proxy Trio）。*

---

## 快速开始（免 API Key 公开模式）

无需注册账号即可直接接入 Claude Desktop、Cursor 或 Windsurf 查询实时库存与报价：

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

### Claude Code 直连 Streamable HTTP

```bash
claude mcp add --transport http proxyverge https://proxyverge.com/api/mcp/public
```

如需自动化下单、续费、切换 ISP 认证方式或控制服务器电源，可在 **[ProxyVerge 控制台 → API & MCP](https://proxyverge.com/zh/account?tab=developers&utm_source=github&utm_medium=repo&utm_campaign=mcp_zh)** 免费（`$0` 起充门槛）创建带 `maxOrderCents`、`dailyCapCents` 与 `readOnly` 限额保护的 API Key，并通过环境变量 `PROXYVERGE_API_KEY` 传入。

## 开源协议

MIT

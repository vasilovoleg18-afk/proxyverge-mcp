# proxyverge-mcp

[English](./README.md) | [简体中文](./README.zh-CN.md) | **Русский**

Официальный zero-dependency **Model Context Protocol (MCP)** stdio-мост для **[ProxyVerge](https://proxyverge.com/ru/mcp?utm_source=github&utm_medium=repo&utm_campaign=mcp_ru)** — подключайте Claude Desktop, Claude Code, Cursor, Windsurf, VS Code и любые MCP-клиенты к живому наличию операторов, мгновенному расчёту заказов, генерации кода (`cURL`, Python `httpx`, Playwright) и автоматическому управлению прокси и серверами с серверными лимитами расходов.

- **Official MCP Registry:** [`com.proxyverge/mcp`](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.proxyverge/mcp)
- **Каталог Glama:** [`vasilovoleg18-afk/proxyverge-mcp`](https://glama.ai/mcp/servers/vasilovoleg18-afk/proxyverge-mcp)
- **Каталог mcpservers.org:** [`proxyverge-com-mcp`](https://mcpservers.org/servers/proxyverge-com-mcp)
- **Пакет npm:** [`proxyverge-mcp`](https://www.npmjs.com/package/proxyverge-mcp)
- **Remote Streamable HTTP MCP (Zero-Key без ключа):** `https://proxyverge.com/api/mcp/public`
- **Remote Streamable HTTP MCP (с API-ключом):** `https://proxyverge.com/api/mcp`
- **Спецификация OpenAPI 3.1:** `https://proxyverge.com/openapi.json`
- **Полная справка для LLM:** `https://proxyverge.com/llms-full.txt`

---

## Актуальные тарифы и инфраструктура (единый баланс аккаунта в USD)

Оплата с единого USD-баланса аккаунта без обязательных подписок; пополнение криптовалютой (`USDT`, `USDC`, `BTC`, `ETH`, `LTC` и др.) от `$1` с автобонусами (`+5%` от `$100`, `+7%` от `$250`, `+10%` от `$500`).

| Продукт | Цена | Минимум | Срок трафика / лимит | Основные параметры |
|---|---|---|---|---|
| **[Residential Pro](https://proxyverge.com/ru/proxies/residential?utm_source=github&utm_medium=repo&utm_campaign=mcp_ru)** | `$1.40/ГБ` | `5 ГБ` (`$7.00`) | **Не сгорает** | 190+ стран, таргетинг по городу/региону и ASN, sticky-сессии 1–1 440 мин, HTTP и SOCKS5 (`socks5h`) |
| **[Mobile 4G/5G Pro](https://proxyverge.com/ru/proxies/mobile?utm_source=github&utm_medium=repo&utm_campaign=mcp_ru)** | `$2.35/ГБ` | `5 ГБ` (`$11.75`) | **Не сгорает** | 155 стран, реальные мобильные пулы CGNAT + таргетинг по ASN, HTTP и SOCKS5 |
| **[Proxy Trio](https://proxyverge.com/ru/proxies?utm_source=github&utm_medium=repo&utm_campaign=mcp_ru)** | `$1.95/ГБ` | от `1 ГБ` | **Не сгорает** | Один баланс на резидентные (148), мобильные (150) и серверные (71) страны |
| **[Static ISP прокси](https://proxyverge.com/ru/proxies/static-isp?utm_source=github&utm_medium=repo&utm_campaign=mcp_ru)** | `$1.79/IP` | `5 IP` (`$8.95` / 30 дн.) | **Безлимит** | США (Comcast, Verizon, Spectrum, Cox, Frontier, Windstream, RCN), Канада (Telus), Великобритания (Deutsche Telekom), Франция (Orange) |
| **[US AT&T Static ISP (`AS7018`)](https://proxyverge.com/ru/proxies/static-isp/att?utm_source=github&utm_medium=repo&utm_campaign=mcp_ru)** | `$2.75/IP` | `5 IP` (`$13.75` / 30 дн.) | **Безлимит** | Выделенные IPv4 `ATT-INTERNET4` (Ashburn, VA), мгновенная смена HTTP / SOCKS5 / IP Whitelist (до 20 IPv4) без замены IP |
| **[Подсети Static ISP `/24`](https://proxyverge.com/ru/proxies/isp-subnet?utm_source=github&utm_medium=repo&utm_campaign=mcp_ru)** | `$475.00` / 30 дн. | `255` / `510` / `1 020` IPv4 | **Безлимит** | Выделенные смежные подсети IPv4 |
| **[VPS AMD EPYC и VDS 100 Гбит/с (Вирджиния)](https://proxyverge.com/ru/servers/vps-vds?utm_source=github&utm_medium=repo&utm_campaign=mcp_ru)** | VPS `$32.90–$192/мес` / VDS `$169–$215/мес` | от 4 vCPU / 8 ГБ RAM | NVMe / 100 Гбит/с | Вирджиния (США), VDS на Dual Intel Xeon E5 + 64 ГБ DDR5 + самостоятельная переустановка ОС |

*Примечание: статических немецких IP в линейке Static ISP нет — для Германии доступны ротационные Residential Pro, Mobile 4G/5G Pro и Proxy Trio.*

---

## Быстрый старт (Zero-Key без API-ключа)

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

### Прямое подключение в Claude Code (Streamable HTTP)

```bash
claude mcp add --transport http proxyverge https://proxyverge.com/api/mcp/public
```

Для автоматических покупок, продлений, переключения HTTP/SOCKS5/IP Whitelist и управления серверами создайте бесплатный API-ключ (`$0` минимальный депозит) с серверными лимитами (`maxOrderCents`, `dailyCapCents`, `readOnly`) в **[Личном кабинете ProxyVerge → API и MCP](https://proxyverge.com/ru/account?tab=developers&utm_source=github&utm_medium=repo&utm_campaign=mcp_ru)** и передайте его через переменную `PROXYVERGE_API_KEY`.

## Лицензия

MIT

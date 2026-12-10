# Hyperliquid MCP Server: Perp Metadata, Candles & Funding History

**Hyperliquid MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: read Hyperliquid perpetual-market metadata, candles and historical funding rates. Install with `npx -y @openanysi/hyperliquid-perps-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/hyperliquid-perps-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/hyperliquid-perps-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research Hyperliquid perpetual-market metadata, candles and historical funding rates.

Designed for perpetual-market data researchers, it supplies evidence your agent can turn into a symbol-aligned market table with interval and time-unit context.

**Best For / Not For**

- **Best For:** Get perpetual metadata to confirm available perpetual-market identity.
- **Best For:** Get candles to read candles with explicit nesting and interval.
- **Best For:** Get funding history to compare funding in its own time range.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why hyperliquid-perps-research-mcp?](#why-hyperliquid-perps-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example](#end-to-end-example)
- [FAQ](#faq)
- [Error Handling & Retries](#error-handling--retries)
- [Scope, Data & Billing Notes](#scope-data--billing-notes)
- [Related MCP Servers](#related-mcp-servers)
- [Development](#development)
- [About OpenAny](#about-openany)
- [Contact Us](#contact-us)
- [License](#license)

## Quick Start

### Prerequisites

- Node.js 22+ and a client supporting local `stdio` MCP servers.
- An OpenAny API key for data tools: [API Keys](https://openany.si/dashboard/?page=api-keys), [setup guide](https://openany.si/setup.md), [usage and costs](https://openany.si/dashboard/?page=usage).
- Utility tools work without a key.

### Configure Your Client

[<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Desktop](https://modelcontextprotocol.io/docs/develop/connect-local-servers) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cursor.svg" width="20" height="20" alt=""> Cursor](https://cursor.com/docs/context/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/windsurf.svg" width="20" height="20" alt=""> Windsurf](https://docs.windsurf.com/windsurf/cascade/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cline.svg" width="20" height="20" alt=""> Cline](https://docs.cline.bot/mcp/mcp-overview) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Code](https://code.claude.com/docs/en/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openai.svg" width="20" height="20" alt=""> Codex](https://developers.openai.com/codex/mcp/)

**Run with npx (no global installation required):**

```bash
npx -y @openanysi/hyperliquid-perps-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "hyperliquid-perps-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/hyperliquid-perps-research-mcp"],
      "env": {"OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"}
    }
  }
}
```

**API key:** Data tools require `OPENANY_API_KEY`; omit `env` for keyless utilities. Keep real keys in private client settings or environment variables, never in chat or public repositories.

**Client-specific setup**

- **Claude Desktop:** Open **Settings → Developer → Edit Config**, merge the JSON above, then restart Claude Desktop.
- **Cursor:** Merge the JSON into your private `~/.cursor/mcp.json`, then refresh the MCP server list.
- **Windsurf:** Open MCP settings and add a local `stdio` server using the `command`, `args` and private `env` above.
- **Cline:** Open **MCP Servers → Configure → Configure MCP Servers** and merge the JSON above.

**Claude Code**

```bash
claude mcp add --transport stdio hyperliquid-perps-research-mcp -- npx -y @openanysi/hyperliquid-perps-research-mcp
```

**Codex**

```bash
codex mcp add hyperliquid-perps-research-mcp -- npx -y @openanysi/hyperliquid-perps-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `get_perpetual_metadata` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Get perpetual metadata:** use `get_perpetual_metadata` as an independent operation; inspect its inputs and available fields below.
- **Get candles:** use `get_candles` as an independent operation; inspect its inputs and available fields below.
- **Get funding history:** use `get_funding_history` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Coin / dex; Request type; Interval; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Compare Hyperliquid perpetual metadata, candles and funding observations."
- "Use the symbol and time range I supply to compare candles with funding history, preserving epoch-millisecond units."
- "Keep metadata, OHLCV and funding distinct from positions, orders or forecasts."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why hyperliquid-perps-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Get perpetual metadata | Use `get_perpetual_metadata` with `request` | Confirm available perpetual-market identity |
| Get candles | Use `get_candles` with `request` | Read candles with explicit nesting and interval |
| Get funding history | Use `get_funding_history` with `request` | Compare funding in its own time range |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Get perpetual metadata | Choose `get_perpetual_metadata` with the identifiers and inputs required by its current contract. | Sourced evidence to help confirm available perpetual-market identity. |
| Get candles | Choose `get_candles` with the identifiers and inputs required by its current contract. | Sourced evidence to help read candles with explicit nesting and interval. |
| Hyperliquid Perps brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_perpetual_metadata` | `request` (object, required) | Get perpetual metadata | `name`, `maxLeverage`, `szDecimals`; fields and completeness are provider-dependent. |
| `get_candles` | `request` (object, required) | Get candles | `s`, `t`, `T`, `o`, `h`, `l`, `c`, `v`; fields and completeness are provider-dependent. |
| `get_funding_history` | `request` (object, required) | Get funding history | `coin`, `fundingRate`, `time`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Read perpetual-market metadata, candle snapshots and historical funding through their distinct read-only request types. Use epoch milliseconds and verified asset symbols; OHLCV and funding observations are not positions, orders or forecasts.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**`get_perpetual_metadata`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.dex` | Optional | string |
| `request.type` | Required within parent | "meta" |

**`get_candles`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.req` | Required within parent | object |
| `request.req.coin` | Required within parent | string |
| `request.req.endTime` | Required within parent | integer |
| `request.req.interval` | Required within parent | "1m", "3m", "5m", "15m", "30m", "1h", "2h", "4h", "8h", "12h", "1d", "3d", "1w", "1M" |
| `request.req.startTime` | Required within parent | integer |
| `request.type` | Required within parent | "candleSnapshot" |

**`get_funding_history`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.coin` | Required within parent | string |
| `request.endTime` | Optional | integer |
| `request.startTime` | Required within parent | integer |
| `request.type` | Required within parent | "fundingHistory" |

#### Minimal Tool Arguments

These are example arguments for `get_candles`; they were not sent as business requests. Times illustrate epoch milliseconds only.

```json
{
  "request": {
    "type": "candleSnapshot",
    "req": {
      "coin": "ETH",
      "interval": "1h",
      "startTime": 1700000000000,
      "endTime": 1700003600000
    }
  }
}
```

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Built-in Workflow Guides

`get_workflow` returns instructions for your client without calling data tools or a model. Select `language: "en"` for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `research` | Planning hyperliquid perps research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected hyperliquid perps research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/hyperliquid-perps-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Use the symbol and time range I supply to compare candles with funding history, preserving epoch-millisecond units."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `get_perpetual_metadata`, `get_candles`, `get_funding_history`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Choose the exact `request.type` for each tool. Candles use nested req with coin, interval and epoch-millisecond start/end times; funding history uses its own coin and startTime fields.
4. Retain evidence using these columns: Coin / dex | Request type | Interval | Epoch-ms range | Observation | Source context. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`get_perpetual_metadata` requires `request`; `get_candles` requires `request`; `get_funding_history` requires `request`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Coin / dex; Request type; Interval before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Read perpetual-market metadata, candle snapshots and historical funding through their distinct read-only request types. Use epoch milliseconds and verified asset symbols; OHLCV and funding observations are not positions, orders or forecasts.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 3 data tools follow current OpenAny pricing. Inspect `get_tool_info` before calling. Client model costs are separate.

### Do I need a platform account or browser cookies?

Data calls use `OPENANY_API_KEY`. The MCP configuration does not require a personal platform account or browser cookies, and does not grant access to unprovided private account data.

### Which clients work, and what can I try without a key?

Use a standard local `stdio` MCP client. The configuration JSON applies to hosts using `mcpServers`; other clients register the same command. Without a key, inspect tools, read guides and discover related capabilities.

### Can I treat missing fields as zero or infer complete coverage?

No. Preserve object identity, source, filters and sample scope. Mark missing values unknown; the returned sample does not represent uncollected records.

### Who writes the report and exports files?

Your client agent analyzes and writes; Markdown/CSV export requires its file tools. The MCP returns data and guides rather than generating a report. Discover missing capabilities with `search_openany_capabilities` or the general OpenAny MCP.

### What should I do after a timeout or uncertain result?

Preserve the original request ID and inspect its outcome before another call. A missing final response does not prove that it was uncharged; do not automatically replay an uncertain request.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Input or credential rejection before dispatch | No | After correcting the input |
| **Succeeded** | Returned business data | According to the selected API's billing rule | Do not resubmit the same request |
| **Uncertain / Timeout** | Final result was not received | Unknown | Check the original request first |

## Scope, Data & Billing Notes

- **Execution & Billing:** Each call is inspected and executed separately. Empty results may incur a charge when the selected rule applies.
- **Sampling & Data Boundaries:** Read perpetual-market metadata, candle snapshots and historical funding through their distinct read-only request types. Use epoch milliseconds and verified asset symbols; OHLCV and funding observations are not positions, orders or forecasts.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [crypto-market-research-mcp](https://www.npmjs.com/package/@openanysi/crypto-market-research-mcp): Research cryptocurrency market metadata and available historical observations.
- [dex-liquidity-research-mcp](https://www.npmjs.com/package/@openanysi/dex-liquidity-research-mcp): Research DEX pairs, pools and available liquidity or volume data.
- [solana-token-risk-research-mcp](https://www.npmjs.com/package/@openanysi/solana-token-risk-research-mcp): Research Solana token-security flags and available token risk reports.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is the B2A (Business-to-Agent) Gateway that connects AI agents to models, data APIs, and tools—with one key and one shared balance. Connect via MCP or REST. Pay per use, no subscriptions.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

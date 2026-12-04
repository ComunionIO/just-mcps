# crypto-market-research-mcp: Crypto Market Research MCP

MCP server to research cryptocurrency market metadata and available historical observations. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/crypto-market-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/crypto-market-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research cryptocurrency market metadata and available historical observations. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Confirm coin IDs, select vs_currency and the requested chart period, then keep market lists, asset metadata and chart observations separate. Retain collection time and quote-currency units.

An asset comparison with identifiers, quote currency, historical scope and missing values.

**Best For / Not For**
- **Best For:** digital-asset data researchers.
- **Best For:** Compare market observations for identified crypto assets in one quote currency.
- **Best For:** Separate symbol ambiguity from verified asset identity and do not interpret a market snapshot as trade execution advice.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why crypto-market-research-mcp?](#why-crypto-market-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example](#end-to-end-example)
- [FAQ](#faq)
- [Error Handling & Retries](#error-handling--retries)
- [Scope, Data & Billing Notes](#scope-data--billing-notes)
- [Development](#development)
- [About OpenAny](#about-openany)
- [License](#license)

## Quick Start

### Prerequisites

- Node.js 22+ and a client supporting local `stdio` MCP servers.
- An OpenAny API key for data tools: [API Keys](https://openany.si/dashboard/?page=api-keys), [setup guide](https://openany.si/setup.md), [usage and costs](https://openany.si/dashboard/?page=usage).
- Utility tools work without a key.

### Configure Your Client

For clients using `mcpServers`, add this to private settings. Other hosts register the same command, arguments and environment through their MCP settings or CLI.

```json
{
  "mcpServers": {
    "crypto-market-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/crypto-market-research-mcp"
      ],
      "env": {
        "OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"
      }
    }
  }
}
```

Store `OPENANY_API_KEY` in private client settings or the inherited environment. Omit `env` for utility-only use. Keep real keys out of chat and repositories.

### Verify It Works

- **Without an API key:** Inspect `list_coin_markets` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **List coin markets:** use `list_coin_markets` as an independent operation; inspect its inputs and available fields below.
- **Get coin:** use `get_coin` as an independent operation; inspect its inputs and available fields below.
- **Get coin chart:** use `get_coin_chart` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Confirm coin IDs, select vs_currency and the requested chart period, then keep market lists, asset metadata and chart observations separate. Retain collection time and quote-currency units.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Compare market observations for identified crypto assets in one quote currency."
- "Use my coin IDs and quote currency to compare available market records and a chosen chart period."
- "Separate symbol ambiguity from verified asset identity and do not interpret a market snapshot as trade execution advice."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why crypto-market-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| List coin markets | Use `list_coin_markets` with `vs_currency` | Compare assets in a consistent quote currency |
| Get coin | Use `get_coin` with `id` | Resolve asset identity before interpreting a symbol |
| Get coin chart | Use `get_coin_chart` with `id`, `vs_currency`, `days` | Keep historical observations in their requested time range |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Compare market observations for identified crypto assets in one quote currency. | An asset comparison with identifiers, quote currency, historical scope and missing values. |
| Check differences between records | Separate symbol ambiguity from verified asset identity and do not interpret a market snapshot as trade execution advice. | Coin ID  /  Quote currency  /  Observation / collection time  /  Market or chart scope  /  Values  /  Missing fields |
| Plan the next verification | Compare assets in a consistent quote currency; Resolve asset identity before interpreting a symbol; Keep historical observations in their requested time range | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `list_coin_markets` | `category` (string, optional); `ids` (string, optional); `include_rehypothecated` (boolean, optional); `include_tokens` (string, optional); values: `top`, `all`; `locale` (string, optional); values: `ar`, `bg`, `cs`, `da`, `de`, `el`, `en`, `es`, `fi`, `fr`, `he`, `hi`, `hr`, `hu`, `id`, `it`, `ja`, `ko`, `lt`, `nl`, `no`, `pl`, `pt`, `ro`, `ru`, `sk`, `sl`, `sv`, `th`, `tr`, `uk`, `vi`, `zh`, `zh-tw`; `names` (string, optional); `order` (string, optional); values: `market_cap_asc`, `market_cap_desc`, `volume_asc`, `volume_desc`, `id_asc`, `id_desc`; `page` (integer, optional); `per_page` (integer, optional); `precision` (string, optional); values: `full`, `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`, `15`, `16`, `17`, `18`; `price_change_percentage` (string, optional); `sparkline` (boolean, optional); `symbols` (string, optional); `vs_currency` (string, required) | List coin markets | `id`, `symbol`, `name`, `current_price`, `market_cap`, `last_updated`; provider-dependent. |
| `get_coin` | `community_data` (boolean, optional); `developer_data` (boolean, optional); `dex_pair_format` (string, optional); values: `contract_address`, `symbol`; `id` (string, required); `include_categories_details` (boolean, optional); `localization` (boolean, optional); `market_data` (boolean, optional); `sparkline` (boolean, optional); `tickers` (boolean, optional) | Get coin | `id`, `symbol`, `name`, `market_data`, `last_updated`; provider-dependent. |
| `get_coin_chart` | `days` (string, required); `id` (string, required); `interval` (string, optional); values: `hourly`, `daily`; `precision` (string, optional); values: `full`, `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`, `15`, `16`, `17`, `18`; `vs_currency` (string, required) | Get coin chart | `prices`, `market_caps`, `total_volumes`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Market lists, coin metadata and chart observations are separate operations. Match asset IDs, quote currency, time and exchange coverage. No trading, investment recommendation or return guarantee is included.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Built-in Workflow Guides

get_workflow returns instructions for your client; it makes no data or model call. Select language: "en" for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| research | Compare market observations for identified crypto assets in one quote currency. | Confirm coin IDs, select vs_currency and the requested chart period, then keep market lists, asset metadata and chart observations separate. Retain collection time and quote-currency units. |
| evidence_brief | An asset comparison with identifiers, quote currency, historical scope and missing values. | Coin ID  /  Quote currency  /  Observation / collection time  /  Market or chart scope  /  Values  /  Missing fields |

### Companion Skill (Optional)

The [companion Skill](skills/crypto-market-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Use my coin IDs and quote currency to compare available market records and a chosen chart period."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `list_coin_markets`, `get_coin`, `get_coin_chart`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Confirm coin IDs, select vs_currency and the requested chart period, then keep market lists, asset metadata and chart observations separate. Retain collection time and quote-currency units.
4. Retain evidence using these columns: Coin ID | Quote currency | Observation / collection time | Market or chart scope | Values | Missing fields. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: An asset comparison with identifiers, quote currency, historical scope and missing values. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Compare market observations for identified crypto assets in one quote currency. Confirm coin IDs, select vs_currency and the requested chart period, then keep market lists, asset metadata and chart observations separate. Retain collection time and quote-currency units.

### What evidence should I retain?

Coin ID | Quote currency | Observation / collection time | Market or chart scope | Values | Missing fields. An asset comparison with identifiers, quote currency, historical scope and missing values.

### What are the domain-specific scope limits?

Market lists, coin metadata and chart observations are separate operations. Match asset IDs, quote currency, time and exchange coverage. No trading, investment recommendation or return guarantee is included.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 3 data tools follow current OpenAny pricing. Inspect get_tool_info before calling. Client model costs are separate.

### Do I need a platform account or browser cookies?

Data calls use OPENANY_API_KEY. The MCP configuration does not require a personal platform account or browser cookies, and does not grant access to unprovided private account data.

### Which clients work, and what can I try without a key?

Use a standard local stdio MCP client. The configuration JSON applies to hosts using mcpServers; other clients register the same command. Without a key, inspect tools, read guides and discover related capabilities.

### Can I treat missing fields as zero or infer complete coverage?

No. Preserve object identity, source, filters and sample scope. Mark missing values unknown; the returned sample does not represent uncollected records.

### Who writes the report and exports files?

Your client agent analyzes and writes; Markdown/CSV export requires its file tools. The MCP returns data and guides rather than generating a report. Discover missing capabilities with search_openany_capabilities or the general OpenAny MCP.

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
- **Sampling & Data Boundaries:** Market lists, coin metadata and chart observations are separate operations. Match asset IDs, quote currency, time and exchange coverage. No trading, investment recommendation or return guarantee is included.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

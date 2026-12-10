# Prediction Markets MCP Server: Events, Prices & Order Books

**Prediction Markets MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: list prediction-market events and read market prices and order books. Install with `npx -y @openanysi/prediction-market-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/prediction-market-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/prediction-market-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research prediction-market events, prices and available order-book data.

Designed for market-data and event researchers, it supplies evidence your agent can turn into an outcome-specific market brief with source identity and liquidity caveats.

**Best For / Not For**

- **Best For:** Get market to confirm the exact event market.
- **Best For:** List markets to discover candidates within the exposed listing scope.
- **Best For:** Get order books to tie book observations to the correct outcome token.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why prediction-market-research-mcp?](#why-prediction-market-research-mcp)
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
npx -y @openanysi/prediction-market-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "prediction-market-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/prediction-market-research-mcp"],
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
claude mcp add --transport stdio prediction-market-research-mcp -- npx -y @openanysi/prediction-market-research-mcp
```

**Codex**

```bash
codex mcp add prediction-market-research-mcp -- npx -y @openanysi/prediction-market-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `get_market` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Get market:** use `get_market` as an independent operation; inspect its inputs and available fields below.
- **List markets:** use `list_markets` as an independent operation; inspect its inputs and available fields below.
- **Get order books:** use `get_order_books` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Market ID; Outcome / token ID; Observation time; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research a prediction market and its available order-book observations."
- "Read my market ID and verify outcome/token mapping before an order-book lookup."
- "Keep prices, implied-probability interpretations and verified event outcomes separate."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why prediction-market-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Get market | Use `get_market` with `id` | Confirm the exact event market |
| List markets | Use `list_markets` with | Discover candidates within the exposed listing scope |
| Get order books | Use `get_order_books` with `request` | Tie book observations to the correct outcome token |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Get market | Choose `get_market` with the identifiers and inputs required by its current contract. | Sourced evidence to help confirm the exact event market. |
| List markets | Choose `list_markets` with the identifiers and inputs required by its current contract. | Sourced evidence to help discover candidates within the exposed listing scope. |
| Prediction Market brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_market` | `id` (integer, required); `include_tag` (boolean, optional) | Get market | `id`, `question`, `outcomes`, `clobTokenIds`; fields and completeness are provider-dependent. |
| `list_markets` | `after_cursor` (string, optional); `ascending` (boolean, optional); `clob_token_ids` (array, optional); `closed` (boolean, optional); `condition_ids` (array, optional); `cyom` (boolean, optional); `decimalized` (boolean, optional); `end_date_max` (string, optional); `end_date_min` (string, optional); `game_id` (string, optional); `id` (array, optional); `include_tag` (boolean, optional); `limit` (integer, optional); `liquidity_num_max` (number, optional); `liquidity_num_min` (number, optional); `locale` (string, optional); `offset` (integer, optional); `order` (string, optional); `question_ids` (array, optional); `related_tags` (boolean, optional); `rfq_enabled` (boolean, optional); `slug` (array, optional); `sports_market_types` (array, optional); `start_date_max` (string, optional); `start_date_min` (string, optional); `tag_id` (array, optional); `tag_match` (string, optional); `uma_resolution_status` (string, optional); `volume_num_max` (number, optional); `volume_num_min` (number, optional) | List markets | `id`, `question`, `outcomes`, `clobTokenIds`; fields and completeness are provider-dependent. |
| `get_order_books` | `request` (array, required) | Get order books | `asset_id`, `market`, `bids`, `asks`, `timestamp`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Market discovery, a known market ID and public order-book token IDs are distinct. Preserve outcomes, market state, bid/ask direction and timestamps; market prices are not calibrated probabilities or investment advice. No orders or bets.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**`get_order_books`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request[].side` | Optional | "BUY", "SELL" |
| `request[].token_id` | Required within parent | string |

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
| `research` | Planning prediction market research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected prediction market research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/prediction-market-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Read my market ID and verify outcome/token mapping before an order-book lookup."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `get_market`, `list_markets`, `get_order_books`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Confirm market identity and outcomes, then use actual clobTokenIds for order-book requests. Preserve outcome mapping, observation time and settlement context.
4. Retain evidence using these columns: Market ID | Outcome / token ID | Observation time | Order-book scope | Settlement context | Gaps. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`get_market` requires `id`; `list_markets` requires a deliberate choice of the supported inputs; `get_order_books` requires `request`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Market ID; Outcome / token ID; Observation time before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Market discovery, a known market ID and public order-book token IDs are distinct. Preserve outcomes, market state, bid/ask direction and timestamps; market prices are not calibrated probabilities or investment advice. No orders or bets.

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
- **Sampling & Data Boundaries:** Market discovery, a known market ID and public order-book token IDs are distinct. Preserve outcomes, market state, bid/ask direction and timestamps; market prices are not calibrated probabilities or investment advice. No orders or bets.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [crypto-market-research-mcp](https://www.npmjs.com/package/@openanysi/crypto-market-research-mcp): Research cryptocurrency market metadata and available historical observations.
- [news-source-research-mcp](https://www.npmjs.com/package/@openanysi/news-source-research-mcp): Research news search results and RSS sources for evidence-based briefs.
- [stock-fundamentals-research-mcp](https://www.npmjs.com/package/@openanysi/stock-fundamentals-research-mcp): Research company facts, financial statements and disclosed institutional holdings for sourced stock research.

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

# Shopify Store MCP Server: Read a Store's Public Product Catalogue

**Shopify Store MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: read a known Shopify store's public products for catalogue and positioning research. Install with `npx -y @openanysi/shopify-store-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/shopify-store-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/shopify-store-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Inspect a known Shopify store's public product catalogue one page at a time. Supply request.store and the supported page/limit controls, then compare visible products, price ranges and availability.

Public catalogue records support assortment research; orders, customer records and sales analytics require a separate merchant integration.

**Best For / Not For**

- **Best For:** Inspecting the public assortment of a known store.
- **Best For:** Keeping product price ranges and availability separate from sales estimates.
- **Best For:** Comparing deliberately selected catalogue pages with known coverage gaps.
- **Best For:** analyzing supplied records without extra collection.
- **Not For:** operations and filters absent from Tools Reference; coverage limits are stated below.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why shopify-store-research-mcp?](#why-shopify-store-research-mcp)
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
npx -y @openanysi/shopify-store-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "shopify-store-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/shopify-store-research-mcp"],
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
claude mcp add --transport stdio shopify-store-research-mcp -- npx -y @openanysi/shopify-store-research-mcp
```

**Codex**

```bash
codex mcp add shopify-store-research-mcp -- npx -y @openanysi/shopify-store-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `list_store_products` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **List store products:** use `list_store_products` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Store URL; Product / variant; Available price; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.
- **Client-owned evidence exports:** organize returned records into the domain-specific evidence columns below; CSV/Markdown export uses your client file tools.

## Example Prompts

- "Research the public product catalogue of a supplied Shopify store."
- "Read a small catalogue sample from my store URL and organize the returned products and variants."
- "Compare the public catalogues I supply without estimating orders or sales from the number of products."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why shopify-store-research-mcp?

| Approach | Best Fit | Setup & Boundary |
| --- | --- | --- |
| This MCP | Read-only public catalogue research | OpenAny key; a known store plus exposed page/limit controls; no admin writes. |
| [Shopify Storefront API](https://shopify.dev/docs/api/storefront/latest) | Building a buyer-facing storefront | Supports tokenless basic access and token-based capabilities; access depends on store configuration. |
| [Shopify Admin API](https://shopify.dev/docs/api/usage/authentication) | Authorized merchant operations | Scoped app access for merchant data and permitted read/write operations. |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Assortment snapshot | Read one known public store page | Visible product attributes, price ranges and availability. |
| Catalogue comparison | Keep store, page and collection context separate | Comparable products and explicit coverage gaps. |

## Tools Reference

The server exposes **4 tools**: 1 data tool and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `list_store_products` | `request` (object, required) | List store products | `handle`, `title`, `url`, `price`, `available`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Read a known store's public product catalogue one page at a time. A disabled public catalogue may return no data. Prices may lack currency and are not orders, sales, revenue or customer information.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**`list_store_products`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.limit` | Optional | integer (1–250) |
| `request.page` | Optional | integer (1–…) |
| `request.store` | Required within parent | string |

### Observed Output Example

Selected business fields from a recorded `list_store_products` result captured on **2026-12-03**. Identity/text/URL fields and wrappers are omitted; this excerpt is not a fixed output schema.

```json
{
  "price": "110.00",
  "price_max": "110.00",
  "available": true
}
```

**Observed boundary:** Prices in the captured product are decimal strings with no currency field. `available` is a product observation, not a stock quantity, order count or revenue measure. Public catalogues can be disabled or incomplete.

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
| `research` | Planning shopify store research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected shopify store research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/shopify-store-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Read a small catalogue sample from my store URL and organize the returned products and variants."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `list_store_products`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Use the verified store address in the catalogue request, inspect one bounded page, and compare returned product and variant records. Keep catalogue observations distinct from private orders, revenue and inventory guarantees.
4. Retain evidence using these columns: Store URL | Product / variant | Available price | Collection date | Catalogue coverage | Missing metrics. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Does available reveal inventory or sales?

No. Keep it as the returned product-availability flag. It does not confirm quantity on hand, orders, sales or revenue.

### How do I continue a catalogue comparison?

Inspect `request.store`, `request.page` and `request.limit`, and request only the needed pages. Preserve missing currency and incomplete catalogue coverage as unknown.

### Do I need a platform account or cookies?

This MCP uses `OPENANY_API_KEY` for data requests and does not take your personal platform login or browser cookies. Its exposed read-only scope still applies.

### What is charged, and how can I start without a key?

The Apache-2.0 package has no MCP subscription fee. The 3 utilities are free and keyless; 1 data tool follows current OpenAny pricing via `get_tool_info`. Client model costs are separate.

### Which client and export setup should I use?

Use a local `stdio` MCP client; the JSON example is for `mcpServers` hosts. Load `get_workflow` with `language: "en"` for English. Your client handles analysis and available Markdown/CSV export; keep missing fields unknown.

### What if a request times out?

Preserve the original request ID and inspect its execution/charge outcome before another attempt. A missing final response leaves the charge outcome unknown; uncertain calls are not replayed automatically.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Input or credential rejection before dispatch | No | After correcting the input |
| **Succeeded** | Returned business data | According to the selected API's billing rule | Do not resubmit the same request |
| **Uncertain / Timeout** | Final result was not received | Unknown | Check the original request first |

## Scope, Data & Billing Notes

- **Execution & Billing:** Each call is inspected and executed separately. Empty results may incur a charge when the selected rule applies.
- **Sampling & Data Boundaries:** Read a known store's public product catalogue one page at a time. A disabled public catalogue may return no data. Prices may lack currency and are not orders, sales, revenue or customer information.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [google-shopping-research-mcp](https://www.npmjs.com/package/@openanysi/google-shopping-research-mcp): Research Google Shopping product offers for sourced shopping comparisons.
- [amazon-review-research-mcp](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp): Amazon product details, filtered ordinary reviews, and top reviews by URL/ASIN.
- [competitor-seo-research-mcp](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp): Domain ranked keywords, backlink summaries, and keyword metrics.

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

# 1688 MCP Server: Search 1688 Products & Factories

**1688 MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: search 1688 products and factories and read product details for sourcing briefs. Install with `npx -y @openanysi/1688-sourcing-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/1688-sourcing-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/1688-sourcing-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research 1688 wholesale products, factory leads and product details through three independent tools. Product search supports MOQ and price conditions; factory search has its own sorting options. This MCP is designed for sourcing teams comparing a category or checking known items.

Your agent can build a sourcing shortlist that preserves variants, quantity conditions, currency and supplier-verification questions.

**Best For / Not For**

- **Best For:** Shortlisting wholesale products under specified MOQ and price conditions.
- **Best For:** Finding factory leads separately from product listings.
- **Best For:** Checking the variants and terms of confirmed item IDs.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why 1688-sourcing-research-mcp?](#why-1688-sourcing-research-mcp)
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
npx -y @openanysi/1688-sourcing-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "1688-sourcing-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/1688-sourcing-research-mcp"],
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
claude mcp add --transport stdio 1688-sourcing-research-mcp -- npx -y @openanysi/1688-sourcing-research-mcp
```

**Codex**

```bash
codex mcp add 1688-sourcing-research-mcp -- npx -y @openanysi/1688-sourcing-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_products` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search 1688 products:** use `search_products` as an independent operation; inspect its inputs and available fields below.
- **Search 1688 factory listings:** use `search_factories` as an independent operation; inspect its inputs and available fields below.
- **Read 1688 product details:** use `get_product` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Item ID / factory source; Variant; Quantity / MOQ; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Build a 1688 shortlist for wholesale coffee accessories and factory leads."
- "Search coffee accessory products using my MOQ and price range; separately rank factory leads with `repurchase_rate`."
- "Compare the selected item IDs' variants and price conditions; distinguish factory leads from certified suppliers."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why 1688-sourcing-research-mcp?

| Approach | Best Fit | Setup & Boundary |
| --- | --- | --- |
| This MCP | Wholesale product, factory-lead and selected-item research | OpenAny key; product MOQ/price controls and factory sorting are separate tool contracts. |
| [1688 website](https://www.1688.com/) | Visual offer inspection and supplier conversations | Use the marketplace for the displayed offer, seller interaction and commercial confirmation. |
| [Custom browser workflow](https://playwright.dev/docs/locators) | A custom extraction and review process | Maintain page interactions and session handling; qualify suppliers separately. |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Product shortlist | Use `search_products` with the supported MOQ and price filters | Product references with selection criteria and price context |
| Factory-lead comparison | Search factories separately; inspect their supported sorting | Factory references and questions for qualification checks |
| Supplier follow-up brief | Read selected item details and retain quantity/variant conditions | Specification gaps and terms to confirm before procurement |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_products` | `query` (string, required); `page` (integer, optional); `page_size` (integer, optional); `moq` (integer, optional); `sort` (string, optional; default, sales, `price_up`, `price_down`); `min_price` (string, optional); `max_price` (string, optional) | Search 1688 products | `item_id`, `price`, `title`; provider-dependent. |
| `search_factories` | `query` (string, required); `page` (integer, optional); `page_size` (integer, optional); `sort` (string, optional; default, `repurchase_rate`) | Search 1688 factory listings | `company_name`, `location`, `user_id`; provider-dependent. |
| `get_product` | `item_id` (string, required); `language` (string, optional; en, zh, ru, th, pt, es, tr, vi, ja, ko) | Read 1688 product details | `created_at`, `currency`, `item_id`, `title`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Factory search results are sourcing leads, not certified suppliers. Compare quantities, variants, currency and shipping terms; no inventory, profit or procurement outcome is guaranteed.

### Observed Output Example

Selected business fields from a recorded `get_product` result captured on **2026-12-03**. Identity/text/URL fields and wrappers are omitted; this excerpt is not a fixed output schema.

```json
{
  "currency": "CNY",
  "moq": 1,
  "is_sold_out": false,
  "price_info": {
    "price_min": "2.20",
    "price_max": "17.00"
  }
}
```

**Observed boundary:** The recorded item has a price range and an MOQ. A minimum price is not a quote for every variant or quantity, and `is_sold_out` does not certify a supplier or confirm final commercial terms.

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
| `research` | Planning 1688 sourcing research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected 1688 sourcing research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/1688-sourcing-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search coffee accessory products using my MOQ and price range; separately rank factory leads with `repurchase_rate`."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_products`, `search_factories`, `get_product`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search products with supported MOQ and price controls, search factories separately with their own sort options, and inspect details using confirmed item IDs. Keep quantity tiers, variants and currency with the observed offer.
4. Retain evidence using these columns: Item ID / factory source | Variant | Quantity / MOQ | Price / currency | Collection date | Verification question. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Can products and factories share the same filters?

No. Product search exposes `moq`, `min_price` and `max_price`, with its own sorting values. Factory search separately supports `sort=repurchase_rate`; inspect each tool.

### Does a factory match certify a supplier?

No. It is a sourcing lead. Confirm qualifications, packaging, quantities and commercial terms with the supplier; this MCP does not order or contact sellers.

### Do I need platform login or cookies?

Data requests use `OPENANY_API_KEY`; the MCP does not take personal platform login or browser cookies. Access remains limited to the exposed read-only operations.

### What costs apply, and which tools are keyless?

The Apache-2.0 package has no MCP subscription fee. The 3 utilities are free and keyless; the 3 data tools follow current OpenAny pricing via `get_tool_info`. Your client model is billed separately.

### How do I connect a client and export a brief?

Use local `stdio`; the JSON example is for hosts using `mcpServers`. `get_workflow` supports `language: "en"`. Analysis and available Markdown/CSV export use your client; missing facts remain unknown.

### What if a call times out?

Preserve the original request ID, inspect execution and charges, and decide the next step from that evidence. An uncertain request is not automatically replayed.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Input or credential rejection before dispatch | No | After correcting the input |
| **Succeeded** | Returned business data | According to the selected API's billing rule | Do not resubmit the same request |
| **Uncertain / Timeout** | Final result was not received | Unknown | Check the original request first |

## Scope, Data & Billing Notes

- **Execution & Billing:** Each call is inspected and executed separately. Empty results may incur a charge when the selected rule applies.
- **Sampling & Data Boundaries:** Factory search results are sourcing leads, not certified suppliers. Compare quantities, variants, currency and shipping terms; no inventory, profit or procurement outcome is guaranteed.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [taobao-product-research-mcp](https://www.npmjs.com/package/@openanysi/taobao-product-research-mcp): Research Taobao and Tmall products and available review samples.
- [aliexpress-product-research-mcp](https://www.npmjs.com/package/@openanysi/aliexpress-product-research-mcp): Research AliExpress product search results and available product information.
- [import-supply-chain-research-mcp](https://www.npmjs.com/package/@openanysi/import-supply-chain-research-mcp): Research ImportYeti company and shipment-related data for sourcing briefs.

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

# Google Shopping MCP Server: Product Offers & Price Comparison

**Google Shopping MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: search Google Shopping product offers for sourced price comparisons. Install with `npx -y @openanysi/google-shopping-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/google-shopping-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/google-shopping-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Compare Google Shopping search observations for a product query within an explicit country and language context. Keep merchant identity, displayed price text, delivery text and destination links together.

This is product-offer discovery for your agent; it does not manage a merchant account or confirm checkout totals.

**Best For / Not For**

- **Best For:** Finding candidate merchant offers for a supplied query.
- **Best For:** Comparing displayed price and delivery wording within one market.
- **Best For:** Preparing a shortlist for checking the underlying product pages.
- **Best For:** analyzing supplied records without extra collection.
- **Not For:** operations and filters absent from Tools Reference; coverage limits are stated below.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why google-shopping-research-mcp?](#why-google-shopping-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Compatible Fallbacks](#compatible-fallbacks)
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
npx -y @openanysi/google-shopping-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "google-shopping-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/google-shopping-research-mcp"],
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
claude mcp add --transport stdio google-shopping-research-mcp -- npx -y @openanysi/google-shopping-research-mcp
```

**Codex**

```bash
codex mcp add google-shopping-research-mcp -- npx -y @openanysi/google-shopping-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_shopping` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search shopping:** use `search_shopping` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Product query / market; Offer source; Variant / seller; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.
- **Client-owned evidence exports:** organize returned records into the domain-specific evidence columns below; CSV/Markdown export uses your client file tools.

## Example Prompts

- "Compare Google Shopping result samples for a supplied product query and market."
- "Search my product in the country and language I provide; compare only returned offers with matching product context."
- "Separate price observations from checkout totals and report any missing shipping or variant information."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why google-shopping-research-mcp?

| Approach | Best Fit | Setup & Boundary |
| --- | --- | --- |
| This MCP | Researching returned Shopping offers | OpenAny key; query plus gl/hl and supported paging inputs. |
| [Google Merchant API](https://developers.google.com/merchant/api/overview) | Managing your Merchant Center products and account | Merchant integration and account setup; its product-management purpose differs from cross-merchant search. |
| [Custom browser workflow](https://playwright.dev/docs/locators) | Extracting additional visible page context | Maintain selectors, localization and interpretation of price/merchant fields. |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Merchant-offer shortlist | Search query with consistent gl/hl | Displayed price strings, merchants and links to verify. |
| Offer-coverage brief | Inspect which result fields are actually present | Delivery context and missing comparison fields. |

## Tools Reference

The server exposes **4 tools**: 1 data tool and 3 free keyless utilities. Each data tool makes one primary request; listed tools can make one compatible backup request after a safe uncharged failure. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_shopping` | `gl` (string, optional); `hl` (string, optional); `num` (integer, optional; 40); `page` (integer, optional); `query` (string, required) | Search shopping | `title`, `price`, `link`, `productId`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Read Google Shopping result samples with explicit country and language where supported. Advertised price, shipping, tax, stock and seller identity are separate fields; results are not checkout offers or guaranteed lowest prices.

### Observed Output Example

Selected business fields from a recorded `search_shopping` result captured on **2026-12-03**. Identity/text/URL fields and wrappers are omitted; this excerpt is not a fixed output schema.

```json
{
  "position": 1,
  "price": "$14.99"
}
```

**Observed boundary:** The shown price is a string. This captured record did not include rating or review-count fields, or a separate currency field. Missing values are unknown; a currency symbol alone is insufficient for cross-market normalization.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Compatible Fallbacks

The following tools have a compatible backup enabled by default. Inspect `get_tool_info` for both current quotes. A request uses at most two physical attempts; a backup requires a confirmed safe, uncharged failure. Unknown execution or billing, timeouts, authentication/input errors, and successful empty or partial results do not switch routes.

| Tool | Backup scope |
| --- | --- |
| `search_shopping` | First page of shopping results with matching query, language, country and requested count. Later pages do not switch routes. |

Only these tools accept `allow_fallback` (optional boolean, default `true`) and `max_total_cost_usd` (optional positive decimal USD string, up to six decimal places). The default total ceiling is the larger inspected route quote. Existing `max_cost_usd` remains a stricter cap. Set `allow_fallback: false` for the primary route only. Backup layouts and coverage may differ; preserve the returned source payload and sample labels, and keep cursors within their original route.

## Built-in Workflow Guides

`get_workflow` returns instructions for your client without calling data tools or a model. Select `language: "en"` for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `research` | Planning google shopping research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected google shopping research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/google-shopping-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search my product in the country and language I provide; compare only returned offers with matching product context."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_shopping`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Set query, country and language deliberately, then compare the returned shopping records. Preserve seller, variant, currency and observation time; later pages cannot reuse a different route's cursor.
4. Retain evidence using these columns: Product query / market | Offer source | Variant / seller | Price / currency | Collection time | Missing conditions. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Can every result be ranked by rating or review volume?

No. The captured example lacks those fields. Rank only on present, comparable evidence and mark absent ratings or review counts unknown.

### How do I keep market comparisons consistent?

Use query with the intended gl and hl, retain merchant and delivery context, and verify the currency and final terms on the destination page.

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
- **Sampling & Data Boundaries:** Read Google Shopping result samples with explicit country and language where supported. Advertised price, shipping, tax, stock and seller identity are separate fields; results are not checkout offers or guaranteed lowest prices.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [shopify-store-research-mcp](https://www.npmjs.com/package/@openanysi/shopify-store-research-mcp): Read a known Shopify store's public products for catalogue and positioning research.
- [walmart-product-research-mcp](https://www.npmjs.com/package/@openanysi/walmart-product-research-mcp): Research Walmart product search results and available product information.
- [amazon-review-research-mcp](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp): Amazon product details, filtered ordinary reviews, and top reviews by URL/ASIN.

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

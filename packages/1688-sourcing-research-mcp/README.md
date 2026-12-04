# 1688-sourcing-research-mcp: 1688 Sourcing Research MCP

MCP server to research 1688 products, factory search results and product details for sourcing briefs. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/1688-sourcing-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/1688-sourcing-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research 1688 products, factory search results and product details for sourcing briefs. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Search products with supported MOQ and price controls, search factories separately with their own sort options, and inspect details using confirmed item IDs. Keep quantity tiers, variants and currency with the observed offer.

A sourcing shortlist with product references, factory leads and questions for supplier verification.

**Best For / Not For**
- **Best For:** sourcing teams and independent merchants.
- **Best For:** Build a 1688 shortlist for wholesale coffee accessories and factory leads.
- **Best For:** Compare the selected item IDs' variants and price conditions; distinguish factory leads from certified suppliers.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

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
    "1688-sourcing-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/1688-sourcing-research-mcp"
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

- **Without an API key:** Inspect `search_products` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search 1688 products:** use `search_products` as an independent operation; inspect its inputs and available fields below.
- **Search 1688 factory listings:** use `search_factories` as an independent operation; inspect its inputs and available fields below.
- **Read 1688 product details:** use `get_product` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Search products with supported MOQ and price controls, search factories separately with their own sort options, and inspect details using confirmed item IDs. Keep quantity tiers, variants and currency with the observed offer.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Build a 1688 shortlist for wholesale coffee accessories and factory leads."
- "Search coffee accessory products using my MOQ and price range; separately rank factory leads with repurchase_rate."
- "Compare the selected item IDs' variants and price conditions; distinguish factory leads from certified suppliers."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why 1688-sourcing-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search 1688 products | Use `search_products` with `query` | Narrow product candidates using procurement conditions |
| Search 1688 factory listings | Use `search_factories` with `query` | Separate factory discovery from product price sorting |
| Read 1688 product details | Use `get_product` with `item_id` | Compare the actual item and variant before contacting a supplier |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Build a 1688 shortlist for wholesale coffee accessories and factory leads. | A sourcing shortlist with product references, factory leads and questions for supplier verification. |
| Check differences between records | Compare the selected item IDs' variants and price conditions; distinguish factory leads from certified suppliers. | Item ID / factory source  /  Variant  /  Quantity / MOQ  /  Price / currency  /  Collection date  /  Verification question |
| Plan the next verification | Narrow product candidates using procurement conditions; Separate factory discovery from product price sorting; Compare the actual item and variant before contacting a supplier | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_products` | `query` (string, required); `page` (integer, optional); `page_size` (integer, optional); `moq` (integer, optional); `sort` (string, optional; default, sales, price_up, price_down); `min_price` (string, optional); `max_price` (string, optional) | Search 1688 products | `item_id`, `price`, `title`; provider-dependent. |
| `search_factories` | `query` (string, required); `page` (integer, optional); `page_size` (integer, optional); `sort` (string, optional; default, repurchase_rate) | Search 1688 factory listings | `company_name`, `location`, `user_id`; provider-dependent. |
| `get_product` | `item_id` (string, required); `language` (string, optional; en, zh, ru, th, pt, es, tr, vi, ja, ko) | Read 1688 product details | `created_at`, `currency`, `item_id`, `title`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Factory search results are sourcing leads, not certified suppliers. Compare quantities, variants, currency and shipping terms; no inventory, profit or procurement outcome is guaranteed.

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
| research | Build a 1688 shortlist for wholesale coffee accessories and factory leads. | Search products with supported MOQ and price controls, search factories separately with their own sort options, and inspect details using confirmed item IDs. Keep quantity tiers, variants and currency with the observed offer. |
| evidence_brief | A sourcing shortlist with product references, factory leads and questions for supplier verification. | Item ID / factory source  /  Variant  /  Quantity / MOQ  /  Price / currency  /  Collection date  /  Verification question |

### Companion Skill (Optional)

The [companion Skill](skills/1688-sourcing-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search coffee accessory products using my MOQ and price range; separately rank factory leads with repurchase_rate."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_products`, `search_factories`, `get_product`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search products with supported MOQ and price controls, search factories separately with their own sort options, and inspect details using confirmed item IDs. Keep quantity tiers, variants and currency with the observed offer.
4. Retain evidence using these columns: Item ID / factory source | Variant | Quantity / MOQ | Price / currency | Collection date | Verification question. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A sourcing shortlist with product references, factory leads and questions for supplier verification. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Build a 1688 shortlist for wholesale coffee accessories and factory leads. Search products with supported MOQ and price controls, search factories separately with their own sort options, and inspect details using confirmed item IDs. Keep quantity tiers, variants and currency with the observed offer.

### What evidence should I retain?

Item ID / factory source | Variant | Quantity / MOQ | Price / currency | Collection date | Verification question. A sourcing shortlist with product references, factory leads and questions for supplier verification.

### What are the domain-specific scope limits?

Factory search results are sourcing leads, not certified suppliers. Compare quantities, variants, currency and shipping terms; no inventory, profit or procurement outcome is guaranteed.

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
- **Sampling & Data Boundaries:** Factory search results are sourcing leads, not certified suppliers. Compare quantities, variants, currency and shipping terms; no inventory, profit or procurement outcome is guaranteed.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

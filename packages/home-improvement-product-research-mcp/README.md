# home-improvement-product-research-mcp: Home Improvement Product Research MCP

MCP server to research home-improvement and furniture product listings for specification comparisons. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/home-improvement-product-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/home-improvement-product-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research home-improvement and furniture product listings for specification comparisons.

Designed for home-product researchers, it supplies evidence your agent can turn into a source-separated specification comparison.

**Best For / Not For**

- **Best For:** Search home depot to find relevant home-product candidates.
- **Best For:** Get ikea product to inspect a confirmed IKEA reference separately.
- **Best For:** comparing collected records with their object, time and field-coverage context.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why home-improvement-product-research-mcp?](#why-home-improvement-product-research-mcp)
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
    "home-improvement-product-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/home-improvement-product-research-mcp"],
      "env": {"OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"}
    }
  }
}
```

Store `OPENANY_API_KEY` in private client settings or the inherited environment. Omit `env` for utility-only use. Keep real keys out of chat and repositories.

### Verify It Works

- **Without an API key:** Inspect `search_home_depot` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search home depot:** use `search_home_depot` as an independent operation; inspect its inputs and available fields below.
- **Get ikea product:** use `get_ikea_product` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Product source; Identifier; Dimensions / units; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.

## Example Prompts

- "Compare supplied home-improvement product references."
- "Search my home-improvement keyword and compare it with the IKEA reference I supply."
- "Distinguish catalog specifications from installation or fit guarantees."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why home-improvement-product-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search home depot | Use `search_home_depot` with `request` | Find relevant home-product candidates |
| Get ikea product | Use `get_ikea_product` with `request` | Inspect a confirmed IKEA reference separately |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Search home depot | Choose `search_home_depot` with the identifiers and inputs required by its current contract. | Sourced evidence to help find relevant home-product candidates. |
| Get ikea product | Choose `get_ikea_product` with the identifiers and inputs required by its current contract. | Sourced evidence to help inspect a confirmed IKEA reference separately. |
| Home Improvement Product brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **5 tools**: 2 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_home_depot` | `request` (object, required) | Search home depot | `product_id`, `title`, `url`, `price`; fields and completeness are provider-dependent. |
| `get_ikea_product` | `request` (object, required) | Get ikea product | `product_id`, `title`, `url`, `price`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Home Depot discovery and a supplied IKEA product URL are separate operations. Match store, market, variant and units. No purchase, inventory guarantee or inferred installation compatibility.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**`search_home_depot`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.page` | Optional | integer (1–1) |
| `request.query` | Required within parent | string (length 1–500) |

**`get_ikea_product`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.store_id` | Optional | string; ^[0-9]{1,8}$ or null |
| `request.url` | Required within parent | string (length 1–4096) |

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
| `research` | Planning home improvement product research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected home improvement product research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/home-improvement-product-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search my home-improvement keyword and compare it with the IKEA reference I supply."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_home_depot`, `get_ikea_product`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search Home Depot and inspect a supplied IKEA product using their distinct request structures. Verify specifications and regional context before comparing.
4. Retain evidence using these columns: Product source | Identifier | Dimensions / units | Price context | Missing specifications. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`search_home_depot` requires `request`; `get_ikea_product` requires `request`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Product source; Identifier; Dimensions / units before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Home Depot discovery and a supplied IKEA product URL are separate operations. Match store, market, variant and units. No purchase, inventory guarantee or inferred installation compatibility.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 2 data tools follow current OpenAny pricing. Inspect `get_tool_info` before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** Home Depot discovery and a supplied IKEA product URL are separate operations. Match store, market, variant and units. No purchase, inventory guarantee or inferred installation compatibility.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [1688-sourcing-research-mcp](https://www.npmjs.com/package/@openanysi/1688-sourcing-research-mcp): Research 1688 products, factory search results and product details for sourcing briefs.
- [walmart-product-research-mcp](https://www.npmjs.com/package/@openanysi/walmart-product-research-mcp): Research Walmart product search results and available product information.
- [aliexpress-product-research-mcp](https://www.npmjs.com/package/@openanysi/aliexpress-product-research-mcp): Research AliExpress product search results and available product information.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

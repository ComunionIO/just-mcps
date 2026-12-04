# startup-acquisition-research-mcp: Startup Acquisition Research MCP

MCP server to research business-for-sale listings and available marketplace details. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/startup-acquisition-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/startup-acquisition-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research business-for-sale listings and available marketplace details. The server provides 2 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Search available business listings, confirm listing identity, and inspect chosen detail records. Attribute financial and operating claims to their sources.

A listing comparison with seller claims and due-diligence questions.

**Best For / Not For**
- **Best For:** business-acquisition researchers.
- **Best For:** Build a research shortlist from business-acquisition listings.
- **Best For:** Separate seller-reported metrics from verified financial records.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why startup-acquisition-research-mcp?](#why-startup-acquisition-research-mcp)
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
    "startup-acquisition-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/startup-acquisition-research-mcp"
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

- **Without an API key:** Inspect `search_businesses` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search businesses:** use `search_businesses` as an independent operation; inspect its inputs and available fields below.
- **Get acquisition listing:** use `get_acquisition_listing` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Search available business listings, confirm listing identity, and inspect chosen detail records. Attribute financial and operating claims to their sources.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.

## Example Prompts

- "Build a research shortlist from business-acquisition listings."
- "Find business listings matching my supplied criteria and show exact listing references."
- "Separate seller-reported metrics from verified financial records."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why startup-acquisition-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search businesses | Use `search_businesses` with  | Find candidates within the supplied search scope |
| Get acquisition listing | Use `get_acquisition_listing` with  | Inspect a specific listing before evaluating its claims |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Build a research shortlist from business-acquisition listings. | A listing comparison with seller claims and due-diligence questions. |
| Check differences between records | Separate seller-reported metrics from verified financial records. | Listing ID / URL  /  Business context  /  Seller claim  /  Available date  /  Evidence gap  /  Follow-up |
| Plan the next verification | Find candidates within the supplied search scope; Inspect a specific listing before evaluating its claims | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **5 tools**: 2 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_businesses` | `age_max` (number, optional); `age_min` (number, optional); `category` (string, optional); `industry` (string, optional); `managed_by` (string, optional); `monthly_downloads_min` (number, optional); `monthly_page_views_min` (number, optional); `monthly_profit_max` (number, optional); `monthly_profit_min` (number, optional); `monthly_revenue_max` (number, optional); `monthly_revenue_min` (number, optional); `monthly_uniques_min` (number, optional); `output` (string, optional; json); `page` (integer, optional); `price_max` (number, optional); `price_min` (number, optional); `profit_multiple_max` (number, optional); `profit_multiple_min` (number, optional); `query` (string, optional); `revenue_multiple_max` (number, optional); `revenue_multiple_min` (number, optional); `sale_method` (string, optional); `sort` (string, optional; relevance, newest, lowest_price, highest_price, most_profitable, most_active, ending_soonest); `status` (string, optional) | Search businesses | `id`, `title`, `url`, `price`, `currency`; fields and completeness are provider-dependent. |
| `get_acquisition_listing` | `id` (string, optional); `latest` (boolean, optional); `output` (string, optional; json); `url` (string, optional) | Get acquisition listing | `id`, `title`, `url`, `asking_price`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Research website and company-for-sale listings. Separate asking price, reported revenue, profit, period and seller claims. Discovery and exact/explicitly latest acquisition listings are separate tools; no valuation certification, negotiation or purchase.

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
| research | Build a research shortlist from business-acquisition listings. | Search available business listings, confirm listing identity, and inspect chosen detail records. Attribute financial and operating claims to their sources. |
| evidence_brief | A listing comparison with seller claims and due-diligence questions. | Listing ID / URL  /  Business context  /  Seller claim  /  Available date  /  Evidence gap  /  Follow-up |

### Companion Skill (Optional)

The [companion Skill](skills/startup-acquisition-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find business listings matching my supplied criteria and show exact listing references."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_businesses`, `get_acquisition_listing`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search available business listings, confirm listing identity, and inspect chosen detail records. Attribute financial and operating claims to their sources.
4. Retain evidence using these columns: Listing ID / URL | Business context | Seller claim | Available date | Evidence gap | Follow-up. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A listing comparison with seller claims and due-diligence questions. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Build a research shortlist from business-acquisition listings. Search available business listings, confirm listing identity, and inspect chosen detail records. Attribute financial and operating claims to their sources.

### What evidence should I retain?

Listing ID / URL | Business context | Seller claim | Available date | Evidence gap | Follow-up. A listing comparison with seller claims and due-diligence questions.

### What are the domain-specific scope limits?

Research website and company-for-sale listings. Separate asking price, reported revenue, profit, period and seller claims. Discovery and exact/explicitly latest acquisition listings are separate tools; no valuation certification, negotiation or purchase.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 2 data tools follow current OpenAny pricing. Inspect get_tool_info before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** Research website and company-for-sale listings. Separate asking price, reported revenue, profit, period and seller claims. Discovery and exact/explicitly latest acquisition listings are separate tools; no valuation certification, negotiation or purchase.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

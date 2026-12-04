# china-tender-bid-mcp: China Tender Bid MCP

MCP server to research Chinese tender participants and company tender or award records for procurement research. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/china-tender-bid-mcp.svg)](https://www.npmjs.com/package/@openanysi/china-tender-bid-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research Chinese tender participants and company tender or award records for procurement research. The server provides 2 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Use an exact registered name or credit code for company records, and use the distinct company-discovery request for leads. Preserve notice roles and dates; some responses contain JSON text inside content blocks.

A company participation brief with dated roles, evidence sources and identity questions.

**Best For / Not For**
- **Best For:** supplier researchers and business-development analysts.
- **Best For:** Research a known Chinese company's tender participation and related company leads.
- **Best For:** Compare supplied companies under the same record scope without claiming global notice-fulltext search or procurement execution.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why china-tender-bid-mcp?](#why-china-tender-bid-mcp)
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
    "china-tender-bid-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/china-tender-bid-mcp"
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

- **Without an API key:** Inspect `get_company_tender_records` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Get company tender records:** use `get_company_tender_records` as an independent operation; inspect its inputs and available fields below.
- **Search tender companies:** use `search_tender_companies` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Use an exact registered name or credit code for company records, and use the distinct company-discovery request for leads. Preserve notice roles and dates; some responses contain JSON text inside content blocks.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.

## Example Prompts

- "Research a known Chinese company's tender participation and related company leads."
- "Read tender records for the registered company name I supply and separate purchaser, bidder and award-related roles."
- "Compare supplied companies under the same record scope without claiming global notice-fulltext search or procurement execution."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why china-tender-bid-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Get company tender records | Use `get_company_tender_records` with `request` | Review a known company's available participation evidence |
| Search tender companies | Use `search_tender_companies` with `request` | Find company leads without conflating them with individual notice records |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Research a known Chinese company's tender participation and related company leads. | A company participation brief with dated roles, evidence sources and identity questions. |
| Check differences between records | Compare supplied companies under the same record scope without claiming global notice-fulltext search or procurement execution. | Registered entity  /  Notice / source  /  Participation role  /  Date  /  Record text  /  Identity gap |
| Plan the next verification | Review a known company's available participation evidence; Find company leads without conflating them with individual notice records | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **5 tools**: 2 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_company_tender_records` | `request` (object, required): `date_from` optional, `role` optional, `searchKey` required | Get company tender records | JSON text with company identity, notice roles, tender records and dates; provider-dependent. |
| `search_tender_companies` | `request` (object, required): `industries` optional, `keywords` optional, `regions` optional, `registrationStatuses` optional, `roles` optional | Search tender companies | JSON text with company identity, notice roles, tender records and dates; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Some business records arrive as JSON text inside content blocks; the client reads those original field names. Find tender-participating companies and read records for a known registered company name or credit code. Keep participation roles distinct; this is not a global notice-fulltext search or a procurement action.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**get_company_tender_records**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.date_from` | Optional | string; ^\d{4}-\d{2}-\d{2}$ |
| `request.role` | Optional | string; accepted values: inspect get_tool_info |
| `request.searchKey` | Required within parent | string |

**search_tender_companies**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.industries` | Optional | array (items 1–…) |
| `request.keywords` | Optional | array (items 1–10) |
| `request.regions` | Optional | array (items 1–20) |
| `request.registrationStatuses` | Optional | array (items 1–…) |
| `request.roles` | Optional | array (items 1–…) |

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
| research | Research a known Chinese company's tender participation and related company leads. | Use an exact registered name or credit code for company records, and use the distinct company-discovery request for leads. Preserve notice roles and dates; some responses contain JSON text inside content blocks. |
| evidence_brief | A company participation brief with dated roles, evidence sources and identity questions. | Registered entity  /  Notice / source  /  Participation role  /  Date  /  Record text  /  Identity gap |

### Companion Skill (Optional)

The [companion Skill](skills/china-tender-bid/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Read tender records for the registered company name I supply and separate purchaser, bidder and award-related roles."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `get_company_tender_records`, `search_tender_companies`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Use an exact registered name or credit code for company records, and use the distinct company-discovery request for leads. Preserve notice roles and dates; some responses contain JSON text inside content blocks.
4. Retain evidence using these columns: Registered entity | Notice / source | Participation role | Date | Record text | Identity gap. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A company participation brief with dated roles, evidence sources and identity questions. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Research a known Chinese company's tender participation and related company leads. Use an exact registered name or credit code for company records, and use the distinct company-discovery request for leads. Preserve notice roles and dates; some responses contain JSON text inside content blocks.

### What evidence should I retain?

Registered entity | Notice / source | Participation role | Date | Record text | Identity gap. A company participation brief with dated roles, evidence sources and identity questions.

### What are the domain-specific scope limits?

Some business records arrive as JSON text inside content blocks; the client reads those original field names. Find tender-participating companies and read records for a known registered company name or credit code. Keep participation roles distinct; this is not a global notice-fulltext search or a procurement action.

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
- **Sampling & Data Boundaries:** Some business records arrive as JSON text inside content blocks; the client reads those original field names. Find tender-participating companies and read records for a known registered company name or credit code. Keep participation roles distinct; this is not a global notice-fulltext search or a procurement action.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

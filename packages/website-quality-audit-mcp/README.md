# website-quality-audit-mcp: Website Quality Audit MCP

MCP server to discover sitemap URLs and inspect individual pages with technical and Lighthouse audit data. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/website-quality-audit-mcp.svg)](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Discover sitemap URLs and inspect individual pages with technical and Lighthouse audit data. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Discover URLs, select a same-host HTML page, then submit exactly one page in each audit tasks array. Preserve device/run context and inspect task-level success before interpreting findings.

A prioritized page-fix brief with audit evidence and scope notes.

**Best For / Not For**
- **Best For:** website owners and technical SEO teams.
- **Best For:** Inspect selected website pages and compare technical checks with Lighthouse observations.
- **Best For:** Keep laboratory Lighthouse results separate from field Core Web Vitals and whole-site coverage.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why website-quality-audit-mcp?](#why-website-quality-audit-mcp)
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
    "website-quality-audit-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/website-quality-audit-mcp"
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

- **Without an API key:** Inspect `list_sitemap_urls` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Discover sitemap URLs:** use `list_sitemap_urls` as an independent operation; inspect its inputs and available fields below.
- **Inspect one page:** use `inspect_page` as an independent operation; inspect its inputs and available fields below.
- **Run one Lighthouse audit:** use `run_lighthouse` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Discover URLs, select a same-host HTML page, then submit exactly one page in each audit tasks array. Preserve device/run context and inspect task-level success before interpreting findings.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Inspect selected website pages and compare technical checks with Lighthouse observations."
- "Discover links for my website, select one HTML page, and compare its technical checks with a desktop Lighthouse audit."
- "Keep laboratory Lighthouse results separate from field Core Web Vitals and whole-site coverage."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why website-quality-audit-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Discover sitemap URLs | Use `list_sitemap_urls` with `url` | Select a real HTML page before spending on an audit |
| Inspect one page | Use `inspect_page` with `tasks` | Inspect page-specific technical evidence |
| Run one Lighthouse audit | Use `run_lighthouse` with `tasks` | Compare laboratory performance within explicit device context |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Inspect selected website pages and compare technical checks with Lighthouse observations. | A prioritized page-fix brief with audit evidence and scope notes. |
| Check differences between records | Keep laboratory Lighthouse results separate from field Core Web Vitals and whole-site coverage. | Page URL  /  Audit / task status  /  Device / run time  /  Observed issue  /  Evidence  /  Priority hypothesis |
| Plan the next verification | Select a real HTML page before spending on an audit; Inspect page-specific technical evidence; Compare laboratory performance within explicit device context | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `list_sitemap_urls` | `url` (string, required); `type` (string, optional; sitemap, all) | Discover sitemap URLs | `links`; provider-dependent; optional fields may be absent. |
| `inspect_page` | `tasks` (array, required) | Inspect one page | `url`, `status_code`, `onpage_score`, `checks`, `meta`, `page_timing`; provider-dependent; optional fields may be absent. |
| `run_lighthouse` | `tasks` (array, required) | Run one Lighthouse audit | `requestedUrl`, `finalUrl`, `categories`, `audits`, `fetchTime`; provider-dependent; optional fields may be absent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Discover URLs, then audit selected pages individually. Each tasks array contains exactly one page. Check task-level success and retain run/device context. Lighthouse is a laboratory measurement, not field Core Web Vitals or an automatic whole-site audit.

Each audit `tasks` array must contain exactly one item with a non-empty `url`.

`list_sitemap_urls` accepts required `url` and optional `type` (`sitemap` or `all`). Inspect returned links, keep the intended host, and select an HTML page rather than passing a sitemap file into an audit. Audit `tasks` must contain exactly one object with required `url`. `inspect_page` also accepts `enable_javascript`, `browser_preset` and `accept_language` inside that object; `run_lighthouse` accepts `for_mobile`, `categories`, `audits` and `language_code`.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**inspect_page** — `tasks` array item count: 1–1

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `tasks[].accept_language` | Optional | string / null |
| `tasks[].browser_preset` | Optional | string / null |
| `tasks[].enable_javascript` | Optional | boolean / null |
| `tasks[].url` | Required within parent | string (length 1–…) |

**run_lighthouse** — `tasks` array item count: 1–1

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `tasks[].audits` | Optional | array / null |
| `tasks[].categories` | Optional | array / null |
| `tasks[].for_mobile` | Optional | boolean / null |
| `tasks[].language_code` | Optional | string / null |
| `tasks[].url` | Required within parent | string (length 1–…) |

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
| research | Inspect selected website pages and compare technical checks with Lighthouse observations. | Discover URLs, select a same-host HTML page, then submit exactly one page in each audit tasks array. Preserve device/run context and inspect task-level success before interpreting findings. |
| evidence_brief | A prioritized page-fix brief with audit evidence and scope notes. | Page URL  /  Audit / task status  /  Device / run time  /  Observed issue  /  Evidence  /  Priority hypothesis |

### Companion Skill (Optional)

The [companion Skill](skills/website-quality-audit/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Discover links for my website, select one HTML page, and compare its technical checks with a desktop Lighthouse audit."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `list_sitemap_urls`, `inspect_page`, `run_lighthouse`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Discover URLs, select a same-host HTML page, then submit exactly one page in each audit tasks array. Preserve device/run context and inspect task-level success before interpreting findings.
4. Retain evidence using these columns: Page URL | Audit / task status | Device / run time | Observed issue | Evidence | Priority hypothesis. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A prioritized page-fix brief with audit evidence and scope notes. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Inspect selected website pages and compare technical checks with Lighthouse observations. Discover URLs, select a same-host HTML page, then submit exactly one page in each audit tasks array. Preserve device/run context and inspect task-level success before interpreting findings.

### What evidence should I retain?

Page URL | Audit / task status | Device / run time | Observed issue | Evidence | Priority hypothesis. A prioritized page-fix brief with audit evidence and scope notes.

### What are the domain-specific scope limits?

Discover URLs, then audit selected pages individually. Each tasks array contains exactly one page. Check task-level success and retain run/device context. Lighthouse is a laboratory measurement, not field Core Web Vitals or an automatic whole-site audit.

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
- **Sampling & Data Boundaries:** Discover URLs, then audit selected pages individually. Each tasks array contains exactly one page. Check task-level success and retain run/device context. Lighthouse is a laboratory measurement, not field Core Web Vitals or an automatic whole-site audit.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

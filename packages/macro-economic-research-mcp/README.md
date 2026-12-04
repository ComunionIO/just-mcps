# macro-economic-research-mcp: Macroeconomic Research MCP

MCP server to research economic series, observations and vintage metadata with date and unit context. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/macro-economic-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/macro-economic-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research economic series, observations and vintage metadata with date and unit context. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Discover the actual series ID, pass format=json, then inspect observations and vintage dates independently. Align units, frequency and seasonal adjustment before comparing values or discussing revisions.

A series evidence table with observation, release/vintage context and revision questions.

**Best For / Not For**
- **Best For:** economic-data researchers and policy analysts.
- **Best For:** Research an economic series and distinguish its observations from later revisions.
- **Best For:** Compare available vintage dates with observation dates; do not call a revision an economic change without checking the measurement context.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why macro-economic-research-mcp?](#why-macro-economic-research-mcp)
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
    "macro-economic-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/macro-economic-research-mcp"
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

- **Without an API key:** Inspect `search_series` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search economic time series:** use `search_series` as an independent operation; inspect its inputs and available fields below.
- **Read economic series observations:** use `get_observations` as an independent operation; inspect its inputs and available fields below.
- **Read economic series vintage dates:** use `get_vintage_dates` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Discover the actual series ID, pass format=json, then inspect observations and vintage dates independently. Align units, frequency and seasonal adjustment before comparing values or discussing revisions.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research an economic series and distinguish its observations from later revisions."
- "Find a series matching my economic indicator, confirm its units and frequency, then read the period I specify."
- "Compare available vintage dates with observation dates; do not call a revision an economic change without checking the measurement context."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why macro-economic-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search economic time series | Use `search_series` with `format`, `query` | Choose a series with the intended statistical meaning |
| Read economic series observations | Use `get_observations` with `format`, `series_id` | Read values within explicit measurement context |
| Read economic series vintage dates | Use `get_vintage_dates` with `format`, `series_id` | Keep revisions separate from the dates being measured |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Research an economic series and distinguish its observations from later revisions. | A series evidence table with observation, release/vintage context and revision questions. |
| Check differences between records | Compare available vintage dates with observation dates; do not call a revision an economic change without checking the measurement context. | Series ID  /  Units / frequency / adjustment  /  Observation date  /  Vintage date  /  Value  /  Revision context |
| Plan the next verification | Choose a series with the intended statistical meaning; Read values within explicit measurement context; Keep revisions separate from the dates being measured | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_series` | `query` (string, required); `format` (string, required; json); `limit` (integer, optional); `offset` (integer, optional); `order_by` (string, optional; search_rank, series_id, title, units, frequency, seasonal_adjustment, realtime_start, realtime_end, last_updated, observation_start, observation_end, popularity, group_popularity); `sort_order` (string, optional; asc, desc) | Search economic time series | `frequency`, `id`, `last_updated`, `observation_end`, `observation_start`, `realtime_end`, `realtime_start`, `seasonal_adjustment`, `title`, `units`; provider-dependent. |
| `get_observations` | `series_id` (string, required); `format` (string, required; json); `limit` (integer, optional); `offset` (integer, optional); `observation_start` (string, optional); `observation_end` (string, optional); `units` (string, optional; lin, chg, ch1, pch, pc1, pca, cch, cca, log); `frequency` (string, optional; d, w, bw, m, q, sa, a, wef, weth, wew, wetu, wem, wesu, wesa, bwew, bwem); `vintage_dates` (string, optional) | Read economic series observations | `date`, `realtime_end`, `realtime_start`, `value`; provider-dependent. |
| `get_vintage_dates` | `series_id` (string, required); `format` (string, required; json); `limit` (integer, optional); `offset` (integer, optional); `sort_order` (string, optional; asc, desc) | Read economic series vintage dates | `vintage_dates`, `realtime_start`, `realtime_end`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Pass format="json" explicitly. Distinguish observation dates, publication dates and vintage dates; compare units and frequencies before interpreting changes. No automatic forecasting is included.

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
| research | Research an economic series and distinguish its observations from later revisions. | Discover the actual series ID, pass format=json, then inspect observations and vintage dates independently. Align units, frequency and seasonal adjustment before comparing values or discussing revisions. |
| evidence_brief | A series evidence table with observation, release/vintage context and revision questions. | Series ID  /  Units / frequency / adjustment  /  Observation date  /  Vintage date  /  Value  /  Revision context |

### Companion Skill (Optional)

The [companion Skill](skills/macro-economic-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find a series matching my economic indicator, confirm its units and frequency, then read the period I specify."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_series`, `get_observations`, `get_vintage_dates`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Discover the actual series ID, pass format=json, then inspect observations and vintage dates independently. Align units, frequency and seasonal adjustment before comparing values or discussing revisions.
4. Retain evidence using these columns: Series ID | Units / frequency / adjustment | Observation date | Vintage date | Value | Revision context. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A series evidence table with observation, release/vintage context and revision questions. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Research an economic series and distinguish its observations from later revisions. Discover the actual series ID, pass format=json, then inspect observations and vintage dates independently. Align units, frequency and seasonal adjustment before comparing values or discussing revisions.

### What evidence should I retain?

Series ID | Units / frequency / adjustment | Observation date | Vintage date | Value | Revision context. A series evidence table with observation, release/vintage context and revision questions.

### What are the domain-specific scope limits?

Pass format="json" explicitly. Distinguish observation dates, publication dates and vintage dates; compare units and frequencies before interpreting changes. No automatic forecasting is included.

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
- **Sampling & Data Boundaries:** Pass format="json" explicitly. Distinguish observation dates, publication dates and vintage dates; compare units and frequencies before interpreting changes. No automatic forecasting is included.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

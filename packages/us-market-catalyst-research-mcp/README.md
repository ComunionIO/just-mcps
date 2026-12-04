# us-market-catalyst-research-mcp: Us Market Catalyst Research MCP

MCP server to research US stock analyst rating changes, M&A and FDA calendars, and unusual options activity. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/us-market-catalyst-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/us-market-catalyst-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research US stock analyst rating changes, M&A and FDA calendars, and unusual options activity. The server provides 4 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Choose the relevant FDA-event, merger, options-activity or rating-change operation. Preserve event type, ticker, source and dates, distinguishing planned events from reported outcomes.

A categorized event brief with source dates and unresolved outcome questions.

**Best For / Not For**
- **Best For:** market-event and disclosure researchers.
- **Best For:** Review separate US market-event samples for a supplied research watchlist.
- **Best For:** Compare event timing without combining unlike signals into a prediction score or trading recommendation.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why us-market-catalyst-research-mcp?](#why-us-market-catalyst-research-mcp)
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
    "us-market-catalyst-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/us-market-catalyst-research-mcp"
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

- **Without an API key:** Inspect `list_fda_events` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **List fda events:** use `list_fda_events` as an independent operation; inspect its inputs and available fields below.
- **List merger events:** use `list_merger_events` as an independent operation; inspect its inputs and available fields below.
- **List options activity:** use `list_options_activity` as an independent operation; inspect its inputs and available fields below.
- **Additional record checks:** select the other 1 data tools from Tools Reference when the question needs them.
- **Research method:** Choose the relevant FDA-event, merger, options-activity or rating-change operation. Preserve event type, ticker, source and dates, distinguishing planned events from reported outcomes.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Review separate US market-event samples for a supplied research watchlist."
- "Review only the event categories relevant to my watchlist and show which checks were skipped."
- "Compare event timing without combining unlike signals into a prediction score or trading recommendation."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why us-market-catalyst-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| List fda events | Use `list_fda_events` with  | Keep regulatory-event timing and reported outcomes distinct |
| List merger events | Use `list_merger_events` with  | Check merger-specific event context |
| List options activity | Use `list_options_activity` with  | Inspect activity observations without inferring future returns |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Review separate US market-event samples for a supplied research watchlist. | A categorized event brief with source dates and unresolved outcome questions. |
| Check differences between records | Compare event timing without combining unlike signals into a prediction score or trading recommendation. | Event category  /  Ticker / entity  /  Scheduled / reported date  /  Source  /  Status  /  Open question |
| Plan the next verification | Keep regulatory-event timing and reported outcomes distinct; Check merger-specific event context; Inspect activity observations without inferring future returns | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **7 tools**: 4 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `list_fda_events` | `date` (string, optional); `date_from` (string, optional); `date_to` (string, optional); `importance` (integer, optional); `output` (string, optional); values: `json`; `page` (integer, optional); `page_size` (integer, optional); `tickers` (string, optional); `updated_since` (string, optional) | List fda events | `id`, `companies`, `date`, `drug`, `event_type`, `updated`; provider-dependent. |
| `list_merger_events` | `date` (string, optional); `date_from` (string, optional); `date_to` (string, optional); `importance` (integer, optional); `output` (string, optional); values: `json`; `page` (integer, optional); `page_size` (integer, optional); `tickers` (string, optional); `updated_since` (string, optional) | List merger events | `id`, `acquirer_ticker`, `target_ticker`, `date`, `deal_size`, `deal_status`; provider-dependent. |
| `list_options_activity` | `date` (string, optional); `date_from` (string, optional); `date_to` (string, optional); `importance` (integer, optional); `output` (string, optional); values: `json`; `page` (integer, optional); `page_size` (integer, optional); `tickers` (string, optional); `updated_since` (string, optional) | List options activity | `id`, `ticker`, `date`, `option_symbol`, `strike_price`, `size`, `price`; provider-dependent. |
| `list_rating_changes` | `action` (string, optional); values: `upgrades`, `downgrades`, `initiates`, `maintains`, `reiterates`, `lowers`, `raises`; `analyst_id` (string, optional); `date` (string, optional); `date_from` (string, optional); `date_to` (string, optional); `firm_id` (string, optional); `importance` (integer, optional); `output` (string, optional); values: `json`; `page` (integer, optional); `page_size` (integer, optional); `tickers` (string, optional); `updated_since` (string, optional) | List rating changes | `id`, `ticker`, `date`, `analyst_name`, `rating_current`, `updated`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

FDA events, merger records, unusual options observations and analyst-rating changes are separate data sets. Preserve ticker, event type, dates and update time. Report activity as an observation, leaving its causes and future returns unresolved.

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
| research | Review separate US market-event samples for a supplied research watchlist. | Choose the relevant FDA-event, merger, options-activity or rating-change operation. Preserve event type, ticker, source and dates, distinguishing planned events from reported outcomes. |
| evidence_brief | A categorized event brief with source dates and unresolved outcome questions. | Event category  /  Ticker / entity  /  Scheduled / reported date  /  Source  /  Status  /  Open question |

### Companion Skill (Optional)

The [companion Skill](skills/us-market-catalyst-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Review only the event categories relevant to my watchlist and show which checks were skipped."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `list_fda_events`, `list_merger_events`, `list_options_activity`, `list_rating_changes`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Choose the relevant FDA-event, merger, options-activity or rating-change operation. Preserve event type, ticker, source and dates, distinguishing planned events from reported outcomes.
4. Retain evidence using these columns: Event category | Ticker / entity | Scheduled / reported date | Source | Status | Open question. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A categorized event brief with source dates and unresolved outcome questions. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Review separate US market-event samples for a supplied research watchlist. Choose the relevant FDA-event, merger, options-activity or rating-change operation. Preserve event type, ticker, source and dates, distinguishing planned events from reported outcomes.

### What evidence should I retain?

Event category | Ticker / entity | Scheduled / reported date | Source | Status | Open question. A categorized event brief with source dates and unresolved outcome questions.

### What are the domain-specific scope limits?

FDA events, merger records, unusual options observations and analyst-rating changes are separate data sets. Preserve ticker, event type, dates and update time. Report activity as an observation, leaving its causes and future returns unresolved.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 4 data tools follow current OpenAny pricing. Inspect get_tool_info before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** FDA events, merger records, unusual options observations and analyst-rating changes are separate data sets. Preserve ticker, event type, dates and update time. Report activity as an observation, leaving its causes and future returns unresolved.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

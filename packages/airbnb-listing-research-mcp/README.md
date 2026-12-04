# airbnb-listing-research-mcp: Airbnb Listing Research MCP

MCP server to research available Airbnb search results for supplied travel criteria. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/airbnb-listing-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/airbnb-listing-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research available Airbnb search results for supplied travel criteria. The server provides 1 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Set destination, dates, guest counts and needed filters in the request object. Compare only matching trip contexts, retaining currency and disclosed backup-filter limitations.

A stay-listing comparison with trip assumptions, source links and unresolved price components.

**Best For / Not For**
- **Best For:** accommodation researchers and travel planners.
- **Best For:** Research Airbnb stay-listing samples for a supplied destination and trip context.
- **Best For:** Compare listings only under matching dates and guest counts; separate displayed rates from final booking totals.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why airbnb-listing-research-mcp?](#why-airbnb-listing-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Compatible Fallbacks](#compatible-fallbacks)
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
    "airbnb-listing-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/airbnb-listing-research-mcp"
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

- **Without an API key:** Inspect `search_stays` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search stays:** use `search_stays` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Set destination, dates, guest counts and needed filters in the request object. Compare only matching trip contexts, retaining currency and disclosed backup-filter limitations.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.
- **Client-owned evidence exports:** organize returned records into the domain-specific evidence columns below; CSV/Markdown export uses your client file tools.

## Example Prompts

- "Research Airbnb stay-listing samples for a supplied destination and trip context."
- "Search stays for my destination, dates and guest count; retain the request conditions with every listing."
- "Compare listings only under matching dates and guest counts; separate displayed rates from final booking totals."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why airbnb-listing-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search stays | Use `search_stays` with `request` | Compare accommodation within an explicit trip context |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Research Airbnb stay-listing samples for a supplied destination and trip context. | A stay-listing comparison with trip assumptions, source links and unresolved price components. |
| Check differences between records | Compare listings only under matching dates and guest counts; separate displayed rates from final booking totals. | Listing URL  /  Dates / guests  /  Filters  /  Currency / displayed rate  /  Source date  /  Price gaps |
| Plan the next verification | Compare accommodation within an explicit trip context | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **4 tools**: 1 data tools and 3 free keyless utilities. Each data tool makes one primary request; tools listed in Compatible Fallbacks can make one additional compatible request after a safe uncharged failure. The client decides other calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_stays` | `request` (object, required): `accessibility_features` optional, `adults` optional, `airbnb_domain` optional, `amenities` optional, `bathrooms` optional, `bedrooms` optional, `beds` optional, `check_in_date` optional, `check_out_date` optional, `children` optional, `currency` optional, `guest_favorite` optional, `host_languages` optional, `infants` optional, `instant_book` optional, `luxe` optional, `map_bounds` optional, `max_price` optional, `min_price` optional, `page` optional, `pets` optional, `property_types` optional, `q` optional, `room_type` optional, `self_check_in` optional; `allow_fallback` (optional boolean, default `true`); `max_total_cost_usd` (optional positive USD string) | Search stays | Source-dependent; backup records may include `id`, `title`, `url`, `latitude`, `longitude`, `personCapacity`. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

This package searches stays only. Provide a destination or explicit map bounds; dates, guests, fees and currency affect comparisons. It does not retrieve complete reviews or forecast occupancy or income.

`search_stays.request` requires a non-empty destination `q` or `map_bounds`.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**search_stays**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.accessibility_features` | Optional | string or null |
| `request.adults` | Optional | integer or null |
| `request.airbnb_domain` | Optional | string |
| `request.amenities` | Optional | string or null |
| `request.bathrooms` | Optional | number or null |
| `request.bedrooms` | Optional | integer or null |
| `request.beds` | Optional | integer or null |
| `request.check_in_date` | Optional | string or null |
| `request.check_out_date` | Optional | string or null |
| `request.children` | Optional | integer or null |
| `request.currency` | Optional | string or null |
| `request.guest_favorite` | Optional | boolean |
| `request.host_languages` | Optional | string or null |
| `request.infants` | Optional | integer or null |
| `request.instant_book` | Optional | boolean |
| `request.luxe` | Optional | boolean |
| `request.map_bounds` | Optional | string or null |
| `request.max_price` | Optional | number or null |
| `request.min_price` | Optional | number or null |
| `request.page` | Optional | integer (1–15) |
| `request.pets` | Optional | integer or null |
| `request.property_types` | Optional | string or null |
| `request.q` | Optional | string or null |
| `request.room_type` | Optional | "entire_home", "private_room" or null |
| `request.self_check_in` | Optional | boolean |

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Compatible Fallbacks

A compatible backup is enabled by default for `search_stays`. `get_tool_info` inspects both current contracts and prices. A request makes at most two physical attempts, and switches only after a confirmed safe, uncharged failure. Unknown execution or billing, timeouts, input/authentication errors, and successful empty or partial responses do not switch routes.

| Tool | Supported backup scope |
| --- | --- |
| `search_stays` | Destination-based first-page stays with compatible guest/date/currency fields; map bounds, amenities and unsupported filters prevent fallback. |

For these tools only, `allow_fallback` is an optional boolean (default `true`); `max_total_cost_usd` is an optional positive decimal USD string with at most six decimal places. The default total ceiling is the larger inspected route quote. An existing `max_cost_usd` remains a stricter cap. Set `allow_fallback: false` to use only the primary route.

Backup payload layouts and sampling may differ. The response preserves the original source payload and labels the backup sample. Use the presented sample and its stated scope; do not move cursors between routes or treat a different page as equivalent coverage.

## Built-in Workflow Guides

get_workflow returns instructions for your client; it makes no data or model call. Select language: "en" for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| research | Research Airbnb stay-listing samples for a supplied destination and trip context. | Set destination, dates, guest counts and needed filters in the request object. Compare only matching trip contexts, retaining currency and disclosed backup-filter limitations. |
| evidence_brief | A stay-listing comparison with trip assumptions, source links and unresolved price components. | Listing URL  /  Dates / guests  /  Filters  /  Currency / displayed rate  /  Source date  /  Price gaps |

### Companion Skill (Optional)

The [companion Skill](skills/airbnb-listing-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search stays for my destination, dates and guest count; retain the request conditions with every listing."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_stays`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Set destination, dates, guest counts and needed filters in the request object. Compare only matching trip contexts, retaining currency and disclosed backup-filter limitations.
4. Retain evidence using these columns: Listing URL | Dates / guests | Filters | Currency / displayed rate | Source date | Price gaps. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A stay-listing comparison with trip assumptions, source links and unresolved price components. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Research Airbnb stay-listing samples for a supplied destination and trip context. Set destination, dates, guest counts and needed filters in the request object. Compare only matching trip contexts, retaining currency and disclosed backup-filter limitations.

### What evidence should I retain?

Listing URL | Dates / guests | Filters | Currency / displayed rate | Source date | Price gaps. A stay-listing comparison with trip assumptions, source links and unresolved price components.

### What are the domain-specific scope limits?

This package searches stays only. Provide a destination or explicit map bounds; dates, guests, fees and currency affect comparisons. It does not retrieve complete reviews or forecast occupancy or income.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 1 data tools follow current OpenAny pricing. Inspect get_tool_info before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** This package searches stays only. Provide a destination or explicit map bounds; dates, guests, fees and currency affect comparisons. It does not retrieve complete reviews or forecast occupancy or income.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

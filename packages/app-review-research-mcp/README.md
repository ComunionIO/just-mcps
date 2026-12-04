# app-review-research-mcp: App Store & Google Play Review Research MCP

MCP server for Apple App Store app discovery and App Store / Google Play review samples. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/app-review-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/app-review-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research what users say about an app before writing a product brief or choosing a feature to investigate. Search Apple App Store apps by keyword or developer, confirm the app identity, and request a bounded review sample. For Google Play, supply a known Android package name or supported store URL; this package does not search Google Play.

Search Apple apps by keyword or developer, confirm the numeric app ID, and request one review sample for the chosen storefront. For Google Play, start from a supplied Android package name or supported store URL. Compare themes with separate store identities and sample counts.

A store-separated feedback brief linking reported issues to available reviews, missing context and product hypotheses.

**Best For / Not For**
- **Best For:** product managers and independent app teams.
- **Best For:** Investigate onboarding complaints and feature requests for the iOS and Android apps I identify.
- **Best For:** For my Android package name, request a small sample of one-star English reviews mentioning sync or login. Explain the filters and sample limits before grouping complaints.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why app-review-research-mcp?](#why-app-review-research-mcp)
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
    "app-review-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/app-review-research-mcp"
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

- **Without an API key:** Inspect `search_apps` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search Apple App Store apps:** use `search_apps` as an independent operation; inspect its inputs and available fields below.
- **Read Apple App Store review samples:** use `get_app_store_reviews` as an independent operation; inspect its inputs and available fields below.
- **Read Google Play review samples:** use `get_google_play_reviews` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Search Apple apps by keyword or developer, confirm the numeric app ID, and request one review sample for the chosen storefront. For Google Play, start from a supplied Android package name or supported store URL. Compare themes with separate store identities and sample counts.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Investigate onboarding complaints and feature requests for the iOS and Android apps I identify."
- "Find up to three US iPhone habit-tracker apps. Show their returned IDs and store links before I choose one for a sample of up to 20 reviews."
- "For my Android package name, request a small sample of one-star English reviews mentioning sync or login. Explain the filters and sample limits before grouping complaints."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why app-review-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Correct app identity | Apple search followed by explicit numeric-ID confirmation | Avoid analyzing a similarly named app |
| Targeted user feedback | Store-specific review tools and supported Google Play filters | Investigate onboarding, sync or login complaints |
| Comparable competitor evidence | Separate app/store identifiers, filters and sample counts | See coverage differences without a misleading merged score |
| Research without store sessions | One OpenAny key; no personal Apple/Google cookies | Keep research inside the current MCP client |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Apple competitor shortlist | Search a topic or developer in a chosen storefront; confirm app IDs | Candidate table with available metadata and store links |
| Complaint investigation | Read a chosen app sample with supported Google Play filters where relevant | Issue clusters linked to reviews and missing context |
| Feature opportunity brief | Compare supplied apps with store-separated evidence | Product hypotheses, counterexamples and validation questions |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_apps` | `request` (object, required) | Search Apple App Store apps | `description`, `id`, `link`, `price`, `rating`, `title`, `version`; provider-dependent. |
| `get_app_store_reviews` | `app_id` (string, required); `country` (string, optional); `cursor` (string, optional); `limit` (integer, optional, 1–100); `max_cost_usd` (string, optional) | Read Apple App Store review samples | Original API response; business fields and completeness are provider-dependent. |
| `get_google_play_reviews` | `app_id` (string, required); `limit` (integer, optional, 1–100); `rating` (integer, optional); `sort_by` (string, optional); `languages` (array, optional); `keywords` (array, optional); `max_cost_usd` (string, optional) | Read Google Play review samples | `author`, `createdUtc`, `id`, `rating`, `text`, `version`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Apple app search takes a request object. Google Play review reads require a supplied Android package ID or supported store URL; this package has no Google Play discovery tool. Do not combine store ratings.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**search_apps**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.category_id` | Optional | integer (1–2147483647) or null |
| `request.country` | Optional | string; ^[a-zA-Z]{2}$ |
| `request.device` | Optional | "mobile", "tablet", "desktop" |
| `request.disallow_explicit` | Optional | boolean |
| `request.lang` | Optional | string; ^[a-zA-Z]{2,3}-[a-zA-Z]{2}$ |
| `request.num` | Optional | integer (1–200) |
| `request.property` | Optional | "developer" or null |
| `request.term` | Required within parent | string (length 1–2048) |

#### Minimal Tool Arguments

These are example arguments for `search_apps`; they were not sent as business requests.

```json
{
  "request": {
    "term": "habit tracker",
    "country": "us",
    "device": "mobile",
    "num": 3
  }
}
```

All Apple search fields belong inside `request`. Set `property: "developer"` for developer-name matching. Use numeric Apple app IDs without the URL's `id` prefix, and Android package names or supported Google Play URLs for the other review tool. Both review `limit` values are 1–100; neither exposes review-date filters. Google Play's documented rating range is 1–5 and sorting values are `mostRelevant`, `newest` or `rating`; inspect `get_tool_info` for current constraints. `max_cost_usd` is available on the review tools, not Apple search.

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
| research | Investigate onboarding complaints and feature requests for the iOS and Android apps I identify. | Search Apple apps by keyword or developer, confirm the numeric app ID, and request one review sample for the chosen storefront. For Google Play, start from a supplied Android package name or supported store URL. Compare themes with separate store identities and sample counts. |
| evidence_brief | A store-separated feedback brief linking reported issues to available reviews, missing context and product hypotheses. | Store / app identifier  /  Storefront / filters  /  Review evidence  /  Available date / version  /  Issue or request  /  Missing context |

### Companion Skill (Optional)

The [companion Skill](skills/app-review-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find up to three US iPhone habit-tracker apps. Show their returned IDs and store links before I choose one for a sample of up to 20 reviews."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_apps`, `get_app_store_reviews`, `get_google_play_reviews`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search Apple apps by keyword or developer, confirm the numeric app ID, and request one review sample for the chosen storefront. For Google Play, start from a supplied Android package name or supported store URL. Compare themes with separate store identities and sample counts.
4. Retain evidence using these columns: Store / app identifier | Storefront / filters | Review evidence | Available date / version | Issue or request | Missing context. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A store-separated feedback brief linking reported issues to available reviews, missing context and product hypotheses. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Investigate onboarding complaints and feature requests for the iOS and Android apps I identify. Search Apple apps by keyword or developer, confirm the numeric app ID, and request one review sample for the chosen storefront. For Google Play, start from a supplied Android package name or supported store URL. Compare themes with separate store identities and sample counts.

### What evidence should I retain?

Store / app identifier | Storefront / filters | Review evidence | Available date / version | Issue or request | Missing context. A store-separated feedback brief linking reported issues to available reviews, missing context and product hypotheses.

### What are the domain-specific scope limits?

Apple-only app discovery; Apple reviews accept a cursor, while Google Play reviews do not. Neither review tool exposes date, app-version or device filtering. Similar titles do not establish that an iOS and Android app are the same product; samples do not establish total demand or defect rates.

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
- **Sampling & Data Boundaries:** Apple app search takes a request object. Google Play review reads require a supplied Android package ID or supported store URL; this package has no Google Play discovery tool. Do not combine store ratings.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

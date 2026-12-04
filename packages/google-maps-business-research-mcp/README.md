# google-maps-business-research-mcp: Google Maps Business Research MCP

MCP server to research Google Maps business listings and available place details for local-market briefs. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/google-maps-business-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/google-maps-business-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research Google Maps business listings and available place details for local-market briefs. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Choose a city, query and language, inspect listing identifiers, and keep the simple listing search separate from the two advanced one-task requests. Advanced requests use a one-element array with keyword, language_code and location_name.

A local-business shortlist with public contact fields, source links and coverage notes.

**Best For / Not For**
- **Best For:** local-market researchers and sales analysts.
- **Best For:** Research public coffee-shop listings in a specified city.
- **Best For:** Compare the supplied listings using the same geography; do not present the sample as a complete business directory.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why google-maps-business-research-mcp?](#why-google-maps-business-research-mcp)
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
    "google-maps-business-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/google-maps-business-research-mcp"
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

- **Search Google Maps business listings:** use `search_businesses` as an independent operation; inspect its inputs and available fields below.
- **Read Google business information for one task:** use `get_business_info` as an independent operation; inspect its inputs and available fields below.
- **Read Google Maps search results for one task:** use `search_map_results` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Choose a city, query and language, inspect listing identifiers, and keep the simple listing search separate from the two advanced one-task requests. Advanced requests use a one-element array with keyword, language_code and location_name.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research public coffee-shop listings in a specified city."
- "Find a bounded sample of coffee shops in my city and retain the returned place identifiers and available websites."
- "Compare the supplied listings using the same geography; do not present the sample as a complete business directory."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why google-maps-business-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search Google Maps business listings | Use `search_businesses` with `query` | Find candidate businesses in the intended geography |
| Read Google business information for one task | Use `get_business_info` with `request` | Inspect one explicit business-information task |
| Read Google Maps search results for one task | Use `search_map_results` with `request` | Cross-check map-result context before building a shortlist |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Research public coffee-shop listings in a specified city. | A local-business shortlist with public contact fields, source links and coverage notes. |
| Check differences between records | Compare the supplied listings using the same geography; do not present the sample as a complete business directory. | Place ID / source  /  Location  /  Public website / contact when returned  /  Rating context  /  Coverage |
| Plan the next verification | Find candidate businesses in the intended geography; Inspect one explicit business-information task; Cross-check map-result context before building a shortlist | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_businesses` | `query` (string, required); `country` (string, optional); `language` (string, optional); `max_results` (integer, optional); `page` (integer, optional); `location` (object, optional) | Search Google Maps business listings | `address`, `cid`, `description`, `name`, `phone`, `place_id`, `rating`, `website`; provider-dependent. |
| `get_business_info` | `request` (array, required) | Read Google business information for one task | Original API response; business fields and completeness are provider-dependent. |
| `search_map_results` | `request` (array, required) | Read Google Maps search results for one task | `address`, `cid`, `phone`, `place_id`, `rating`, `title`, `url`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

The two advanced tools accept one-element request arrays with keyword, language_code and location_name. Listings are samples, not a complete local-business database; no private operating data is returned.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**get_business_info** — `request` array item count: 1–1

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request[].keyword` | Required within parent | string |
| `request[].language_code` | Required within parent | string |
| `request[].location_code` | Optional | integer |
| `request[].location_name` | Required within parent | string |

**search_map_results** — `request` array item count: 1–1

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request[].depth` | Optional | integer / null (…–700) |
| `request[].keyword` | Required within parent | string |
| `request[].language_code` | Required within parent | string |
| `request[].location_code` | Optional | integer |
| `request[].location_name` | Required within parent | string |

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
| research | Research public coffee-shop listings in a specified city. | Choose a city, query and language, inspect listing identifiers, and keep the simple listing search separate from the two advanced one-task requests. Advanced requests use a one-element array with keyword, language_code and location_name. |
| evidence_brief | A local-business shortlist with public contact fields, source links and coverage notes. | Place ID / source  /  Location  /  Public website / contact when returned  /  Rating context  /  Coverage |

### Companion Skill (Optional)

The [companion Skill](skills/google-maps-business-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find a bounded sample of coffee shops in my city and retain the returned place identifiers and available websites."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_businesses`, `get_business_info`, `search_map_results`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Choose a city, query and language, inspect listing identifiers, and keep the simple listing search separate from the two advanced one-task requests. Advanced requests use a one-element array with keyword, language_code and location_name.
4. Retain evidence using these columns: Place ID / source | Location | Public website / contact when returned | Rating context | Coverage. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A local-business shortlist with public contact fields, source links and coverage notes. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Research public coffee-shop listings in a specified city. Choose a city, query and language, inspect listing identifiers, and keep the simple listing search separate from the two advanced one-task requests. Advanced requests use a one-element array with keyword, language_code and location_name.

### What evidence should I retain?

Place ID / source | Location | Public website / contact when returned | Rating context | Coverage. A local-business shortlist with public contact fields, source links and coverage notes.

### What are the domain-specific scope limits?

The two advanced tools accept one-element request arrays with keyword, language_code and location_name. Listings are samples, not a complete local-business database; no private operating data is returned.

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
- **Sampling & Data Boundaries:** The two advanced tools accept one-element request arrays with keyword, language_code and location_name. Listings are samples, not a complete local-business database; no private operating data is returned.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

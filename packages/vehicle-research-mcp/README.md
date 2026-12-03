# vehicle-research-mcp: Vehicle Research MCP

MCP server to research used-car listings, decode VIN data and search auto-parts catalogues with separate evidence for each task. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/vehicle-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/vehicle-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research used-car listings, decode VIN data and search auto-parts catalogues with separate evidence for each task. The server provides 5 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

**Best For / Not For**

- **Best For:** sourced comparisons within the supported platform and task scope.
- **Best For:** turning available records into an evidence table and research brief in Claude, Cursor or another MCP client.
- **Best For:** analyzing supplied outputs without additional data calls.
- **Not For:** account automation, publishing, purchases or hidden multi-request workflows.
- **Not For:** complete population statistics or claims unsupported by the collected sample.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why vehicle-research-mcp?](#why-vehicle-research-mcp)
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
    "vehicle-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/vehicle-research-mcp"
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

- **Without an API key:** Inspect `search_vehicles` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- 5 atomic tools for the operations listed below.
- Current parameters and prices available through `get_tool_info`.
- Two English/Chinese workflow guides for research and evidence briefs.
- A packaged optional companion Skill using the same guide texts.
- Client-controlled pagination, comparisons and supported CSV/Markdown exports.
- Broader capability discovery through the OpenAny catalog.

## Example Prompts

- "Use the research guide to plan a sourced vehicle research task. Inspect prices before collecting a small sample."
- "Compare the records returned by the relevant tools; keep identifiers, dates and missing values."
- "Turn the collected sample into an evidence brief. Separate observations from hypotheses."
- "Use only the results I provide. Make no new data calls; organize them into a comparison table."

## Why vehicle-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Focused scope | Read-only tools for one research domain | A small, inspectable tool set |
| Spending control | Read current pricing before individual requests | Explicit decisions about each paid call |
| Evidence quality | Preserve source records and sample limits | Reviewable comparisons and briefs |
| Flexible reporting | Your client performs analysis and writing | Use your chosen model and file tools |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Source collection | Select the relevant tools and request a bounded sample | Linked evidence table |
| Comparative research | Compare matching records and their scope | Comparison table with missing fields |
| Evidence brief | Load `evidence_brief` and analyze existing outputs | Markdown brief and next questions |

## Tools Reference

The server exposes **8 tools**: 5 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_vehicles` | `body_style` (string, optional); `clean_title` (boolean, optional); `condition` (string, optional; used, new, certified); `drive_type` (string, optional); `exterior_color` (string, optional); `fuel` (string, optional); `make` (string, optional); `max_mileage` (integer, optional); `max_price` (integer, optional); `max_year` (integer, optional); `min_price` (integer, optional); `min_year` (integer, optional); `model` (string, optional); `no_accidents` (boolean, optional); `one_owner` (boolean, optional); `output` (string, optional; json); `page` (integer, optional); `radius` (string, optional; 0, 10, 25, 50, 75, 100, 200, 300, 500); `seller_type` (string, optional; dealer, private); `sort` (string, optional; relevance, price_asc, price_desc, mileage_asc, year_desc, year_asc, newest, distance); `transmission` (string, optional); `zip` (string, optional) | Search vehicles | `id`, `make`, `model`, `year`, `price`; fields and completeness are provider-dependent. |
| `get_vehicle` | `id` (string, optional); `latest` (boolean, optional); `make` (string, optional); `output` (string, optional; json); `url` (string, optional); `zip` (string, optional) | Get vehicle | `id`, `make`, `model`, `vin`, `url`; fields and completeness are provider-dependent. |
| `decode_vin` | `format` (string, required; json); `modelyear` (integer, optional); `vin` (string, required) | Decode vin | `Variable`, `VariableId`; fields and completeness are provider-dependent. |
| `list_vehicle_models` | `format` (string, required; json); `make_id` (integer, required); `modelyear` (integer, required); `vehicle_type` (string, required) | List vehicle models | `Make_ID`, `Model_ID`, `Model_Name`, `VehicleTypeName`; fields and completeness are provider-dependent. |
| `search_parts` | `facet` (string, optional); `output` (string, optional; json); `query` (string, required) | Search parts | `id`, `brand`, `name`, `url`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Vehicle listing searches, an exact or explicitly latest vehicle listing, VIN decoding, model directories and parts searches are separate operations. Preserve market, model year, trim and units. VIN metadata is not ownership/accident verification, and a parts search does not establish vehicle fitment.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Built-in Workflow Guides

`get_workflow` returns instructions and templates for your client. It makes no data or model call and does not itself generate a report.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `research` | Planning and collecting a scoped sample | Call selection, identifier checks and an evidence-table template |
| `evidence_brief` | Reporting from collected or supplied records | Sourced findings, gaps and next questions |

### Companion Skill (Optional)

The [companion Skill](skills/vehicle-research/SKILL.md) contains the same bilingual guides. Install that directory only if your client supports Skills. The MCP guides remain usable independently.

## End-to-End Example

**Prompt:** "Research my supplied vehicle research question using one small sample per relevant tool. Return a comparison table and an evidence brief."

**How the Agent Executes:**

1. Load `research` with `language: "en"` and clarify the question, identifiers and budget.
2. Inspect `get_tool_info` for each selected data tool.
3. Make the approved individual calls. Reuse identifiers only after inspecting the actual returned records.
4. Preserve sources and missing fields, then load `evidence_brief` to summarize observations and hypotheses.
5. Write Markdown or CSV locally if the client provides file tools.

## FAQ

### How much does vehicle-research-mcp cost?

The Apache-2.0 package is free to use. The 3 utility tools are free and keyless; the 5 data tools follow current OpenAny API pricing. Inspect `get_tool_info` before calling. Your client's model costs are separate.

### Does it work with Cursor, Claude Desktop and Claude Code?

Yes, it uses standard local `stdio` MCP. The JSON above applies to hosts using `mcpServers`; other clients register the same launch command through their own settings.

### Can I try it without an API key?

Yes. Use the three utility tools to read parameters, guides and capability candidates. Data requests require `OPENANY_API_KEY`.

### Does the MCP write the final report?

Your client agent writes the report. `get_workflow` supplies instructions and a template; data tools supply the evidence.

### Does it paginate or retry automatically?

No. The client selects each subsequent page, and uncertain requests are not replayed automatically. Keep cursors within their original operation and query context.

### What if I need another capability?

Use `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/). Discovery does not automatically execute or install another service.

### How should I handle timeouts?

Keep the request ID and check the original outcome before another call. A missing final response does not prove that the request was uncharged.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Input or credential rejection before dispatch | No | After correcting the input |
| **Succeeded** | Returned business data | According to the selected API's billing rule | Do not resubmit the same request |
| **Uncertain / Timeout** | Final result was not received | Unknown | Check the original request first |

## Scope, Data & Billing Notes

- **Execution & Billing:** Each call is inspected and executed separately. Empty results may incur a charge when the selected rule applies.
- **Sampling & Data Boundaries:** Vehicle listing searches, an exact or explicitly latest vehicle listing, VIN decoding, model directories and parts searches are separate operations. Preserve market, model year, trim and units. VIN metadata is not ownership/accident verification, and a parts search does not establish vehicle fitment.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

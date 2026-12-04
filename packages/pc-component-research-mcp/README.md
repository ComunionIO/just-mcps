# pc-component-research-mcp: PC Component Research MCP

MCP server to research PC component listings and available specification information. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/pc-component-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/pc-component-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research PC component listings and available specification information. The server provides 2 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Select a supported component category and country, then inspect exact component IDs. Preserve sockets, units and source dates; report absent specification, seller-price or history sections as unavailable.

A component shortlist with source-backed specifications and compatibility questions.

**Best For / Not For**
- **Best For:** PC-component researchers.
- **Best For:** Research PC component records within a supplied category and country.
- **Best For:** Do not treat a compatibility filter or component record as full-system validation.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why pc-component-research-mcp?](#why-pc-component-research-mcp)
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
    "pc-component-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/pc-component-research-mcp"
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

- **Without an API key:** Inspect `search_components` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search components:** use `search_components` as an independent operation; inspect its inputs and available fields below.
- **Get component:** use `get_component` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Select a supported component category and country, then inspect exact component IDs. Preserve sockets, units and source dates; report absent specification, seller-price or history sections as unavailable.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.

## Example Prompts

- "Research PC component records within a supplied category and country."
- "Search my component category and country, then compare only selected IDs and returned fields."
- "Do not treat a compatibility filter or component record as full-system validation."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why pc-component-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search components | Use `search_components` with `category` | Find category-specific component candidates |
| Get component | Use `get_component` with `id` | Check returned details without filling absent price/specification sections |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Research PC component records within a supplied category and country. | A component shortlist with source-backed specifications and compatibility questions. |
| Check differences between records | Do not treat a compatibility filter or component record as full-system validation. | Component ID  /  Country / category  /  Socket / units  /  Available price / date  /  Missing sections |
| Plan the next verification | Find category-specific component candidates; Check returned details without filling absent price/specification sections | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **5 tools**: 2 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_components` | `category` (string, required; cpu, cpu-cooler, motherboard, memory, internal-hard-drive, video-card, case, power-supply, os, monitor, sound-card, wired-network-card, wireless-network-card, headphones, keyboard, mouse, speakers, webcam, case-accessory, case-fan, fan-controller, thermal-paste, external-hard-drive, optical-drive, ups); `compatible_only` (string, optional; false); `country` (string, optional; us, au, at, be, ca, cz, dk, fi, fr, de, hu, ie, it, nl, nz, no, pl, pt, ro, sa, sk, es, se, uk); `filter_m` (string, optional); `output` (string, optional; json); `page` (integer, optional); `price_max` (string, optional); `price_min` (string, optional); `query` (string, optional); `sort` (string, optional) | Search components | `id`, `name`, `url`, `specs`; fields and completeness are provider-dependent. |
| `get_component` | `country` (string, optional; us, au, at, be, ca, cz, dk, fi, fr, de, hu, ie, it, nl, nz, no, pl, pt, ro, sa, sk, es, se, uk); `history_days` (string, optional; 30, 90, 180, 365, 730); `id` (string, required); `output` (string, optional; json) | Get component | `id`, `name`, `url`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Read component listings and a supplied component ID with country context. A compatibility filter is not a full build validation; preserve sockets, units, prices and dates. No purchase or guaranteed system compatibility.

Some component pages return identity and rating metadata with no specification, seller-price or history rows. Report those sections as unavailable rather than inferring values.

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
| research | Research PC component records within a supplied category and country. | Select a supported component category and country, then inspect exact component IDs. Preserve sockets, units and source dates; report absent specification, seller-price or history sections as unavailable. |
| evidence_brief | A component shortlist with source-backed specifications and compatibility questions. | Component ID  /  Country / category  /  Socket / units  /  Available price / date  /  Missing sections |

### Companion Skill (Optional)

The [companion Skill](skills/pc-component-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search my component category and country, then compare only selected IDs and returned fields."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_components`, `get_component`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Select a supported component category and country, then inspect exact component IDs. Preserve sockets, units and source dates; report absent specification, seller-price or history sections as unavailable.
4. Retain evidence using these columns: Component ID | Country / category | Socket / units | Available price / date | Missing sections. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A component shortlist with source-backed specifications and compatibility questions. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Research PC component records within a supplied category and country. Select a supported component category and country, then inspect exact component IDs. Preserve sockets, units and source dates; report absent specification, seller-price or history sections as unavailable.

### What evidence should I retain?

Component ID | Country / category | Socket / units | Available price / date | Missing sections. A component shortlist with source-backed specifications and compatibility questions.

### What are the domain-specific scope limits?

Read component listings and a supplied component ID with country context. A compatibility filter is not a full build validation; preserve sockets, units, prices and dates. No purchase or guaranteed system compatibility.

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
- **Sampling & Data Boundaries:** Read component listings and a supplied component ID with country context. A compatibility filter is not a full build validation; preserve sockets, units, prices and dates. No purchase or guaranteed system compatibility.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

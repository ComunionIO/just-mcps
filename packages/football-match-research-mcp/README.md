# football-match-research-mcp: Football Match Research MCP

MCP server to research football fixtures and available team or match statistics. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/football-match-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/football-match-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research football fixtures and available team or match statistics. The server provides 2 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Confirm source-specific league and team IDs, select season/status context and preserve timezone. Do not assume IDs match across the two operations.

A fixture/match brief with competition, status and source context.

**Best For / Not For**
- **Best For:** sports editors and football-data researchers.
- **Best For:** Research league fixtures and a known team's match records.
- **Best For:** Keep scheduled, finished and missing results distinct; do not infer scores.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why football-match-research-mcp?](#why-football-match-research-mcp)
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
    "football-match-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/football-match-research-mcp"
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

- **Without an API key:** Inspect `get_league_fixtures` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Get league fixtures:** use `get_league_fixtures` as an independent operation; inspect its inputs and available fields below.
- **Get team matches:** use `get_team_matches` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Confirm source-specific league and team IDs, select season/status context and preserve timezone. Do not assume IDs match across the two operations.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.

## Example Prompts

- "Research league fixtures and a known team's match records."
- "Read fixtures for my league and season, then inspect the known team ID I supply separately."
- "Keep scheduled, finished and missing results distinct; do not infer scores."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why football-match-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Get league fixtures | Use `get_league_fixtures` with `league_id` | Read fixtures for the intended competition |
| Get team matches | Use `get_team_matches` with `team_id` | Inspect a known team without guessing cross-source IDs |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Research league fixtures and a known team's match records. | A fixture/match brief with competition, status and source context. |
| Check differences between records | Keep scheduled, finished and missing results distinct; do not infer scores. | League / team ID  /  Season  /  Match reference  /  Timezone / time  /  Status  /  Source |
| Plan the next verification | Read fixtures for the intended competition; Inspect a known team without guessing cross-source IDs | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **5 tools**: 2 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_league_fixtures` | `league_id` (integer, required); `output` (string, optional; json); `round` (string, optional); `season` (string, optional); `status` (string, optional; all, finished, upcoming); `team_id` (string, optional) | Get league fixtures | `match_id`, `home`, `away`, `time`; fields and completeness are provider-dependent. |
| `get_team_matches` | `direction` (string, optional; last, next); `output` (string, optional; json); `page` (integer, optional); `team_id` (string, required) | Get team matches | `id`, `home_team`, `away_team`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

League fixtures and a known team's matches use separate source IDs. Preserve competition, season, team, status and timezone; no odds, betting or inferred match results.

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
| research | Research league fixtures and a known team's match records. | Confirm source-specific league and team IDs, select season/status context and preserve timezone. Do not assume IDs match across the two operations. |
| evidence_brief | A fixture/match brief with competition, status and source context. | League / team ID  /  Season  /  Match reference  /  Timezone / time  /  Status  /  Source |

### Companion Skill (Optional)

The [companion Skill](skills/football-match-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Read fixtures for my league and season, then inspect the known team ID I supply separately."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `get_league_fixtures`, `get_team_matches`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Confirm source-specific league and team IDs, select season/status context and preserve timezone. Do not assume IDs match across the two operations.
4. Retain evidence using these columns: League / team ID | Season | Match reference | Timezone / time | Status | Source. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A fixture/match brief with competition, status and source context. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Research league fixtures and a known team's match records. Confirm source-specific league and team IDs, select season/status context and preserve timezone. Do not assume IDs match across the two operations.

### What evidence should I retain?

League / team ID | Season | Match reference | Timezone / time | Status | Source. A fixture/match brief with competition, status and source context.

### What are the domain-specific scope limits?

League fixtures and a known team's matches use separate source IDs. Preserve competition, season, team, status and timezone; no odds, betting or inferred match results.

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
- **Sampling & Data Boundaries:** League fixtures and a known team's matches use separate source IDs. Preserve competition, season, team, status and timezone; no odds, betting or inferred match results.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

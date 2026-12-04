# chess-game-research-mcp: Chess Game Research MCP

MCP server to research chess player records and available games with PGN data. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/chess-game-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/chess-game-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research chess player records and available games with PGN data. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Use site plus username for player identity and the accepted time controls/date fields for game samples. Treat tournament IDs as source-specific and preserve PGN availability.

A sourced game-study table with time-control and rating-pool context.

**Best For / Not For**
- **Best For:** chess researchers and study editors.
- **Best For:** Research a known player's game records and available PGN data.
- **Best For:** Do not present records as engine analysis or a verified assessment of playing strength.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why chess-game-research-mcp?](#why-chess-game-research-mcp)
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
    "chess-game-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/chess-game-research-mcp"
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

- **Without an API key:** Inspect `get_player` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Get player:** use `get_player` as an independent operation; inspect its inputs and available fields below.
- **Get player games:** use `get_player_games` as an independent operation; inspect its inputs and available fields below.
- **Get tournament:** use `get_tournament` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Use site plus username for player identity and the accepted time controls/date fields for game samples. Treat tournament IDs as source-specific and preserve PGN availability.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research a known player's game records and available PGN data."
- "Review my supplied player and site for the time range I specify, preserving available PGN references."
- "Do not present records as engine analysis or a verified assessment of playing strength."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why chess-game-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Get player | Use `get_player` with `username` | Confirm a player on the correct site |
| Get player games | Use `get_player_games` with `username` | Collect games under explicit time-control context |
| Get tournament | Use `get_tournament` with `tournament` | Keep tournament records tied to source identity |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Research a known player's game records and available PGN data. | A sourced game-study table with time-control and rating-pool context. |
| Check differences between records | Do not present records as engine analysis or a verified assessment of playing strength. | Site / username  /  Game / tournament ID  /  Date  /  Time control / rating pool  /  PGN available  /  Source |
| Plan the next verification | Confirm a player on the correct site; Collect games under explicit time-control context; Keep tournament records tied to source identity | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_player` | `output` (string, optional; json); `site` (string, optional; chesscom, lichess); `username` (string, required) | Get player | `username`, `player_id`, `ratings`, `url`; fields and completeness are provider-dependent. |
| `get_player_games` | `after` (string, optional); `analysed` (string, optional; true, false); `clocks` (boolean, optional); `color` (string, optional; white, black); `eco` (string, optional); `from` (string, optional); `limit` (integer, optional); `month` (string, optional); `ongoing` (string, optional; true, false); `opening` (string, optional); `opponent` (string, optional); `output` (string, optional; json); `perf` (string, optional); `rated` (boolean, optional); `result` (string, optional; win, loss, draw); `since` (string, optional); `site` (string, optional; chesscom, lichess); `sort` (string, optional; newest, oldest); `time_class` (string, optional; bullet, blitz, rapid, daily, classical); `to` (string, optional); `until` (string, optional); `username` (string, required) | Get player games | `id`, `pgn`, `white`, `black`; fields and completeness are provider-dependent. |
| `get_tournament` | `groups` (integer, optional); `output` (string, optional; json); `page` (integer, optional); `round` (integer, optional); `site` (string, optional; chesscom, lichess); `tournament` (string, required) | Get tournament | `id`, `name`, `players`, `url`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Known player profiles, supplied-player game samples and tournament details use source-specific IDs. Preserve site, time control, rating pool, dates and PGN availability; no engine analysis, live play or account actions.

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
| research | Research a known player's game records and available PGN data. | Use site plus username for player identity and the accepted time controls/date fields for game samples. Treat tournament IDs as source-specific and preserve PGN availability. |
| evidence_brief | A sourced game-study table with time-control and rating-pool context. | Site / username  /  Game / tournament ID  /  Date  /  Time control / rating pool  /  PGN available  /  Source |

### Companion Skill (Optional)

The [companion Skill](skills/chess-game-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Review my supplied player and site for the time range I specify, preserving available PGN references."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `get_player`, `get_player_games`, `get_tournament`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Use site plus username for player identity and the accepted time controls/date fields for game samples. Treat tournament IDs as source-specific and preserve PGN availability.
4. Retain evidence using these columns: Site / username | Game / tournament ID | Date | Time control / rating pool | PGN available | Source. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A sourced game-study table with time-control and rating-pool context. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Research a known player's game records and available PGN data. Use site plus username for player identity and the accepted time controls/date fields for game samples. Treat tournament IDs as source-specific and preserve PGN availability.

### What evidence should I retain?

Site / username | Game / tournament ID | Date | Time control / rating pool | PGN available | Source. A sourced game-study table with time-control and rating-pool context.

### What are the domain-specific scope limits?

Known player profiles, supplied-player game samples and tournament details use source-specific IDs. Preserve site, time control, rating pool, dates and PGN availability; no engine analysis, live play or account actions.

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
- **Sampling & Data Boundaries:** Known player profiles, supplied-player game samples and tournament details use source-specific IDs. Preserve site, time control, rating pool, dates and PGN availability; no engine analysis, live play or account actions.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

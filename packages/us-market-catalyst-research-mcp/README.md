# US Stock Catalysts MCP Server: Analyst Ratings, M&A, FDA Calendars & Options Activity

**US Stock Catalysts MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: list US stock analyst rating changes, merger and FDA events and unusual options activity. Install with `npx -y @openanysi/us-market-catalyst-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/us-market-catalyst-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/us-market-catalyst-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research US stock analyst rating changes, M&A and FDA calendars, and unusual options activity.

Designed for market-event and disclosure researchers, it supplies evidence your agent can turn into a categorized event brief with source dates and unresolved outcome questions.

**Best For / Not For**

- **Best For:** List fda events to keep regulatory-event timing and reported outcomes distinct.
- **Best For:** List merger events to check merger-specific event context.
- **Best For:** List options activity to inspect activity observations without inferring future returns.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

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
- [Related MCP Servers](#related-mcp-servers)
- [Development](#development)
- [About OpenAny](#about-openany)
- [Contact Us](#contact-us)
- [License](#license)

## Quick Start

### Prerequisites

- Node.js 22+ and a client supporting local `stdio` MCP servers.
- An OpenAny API key for data tools: [API Keys](https://openany.si/dashboard/?page=api-keys), [setup guide](https://openany.si/setup.md), [usage and costs](https://openany.si/dashboard/?page=usage).
- Utility tools work without a key.

### Configure Your Client

[<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Desktop](https://modelcontextprotocol.io/docs/develop/connect-local-servers) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cursor.svg" width="20" height="20" alt=""> Cursor](https://cursor.com/docs/context/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/windsurf.svg" width="20" height="20" alt=""> Windsurf](https://docs.windsurf.com/windsurf/cascade/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cline.svg" width="20" height="20" alt=""> Cline](https://docs.cline.bot/mcp/mcp-overview) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Code](https://code.claude.com/docs/en/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openai.svg" width="20" height="20" alt=""> Codex](https://developers.openai.com/codex/mcp/)

**Run with npx (no global installation required):**

```bash
npx -y @openanysi/us-market-catalyst-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "us-market-catalyst-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/us-market-catalyst-research-mcp"],
      "env": {"OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"}
    }
  }
}
```

**API key:** Data tools require `OPENANY_API_KEY`; omit `env` for keyless utilities. Keep real keys in private client settings or environment variables, never in chat or public repositories.

**Client-specific setup**

- **Claude Desktop:** Open **Settings → Developer → Edit Config**, merge the JSON above, then restart Claude Desktop.
- **Cursor:** Merge the JSON into your private `~/.cursor/mcp.json`, then refresh the MCP server list.
- **Windsurf:** Open MCP settings and add a local `stdio` server using the `command`, `args` and private `env` above.
- **Cline:** Open **MCP Servers → Configure → Configure MCP Servers** and merge the JSON above.

**Claude Code**

```bash
claude mcp add --transport stdio us-market-catalyst-research-mcp -- npx -y @openanysi/us-market-catalyst-research-mcp
```

**Codex**

```bash
codex mcp add us-market-catalyst-research-mcp -- npx -y @openanysi/us-market-catalyst-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `list_fda_events` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **List fda events:** use `list_fda_events` as an independent operation; inspect its inputs and available fields below.
- **List merger events:** use `list_merger_events` as an independent operation; inspect its inputs and available fields below.
- **List options activity:** use `list_options_activity` as an independent operation; inspect its inputs and available fields below.
- **Additional record checks:** select the other 1 data tools from Tools Reference when the question needs them.
- **Comparable evidence:** retain Event category; Ticker / entity; Scheduled / reported date; mark missing fields unknown.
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
| List fda events | Use `list_fda_events` with | Keep regulatory-event timing and reported outcomes distinct |
| List merger events | Use `list_merger_events` with | Check merger-specific event context |
| List options activity | Use `list_options_activity` with | Inspect activity observations without inferring future returns |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| List fda events | Choose `list_fda_events` with the identifiers and inputs required by its current contract. | Sourced evidence to help keep regulatory-event timing and reported outcomes distinct. |
| List merger events | Choose `list_merger_events` with the identifiers and inputs required by its current contract. | Sourced evidence to help check merger-specific event context. |
| Us Market Catalyst brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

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

`get_workflow` returns instructions for your client without calling data tools or a model. Select `language: "en"` for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `research` | Planning us market catalyst research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected us market catalyst research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/us-market-catalyst-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Review only the event categories relevant to my watchlist and show which checks were skipped."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `list_fda_events`, `list_merger_events`, `list_options_activity`, `list_rating_changes`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Choose the relevant FDA-event, merger, options-activity or rating-change operation. Preserve event type, ticker, source and dates, distinguishing planned events from reported outcomes.
4. Retain evidence using these columns: Event category | Ticker / entity | Scheduled / reported date | Source | Status | Open question. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`list_fda_events` requires a deliberate choice of the supported inputs; `list_merger_events` requires a deliberate choice of the supported inputs; `list_options_activity` requires a deliberate choice of the supported inputs. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Event category; Ticker / entity; Scheduled / reported date before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

FDA events, merger records, unusual options observations and analyst-rating changes are separate data sets. Preserve ticker, event type, dates and update time. Report activity as an observation, leaving its causes and future returns unresolved.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 4 data tools follow current OpenAny pricing. Inspect `get_tool_info` before calling. Client model costs are separate.

### Do I need a platform account or browser cookies?

Data calls use `OPENANY_API_KEY`. The MCP configuration does not require a personal platform account or browser cookies, and does not grant access to unprovided private account data.

### Which clients work, and what can I try without a key?

Use a standard local `stdio` MCP client. The configuration JSON applies to hosts using `mcpServers`; other clients register the same command. Without a key, inspect tools, read guides and discover related capabilities.

### Can I treat missing fields as zero or infer complete coverage?

No. Preserve object identity, source, filters and sample scope. Mark missing values unknown; the returned sample does not represent uncollected records.

### Who writes the report and exports files?

Your client agent analyzes and writes; Markdown/CSV export requires its file tools. The MCP returns data and guides rather than generating a report. Discover missing capabilities with `search_openany_capabilities` or the general OpenAny MCP.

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

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [stock-fundamentals-research-mcp](https://www.npmjs.com/package/@openanysi/stock-fundamentals-research-mcp): Research company facts, financial statements and disclosed institutional holdings for sourced stock research.
- [macro-economic-research-mcp](https://www.npmjs.com/package/@openanysi/macro-economic-research-mcp): Research economic series, observations and vintage metadata with date and unit context.
- [news-source-research-mcp](https://www.npmjs.com/package/@openanysi/news-source-research-mcp): Research news search results and RSS sources for evidence-based briefs.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is the B2A (Business-to-Agent) Gateway that connects AI agents to models, data APIs, and tools—with one key and one shared balance. Connect via MCP or REST. Pay per use, no subscriptions.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

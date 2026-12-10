# Eurostar MCP Server: Search Eurostar Journeys & Fare Quotes

**Eurostar MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: search Eurostar journeys and fare quotes for travel criteria you supply. Install with `npx -y @openanysi/eurostar-fare-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/eurostar-fare-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/eurostar-fare-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Compare Eurostar journey and fare observations between supplied stations or cities. Keep the resolved route, travel date, passenger ages, class and currency together when comparing changes and available fare classes.

Use it to prepare a rail shortlist for your agent; confirm ticket conditions and final availability with the seller.

**Best For / Not For**

- **Best For:** Comparing train journeys for a resolved from/to pair.
- **Best For:** Keeping class and passenger-age assumptions visible beside each fare.
- **Best For:** Investigating direct versus connecting rail options before a purchase.
- **Best For:** analyzing supplied records without extra collection.
- **Not For:** operations and filters absent from Tools Reference; coverage limits are stated below.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why eurostar-fare-research-mcp?](#why-eurostar-fare-research-mcp)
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
npx -y @openanysi/eurostar-fare-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "eurostar-fare-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/eurostar-fare-research-mcp"],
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
claude mcp add --transport stdio eurostar-fare-research-mcp -- npx -y @openanysi/eurostar-fare-research-mcp
```

**Codex**

```bash
codex mcp add eurostar-fare-research-mcp -- npx -y @openanysi/eurostar-fare-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_trains` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search trains:** use `search_trains` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Route; Trip date; Passenger context; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.
- **Client-owned evidence exports:** organize returned records into the domain-specific evidence columns below; CSV/Markdown export uses your client file tools.

## Example Prompts

- "Compare Eurostar fare observations for a supplied route."
- "Research my departure and arrival stations using the trip dates I supply."
- "Do not present observed fares as booked tickets or guaranteed seats."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why eurostar-fare-research-mcp?

| Approach | Best Fit | Setup & Boundary |
| --- | --- | --- |
| This MCP | Agent-readable route and fare comparisons | OpenAny key; from/to and supported date/passenger inputs; no reservation. |
| [Eurostar ticketing](https://www.eurostar.com/travel-info/your-trip/tickets) | Ticket purchase and booking management | Use the operator or an authorized seller for ticket conditions and transactions. |
| [Custom browser workflow](https://playwright.dev/docs/locators) | A custom rail-search interface or extraction | You maintain browser interactions and interpretation of fare conditions. |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Rail options table | Resolve from/to and retain requested travel/passenger context | Journey options with changes, currency and fare-class context. |
| Fare-condition checklist | Compare available classes before selecting a seller | Unknown conditions and availability to reconfirm. |

## Tools Reference

The server exposes **4 tools**: 1 data tool and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_trains` | `adults` (integer, optional); `child_ages` (string, optional); `children` (integer, optional); `travel_class` (string, optional); `currency` (string, optional; GBP, EUR, USD); `date` (string, optional); `days_ahead` (integer, optional); `from` (string, required); `infants` (integer, optional); `max_changes` (integer, optional); `output` (string, optional; json); `return_date` (string, optional); `return_days_ahead` (integer, optional); `senior_ages` (string, optional); `seniors` (integer, optional); `to` (string, required); `youth_ages` (string, optional); `youths` (integer, optional) | Search trains | `departure_time`, `arrival_time`, `currency`, `trains`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Research Eurostar passenger services for supplied origins, destinations and travel dates. Stations, passenger ages, travel class, currency and availability are distinct. No booking or price lock is performed.

### Observed Output Example

Selected business fields from a recorded `search_trains` result captured on **2026-12-03**. Identity/text/URL fields and wrappers are omitted; this excerpt is not a fixed output schema.

```json
{
  "currency": "GBP",
  "lowest_price": 180,
  "lowest_class": "STANDARD",
  "changes": 0,
  "sold_out": false
}
```

**Observed boundary:** The example shows a journey-level lowest fare, not every class price or a held ticket. Station resolution, travel date and passenger/class assumptions must match before comparison.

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
| `research` | Planning eurostar fare research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected eurostar fare research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/eurostar-fare-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Research my departure and arrival stations using the trip dates I supply."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_trains`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Supply from/to and the supported trip conditions. Retain dates, passengers and currency when comparing returned train options.
4. Retain evidence using these columns: Route | Trip date | Passenger context | Train / time | Fare / currency | Observation date. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Is lowest_price the price for every class?

No. Preserve `lowest_class` and inspect the available fares; the lowest observation does not confirm refund terms, seat availability or the price for another class.

### Can I omit the travel date?

The tool accepts date or supported relative-date controls. Confirm the resolved date in the response before comparison; from and to remain required.

### Do I need a platform account or cookies?

This MCP uses `OPENANY_API_KEY` for data requests and does not take your personal platform login or browser cookies. Its exposed read-only scope still applies.

### What is charged, and how can I start without a key?

The Apache-2.0 package has no MCP subscription fee. The 3 utilities are free and keyless; 1 data tool follows current OpenAny pricing via `get_tool_info`. Client model costs are separate.

### Which client and export setup should I use?

Use a local `stdio` MCP client; the JSON example is for `mcpServers` hosts. Load `get_workflow` with `language: "en"` for English. Your client handles analysis and available Markdown/CSV export; keep missing fields unknown.

### What if a request times out?

Preserve the original request ID and inspect its execution/charge outcome before another attempt. A missing final response leaves the charge outcome unknown; uncertain calls are not replayed automatically.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Input or credential rejection before dispatch | No | After correcting the input |
| **Succeeded** | Returned business data | According to the selected API's billing rule | Do not resubmit the same request |
| **Uncertain / Timeout** | Final result was not received | Unknown | Check the original request first |

## Scope, Data & Billing Notes

- **Execution & Billing:** Each call is inspected and executed separately. Empty results may incur a charge when the selected rule applies.
- **Sampling & Data Boundaries:** Research Eurostar passenger services for supplied origins, destinations and travel dates. Stations, passenger ages, travel class, currency and availability are distinct. No booking or price lock is performed.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [flight-fare-research-mcp](https://www.npmjs.com/package/@openanysi/flight-fare-research-mcp): Research available Google Flights itineraries and fare quotes for supplied routes and dates.
- [airport-flight-status-research-mcp](https://www.npmjs.com/package/@openanysi/airport-flight-status-research-mcp): Research airline airborne-flight lists and available airport flight-board information.
- [tripadvisor-travel-research-mcp](https://www.npmjs.com/package/@openanysi/tripadvisor-travel-research-mcp): Research Tripadvisor travel listings and available reviews for destination briefs.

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

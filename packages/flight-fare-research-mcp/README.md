# Google Flights MCP Server: Search Itineraries & Fare Quotes

**Google Flights MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: search Google Flights itineraries and fare quotes for routes and dates you supply. Install with `npx -y @openanysi/flight-fare-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/flight-fare-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/flight-fare-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Compare Google Flights fare observations for a supplied origin, destination and departure date. Set passenger counts, cabin and currency deliberately before comparing prices, stops and journey duration.

The result supports an itinerary shortlist; ticket purchase, fare guarantees and live airport operations require their own workflows.

**Best For / Not For**

- **Best For:** Comparing like-for-like fares for a known route and departure date.
- **Best For:** Separating nonstop and connecting itineraries under the same passenger and cabin assumptions.
- **Best For:** Keeping quote currency and collection context beside each option.
- **Best For:** analyzing supplied records without extra collection.
- **Not For:** operations and filters absent from Tools Reference; coverage limits are stated below.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why flight-fare-research-mcp?](#why-flight-fare-research-mcp)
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
npx -y @openanysi/flight-fare-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "flight-fare-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/flight-fare-research-mcp"],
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
claude mcp add --transport stdio flight-fare-research-mcp -- npx -y @openanysi/flight-fare-research-mcp
```

**Codex**

```bash
codex mcp add flight-fare-research-mcp -- npx -y @openanysi/flight-fare-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_flights` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search flights:** use `search_flights` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Route / dates; Passenger / cabin assumptions; Departure / arrival; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.
- **Client-owned evidence exports:** organize returned records into the domain-specific evidence columns below; CSV/Markdown export uses your client file tools.

## Example Prompts

- "Compare flight-search observations for a supplied route and departure date."
- "Search my route and date in a chosen currency and compare the returned nonstop and connecting options."
- "Compare like-for-like passenger and cabin settings; identify price components left unconfirmed by the response."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why flight-fare-research-mcp?

| Approach | Best Fit | Setup & Boundary |
| --- | --- | --- |
| This MCP | Agent research using origin, destination and depart | OpenAny key; only exposed search controls; no ticket issue. |
| [Google Flights](https://support.google.com/travel/answer/2475306?hl=en) | Interactive date exploration and a booking handoff | Use its website for calendar/price-graph exploration and continue to the chosen booking provider. |
| [Custom browser workflow](https://playwright.dev/docs/locators) | A tailored extraction or visual research process | Maintain browser selectors and extraction code; account/session handling depends on the chosen pages. |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Fare shortlist | Align origin, destination, depart, passengers, cabin and currency | A table of observed price, stops and duration. |
| Connection trade-off brief | Compare the returned options within one search context | Time/price differences and details to recheck before booking. |

## Tools Reference

The server exposes **4 tools**: 1 data tool and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_flights` | `adults` (integer, optional); `airlines` (string, optional); `alliance` (string, optional); values: `star_alliance`, `skyteam`, `oneworld`; `arrival_window` (string, optional); `cabin` (string, optional); values: `economy`, `premium_economy`, `business`, `first`; `children` (integer, optional); `currency` (string, optional); `depart` (string, required); `departure_window` (string, optional); `destination` (string, required); `infants_in_seat` (integer, optional); `infants_on_lap` (integer, optional); `max_duration` (number, optional); `max_price` (integer, optional); `origin` (string, required); `output` (string, optional); values: `json`; `return` (string, optional); `sort` (string, optional); values: `best`, `price`, `duration`, `departure`, `arrival`, `emissions`; `stops` (string, optional); values: `any`, `nonstop`, `1`, `2` | Search flights | `airline`, `departure_airport_code`, `arrival_airport_code`, `departure_date`, `price`, `currency`, `stops`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Search a supplied route and travel dates. Compare passenger counts, cabin, currency and taxes; displayed fares are observations and may not be bookable. No purchase or reservation is performed.

### Observed Output Example

Selected business fields from a recorded `search_flights` result captured on **2026-12-03**. Identity/text/URL fields and wrappers are omitted; this excerpt is not a fixed output schema.

```json
{
  "price": 169,
  "currency": "USD",
  "stops": 0,
  "duration": "6 hr 31 min"
}
```

**Observed boundary:** The captured fare is a dated observation. Its duration is a display string; preserve currency, and recheck baggage, taxes and bookability rather than treating the quote as an issued ticket.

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
| `research` | Planning flight fare research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected flight fare research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/flight-fare-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search my route and date in a chosen currency and compare the returned nonstop and connecting options."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_flights`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Supply origin, destination and depart, then set currency, cabin and passenger context explicitly when needed. Compare returned itineraries under the same conditions and timestamp.
4. Retain evidence using these columns: Route / dates | Passenger / cabin assumptions | Departure / arrival | Stops | Observed fare / currency | Collection time. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Can this confirm a ticket or monitor an airport?

No. `search_flights` compares fare observations. Use the booking provider to confirm a ticket and a separate airport-status tool for operations.

### Which settings must match across fare comparisons?

Keep origin, destination and depart aligned, plus passenger counts, cabin, currency and relevant stop filters. A cheaper result under different assumptions is not the same itinerary offer.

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
- **Sampling & Data Boundaries:** Search a supplied route and travel dates. Compare passenger counts, cabin, currency and taxes; displayed fares are observations and may not be bookable. No purchase or reservation is performed.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [airport-flight-status-research-mcp](https://www.npmjs.com/package/@openanysi/airport-flight-status-research-mcp): Research airline airborne-flight lists and available airport flight-board information.
- [eurostar-fare-research-mcp](https://www.npmjs.com/package/@openanysi/eurostar-fare-research-mcp): Research Eurostar journeys and available fare quotes for supplied travel criteria.
- [airbnb-listing-research-mcp](https://www.npmjs.com/package/@openanysi/airbnb-listing-research-mcp): Research available Airbnb search results for supplied travel criteria.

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

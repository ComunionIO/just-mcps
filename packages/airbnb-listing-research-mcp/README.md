# Airbnb MCP Server: Search Stays & Compare Airbnb Listings

**Airbnb MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: search Airbnb stays for the travel criteria you supply. Install with `npx -y @openanysi/airbnb-listing-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/airbnb-listing-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/airbnb-listing-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research Airbnb stay-listing samples for a destination or map bounds, with explicit dates, guests and comparison currency when available. Keep the returned price structure, trip duration, ratings and listing context together.

This is a stay shortlist for trip planning; a listing sample does not confirm a booking, complete review history or rental-income forecast.

**Best For / Not For**

- **Best For:** Comparing stay samples under matching trip dates and guest counts.
- **Best For:** Keeping total-trip price qualifiers separate from nightly estimates.
- **Best For:** Recording which route and listing fields were actually returned.
- **Best For:** analyzing supplied records without extra collection.
- **Not For:** operations and filters absent from Tools Reference; coverage limits are stated below.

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
npx -y @openanysi/airbnb-listing-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "airbnb-listing-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/airbnb-listing-research-mcp"],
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
claude mcp add --transport stdio airbnb-listing-research-mcp -- npx -y @openanysi/airbnb-listing-research-mcp
```

**Codex**

```bash
codex mcp add airbnb-listing-research-mcp -- npx -y @openanysi/airbnb-listing-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_stays` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search stays:** use `search_stays` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Listing URL; Dates / guests; Filters; mark missing fields unknown.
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

| Approach | Best Fit | Setup & Boundary |
| --- | --- | --- |
| This MCP | Agent-readable listing research | OpenAny key; exposed destination/map/date inputs; compatible fallback has its own sample layout. |
| [Airbnb website](https://www.airbnb.com/help/article/3117) | Visual search, host questions and booking | Use the website for its current filters and account/booking workflows. |
| [Custom browser workflow](https://playwright.dev/docs/locators) | A tailored visible-page research process | Maintain page interactions and session handling for the selected workflow. |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Stay comparison | Match trip dates and guests; retain original price qualifiers | Listing references, rating context and unresolved fees. |
| Trip-budget checklist | Separate whole-stay amounts from nightly interpretations | Components to confirm on the booking page. |

## Tools Reference

The server exposes **4 tools**: 1 data tool and 3 free keyless utilities. Each data tool makes one primary request; tools listed in Compatible Fallbacks can make one additional compatible request after a safe uncharged failure. The client decides other calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_stays` | `request` (object, required): `accessibility_features` optional, `adults` optional, `airbnb_domain` optional, `amenities` optional, `bathrooms` optional, `bedrooms` optional, `beds` optional, `check_in_date` optional, `check_out_date` optional, `children` optional, `currency` optional, `guest_favorite` optional, `host_languages` optional, `infants` optional, `instant_book` optional, `luxe` optional, `map_bounds` optional, `max_price` optional, `min_price` optional, `page` optional, `pets` optional, `property_types` optional, `q` optional, `room_type` optional, `self_check_in` optional; `allow_fallback` (optional boolean, default `true`); `max_total_cost_usd` (optional positive USD string) | Search stays | Source-dependent; backup records may include `id`, `title`, `url`, `latitude`, `longitude`, `personCapacity`. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

This package searches stays only. Provide a destination or explicit map bounds; dates, guests, fees and currency affect comparisons. It does not retrieve complete reviews or forecast occupancy or income.

`search_stays.request` requires a non-empty destination `q` or `map_bounds`.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**`search_stays`**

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
| `request.room_type` | Optional | "`entire_home`", "`private_room`" or null |
| `request.self_check_in` | Optional | boolean |

### Observed Output Example

Selected business fields from a recorded `search_stays` result captured on **2026-12-03**. Identity/text/URL fields and wrappers are omitted; this excerpt is not a fixed output schema.

```json
{
  "price": {
    "discountedPrice": "$210",
    "originalPrice": "$255",
    "qualifier": "for 2 nights"
  },
  "rating": 4.94
}
```

**Observed boundary:** The captured price qualifier says for 2 nights. Its `discountedPrice` is a stay-level observation, not a nightly quote. The primary and compatible backup can expose different field names; preserve the route/sample context.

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

`get_workflow` returns instructions for your client without calling data tools or a model. Select `language: "en"` for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `research` | Planning airbnb listing research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected airbnb listing research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/airbnb-listing-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search stays for my destination, dates and guest count; retain the request conditions with every listing."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_stays`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Set destination, dates, guest counts and needed filters in the request object. Compare only matching trip contexts, retaining currency and disclosed backup-filter limitations.
4. Retain evidence using these columns: Listing URL | Dates / guests | Filters | Currency / displayed rate | Source date | Price gaps. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Is discountedPrice a nightly rate?

Read `price.qualifier` first. The recorded example is for two nights; do not divide or add fees without confirming which components are included.

### Can primary and backup results be treated as the same page?

No. Retain the source/sample context and the actual fields. Use only the continuation inputs exposed by the inspected tool and do not move cursors between routes.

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
- **Sampling & Data Boundaries:** This package searches stays only. Provide a destination or explicit map bounds; dates, guests, fees and currency affect comparisons. It does not retrieve complete reviews or forecast occupancy or income.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [tripadvisor-travel-research-mcp](https://www.npmjs.com/package/@openanysi/tripadvisor-travel-research-mcp): Research Tripadvisor travel listings and available reviews for destination briefs.
- [flight-fare-research-mcp](https://www.npmjs.com/package/@openanysi/flight-fare-research-mcp): Research available Google Flights itineraries and fare quotes for supplied routes and dates.
- [zillow-property-research-mcp](https://www.npmjs.com/package/@openanysi/zillow-property-research-mcp): Research Zillow property listings and available property details.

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

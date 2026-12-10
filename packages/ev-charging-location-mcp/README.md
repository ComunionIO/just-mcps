# EV Charging MCP Server: Find Charging Stations & Station Details

**EV Charging MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: find EV charging stations near a location and read station details. Install with `npx -y @openanysi/ev-charging-location-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/ev-charging-location-mcp.svg)](https://www.npmjs.com/package/@openanysi/ev-charging-location-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research EV charging locations and available station information.

Designed for EV trip researchers and location planners, it supplies evidence your agent can turn into a station shortlist with connector context, source dates and availability questions.

**Best For / Not For**

- **Best For:** Search nearby stations to find geographically relevant station candidates.
- **Best For:** Get station to verify a chosen station's available details.
- **Best For:** Search stations to use the alternate search operation within its exposed scope.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why ev-charging-location-mcp?](#why-ev-charging-location-mcp)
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
npx -y @openanysi/ev-charging-location-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "ev-charging-location-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/ev-charging-location-mcp"],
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
claude mcp add --transport stdio ev-charging-location-mcp -- npx -y @openanysi/ev-charging-location-mcp
```

**Codex**

```bash
codex mcp add ev-charging-location-mcp -- npx -y @openanysi/ev-charging-location-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_nearby_stations` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search nearby stations:** use `search_nearby_stations` as an independent operation; inspect its inputs and available fields below.
- **Get station:** use `get_station` as an independent operation; inspect its inputs and available fields below.
- **Search stations:** use `search_stations` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Station ID / source; Location; Connector / access; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Find charging-station candidates around a supplied location."
- "Find stations near the coordinates I provide and list the returned station IDs before a detail lookup."
- "Compare supported connector and access fields; do not promise a free stall or successful charging session."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why ev-charging-location-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search nearby stations | Use `search_nearby_stations` with `latitude`, `longitude` | Find geographically relevant station candidates |
| Get station | Use `get_station` with `id` | Verify a chosen station's available details |
| Search stations | Use `search_stations` with `query` | Use the alternate search operation within its exposed scope |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Search nearby stations | Choose `search_nearby_stations` with the identifiers and inputs required by its current contract. | Sourced evidence to help find geographically relevant station candidates. |
| Get station | Choose `get_station` with the identifiers and inputs required by its current contract. | Sourced evidence to help verify a chosen station's available details. |
| Ev Charging Location brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_nearby_stations` | `amenities` (string, optional); `available_now` (boolean, optional); `coming_soon` (string, optional); values: `include`, `only`, `exclude`; `connectors` (string, optional); `exclude_dealerships` (boolean, optional); `exclude_networks` (string, optional); `exclude_places` (string, optional); `exclude_rivian_only` (boolean, optional); `exclude_tesla_only` (boolean, optional); `free_only` (boolean, optional); `include_restricted` (boolean, optional); `latitude` (number, required); `limit` (integer, optional); `longitude` (number, required); `max_power` (integer, optional); `min_plugscore` (integer, optional); `min_power` (integer, optional); `min_stations` (integer, optional); `networks` (string, optional); `output` (string, optional); values: `json`; `parking` (string, optional); `places` (string, optional); `radius_m` (integer, optional) | Search nearby stations | `id`, `name`, `address`, `latitude`, `longitude`, `connector_types`, `plugscore`; provider-dependent. |
| `get_station` | `id` (string, required); `output` (string, optional); values: `json` | Get station | `id`, `name`, `address`, `latitude`, `longitude`, `stations`; provider-dependent. |
| `search_stations` | `amenities` (string, optional); `available_now` (boolean, optional); `coming_soon` (string, optional); values: `include`, `only`, `exclude`; `connectors` (string, optional); `exclude_dealerships` (boolean, optional); `exclude_networks` (string, optional); `exclude_places` (string, optional); `exclude_rivian_only` (boolean, optional); `exclude_tesla_only` (boolean, optional); `free_only` (boolean, optional); `include_restricted` (boolean, optional); `latitude` (number, optional); `limit` (integer, optional); `longitude` (number, optional); `max_power` (integer, optional); `min_plugscore` (integer, optional); `min_power` (integer, optional); `min_stations` (integer, optional); `networks` (string, optional); `output` (string, optional); values: `json`; `parking` (string, optional); `places` (string, optional); `query` (string, required) | Search stations | `id`, `name`, `address`, `latitude`, `longitude`, `connector_types`, `plugscore`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Search nearby or by text, then read a known charging location. Preserve coordinates, connector and power details; a reported status is not a guarantee that a charger will be available on arrival.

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
| `research` | Planning ev charging location | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected ev charging location records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/ev-charging-location/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find stations near the coordinates I provide and list the returned station IDs before a detail lookup."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_nearby_stations`, `get_station`, `search_stations`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Use the selected search tool's location and supported connector/availability filters, verify station references, and inspect a chosen station. Separate location metadata from live operational certainty.
4. Retain evidence using these columns: Station ID / source | Location | Connector / access | Observed availability | Source date | Questions. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`search_nearby_stations` requires `latitude`, `longitude`; `get_station` requires `id`; `search_stations` requires `query`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Station ID / source; Location; Connector / access before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Search nearby or by text, then read a known charging location. Preserve coordinates, connector and power details; a reported status is not a guarantee that a charger will be available on arrival.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 3 data tools follow current OpenAny pricing. Inspect `get_tool_info` before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** Search nearby or by text, then read a known charging location. Preserve coordinates, connector and power details; a reported status is not a guarantee that a charger will be available on arrival.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [vehicle-research-mcp](https://www.npmjs.com/package/@openanysi/vehicle-research-mcp): Research used-car listings, decode VIN data and search auto-parts catalogues with separate evidence for each task.
- [google-maps-business-research-mcp](https://www.npmjs.com/package/@openanysi/google-maps-business-research-mcp): Research Google Maps business listings and available place details for local-market briefs.
- [weather-location-research-mcp](https://www.npmjs.com/package/@openanysi/weather-location-research-mcp): Retrieve location-based weather forecasts and available public weather data.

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

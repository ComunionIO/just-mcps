# Vessel Tracking MCP Server: Ship Profiles, Positions & Port Information

**Vessel Tracking MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: search vessels and read vessel profiles, positions and port information. Install with `npx -y @openanysi/vessel-tracking-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/vessel-tracking-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/vessel-tracking-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research vessel profiles, positions and available port information.

Designed for maritime researchers, it supplies evidence your agent can turn into a vessel/port brief with position-time and identity context.

**Best For / Not For**

- **Best For:** Search vessels to disambiguate similarly named vessels.
- **Best For:** Get port to inspect a confirmed port.
- **Best For:** Get vessel to retain a selected vessel's source context.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why vessel-tracking-research-mcp?](#why-vessel-tracking-research-mcp)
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
npx -y @openanysi/vessel-tracking-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "vessel-tracking-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/vessel-tracking-research-mcp"],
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
claude mcp add --transport stdio vessel-tracking-research-mcp -- npx -y @openanysi/vessel-tracking-research-mcp
```

**Codex**

```bash
codex mcp add vessel-tracking-research-mcp -- npx -y @openanysi/vessel-tracking-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_vessels` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search vessels:** use `search_vessels` as an independent operation; inspect its inputs and available fields below.
- **Get port:** use `get_port` as an independent operation; inspect its inputs and available fields below.
- **Get vessel:** use `get_vessel` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Vessel identifier; Port ID; Source; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research a supplied vessel and related port records."
- "Find candidates for my vessel name and ask me to confirm the exact identifier."
- "Preserve observed timestamps instead of describing all returned positions as live."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why vessel-tracking-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search vessels | Use `search_vessels` with | Disambiguate similarly named vessels |
| Get port | Use `get_port` with `id` | Inspect a confirmed port |
| Get vessel | Use `get_vessel` with | Retain a selected vessel's source context |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Search vessels | Choose `search_vessels` with the identifiers and inputs required by its current contract. | Sourced evidence to help disambiguate similarly named vessels. |
| Get port | Choose `get_port` with the identifiers and inputs required by its current contract. | Sourced evidence to help inspect a confirmed port. |
| Vessel Tracking brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_vessels` | `flag` (string, optional); `in_service` (boolean, optional); `max_dwt` (integer, optional); `max_gt` (integer, optional); `max_length` (integer, optional); `max_year` (integer, optional); `min_dwt` (integer, optional); `min_gt` (integer, optional); `min_length` (integer, optional); `min_year` (integer, optional); `output` (string, optional; json); `page` (integer, optional); `query` (string, optional); `type` (string, optional; cargo, `bulk_carrier`, `general_cargo`, container, reefer, `ro_ro`, `vehicles_carrier`, `cement_carrier`, `wood_chips_carrier`, `urea_carrier`, `aggregates_carrier`, `limestone_carrier`, `landing_craft`, `livestock_carrier`, `heavy_load_carrier`, tanker, `crude_oil_tanker`, `oil_products_tanker`, `chemical_oil_tanker`, `lng_tanker`, `lpg_tanker`, `asphalt_bitumen`, `bunkering_tanker`, `fso_fpso`, `other_tanker`, passenger, cruise, `passenger_cargo`, `passenger_ro_ro`, `passenger_ship`, fishing, yacht, military, tug, other, unknown) | Search vessels | `imo`, `mmsi`, `name`, `url`; fields and completeness are provider-dependent. |
| `get_port` | `id` (string, required); `limit` (integer, optional); `output` (string, optional; json) | Get port | `id`, `locode`, `name`, `country`; fields and completeness are provider-dependent. |
| `get_vessel` | `imo` (string, optional); `mmsi` (string, optional); `output` (string, optional; json) | Get vessel | `imo`, `mmsi`, `name`, `particulars`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Vessel discovery, port traffic and known-vessel particulars are separate snapshots. Preserve IMO/MMSI and port identifiers, source time and coverage; a sampled position is not continuous live tracking or navigational advice.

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
| `research` | Planning vessel tracking research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected vessel tracking research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/vessel-tracking-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find candidates for my vessel name and ask me to confirm the exact identifier."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_vessels`, `get_port`, `get_vessel`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search vessel candidates, confirm source-specific identifiers, and inspect the chosen vessel or port. Keep vessel names, IMO/MMSI and port IDs distinct.
4. Retain evidence using these columns: Vessel identifier | Port ID | Source | Position / observation time | Status | Gaps. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`search_vessels` requires a deliberate choice of the supported inputs; `get_port` requires `id`; `get_vessel` requires a deliberate choice of the supported inputs. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Vessel identifier; Port ID; Source before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Vessel discovery, port traffic and known-vessel particulars are separate snapshots. Preserve IMO/MMSI and port identifiers, source time and coverage; a sampled position is not continuous live tracking or navigational advice.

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
- **Sampling & Data Boundaries:** Vessel discovery, port traffic and known-vessel particulars are separate snapshots. Preserve IMO/MMSI and port identifiers, source time and coverage; a sampled position is not continuous live tracking or navigational advice.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [import-supply-chain-research-mcp](https://www.npmjs.com/package/@openanysi/import-supply-chain-research-mcp): Research ImportYeti company and shipment-related data for sourcing briefs.
- [weather-location-research-mcp](https://www.npmjs.com/package/@openanysi/weather-location-research-mcp): Retrieve location-based weather forecasts and available public weather data.
- [macro-economic-research-mcp](https://www.npmjs.com/package/@openanysi/macro-economic-research-mcp): Research economic series, observations and vintage metadata with date and unit context.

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

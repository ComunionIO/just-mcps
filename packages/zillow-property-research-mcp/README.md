# Zillow MCP Server: Search Property Listings & Details

**Zillow MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: search Zillow property listings and read property details. Install with `npx -y @openanysi/zillow-property-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/zillow-property-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/zillow-property-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research Zillow property listings and available property details.

Designed for property researchers and housing analysts, it supplies evidence your agent can turn into a housing-listing comparison with status, price context and missing property facts.

**Best For / Not For**

- **Best For:** Search properties to select listings within the intended housing market.
- **Best For:** Get property to verify an exact property rather than conflating similar addresses.
- **Best For:** comparing collected records with their object, time and field-coverage context.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why zillow-property-research-mcp?](#why-zillow-property-research-mcp)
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
npx -y @openanysi/zillow-property-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "zillow-property-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/zillow-property-research-mcp"],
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
claude mcp add --transport stdio zillow-property-research-mcp -- npx -y @openanysi/zillow-property-research-mcp
```

**Codex**

```bash
codex mcp add zillow-property-research-mcp -- npx -y @openanysi/zillow-property-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_properties` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search properties:** use `search_properties` as an independent operation; inspect its inputs and available fields below.
- **Get property:** use `get_property` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Property reference; Location / operation; Listing status; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.

## Example Prompts

- "Compare property listing samples in a supplied housing market."
- "Search rentals in my location and budget, then inspect only the property references I select."
- "Keep rental, for-sale and sold samples separate instead of treating all prices as comparable transactions."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why zillow-property-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search properties | Use `search_properties` with `location` | Select listings within the intended housing market |
| Get property | Use `get_property` with `url` | Verify an exact property rather than conflating similar addresses |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Search properties | Choose `search_properties` with the identifiers and inputs required by its current contract. | Sourced evidence to help select listings within the intended housing market. |
| Get property | Choose `get_property` with the identifiers and inputs required by its current contract. | Sourced evidence to help verify an exact property rather than conflating similar addresses. |
| Zillow Property brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **5 tools**: 2 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_properties` | `days_on_zillow` (string, optional); values: `1_day`, `1_week`, `2_weeks`, `1_month`, `3_months`, `6_months`, `12_months`, `24_months`, `36_months`; `home_types` (array, optional); `include_accepting_backup_offers` (boolean, optional); `include_pending_and_under_contract` (boolean, optional); `include_room_for_rent` (boolean, optional); `limit` (integer, optional); `listing_types` (array, optional); `location` (string, required); `max_bedrooms` (integer, optional); `max_living_area_sqft` (integer, optional); `max_price` (integer, optional); `max_cost_usd` (string, optional); `max_items` (integer, optional); `min_bedrooms` (integer, optional); `min_living_area_sqft` (integer, optional); `min_price` (integer, optional); `operation` (string, optional); values: `buy`, `rent`, `sold`; `show_only_price_reductions` (boolean, optional); `sort_by` (string, optional); values: `newest`, `recentlyChanged`, `price_high`, `price_low`, `bedrooms`, `bathrooms`, `rentalPriorityScore` | Search properties | `url`, `streetAddress`, `price`, `currency`, `beds`, `baths`; provider-dependent. |
| `get_property` | `max_cost_usd` (string, optional); `max_items` (integer, optional); `url` (string, required) | Get property | `url`, `title`, `price`, `currency`, `description`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Property search uses a region such as city or ZIP; detail reads use a specific listing URL. Asking price, sale history and estimated value have different meanings. No valuation guarantee, financing or transaction is included.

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
| `research` | Planning zillow property research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected zillow property research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/zillow-property-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search rentals in my location and budget, then inspect only the property references I select."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_properties`, `get_property`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Choose location and buy/rent/sold operation, apply supported filters, and inspect a confirmed property reference. Keep listing status, units, prices and source dates aligned.
4. Retain evidence using these columns: Property reference | Location / operation | Listing status | Price / units | Source date | Missing facts. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`search_properties` requires `location`; `get_property` requires `url`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Property reference; Location / operation; Listing status before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Property search uses a region such as city or ZIP; detail reads use a specific listing URL. Asking price, sale history and estimated value have different meanings. No valuation guarantee, financing or transaction is included.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 2 data tools follow current OpenAny pricing. Inspect `get_tool_info` before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** Property search uses a region such as city or ZIP; detail reads use a specific listing URL. Asking price, sale history and estimated value have different meanings. No valuation guarantee, financing or transaction is included.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [airbnb-listing-research-mcp](https://www.npmjs.com/package/@openanysi/airbnb-listing-research-mcp): Research available Airbnb search results for supplied travel criteria.
- [commercial-property-research-mcp](https://www.npmjs.com/package/@openanysi/commercial-property-research-mcp): Research commercial property listings and available details for supplied criteria.
- [google-maps-business-research-mcp](https://www.npmjs.com/package/@openanysi/google-maps-business-research-mcp): Research Google Maps business listings and available place details for local-market briefs.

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

# GPU Price MCP Server: GPU Rental Price Snapshots & History

**GPU Price MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: read GPU rental-price snapshots and historical series for compute-budget research. Install with `npx -y @openanysi/gpu-rental-price-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/gpu-rental-price-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/gpu-rental-price-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to read GPU rental-price snapshots and historical series for reference compute-budget research.

Designed for compute-budget and infrastructure researchers, it supplies evidence your agent can turn into an index-based compute-budget reference with dates and price-dispersion context.

**Best For / Not For**

- **Best For:** Get GPU price index snapshot to inspect the current reference index for a chosen series.
- **Best For:** Get GPU price index history to compare its history without mixing units or series.
- **Best For:** comparing collected records with their object, time and field-coverage context.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why gpu-rental-price-research-mcp?](#why-gpu-rental-price-research-mcp)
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
npx -y @openanysi/gpu-rental-price-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "gpu-rental-price-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/gpu-rental-price-research-mcp"],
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
claude mcp add --transport stdio gpu-rental-price-research-mcp -- npx -y @openanysi/gpu-rental-price-research-mcp
```

**Codex**

```bash
codex mcp add gpu-rental-price-research-mcp -- npx -y @openanysi/gpu-rental-price-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `get_gpu_price_snapshot` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Get GPU price index snapshot:** use `get_gpu_price_snapshot` as an independent operation; inspect its inputs and available fields below.
- **Get GPU price index history:** use `get_gpu_price_history` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Series; Observation date; USD/GPU-hour; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.

## Example Prompts

- "Compare GPU rental-price index snapshots and history for a supplied series."
- "Compare the H100 index snapshot with the last seven days of available history, retaining units and attribution."
- "Treat `stability_band` as dispersion, not a min/max quote or available GPU inventory."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why gpu-rental-price-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Get GPU price index snapshot | Use `get_gpu_price_snapshot` with | Inspect the current reference index for a chosen series |
| Get GPU price index history | Use `get_gpu_price_history` with `series` | Compare its history without mixing units or series |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Get GPU price index snapshot | Choose `get_gpu_price_snapshot` with the identifiers and inputs required by its current contract. | Sourced evidence to help inspect the current reference index for a chosen series. |
| Get GPU price index history | Choose `get_gpu_price_history` with the identifiers and inputs required by its current contract. | Sourced evidence to help compare its history without mixing units or series. |
| GPU Rental Price Index brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **5 tools**: 2 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_gpu_price_snapshot` | `series` (string, optional; h100, h200, b200, b300) | Get GPU price index snapshot | `series`, `date`, `value`, `stability_band`, `change_1d_pct`, `as_of`, `attribution`; provider-dependent; optional fields may be absent. |
| `get_gpu_price_history` | `series` (string, required; h100, h200, b200, b300); `start_date` (string, optional); `end_date` (string, optional); `cursor` (string, optional) | Get GPU price index history | `series`, `date`, `value`, `stability_band`, `as_of`, `attribution`; provider-dependent; optional fields may be absent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Reference index series are h100, h200, b200 and b300, in USD per GPU-hour. Keep observation date, `as_of` and attribution. `stability_band` is the standard deviation of provider prices, not a min/max range. No stock, booking or supplier quote is offered.

`series` supports `h100`, `h200`, `b200` and `b300`. It is optional for a snapshot and required for history. History accepts `start_date` and `end_date` in YYYY-MM-DD format and an opaque `cursor`; keep the same `series` with that cursor. Reports should preserve `as_of`, index attribution and USD/GPU-hour units.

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
| `research` | Planning gpu rental price index research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected gpu rental price index research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/gpu-rental-price-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Compare the H100 index snapshot with the last seven days of available history, retaining units and attribution."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `get_gpu_price_snapshot`, `get_gpu_price_history`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Choose h100, h200, b200 or b300, compare snapshot/history for the same series, and retain USD per GPU-hour, `as_of` and attribution. A history cursor stays with its original series.
4. Retain evidence using these columns: Series | Observation date | USD/GPU-hour | `as_of` | Price dispersion | Attribution. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`get_gpu_price_snapshot` requires a deliberate choice of the supported inputs; `get_gpu_price_history` requires `series`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Series; Observation date; USD/GPU-hour before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Reference index series are h100, h200, b200 and b300, in USD per GPU-hour. Keep observation date, `as_of` and attribution. `stability_band` is the standard deviation of provider prices, not a min/max range. No stock, booking or supplier quote is offered.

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
- **Sampling & Data Boundaries:** Reference index series are h100, h200, b200 and b300, in USD per GPU-hour. Keep observation date, `as_of` and attribution. `stability_band` is the standard deviation of provider prices, not a min/max range. No stock, booking or supplier quote is offered.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [pc-component-research-mcp](https://www.npmjs.com/package/@openanysi/pc-component-research-mcp): Research PC component listings and available specification information.
- [huggingface-model-research-mcp](https://www.npmjs.com/package/@openanysi/huggingface-model-research-mcp): Research Hugging Face model and dataset metadata for model selection briefs.
- [energy-data-research-mcp](https://www.npmjs.com/package/@openanysi/energy-data-research-mcp): Research regional electricity demand, day-ahead prices and carbon-intensity data.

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

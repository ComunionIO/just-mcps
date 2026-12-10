# China Tender MCP Server: Tender Participants & Award Records

**China Tender MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: look up Chinese tender participants and company tender or award records. Install with `npx -y @openanysi/china-tender-bid-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/china-tender-bid-mcp.svg)](https://www.npmjs.com/package/@openanysi/china-tender-bid-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research Chinese tender participants and company tender or award records for procurement research.

Designed for supplier researchers and business-development analysts, it supplies evidence your agent can turn into a company participation brief with dated roles, evidence sources and identity questions.

**Best For / Not For**

- **Best For:** Get company tender records to review a known company's available participation evidence.
- **Best For:** Search tender companies to find company leads without conflating them with individual notice records.
- **Best For:** comparing collected records with their object, time and field-coverage context.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why china-tender-bid-mcp?](#why-china-tender-bid-mcp)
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
npx -y @openanysi/china-tender-bid-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "china-tender-bid-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/china-tender-bid-mcp"],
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
claude mcp add --transport stdio china-tender-bid-mcp -- npx -y @openanysi/china-tender-bid-mcp
```

**Codex**

```bash
codex mcp add china-tender-bid-mcp -- npx -y @openanysi/china-tender-bid-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `get_company_tender_records` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Get company tender records:** use `get_company_tender_records` as an independent operation; inspect its inputs and available fields below.
- **Search tender companies:** use `search_tender_companies` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Registered entity; Notice / source; Participation role; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.

## Example Prompts

- "Research a known Chinese company's tender participation and related company leads."
- "Read tender records for the registered company name I supply and separate purchaser, bidder and award-related roles."
- "Compare supplied companies under the same record scope without claiming global notice-fulltext search or procurement execution."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why china-tender-bid-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Get company tender records | Use `get_company_tender_records` with `request` | Review a known company's available participation evidence |
| Search tender companies | Use `search_tender_companies` with `request` | Find company leads without conflating them with individual notice records |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Get company tender records | Choose `get_company_tender_records` with the identifiers and inputs required by its current contract. | Sourced evidence to help review a known company's available participation evidence. |
| Search tender companies | Choose `search_tender_companies` with the identifiers and inputs required by its current contract. | Sourced evidence to help find company leads without conflating them with individual notice records. |
| China Tender Bid brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **5 tools**: 2 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_company_tender_records` | `request` (object, required): `date_from` optional, `role` optional, `searchKey` required | Get company tender records | JSON text with company identity, notice roles, tender records and dates; provider-dependent. |
| `search_tender_companies` | `request` (object, required): `industries` optional, `keywords` optional, `regions` optional, `registrationStatuses` optional, `roles` optional | Search tender companies | JSON text with company identity, notice roles, tender records and dates; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Some business records arrive as JSON text inside content blocks; the client reads those original field names. Find tender-participating companies and read records for a known registered company name or credit code. Keep participation roles distinct; this is not a global notice-fulltext search or a procurement action.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**`get_company_tender_records`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.date_from` | Optional | string; ^\d{4}-\d{2}-\d{2}$ |
| `request.role` | Optional | string; accepted values: inspect `get_tool_info` |
| `request.searchKey` | Required within parent | string |

**`search_tender_companies`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.industries` | Optional | array (items 1–…) |
| `request.keywords` | Optional | array (items 1–10) |
| `request.regions` | Optional | array (items 1–20) |
| `request.registrationStatuses` | Optional | array (items 1–…) |
| `request.roles` | Optional | array (items 1–…) |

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
| `research` | Planning china tender bid | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected china tender bid records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/china-tender-bid/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Read tender records for the registered company name I supply and separate purchaser, bidder and award-related roles."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `get_company_tender_records`, `search_tender_companies`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Use an exact registered name or credit code for company records, and use the distinct company-discovery request for leads. Preserve notice roles and dates; some responses contain JSON text inside content blocks.
4. Retain evidence using these columns: Registered entity | Notice / source | Participation role | Date | Record text | Identity gap. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`get_company_tender_records` requires `request`; `search_tender_companies` requires `request`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Registered entity; Notice / source; Participation role before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Some business records arrive as JSON text inside content blocks; the client reads those original field names. Find tender-participating companies and read records for a known registered company name or credit code. Keep participation roles distinct; this is not a global notice-fulltext search or a procurement action.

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
- **Sampling & Data Boundaries:** Some business records arrive as JSON text inside content blocks; the client reads those original field names. Find tender-participating companies and read records for a known registered company name or credit code. Keep participation roles distinct; this is not a global notice-fulltext search or a procurement action.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [china-company-risk-mcp](https://www.npmjs.com/package/@openanysi/china-company-risk-mcp): Chinese company risk scans, business exceptions, administrative penalties, and case filings.
- [company-registry-filings-mcp](https://www.npmjs.com/package/@openanysi/company-registry-filings-mcp): Resolve registered company identities and inspect company records and filing metadata.
- [b2b-prospect-research-mcp](https://www.npmjs.com/package/@openanysi/b2b-prospect-research-mcp): B2B company discovery, domain enrichment, domain email search, and known-person email lookup.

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

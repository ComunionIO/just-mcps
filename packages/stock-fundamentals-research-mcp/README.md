# Stock Fundamentals MCP Server: Financial Statements, Ownership & Holdings

**Stock Fundamentals MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: read company facts, income statements, balance sheets and institutional, beneficial and insider ownership. Install with `npx -y @openanysi/stock-fundamentals-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/stock-fundamentals-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/stock-fundamentals-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research company facts, financial statements and disclosed institutional holdings for sourced stock research.

Designed for financial-data researchers and reporting analysts, it supplies evidence your agent can turn into a period-aligned company-data brief with disclosure dates, units and missing values.

**Best For / Not For**

- **Best For:** Read company facts for a ticker to establish the company and market context.
- **Best For:** Read income statements for a ticker and period to compare income records on matched periods.
- **Best For:** Read balance sheets for a ticker and period to check assets and liabilities without mixing reporting units.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why stock-fundamentals-research-mcp?](#why-stock-fundamentals-research-mcp)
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
npx -y @openanysi/stock-fundamentals-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "stock-fundamentals-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/stock-fundamentals-research-mcp"],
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
claude mcp add --transport stdio stock-fundamentals-research-mcp -- npx -y @openanysi/stock-fundamentals-research-mcp
```

**Codex**

```bash
codex mcp add stock-fundamentals-research-mcp -- npx -y @openanysi/stock-fundamentals-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `get_company_facts` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Read company facts for a ticker:** use `get_company_facts` as an independent operation; inspect its inputs and available fields below.
- **Read income statements for a ticker and period:** use `get_income_statements` as an independent operation; inspect its inputs and available fields below.
- **Read balance sheets for a ticker and period:** use `get_balance_sheets` as an independent operation; inspect its inputs and available fields below.
- **Additional record checks:** select the other 3 data tools from Tools Reference when the question needs them.
- **Comparable evidence:** retain Ticker / market; Statement or disclosure; Period / filing date; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Compare a supplied company's financial statements and disclosed ownership records."
- "For my ticker, compare income and balance-sheet records for matching periods before summarizing disclosed ownership."
- "Compare two supplied reporting periods; distinguish statement changes from the timing of institutional or insider disclosures."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why stock-fundamentals-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Read company facts for a ticker | Use `get_company_facts` with `ticker` | Establish the company and market context |
| Read income statements for a ticker and period | Use `get_income_statements` with `ticker`, `period` | Compare income records on matched periods |
| Read balance sheets for a ticker and period | Use `get_balance_sheets` with `ticker`, `period` | Check assets and liabilities without mixing reporting units |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Read company facts for a ticker | Choose `get_company_facts` with the identifiers and inputs required by its current contract. | Sourced evidence to help establish the company and market context. |
| Read income statements for a ticker and period | Choose `get_income_statements` with the identifiers and inputs required by its current contract. | Sourced evidence to help compare income records on matched periods. |
| Stock Fundamentals brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **9 tools**: 6 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_company_facts` | `ticker` (string, required) | Read company facts for a ticker | `industry`, `location`, `name`, `ticker`; provider-dependent. |
| `get_income_statements` | `ticker` (string, required); `period` (string, required; annual, quarterly, ttm); `limit` (integer, optional); `market` (string, optional; US, UK, FR); `report_period` (string, optional) | Read income statements for a ticker and period | `currency`, `filing_date`, `fiscal_period`, `net_income`, `period`, `report_period`, `revenue`, `ticker`; provider-dependent. |
| `get_balance_sheets` | `ticker` (string, required); `period` (string, required; annual, quarterly, ttm); `limit` (integer, optional); `market` (string, optional; US, UK, FR); `report_period` (string, optional) | Read balance sheets for a ticker and period | `currency`, `filing_date`, `fiscal_period`, `period`, `report_period`, `ticker`, `total_assets`, `total_liabilities`; provider-dependent. |
| `get_institutional_holdings` | `ticker` (string, required); `report_period` (string, optional); `limit` (integer, optional); `cursor` (string, optional) | Read disclosed institutional holdings for a ticker | Original API response; business fields and completeness are provider-dependent. |
| `get_beneficial_ownership` | `ticker` (string, required); `type` (string, optional; activist, passive); `history` (boolean, optional); `limit` (integer, optional); `cursor` (string, optional) | Read disclosed beneficial ownership for a ticker | Original API response; business fields and completeness are provider-dependent. |
| `get_insider_ownership` | `ticker` (string, required); `form_type` (string, optional; 3, 3/A, 5, 5/A); `limit` (integer, optional); `cursor` (string, optional) | Read disclosed insider ownership for a ticker | Original API response; business fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Keep statement periods, currencies, markets, filing dates and disclosed holdings distinct. Ownership records are lagged disclosures, not live positions. These read-only tools do not provide investment recommendations or place trades.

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
| `research` | Planning stock fundamentals research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected stock fundamentals research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/stock-fundamentals-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "For my ticker, compare income and balance-sheet records for matching periods before summarizing disclosed ownership."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `get_company_facts`, `get_income_statements`, `get_balance_sheets`, `get_institutional_holdings`, `get_beneficial_ownership`, `get_insider_ownership`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Confirm the ticker and market, align statement periods and currencies, and inspect ownership disclosures separately using filing dates. Keep company facts, financial statements and lagged disclosures in distinct evidence groups.
4. Retain evidence using these columns: Ticker / market | Statement or disclosure | Period / filing date | Currency / units | Observed value | Missing context. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`get_company_facts` requires `ticker`; `get_income_statements` requires `ticker`, `period`; `get_balance_sheets` requires `ticker`, `period`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Ticker / market; Statement or disclosure; Period / filing date before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Keep statement periods, currencies, markets, filing dates and disclosed holdings distinct. Ownership records are lagged disclosures, not live positions. These read-only tools do not provide investment recommendations or place trades.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 6 data tools follow current OpenAny pricing. Inspect `get_tool_info` before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** Keep statement periods, currencies, markets, filing dates and disclosed holdings distinct. Ownership records are lagged disclosures, not live positions. These read-only tools do not provide investment recommendations or place trades.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [us-market-catalyst-research-mcp](https://www.npmjs.com/package/@openanysi/us-market-catalyst-research-mcp): Research US stock analyst rating changes, M&A and FDA calendars, and unusual options activity.
- [macro-economic-research-mcp](https://www.npmjs.com/package/@openanysi/macro-economic-research-mcp): Research economic series, observations and vintage metadata with date and unit context.
- [company-registry-filings-mcp](https://www.npmjs.com/package/@openanysi/company-registry-filings-mcp): Resolve registered company identities and inspect company records and filing metadata.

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

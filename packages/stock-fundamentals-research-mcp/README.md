# stock-fundamentals-research-mcp: Stock Fundamentals Research MCP

MCP server to research company facts, financial statements and disclosed institutional holdings for sourced stock research. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/stock-fundamentals-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/stock-fundamentals-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research company facts, financial statements and disclosed institutional holdings for sourced stock research. The server provides 6 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Confirm the ticker and market, align statement periods and currencies, and inspect ownership disclosures separately using filing dates. Keep company facts, financial statements and lagged disclosures in distinct evidence groups.

A period-aligned company-data brief with disclosure dates, units and missing values.

**Best For / Not For**
- **Best For:** financial-data researchers and reporting analysts.
- **Best For:** Compare a supplied company's financial statements and disclosed ownership records.
- **Best For:** Compare two supplied reporting periods; distinguish statement changes from the timing of institutional or insider disclosures.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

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
- [Development](#development)
- [About OpenAny](#about-openany)
- [License](#license)

## Quick Start

### Prerequisites

- Node.js 22+ and a client supporting local `stdio` MCP servers.
- An OpenAny API key for data tools: [API Keys](https://openany.si/dashboard/?page=api-keys), [setup guide](https://openany.si/setup.md), [usage and costs](https://openany.si/dashboard/?page=usage).
- Utility tools work without a key.

### Configure Your Client

For clients using `mcpServers`, add this to private settings. Other hosts register the same command, arguments and environment through their MCP settings or CLI.

```json
{
  "mcpServers": {
    "stock-fundamentals-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/stock-fundamentals-research-mcp"
      ],
      "env": {
        "OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"
      }
    }
  }
}
```

Store `OPENANY_API_KEY` in private client settings or the inherited environment. Omit `env` for utility-only use. Keep real keys out of chat and repositories.

### Verify It Works

- **Without an API key:** Inspect `get_company_facts` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Read company facts for a ticker:** use `get_company_facts` as an independent operation; inspect its inputs and available fields below.
- **Read income statements for a ticker and period:** use `get_income_statements` as an independent operation; inspect its inputs and available fields below.
- **Read balance sheets for a ticker and period:** use `get_balance_sheets` as an independent operation; inspect its inputs and available fields below.
- **Additional record checks:** select the other 3 data tools from Tools Reference when the question needs them.
- **Research method:** Confirm the ticker and market, align statement periods and currencies, and inspect ownership disclosures separately using filing dates. Keep company facts, financial statements and lagged disclosures in distinct evidence groups.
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
| Answer the research question | Compare a supplied company's financial statements and disclosed ownership records. | A period-aligned company-data brief with disclosure dates, units and missing values. |
| Check differences between records | Compare two supplied reporting periods; distinguish statement changes from the timing of institutional or insider disclosures. | Ticker / market  /  Statement or disclosure  /  Period / filing date  /  Currency / units  /  Observed value  /  Missing context |
| Plan the next verification | Establish the company and market context; Compare income records on matched periods; Check assets and liabilities without mixing reporting units | Sourced observations, counterexamples and open checks |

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

get_workflow returns instructions for your client; it makes no data or model call. Select language: "en" for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| research | Compare a supplied company's financial statements and disclosed ownership records. | Confirm the ticker and market, align statement periods and currencies, and inspect ownership disclosures separately using filing dates. Keep company facts, financial statements and lagged disclosures in distinct evidence groups. |
| evidence_brief | A period-aligned company-data brief with disclosure dates, units and missing values. | Ticker / market  /  Statement or disclosure  /  Period / filing date  /  Currency / units  /  Observed value  /  Missing context |

### Companion Skill (Optional)

The [companion Skill](skills/stock-fundamentals-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "For my ticker, compare income and balance-sheet records for matching periods before summarizing disclosed ownership."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `get_company_facts`, `get_income_statements`, `get_balance_sheets`, `get_institutional_holdings`, `get_beneficial_ownership`, `get_insider_ownership`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Confirm the ticker and market, align statement periods and currencies, and inspect ownership disclosures separately using filing dates. Keep company facts, financial statements and lagged disclosures in distinct evidence groups.
4. Retain evidence using these columns: Ticker / market | Statement or disclosure | Period / filing date | Currency / units | Observed value | Missing context. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A period-aligned company-data brief with disclosure dates, units and missing values. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Compare a supplied company's financial statements and disclosed ownership records. Confirm the ticker and market, align statement periods and currencies, and inspect ownership disclosures separately using filing dates. Keep company facts, financial statements and lagged disclosures in distinct evidence groups.

### What evidence should I retain?

Ticker / market | Statement or disclosure | Period / filing date | Currency / units | Observed value | Missing context. A period-aligned company-data brief with disclosure dates, units and missing values.

### What are the domain-specific scope limits?

Keep statement periods, currencies, markets, filing dates and disclosed holdings distinct. Ownership records are lagged disclosures, not live positions. These read-only tools do not provide investment recommendations or place trades.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 6 data tools follow current OpenAny pricing. Inspect get_tool_info before calling. Client model costs are separate.

### Do I need a platform account or browser cookies?

Data calls use OPENANY_API_KEY. The MCP configuration does not require a personal platform account or browser cookies, and does not grant access to unprovided private account data.

### Which clients work, and what can I try without a key?

Use a standard local stdio MCP client. The configuration JSON applies to hosts using mcpServers; other clients register the same command. Without a key, inspect tools, read guides and discover related capabilities.

### Can I treat missing fields as zero or infer complete coverage?

No. Preserve object identity, source, filters and sample scope. Mark missing values unknown; the returned sample does not represent uncollected records.

### Who writes the report and exports files?

Your client agent analyzes and writes; Markdown/CSV export requires its file tools. The MCP returns data and guides rather than generating a report. Discover missing capabilities with search_openany_capabilities or the general OpenAny MCP.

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

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

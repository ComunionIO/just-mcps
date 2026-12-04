# china-company-risk-mcp: Chinese Company Due Diligence & Supplier Risk Screening MCP

MCP server for Chinese company due diligence & supplier screening: risk scans, business exceptions, administrative penalties, and case filings. Built for Claude, Cursor, and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/china-company-risk-mcp.svg)](https://www.npmjs.com/package/@openanysi/china-company-risk-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

`@openanysi/china-company-risk-mcp` is a lightweight Chinese company due diligence, KYB, and supplier risk-screening MCP (Model Context Protocol) server powered by [OpenAny](https://openany.si/). It works out of the box with **Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, and any standard local `stdio` MCP client.

With a single OpenAny API key, your agent can screen a Chinese company by its full registered name or Unified Social Credit Code, inspect risk dimension counts, business exceptions, administrative penalties, and case filings, and assemble factual, dated due-diligence checklists and multi-supplier comparison tables.

**Best For / Not For**

- **Best For:** Chinese company and supplier screening using full registered names or credit codes.
- **Best For:** Reviewing risk scans, business exceptions, penalties, and role-aware case filings.
- **Best For:** Dated, factual due-diligence checklists in Claude or Cursor.
- **Not For:** Formal legal advice, compliance certification, or a guarantee of zero risk.
- **Not For:** Searching companies by vague brand names or inferring identity from domains.
- **Not For:** Exhaustive litigation discovery, automated risk scoring, or company-record changes.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why china-company-risk-mcp?](#why-china-company-risk-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example: Supplier Risk Screening Checklist](#end-to-end-example-supplier-risk-screening-checklist)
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

- **Node.js 22 or later**
- A local `stdio` MCP client (**Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, or any standard MCP host)
- An **OpenAny API key** for data tools—create one in [API Keys](https://openany.si/dashboard/?page=api-keys), follow the [setup guide](https://openany.si/setup.md), and review [usage and costs](https://openany.si/dashboard/?page=usage) (utility tools work without a key)

### Configure Your Client

[<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Desktop](https://modelcontextprotocol.io/docs/develop/connect-local-servers) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cursor.svg" width="20" height="20" alt=""> Cursor](https://cursor.com/docs/context/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/windsurf.svg" width="20" height="20" alt=""> Windsurf](https://docs.windsurf.com/windsurf/cascade/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cline.svg" width="20" height="20" alt=""> Cline](https://docs.cline.bot/mcp/mcp-overview) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Code](https://code.claude.com/docs/en/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openai.svg" width="20" height="20" alt=""> Codex](https://developers.openai.com/codex/mcp/)

**Run with npx (no global installation required):**

```bash
npx -y @openanysi/china-company-risk-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "china-company-risk-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/china-company-risk-mcp"],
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
claude mcp add --transport stdio china-company-risk-mcp -- npx -y @openanysi/china-company-risk-mcp
```

**Codex**

```bash
codex mcp add china-company-risk-mcp -- npx -y @openanysi/china-company-risk-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

Restart or refresh your client, then try:

- **Without an API key:** *"Inspect `scan_company_risk` with `get_tool_info`, then load `company-risk-review` using `get_workflow` with `language: "en"`. Show the required inputs and current pricing without querying a company."*
- **With an API key:** *"Review this Chinese supplier using its full registered name. Check current tool pricing first, run a company risk scan, and inspect any relevant business exceptions, penalties, or case filings while preserving dates and gaps."*

## Key Features

- **Pay-Per-Call KYB & Supplier Screening:** Authenticate with `OPENANY_API_KEY`—no separate enterprise credit-platform contract required.
- **Company Risk Dimension Scan:** Run `scan_company_risk` to inspect risk dimensions and record counts before drilling into details.
- **Business Exception Review:** Fetch business exception records (`get_business_exceptions`) to build a dated status timeline.
- **Administrative Penalty Lookup:** Query administrative penalties (`get_administrative_penalties`) with an optional `date_from` (`YYYY-MM-DD`) lower bound.
- **Role-Aware Case Filings:** Retrieve case filings (`get_case_filings`) optionally filtered by `year` and party `role`.
- **Built-in Due-Diligence Playbooks:** Load bilingual (`zh` / `en`) guides for `company-risk-review` and `company-comparison` on demand.
- **Pre-Call Pricing & OpenAny Discovery:** Inspect live schemas (including exact accepted role values) and rates via `get_tool_info`, or discover related APIs via `search_openany_capabilities`.

## Example Prompts

- *"Review my supplier's business exceptions and administrative penalties since `2023-01-01`. Preserve record dates and distinguish current vs. historical status."*
- *"Find case filings for this company in `2025`. Preserve each party role and separate observed facts from follow-up due-diligence questions."*
- *"Compare these three supplied Chinese companies across the same risk dimensions and time scope. Mark failed or empty checks explicitly and export to CSV."*
- *"Using only the risk records I supplied, prepare an executive supplier-screening checklist without making new data calls."*

## Why china-company-risk-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| **Fast China supplier & partner vetting** | Exposes risk scan, business exceptions, penalties, and case filings in one MCP | Screen suppliers inside your existing AI workflow in minutes |
| **Avoiding enterprise KYB subscriptions** | Pay per call via `OPENANY_API_KEY` with upfront `get_tool_info` pricing | Run ad-hoc compliance checks without annual seats |
| **Factual, role-aware legal context** | Preserves record dates, current vs. historical status, and party roles | Prevents conflating plaintiff vs. defendant filings or outdated records |
| **Structured due-diligence outputs** | Ships with bilingual `company-risk-review` and `company-comparison` guides | Produces reviewable checklists and side-by-side supplier tables |
| **Keeping your own agent and LLM** | Your client orchestrates which checks to run, summarizes evidence, and exports CSV/Markdown | Fits into procurement, compliance, and investment research workflows |
| **Expanding to broader B2B research** | Built-in `search_openany_capabilities` catalog discovery | Reuse the same OpenAny key for global B2B enrichment and other APIs |

### Screening Evidence vs. a Formal Risk Conclusion

| Dimension | This MCP | What Needs Further Review |
| --- | --- | --- |
| Identity | Exact registered company name or Unified Social Credit Code | Ambiguous names require identity confirmation before a lookup |
| Coverage | One response for each selected risk dimension | Missing records or failed checks do not establish a clean company |
| Decision | Factual records and follow-up questions | Legal opinions, certification, and procurement decisions need their own review |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| **Supplier Risk Screening** | Runs `scan_company_risk` and targeted follow-up checks | Focused due-diligence checklist with record counts and gaps |
| **Compliance & Penalty Timelines** | Pulls business exceptions and dated administrative penalties | Chronological timeline distinguishing active vs. historical records |
| **Litigation Context Reviews** | Queries `get_case_filings` by year and party role | Role-aware case overview separating facts from follow-up questions |
| **Multi-Supplier Comparison** | Runs identical checks across supplied companies | Side-by-side comparison matrix exported to CSV or Markdown |

## Tools Reference

This MCP server exposes **7 tools**: 4 atomic data tools (require `OPENANY_API_KEY`) and 3 free keyless utility tools. Each data tool sends one request.

### Data Tools

All four data tools require a `request` object containing `searchKey`: the company's **full registered Chinese name** or **Unified Social Credit Code** (not a brand name, domain, or abbreviation).

| Tool | Additional Request Fields | Behavior |
| --- | --- | --- |
| `scan_company_risk` | None | Scans the company's risk dimensions and returned record counts |
| `get_business_exceptions` | None | Retrieves business exception records |
| `get_administrative_penalties` | `date_from` (optional, `YYYY-MM-DD`) | Retrieves administrative penalties from a requested lower date bound |
| `get_case_filings` | `year` (optional integer `1900–2999`); `role` (optional string array) | Retrieves case filings for the requested year and party roles |

Omit `year` for the default all-year query (do not loop year by year). Omit `role` or pass an empty array for all roles; inspect `get_tool_info` for exact accepted Chinese role values. These tools expose no pagination, result-limit, or upper date bound.

#### Typical Returned Fields

| Tool | Returned Data Overview | Evidence Scope |
| --- | --- | --- |
| `scan_company_risk` | Risk-dimension findings and available record counts in returned content. | API capability description; exact keys vary |
| `get_business_exceptions` | Available business-exception findings; exact record/date/status keys are not fixed here. | API capability description; exact keys vary |
| `get_administrative_penalties` | Available administrative-penalty findings for the requested scope. | API capability description; exact keys vary |
| `get_case_filings` | Available case-filing findings for the requested year/roles. | API capability description; exact keys vary |

The server forwards the selected API's business response without defining a fixed output Schema. The overview distinguishes observed samples, published examples, and documented capabilities; it is not a required-field contract. Field names, presence, completeness, and continuation metadata are **provider-dependent**. Missing fields remain unknown. Use continuation values only with inputs actually exposed by the corresponding tool.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | `tool_name` (required, one of the 4 data tool names) | Returns live input schema (including accepted role values), pricing, and limits |
| `get_workflow` | `workflow` (required: `company-risk-review` / `company-comparison`); `language` (optional: `zh` or `en`, default `zh`) | Loads a bilingual due-diligence guide and output template |
| `search_openany_capabilities` | `query` (required, 1–256 chars); `limit` (optional, 1–10, default 5) | Discovers related OpenAny APIs and models without executing them |

## Built-in Workflow Guides

Call `get_workflow` with `language: "en"` for English guides before running supplier or compliance reviews.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `company-risk-review` | Single-company due diligence | Risk-first triage steps, date/role rules, and factual checklist templates |
| `company-comparison` | Comparing multiple Chinese companies | Consistent dimension/scope rules and side-by-side comparison tables |

## End-to-End Example: Supplier Risk Screening Checklist

**Prompt:** *"Screen Chinese supplier `<FULL_REGISTERED_NAME>` for our procurement review. Run a risk scan first, then check business exceptions and administrative penalties since `2023-01-01`, and prepare a factual due-diligence summary."*

**How the Agent Executes:**

1. Loads `company-risk-review` via `get_workflow` (`language: "en"`), and checks current schemas and pricing via `get_tool_info`.
2. Calls `scan_company_risk` with the exact registered company name to identify which risk dimensions have records.
3. Calls `get_business_exceptions` and `get_administrative_penalties` (`date_from: "2023-01-01"`) based on the scan.
4. Calls `get_case_filings` if litigation signals appear, preserving party roles and dates.
5. Compiles a factual checklist separating observed records from follow-up questions and exports Markdown or CSV if file tools are available.

## FAQ

### How much does china-company-risk-mcp cost?

The open-source MCP package is free to use, with no MCP subscription fee. Its 3 utility tools are free and require no API key; its 4 data tools use the selected OpenAny API's current pricing and billing units. Inspect `get_tool_info` before data calls; charges can depend on the API and quantity. Your client's LLM usage is separate.

### Does a response with no records mean the company has no risk?

No. Report the checked dimensions and any empty, missing, or failed results explicitly; a response cannot establish that all legal or operational risks are absent.

### Does it work with Cursor, Claude Desktop, and Claude Code?

Yes. It uses standard local `stdio` MCP. Clients using `mcpServers` can use the configuration above; other hosts can register the same `npx` command, arguments, and `OPENANY_API_KEY` through their MCP settings or CLI.

### What company identifier is required for due-diligence checks?

All four data tools require `searchKey` set to the company's full registered Chinese name or Unified Social Credit Code—not a brand name, domain, or short name.

### What risk signals can it check for supplier screening?

Company risk dimension scans (`scan_company_risk`), business exceptions (`get_business_exceptions`), administrative penalties (`get_administrative_penalties`), and case filings (`get_case_filings`).

### Can I inspect schemas and pricing without an OpenAny API key?

Yes. Omit `env` to run `get_tool_info` (including exact accepted role values and live per-call rates), load bilingual guides via `get_workflow`, and search related capabilities.

### Does this replace formal legal or compliance advice?

No. This MCP returns public risk-record data to support screening and follow-up questions; it is not legal advice or a complete compliance certification.

### How should I handle request timeouts?

Inspect the returned request ID and error status before retrying. To avoid unintended duplicate charges, the server never auto-replays paid business requests.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Invalid `searchKey`/`year`/`date_from`, missing parameters, or missing API key before dispatch | No | Yes, after fixing inputs or credentials |
| **Succeeded** | Returns business payload (risk scan, exceptions, penalties, or case filings) | Yes | No—do not resubmit |
| **Uncertain / Timeout** | Request timed out or connection dropped before a final status returned | Unknown | Verify original request status first before retrying |

## Scope, Data & Billing Notes

- **Execution & Billing:** Data calls are billed to your OpenAny account at current per-call rates even though operations are read-only. Check `get_tool_info` beforehand. Analysis and report drafting use your client's own LLM quota.
- **Sampling & Data Boundaries:** Each tool executes one independent request with no pagination or upper date bound. Absence of returned records does not guarantee zero legal or operational risk.
- **Reporting Standards:** Separate **observed records**, **dates and party roles**, **follow-up questions**, and **check coverage**. Keep missing or failed checks marked as unknown.
- **Network & Privacy:** Running locally over stdio does not mean offline execution—query inputs are sent to OpenAny to fulfill selected requests.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [company-registry-filings-mcp](https://www.npmjs.com/package/@openanysi/company-registry-filings-mcp): Resolve registered company identities and inspect company records and filing metadata.
- [b2b-prospect-research-mcp](https://www.npmjs.com/package/@openanysi/b2b-prospect-research-mcp): B2B company discovery, domain enrichment, domain email search, and known-person email lookup.
- [china-tender-bid-mcp](https://www.npmjs.com/package/@openanysi/china-tender-bid-mcp): Research Chinese tender participants and company tender or award records for procurement research.

## Development

For local checkout setup, tests, and contributor checks, see [CONTRIBUTING.md](CONTRIBUTING.md).

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** built for AI agents, offering **AI models, data and business APIs, tools/MCP servers, and ready-to-call Runs**. With a single OpenAny API key, developers and agents can access external resources on a pay-per-call basis—no juggling vendor integrations or monthly subscriptions.

`china-company-risk-mcp` focuses on Chinese company due diligence and supplier risk screening. When a task calls for global B2B enrichment, other models, or additional tools, your agent can discover them via `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

# b2b-prospect-research-mcp: B2B Company Discovery, Enrichment & Email Finder MCP

MCP server for B2B prospect research & lead generation: company discovery, domain enrichment, and decision-maker email finder, with bilingual guides. Built for Claude, Cursor, and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/b2b-prospect-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/b2b-prospect-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

`@openanysi/b2b-prospect-research-mcp` is a lightweight B2B prospect research and lead-generation MCP (Model Context Protocol) server powered by [OpenAny](https://openany.si/). It works out of the box with **Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, and any standard local `stdio` MCP client.

With a single OpenAny API key—and no monthly sales-intelligence seat subscriptions—your agent can discover target companies matching an ideal customer profile (ICP), enrich company domains, find role-filtered or decision-maker business emails, look up known person emails, and package source-tracked prospect shortlists with returned verification context.

**Best For / Not For**

- **Best For:** Finding companies for a stated ICP and enriching confirmed domains.
- **Best For:** Researching business contact matches while retaining returned verification/provenance context.
- **Best For:** Deduplicated prospect tables and account briefs in Claude or Cursor.
- **Not For:** Automatically sending outreach, modifying CRM records, or managing campaigns.
- **Not For:** Guaranteeing email deliverability or inferring consent from a returned address.
- **Not For:** Inventing missing contact details or treating inferred addresses as confirmed.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why b2b-prospect-research-mcp?](#why-b2b-prospect-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example: ICP Shortlist to Decision-Maker Contacts](#end-to-end-example-icp-shortlist-to-decision-maker-contacts)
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
npx -y @openanysi/b2b-prospect-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "b2b-prospect-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/b2b-prospect-research-mcp"],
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
claude mcp add --transport stdio b2b-prospect-research-mcp -- npx -y @openanysi/b2b-prospect-research-mcp
```

**Codex**

```bash
codex mcp add b2b-prospect-research-mcp -- npx -y @openanysi/b2b-prospect-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

Restart or refresh your client, then try:

- **Without an API key:** *"Use `get_tool_info` to inspect `discover_companies`, then load `company_discovery` using `get_workflow` with `language: "en"`. Explain the parameters and current pricing without querying companies."*
- **With an API key:** *"Find up to 10 software development companies in Europe. Inspect the current price first, explain why each result fits our ICP, and stop after the first page."*

## Key Features

- **Natural-Language Company Discovery:** Find target accounts matching an ICP query (`discover_companies`) with explicit `limit` and `offset` controls.
- **Domain Company Enrichment:** Retrieve available company profile metadata for any known domain (`get_company`).
- **Role & Decision-Maker Email Finder:** Search domain-associated business emails (`find_domain_emails`) filtered by `type`, `department`, `seniority`, `job_titles`, `decision_maker`, `verification_status`, and `provenance`.
- **Person Email Lookup:** Look up an available business email for a known person using `domain` and `full_name` (`find_person_email`).
- **Built-in B2B Research Guides:** Load bilingual (`zh` / `en`) playbooks for `company_discovery`, `company_enrichment`, and `contact_research` on demand.
- **Pre-Call Pricing & Schema Checks:** Inspect live schemas, usage pricing, and known limits via `get_tool_info` before running paid calls.
- **Native Model Analysis & Export:** Uses your client's own LLM to assess ICP fit, deduplicate domains, and export CSV or Markdown prospect lists when file tools are available.

## Example Prompts

- *"Find a first-page sample of 10 European B2B SaaS companies matching our ICP; explain the fit evidence for each match."*
- *"Enrich these five company domains and produce a comparison table with missing fields marked explicitly."*
- *"For `example.com`, research up to 10 decision-maker contacts with a CTO or VP Engineering title, preserving source and verification status."*
- *"Look up the business email for `Jane Doe` at `example.com` and distinguish an unverified address from an absent match."*
- *"Using only the prospect records I supplied, deduplicate domains and export a CSV; do not fetch new data."*

## Why b2b-prospect-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| **Avoiding pricey monthly B2B seat licenses** | Pay per call via `OPENANY_API_KEY` with upfront `get_tool_info` pricing | Run targeted account and contact research without annual contracts |
| **Finding real decision makers, not generic inboxes** | `find_domain_emails` supports `type`, `seniority`, `job_titles`, and `decision_maker` filters | Narrow directly to relevant stakeholders with transparent verification status |
| **Clean, auditable prospect data** | Guides enforce domain deduplication, provenance tracking, and explicit unknown markers | Avoids fabricated emails or unverified outreach claims |
| **Structured B2B workflows** | Ships with 3 bilingual playbooks: discovery, enrichment, and contact research | Standardizes ICP shortlisting and CRM-ready tables |
| **Keeping your own agent and LLM** | Your client controls pagination, scoring, drafting, and CSV/Markdown exports | Integrates straight into Cursor, Claude Desktop, or sales research agents |
| **Pairing B2B leads with company risk or SEO** | Built-in `search_openany_capabilities` catalog discovery | Reuse the same OpenAny key for due diligence, SEO, or ad intelligence |

### How It Fits Prospecting Workflows

| Dimension | This MCP | CRM / Outreach Operations |
| --- | --- | --- |
| Input | ICP descriptions, domains, and known person names | Existing prospect exports can be analyzed without further lookups |
| Output | Research records with explicit unknowns and returned verification context | Deliverability and contact permission need separate verification |
| Operations | Read-only company and contact lookups | Sending messages or writing CRM data is outside this MCP |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| **Target Account Shortlisting** | Runs `discover_companies` against your ICP criteria | Evidence-backed target company shortlist with fit notes |
| **Company List Enrichment** | Calls `get_company` across a supplied domain list | Deduplicated company comparison table with missing fields marked |
| **Decision-Maker Contact Research** | Filters `find_domain_emails` by role/seniority/verification | Sourced stakeholder table with email provenance and verification status |
| **Targeted Person Lookup** | Calls `find_person_email` with domain and full name | Verified/unverified email lookup result with clear absence handling |
| **CRM-Ready Exports** | Uses your client's local file tools to package prospect lists | Clean CSV spreadsheets or Markdown account briefs |

## Tools Reference

This MCP server exposes **7 tools**: 4 atomic data tools (require `OPENANY_API_KEY`) and 3 free keyless utility tools. A successful primary call uses one API request; compatible fallback may add one backup request.

### Data Tools

| Tool | Required Input | Optional Inputs | Behavior |
| --- | --- | --- | --- |
| `discover_companies` | `query` | `limit` (`1–100`), `offset` (`0–10000`) | Discovers companies matching a natural-language ICP query |
| `get_company` | `domain` | None | Retrieves available company profile data for a domain |
| `find_domain_emails` | `domain` | `limit` (`1–100`), `offset`, `type`, `department`, `seniority`, `job_titles`, `decision_maker`, `verification_status`, `provenance` | Finds business email records associated with a domain |
| `find_person_email` | `domain`, `full_name` | None | Looks up an available email match for a specific person and domain |

Provide a bare company domain such as `example.com`. For `find_domain_emails`: `type` is `personal` or `generic`; `verification_status` accepts `valid`, `accept_all`, `unknown`; `provenance` is `found` or `inferred`; `department`, `seniority`, `job_titles`, and `verification_status` accept comma-separated strings.

#### Typical Returned Fields

| Tool | Returned Data Overview | Evidence Scope |
| --- | --- | --- |
| `discover_companies` | Company discovery results and available result metadata; individual company keys vary. | API capability description; exact keys vary |
| `get_company` | Available company names, descriptions, and profile metadata for the domain. | API capability description; exact keys vary |
| `find_domain_emails` | Business email matches and available position metadata; retain verification and provenance information when returned. | API capability description; exact keys vary |
| `find_person_email` | Available email and position information for the supplied person/domain match; absence is not a fabricated address. | API capability description; exact keys vary |

The server forwards the selected API's business response without defining a fixed output Schema. The overview distinguishes observed samples, published examples, and documented capabilities; it is not a required-field contract. Field names, presence, completeness, and continuation metadata are **provider-dependent**. Missing fields remain unknown. Use continuation values only with inputs actually exposed by the corresponding tool.

### Automatic Fallback

Compatible fallback is **enabled by default** for `find_domain_emails`, `get_company`. Before execution, `get_tool_info` inspects both routes and discloses their prices, ceilings and supported scope. One tool call makes at most two OpenAny business requests, with a backup only after a confirmed safe, uncharged failure. Successful empty or partial results, unknown outcomes, timeouts, charged failures, authentication/balance/input errors, changed contracts and cancellation do not trigger a switch.

- Set `allow_fallback: false` to use only the primary route.
- `max_total_cost_usd` optionally sets a positive decimal USD ceiling (up to six decimal places). If omitted, the largest inspected route ceiling is used; any existing `max_cost_usd` also limits the backup. This is a per-call ceiling, not a research-session budget. No finite inspected ceiling means no automatic backup.
- Each route has its own input and sample scope. Unsupported filters or source-specific cursors stop switching; the MCP never drops those conditions to force a match. Inspect current scope rather than assuming identical coverage.

| Tool | Backup scope |
| --- | --- |
| `find_domain_emails` | Same domain-email operation using POST; preserves filters and numeric offset. This shares the primary data service, so it is not independent outage coverage. |
| `get_company` | Same bare company domain without protocol, www prefix or path. Backup company fields may differ; the returned domain must match. |

`fallback.used` and `fallback.attempts` identify available request IDs, statuses, timing and reported costs. `source_payload` retains the original backup response; available fields and payload layouts can differ. Keep unreported costs and missing fields unknown. Do not continue a backup cursor through the primary route. Both contracts must be inspected first; failed primary inspection fails closed. Analysis and writing remain with your client Agent.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | `tool_name` (required, one of the 4 data tool names) | Returns current input schema, usage pricing, and known limits |
| `get_workflow` | `workflow` (required: `company_discovery` / `company_enrichment` / `contact_research`); `language` (optional: `zh` or `en`, default `zh`) | Loads a bilingual B2B research guide and output template |
| `search_openany_capabilities` | `query` (required, 1–256 chars); `limit` (optional, 1–10, default 5) | Discovers related OpenAny APIs and models without executing them |

## Built-in Workflow Guides

Call `get_workflow` with `language: "en"` for English playbooks before running multi-step prospecting.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `company_discovery` | Translating an ICP into a company shortlist | Query scoping, page-size guidance, and evidence-backed fit templates |
| `company_enrichment` | Enriching a supplied list of domains | Domain normalization, deduplication, and comparison-table rules |
| `contact_research` | Finding and vetting business contacts | Role filtering, provenance/verification handling, and contact-table templates |

## End-to-End Example: ICP Shortlist to Decision-Maker Contacts

**Prompt:** *"Discover 10 mid-market logistics software companies in Germany, enrich the top 3 domains, and find up to 5 decision-maker contacts per domain with verification status preserved."*

**How the Agent Executes:**

1. Loads `company_discovery` and `contact_research` via `get_workflow` (`language: "en"`), and inspects pricing with `get_tool_info`.
2. Calls `discover_companies` (`limit: 10`) and selects 3 best-fit company domains.
3. Calls `get_company` for each selected domain to compile profile details and mark missing fields.
4. Calls `find_domain_emails` (`decision_maker: true`, `limit: 5`) per domain, keeping `verification_status` and `provenance` intact.
5. Exports a deduplicated Markdown brief or CSV prospect sheet if local file tools are available.

## FAQ

### How much does b2b-prospect-research-mcp cost?

The open-source MCP package is free to use, with no MCP subscription fee. Its 3 utility tools are free and require no API key; its 4 data tools use the selected OpenAny API's current pricing and billing units. Inspect `get_tool_info` before data calls; charges can depend on the API and quantity. Your client's LLM usage is separate.

### Does an email match guarantee deliverability or permission to contact?

No. Preserve the returned verification and provenance context; an address match does not confirm inbox delivery or permission for outreach.

### Does it work with Cursor, Claude Desktop, and Claude Code?

Yes. It uses standard local `stdio` MCP. Clients using `mcpServers` can use the configuration above; other hosts can register the same `npx` command, arguments, and `OPENANY_API_KEY` through their MCP settings or CLI.

### Can I filter domain emails by role or decision makers?

Yes. `find_domain_emails` supports optional filters for `type`, `department`, `seniority`, `job_titles`, `decision_maker`, `verification_status`, and `provenance`.

### Can I look up a specific person's business email?

Yes. Pass the company `domain` and `full_name` to `find_person_email` to look up an available business email match.

### Can I inspect pricing or try it without an OpenAny API key?

Yes. Omit `env` to inspect live schemas and pricing via `get_tool_info`, load bilingual B2B research guides via `get_workflow`, and search related APIs via `search_openany_capabilities`.

### Does it automatically send outreach emails?

No. This MCP server is read-only for company and contact research—it does not send emails or modify external CRMs.

### How should I handle request timeouts?

Inspect the returned request ID and error status before retrying. To avoid unintended duplicate charges, the server never auto-replays paid business requests.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Invalid domain/filters, missing parameters, or missing API key before dispatch | No | Yes, after fixing inputs or credentials |
| **Succeeded** | Returns business payload (company records or email matches) | Yes | No—do not resubmit |
| **Uncertain / Timeout** | Request timed out or connection dropped before a final status returned | Unknown | Verify original request status first before retrying |

## Scope, Data & Billing Notes

- **Execution & Billing:** Data calls are billed to your OpenAny account at current per-call rates even though operations are read-only. Check `get_tool_info` beforehand. Analysis and list formatting use your client's own LLM quota.
- **Sampling & Data Boundaries:** A successful primary call makes one request; compatible fallback may add one backup and does not auto-crawl full directories. Email verification values (`valid`, `accept_all`, `unknown`) and provenance (`found`, `inferred`) should be preserved as returned.
- **Reporting Standards:** Separate **observed records**, **verification/provenance status**, **ICP fit notes**, and **sample coverage**. Keep missing fields marked as unknown.
- **Network & Privacy:** Running locally over stdio does not mean offline execution—query inputs are sent to OpenAny to fulfill selected requests.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [company-registry-filings-mcp](https://www.npmjs.com/package/@openanysi/company-registry-filings-mcp): Resolve registered company identities and inspect company records and filing metadata.
- [china-company-risk-mcp](https://www.npmjs.com/package/@openanysi/china-company-risk-mcp): Chinese company risk scans, business exceptions, administrative penalties, and case filings.
- [contact-hygiene-mcp](https://www.npmjs.com/package/@openanysi/contact-hygiene-mcp): Check supplied email addresses, disposable-email flags and phone-number formatting.

## Development

For local checkout setup, tests, and contributor checks, see [CONTRIBUTING.md](CONTRIBUTING.md).

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** built for AI agents, offering **AI models, data and business APIs, tools/MCP servers, and ready-to-call Runs**. With a single OpenAny API key, developers and agents can access external resources on a pay-per-call basis—no juggling vendor integrations or monthly subscriptions.

`b2b-prospect-research-mcp` focuses on B2B company discovery, enrichment, and business contact research. When a task calls for company risk checks, SEO data, other models, or additional tools, your agent can discover them via `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

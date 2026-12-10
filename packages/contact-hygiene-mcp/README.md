# Email Verification MCP Server: Email, Disposable-Email & Phone Format Checks

**Email Verification MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: verify email addresses, flag disposable emails and validate phone-number formats. Install with `npx -y @openanysi/contact-hygiene-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/contact-hygiene-mcp.svg)](https://www.npmjs.com/package/@openanysi/contact-hygiene-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to check supplied email addresses, disposable-email flags and phone-number formatting for contact data quality.

Designed for CRM maintainers and contact-data teams, it supplies evidence your agent can turn into a contact-quality table separating verification, disposable flags and number formatting.

**Best For / Not For**

- **Best For:** Verify an email address to preserve verification uncertainty rather than inventing deliverability.
- **Best For:** Check disposable email to separate disposable-email signals from delivery status.
- **Best For:** Validate phone formatting to normalize documented phone formats without implying live checks.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why contact-hygiene-mcp?](#why-contact-hygiene-mcp)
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
npx -y @openanysi/contact-hygiene-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "contact-hygiene-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/contact-hygiene-mcp"],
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
claude mcp add --transport stdio contact-hygiene-mcp -- npx -y @openanysi/contact-hygiene-mcp
```

**Codex**

```bash
codex mcp add contact-hygiene-mcp -- npx -y @openanysi/contact-hygiene-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `verify_email` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Verify an email address:** use `verify_email` as an independent operation; inspect its inputs and available fields below.
- **Check disposable email:** use `check_disposable_email` as an independent operation; inspect its inputs and available fields below.
- **Validate phone formatting:** use `validate_phone_format` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Supplied contact; Check type; Returned status; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Check supplied email and phone records for contact-data quality."
- "Check my supplied email addresses and format my phone numbers without sending any messages."
- "Do not interpret formatting as phone reachability or an email status as permission for outreach."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why contact-hygiene-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Verify an email address | Use `verify_email` with `email` | Preserve verification uncertainty rather than inventing deliverability |
| Check disposable email | Use `check_disposable_email` with `email` | Separate disposable-email signals from delivery status |
| Validate phone formatting | Use `validate_phone_format` with `request` | Normalize documented phone formats without implying live checks |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Verify an email address | Choose `verify_email` with the identifiers and inputs required by its current contract. | Sourced evidence to help preserve verification uncertainty rather than inventing deliverability. |
| Check disposable email | Choose `check_disposable_email` with the identifiers and inputs required by its current contract. | Sourced evidence to help separate disposable-email signals from delivery status. |
| Email and Phone Validation brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Most tools make one request; email verification permits one inspected backup after a confirmed safe, uncharged failure. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `verify_email` | `email` (string, required); `max_cost_usd` (string, optional); `allow_fallback` (boolean, optional, default true); `max_total_cost_usd` (positive USD decimal string, optional) | Verify an email address | `email`, `status`, `catchAll`, `disposable`, `domain`, `score`, `certainty`; provider-dependent; optional fields may be absent. |
| `check_disposable_email` | `email` (string, required) | Check disposable email | `is_disposable_email`, `is_free_email`; provider-dependent; optional fields may be absent. |
| `validate_phone_format` | `request` (object, required) | Validate phone formatting | `detected_telephone_number`, `formatted_telephone_number`, `telephone_number_type`, `original_network_details`; provider-dependent; optional fields may be absent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.

For `validate_phone_format`, `request.telephone_number` must contain digits without a leading `+`. A national number needs `request.input_format` as an ISO3 country code; `request.output_format` can request `E164`, `PLUS_E164`, `NATIONAL` or an ISO3 country format. `verify_email` accepts optional `max_cost_usd`. Its runtime controls are `allow_fallback` (boolean, default `true`) and `max_total_cost_usd` (positive USD decimal string, at most six fractional digits). `get_tool_info` inspects both route quotes. At most one backup runs after a confirmed safe, uncharged failure; timeout, unknown state and successful empty results do not trigger it. Fields and status vocabulary may differ between routes.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**`validate_phone_format`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.input_format` | Optional | string |
| `request.output_format` | Optional | string |
| `request.telephone_number` | Required within parent | string; ^[0-9]+$ (length 1–…) |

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
| `research` | Planning email and phone validation | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected email and phone validation records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/contact-hygiene/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Check my supplied email addresses and format my phone numbers without sending any messages."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `verify_email`, `check_disposable_email`, `validate_phone_format`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Verify supplied email addresses and disposable flags separately. Phone formatting uses digits without a leading plus; a national number needs the documented country format. Preserve unknown and catch-all outcomes.
4. Retain evidence using these columns: Supplied contact | Check type | Returned status | Unknown / catch-all | Source time | Follow-up. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`verify_email` requires `email`; `check_disposable_email` requires `email`; `validate_phone_format` requires `request`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Supplied contact; Check type; Returned status before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.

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
- **Sampling & Data Boundaries:** Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [b2b-prospect-research-mcp](https://www.npmjs.com/package/@openanysi/b2b-prospect-research-mcp): B2B company discovery, domain enrichment, domain email search, and known-person email lookup.
- [company-registry-filings-mcp](https://www.npmjs.com/package/@openanysi/company-registry-filings-mcp): Resolve registered company identities and inspect company records and filing metadata.
- [ip-network-intelligence-mcp](https://www.npmjs.com/package/@openanysi/ip-network-intelligence-mcp): Look up supplied public IP and ASN records and parse User-Agent strings.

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

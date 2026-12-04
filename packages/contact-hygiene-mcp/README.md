# contact-hygiene-mcp: Email and Phone Validation MCP

MCP server to check supplied email addresses, disposable-email flags and phone-number formatting for contact data quality. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/contact-hygiene-mcp.svg)](https://www.npmjs.com/package/@openanysi/contact-hygiene-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Check supplied email addresses, disposable-email flags and phone-number formatting for contact data quality. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Verify supplied email addresses and disposable flags separately. Phone formatting uses digits without a leading plus; a national number needs the documented country format. Preserve unknown and catch-all outcomes.

A contact-quality table separating verification, disposable flags and number formatting.

**Best For / Not For**
- **Best For:** CRM maintainers and contact-data teams.
- **Best For:** Check supplied email and phone records for contact-data quality.
- **Best For:** Do not interpret formatting as phone reachability or an email status as permission for outreach.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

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
    "contact-hygiene-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/contact-hygiene-mcp"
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

- **Without an API key:** Inspect `verify_email` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Verify an email address:** use `verify_email` as an independent operation; inspect its inputs and available fields below.
- **Check disposable email:** use `check_disposable_email` as an independent operation; inspect its inputs and available fields below.
- **Validate phone formatting:** use `validate_phone_format` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Verify supplied email addresses and disposable flags separately. Phone formatting uses digits without a leading plus; a national number needs the documented country format. Preserve unknown and catch-all outcomes.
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
| Answer the research question | Check supplied email and phone records for contact-data quality. | A contact-quality table separating verification, disposable flags and number formatting. |
| Check differences between records | Do not interpret formatting as phone reachability or an email status as permission for outreach. | Supplied contact  /  Check type  /  Returned status  /  Unknown / catch-all  /  Source time  /  Follow-up |
| Plan the next verification | Preserve verification uncertainty rather than inventing deliverability; Separate disposable-email signals from delivery status; Normalize documented phone formats without implying live checks | Sourced observations, counterexamples and open checks |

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

**validate_phone_format**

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

get_workflow returns instructions for your client; it makes no data or model call. Select language: "en" for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| research | Check supplied email and phone records for contact-data quality. | Verify supplied email addresses and disposable flags separately. Phone formatting uses digits without a leading plus; a national number needs the documented country format. Preserve unknown and catch-all outcomes. |
| evidence_brief | A contact-quality table separating verification, disposable flags and number formatting. | Supplied contact  /  Check type  /  Returned status  /  Unknown / catch-all  /  Source time  /  Follow-up |

### Companion Skill (Optional)

The [companion Skill](skills/contact-hygiene/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Check my supplied email addresses and format my phone numbers without sending any messages."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `verify_email`, `check_disposable_email`, `validate_phone_format`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Verify supplied email addresses and disposable flags separately. Phone formatting uses digits without a leading plus; a national number needs the documented country format. Preserve unknown and catch-all outcomes.
4. Retain evidence using these columns: Supplied contact | Check type | Returned status | Unknown / catch-all | Source time | Follow-up. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A contact-quality table separating verification, disposable flags and number formatting. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Check supplied email and phone records for contact-data quality. Verify supplied email addresses and disposable flags separately. Phone formatting uses digits without a leading plus; a national number needs the documented country format. Preserve unknown and catch-all outcomes.

### What evidence should I retain?

Supplied contact | Check type | Returned status | Unknown / catch-all | Source time | Follow-up. A contact-quality table separating verification, disposable flags and number formatting.

### What are the domain-specific scope limits?

Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 3 data tools follow current OpenAny pricing. Inspect get_tool_info before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

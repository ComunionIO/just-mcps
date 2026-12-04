# contact-hygiene-mcp: Email and Phone Validation MCP

MCP server to check supplied email addresses, disposable-email flags and phone-number formatting for contact data quality. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/contact-hygiene-mcp.svg)](https://www.npmjs.com/package/@openanysi/contact-hygiene-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Check supplied email addresses, disposable-email flags and phone-number formatting for contact data quality. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

**Best For / Not For**

- **Best For:** sourced comparisons within the supported platform and task scope.
- **Best For:** turning available records into an evidence table and research brief in Claude, Cursor or another MCP client.
- **Best For:** analyzing supplied outputs without additional data calls.
- **Not For:** account automation, publishing, purchases or hidden multi-request workflows.
- **Not For:** complete population statistics or claims unsupported by the collected sample.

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

- 3 atomic tools for the operations listed below.
- Current parameters and prices available through `get_tool_info`.
- Two English/Chinese workflow guides for research and evidence briefs.
- A packaged optional companion Skill using the same guide texts.
- Client-controlled pagination, comparisons and supported CSV/Markdown exports.
- Broader capability discovery through the OpenAny catalog.

## Example Prompts

- "Check the email addresses I supply for verification and disposable-email signals. Validate my phone numbers using international digits without +; preserve unknown and catch-all outcomes."
- "Compare the records returned by the relevant tools; keep identifiers, dates and missing values."
- "Turn the collected sample into an evidence brief. Separate observations from hypotheses."
- "Use only the results I provide. Make no new data calls; organize them into a comparison table."

## Why contact-hygiene-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Focused scope | Read-only tools for one research domain | A small, inspectable tool set |
| Spending control | Read current pricing before individual requests | Explicit decisions about each paid call |
| Evidence quality | Preserve source records and sample limits | Reviewable comparisons and briefs |
| Flexible reporting | Your client performs analysis and writing | Use your chosen model and file tools |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Source collection | Select the relevant tools and request a bounded sample | Linked evidence table |
| Comparative research | Compare matching records and their scope | Comparison table with missing fields |
| Evidence brief | Load `evidence_brief` and analyze existing outputs | Markdown brief and next questions |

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

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Built-in Workflow Guides

`get_workflow` returns instructions and templates for your client. It makes no data or model call and does not itself generate a report.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `research` | Planning and collecting a scoped sample | Call selection, identifier checks and an evidence-table template |
| `evidence_brief` | Reporting from collected or supplied records | Sourced findings, gaps and next questions |

### Companion Skill (Optional)

The [companion Skill](skills/contact-hygiene/SKILL.md) contains the same bilingual guides. Install that directory only if your client supports Skills. The MCP guides remain usable independently.

## End-to-End Example

**Prompt:** "Check the email addresses I supply for verification and disposable-email signals. Validate my phone numbers using international digits without +; preserve unknown and catch-all outcomes."

**How the Agent Executes:**

1. Load `research` with `language: "en"` and clarify the question, identifiers and budget.
2. Inspect `get_tool_info` for each selected data tool.
3. Make the approved individual calls. Reuse identifiers only after inspecting the actual returned records.
4. Preserve sources and missing fields, then load `evidence_brief` to summarize observations and hypotheses.
5. Write Markdown or CSV locally if the client provides file tools.

## FAQ

### How much does contact-hygiene-mcp cost?

The Apache-2.0 package is free to use. The 3 utility tools are free and keyless; the 3 data tools follow current OpenAny API pricing. Inspect `get_tool_info` before calling. Your client's model costs are separate.

### Does it work with Cursor, Claude Desktop and Claude Code?

Yes, it uses standard local `stdio` MCP. The JSON above applies to hosts using `mcpServers`; other clients register the same launch command through their own settings.

### Can I try it without an API key?

Yes. Use the three utility tools to read parameters, guides and capability candidates. Data requests require `OPENANY_API_KEY`.

### Does the MCP write the final report?

Your client agent writes the report. `get_workflow` supplies instructions and a template; data tools supply the evidence.

### Does it paginate or retry automatically?

Pagination is client-controlled. Email verification allows at most one inspected backup after a confirmed safe, uncharged failure. Success, empty results and uncertain execution do not trigger a backup.

### What if I need another capability?

Use `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/). Discovery does not automatically execute or install another service.

### How should I handle timeouts?

Keep the request ID and check the original outcome before another call. A missing final response does not prove that the request was uncharged.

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

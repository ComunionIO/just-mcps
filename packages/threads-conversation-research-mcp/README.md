# threads-conversation-research-mcp: Threads Conversation Research MCP

MCP server to research Threads posts and public profiles for conversation briefs. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/threads-conversation-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/threads-conversation-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research Threads posts and public profiles for conversation briefs. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Search a query, inspect selected post URLs and confirm known profile handles. Keep original post context, profile identity and any backup sample differences visible.

A conversation-evidence brief with attributed problems and follow-up questions.

**Best For / Not For**
- **Best For:** social researchers and product teams.
- **Best For:** Research public Threads conversations about a supplied product problem.
- **Best For:** Compare comments or statements only within the returned scope; do not treat the sample as representative demand.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why threads-conversation-research-mcp?](#why-threads-conversation-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Compatible Fallbacks](#compatible-fallbacks)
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
    "threads-conversation-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/threads-conversation-research-mcp"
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

- **Without an API key:** Inspect `search_posts` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search posts:** use `search_posts` as an independent operation; inspect its inputs and available fields below.
- **Get post:** use `get_post` as an independent operation; inspect its inputs and available fields below.
- **Get profile:** use `get_profile` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Search a query, inspect selected post URLs and confirm known profile handles. Keep original post context, profile identity and any backup sample differences visible.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research public Threads conversations about a supplied product problem."
- "Search my product problem and show candidate post URLs before reading the discussions I choose."
- "Compare comments or statements only within the returned scope; do not treat the sample as representative demand."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why threads-conversation-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search posts | Use `search_posts` with `query` | Discover relevant conversation candidates |
| Get post | Use `get_post` with `url` | Inspect the selected post context |
| Get profile | Use `get_profile` with `handle` | Check the supplied speaker identity |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Research public Threads conversations about a supplied product problem. | A conversation-evidence brief with attributed problems and follow-up questions. |
| Check differences between records | Compare comments or statements only within the returned scope; do not treat the sample as representative demand. | Post URL  /  Handle  /  Query / source  /  Attributed statement  /  Problem hypothesis  /  Coverage |
| Plan the next verification | Discover relevant conversation candidates; Inspect the selected post context; Check the supplied speaker identity | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool makes one primary request; listed tools can make one compatible backup request after a safe uncharged failure. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_posts` | `end_date` (string, optional); `query` (string, required); `start_date` (string, optional); `trim` (boolean, optional) | Search posts | `code`, `caption`, `user`; fields and completeness are provider-dependent. |
| `get_post` | `trim` (boolean, optional); `url` (string, required) | Get post | `code`, `caption`, `user`; fields and completeness are provider-dependent. |
| `get_profile` | `handle` (string, required) | Get profile | `username`, `full_name`, `follower_count`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Research public Threads posts and known handles. Search dates constrain the sample; post URLs and profile handles are different identifiers. Do not publish, message or infer full conversation coverage.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Compatible Fallbacks

The following tools have a compatible backup enabled by default. Inspect `get_tool_info` for both current quotes. A request uses at most two physical attempts; a backup requires a confirmed safe, uncharged failure. Unknown execution or billing, timeouts, authentication/input errors, and successful empty or partial results do not switch routes.

| Tool | Backup scope |
| --- | --- |
| `search_posts` | Public first-page samples; date bounds are preserved for search. Post trimming is supported only when omitted or false. |
| `get_post` | Public first-page samples; date bounds are preserved for search. Post trimming is supported only when omitted or false. |
| `get_profile` | Public first-page samples; date bounds are preserved for search. Post trimming is supported only when omitted or false. |

Only these tools accept `allow_fallback` (optional boolean, default `true`) and `max_total_cost_usd` (optional positive decimal USD string, up to six decimal places). The default total ceiling is the larger inspected route quote. Existing `max_cost_usd` remains a stricter cap. Set `allow_fallback: false` for the primary route only. Backup layouts and coverage may differ; preserve the returned source payload and sample labels, and keep cursors within their original route.

## Built-in Workflow Guides

get_workflow returns instructions for your client; it makes no data or model call. Select language: "en" for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| research | Research public Threads conversations about a supplied product problem. | Search a query, inspect selected post URLs and confirm known profile handles. Keep original post context, profile identity and any backup sample differences visible. |
| evidence_brief | A conversation-evidence brief with attributed problems and follow-up questions. | Post URL  /  Handle  /  Query / source  /  Attributed statement  /  Problem hypothesis  /  Coverage |

### Companion Skill (Optional)

The [companion Skill](skills/threads-conversation-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search my product problem and show candidate post URLs before reading the discussions I choose."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_posts`, `get_post`, `get_profile`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search a query, inspect selected post URLs and confirm known profile handles. Keep original post context, profile identity and any backup sample differences visible.
4. Retain evidence using these columns: Post URL | Handle | Query / source | Attributed statement | Problem hypothesis | Coverage. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A conversation-evidence brief with attributed problems and follow-up questions. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Research public Threads conversations about a supplied product problem. Search a query, inspect selected post URLs and confirm known profile handles. Keep original post context, profile identity and any backup sample differences visible.

### What evidence should I retain?

Post URL | Handle | Query / source | Attributed statement | Problem hypothesis | Coverage. A conversation-evidence brief with attributed problems and follow-up questions.

### What are the domain-specific scope limits?

Research public Threads posts and known handles. Search dates constrain the sample; post URLs and profile handles are different identifiers. Do not publish, message or infer full conversation coverage.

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
- **Sampling & Data Boundaries:** Research public Threads posts and known handles. Search dates constrain the sample; post URLs and profile handles are different identifiers. Do not publish, message or infer full conversation coverage.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

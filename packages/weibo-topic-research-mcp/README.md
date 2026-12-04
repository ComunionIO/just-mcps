# weibo-topic-research-mcp: Weibo Topic Research MCP

MCP server to research Weibo posts, topics and comment samples with preserved sources. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/weibo-topic-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/weibo-topic-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research Weibo posts, topics and comment samples with preserved sources. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Set start/end dates and hours before searching. Reuse actual post IDs for detail and comment reads, preserve the chosen sorting, and report only the collected window and sample.

A dated topic-evidence table and a brief of questions, reactions and coverage gaps.

**Best For / Not For**
- **Best For:** Chinese brand and topic-research teams.
- **Best For:** Research how a launch topic was discussed on Weibo during an explicit time window.
- **Best For:** Compare two supplied time windows with the same keyword and sorting; avoid calling the sample a platform-wide trend.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why weibo-topic-research-mcp?](#why-weibo-topic-research-mcp)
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
    "weibo-topic-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/weibo-topic-research-mcp"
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

- **Search Weibo posts within an explicit time window:** use `search_posts` as an independent operation; inspect its inputs and available fields below.
- **Read a Weibo post:** use `get_post` as an independent operation; inspect its inputs and available fields below.
- **Read Weibo post comment samples:** use `get_post_comments` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Set start/end dates and hours before searching. Reuse actual post IDs for detail and comment reads, preserve the chosen sorting, and report only the collected window and sample.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research how a launch topic was discussed on Weibo during an explicit time window."
- "Search my launch keyword between the dates and hours I provide; inspect selected posts and a bounded comment sample."
- "Compare two supplied time windows with the same keyword and sorting; avoid calling the sample a platform-wide trend."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why weibo-topic-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search Weibo posts within an explicit time window | Use `search_posts` with `query`, `start_date`, `start_hour`, `end_date`, `end_hour` | Bound the discussion to a chosen event window |
| Read a Weibo post | Use `get_post` with `id` | Verify a post before quoting it |
| Read Weibo post comment samples | Use `get_post_comments` with `id` | Preserve reactions with their original context |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Research how a launch topic was discussed on Weibo during an explicit time window. | A dated topic-evidence table and a brief of questions, reactions and coverage gaps. |
| Check differences between records | Compare two supplied time windows with the same keyword and sorting; avoid calling the sample a platform-wide trend. | Post ID / source  /  Search window / ordering  /  Source date  /  Reaction or question  /  Evidence  /  Gaps |
| Plan the next verification | Bound the discussion to a chosen event window; Verify a post before quoting it; Preserve reactions with their original context | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_posts` | `query` (string, required); `start_date` (string, required); `start_hour` (integer, required); `end_date` (string, required); `end_hour` (integer, required); `page` (integer, optional); `hot_sort` (boolean, optional); `contains` (string, optional; ALL, PICTURE, VIDEO, MUSIC, LINK) | Search Weibo posts within an explicit time window | `created_at`, `id`, `location`, `screen_name`, `text`, `user_id`; provider-dependent. |
| `get_post` | `id` (string, required) | Read a Weibo post | `created_at`, `id`, `text`; provider-dependent. |
| `get_post_comments` | `id` (string, required); `count` (integer, optional); `cursor` (string, optional) | Read Weibo post comment samples | Original API response; business fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Search requires explicit start/end dates and hours. Post IDs must come from actual results or supplied links; keyword samples are not platform-wide trending statistics.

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
| research | Research how a launch topic was discussed on Weibo during an explicit time window. | Set start/end dates and hours before searching. Reuse actual post IDs for detail and comment reads, preserve the chosen sorting, and report only the collected window and sample. |
| evidence_brief | A dated topic-evidence table and a brief of questions, reactions and coverage gaps. | Post ID / source  /  Search window / ordering  /  Source date  /  Reaction or question  /  Evidence  /  Gaps |

### Companion Skill (Optional)

The [companion Skill](skills/weibo-topic-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search my launch keyword between the dates and hours I provide; inspect selected posts and a bounded comment sample."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_posts`, `get_post`, `get_post_comments`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Set start/end dates and hours before searching. Reuse actual post IDs for detail and comment reads, preserve the chosen sorting, and report only the collected window and sample.
4. Retain evidence using these columns: Post ID / source | Search window / ordering | Source date | Reaction or question | Evidence | Gaps. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A dated topic-evidence table and a brief of questions, reactions and coverage gaps. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Research how a launch topic was discussed on Weibo during an explicit time window. Set start/end dates and hours before searching. Reuse actual post IDs for detail and comment reads, preserve the chosen sorting, and report only the collected window and sample.

### What evidence should I retain?

Post ID / source | Search window / ordering | Source date | Reaction or question | Evidence | Gaps. A dated topic-evidence table and a brief of questions, reactions and coverage gaps.

### What are the domain-specific scope limits?

Search requires explicit start/end dates and hours. Post IDs must come from actual results or supplied links; keyword samples are not platform-wide trending statistics.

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
- **Sampling & Data Boundaries:** Search requires explicit start/end dates and hours. Post IDs must come from actual results or supplied links; keyword samples are not platform-wide trending statistics.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

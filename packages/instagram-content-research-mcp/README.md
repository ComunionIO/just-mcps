# instagram-content-research-mcp: Instagram Content Research MCP

MCP server to research public Instagram profiles, posts and Reels for content comparisons. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/instagram-content-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/instagram-content-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research public Instagram profiles, posts and Reels for content comparisons. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Use the supplied user ID for profile reads and the handle for Reels. Read comments from an exact public URL or shortcode; keep long identifiers as strings and verify that records belong to the intended account.

An account content brief with sourced Reel references and comment themes.

**Best For / Not For**
- **Best For:** brand researchers and social content editors.
- **Best For:** Review a known Instagram account's public Reels and audience questions.
- **Best For:** Compare the Reels I select with their available comments; report viewer questions without inferring follower demographics.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why instagram-content-research-mcp?](#why-instagram-content-research-mcp)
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
    "instagram-content-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/instagram-content-research-mcp"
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

- **Without an API key:** Inspect `get_profile` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Read an Instagram profile by user ID:** use `get_profile` as an independent operation; inspect its inputs and available fields below.
- **List Instagram Reels for a handle:** use `list_reels` as an independent operation; inspect its inputs and available fields below.
- **Read Instagram post comments:** use `get_post_comments` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Use the supplied user ID for profile reads and the handle for Reels. Read comments from an exact public URL or shortcode; keep long identifiers as strings and verify that records belong to the intended account.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Review a known Instagram account's public Reels and audience questions."
- "Use my supplied Instagram user ID and handle to review one account; ask for missing identifiers rather than guessing them."
- "Compare the Reels I select with their available comments; report viewer questions without inferring follower demographics."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why instagram-content-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Read an Instagram profile by user ID | Use `get_profile` with `user_id` | Confirm the intended public account |
| List Instagram Reels for a handle | Use `list_reels` with `handle` | Compare a known account's available Reels |
| Read Instagram post comments | Use `get_post_comments` with `url` | Separate audience feedback from demographic guesses |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Review a known Instagram account's public Reels and audience questions. | An account content brief with sourced Reel references and comment themes. |
| Check differences between records | Compare the Reels I select with their available comments; report viewer questions without inferring follower demographics. | Account ID / handle  /  Reel URL  /  Collection date  /  Content observation  /  Comment evidence  /  Missing fields |
| Plan the next verification | Confirm the intended public account; Compare a known account's available Reels; Separate audience feedback from demographic guesses | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_profile` | `user_id` (string, required); `max_cost_usd` (string, optional) | Read an Instagram profile by user ID | `handle`, `userId`; provider-dependent. |
| `list_reels` | `handle` (string, required); `cursor` (string, optional) | List Instagram Reels for a handle | `comment_count`, `created_at`, `id`, `like_count`, `url`; provider-dependent. |
| `get_post_comments` | `url` (string, required; public post/Reel URL or shortcode); `cursor` (string, optional); `sort_by` (string, optional; recent, popular) | Read Instagram post comments | `created_at`, `id`, `text`, `user`, `user_id`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Profiles require a user ID; Reels use a supplied handle; comments accept a public post/Reel URL or exact shortcode. Keep long identifiers as strings; do not reconstruct them from rounded numbers. No keyword-wide account discovery, private content or audience demographic inference is included.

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
| research | Review a known Instagram account's public Reels and audience questions. | Use the supplied user ID for profile reads and the handle for Reels. Read comments from an exact public URL or shortcode; keep long identifiers as strings and verify that records belong to the intended account. |
| evidence_brief | An account content brief with sourced Reel references and comment themes. | Account ID / handle  /  Reel URL  /  Collection date  /  Content observation  /  Comment evidence  /  Missing fields |

### Companion Skill (Optional)

The [companion Skill](skills/instagram-content-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Use my supplied Instagram user ID and handle to review one account; ask for missing identifiers rather than guessing them."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `get_profile`, `list_reels`, `get_post_comments`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Use the supplied user ID for profile reads and the handle for Reels. Read comments from an exact public URL or shortcode; keep long identifiers as strings and verify that records belong to the intended account.
4. Retain evidence using these columns: Account ID / handle | Reel URL | Collection date | Content observation | Comment evidence | Missing fields. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: An account content brief with sourced Reel references and comment themes. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Review a known Instagram account's public Reels and audience questions. Use the supplied user ID for profile reads and the handle for Reels. Read comments from an exact public URL or shortcode; keep long identifiers as strings and verify that records belong to the intended account.

### What evidence should I retain?

Account ID / handle | Reel URL | Collection date | Content observation | Comment evidence | Missing fields. An account content brief with sourced Reel references and comment themes.

### What are the domain-specific scope limits?

Profiles require a user ID; Reels use a supplied handle; comments accept a public post/Reel URL or exact shortcode. Keep long identifiers as strings; do not reconstruct them from rounded numbers. No keyword-wide account discovery, private content or audience demographic inference is included.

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
- **Sampling & Data Boundaries:** Profiles require a user ID; Reels use a supplied handle; comments accept a public post/Reel URL or exact shortcode. Keep long identifiers as strings; do not reconstruct them from rounded numbers. No keyword-wide account discovery, private content or audience demographic inference is included.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

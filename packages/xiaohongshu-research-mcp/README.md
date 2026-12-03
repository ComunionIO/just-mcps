# xiaohongshu-research-mcp: No-Cookie Xiaohongshu (RedNote) Note & Comment Research MCP

No-cookie Xiaohongshu (RedNote) MCP server for keyword note search, note details, comment insights, and bilingual content research guides. Built for Claude, Cursor, and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/xiaohongshu-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/xiaohongshu-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

`@openanysi/xiaohongshu-research-mcp` is a lightweight Xiaohongshu (RedNote) research MCP (Model Context Protocol) server powered by [OpenAny](https://openany.si/). It works out of the box with **Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, and any standard local `stdio` MCP client.

Skip the hassle of sniffing, exporting, or rotating Xiaohongshu cookies. With a single OpenAny API key, your agent can search reference notes by keyword, pull available note details and top-comment samples, and follow built-in bilingual research and writing guides to turn real platform samples into competitor comparison tables, user pain-point lists, titles, draft copy, and visual outlines.

**Best For / Not For**

- **Best For:** Keyword-based competitor and content research using public note samples.
- **Best For:** Comment analysis to identify recurring questions, pain points, and buying objections.
- **Best For:** Xiaohongshu research in Claude or Cursor without supplying Xiaohongshu cookies.
- **Not For:** Automatically publishing posts, liking, bookmarking, or sending direct messages.
- **Not For:** Platform-wide real-time rankings, keyword search-volume statistics, or exhaustive collection.
- **Not For:** Bypassing login or access controls to retrieve private content.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why xiaohongshu-research-mcp?](#why-xiaohongshu-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example](#end-to-end-example-from-topic-research-to-post-outline)
- [FAQ](#faq)
- [Error Handling & Retries](#error-handling--retries)
- [Scope, Data & Billing Notes](#scope-data--billing-notes)
- [Development](#development)
- [About OpenAny](#about-openany)
- [License](#license)

## Quick Start

### Prerequisites

- **Node.js 22 or later**
- A local `stdio` MCP client (**Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, or any standard MCP host)
- An **OpenAny API key** for data tools—create one in [API Keys](https://openany.si/dashboard/?page=api-keys), follow the [setup guide](https://openany.si/setup.md), and review [usage and costs](https://openany.si/dashboard/?page=usage) (utility tools work without a key)

### Configure Your Client

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally:

```json
{
  "mcpServers": {
    "xiaohongshu-research-mcp": {
      "command": "npx",
      "args": ["-y", "@openanysi/xiaohongshu-research-mcp"],
      "env": {
        "OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"
      }
    }
  }
}
```

**Security Note:** Store `OPENANY_API_KEY` in your client's secret settings or inherited shell environment (omit `env` for keyless utility use). Never paste real keys into chat logs, prompts, screenshots, or public repositories.

### Verify It Works

Restart or refresh your client, then try:

- **Without an API key:** *"Inspect `search_notes` with `get_tool_info`, then load `topic_research` using `get_workflow` with `language: "en"`. Explain the parameters and current pricing without fetching notes."*
- **With an API key:** *"Research portable coffee gear on Xiaohongshu. Check tool pricing first, search reference notes within my budget, inspect a few relevant note IDs, and summarize the main content angles with source links."*

## Key Features

- **No Xiaohongshu Cookies Needed:** Authenticates via `OPENANY_API_KEY`—no `XHS_COOKIE` extraction, rotation, or expired session headaches.
- **Keyword Note Search:** Search Xiaohongshu (RedNote) reference notes by topic or keyword to map out content angles quickly.
- **Note Details & Top Comments:** Fetch note details by ID and read a limited sample of visible top comments and reply previews using a complete token-bearing note URL or a matching ID/token pair.
- **Built-in Research & Writing Guides:** Load bilingual (`zh` / `en`) playbooks and output templates for topic research, comment insights, and content creation on demand.
- **Pre-Call Pricing & Schema Checks:** Inspect current input schemas, usage pricing, billing units, and limits through `get_tool_info` before running paid calls.
- **Native Model Analysis & Export:** Uses your client's own LLM for analysis and drafting, plus local file tools for CSV or Markdown exports when enabled.
- **OpenAny Ecosystem Discovery:** Search the broader OpenAny catalog for cross-platform data or additional AI models without leaving the session.

## Example Prompts

- *"Research portable coffee gear on Xiaohongshu and break down the main content angles used in reference notes."*
- *"Read the visible top comments on these complete note links and categorize questions and buying objections within the sample."*
- *"Compare the positioning and title structures of these competitor notes, and include source links or IDs."*
- *"Combine these reference notes with my product brief to pitch five post ideas, then draft one full note."*
- *"Summarize recurring questions from the collected comments and export the results to CSV."*
- *"Using only the research material I supplied, write three title angles and a slide-by-slide visual outline without fetching new data."*

## Why xiaohongshu-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| **Avoiding Xiaohongshu cookie maintenance** | Authenticates with `OPENANY_API_KEY`; never requires or accepts `XHS_COOKIE` | Ready out of the box—no packet sniffing or constant cookie refreshes |
| **Knowing where to start your research** | Ships with three workflow guides: topic research, comment insights, and content creation | Your agent gets structured data, step-by-step guidance, and output templates |
| **Predictable, transparent costs** | `get_tool_info` returns live schemas, pricing, and billing units before execution | Confirm parameters and per-call rates upfront—pay-as-you-go with no subscriptions |
| **Keeping your own agent and LLM** | Your client controls tool orchestration, note selection, sample size, and writing | Fits into your existing workflow without locking you into a separate writing service |
| **Verifiable, citation-backed output** | Guides require source links/IDs and separate raw observations from analysis | Every claim is traceable for team review and downstream reference |
| **Expanding to cross-platform research** | Built-in `search_openany_capabilities` catalog discovery | Reuse the same OpenAny key to tap into other platforms, APIs, and models |

### How It Compares to Cookie / Browser-Automation Xiaohongshu MCPs

| Dimension | This MCP: OpenAny API | Cookie / Browser-Automation Approaches |
| --- | --- | --- |
| **Auth & Setup** | OpenAny API key; no Xiaohongshu login, cookie export, or local browser automation | Usually a signed-in browser session, QR-code login, or imported cookies; setup varies |
| **Account Risk** | Does not use your personal Xiaohongshu account or cookies; API and platform availability still apply | Uses a logged-in account; session expiry, re-login, and platform checks depend on the implementation and usage |
| **Operations** | Read-only note search, note details, and comment reads | May include publishing, commenting, liking, or other account actions, depending on the server |
| **Best For** | Public-data research, competitor comparisons, comment analysis, and content planning | Account operations and browser workflows requiring a signed-in session |

For an example of the browser-based approach, see the [Xiaohongshu MCP project documentation](https://github.com/xpzouying/xiaohongshu-mcp/blob/main/README_EN.md). This comparison describes access and workflow differences; it does not claim higher uptime or zero account risk.

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| **Topic & Content Research** | Searches reference notes and reads details for selected samples | Reference note table, content angle breakdown, topic backlog |
| **Competitor Content Teardowns** | Reads multiple competitor notes and compares messaging side by side | Comparison table of title structures, positioning, and available engagement fields |
| **Comment Insights & Pain-Point Mining** | Reads top-comment samples and limited reply previews to group questions and buying objections | Categorized FAQ and feedback themes backed by original comment IDs |
| **Content Planning & Drafting** | Combines research findings with real product facts using the writing guide | Content briefs, multi-angle titles, post copy, cover text, visual outlines |
| **Structured Research Exports** | Uses your client's local file tools to package collected material | Clean CSV spreadsheets or Markdown research reports |

## Tools Reference

This MCP server exposes **6 tools**: 3 data tools (require `OPENANY_API_KEY`) and 3 free keyless utility tools. Your agent controls research order and sample scope. Each data call uses one request by default; the listed compatible tools permit one backup attempt within the inspected or overridden per-call ceiling.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_notes` | `query` (required, non-empty string) | Runs a single keyword search for Xiaohongshu notes | Note records: `noteId`, `title`, `description`, `authorNickname`, `authorUserId`, `likeCount`, `collectCount`, `commentCount`, `createdUtc`, `image`, `xsecToken` (provider-dependent) |
| `get_note` | `note_id` (required, non-empty string) | Fetches available details for a single note ID | `noteId`, `title`, `description` (note text), author fields, `likeCount`, `collectCount`, `commentCount`, `shareCount`, `createdUtc`, `updatedUtc`, `image`, `url`, `language`, `location` (provider-dependent) |
| `get_comments` | Optional `allow_fallback` (boolean, default `true`) and `max_total_cost_usd` (positive decimal USD string); exactly one input mode: `url` (complete HTTPS Xiaohongshu note URL containing `xsec_token`), or `note_id` (24 hex characters) + matching non-empty `xsec_token` | By default reads visible top comments, typically around 5, and up to 3 reply previews each; a compatible backup returns a first-page sample; no pagination | `comments`: `id`, `content`, `likes`, `created_at`, `user`, `pictures`, `reply_count`, `replies`; metadata: `note_id`, `count`, `total`, `top_level_total`, `has_more`, `next_cursor`, `cached`, `fetched_at` (provider-dependent) |

The field overview is based on recorded responses and public contract examples. Default responses preserve the selected API payload; a compatible comment backup maps available fields into `comments` and retains the original response in `source_payload`. Field presence and completeness are **provider-dependent**. Missing fields remain unknown. Keep reported totals separate from actual returned comment and reply counts. Comments do not support pagination, even when `has_more` is true; do not use `next_cursor` to request another page. Responses may use a 24-hour cache; retain `cached` and `fetched_at` when reporting collection time.

`get_note` takes a single note ID. For `get_comments`, pass a complete `https://www.xiaohongshu.com/explore/<id>?xsec_token=...` or `/discovery/item/<id>?xsec_token=...` link, or the matching ID/token pair from one search record (`noteId` and `xsecToken`). Do not mix the two input modes. Short share links, bare IDs for comments, `cursor`, `limit`, sort and date-range inputs are not supported. Existing comment inputs do not require a preceding detail request.

### Automatic Fallback

Compatible fallback is **enabled by default** for `search_notes`, `get_note`, `get_comments`. Before execution, `get_tool_info` inspects both routes and discloses their prices, ceilings and supported scope. One tool call makes at most two OpenAny business requests, with a backup only after a confirmed safe, uncharged failure. Successful empty or partial results, unknown outcomes, timeouts, charged failures, authentication/balance/input errors, changed contracts and cancellation do not trigger a switch.

- Set `allow_fallback: false` to use only the primary route.
- `max_total_cost_usd` optionally sets a positive decimal USD ceiling (up to six decimal places). If omitted, the largest inspected route ceiling is used; any existing `max_cost_usd` also limits the backup. This is a per-call ceiling, not a research-session budget. No finite inspected ceiling means no automatic backup.
- Each route has its own input and sample scope. Unsupported filters or source-specific cursors stop switching; the MCP never drops those conditions to force a match. Inspect current scope rather than assuming identical coverage.

| Tool | Backup scope |
| --- | --- |
| `search_notes` | Keyword search only. Backup notes may lack xsecToken; do not invent tokens or fetch comments with a bare ID. |
| `get_note` | One valid 24-character note ID. Field coverage differs; original response is retained. |
| `get_comments` | Backup is a first-page comment sample, not ranked top comments; no pagination. |

`fallback.used` and `fallback.attempts` identify available request IDs, statuses, timing and reported costs. `source_payload` retains the original backup response; available fields and payload layouts can differ. Keep unreported costs and missing fields unknown. Do not continue a backup cursor through the primary route. Both contracts must be inspected first; failed primary inspection fails closed. Analysis and writing remain with your client Agent.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | `tool_name` (required, one of the 3 data tool names) | Returns current input schema, usage pricing, billing units, and known limits; for comments, includes both route quotes and fallback controls |
| `get_workflow` | `workflow` (required: `topic_research` / `comment_insights` / `content_creation`); `language` (optional: `zh` or `en`, default `zh`) | Returns step-by-step instructions, shared evidence rules, and output templates |
| `search_openany_capabilities` | `query` (required, 1–256 chars); `limit` (optional, 1–10, default 5) | Searches the OpenAny catalog for related APIs or models without executing them |

## Built-in Workflow Guides

For multi-step research or drafting tasks, have your agent call `get_workflow` first (pass `language: "en"` for English). For simple lookups, call the data tools directly.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `topic_research` | Gathering reference notes, dissecting angles, building a topic list | Query planning, sample selection, evidence checks, and a research table template |
| `comment_insights` | Summarizing user questions, buying objections, and product feedback | Comment deduplication, theme clustering, citation linking, and counting rules |
| `content_creation` | Writing notes grounded in research and real product facts | Audience/fact verification, angle selection, draft structure, and a QA checklist |

### Companion Skill (Optional)

Hosts that support native Skills can also install the bundled [xiaohongshu-research Skill](skills/xiaohongshu-research/SKILL.md) by copying its directory into the host's Skills folder. Connecting via `npx` does not install it automatically; `get_workflow` provides the full guides without a Skill.

## End-to-End Example: From Topic Research to Post Outline

**Prompt:** *"Research portable coffee gear on Xiaohongshu, identify common questions in the sample comments, and use my product brief to write a note outline targeting weekend campers."*

**How the Agent Executes:**

1. Loads `topic_research` and `comment_insights` via `get_workflow` (`language: "en"`), and inspects schemas and pricing via `get_tool_info`.
2. Calls `search_notes` within your approved scope to find reference notes on portable coffee gear.
3. Picks relevant search records, retaining each `noteId` and `xsecToken`; calls `get_note` only when additional details are needed.
4. Calls `get_comments` once per selected note using a complete token-bearing URL or matching ID/token pair, and groups questions and objections within the returned sample. No pagination is performed.
5. Loads `content_creation`, combines the findings with your real product brief, and drafts a camping-focused post outline.
6. Saves the complete report as Markdown or CSV if your client has local file-writing tools enabled.

## FAQ

### How much does xiaohongshu-research-mcp cost?

The open-source MCP package is free to use, with no MCP subscription fee. Its 3 utility tools are free and require no API key; its 3 data tools are billed per OpenAny API call at the selected API's current rate. Use `get_tool_info` before calling a data tool to inspect live pricing and billing units. Your client's LLM usage is separate.

### How is this different from Playwright or cookie-based Xiaohongshu MCP servers?

This server reads data through OpenAny APIs using an API key, without a local browser, Xiaohongshu login, or cookies. It provides read-only research tools; browser-based servers may also automate account actions. You avoid maintaining a personal browser session here, while data availability and request reliability still depend on the API and platform.

### Does it work with Cursor, Claude Desktop, and Claude Code?

Yes. It uses standard local `stdio` MCP, including in Cursor, Claude Desktop, and Claude Code. Copy the `mcpServers` entry above into clients that use that configuration format; for other clients, register the same `npx` command, arguments, and `OPENANY_API_KEY` through their MCP settings or CLI.

### Do I need to provide a Xiaohongshu cookie?

No. All data requests authenticate via `OPENANY_API_KEY`. This MCP server neither requires nor accepts `XHS_COOKIE`, so you never have to sniff, export, or refresh cookies.

### What does get_comments need, and can it read all comments?

It needs either a complete token-bearing note URL or a matching `note_id` and `xsec_token` pair. The token belongs to the note link and is separate from your OpenAny API key. Reuse a search record's `noteId` and `xsecToken` when available. By default it returns a limited top-comment sample and reply previews. The compatible backup returns a first-page sample instead. Neither provides pagination or a guarantee of retrieving all comments.

### Can it write and publish notes directly to Xiaohongshu?

It helps your agent draft notes, but it does not publish them. Your client's LLM writes copy using the collected research, built-in writing guide, and your product info. The server is read-only for public research data—it does not publish posts, send DMs, like, or bookmark.

### Can I export results to CSV or Markdown?

Yes. If your MCP client (such as Cursor or Claude Desktop) has local file-writing tools and permissions enabled, the agent can save outputs as CSV or Markdown. Otherwise, it returns formatted text ready to copy.

### Can I filter notes by date range or sort order?

No. The data tools do not expose date-range or sort request parameters. When returned notes include timestamps, your agent can filter the collected sample locally and note the coverage in the report.

### Can I try it without an OpenAny API key?

Yes. Omit the `env` block to list tools, inspect live pricing and schemas via `get_tool_info`, load bilingual guides via `get_workflow`, and search OpenAny capabilities.

### How should I handle request timeouts?

Inspect the returned request ID and error status before retrying. To prevent unintended duplicate charges, the server never auto-replays paid business requests on timeout.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Missing parameters, validation errors, or missing API key before dispatch | No | Yes, after fixing inputs or credentials |
| **Succeeded** | Returns business payload (notes or comment records) | According to the API's current pricing | No—do not resubmit |
| **Uncertain / Timeout** | Request timed out or connection dropped before a final status returned | Unknown | Verify original request status first before retrying |

## Scope, Data & Billing Notes

- **Execution & Billing:** Data calls are billed to your OpenAny account at the selected API's current rate even though operations are read-only. Check `get_tool_info` beforehand to confirm pricing and billing units. Analysis and writing use your client's own LLM quota.
- **Sampling & Data Boundaries:** Data tools make one request by default. Compatible fallback permits at most two attempts for one tool call; count and record both attempts. Comments cover only a limited top sample or backup first-page sample, not all feedback. Findings reflect only the collected sample—not platform-wide rankings, keyword search volume, market size, or conversion rates. Comment counts do not equal unique users.
- **Reporting Standards:** Separate **observed data** (notes/comments and timestamps), **sources** (links/IDs and collection time), **analysis**, **drafted content**, and **sample coverage**. Keep missing fields marked as unknown.
- **Network & Privacy:** Running the MCP server locally over stdio does not mean offline execution—query inputs are sent to OpenAny to fulfill your selected requests.

## Development

For local checkout setup, guide synchronization, tests, and verification scripts, see [CONTRIBUTING.md](CONTRIBUTING.md).

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** built for AI agents, offering **AI models, data and business APIs, tools/MCP servers, and ready-to-call Runs**. With a single OpenAny API key, developers and agents can access external resources on a pay-per-call basis—no juggling vendor integrations or monthly subscriptions.

`xiaohongshu-research-mcp` focuses on Xiaohongshu content research and planning, letting your agent orchestrate data-backed workflows on demand. When a task calls for cross-platform data, other models, or additional tools, your agent can discover them via `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

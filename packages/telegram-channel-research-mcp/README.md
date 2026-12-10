# Telegram MCP Server: Read Public Channels & Posts

**Telegram MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: read known public Telegram channels, recent post samples and individual posts. Install with `npx -y @openanysi/telegram-channel-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/telegram-channel-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/telegram-channel-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research known public Telegram channels, recent post samples and individual posts.

Designed for public-community and media researchers, it supplies evidence your agent can turn into a public-channel brief with dated post references, repeated claims and open questions.

**Best For / Not For**

- **Best For:** Get channel to confirm the public channel context.
- **Best For:** List channel posts to sample published posts with their original identity.
- **Best For:** Get post to inspect an exact post before quoting a claim.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why telegram-channel-research-mcp?](#why-telegram-channel-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Compatible Fallbacks](#compatible-fallbacks)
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
npx -y @openanysi/telegram-channel-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "telegram-channel-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/telegram-channel-research-mcp"],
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
claude mcp add --transport stdio telegram-channel-research-mcp -- npx -y @openanysi/telegram-channel-research-mcp
```

**Codex**

```bash
codex mcp add telegram-channel-research-mcp -- npx -y @openanysi/telegram-channel-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `get_channel` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Get channel:** use `get_channel` as an independent operation; inspect its inputs and available fields below.
- **List channel posts:** use `list_channel_posts` as an independent operation; inspect its inputs and available fields below.
- **Get post:** use `get_post` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Channel handle; Post URL; Available date; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research posts from a known public Telegram channel."
- "Use my Telegram channel handle to review a bounded post sample, then inspect the exact post URLs I select."
- "Compare supplied channel posts without implying membership access, message sending or a complete channel archive."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why telegram-channel-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Get channel | Use `get_channel` with `handle` | Confirm the public channel context |
| List channel posts | Use `list_channel_posts` with `handle` | Sample published posts with their original identity |
| Get post | Use `get_post` with `url` | Inspect an exact post before quoting a claim |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Get channel | Choose `get_channel` with the identifiers and inputs required by its current contract. | Sourced evidence to help confirm the public channel context. |
| List channel posts | Choose `list_channel_posts` with the identifiers and inputs required by its current contract. | Sourced evidence to help sample published posts with their original identity. |
| Telegram Channel brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool makes one primary request; tools listed in Compatible Fallbacks can make one additional compatible request after a safe uncharged failure. The client decides other calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_channel` | `handle` (string, required); `allow_fallback` (optional boolean, default `true`); `max_total_cost_usd` (optional positive USD string) | Get channel | Source-dependent; backup records may include `username`, `title`, `subscribers`, `description`. |
| `list_channel_posts` | `cursor` (string, optional); `handle` (string, required); `allow_fallback` (optional boolean, default `true`); `max_total_cost_usd` (optional positive USD string) | List channel posts | Source-dependent; backup records may include `id`, `text`, `date`, `url`, `views`. |
| `get_post` | `url` (string, required); `allow_fallback` (optional boolean, default `true`); `max_total_cost_usd` (optional positive USD string) | Get post | Source-dependent; backup records may include `id`, `text`, `date`, `url`, `views`. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Read a supplied public channel handle, one page of posts or a specific public post URL. No platform-wide discovery, private groups, member lists, real-time monitoring or messages are included.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Compatible Fallbacks

A compatible backup is enabled by default for `get_channel`, `list_channel_posts`, `get_post`. `get_tool_info` inspects both current contracts and prices. A request makes at most two physical attempts, and switches only after a confirmed safe, uncharged failure. Unknown execution or billing, timeouts, input/authentication errors, and successful empty or partial responses do not switch routes.

| Tool | Supported backup scope |
| --- | --- |
| `get_channel` | The same supplied public handle or public channel URL; private invite links are not supported. |
| `list_channel_posts` | First-page public channel posts only; a source cursor is never converted into before/after IDs. |
| `get_post` | The exact public channel and safe integer post ID from the supplied post URL. |

For these tools only, `allow_fallback` is an optional boolean (default `true`); `max_total_cost_usd` is an optional positive decimal USD string with at most six decimal places. The default total ceiling is the larger inspected route quote. An existing `max_cost_usd` remains a stricter cap. Set `allow_fallback: false` to use only the primary route.

Backup payload layouts and sampling may differ. The response preserves the original source payload and labels the backup sample. Use the presented sample and its stated scope; do not move cursors between routes or treat a different page as equivalent coverage.

## Built-in Workflow Guides

`get_workflow` returns instructions for your client without calling data tools or a model. Select `language: "en"` for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `research` | Planning telegram channel research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected telegram channel research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/telegram-channel-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Use my Telegram channel handle to review a bounded post sample, then inspect the exact post URLs I select."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `get_channel`, `list_channel_posts`, `get_post`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Start with a supplied public handle, inspect channel context and selected post pages, then read an exact post URL when needed. Preserve source identity and supported backup scope; private channels are outside the task.
4. Retain evidence using these columns: Channel handle | Post URL | Available date | Attributed claim | Repetition | Coverage. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`get_channel` requires `handle`; `list_channel_posts` requires `handle`; `get_post` requires `url`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Channel handle; Post URL; Available date before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Read a supplied public channel handle, one page of posts or a specific public post URL. No platform-wide discovery, private groups, member lists, real-time monitoring or messages are included.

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
- **Sampling & Data Boundaries:** Read a supplied public channel handle, one page of posts or a specific public post URL. No platform-wide discovery, private groups, member lists, real-time monitoring or messages are included.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [x-social-research-mcp](https://www.npmjs.com/package/@openanysi/x-social-research-mcp): Research X posts and public profiles for sourced conversation analysis.
- [bluesky-community-research-mcp](https://www.npmjs.com/package/@openanysi/bluesky-community-research-mcp): Research known Bluesky profiles and their public posts for community analysis.
- [reddit-hn-painpoint-mcp](https://www.npmjs.com/package/@openanysi/reddit-hn-painpoint-mcp): Reddit and Hacker News discussion search and comment retrieval for pain-point discovery.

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

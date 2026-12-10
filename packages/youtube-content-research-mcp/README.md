# YouTube MCP Server: Search Videos, Channel Uploads & Comments

**YouTube MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: search YouTube videos and read channel uploads and video comments. Install with `npx -y @openanysi/youtube-content-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/youtube-content-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/youtube-content-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research YouTube videos, channel uploads and available comments for sourced content briefs.

Designed for video strategists and creator teams, it supplies evidence your agent can turn into a content-angle brief with video references, viewer questions and gaps to investigate.

**Best For / Not For**

- **Best For:** Search YouTube videos to find topic references before choosing videos.
- **Best For:** List videos for a YouTube handle to understand a supplied channel's published sample.
- **Best For:** Read YouTube video comment samples to turn viewer questions into testable content ideas.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why youtube-content-research-mcp?](#why-youtube-content-research-mcp)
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
npx -y @openanysi/youtube-content-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "youtube-content-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/youtube-content-research-mcp"],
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
claude mcp add --transport stdio youtube-content-research-mcp -- npx -y @openanysi/youtube-content-research-mcp
```

**Codex**

```bash
codex mcp add youtube-content-research-mcp -- npx -y @openanysi/youtube-content-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_videos` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search YouTube videos:** use `search_videos` as an independent operation; inspect its inputs and available fields below.
- **List videos for a YouTube handle:** use `list_channel_videos` as an independent operation; inspect its inputs and available fields below.
- **Read YouTube video comment samples:** use `get_video_comments` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Video URL / channel; Selection context; Published date when available; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research how videos about home coffee brewing address viewer questions."
- "Search home coffee videos by relevance, compare a small sample, and read comments only for the video URLs I select."
- "Compare my channel's uploads with topic search results; separate observed titles and comments from hypotheses about audience demand."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why youtube-content-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search YouTube videos | Use `search_videos` with `query` | Find topic references before choosing videos |
| List videos for a YouTube handle | Use `list_channel_videos` with `handle` | Understand a supplied channel's published sample |
| Read YouTube video comment samples | Use `get_video_comments` with `url` | Turn viewer questions into testable content ideas |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Search YouTube videos | Choose `search_videos` with the identifiers and inputs required by its current contract. | Sourced evidence to help find topic references before choosing videos. |
| List videos for a YouTube handle | Choose `list_channel_videos` with the identifiers and inputs required by its current contract. | Sourced evidence to help understand a supplied channel's published sample. |
| YouTube Content brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_videos` | `query` (string, required); `cursor` (string, optional); `max_items` (integer, optional); `sort_by` (string, optional; relevance, popular); `upload_date` (string, optional; today, `this_week`, `this_month`, `this_year`); `max_cost_usd` (string, optional) | Search YouTube videos | `channel`, `createdUtc`, `id`, `image`, `publishedTime`, `title`, `url`; provider-dependent. |
| `list_channel_videos` | `handle` (string, required); `cursor` (string, optional); `sort` (string, optional; latest, popular) | List videos for a YouTube handle | `channel`, `commentCountInt`, `description`, `id`, `likeCountInt`, `publishedTime`, `title`, `url`; provider-dependent. |
| `get_video_comments` | `url` (string, required); `cursor` (string, optional); `max_items` (integer, optional); `order` (string, optional; top, newest); `max_cost_usd` (string, optional) | Read YouTube video comment samples | `author`, `id`, `likes`, `publishedTime`, `text`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Video search, known-channel uploads and comment samples are separate operations. This package does not retrieve transcripts or predict video performance.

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
| `research` | Planning youtube content research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected youtube content research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/youtube-content-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search home coffee videos by relevance, compare a small sample, and read comments only for the video URLs I select."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_videos`, `list_channel_videos`, `get_video_comments`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search a topic, inspect uploads for a supplied channel handle, and read comments from confirmed video URLs. Keep search rankings, channel uploads and comment samples as separate evidence.
4. Retain evidence using these columns: Video URL / channel | Selection context | Published date when available | Viewer question | Evidence | Coverage. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`search_videos` requires `query`; `list_channel_videos` requires `handle`; `get_video_comments` requires `url`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Video URL / channel; Selection context; Published date when available before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Video search, known-channel uploads and comment samples are separate operations. This package does not retrieve transcripts or predict video performance.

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
- **Sampling & Data Boundaries:** Video search, known-channel uploads and comment samples are separate operations. This package does not retrieve transcripts or predict video performance.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [bilibili-creator-research-mcp](https://www.npmjs.com/package/@openanysi/bilibili-creator-research-mcp): Bilibili creator profiles, relation stats, upload pages, video details, and comments.
- [tiktok-content-research-mcp](https://www.npmjs.com/package/@openanysi/tiktok-content-research-mcp): Search international TikTok videos and read available video-comment samples for content research.
- [instagram-content-research-mcp](https://www.npmjs.com/package/@openanysi/instagram-content-research-mcp): Research public Instagram profiles, posts and Reels for content comparisons.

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

# bilibili-creator-research-mcp: Bilibili Creator, Video & Audience Feedback Research MCP

MCP server for Bilibili creator (UP) profiles, account stats, published videos, and audience comment feedback, with bilingual workflow guides. Built for Claude, Cursor, and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/bilibili-creator-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/bilibili-creator-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

`@openanysi/bilibili-creator-research-mcp` is a lightweight Bilibili creator and video research MCP (Model Context Protocol) server powered by [OpenAny](https://openany.si/). It works out of the box with **Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, and any standard local `stdio` MCP client.

Skip Bilibili login cookies and anti-bot friction. With a single OpenAny API key, your agent can inspect a known creator's public profile, relation statistics, and published video pages, compare selected video BVIDs, and analyze audience comments by AID—guided by built-in bilingual playbooks for creator snapshots, video comparisons, and content planning.

**Best For / Not For**

- **Best For:** Known-UID creator snapshots and published-video samples.
- **Best For:** Selected-BVID comparisons and AID-based audience-comment research.
- **Best For:** Source-backed content planning in Claude or Cursor without Bilibili cookies.
- **Not For:** Keyword-based creator discovery or complete upload/comment histories.
- **Not For:** Uploading videos, liking, following, or sending messages.
- **Not For:** Video transcription, danmaku analysis, or historical growth and revenue estimates.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why bilibili-creator-research-mcp?](#why-bilibili-creator-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example: Creator Teardown & Audience Topic Brief](#end-to-end-example-creator-teardown--audience-topic-brief)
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
npx -y @openanysi/bilibili-creator-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "bilibili-creator-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/bilibili-creator-research-mcp"],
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
claude mcp add --transport stdio bilibili-creator-research-mcp -- npx -y @openanysi/bilibili-creator-research-mcp
```

**Codex**

```bash
codex mcp add bilibili-creator-research-mcp -- npx -y @openanysi/bilibili-creator-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

Restart or refresh your client, then try:

- **Without an API key:** *"Inspect `get_creator_profile` with `get_tool_info`, then load `creator_research` using `get_workflow` with `language: "en"`. Explain the required identifiers and current pricing without fetching data."*
- **With an API key:** *"Research the Bilibili creator with UID `<CREATOR_UID>`. Inspect current pricing first, read the profile, relation statistics, and one page of published videos, then summarize the observed content themes with source references."*

## Key Features

- **No Bilibili Cookies Needed:** Authenticates via `OPENANY_API_KEY` only—no Bilibili account login or browser cookie rotation.
- **Creator Profiles & Account Stats:** Fetch public profile details and current account relation statistics for known creator UIDs.
- **Paginated Upload History:** List published videos page by page using returned `param` tokens so your agent controls sampling depth.
- **Video Metadata Comparison:** Inspect individual video details by `bvid` to compare available metadata and engagement fields across uploads.
- **Audience Comment Insights:** Pull video comments page by page using `aid` and `cursor` to cluster viewer questions, objections, and topic requests.
- **Built-in Bilingual Playbooks:** Load `creator_research`, `video_comparison`, and `audience_feedback` guides in English or Chinese on demand.
- **Pre-Call Pricing & OpenAny Discovery:** Check live schemas and per-call rates via `get_tool_info`, or discover cross-platform capabilities via `search_openany_capabilities`.

## Example Prompts

- *"Compare creators `<UID_A>` and `<UID_B>` using one upload page each. Explain differences in sampled topics and available metrics."*
- *"Compare the available metadata for these BVIDs: `<BVID_A>` and `<BVID_B>`. Keep missing values visible and account for different publication dates."*
- *"For video AID `<VIDEO_AID>`, read one comment page and group viewer questions into a source-linked brief."*
- *"Separate audience observations from your original topic suggestions and export the findings to CSV."*
- *"Use only the saved responses I supplied to draft a Markdown creator report; make no new data calls."*

## Why bilibili-creator-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| **Avoiding Bilibili cookie maintenance** | Authenticates with `OPENANY_API_KEY` only | Ready out of the box without managing Bilibili browser sessions |
| **Structured creator & video teardowns** | Ships with 3 bilingual guides: creator, video comparison, and audience feedback | Turns raw UID/BVID/AID lookups into repeatable research briefs |
| **Clear identifier handling** | Explicitly separates `uid`, `bvid`, and `aid` contracts in tool schemas | Reduces agent parameter mistakes when moving from videos to comments |
| **Predictable, transparent costs** | `get_tool_info` returns live parameters and per-call rates upfront | Pay per call with no monthly analytics platform subscriptions |
| **Keeping your own agent and LLM** | Your client controls sampling, pagination, analysis, and local exports | Fits cleanly into your existing AI workspace |
| **Expanding to other content platforms** | Built-in `search_openany_capabilities` catalog discovery | Reuse the same OpenAny key for Xiaohongshu, TikTok Shop, or SEO research |

### How It Fits Bilibili Research

| Dimension | This MCP | Browser / Account Workflows |
| --- | --- | --- |
| Access | OpenAny API key and known UID/BVID/AID; no Bilibili session supplied to this server | Browser interaction is a separate setup |
| Operations | Read-only profile, statistics, video, and comment requests | Account actions and publishing are outside this MCP |
| Best For | Bounded creator comparisons and sourced audience-feedback briefs | Interacting with account pages or collecting unsupported media types |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| **Creator Benchmarking** | Reads profile, relation stats, and one upload page per UID | Sourced account snapshot and content-theme breakdown |
| **Video Performance Comparison** | Fetches details for selected BVIDs side by side | Metadata and engagement comparison table noting publication dates |
| **Audience Feedback & Topic Mining** | Reads comment pages for a known AID and clusters viewer questions | Sourced FAQ, audience objections, and original video topic backlog |
| **Structured Research Exports** | Uses your client's file tools to save collected findings | Clean CSV spreadsheets or Markdown research reports |

## Tools Reference

This MCP server exposes **8 tools**: 5 atomic data tools (require `OPENANY_API_KEY`) and 3 free keyless utility tools. A successful primary call uses one request; compatible fallback may add one backup request.

### Data Tools

| Tool | Required Input | Optional Input | Behavior |
| --- | --- | --- | --- |
| `get_creator_profile` | `uid` | None | Reads a creator's public profile |
| `get_creator_stats` | `uid` | None | Reads current account relation statistics |
| `list_creator_videos` | `uid` | `param` | Reads one page of published videos; pass returned `param` unchanged for the next page |
| `get_video` | `bvid` | None | Reads one video's available details |
| `get_video_comments` | `aid` | `cursor` | Reads one page of video comments; pass returned `cursor` unchanged for the next page |

All identifiers and pagination tokens are strings. `uid` and `aid` are decimal digits; `bvid` starts with `BV`. `get_video_comments` requires an `aid`—do not pass a `bvid` in its place. Omit pagination inputs on the first request. No page-size or date-range parameter is exposed.

#### Typical Returned Fields

| Tool | Returned Data Overview | Evidence Scope |
| --- | --- | --- |
| `get_creator_profile` | `mid`, `name`, `face`, `sign` — Available creator-profile fields. | Observed response sample |
| `get_creator_stats` | `mid`, `follower`, `following` — Current account relation counters. | Observed response sample |
| `list_creator_videos` | `bvid`, `title`, `author`, `play`, `ctime`, `param` — Video records and available continuation metadata. | Observed response sample |
| `get_video` | `aid`, `bvid`, `title`, `desc`, `pubdate`, `owner`, `stat` — Selected-video metadata, owner, and statistics. | Observed response sample |
| `get_video_comments` | `rpid`, `oid`, `content`, `member`, `like`, `ctime`, `cursor` — Comment records and available pagination metadata. | Observed response sample |

The server forwards the selected API's business response without defining a fixed output Schema. The overview distinguishes observed samples, published examples, and documented capabilities; it is not a required-field contract. Field names, presence, completeness, and continuation metadata are **provider-dependent**. Missing fields remain unknown. Use continuation values only with inputs actually exposed by the corresponding tool.

### Automatic Fallback

Compatible fallback is **enabled by default** for `get_creator_stats`, `list_creator_videos`. Before execution, `get_tool_info` inspects both routes and discloses their prices, ceilings and supported scope. One tool call makes at most two OpenAny business requests, with a backup only after a confirmed safe, uncharged failure. Successful empty or partial results, unknown outcomes, timeouts, charged failures, authentication/balance/input errors, changed contracts and cancellation do not trigger a switch.

- Set `allow_fallback: false` to use only the primary route.
- `max_total_cost_usd` optionally sets a positive decimal USD ceiling (up to six decimal places). If omitted, the largest inspected route ceiling is used; any existing `max_cost_usd` also limits the backup. This is a per-call ceiling, not a research-session budget. No finite inspected ceiling means no automatic backup.
- Each route has its own input and sample scope. Unsupported filters or source-specific cursors stop switching; the MCP never drops those conditions to force a match. Inspect current scope rather than assuming identical coverage.

| Tool | Backup scope |
| --- | --- |
| `get_creator_stats` | Same UID relation statistics; alternate response layout is preserved. |
| `list_creator_videos` | First default video-list request only; no fallback when param is supplied. Alternate response layout is preserved. |

`fallback.used` and `fallback.attempts` identify available request IDs, statuses, timing and reported costs. `source_payload` retains the original backup response; available fields and payload layouts can differ. Keep unreported costs and missing fields unknown. Do not continue a backup cursor through the primary route. Both contracts must be inspected first; failed primary inspection fails closed. Analysis and writing remain with your client Agent.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | `tool_name` (required, one of the 5 data tool names) | Returns current input schema, usage pricing, and known limits |
| `get_workflow` | `workflow` (required: `creator_research` / `video_comparison` / `audience_feedback`); `language` (optional: `zh` or `en`, default `zh`) | Loads a bilingual task guide and output template |
| `search_openany_capabilities` | `query` (required, 1–256 chars); `limit` (optional, 1–10, default 5) | Discovers related OpenAny APIs and models (does not search Bilibili accounts) |

## Built-in Workflow Guides

Call `get_workflow` with `language: "en"` for English guides before multi-step research.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `creator_research` | Known creator snapshots and upload samples | Sampling steps, content-theme grouping, and sourced account templates |
| `video_comparison` | Comparing selected videos by BVID | Side-by-side field alignment, date-context rules, and missing-field handling |
| `audience_feedback` | Turning video comments into topic ideas | Comment deduplication, question clustering, and observation vs. suggestion separation |

## End-to-End Example: Creator Teardown & Audience Topic Brief

**Prompt:** *"Research Bilibili creator `<UID>`, compare their 2 most recent videos by BVID, read one comment page on the top video's AID, and suggest 5 original follow-up topics."*

**How the Agent Executes:**

1. Loads `creator_research` and `audience_feedback` via `get_workflow` (`language: "en"`), and checks current pricing with `get_tool_info`.
2. Calls `get_creator_profile`, `get_creator_stats`, and `list_creator_videos` for `<UID>` to build an account snapshot.
3. Selects 2 recent BVIDs and calls `get_video` on each to compare available metadata and extract the target video's `aid`.
4. Calls `get_video_comments` with that `aid` to group recurring viewer questions and objections.
5. Drafts a sourced brief separating raw observations from 5 original topic proposals, exporting Markdown or CSV if file tools are available.

## FAQ

### How much does bilibili-creator-research-mcp cost?

The open-source MCP package is free to use, with no MCP subscription fee. Its 3 utility tools are free and require no API key; its 5 data tools use the selected OpenAny API's current pricing and billing units. Inspect `get_tool_info` before data calls; charges can depend on the API and quantity. Your client's LLM usage is separate.

### Can it publish videos or analyze full video audio and danmaku?

No. The exposed tools read profile, video metadata, and comment samples; they do not publish, transcribe video audio, or read danmaku.

### Does it work with Cursor, Claude Desktop, and Claude Code?

Yes. It uses standard local `stdio` MCP. Clients using `mcpServers` can use the configuration above; other hosts can register the same `npx` command, arguments, and `OPENANY_API_KEY` through their MCP settings or CLI.

### Do I need Bilibili cookies or account login?

No. Data requests authenticate with `OPENANY_API_KEY` only—no Bilibili login or browser cookies are required.

### Can I search Bilibili creators by keyword, or do I need a UID/BVID/AID?

Start with a known creator `uid`, video `bvid`, or video `aid`. Note that `get_video_comments` requires a decimal `aid` rather than a `bvid`, and `search_openany_capabilities` searches the OpenAny catalog rather than Bilibili accounts.

### Can I try it without an OpenAny API key?

Yes. Omit `env` to inspect live schemas and pricing via `get_tool_info`, load bilingual guides via `get_workflow`, and search related capabilities via `search_openany_capabilities`.

### Can I export results to CSV or Markdown?

Yes. If your MCP client has local file-writing tools enabled, your agent can save reports directly as CSV or Markdown; otherwise it outputs formatted text in chat.

### How should I handle request timeouts?

Inspect the returned request ID and error status before retrying. To avoid unintended duplicate charges, the server never auto-replays paid business requests.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Invalid UID/BVID/AID, missing parameters, or missing API key before dispatch | No | Yes, after fixing inputs or credentials |
| **Succeeded** | Returns business payload (profile, stats, videos, or comments) | Yes | No—do not resubmit |
| **Uncertain / Timeout** | Request timed out or connection dropped before a final status returned | Unknown | Verify original request status first before retrying |

## Scope, Data & Billing Notes

- **Execution & Billing:** Data calls are billed to your OpenAny account at current per-call rates even though operations are read-only. Check `get_tool_info` beforehand. Analysis and drafting use your client's own LLM quota.
- **Sampling & Data Boundaries:** Each tool makes one single-page request and does not crawl full upload histories or complete comment threads. Findings reflect the collected sample only.
- **Reporting Standards:** Separate **observed data**, **source UIDs/BVIDs/AIDs**, **analysis**, **topic suggestions**, and **sample coverage**. Keep missing fields marked as unknown.
- **Network & Privacy:** Running locally over stdio does not mean offline execution—query inputs are sent to OpenAny to fulfill selected requests.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [youtube-content-research-mcp](https://www.npmjs.com/package/@openanysi/youtube-content-research-mcp): Research YouTube videos, channel uploads and available comments for sourced content briefs.
- [douyin-content-research-mcp](https://www.npmjs.com/package/@openanysi/douyin-content-research-mcp): Research Douyin video search results, details and available audience feedback.
- [xiaohongshu-research-mcp](https://www.npmjs.com/package/@openanysi/xiaohongshu-research-mcp): No-cookie Xiaohongshu (RedNote) keyword note search, note details, and top comment samples with bilingual guides.

## Development

For local checkout setup, tests, and contributor checks, see [CONTRIBUTING.md](CONTRIBUTING.md).

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** built for AI agents, offering **AI models, data and business APIs, tools/MCP servers, and ready-to-call Runs**. With a single OpenAny API key, developers and agents can access external resources on a pay-per-call basis—no juggling vendor integrations or monthly subscriptions.

`bilibili-creator-research-mcp` focuses on Bilibili creator, video, and audience research. When a task calls for cross-platform data, other models, or additional tools, your agent can discover them via `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

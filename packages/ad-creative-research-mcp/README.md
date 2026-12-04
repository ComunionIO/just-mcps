# ad-creative-research-mcp: Meta Ad Library & Google Ads Transparency Research MCP

MCP server for competitor ad research across Meta Ad Library & Google Ads Transparency: search ads, inspect creatives, and get Meta video ad transcripts. Built for Claude, Cursor, and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/ad-creative-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/ad-creative-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

`@openanysi/ad-creative-research-mcp` is a lightweight competitor ad-creative research MCP (Model Context Protocol) server powered by [OpenAny](https://openany.si/). It works out of the box with **Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, and any standard local `stdio` MCP client.

With a single OpenAny API key—and no Meta or Google ad-account logins—your agent can search public Meta Ad Library ads by keyword, inspect Meta creative details, retrieve speech transcripts for Meta video ads, list public Google Ads Transparency ads by advertiser domain or ID, and follow built-in bilingual guides to craft sourced competitor breakdowns and original creative briefs.

**Best For / Not For**

- **Best For:** Public Meta and Google competitor-ad research with explicit advertiser and market context.
- **Best For:** Speech-transcript analysis and original creative briefs grounded in supplied product facts.
- **Best For:** Structured ad-reference tables in Claude or Cursor without supplying ad-account cookies.
- **Not For:** Launching campaigns, editing ads, or automating account actions.
- **Not For:** Proving competitor spend, conversions, ROAS, or complete ad-library coverage.
- **Not For:** Treating speech transcription as visual OCR or frame-by-frame video analysis.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why ad-creative-research-mcp?](#why-ad-creative-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example: Cross-Platform Ad Teardown & Creative Brief](#end-to-end-example-cross-platform-ad-teardown--creative-brief)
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
npx -y @openanysi/ad-creative-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "ad-creative-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/ad-creative-research-mcp"],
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
claude mcp add --transport stdio ad-creative-research-mcp -- npx -y @openanysi/ad-creative-research-mcp
```

**Codex**

```bash
codex mcp add ad-creative-research-mcp -- npx -y @openanysi/ad-creative-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

Restart or refresh your client, then try:

- **Without an API key:** *"Inspect `search_meta_ads` with `get_tool_info`, then load `competitor_ad_research` using `get_workflow` with `language: "en"`. Show the filters and current pricing without fetching ads."*
- **With an API key:** *"Research public ads for my supplied competitor domain and product category in `US`. Read current prices first, agree on a sampling budget, and collect one page per relevant platform before proposing further calls."*

## Key Features

- **No Ad Account or Cookies Required:** Authenticates via `OPENANY_API_KEY` only—no Meta Business Manager or Google Ads login needed.
- **Meta Ad Library Search & Creative Inspection:** Search public Meta ads with `country`, `status`, `media_type`, `sort_by`, and date filters (`search_meta_ads`), and inspect creative details by `ad_id` (`get_meta_ad`).
- **Meta Video Ad Transcripts:** Retrieve available speech transcription for Meta video ads (`get_meta_ad_transcript`) to study hooks, proof points, and CTAs.
- **Google Ads Transparency Coverage:** List public Google ads by advertiser `domain` or `advertiser_id` across `google_search`, `youtube`, `google_shopping`, `google_play`, and `google_maps` (`list_google_ads`).
- **Per-Request Spend Caps:** All four data tools accept an optional `max_cost_usd` cap alongside live pricing inspection via `get_tool_info`.
- **Built-in Creative Research Playbooks:** Load bilingual (`zh` / `en`) guides for `competitor_ad_research` and `creative_brief` on demand.
- **Native Model Analysis & Export:** Uses your client's own LLM to analyze messaging and export CSV or Markdown ad-reference tables when file tools are available.

## Example Prompts

- *"Compare the ad messages in a small US sample for `competitor-a.com` and `competitor-b.com`. Keep platform and date scope beside every observation."*
- *"Search active US Meta video ads for 'standing desk', inspect 3 relevant ad IDs, and pull transcripts only for the video ads that match our angle."*
- *"List public Google YouTube and Search ads for `competitor.com` in `US` and group their recurring offers and CTAs."*
- *"Using only the ad references and product facts I pasted, draft three original creative angles and script outlines without fetching new data."*

## Why ad-creative-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| **Cross-platform ad intelligence in one MCP** | Unifies Meta Ad Library and Google Ads Transparency in 4 atomic tools | Compare Meta and Google messaging side by side in a single session |
| **Analyzing spoken video hooks quickly** | `get_meta_ad_transcript` retrieves speech transcripts for Meta video ads | Break down hooks, offers, proof, and CTAs without manual transcription |
| **Avoiding expensive ad-spy subscriptions** | Pay per call via `OPENANY_API_KEY` with upfront pricing and `max_cost_usd` caps | Run focused creative teardowns without monthly spy-tool lock-in |
| **Original briefs, not copied ads** | `creative_brief` guide separates competitor observations from original angles grounded in your product facts | Produces original, source-backed creative briefs and script outlines |
| **Keeping your own agent and LLM** | Your client controls pagination, transcript selection, analysis, and CSV/Markdown exports | Fits cleanly into growth, media-buying, and creative workflows |
| **Expanding to broader marketing research** | Built-in `search_openany_capabilities` catalog discovery | Reuse the same OpenAny key for SEO, TikTok Shop, or Amazon VoC |

### How It Fits Ad Research Workflows

| Dimension | This MCP | Supplied References / Campaign Work |
| --- | --- | --- |
| Access | OpenAny API key; no Meta or Google ad-account session supplied to this server | Supplied files can be analyzed without fetching new ads |
| Operations | Read-only public ad lookup and available speech transcription | Campaign creation and account changes need a separate workflow |
| Best For | Small, sourced competitor samples and original creative briefs | Operational campaign management or performance measurement |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| **Competitor Ad Reference Tables** | Combines Meta keyword search and Google advertiser ad lists | Sourced reference table grouped by advertiser, platform, format, and offer |
| **Video Hook & Script Teardowns** | Inspects Meta ad details and pulls video transcripts selectively | Hook, offer, proof, and CTA breakdown separating spoken vs. visual claims |
| **Original Creative Briefs** | Combines ad patterns with your real product facts via `creative_brief` | Original creative angles, headlines, and video script outlines |
| **Structured Exports** | Uses your client's local file tools to package collected references | Clean CSV spreadsheets or Markdown creative research briefs |

## Tools Reference

This MCP server exposes **7 tools**: 4 atomic data tools (require `OPENANY_API_KEY`) and 3 free keyless utility tools. A successful primary call uses one request; compatible fallback may add one backup request.

### Data Tools

| Tool | Required Input | Optional Inputs | Behavior |
| --- | --- | --- | --- |
| `search_meta_ads` | `query` | `country`, `cursor`, `status`, `media_type`, `search_type`, `sort_by`, `start_date`, `end_date`, `ad_type`, `max_cost_usd` | Searches public Meta Ad Library ads by keyword |
| `get_meta_ad` | `ad_id` | `max_cost_usd` | Retrieves creative details for one Meta ad ID |
| `get_meta_ad_transcript` | `ad_id` or `ad_url` | The other identifier, `max_cost_usd` | Retrieves available speech transcription for a Meta video ad |
| `list_google_ads` | `domain` or `advertiser_id` | `cursor`, `region`, `format`, `platform`, `start_date`, `end_date`, `topic`, `max_cost_usd` | Lists public Google Ads Transparency ads for a known advertiser |

Meta filters: `status` (`ALL`, `ACTIVE`, `INACTIVE`), `media_type` (`ALL`, `IMAGE`, `VIDEO`, `MEME`, `IMAGE_AND_MEME`, `NONE`), `search_type` (`keyword_unordered`, `keyword_exact_phrase`), `sort_by` (`impressions`, `recent`), `ad_type` (`all`, `political_and_issue_ads`). Google filters: `format` (`text`, `image`, `video`), `platform` (`google_maps`, `google_play`, `google_search`, `google_shopping`, `youtube`), `topic` (`all`, `political`; political requires `region`). Dates use `YYYY-MM-DD`; `country`/`region` use uppercase two-letter codes. Pass returned `cursor` unchanged to paginate.

#### Typical Returned Fields

| Tool | Returned Data Overview | Evidence Scope |
| --- | --- | --- |
| `search_meta_ads` | Advertiser identity, creative text, CTA, platforms, run dates, and available continuation metadata. | API capability description; exact keys vary |
| `get_meta_ad` | Available creative details for the selected ad; exact business keys are not specified by a fixed output Schema. | API capability description; exact keys vary |
| `get_meta_ad_transcript` | Available spoken-word transcription for the selected video ad. | API capability description; exact keys vary |
| `list_google_ads` | Creative ID, format, ad URL, first/last shown dates, and available continuation metadata. | API capability description; exact keys vary |

The server forwards the selected API's business response without defining a fixed output Schema. The overview distinguishes observed samples, published examples, and documented capabilities; it is not a required-field contract. Field names, presence, completeness, and continuation metadata are **provider-dependent**. Missing fields remain unknown. Use continuation values only with inputs actually exposed by the corresponding tool.

### Automatic Fallback

Compatible fallback is **enabled by default** for `search_meta_ads`. Before execution, `get_tool_info` inspects both routes and discloses their prices, ceilings and supported scope. One tool call makes at most two OpenAny business requests, with a backup only after a confirmed safe, uncharged failure. Successful empty or partial results, unknown outcomes, timeouts, charged failures, authentication/balance/input errors, changed contracts and cancellation do not trigger a switch.

- Set `allow_fallback: false` to use only the primary route.
- `max_total_cost_usd` optionally sets a positive decimal USD ceiling (up to six decimal places). If omitted, the largest inspected route ceiling is used; any existing `max_cost_usd` also limits the backup. This is a per-call ceiling, not a research-session budget. No finite inspected ceiling means no automatic backup.
- Each route has its own input and sample scope. Unsupported filters or source-specific cursors stop switching; the MCP never drops those conditions to force a match. Inspect current scope rather than assuming identical coverage.

| Tool | Backup scope |
| --- | --- |
| `search_meta_ads` | First page only, without cursor; explicit filters and sort are preserved. Default source coverage may differ. |

`fallback.used` and `fallback.attempts` identify available request IDs, statuses, timing and reported costs. `source_payload` retains the original backup response; available fields and payload layouts can differ. Keep unreported costs and missing fields unknown. Do not continue a backup cursor through the primary route. Both contracts must be inspected first; failed primary inspection fails closed. Analysis and writing remain with your client Agent.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | `tool_name` (required, one of the 4 data tool names) | Returns current input schema, usage pricing, and known limits |
| `get_workflow` | `workflow` (required: `competitor_ad_research` / `creative_brief`); `language` (optional: `zh` or `en`, default `zh`) | Loads a bilingual creative research guide and output templates |
| `search_openany_capabilities` | `query` (required, 1–256 chars); `limit` (optional, 1–10, default 5) | Finds related OpenAny APIs and models without executing them |

## Built-in Workflow Guides

Call `get_workflow` with `language: "en"` for English guides before running multi-step ad research.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `competitor_ad_research` | Collecting and comparing Meta & Google ads | Platform/date scoping, selective transcript rules, and ad-reference tables |
| `creative_brief` | Drafting original ad angles & script outlines | Separation of competitor patterns vs. your product facts and brief templates |

## End-to-End Example: Cross-Platform Ad Teardown & Creative Brief

**Prompt:** *"Research active US Meta video ads for 'portable espresso maker' and Google YouTube ads for `competitor.com`, transcribe 2 relevant Meta video ads, and draft 3 original creative angles for my product brief."*

**How the Agent Executes:**

1. Loads `competitor_ad_research` and `creative_brief` via `get_workflow` (`language: "en"`), and inspects current pricing via `get_tool_info`.
2. Calls `search_meta_ads` (`country: "US"`, `status: "ACTIVE"`, `media_type: "VIDEO"`) and `list_google_ads` (`domain: "competitor.com"`, `region: "US"`, `platform: "youtube"`).
3. Selects 2 relevant Meta ad IDs and calls `get_meta_ad` and `get_meta_ad_transcript` within your approved budget.
4. Synthesizes recurring hooks, offers, proof, and CTAs, then drafts 3 original creative angles grounded in your real product brief (exporting CSV/Markdown if file tools are available).

## FAQ

### How much does ad-creative-research-mcp cost?

The open-source MCP package is free to use, with no MCP subscription fee. Its 3 utility tools are free and require no API key; its 4 data tools use the selected OpenAny API's current pricing and billing units. Inspect `get_tool_info` before data calls; charges can depend on the API and quantity. Your client's LLM usage is separate.

### Can this replace a campaign-management or ad-performance tool?

No. It reads public ad references and available transcripts; it does not manage campaigns or establish spend, conversion, or ROAS metrics.

### Does it work with Cursor, Claude Desktop, and Claude Code?

Yes. It uses standard local `stdio` MCP. Clients using `mcpServers` can use the configuration above; other hosts can register the same `npx` command, arguments, and `OPENANY_API_KEY` through their MCP settings or CLI.

### Which ad platforms are supported?

Public Meta Ad Library (keyword ad search, creative details, and Meta video ad speech transcripts) and Google Ads Transparency (advertiser ad lists across Google Search, YouTube, Shopping, Play, and Maps).

### Do I need a Meta or Google Ads account?

No. Data requests authenticate with `OPENANY_API_KEY` only—no Meta/Google ad account login or browser cookies are required.

### Can I cap per-request spend or try it without an API key?

Yes. All four data tools accept an optional `max_cost_usd` cap per request, and utility tools work keyless to inspect live pricing and load bilingual creative brief guides.

### Can I export ad reference tables to CSV or Markdown?

Yes. If your MCP client has local file-writing tools enabled, your agent can save structured CSV or Markdown tables directly; otherwise it outputs formatted text in chat.

### How should I handle request timeouts?

Inspect the returned request ID and error status before retrying. To avoid unintended duplicate charges, the server never auto-replays paid business requests.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Invalid filters/IDs, exceeded `max_cost_usd`, or missing API key before dispatch | No | Yes, after fixing inputs or budget |
| **Succeeded** | Returns business payload (ad listings, creative details, or video transcript) | Yes | No—do not resubmit |
| **Uncertain / Timeout** | Request timed out or connection dropped before a final status returned | Unknown | Verify original request status first before retrying |

## Scope, Data & Billing Notes

- **Execution & Billing:** Data calls are billed to your OpenAny account at current per-call rates even though operations are read-only. Check `get_tool_info` beforehand and set `max_cost_usd` as needed. Analysis and creative drafting use your client's own LLM quota.
- **Sampling & Data Boundaries:** Each tool returns one page or single ad record and does not estimate ad spend, ROAS, or conversion performance. Meta dates filter impressions; Google dates filter when ads were first shown.
- **Reporting Standards:** Separate **observed ad copy/transcripts**, **platform and date scope**, **analysis**, **original creative concepts**, and **sample coverage**. Keep missing fields marked as unknown.
- **Network & Privacy:** Running locally over stdio does not mean offline execution—query inputs are sent to OpenAny to fulfill selected requests.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [tiktok-shop-research-mcp](https://www.npmjs.com/package/@openanysi/tiktok-shop-research-mcp): TikTok Shop product search, details, buyer reviews, and public creator profiles/showcases.
- [tiktok-content-research-mcp](https://www.npmjs.com/package/@openanysi/tiktok-content-research-mcp): Search international TikTok videos and read available video-comment samples for content research.
- [competitor-seo-research-mcp](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp): Domain ranked keywords, backlink summaries, and keyword metrics.

## Development

For local checkout setup, tests, and contributor checks, see [CONTRIBUTING.md](CONTRIBUTING.md).

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** built for AI agents, offering **AI models, data and business APIs, tools/MCP servers, and ready-to-call Runs**. With a single OpenAny API key, developers and agents can access external resources on a pay-per-call basis—no juggling vendor integrations or monthly subscriptions.

`ad-creative-research-mcp` focuses on Meta Ad Library and Google Ads Transparency creative research. When a task calls for SEO, e-commerce reviews, other models, or additional tools, your agent can discover them via `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

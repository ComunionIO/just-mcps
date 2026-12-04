# reddit-hn-painpoint-mcp: Reddit & Hacker News Pain-Point & Product Discovery MCP

MCP server for Reddit and Hacker News pain-point research, feature requests, and customer feedback, with bilingual guides for sourced product discovery. Built for Claude, Cursor, and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/reddit-hn-painpoint-mcp.svg)](https://www.npmjs.com/package/@openanysi/reddit-hn-painpoint-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

`@openanysi/reddit-hn-painpoint-mcp` is a lightweight Reddit and Hacker News customer-discovery MCP (Model Context Protocol) server powered by [OpenAny](https://openany.si/). It works out of the box with **Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, and any standard local `stdio` MCP client.

Skip Reddit OAuth apps and brittle scrapers. With a single OpenAny API key, your agent can search Reddit threads and Hacker News discussions, read comment batches, separate real user pain points and workarounds from counterevidence, and turn sourced discussions into structured product opportunity briefs.

**Best For / Not For**

- **Best For:** Cross-community customer-problem and feature-request research.
- **Best For:** Reading selected Reddit threads and Hacker News story comments with source context.
- **Best For:** Evidence-backed opportunity briefs in Claude or Cursor without Reddit OAuth setup.
- **Not For:** Representative market sizing or proving willingness to pay from thread counts.
- **Not For:** Posting, voting, messaging, or modifying community accounts.
- **Not For:** Complete subreddit collection or automatic traversal of every comment tree.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why reddit-hn-painpoint-mcp?](#why-reddit-hn-painpoint-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example: From Community Complaints to Opportunity Brief](#end-to-end-example-from-community-complaints-to-opportunity-brief)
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
npx -y @openanysi/reddit-hn-painpoint-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "reddit-hn-painpoint-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/reddit-hn-painpoint-mcp"],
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
claude mcp add --transport stdio reddit-hn-painpoint-mcp -- npx -y @openanysi/reddit-hn-painpoint-mcp
```

**Codex**

```bash
codex mcp add reddit-hn-painpoint-mcp -- npx -y @openanysi/reddit-hn-painpoint-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

Restart or refresh your client, then try:

- **Without an API key:** *"Inspect `search_reddit_posts` with `get_tool_info`, then load `painpoint_discovery` using `get_workflow` with `language: "en"`. Explain the parameters and pricing without fetching posts."*
- **With an API key:** *"Research recurring problems with SaaS onboarding on Reddit and Hacker News. Inspect current prices first, read a few relevant discussions, and summarize the evidence, workarounds, and unanswered questions."*

## Key Features

- **No Reddit OAuth or Cookies Needed:** Authenticates via `OPENANY_API_KEY` only—no developer app registration or session scraping.
- **Cross-Community Search:** Query both Reddit discussions (with `sort`, `timeframe`, and `cursor`) and Hacker News stories/comments (`tags`) in one workflow.
- **Deep Thread Reading:** Fetch comment batches for selected Reddit discussion URLs and Hacker News story IDs while preserving dates and parent context.
- **Built-in Discovery Playbooks:** Load bilingual (`zh` / `en`) guides for pain-point discovery, thread analysis, and opportunity briefs on demand.
- **Pre-Call Pricing & Schema Checks:** Inspect current parameters, usage pricing, and known limits via `get_tool_info` before running paid calls.
- **Native Model Analysis & Export:** Uses your client's own LLM for synthesis and exports to CSV or Markdown when local file tools are available.
- **OpenAny Ecosystem Discovery:** Search the broader OpenAny catalog when research needs SEO, review, or B2B data.

## Example Prompts

- *"Search Reddit for recent complaints about project-management tools; keep dates and original discussion links."*
- *"Read these Reddit discussion URLs and identify feature requests, workarounds, and disagreements."*
- *"Find related Hacker News discussions on CI/CD billing pain points and compare the evidence with the Reddit sample."*
- *"Cluster recurring complaints from these threads into an opportunity brief with hypotheses, counterevidence, and validation steps."*
- *"Use only the research notes I supplied to draft an opportunity brief; do not fetch new data."*

## Why reddit-hn-painpoint-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| **No Reddit OAuth setup** | Authenticates with `OPENANY_API_KEY` only | Start customer discovery immediately without API app approvals |
| **Combining mainstream & builder voices** | Unifies Reddit and Hacker News tools in one MCP server | Cross-check end-user friction against technical builder discussions |
| **Avoiding confirmation bias** | Playbooks require counterevidence, dates, and original thread links | Produces balanced opportunity briefs instead of cherry-picked quotes |
| **Predictable, transparent costs** | `get_tool_info` returns live parameters and per-call rates upfront | Pay per call with no monthly research tool subscriptions |
| **Keeping your own agent and LLM** | Your client controls sampling, pagination, analysis, and exports | Works inside your existing IDE or desktop AI workflow |
| **Expanding product research** | Built-in `search_openany_capabilities` catalog discovery | Reuse the same OpenAny key for competitor SEO, Amazon reviews, or B2B data |

### Community Evidence vs. a Market-Demand Conclusion

| Dimension | This MCP | What Needs Separate Evidence |
| --- | --- | --- |
| Access | OpenAny API key; no Reddit OAuth app or browser session supplied here | Supplied discussion exports can be analyzed without another fetch |
| Operations | Read-only searches and selected comment responses | Posting, voting, or messaging is outside this MCP |
| Interpretation | Sourced problems, workarounds, counterevidence, and hypotheses | Representative demand, market size, and willingness to pay |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| **Customer Pain-Point Discovery** | Runs keyword searches across Reddit and Hacker News | Relevant discussion table with dates, URLs, and sample coverage notes |
| **Feature Request & Workaround Mining** | Reads comments on selected Reddit URLs and HN story IDs | Grouped friction points, requested features, and DIY workarounds |
| **Competitor Feedback Teardowns** | Compares user sentiment and disagreements across threads | Competitor weakness matrix backed by verbatim citations |
| **Product Opportunity Briefs** | Applies `opportunity_brief` guide to verified thread evidence | Problem hypotheses, counterevidence, alternatives, and validation steps |
| **Structured Exports** | Uses your client's file tools to save collected findings | Clean CSV tables or Markdown discovery briefs |

## Tools Reference

This MCP server exposes **7 tools**: 4 atomic data tools (require `OPENANY_API_KEY`) and 3 free keyless utility tools. A successful primary call uses one request; compatible fallback may add one backup request.

### Data Tools

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `search_reddit_posts` | `query` (required); `sort`, `timeframe`, `cursor` (optional) | Searches Reddit discussions and retrieves available metadata |
| `get_reddit_comments` | `url` (required); `cursor` (optional) | Reads comments and available post info for one Reddit discussion URL |
| `search_hn_discussions` | `query` (required); `tags` (optional) | Searches Hacker News; `tags` can select stories or comments |
| `get_hn_comments` | `story_id` (required) | Reads available comments for one Hacker News story ID |

Reddit `sort` values: `relevance`, `hot`, `top`, `new`, `comments`. `timeframe` values: `hour`, `day`, `week`, `month`, `year`, `all`. Continue only with a returned `cursor`; search and comment cursors are separate. Hacker News search has no date-range or pagination input, and `get_hn_comments` requires a `story_id` rather than a comment ID.

#### Typical Returned Fields

| Tool | Returned Data Overview | Evidence Scope |
| --- | --- | --- |
| `search_reddit_posts` | `id`, `title`, `selftext`, `author`, `subreddit`, `score`, `numComments`, `createdUtc`, `permalink`, `nextCursor` — Post records and available continuation metadata. | Observed response sample |
| `get_reddit_comments` | `id`, `body`, `author`, `parent_id`, `score`, `created_utc`, `permalink`, `replies`, `more`, `cursor`, `has_more` — Comment records, available post context, and continuation metadata. | Observed response sample |
| `search_hn_discussions` | `id`, `title`, `url`, `author`, `points`, `comments`, `createdUtc`, `permalink` — Fields in the observed story-search sample; comment-tag results can differ. | Observed response sample |
| `get_hn_comments` | `id`, `text`, `author`, `parentId`, `postId`, `createdUtc`, `permalink` — Available comment records associated with the story. | Observed response sample |

The server forwards the selected API's business response without defining a fixed output Schema. The overview distinguishes observed samples, published examples, and documented capabilities; it is not a required-field contract. Field names, presence, completeness, and continuation metadata are **provider-dependent**. Missing fields remain unknown. Use continuation values only with inputs actually exposed by the corresponding tool.

### Automatic Fallback

Compatible fallback is **enabled by default** for `search_reddit_posts`, `get_reddit_comments`. Before execution, `get_tool_info` inspects both routes and discloses their prices, ceilings and supported scope. One tool call makes at most two OpenAny business requests, with a backup only after a confirmed safe, uncharged failure. Successful empty or partial results, unknown outcomes, timeouts, charged failures, authentication/balance/input errors, changed contracts and cancellation do not trigger a switch.

- Set `allow_fallback: false` to use only the primary route.
- `max_total_cost_usd` optionally sets a positive decimal USD ceiling (up to six decimal places). If omitted, the largest inspected route ceiling is used; any existing `max_cost_usd` also limits the backup. This is a per-call ceiling, not a research-session budget. No finite inspected ceiling means no automatic backup.
- Each route has its own input and sample scope. Unsupported filters or source-specific cursors stop switching; the MCP never drops those conditions to force a match. Inspect current scope rather than assuming identical coverage.

| Tool | Backup scope |
| --- | --- |
| `search_reddit_posts` | First page only; no cursor, hot sort or hour timeframe. Explicit supported sort/timeframe filters are preserved. |
| `get_reddit_comments` | First page of a full Reddit discussion URL only, without cursor, query options, fragments or comment-specific subthread links. Backup comments are a flat sample; do not reuse its source cursors. |

`fallback.used` and `fallback.attempts` identify available request IDs, statuses, timing and reported costs. `source_payload` retains the original backup response; available fields and payload layouts can differ. Keep unreported costs and missing fields unknown. Do not continue a backup cursor through the primary route. Both contracts must be inspected first; failed primary inspection fails closed. Analysis and writing remain with your client Agent.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | `tool_name` (required, one of the 4 data tool names) | Returns current input schema, usage pricing, and known limits |
| `get_workflow` | `workflow` (required: `painpoint_discovery` / `thread_analysis` / `opportunity_brief`); `language` (optional: `zh` or `en`, default `zh`) | Loads a bilingual research guide and output templates |
| `search_openany_capabilities` | `query` (required, 1–256 chars); `limit` (optional, 1–10, default 5) | Discovers related OpenAny capabilities without executing them |

## Built-in Workflow Guides

Call `get_workflow` with `language: "en"` for English playbooks before running multi-step discovery.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `painpoint_discovery` | Focused queries and thread selection | Query design, community selection, and sample coverage tracking |
| `thread_analysis` | Reading comments and extracting themes | Comment context rules, deduplication, workarounds, and counterevidence |
| `opportunity_brief` | Synthesizing product hypotheses | Sourced opportunity brief structure, alternatives, and next validation steps |

### Companion Skill (Optional)

Hosts supporting native Skills can use the bundled [reddit-hn-painpoint-research Skill](skills/reddit-hn-painpoint-research/SKILL.md) by copying that directory into their Skills folder. `get_workflow` provides the full guides directly without installing a Skill.

## End-to-End Example: From Community Complaints to Opportunity Brief

**Prompt:** *"Find recent complaints about invoice automation tools on Reddit and Hacker News, read the top relevant threads, and draft a sourced opportunity brief highlighting workarounds and disagreements."*

**How the Agent Executes:**

1. Loads `painpoint_discovery` and `thread_analysis` via `get_workflow` (`language: "en"`), and inspects pricing with `get_tool_info`.
2. Calls `search_reddit_posts` (with `timeframe: "year"`) and `search_hn_discussions` to gather candidate threads.
3. Selects high-signal Reddit URLs and HN story IDs, calling `get_reddit_comments` and `get_hn_comments` within your budget.
4. Clusters friction points, DIY workarounds, and counterexamples while preserving dates and thread URLs.
5. Loads `opportunity_brief` to draft hypotheses and validation steps, exporting Markdown or CSV if file tools are enabled.

## FAQ

### How much does reddit-hn-painpoint-mcp cost?

The open-source MCP package is free to use, with no MCP subscription fee. Its 3 utility tools are free and require no API key; its 4 data tools use the selected OpenAny API's current pricing and billing units. Inspect `get_tool_info` before data calls; charges can depend on the API and quantity. Your client's LLM usage is separate.

### Can it post replies or validate demand automatically?

No. It reads discussion evidence for client-side analysis; it does not post, vote, message users, or establish demand without further validation.

### Does it work with Cursor, Claude Desktop, and Claude Code?

Yes. It uses standard local `stdio` MCP. Clients using `mcpServers` can use the configuration above; other hosts can register the same `npx` command, arguments, and `OPENANY_API_KEY` through their MCP settings or CLI.

### Do I need Reddit or Hacker News API credentials?

No. Data requests authenticate with `OPENANY_API_KEY` only—no Reddit OAuth setup or scraping cookies are required.

### Can I try it without an OpenAny API key?

Yes. Omit the `env` block to inspect live schemas and pricing via `get_tool_info`, load bilingual guides via `get_workflow`, and search related APIs via `search_openany_capabilities`.

### Does it paginate automatically or call an LLM?

No. Each data tool returns research data, with at most one compatible backup request after a safe uncharged failure; your client controls sampling and pagination and uses its own model for analysis and exports.

### Can I prove market size from Reddit or HN thread counts?

No. Sampled threads show qualitative user friction and hypotheses to validate, not total addressable market or representative population share.

### How should I handle request timeouts?

Inspect the returned request ID and error status before retrying. To avoid unintended duplicate charges, the server never auto-replays paid business requests.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Invalid URL/story ID, missing parameters, or missing API key before dispatch | No | Yes, after fixing inputs or credentials |
| **Succeeded** | Returns business payload (discussions or comment records) | Yes | No—do not resubmit |
| **Uncertain / Timeout** | Request timed out or connection dropped before a final status returned | Unknown | Verify original request status first before retrying |

## Scope, Data & Billing Notes

- **Execution & Billing:** Data calls are billed to your OpenAny account at current per-call rates even though operations are read-only. Check `get_tool_info` beforehand. Analysis and brief drafting use your client's own LLM quota.
- **Sampling & Data Boundaries:** A successful primary call makes one request; compatible fallback may add one backup and does not crawl entire subreddits or comment trees. Findings reflect the collected sample only.
- **Reporting Standards:** Separate **observed comments**, **source links/dates**, **analysis/hypotheses**, **counterevidence**, and **sample coverage**. Keep missing fields marked as unknown.
- **Network & Privacy:** Running locally over stdio does not mean offline execution—query inputs are sent to OpenAny to fulfill selected requests.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [stackoverflow-question-research-mcp](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp): Search Stack Overflow questions by tag for sourced technical problem research.
- [app-review-research-mcp](https://www.npmjs.com/package/@openanysi/app-review-research-mcp): Discover Apple App Store apps and read separate App Store and Google Play review samples.
- [zhihu-answer-research-mcp](https://www.npmjs.com/package/@openanysi/zhihu-answer-research-mcp): Research Zhihu questions, answers and available comments for sourced insight briefs.

## Development

For local checkout setup, tests, and contributor checks, see [CONTRIBUTING.md](CONTRIBUTING.md).

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** built for AI agents, offering **AI models, data and business APIs, tools/MCP servers, and ready-to-call Runs**. With a single OpenAny API key, developers and agents can access external resources on a pay-per-call basis—no juggling vendor integrations or monthly subscriptions.

`reddit-hn-painpoint-mcp` focuses on Reddit and Hacker News pain-point research and product discovery. When a task calls for cross-platform data, other models, or additional tools, your agent can discover them via `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

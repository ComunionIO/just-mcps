# competitor-seo-research-mcp: Competitor SEO, Keyword Gap & Backlink Research MCP

MCP server for competitor SEO & keyword gap research: domain ranked keywords, backlink summaries, keyword metrics, and bilingual workflow guides. Built for Claude, Cursor, and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/competitor-seo-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

`@openanysi/competitor-seo-research-mcp` is a lightweight competitor SEO and keyword gap MCP (Model Context Protocol) server powered by [OpenAny](https://openany.si/). It works out of the box with **Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, and any standard local `stdio` MCP client.

Skip heavyweight SEO SaaS subscriptions for quick domain research. With a single OpenAny API key, your agent can fetch ranked keyword samples for competitor domains, compare domain backlink summaries, pull keyword metrics for target shortlists, and follow built-in bilingual playbooks to deliver keyword gap tables, backlink comparisons, and prioritized content plans.

**Best For / Not For**

- **Best For:** Competitor ranked-keyword samples under consistent market and language settings.
- **Best For:** Domain backlink-summary comparisons and shortlist keyword-metric research.
- **Best For:** Prioritized, source-backed content plans in Claude or Cursor.
- **Not For:** A full-site crawl, complete backlink export, or guaranteed traffic/ranking gains.
- **Not For:** Publishing pages, changing links, or modifying search-engine accounts.
- **Not For:** Treating sample gaps as proof that a domain never ranks for a term.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why competitor-seo-research-mcp?](#why-competitor-seo-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example: Competitor Keyword Gap & Content Plan](#end-to-end-example-competitor-keyword-gap--content-plan)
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
npx -y @openanysi/competitor-seo-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "competitor-seo-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/competitor-seo-research-mcp"],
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
claude mcp add --transport stdio competitor-seo-research-mcp -- npx -y @openanysi/competitor-seo-research-mcp
```

**Codex**

```bash
codex mcp add competitor-seo-research-mcp -- npx -y @openanysi/competitor-seo-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

Restart or refresh your client, then try:

- **Without an API key:** *"Inspect `get_ranked_keywords` with `get_tool_info`, then load `keyword_gap` using `get_workflow` with `language: "en"`. Explain the parameters and current pricing without fetching SEO data."*
- **With an API key:** *"Compare `mydomain.com` and `competitor.com` using up to 20 ranked keywords per domain in the same location, language, and sort order. Inspect current prices first and stay within my approved budget."*

## Key Features

- **Pay-Per-Call Competitor SEO:** Authenticate with `OPENANY_API_KEY`—no separate SEO platform subscription required.
- **Domain Ranked Keywords:** Pull ranked keyword samples by domain with `language`, `location`, `limit`, `offset`, and `order_by` controls.
- **Domain Backlink Summaries:** Compare backlink counts and referring domains with explicit `include_subdomains` scope control.
- **Keyword Metrics Lookup:** Retrieve available search metrics for a supplied shortlist of target keywords to prioritize content planning.
- **Per-Request Spend Caps:** All three data tools accept an optional `max_cost_usd` cap alongside live pricing inspection via `get_tool_info`.
- **Built-in Bilingual SEO Guides:** Load `keyword_gap`, `backlink_comparison`, and `content_opportunities` playbooks in English or Chinese on demand.
- **Native Model Analysis & OpenAny Discovery:** Uses your client's own LLM for synthesis and CSV/Markdown exports, plus `search_openany_capabilities` to pair SEO with AI search visibility or ad research.

## Example Prompts

- *"Compare these two domains in the same market. Separate shared keywords from terms missing in our returned sample, and exclude our brand terms."*
- *"Compare these domains' backlink summaries with `include_subdomains: true`. Report link count and referring-domain count separately."*
- *"Use this keyword shortlist to draft a content plan. Fetch keyword metrics only where needed and keep missing values unknown."*
- *"Build a competitor SEO brief for `competitor.com` and export the keyword gap table to CSV."*
- *"Use only the SEO exports I supplied to draft a competitor brief; do not collect new data."*

## Why competitor-seo-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| **Usage-based SEO research** | Pay per call via `OPENANY_API_KEY` with live `get_tool_info` pricing | Run ad-hoc competitor audits with transparent, usage-based costs |
| **Comparable domain-to-domain samples** | Enforces explicit `location`, `language`, `order_by`, and `include_subdomains` parity | Prevents apples-to-oranges keyword and backlink comparisons |
| **Built-in SEO workflow structure** | Ships with 3 bilingual guides: keyword gap, backlink comparison, content opportunities | Turns raw domain metrics into prioritized content briefs |
| **Per-request budget guardrails** | Supports optional `max_cost_usd` on every data call | Keeps agent-driven SEO exploration within approved spend |
| **Keeping your own agent and LLM** | Your client controls pagination, clustering, analysis, and CSV/Markdown exports | Works inside Cursor, Claude Desktop, or your existing content workflow |
| **Pairing SEO with GEO/AEO** | Built-in `search_openany_capabilities` catalog discovery | Reuse the same OpenAny key for Google AI Overview and ChatGPT visibility |

### Keyword Samples vs. a Full SEO Audit

| Dimension | This MCP | What Needs Additional Work |
| --- | --- | --- |
| Coverage | One ranking sample, keyword-metric response, or backlink summary per call | Full-domain crawling and row-level backlink inventories |
| Comparisons | Explicit location/language/order/subdomain settings | Matched scope and collection context for any broader conclusion |
| Operations | Read-only evidence for client-side content planning | Publishing, technical SEO fixes, and measured ranking changes |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| **Keyword Gap Research** | Pulls ranked keyword samples for your domain and competitors | Shared vs. missing keyword gap table with market/sort scope |
| **Backlink Profile Comparison** | Fetches backlink summaries with consistent subdomain settings | Side-by-side comparison of backlinks and referring domains |
| **Content Opportunity Planning** | Evaluates candidate keywords via `get_keyword_metrics` | Prioritized topic backlog and metric-backed content briefs |
| **Structured SEO Exports** | Uses your client's local file tools to save collected tables | Clean CSV spreadsheets or Markdown competitor SEO reports |

## Tools Reference

This MCP server exposes **6 tools**: 3 atomic data tools (require `OPENANY_API_KEY`) and 3 free keyless utility tools. Each data tool makes one request.

### Data Tools

| Tool | Required Input | Optional Inputs | Behavior |
| --- | --- | --- | --- |
| `get_ranked_keywords` | `domain` | `language`, `location`, `limit`, `offset`, `order_by`, `max_cost_usd` | Fetches available ranked keywords and metrics for a domain |
| `get_backlink_summary` | `domain` | `include_subdomains`, `max_cost_usd` | Fetches available backlink summary for a domain |
| `get_keyword_metrics` | `keywords` | `language`, `location`, `max_cost_usd` | Fetches available metrics for a non-empty array of keywords |

Provide `domain` without protocol or leading `www.`. `language` is a string code; `location` is an integer code. For `get_ranked_keywords`, `limit` is `1–1000`, `offset` is a non-negative integer, and `order_by` accepts `position_asc`, `position_desc`, `volume_desc`, or `etv_desc`. No automatic batching or pagination is performed.

#### Typical Returned Fields

| Tool | Returned Data Overview | Evidence Scope |
| --- | --- | --- |
| `get_ranked_keywords` | Available keywords, ranking positions, traffic estimates, search volume, CPC, difficulty, and intent. | API capability description; exact keys vary |
| `get_backlink_summary` | Available backlink and referring-domain totals, authority rank, spam score, and broken-link counts. | API capability description; exact keys vary |
| `get_keyword_metrics` | Available search volume, CPC, competition, difficulty, and search intent for supplied keywords. | API capability description; exact keys vary |

The server forwards the selected API's business response without defining a fixed output Schema. The overview distinguishes observed samples, published examples, and documented capabilities; it is not a required-field contract. Field names, presence, completeness, and continuation metadata are **provider-dependent**. Missing fields remain unknown. Use continuation values only with inputs actually exposed by the corresponding tool.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | `tool_name` (required, one of the 3 data tool names) | Returns current input schema, usage pricing, and known limits |
| `get_workflow` | `workflow` (required: `keyword_gap` / `backlink_comparison` / `content_opportunities`); `language` (optional: `zh` or `en`, default `zh`) | Loads a bilingual SEO task guide and output templates |
| `search_openany_capabilities` | `query` (required, 1–256 chars); `limit` (optional, 1–10, default 5) | Discovers related OpenAny APIs and models without executing them |

## Built-in Workflow Guides

Call `get_workflow` with `language: "en"` for English guides before running multi-step competitor audits.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `keyword_gap` | Comparing ranked keywords across domains | Market/sort parity rules, brand-term filtering, and gap-table templates |
| `backlink_comparison` | Auditing domain authority & link summaries | Subdomain alignment rules and link vs. referring-domain comparisons |
| `content_opportunities` | Prioritizing target keywords for content | Metric evaluation steps and grounded content-brief templates |

## End-to-End Example: Competitor Keyword Gap & Content Plan

**Prompt:** *"Compare `mydomain.com` against `competitor.com` in US English (`location: 2840`, `language: "en"`), pull top 25 ranked keywords by volume for each, compare backlink summaries, and propose 5 content opportunities."*

**How the Agent Executes:**

1. Loads `keyword_gap` and `content_opportunities` via `get_workflow` (`language: "en"`), and checks current pricing with `get_tool_info`.
2. Calls `get_ranked_keywords` for both domains with identical `location`, `language`, `order_by: "volume_desc"`, and `limit: 25`.
3. Calls `get_backlink_summary` for both domains with the same `include_subdomains` setting.
4. Separates shared vs. competitor-only keywords, optionally checks candidate terms with `get_keyword_metrics`, and drafts 5 prioritized content briefs (exporting CSV/Markdown if file tools are enabled).

## FAQ

### How much does competitor-seo-research-mcp cost?

The open-source MCP package is free to use, with no MCP subscription fee. Its 3 utility tools are free and require no API key; its 3 data tools use the selected OpenAny API's current pricing and billing units. Inspect `get_tool_info` before data calls; charges can depend on the API and quantity. Your client's LLM usage is separate.

### Does it crawl a whole site or automatically improve rankings?

No. It reads keyword samples, backlink summaries, and keyword metrics; your agent plans content, while crawling, publishing, and ranking measurement require separate work.

### Does it work with Cursor, Claude Desktop, and Claude Code?

Yes. It uses standard local `stdio` MCP. Clients using `mcpServers` can use the configuration above; other hosts can register the same `npx` command, arguments, and `OPENANY_API_KEY` through their MCP settings or CLI.

### Do I need a separate SEO platform subscription?

No. Data requests authenticate with `OPENANY_API_KEY` on a pay-per-call basis, and each data tool supports an optional `max_cost_usd` cap per request.

### What SEO data can it fetch for competitor and keyword gap analysis?

Domain ranked keywords (`get_ranked_keywords`), domain backlink summaries (`get_backlink_summary`), and keyword metrics for a supplied shortlist (`get_keyword_metrics`).

### Can I try it without an OpenAny API key?

Yes. Omit `env` to inspect live parameters and pricing via `get_tool_info`, load bilingual SEO guides via `get_workflow`, and search related capabilities via `search_openany_capabilities`.

### Can I export keyword gap tables to CSV or Markdown?

Yes. If your MCP client has local file-writing tools enabled, your agent can save structured CSV or Markdown reports directly; otherwise it outputs formatted text in chat.

### How should I handle request timeouts?

Inspect the returned request ID and error status before retrying. To prevent unintended duplicate charges, the server never auto-replays paid business requests.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Invalid domain/parameters, exceeded `max_cost_usd`, or missing API key before dispatch | No | Yes, after fixing inputs or budget |
| **Succeeded** | Returns business payload (ranked keywords, backlink summary, or keyword metrics) | Yes | No—do not resubmit |
| **Uncertain / Timeout** | Request timed out or connection dropped before a final status returned | Unknown | Verify original request status first before retrying |

## Scope, Data & Billing Notes

- **Execution & Billing:** Data calls are billed to your OpenAny account at current per-call rates even though operations are read-only. Check `get_tool_info` beforehand and use `max_cost_usd` as needed. Analysis and brief drafting use your client's own LLM quota.
- **Sampling & Data Boundaries:** Each call returns one sample page or summary—not a full-domain crawl. Keyword gaps reflect the compared sample and declared market/sort settings.
- **Reporting Standards:** Separate **observed metrics**, **market/subdomain scope**, **analysis**, **content recommendations**, and **sample coverage**. Keep missing values marked as unknown.
- **Network & Privacy:** Running locally over stdio does not mean offline execution—query inputs are sent to OpenAny to fulfill selected requests.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [ai-search-visibility-mcp](https://www.npmjs.com/package/@openanysi/ai-search-visibility-mcp): Google AI Overview, Google AI Mode, and indexed Google/ChatGPT brand & domain mentions.
- [website-quality-audit-mcp](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp): Discover sitemap URLs and inspect individual pages with technical and Lighthouse audit data.
- [ad-creative-research-mcp](https://www.npmjs.com/package/@openanysi/ad-creative-research-mcp): Meta Ad Library search, creative details, video speech transcripts, and Google Ads Transparency lists.

## Development

For local checkout setup, tests, and contributor checks, see [CONTRIBUTING.md](CONTRIBUTING.md).

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** built for AI agents, offering **AI models, data and business APIs, tools/MCP servers, and ready-to-call Runs**. With a single OpenAny API key, developers and agents can access external resources on a pay-per-call basis—no juggling vendor integrations or monthly subscriptions.

`competitor-seo-research-mcp` focuses on competitor SEO, keyword gap, and backlink research. When a task calls for AI search visibility (GEO/AEO), other models, or additional tools, your agent can discover them via `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

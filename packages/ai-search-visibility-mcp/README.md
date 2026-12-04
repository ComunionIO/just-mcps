# ai-search-visibility-mcp: GEO & AEO AI Search Visibility & Brand Citation MCP

MCP server for GEO/AEO research: inspect Google AI Overview & AI Mode answers, Google/ChatGPT brand mentions, and domain citations, with bilingual guides. Built for Claude, Cursor, and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/ai-search-visibility-mcp.svg)](https://www.npmjs.com/package/@openanysi/ai-search-visibility-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

`@openanysi/ai-search-visibility-mcp` is a lightweight Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) MCP (Model Context Protocol) server powered by [OpenAny](https://openany.si/). It works out of the box with **Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, and any standard local `stdio` MCP client.

With a single OpenAny API key, your agent can inspect live Google AI Overview and Google AI Mode answers for buyer questions, discover indexed Google AI Overview and ChatGPT mentions by domain or brand keyword, distinguish brand mentions from actual domain citations, and turn scoped evidence into competitor visibility briefs.

**Best For / Not For**

- **Best For:** Inspecting Google AI Overview and AI Mode answer samples for exact buyer questions.
- **Best For:** Researching indexed Google or ChatGPT brand/domain mentions with explicit filters.
- **Best For:** Source-linked GEO/AEO briefs and comparison tables in Claude or Cursor.
- **Not For:** A full-web visibility score, representative share of voice, or guaranteed AI recommendations.
- **Not For:** Automatically changing websites, publishing content, or improving rankings.
- **Not For:** Assuming locale controls or pagination exist for every answer surface.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why ai-search-visibility-mcp?](#why-ai-search-visibility-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example: GEO / AEO Citation Audit & Competitor Brief](#end-to-end-example-geo--aeo-citation-audit--competitor-brief)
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
npx -y @openanysi/ai-search-visibility-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "ai-search-visibility-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/ai-search-visibility-mcp"],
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
claude mcp add --transport stdio ai-search-visibility-mcp -- npx -y @openanysi/ai-search-visibility-mcp
```

**Codex**

```bash
codex mcp add ai-search-visibility-mcp -- npx -y @openanysi/ai-search-visibility-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

Restart or refresh your client, then try:

- **Without an API key:** *"Inspect `get_ai_overview` using `get_tool_info`, then load `answer_citation_audit` using `get_workflow` with `language: "en"`. Show the audit plan and current pricing without making a data call."*
- **With an API key:** *"After checking current pricing within my approved budget, inspect one Google AI Overview for my buyer question and report whether my brand is mentioned and whether my domain is cited, with evidence."*

## Key Features

- **Live Google AI Answer Inspection:** Retrieve live Google AI Overview (`get_ai_overview`) and Google AI Mode (`get_ai_mode`) answers for specific buyer queries.
- **Indexed Google & ChatGPT Mentions:** Discover indexed answers associated with a domain (`find_domain_mentions`) or brand phrase (`find_brand_mentions`) across `google` and `chat_gpt`.
- **Citation vs. Mention Separation:** Built-in audit rules separate answer availability, plain brand mentions, cited domains, and regular search appearances.
- **Per-Request Spend Caps:** All four data tools accept an optional `max_cost_usd` cap alongside live pre-call pricing checks via `get_tool_info`.
- **Built-in GEO / AEO Playbooks:** Load bilingual (`zh` / `en`) guides for citation audits, brand mention research, and competitor visibility briefs.
- **Native Model Analysis & Export:** Uses your client's own LLM to synthesize briefs and export Markdown or CSV when file tools are available.
- **OpenAny Ecosystem Discovery:** Pair AI visibility research with competitor SEO or other APIs via `search_openany_capabilities`.

## Example Prompts

- *"Compare Google AI Overview and Google AI Mode for the same buyer question. Inspect both prices and agree on the budget first."*
- *"Find up to five indexed Google answers mentioning `example.com`, then distinguish domain citations from search-result appearances."*
- *"Find indexed ChatGPT mentions of my brand keyword in English (location `2840`). Preserve returned dates and unknown fields."*
- *"Compare my brand's visibility against two competitors across these five buyer questions and draft a sourced GEO/AEO brief."*
- *"Use only the answer snapshots I supplied to draft a competitor visibility brief; do not fetch new data."*

## Why ai-search-visibility-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| **Tracking visibility across AI answer surfaces** | Covers Google AI Overview, Google AI Mode, and indexed ChatGPT/Google mentions | Audit both live Google answers and indexed AI mentions in one MCP |
| **Pay-per-call GEO/AEO without SaaS lock-in** | Uses `OPENANY_API_KEY` with live `get_tool_info` pricing and `max_cost_usd` caps | Run targeted audits without expensive monthly AI-tracking subscriptions |
| **Rigorous citation vs. mention evidence** | Playbooks separate answer presence, brand mentions, cited domains, and gaps | Prevents misleading "visibility scores" from small samples |
| **Keeping your own agent and LLM** | Your client orchestrates queries, budget scope, analysis, and CSV/Markdown exports | Fits directly into your SEO/content agent workflow |
| **Bilingual GEO/AEO templates** | Ships with `zh` and `en` guides for audits and competitor briefs | Consistent, reviewable deliverables out of the box |
| **Connecting GEO with traditional SEO** | Built-in `search_openany_capabilities` catalog discovery | Reuse the same OpenAny key for ranked keywords, backlinks, and more |

### How It Fits GEO / AEO Audits

| Dimension | This MCP | What Needs Separate Evidence |
| --- | --- | --- |
| Direct Answers | One answer request for the supplied question on each supported surface | Repeated studies across questions, times, and contexts |
| Indexed Mentions | Selected corpus matches for a brand or domain | A representative denominator for share-of-voice claims |
| Operations | Read-only evidence retrieval and client-side analysis | Website edits, publishing, or demonstrated ranking improvements |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| **Answer & Citation Audits** | Sends buyer questions to Google AI Overview or AI Mode | Sourced audit separating answer presence, brand mentions, and cited domains |
| **Brand & Domain Mention Discovery** | Queries indexed Google or ChatGPT mentions with explicit small limits | Sourced table of matching questions, answers, and available references |
| **Competitor Visibility Briefs** | Compares a declared question set across your brand and competitors | Scoped GEO/AEO gap brief and prioritized content opportunities |
| **Structured Exports** | Uses your client's local file tools to save collected snapshots | Clean CSV tables or Markdown GEO/AEO reports |

## Tools Reference

This MCP server exposes **7 tools**: 4 atomic data tools (require `OPENANY_API_KEY`) and 3 free keyless utility tools. Each data call maps to one request.

### Data Tools

| Tool | Required Input | Optional Inputs | Behavior |
| --- | --- | --- | --- |
| `get_ai_overview` | `query` | `max_cost_usd` | Retrieves one live Google AI Overview response |
| `get_ai_mode` | `query` | `max_cost_usd` | Retrieves one live Google AI Mode response |
| `find_domain_mentions` | `domain` | `platform`, `language`, `location`, `limit`, `max_cost_usd` | Searches indexed answers associated with a domain |
| `find_brand_mentions` | `keyword` | `platform`, `language`, `location`, `limit`, `max_cost_usd` | Searches indexed answers matching a brand name or phrase |

For mention tools: `platform` is `google` (Google AI Overviews) or `chat_gpt`; `language` is a code such as `en`; `location` is an integer code such as `2840`; `limit` is `1–1000` (use small explicit limits). Pass `domain` without scheme, path, port, or leading `www.` (ASCII/Punycode). Answer tools expose no country, language, or device controls; mention tools expose no date range, cursor, or offset.

#### Typical Returned Fields

| Tool | Returned Data Overview | Evidence Scope |
| --- | --- | --- |
| `get_ai_overview` | `answer`, `answerMarkdown`, `prompt`, `citations` — Answer text, question context, and citation records when returned. | Observed response sample |
| `get_ai_mode` | `answer`, `answerMarkdown`, `prompt`, `citations` — Answer text and question context; citation lists can be empty. | Observed response sample |
| `find_domain_mentions` | Indexed answer/mention records matching a domain, when available; exact record keys require inspection of the returned data. | API capability description; exact keys vary |
| `find_brand_mentions` | Indexed answer/mention records matching a brand keyword, when available; coverage depends on the selected filters. | API capability description; exact keys vary |

The server forwards the selected API's business response without defining a fixed output Schema. The overview distinguishes observed samples, published examples, and documented capabilities; it is not a required-field contract. Field names, presence, completeness, and continuation metadata are **provider-dependent**. Missing fields remain unknown. Use continuation values only with inputs actually exposed by the corresponding tool.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | `tool_name` (required, one of the 4 data tool names) | Returns current input schema, usage pricing, and known limits |
| `get_workflow` | `workflow` (required: `answer_citation_audit` / `brand_mention_research` / `competitor_visibility_brief`); `language` (optional: `zh` or `en`, default `zh`) | Loads a complete bilingual GEO/AEO task guide |
| `search_openany_capabilities` | `query` (required, 1–256 chars); `limit` (optional, 1–10, default 5) | Finds related OpenAny APIs and models without executing them |

## Built-in Workflow Guides

Call `get_workflow` with `language: "en"` for English guides before running multi-step audits.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `answer_citation_audit` | Auditing a single buyer question | Rules to separate mentions, citations, and unavailable evidence |
| `brand_mention_research` | Discovering indexed brand/domain mentions | Platform/filter scoping and sourced mention-table templates |
| `competitor_visibility_brief` | Comparing brands across a question set | Structured competitor visibility matrix and content-opportunity brief |

## End-to-End Example: GEO / AEO Citation Audit & Competitor Brief

**Prompt:** *"Check Google AI Overview and AI Mode for 'best CRM for small agencies', find up to 5 indexed ChatGPT mentions of `example.com`, and draft a competitor visibility brief within my approved budget."*

**How the Agent Executes:**

1. Loads `answer_citation_audit` and `competitor_visibility_brief` via `get_workflow` (`language: "en"`), and inspects per-call rates via `get_tool_info`.
2. Calls `get_ai_overview` and `get_ai_mode` (with `max_cost_usd`) for the buyer question and records cited domains vs. mentioned brands.
3. Calls `find_domain_mentions` (`domain: "example.com"`, `platform: "chat_gpt"`, `limit: 5`) to sample indexed ChatGPT answers.
4. Compares observed citations and mentions against competitors, marking unavailable surfaces as unknown.
5. Outputs a sourced GEO/AEO brief and exports Markdown or CSV if file tools are available.

## FAQ

### How much does ai-search-visibility-mcp cost?

The open-source MCP package is free to use, with no MCP subscription fee. Its 3 utility tools are free and require no API key; its 4 data tools use the selected OpenAny API's current pricing and billing units. Inspect `get_tool_info` before data calls; charges can depend on the API and quantity. Your client's LLM usage is separate.

### Does it automatically improve AI search rankings?

No. It retrieves answer and mention evidence for your agent to analyze; it does not edit content or guarantee citations, rankings, or recommendation frequency.

### Does it work with Cursor, Claude Desktop, and Claude Code?

Yes. It uses standard local `stdio` MCP. Clients using `mcpServers` can use the configuration above; other hosts can register the same `npx` command, arguments, and `OPENANY_API_KEY` through their MCP settings or CLI.

### What AI search surfaces does it cover for GEO and AEO?

It retrieves live Google AI Overview and Google AI Mode answers by query, and searches indexed Google AI Overview (`google`) and ChatGPT (`chat_gpt`) mentions by domain or brand keyword.

### Can I control per-request spend or try it without an API key?

Yes. Omit `env` to inspect live pricing via `get_tool_info` and load bilingual GEO/AEO guides via `get_workflow`. All four data tools also accept an optional `max_cost_usd` cap per request.

### Does it measure full-web share of voice across all prompts?

No. Each call returns one answer or an indexed mention sample. Findings reflect the declared question set and collected scope rather than platform-wide share of voice.

### Can I export findings to CSV or Markdown?

Yes. If your MCP client has local file-writing tools enabled, your agent can save structured tables and briefs directly; otherwise it outputs formatted text in chat.

### How should I handle request timeouts?

Inspect the returned request ID and error status before retrying. To avoid unintended duplicate charges, the server never auto-replays paid business requests.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Invalid domain/platform, exceeded `max_cost_usd`, or missing API key before dispatch | No | Yes, after fixing inputs or budget |
| **Succeeded** | Returns business payload (AI answer or indexed mention records) | Yes | No—do not resubmit |
| **Uncertain / Timeout** | Request timed out or connection dropped before a final status returned | Unknown | Verify original request status first before retrying |

## Scope, Data & Billing Notes

- **Execution & Billing:** Data calls are billed to your OpenAny account at current per-call rates even though operations are read-only. Check `get_tool_info` beforehand and set `max_cost_usd` as needed. Analysis and drafting use your client's own LLM quota.
- **Sampling & Data Boundaries:** Each tool performs one independent request. Indexed mention coverage varies by platform, language, and location; absence in a sample does not prove zero global visibility.
- **Reporting Standards:** Separate **observed answers/citations**, **source domains/dates**, **analysis**, **content recommendations**, and **sample coverage**. Keep missing fields marked as unknown.
- **Network & Privacy:** Running locally over stdio does not mean offline execution—query inputs are sent to OpenAny to fulfill selected requests.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [competitor-seo-research-mcp](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp): Domain ranked keywords, backlink summaries, and keyword metrics.
- [website-quality-audit-mcp](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp): Discover sitemap URLs and inspect individual pages with technical and Lighthouse audit data.
- [news-source-research-mcp](https://www.npmjs.com/package/@openanysi/news-source-research-mcp): Research news search results and RSS sources for evidence-based briefs.

## Development

For local checkout setup, tests, and contributor checks, see [CONTRIBUTING.md](CONTRIBUTING.md).

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** built for AI agents, offering **AI models, data and business APIs, tools/MCP servers, and ready-to-call Runs**. With a single OpenAny API key, developers and agents can access external resources on a pay-per-call basis—no juggling vendor integrations or monthly subscriptions.

`ai-search-visibility-mcp` focuses on GEO and AEO research across Google AI answers and ChatGPT mentions. When a task calls for traditional SEO data, other models, or additional tools, your agent can discover them via `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

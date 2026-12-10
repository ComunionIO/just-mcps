# Website Audit MCP Server: Sitemap URLs, Page Inspection & Lighthouse

**Website Audit MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: list sitemap URLs, inspect pages and run Lighthouse audits. Install with `npx -y @openanysi/website-quality-audit-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/website-quality-audit-mcp.svg)](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to discover sitemap URLs and inspect individual pages with technical and Lighthouse audit data.

Designed for website owners and technical SEO teams, it supplies evidence your agent can turn into a prioritized page-fix brief with audit evidence and scope notes.

**Best For / Not For**

- **Best For:** Discover sitemap URLs to select a real HTML page before spending on an audit.
- **Best For:** Inspect one page to inspect page-specific technical evidence.
- **Best For:** Run one Lighthouse audit to compare laboratory performance within explicit device context.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why website-quality-audit-mcp?](#why-website-quality-audit-mcp)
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
npx -y @openanysi/website-quality-audit-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "website-quality-audit-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/website-quality-audit-mcp"],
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
claude mcp add --transport stdio website-quality-audit-mcp -- npx -y @openanysi/website-quality-audit-mcp
```

**Codex**

```bash
codex mcp add website-quality-audit-mcp -- npx -y @openanysi/website-quality-audit-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `list_sitemap_urls` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Discover sitemap URLs:** use `list_sitemap_urls` as an independent operation; inspect its inputs and available fields below.
- **Inspect one page:** use `inspect_page` as an independent operation; inspect its inputs and available fields below.
- **Run one Lighthouse audit:** use `run_lighthouse` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Page URL; Audit / task status; Device / run time; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Inspect selected website pages and compare technical checks with Lighthouse observations."
- "Discover links for my website, select one HTML page, and compare its technical checks with a desktop Lighthouse audit."
- "Keep laboratory Lighthouse results separate from field Core Web Vitals and whole-site coverage."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why website-quality-audit-mcp?

| Approach | Best Fit | Setup & Boundary |
| --- | --- | --- |
| This MCP | Agent-led sitemap discovery, page inspection and Lighthouse research | OpenAny key; three separately selected data tools; each task has its own inspected inputs. |
| [Lighthouse CLI / DevTools](https://developer.chrome.com/docs/lighthouse/overview/) | Running audits in your chosen local browser environment | Set up the browser/CLI and control its environment; Lighthouse also supports local authenticated-page workflows. |
| [Custom browser workflow](https://playwright.dev/docs/locators) | Inspecting application states or custom page interactions | Implement interactions and assertions explicitly; this MCP does not run an arbitrary browser script. |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Discover sitemap URLs | Choose `list_sitemap_urls` with the identifiers and inputs required by its current contract. | Sourced evidence to help select a real HTML page before spending on an audit. |
| Inspect one page | Choose `inspect_page` with the identifiers and inputs required by its current contract. | Sourced evidence to help inspect page-specific technical evidence. |
| Website Quality Audit brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `list_sitemap_urls` | `url` (string, required); `type` (string, optional; sitemap, all) | Discover sitemap URLs | `links`; provider-dependent; optional fields may be absent. |
| `inspect_page` | `tasks` (array, required) | Inspect one page | `url`, `status_code`, `onpage_score`, `checks`, `meta`, `page_timing`; provider-dependent; optional fields may be absent. |
| `run_lighthouse` | `tasks` (array, required) | Run one Lighthouse audit | `requestedUrl`, `finalUrl`, `categories`, `audits`, `fetchTime`; provider-dependent; optional fields may be absent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Discover URLs, then audit selected pages individually. Each tasks array contains exactly one page. Check task-level success and retain run/device context. Lighthouse is a laboratory measurement, not field Core Web Vitals or an automatic whole-site audit.

Each audit `tasks` array must contain exactly one item with a non-empty `url`.

`list_sitemap_urls` accepts required `url` and optional `type` (`sitemap` or `all`). Inspect returned links, keep the intended host, and select an HTML page rather than passing a sitemap file into an audit. Audit `tasks` must contain exactly one object with required `url`. `inspect_page` also accepts `enable_javascript`, `browser_preset` and `accept_language` inside that object; `run_lighthouse` accepts `for_mobile`, `categories`, `audits` and `language_code`.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**`inspect_page`** — `tasks` array item count: 1–1

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `tasks[].accept_language` | Optional | string / null |
| `tasks[].browser_preset` | Optional | string / null |
| `tasks[].enable_javascript` | Optional | boolean / null |
| `tasks[].url` | Required within parent | string (length 1–…) |

**`run_lighthouse`** — `tasks` array item count: 1–1

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `tasks[].audits` | Optional | array / null |
| `tasks[].categories` | Optional | array / null |
| `tasks[].for_mobile` | Optional | boolean / null |
| `tasks[].language_code` | Optional | string / null |
| `tasks[].url` | Required within parent | string (length 1–…) |

### Observed Output Example

Selected business fields from a recorded `run_lighthouse` result captured on **2026-12-04**. Identity/text/URL fields and wrappers are omitted; this excerpt is not a fixed output schema.

```json
{
  "lighthouseVersion": "13.4.0",
  "categories": {
    "performance": {
      "score": 1
    },
    "seo": {
      "score": 0.8
    }
  }
}
```

**Observed boundary:** These are scores on a 0–1 scale from one captured lab report. They are not field Core Web Vitals, site-wide coverage or a Google ranking/indexing guarantee; recheck environment and page state before comparing audits.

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
| `research` | Planning website quality audit | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected website quality audit records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/website-quality-audit/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Discover links for my website, select one HTML page, and compare its technical checks with a desktop Lighthouse audit."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `list_sitemap_urls`, `inspect_page`, `run_lighthouse`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Discover URLs, select a same-host HTML page, then submit exactly one page in each audit tasks array. Preserve device/run context and inspect task-level success before interpreting findings.
4. Retain evidence using these columns: Page URL | Audit / task status | Device / run time | Observed issue | Evidence | Priority hypothesis. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Should I run all three tools for every page?

No. Use `list_sitemap_urls` for URL discovery, `inspect_page` for one-page technical checks, or `run_lighthouse` for a chosen lab audit. Inspect the selected tool and collect only what the question needs.

### Can a Lighthouse score confirm indexing or field performance?

No. It describes a captured lab run. Check the environment and page state for comparisons; search indexing and real-user performance require their own evidence.

### Do I need platform login or cookies?

Data requests use `OPENANY_API_KEY`; the MCP does not take personal platform login or browser cookies. Access remains limited to the exposed read-only operations.

### What costs apply, and which tools are keyless?

The Apache-2.0 package has no MCP subscription fee. The 3 utilities are free and keyless; the 3 data tools follow current OpenAny pricing via `get_tool_info`. Your client model is billed separately.

### How do I connect a client and export a brief?

Use local `stdio`; the JSON example is for hosts using `mcpServers`. `get_workflow` supports `language: "en"`. Analysis and available Markdown/CSV export use your client; missing facts remain unknown.

### What if a call times out?

Preserve the original request ID, inspect execution and charges, and decide the next step from that evidence. An uncertain request is not automatically replayed.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Input or credential rejection before dispatch | No | After correcting the input |
| **Succeeded** | Returned business data | According to the selected API's billing rule | Do not resubmit the same request |
| **Uncertain / Timeout** | Final result was not received | Unknown | Check the original request first |

## Scope, Data & Billing Notes

- **Execution & Billing:** Each call is inspected and executed separately. Empty results may incur a charge when the selected rule applies.
- **Sampling & Data Boundaries:** Discover URLs, then audit selected pages individually. Each tasks array contains exactly one page. Check task-level success and retain run/device context. Lighthouse is a laboratory measurement, not field Core Web Vitals or an automatic whole-site audit.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [competitor-seo-research-mcp](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp): Domain ranked keywords, backlink summaries, and keyword metrics.
- [ai-search-visibility-mcp](https://www.npmjs.com/package/@openanysi/ai-search-visibility-mcp): Google AI Overview, Google AI Mode, and indexed Google/ChatGPT brand & domain mentions.
- [ip-network-intelligence-mcp](https://www.npmjs.com/package/@openanysi/ip-network-intelligence-mcp): Look up supplied public IP and ASN records and parse User-Agent strings.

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

# App Store Reviews MCP Server: App Store & Google Play Review Research

**App Store Reviews MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: discover Apple App Store apps and read App Store and Google Play review samples. Install with `npx -y @openanysi/app-review-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/app-review-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/app-review-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)
[![AllMCPs Verified](https://allmcps.com/api/badge/app-store-google-play-review-research-mcp?theme=light)](https://allmcps.com/mcp/app-store-google-play-review-research-mcp?verify=b12b100f-382f-428c-a8f6-fa510291f0c3)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to discover Apple App Store apps and inspect separate App Store and Google Play review samples.

Designed for product managers and independent app teams, it supplies evidence your agent can turn into a store-separated feedback brief linking reported issues to available reviews, missing context and product hypotheses.

**Best For / Not For**

- **Best For:** Discovering Apple App Store candidates by topic or developer before confirming numeric app IDs.
- **Best For:** Investigating complaints or feature requests in separate App Store and Google Play samples.
- **Best For:** Comparing user-supplied apps while retaining storefront, filters and sample sizes.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why app-review-research-mcp?](#why-app-review-research-mcp)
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
npx -y @openanysi/app-review-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "app-review-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/app-review-research-mcp"],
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
claude mcp add --transport stdio app-review-research-mcp -- npx -y @openanysi/app-review-research-mcp
```

**Codex**

```bash
codex mcp add app-review-research-mcp -- npx -y @openanysi/app-review-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_apps` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search Apple App Store apps:** use `search_apps` as an independent operation; inspect its inputs and available fields below.
- **Read Apple App Store review samples:** use `get_app_store_reviews` as an independent operation; inspect its inputs and available fields below.
- **Read Google Play review samples:** use `get_google_play_reviews` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Store / app identifier; Storefront / filters; Review evidence; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Investigate onboarding complaints and feature requests for the iOS and Android apps I identify."
- "Find up to three US iPhone habit-tracker apps. Show their returned IDs and store links before I choose one for a sample of up to 20 reviews."
- "For my Android package name, request a small sample of one-star English reviews mentioning sync or login. Explain the filters and sample limits before grouping complaints."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why app-review-research-mcp?

| Approach | Best Fit | Setup & Boundary |
| --- | --- | --- |
| This MCP | App discovery and store-separated review research | OpenAny key; Apple app search plus separate App Store and Google Play review tools; no reply/publish operation. |
| [Apple App Store Connect](https://developer.apple.com/documentation/appstoreconnectapi/customer-reviews) | Reading reviews for your own app | Authorized App Store Connect access; developer review-management scope. |
| [Google Play Developer API](https://developers.google.com/android-publisher/reply-to-reviews) | Managing feedback for your app | Developer authorization for your app; separate from public competitor-review research. |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Apple competitor shortlist | Search a topic or developer in a chosen storefront; confirm app IDs | Candidate table with available metadata and store links |
| Complaint investigation | Read a chosen app sample with supported Google Play filters where relevant | Issue clusters linked to reviews and missing context |
| Feature opportunity brief | Compare supplied apps with store-separated evidence | Product hypotheses, counterexamples and validation questions |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_apps` | `request` (object, required) | Search Apple App Store apps | `description`, `id`, `link`, `price`, `rating`, `title`, `version`; provider-dependent. |
| `get_app_store_reviews` | `app_id` (string, required); `country` (string, optional); `cursor` (string, optional); `limit` (integer, optional, 1–100); `max_cost_usd` (string, optional) | Read Apple App Store review samples | Original API response; business fields and completeness are provider-dependent. |
| `get_google_play_reviews` | `app_id` (string, required); `limit` (integer, optional, 1–100); `rating` (integer, optional); `sort_by` (string, optional); `languages` (array, optional); `keywords` (array, optional); `max_cost_usd` (string, optional) | Read Google Play review samples | `author`, `createdUtc`, `id`, `rating`, `text`, `version`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Apple app search takes a request object. Google Play review reads require a supplied Android package ID or supported store URL; this package has no Google Play discovery tool. Do not combine store ratings.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**`search_apps`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.category_id` | Optional | integer (1–2147483647) or null |
| `request.country` | Optional | string; ^[a-zA-Z]{2}$ |
| `request.device` | Optional | "mobile", "tablet", "desktop" |
| `request.disallow_explicit` | Optional | boolean |
| `request.lang` | Optional | string; ^[a-zA-Z]{2,3}-[a-zA-Z]{2}$ |
| `request.num` | Optional | integer (1–200) |
| `request.property` | Optional | "developer" or null |
| `request.term` | Required within parent | string (length 1–2048) |

#### Minimal Tool Arguments

These are example arguments for `search_apps`; they were not sent as business requests.

```json
{
  "request": {
    "term": "habit tracker",
    "country": "us",
    "device": "mobile",
    "num": 3
  }
}
```

All Apple search fields belong inside `request`. Set `property: "developer"` for developer-name matching. Use numeric Apple app IDs without the URL's `id` prefix, and Android package names or supported Google Play URLs for the other review tool. Both review `limit` values are 1–100; neither exposes review-date filters. Google Play's documented rating range is 1–5 and sorting values are `mostRelevant`, `newest` or `rating`; inspect `get_tool_info` for current constraints. `max_cost_usd` is available on the review tools, not Apple search.

### Observed Output Example

Selected business fields from a recorded `get_google_play_reviews` result captured on **2026-12-03**. Identity/text/URL fields and wrappers are omitted; this excerpt is not a fixed output schema.

```json
{
  "rating": 2,
  "version": "9.0.10.415",
  "helpfulVotes": 737
}
```

**Observed boundary:** The projection is from a Google Play review object; `version` belongs to the reviewed app, not this MCP. A separate archived App Store request returned no records. Keep stores and request filters separate and do not infer that an empty sample means the app has no reviews.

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
| `research` | Planning app store & google play review research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected app store & google play review research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/app-review-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find up to three US iPhone habit-tracker apps. Show their returned IDs and store links before I choose one for a sample of up to 20 reviews."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_apps`, `get_app_store_reviews`, `get_google_play_reviews`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search Apple apps by keyword or developer, confirm the numeric app ID, and request one review sample for the chosen storefront. For Google Play, start from a supplied Android package name or supported store URL. Compare themes with separate store identities and sample counts.
4. Retain evidence using these columns: Store / app identifier | Storefront / filters | Review evidence | Available date / version | Issue or request | Missing context. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Can one app_id identify both stores?

No. Confirm the Apple numeric app ID separately from the Google Play package name. `search_apps` discovers Apple App Store candidates; it does not provide Google Play app details.

### What does an empty App Store sample mean?

It means that request returned no review records. Retain the app, storefront and input conditions; it cannot establish that the app has no reviews in any market.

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
- **Sampling & Data Boundaries:** Apple app search takes a request object. Google Play review reads require a supplied Android package ID or supported store URL; this package has no Google Play discovery tool. Do not combine store ratings.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [reddit-hn-painpoint-mcp](https://www.npmjs.com/package/@openanysi/reddit-hn-painpoint-mcp): Reddit and Hacker News discussion search and comment retrieval for pain-point discovery.
- [stackoverflow-question-research-mcp](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp): Search Stack Overflow questions by tag for sourced technical problem research.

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

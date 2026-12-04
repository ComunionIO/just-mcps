# tiktok-shop-research-mcp: TikTok Shop Product, Review & Creator Showcase Research MCP

MCP server for TikTok Shop product search, details, buyer reviews, public creator showcases, and bilingual research & video script guides. Built for Claude, Cursor, and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/tiktok-shop-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/tiktok-shop-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

`@openanysi/tiktok-shop-research-mcp` is a lightweight TikTok Shop research MCP (Model Context Protocol) server powered by [OpenAny](https://openany.si/). It works out of the box with **Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, and any standard local `stdio` MCP client.

With a single OpenAny API key—and no TikTok login or browser cookies—your agent can search TikTok Shop products across supported markets, inspect individual product details and buyer reviews, review public profiles and Shop showcases for known handles, and follow built-in bilingual playbooks to produce sourced product comparisons, objection analyses, creator briefs, and original promotional video scripts.

**Best For / Not For**

- **Best For:** TikTok Shop product comparisons and buyer-objection research in supported markets.
- **Best For:** Known-handle public profile and Shop-showcase snapshots.
- **Best For:** Original promotional script drafts in Claude or Cursor grounded in supplied product facts.
- **Not For:** 7/30-day sales or creator-attributed GMV and commission analytics.
- **Not For:** Category-based creator discovery, private contact databases, or seller-account operations.
- **Not For:** Publishing videos, extracting video transcripts, or generating video files.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why tiktok-shop-research-mcp?](#why-tiktok-shop-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example: From Product Search to Video Script](#end-to-end-example-from-product-search-to-video-script)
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
npx -y @openanysi/tiktok-shop-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "tiktok-shop-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/tiktok-shop-research-mcp"],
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
claude mcp add --transport stdio tiktok-shop-research-mcp -- npx -y @openanysi/tiktok-shop-research-mcp
```

**Codex**

```bash
codex mcp add tiktok-shop-research-mcp -- npx -y @openanysi/tiktok-shop-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

Restart or refresh your client, then try:

- **Without an API key:** *"Inspect `search_shop_products` with `get_tool_info`, then load `product_research` using `get_workflow` with `language: "en"`. Explain the parameters and current pricing without fetching products."*
- **With an API key:** *"Search US TikTok Shop for MagSafe phone cases, inspect the top 3 candidates, summarize buyer objections from page 1 of reviews, and suggest an original video angle for my product brief."*

## Key Features

- **No TikTok Cookies Required:** Authenticates via `OPENANY_API_KEY` only—no TikTok browser login or session cookie maintenance.
- **Multi-Market Product Search & Details:** Search TikTok Shop products by keyword across 15 supported market codes and inspect individual product pages.
- **Buyer Review & Objection Mining:** Read product review pages on demand to surface customer questions, complaints, and recurring purchase objections.
- **Known-Account & Public Showcase Inspection:** Check public TikTok profiles and public Shop showcases for known creator handles (use US as the baseline; regional coverage varies).
- **Built-in Playbooks & Optional Skill:** Load bilingual (`zh` / `en`) guides for product research, review insights, creator briefs, and original video scripts.
- **Pre-Call Pricing & Schema Checks:** Inspect live schemas, usage pricing, billing units, and market notes via `get_tool_info` before running paid calls.
- **Native Model Analysis & OpenAny Discovery:** Uses your client's own LLM for analysis, drafting, and CSV/Markdown exports, with built-in OpenAny catalog search for additional capabilities.

## Example Prompts

- *"Search US TikTok Shop for MagSafe phone cases and compare 3–5 relevant products in a sourced table."*
- *"Read these product URLs and summarize the differences in price, ratings, and seller details."*
- *"Read page 1 of reviews for this US product URL and group the main buyer objections with representative quotes."*
- *"Inspect these known TikTok handles and list the products currently displayed in their public US Shop showcases."*
- *"Using my product brief and the collected review themes, write three original video hooks and a 30-second script."*
- *"Use only the product brief I provided to draft a video outline, without fetching any new data."*

## Why tiktok-shop-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| **Avoiding TikTok cookie or login setup** | Authenticates with `OPENANY_API_KEY` only | Works immediately without maintaining TikTok browser sessions |
| **Actionable e-commerce research workflows** | Ships with 4 bilingual playbooks: product, review, creator, and video script | Turns raw Shop listings and reviews into structured briefs and scripts |
| **Predictable, pay-per-call pricing** | `get_tool_info` returns live parameters and current rates before execution | Review costs upfront with no monthly SaaS subscription |
| **Keeping your own agent and LLM** | Your client controls sampling, pagination, analysis, and script writing | Fits into your existing MCP workflow with full model and export control |
| **Honest, verifiable attribution** | Guides preserve source URLs and separate observed counters from estimates | Avoids fabricated 7-day/30-day GMV claims or unverified creator metrics |
| **Expanding beyond TikTok Shop** | Built-in `search_openany_capabilities` catalog discovery | Reuse the same OpenAny key for Amazon, ad libraries, SEO, and AI models |

### Shop Research vs. Seller / Creator Operations

| Dimension | This MCP | What Needs Separate Tools |
| --- | --- | --- |
| Access | OpenAny API key; no TikTok login or browser cookies supplied to this server | Account operations require a separately configured workflow |
| Coverage | Product/review samples and public showcases for known handles | Historical GMV, commissions, or category-based creator discovery |
| Deliverables | Source-backed comparisons, objection briefs, and original script text | Publishing, contact outreach, video transcription, or video generation |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| **Product Discovery & Comparison** | Searches Shop keywords and reads selected product pages | Sourced product comparison table (price, rating, seller, gaps) |
| **Buyer Review & Objection Analysis** | Reads paginated reviews and clusters recurring themes | Objection matrix, customer FAQ, and verbatim evidence quotes |
| **Creator & Showcase Auditing** | Inspects known handles' public profiles and Shop showcases | Account snapshot and currently displayed showcase product list |
| **Original Video Script Planning** | Combines review insights with your product brief using `video_script` | Video hooks, angle options, and 30–60s original promotional scripts |
| **Structured Exports** | Uses your client's local file tools to save collected findings | Clean CSV tables or Markdown research briefs |

## Tools Reference

This MCP server registers **8 tools**: 5 atomic data tools (require `OPENANY_API_KEY`) and 3 free keyless utility tools. A successful primary call uses one request; compatible fallback may add one backup request; your agent decides what to fetch next.

### Data Tools

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `search_shop_products` | `query` (required); `country` (optional market code); `limit` (optional, `1–30`) | Searches TikTok Shop products by keyword (`limit` is honored on US searches) |
| `get_shop_product` | `url` (required product URL); `region` (optional two-letter code) | Reads available details for a single product URL |
| `get_shop_product_reviews` | `url` (required product URL); `page` (optional integer `>= 1`); `region` (optional two-letter code) | Reads one 1-based page of product reviews |
| `get_creator_profile` | `handle` (required, without `@`, spaces, or URL) | Reads public profile info and available counters for a known TikTok handle |
| `get_creator_showcase` | `handle` (required); `region` (optional two-letter code); `cursor` (optional returned token) | Reads one page of a known account's public Shop showcase |

Supported `country` codes for `search_shop_products`: `US`, `VN`, `TH`, `PH`, `MY`, `ID`, `GB`, `SG`, `ES`, `MX`, `DE`, `IT`, `FR`, `BR`, `JP`. `US` is the recommended baseline for the full combined workflow.

#### Typical Returned Fields

| Tool | Returned Data Overview | Evidence Scope |
| --- | --- | --- |
| `search_shop_products` | `productId`, `title`, `price`, `image`, `shopName`, `sellerId`, `soldCount`, `url` — Product-search records. | Observed response sample |
| `get_shop_product` | `productId`, `title`, `price`, `currency`, `rating`, `reviewCount`, `images`, `sellerName`, `soldCount`, `url` — Available product and seller details. | Observed response sample |
| `get_shop_product_reviews` | `id`, `text`, `rating`, `reviewerName`, `createdUtc`, `verifiedPurchase`, `images`, `hasMore`, `totalReviews` — Review records and available page metadata. | Observed response sample |
| `get_creator_profile` | `user`, `uniqueId`, `nickname`, `signature`, `stats`, `followerCount`, `videoCount` — Public user profile and available account counters. | Observed response sample |
| `get_creator_showcase` | `product_id`, `title`, `image`, `product_price_info`, `rate_info`, `seller_info`, `sold_info`, `cursor` — Displayed product records and available continuation token. | Observed response sample |

The server forwards the selected API's business response without defining a fixed output Schema. The overview distinguishes observed samples, published examples, and documented capabilities; it is not a required-field contract. Field names, presence, completeness, and continuation metadata are **provider-dependent**. Missing fields remain unknown. Use continuation values only with inputs actually exposed by the corresponding tool.

### Automatic Fallback

Compatible fallback is **enabled by default** for `search_shop_products`, `get_shop_product`, `get_shop_product_reviews`, `get_creator_profile`, `get_creator_showcase`. Before execution, `get_tool_info` inspects both routes and discloses their prices, ceilings and supported scope. One tool call makes at most two OpenAny business requests, with a backup only after a confirmed safe, uncharged failure. Successful empty or partial results, unknown outcomes, timeouts, charged failures, authentication/balance/input errors, changed contracts and cancellation do not trigger a switch.

- Set `allow_fallback: false` to use only the primary route.
- `max_total_cost_usd` optionally sets a positive decimal USD ceiling (up to six decimal places). If omitted, the largest inspected route ceiling is used; any existing `max_cost_usd` also limits the backup. This is a per-call ceiling, not a research-session budget. No finite inspected ceiling means no automatic backup.
- Each route has its own input and sample scope. Unsupported filters or source-specific cursors stop switching; the MCP never drops those conditions to force a match. Inspect current scope rather than assuming identical coverage.

| Tool | Backup scope |
| --- | --- |
| `search_shop_products` | Same keyword and requested market; US limit is applied locally to the returned sample without changing the API fee. |
| `get_shop_product` | Same product URL in the US market only. |
| `get_shop_product_reviews` | Same product URL, page number and US market; pages from this sample must not be combined as a complete review census. |
| `get_creator_profile` | Same known public TikTok handle; backup fields and statistics may differ. |
| `get_creator_showcase` | First US showcase page only, with no cursor. Backup pagination tokens cannot continue through the primary route. |

`fallback.used` and `fallback.attempts` identify available request IDs, statuses, timing and reported costs. `source_payload` retains the original backup response; available fields and payload layouts can differ. Keep unreported costs and missing fields unknown. Do not continue a backup cursor through the primary route. Both contracts must be inspected first; failed primary inspection fails closed. Analysis and writing remain with your client Agent.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | `tool_name` (required, one of the 5 data tool names) | Returns live input schema, current usage pricing, and known limits |
| `get_workflow` | `workflow` (required: `product_research` / `review_insights` / `creator_research` / `video_script`); `language` (optional: `zh` or `en`, default `zh`) | Returns offline research playbooks, evidence rules, and deliverable templates |
| `search_openany_capabilities` | `query` (required, 1–256 chars); `limit` (optional, 1–10, default 5) | Searches the OpenAny catalog for related capabilities without executing them |

## Built-in Workflow Guides

Call `get_workflow` with `language: "en"` for English guides before multi-step research or scripting tasks.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `product_research` | Keyword discovery and product comparisons | Market scoping, candidate selection, and sourced comparison table templates |
| `review_insights` | Mining buyer objections and product feedback | Review sampling, theme clustering, and quote-backed objection templates |
| `creator_research` | Auditing known TikTok handles and showcases | Public profile and showcase snapshot rules without fabricated attribution |
| `video_script` | Turning research + product facts into scripts | Hook angles, benefit proof points, and original promotional video script structure |

### Companion Skill (Optional)

Hosts supporting native Skills can also copy [tiktok-shop-research Skill](skills/tiktok-shop-research/SKILL.md) into their Skills directory. `get_workflow` provides the same playbooks directly in any MCP client without installing a Skill.

## End-to-End Example: From Product Search to Video Script

**Prompt:** *"Search US TikTok Shop for portable blenders, compare 3 top listings, summarize buyer complaints from sample reviews, check showcase products for `@known_handle`, and draft an original 30-second video script using my product brief."*

**How the Agent Executes:**

1. Loads `product_research` and `review_insights` via `get_workflow` (`language: "en"`), and checks current pricing with `get_tool_info`.
2. Calls `search_shop_products` (`country: "US"`) and selects 3 relevant candidate URLs.
3. Calls `get_shop_product` on each selected URL to compare price, ratings, and seller details.
4. Calls `get_shop_product_reviews` (`page: 1`) on key candidates to cluster buyer complaints with quotes.
5. Calls `get_creator_profile` and `get_creator_showcase` for the supplied handle to inspect public displayed products.
6. Loads `video_script`, combines the evidence with your real product brief, and drafts an original script (exporting Markdown/CSV if file tools are available).

## FAQ

### How much does tiktok-shop-research-mcp cost?

The open-source MCP package is free to use, with no MCP subscription fee. Its 3 utility tools are free and require no API key; its 5 data tools use the selected OpenAny API's current pricing and billing units. Inspect `get_tool_info` before data calls; charges can depend on the API and quantity. Your client's LLM usage is separate.

### How is this different from seller-account or video-automation tools?

It reads public Shop and known-handle data through OpenAny APIs. Your client LLM drafts original script text; this MCP does not manage seller accounts, publish videos, extract transcripts or generate video files.

### Which clients work, and can I export Markdown or CSV?

Use a standard local `stdio` MCP client. `mcpServers` hosts use the JSON above; other hosts register the same command, arguments and `OPENANY_API_KEY`. Your client can export Markdown/CSV with its file tools and permissions, or return formatted text in chat.

### Does it estimate 7-day or 30-day sales or GMV?

No. There is no historical sales-window estimator. Returned sales counters are preserved with their original definitions rather than treated as recent sales, revenue, or creator-attributed GMV.

### Can I search creators by category or get creator contact info?

No. `get_creator_profile` and `get_creator_showcase` require known TikTok handles and return public profile and showcase data only.

### Do I need TikTok cookies or a seller account?

No. All data calls authenticate with `OPENANY_API_KEY` only—no TikTok login, seller center credentials, or browser cookies are required.

### Why didn't a timed-out call retry automatically?

To avoid unintended duplicate charges, the server never auto-replays paid business requests on timeout or uncertain outcomes. Inspect the request ID and status before deciding whether to retry.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Invalid handle/URL, missing parameters, or missing API key before dispatch | No | Yes, after fixing inputs or credentials |
| **Succeeded** | Returns business payload (products, reviews, profiles, or showcase items) | Yes | No—do not resubmit |
| **Uncertain / Timeout** | Request timed out or connection dropped before a final status returned | Unknown | Verify original request status first before retrying |

## Scope, Data & Billing Notes

- **Execution & Billing:** Business data tools incur per-call OpenAny API charges even though operations are read-only (including empty matches). Inspect current rates with `get_tool_info` before execution. Analysis and script drafting use your client's own model.
- **Sampling & Data Boundaries:** Each data tool returns one page/snapshot. The server does not auto-paginate, crawl full catalogs, estimate 7/30-day GMV, or establish paid partnerships from showcase listings.
- **Reporting Standards:** Separate **observed data**, **source URLs/handles**, **analysis**, **drafted scripts**, and **sample coverage**. Keep missing fields marked as unknown.
- **Network & Privacy:** The MCP server runs locally over stdio, while catalog queries and business tool inputs are sent to OpenAny APIs.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [tiktok-content-research-mcp](https://www.npmjs.com/package/@openanysi/tiktok-content-research-mcp): Search international TikTok videos and read available video-comment samples for content research.
- [amazon-review-research-mcp](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp): Amazon product details, filtered ordinary reviews, and top reviews by URL/ASIN.
- [ad-creative-research-mcp](https://www.npmjs.com/package/@openanysi/ad-creative-research-mcp): Meta Ad Library search, creative details, video speech transcripts, and Google Ads Transparency lists.

## Development

```sh
npm ci --ignore-scripts
npm test
npm run check
```

To run locally from source in a stdio MCP client, point `command` to `node` and `args` to `["/absolute/path/to/tiktok-shop-research-mcp/bin/server.js"]`.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** built for AI agents, offering **AI models, data and business APIs, tools/MCP servers, and ready-to-call Runs**. With a single OpenAny API key, developers and agents can access external resources on a pay-per-call basis—no juggling vendor integrations or monthly subscriptions.

`tiktok-shop-research-mcp` focuses on TikTok Shop product, review, and public showcase research, letting your agent orchestrate data-backed workflows on demand. When a task calls for cross-platform data, other models, or additional tools, your agent can discover them via `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

# amazon-review-research-mcp: Amazon ASIN Product & Customer Review Research MCP

MCP server for Amazon ASIN product details, customer review analysis, and Voice of Customer (VoC) insights for competitor research & bilingual guides. Built for Claude, Cursor, and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/amazon-review-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

`@openanysi/amazon-review-research-mcp` is a lightweight Amazon product and Voice of Customer (VoC) research MCP (Model Context Protocol) server powered by [OpenAny](https://openany.si/). It works out of the box with **Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, and any standard local `stdio` MCP client.

With a single OpenAny API key—and no Amazon cookies or scraping proxies—your agent can inspect Amazon product details from HTTPS product URLs, sample filtered ordinary reviews (`get_reviews`) or platform-selected top reviews (`get_top_reviews`) by ASIN, compare competing products under consistent sampling rules, and draft evidence-backed product-improvement briefs.

**Best For / Not For**

- **Best For:** ASIN product research and filtered Voice of Customer review samples.
- **Best For:** Competitor comparisons under consistent storefront and sampling rules.
- **Best For:** Source-backed improvement hypotheses and CSV/Markdown briefs in Claude or Cursor.
- **Not For:** Exhaustive collection of every review or a representative defect-rate estimate.
- **Not For:** Posting reviews, changing listings, or operating seller accounts.
- **Not For:** Assuming the top-review sample supports the ordinary-review filters or pagination.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why amazon-review-research-mcp?](#why-amazon-review-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example: Competitor ASIN VoC & Improvement Brief](#end-to-end-example-competitor-asin-voc--improvement-brief)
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
npx -y @openanysi/amazon-review-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "amazon-review-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/amazon-review-research-mcp"],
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
claude mcp add --transport stdio amazon-review-research-mcp -- npx -y @openanysi/amazon-review-research-mcp
```

**Codex**

```bash
codex mcp add amazon-review-research-mcp -- npx -y @openanysi/amazon-review-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

Restart or refresh your client, then try:

- **Without an API key:** *"Inspect `get_reviews` parameters and pricing with `get_tool_info`, then load `review_research` using `get_workflow` with `language: "en"`. Explain the filters and current rates without fetching reviews."*
- **With an API key:** *"For the Amazon product URL I provide, inspect the relevant tools and prices first, agree on a small US review sample within my budget, then organize customer complaints with supporting evidence."*

## Key Features

- **No Amazon Cookies or Proxies:** Authenticates via `OPENANY_API_KEY` only—no browser sessions or rotating scrapers.
- **Product Details by URL:** Extract available Amazon product details and variant context from supported HTTPS product URLs (`get_product`).
- **Filtered Customer Review Sampling:** Pull up to 50 ordinary reviews (`get_reviews`) filtered by `sort`, `ratings` (`"1"`–`"5"`), `keyword`, `start_date`, `end_date`, and `verified_only`.
- **Top Reviews by ASIN & Country:** Quickly fetch platform-selected top reviews (`get_top_reviews`) using a 10-character uppercase ASIN and country code (`US`, `GB`, `JP`, etc.).
- **Per-Request Spend Caps:** `get_product` and `get_reviews` support an optional `max_cost_usd` cap alongside live pricing inspection via `get_tool_info`.
- **Built-in Bilingual VoC Playbooks:** Load `review_research`, `competitor_review_comparison`, and `product_improvement_brief` guides on demand.
- **Native Model Analysis & Export:** Uses your client's own LLM to cluster feedback and export CSV or Markdown reports when local file tools are available.

## Example Prompts

- *"Use the ASIN and `amazon.com` storefront I supply to sample 1–3 star verified reviews and separate observed complaints from interpretation."*
- *"Compare reviews of these two competing ASINs using the same storefront and filters. Show actual sample counts and missing information."*
- *"Pull top reviews for ASIN `<ASIN>` in `US` and summarize the top praise points and recurring defects."*
- *"Draft product-improvement hypotheses and listing-copy angles backed by the collected review quotes, then export to CSV."*
- *"Using only the review excerpts I supplied, write a product-improvement brief without making any new data requests."*

## Why amazon-review-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| **Mining Amazon VoC without scrapers** | Authenticates via `OPENANY_API_KEY`—no cookies, CAPTCHAs, or proxies | Review sampling directly inside your AI agent |
| **Targeted defect & objection filtering** | `get_reviews` supports rating, date, keyword, sort, and `verified_only` filters | Focus directly on 1–3 star verified complaints or specific feature mentions |
| **Fair competitor comparisons** | Guides enforce identical storefront and sampling rules across ASINs | Prevents skewed comparisons and documents exact sample counts |
| **Predictable, pay-per-call pricing** | `get_tool_info` shows live rates upfront, with `max_cost_usd` caps on supported tools | Avoids monthly Amazon analytics suite subscriptions |
| **Keeping your own agent and LLM** | Your client controls sampling, clustering, brief writing, and CSV/Markdown exports | Fits into product management, e-commerce, and copywriting workflows |
| **Cross-platform e-commerce research** | Built-in `search_openany_capabilities` catalog discovery | Reuse the same OpenAny key for TikTok Shop, ad libraries, or SEO |

### How It Fits Review Research

| Dimension | This MCP | Full-Corpus / Seller Operations |
| --- | --- | --- |
| Access | OpenAny API key; no Amazon cookie supplied to this server | Existing review exports can be analyzed without new data calls |
| Coverage | One bounded ordinary-review or platform-selected top-review sample per call | Complete review history is outside the exposed tools |
| Operations | Read-only product and review research | Review posting and listing changes need a separate workflow |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| **Voice of Customer (VoC) Analysis** | Reads product details and filtered review samples for an ASIN | Categorized praise, defect themes, and verbatim buyer quotes |
| **Competitor Review Comparisons** | Applies identical filters across competing ASINs | Side-by-side strength/weakness matrix with sample counts |
| **Product Improvement Briefs** | Combines defect evidence with `product_improvement_brief` | Prioritized improvement hypotheses, uncertainties, and validation questions |
| **Structured Research Exports** | Uses your client's file tools to save collected review themes | Clean CSV spreadsheets or Markdown VoC reports |

## Tools Reference

This MCP server exposes **6 tools**: 3 atomic data tools (require `OPENANY_API_KEY`) and 3 free keyless utility tools. A successful primary call uses one request; compatible fallback may add one backup request.

### Data Tools

| Tool | Required Inputs | Optional Inputs | Behavior |
| --- | --- | --- | --- |
| `get_product` | `url` | `max_cost_usd` | Reads available product details from a supported HTTPS Amazon product URL |
| `get_reviews` | `product`, `region` | `sort`, `ratings`, `limit`, `keyword`, `start_date`, `end_date`, `verified_only`, `max_cost_usd` | Reads one ordinary review sample using supported filters |
| `get_top_reviews` | `asin`, `country` | None | Reads a platform-selected top-review sample |

Use uppercase 10-character ASINs. Supported HTTPS product URLs contain the ASIN after `/dp/`, `/gp/product/`, or `/product-reviews/` (search pages and short links are not accepted). For `get_reviews`, `region` is a storefront hostname such as `amazon.com` or `amazon.co.uk`; `sort` is `helpful` or `recent`; `ratings` is an array of `"1"`–`"5"`; `limit` is `1–50`; dates use inclusive `YYYY-MM-DD`. For `get_top_reviews`, `country` is a code such as `US`, `GB`, or `JP`. Neither review tool exposes pagination.

#### Typical Returned Fields

| Tool | Returned Data Overview | Evidence Scope |
| --- | --- | --- |
| `get_product` | `asin`, `title`, `brand`, `price`, `currency`, `rating`, `reviewsCount`, `image`, `images`, `variantAsins` — Product records in the available sample. | Published response example |
| `get_reviews` | `title`, `text`, `rating`, `reviewer`, `createdUtc`, `helpfulVotes`, `verifiedPurchase`, `url` — Ordinary-review records in the available sample. | Published response example |
| `get_top_reviews` | Platform-selected top-review records; individual review keys are not fixed by this MCP. | API capability description; exact keys vary |

The server forwards the selected API's business response without defining a fixed output Schema. The overview distinguishes observed samples, published examples, and documented capabilities; it is not a required-field contract. Field names, presence, completeness, and continuation metadata are **provider-dependent**. Missing fields remain unknown. Use continuation values only with inputs actually exposed by the corresponding tool.

### Automatic Fallback

Compatible fallback is **enabled by default** for `get_product`. Before execution, `get_tool_info` inspects both routes and discloses their prices, ceilings and supported scope. One tool call makes at most two OpenAny business requests, with a backup only after a confirmed safe, uncharged failure. Successful empty or partial results, unknown outcomes, timeouts, charged failures, authentication/balance/input errors, changed contracts and cancellation do not trigger a switch.

- Set `allow_fallback: false` to use only the primary route.
- `max_total_cost_usd` optionally sets a positive decimal USD ceiling (up to six decimal places). If omitted, the largest inspected route ceiling is used; any existing `max_cost_usd` also limits the backup. This is a per-call ceiling, not a research-session budget. No finite inspected ceiling means no automatic backup.
- Each route has its own input and sample scope. Unsupported filters or source-specific cursors stop switching; the MCP never drops those conditions to force a match. Inspect current scope rather than assuming identical coverage.

| Tool | Backup scope |
| --- | --- |
| `get_product` | Standard Amazon /dp/ASIN or /gp/product/ASIN URLs without query options; preserve the storefront country. |

`fallback.used` and `fallback.attempts` identify available request IDs, statuses, timing and reported costs. `source_payload` retains the original backup response; available fields and payload layouts can differ. Keep unreported costs and missing fields unknown. Do not continue a backup cursor through the primary route. Both contracts must be inspected first; failed primary inspection fails closed. Analysis and writing remain with your client Agent.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | `tool_name` (required, one of the 3 data tool names) | Returns live input schema, usage pricing, and known limits |
| `get_workflow` | `workflow` (required: `review_research` / `competitor_review_comparison` / `product_improvement_brief`); `language` (optional: `zh` or `en`, default `zh`) | Loads a bilingual VoC guide and output templates |
| `search_openany_capabilities` | `query` (required, 1–256 chars); `limit` (optional, 1–10, default 5) | Finds related OpenAny APIs and models without executing them |

## Built-in Workflow Guides

Call `get_workflow` with `language: "en"` for English playbooks before running multi-step VoC studies.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `review_research` | Single-ASIN product & review research | Storefront/filter setup, quote attribution, and VoC theme templates |
| `competitor_review_comparison` | Comparing competing ASINs | Consistent sampling rules and side-by-side comparison matrices |
| `product_improvement_brief` | Turning complaints into roadmap items | Improvement hypotheses, open uncertainties, and validation steps |

## End-to-End Example: Competitor ASIN VoC & Improvement Brief

**Prompt:** *"Compare ASIN `<ASIN_A>` and `<ASIN_B>` on `amazon.com` using up to 20 verified 1–3 star reviews each, summarize the top recurring defects with quotes, and draft a product-improvement brief."*

**How the Agent Executes:**

1. Loads `competitor_review_comparison` and `product_improvement_brief` via `get_workflow` (`language: "en"`), and checks current pricing via `get_tool_info`.
2. Calls `get_product` for both product URLs to record baseline specs and variant context.
3. Calls `get_reviews` for each ASIN (`region: "amazon.com"`, `ratings: ["1", "2", "3"]`, `verified_only: true`, `limit: 20`).
4. Clusters recurring defects, compares both products side by side with exact sample counts, and drafts improvement hypotheses (exporting CSV/Markdown if file tools are enabled).

## FAQ

### How much does amazon-review-research-mcp cost?

The open-source MCP package is free to use, with no MCP subscription fee. Its 3 utility tools are free and require no API key; its 3 data tools use the selected OpenAny API's current pricing and billing units. Inspect `get_tool_info` before data calls; charges can depend on the API and quantity. Your client's LLM usage is separate.

### Is this an Amazon seller-automation MCP?

No. It provides read-only product and review samples for research; it does not post reviews, edit listings, or manage seller accounts.

### Does it work with Cursor, Claude Desktop, and Claude Code?

Yes. It uses standard local `stdio` MCP. Clients using `mcpServers` can use the configuration above; other hosts can register the same `npx` command, arguments, and `OPENANY_API_KEY` through their MCP settings or CLI.

### What inputs do I need to inspect an Amazon product or its reviews?

An uppercase 10-character ASIN or a supported HTTPS Amazon product URL, plus the storefront `region` (e.g., `amazon.com`) for `get_reviews` or `country` code (e.g., `US`) for `get_top_reviews`.

### Can I filter Amazon reviews by rating, date, keyword, or verified purchase?

Yes. `get_reviews` supports optional `sort`, `ratings`, `limit`, `keyword`, `start_date`, `end_date`, `verified_only`, and `max_cost_usd`.

### Can I try it without an API key or export results to CSV?

Yes. Omit `env` to inspect live pricing via `get_tool_info` and load bilingual VoC guides via `get_workflow`. Your MCP client can export findings to CSV or Markdown when file tools are enabled.

### Does it paginate through all thousands of reviews on an ASIN?

No. Neither review tool exposes pagination—each call returns one bounded sample (up to 50 for `get_reviews`, or platform-selected top reviews for `get_top_reviews`).

### How should I handle request timeouts?

Inspect the returned request ID and error status before retrying. To avoid unintended duplicate charges, the server never auto-replays paid business requests.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Invalid ASIN/URL/region, exceeded `max_cost_usd`, or missing API key before dispatch | No | Yes, after fixing inputs or budget |
| **Succeeded** | Returns business payload (product details or review sample) | Yes | No—do not resubmit |
| **Uncertain / Timeout** | Request timed out or connection dropped before a final status returned | Unknown | Verify original request status first before retrying |

## Scope, Data & Billing Notes

- **Execution & Billing:** Data calls are billed to your OpenAny account at current per-call rates even though operations are read-only. Check `get_tool_info` beforehand. Analysis and brief drafting use your client's own LLM quota.
- **Sampling & Data Boundaries:** Review tools return single-call samples without pagination. Findings describe the collected sample and filters—not total defect rates across all buyers.
- **Reporting Standards:** Separate **observed quotes/metadata**, **ASIN and filter scope**, **analysis**, **improvement hypotheses**, and **sample coverage**. Keep missing fields marked as unknown.
- **Network & Privacy:** Running locally over stdio does not mean offline execution—query inputs are sent to OpenAny to fulfill selected requests.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [walmart-product-research-mcp](https://www.npmjs.com/package/@openanysi/walmart-product-research-mcp): Research Walmart product search results and available product information.
- [aliexpress-product-research-mcp](https://www.npmjs.com/package/@openanysi/aliexpress-product-research-mcp): Research AliExpress product search results and available product information.
- [tiktok-shop-research-mcp](https://www.npmjs.com/package/@openanysi/tiktok-shop-research-mcp): TikTok Shop product search, details, buyer reviews, and public creator profiles/showcases.

## Development

For local checkout setup, tests, and contributor checks, see [CONTRIBUTING.md](CONTRIBUTING.md).

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** built for AI agents, offering **AI models, data and business APIs, tools/MCP servers, and ready-to-call Runs**. With a single OpenAny API key, developers and agents can access external resources on a pay-per-call basis—no juggling vendor integrations or monthly subscriptions.

`amazon-review-research-mcp` focuses on Amazon product details and Voice of Customer review research. When a task calls for TikTok Shop, ad libraries, SEO, other models, or additional tools, your agent can discover them via `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

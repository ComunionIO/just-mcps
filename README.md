# OpenAny MCP Servers

A monorepo of domain-specific local `stdio` [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) servers built on `@openanysi/openany-core` and powered by [OpenAny](https://openany.si/).

Each package under `packages/` is an independently published npm package exposing focused, single-request data tools alongside free keyless utility tools (`get_tool_info`, `get_workflow`, and `search_openany_capabilities`).

## Packages

| Package | Directory | Scope |
| --- | --- | --- |
| [`@openanysi/ad-creative-research-mcp`](https://www.npmjs.com/package/@openanysi/ad-creative-research-mcp) | [`packages/ad-creative-research-mcp`](packages/ad-creative-research-mcp) | Meta Ad Library search/details/video transcripts and Google Ads Transparency lists |
| [`@openanysi/ai-search-visibility-mcp`](https://www.npmjs.com/package/@openanysi/ai-search-visibility-mcp) | [`packages/ai-search-visibility-mcp`](packages/ai-search-visibility-mcp) | Google AI Overview, Google AI Mode, and indexed Google/ChatGPT brand & domain mentions |
| [`@openanysi/amazon-review-research-mcp`](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp) | [`packages/amazon-review-research-mcp`](packages/amazon-review-research-mcp) | Amazon product details, filtered reviews, and top reviews by ASIN |
| [`@openanysi/b2b-prospect-research-mcp`](https://www.npmjs.com/package/@openanysi/b2b-prospect-research-mcp) | [`packages/b2b-prospect-research-mcp`](packages/b2b-prospect-research-mcp) | B2B company discovery, domain enrichment, and business email lookup |
| [`@openanysi/bilibili-creator-research-mcp`](https://www.npmjs.com/package/@openanysi/bilibili-creator-research-mcp) | [`packages/bilibili-creator-research-mcp`](packages/bilibili-creator-research-mcp) | Bilibili creator profiles, account statistics, uploads, video details, and comments |
| [`@openanysi/china-company-risk-mcp`](https://www.npmjs.com/package/@openanysi/china-company-risk-mcp) | [`packages/china-company-risk-mcp`](packages/china-company-risk-mcp) | Chinese company risk scans, business exceptions, administrative penalties, and case filings |
| [`@openanysi/competitor-seo-research-mcp`](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp) | [`packages/competitor-seo-research-mcp`](packages/competitor-seo-research-mcp) | Domain ranked keywords, backlink summaries, and keyword metrics |
| [`@openanysi/reddit-hn-painpoint-mcp`](https://www.npmjs.com/package/@openanysi/reddit-hn-painpoint-mcp) | [`packages/reddit-hn-painpoint-mcp`](packages/reddit-hn-painpoint-mcp) | Reddit and Hacker News discussion search and comment retrieval |
| [`@openanysi/tiktok-shop-research-mcp`](https://www.npmjs.com/package/@openanysi/tiktok-shop-research-mcp) | [`packages/tiktok-shop-research-mcp`](packages/tiktok-shop-research-mcp) | TikTok Shop product search, details, reviews, and public creator profiles/showcases |
| [`@openanysi/xiaohongshu-research-mcp`](https://www.npmjs.com/package/@openanysi/xiaohongshu-research-mcp) | [`packages/xiaohongshu-research-mcp`](packages/xiaohongshu-research-mcp) | No-cookie Xiaohongshu (RedNote) keyword note search, note details, and comments |

## Quick Start

All packages require **Node.js 22+** and work with any local `stdio` MCP client (Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code, etc.).

Add the desired package to your client's `mcpServers` configuration:

```json
{
  "mcpServers": {
    "competitor-seo-research-mcp": {
      "command": "npx",
      "args": ["-y", "@openanysi/competitor-seo-research-mcp"],
      "env": {
        "OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"
      }
    }
  }
}
```

- Get an API key from [OpenAny API Keys](https://openany.si/dashboard/?page=api-keys) or see the [setup guide](https://openany.si/setup.md).
- Omit `env` to try any server anonymously with its free utility tools (`get_tool_info`, `get_workflow`, `search_openany_capabilities`).
- See each package's README under `packages/<name>/README.md` for its exact tool contracts, workflow guides, and billing/sampling notes.

## Local Development

Install workspace dependencies and run checks/tests across all packages:

```sh
npm install --ignore-scripts
npm run check
npm test
```

Run checks or tests for a single package:

```sh
npm run check -w @openanysi/xiaohongshu-research-mcp
npm test -w @openanysi/xiaohongshu-research-mcp
```

## License

[Apache-2.0](LICENSE)

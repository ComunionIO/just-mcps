# Just MCPs — OpenAny Vertical MCP Servers

A monorepo of lightweight, domain-specific `stdio` [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) servers for content, commerce, company research, finance, science, and developer workflows, powered by [OpenAny](https://openany.si/). Install individual npm packages from the catalog; the private workspace root is for repository development.

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)
[![OpenAny](https://img.shields.io/badge/powered%20by-OpenAny-orange.svg)](https://openany.si/)

English | [简体中文](docs/README.zh-CN.md)

## Table of Contents

- [Why Just MCPs?](#why-just-mcps)
- [MCP Server Catalog](#mcp-server-catalog)
- [Source-Only Packages](#source-only-packages)
- [Quick Start](#quick-start)
- [Runtime, Data & Billing Boundaries](#runtime-data--billing-boundaries)
- [Local Development](#local-development)
- [About OpenAny](#about-openany)
- [License](#license)

## Why Just MCPs?

- **One API key, pay-per-request**: Connect Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code, or any standard local `stdio` MCP client using a single `OPENANY_API_KEY`; each package documents its actual input and access boundaries.
- **Focused, atomic data tools**: Each package under `packages/` is an independently versioned npm package (`@openanysi/<slug>`) scoped to one clear research domain, keeping tool lists focused and easy to inspect.
- **Free keyless utilities in every server**: Inspect live schemas and per-call pricing (`get_tool_info`), load built-in Chinese/English workflow guides (`get_workflow`), and discover broader capabilities (`search_openany_capabilities`) before spending anything.
- **Tool-specific fallback & budget controls**: Where supported, tools expose compatible fallback after confirmed safe, uncharged failures and spending limits such as `max_total_cost_usd` or `max_cost_usd`. Check the selected tool's schema for its controls.
- **Keep analysis & export in your client**: Data tools return raw, source-backed records while your own LLM/agent controls pagination, synthesis, writing, and local Markdown/CSV exports.

## MCP Server Catalog

88 servers are published on npm. Each package has its own version and documentation; npm links show its current release. Tool counts include the 3 free utilities: `get_tool_info`, `get_workflow`, and `search_openany_capabilities`.

### Content & Social Research

| Package (npm) | Tools | Scope | Docs |
| --- | :---: | --- | --- |
| [`@openanysi/xiaohongshu-research-mcp`](https://www.npmjs.com/package/@openanysi/xiaohongshu-research-mcp) | 6 | No-cookie Xiaohongshu (RedNote) keyword note search, note details, and top comment samples with bilingual guides | [EN](packages/xiaohongshu-research-mcp/README.md) · [中文](packages/xiaohongshu-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/bilibili-creator-research-mcp`](https://www.npmjs.com/package/@openanysi/bilibili-creator-research-mcp) | 8 | Bilibili creator profiles, relation stats, upload pages, video details, and comments | [EN](packages/bilibili-creator-research-mcp/README.md) · [中文](packages/bilibili-creator-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/reddit-hn-painpoint-mcp`](https://www.npmjs.com/package/@openanysi/reddit-hn-painpoint-mcp) | 7 | Reddit and Hacker News discussion search and comment retrieval for pain-point discovery | [EN](packages/reddit-hn-painpoint-mcp/README.md) · [中文](packages/reddit-hn-painpoint-mcp/docs/README.zh-CN.md) |
| [`@openanysi/youtube-content-research-mcp`](https://www.npmjs.com/package/@openanysi/youtube-content-research-mcp) | 6 | Research YouTube videos, channel uploads and available comments for sourced content briefs. | [EN](packages/youtube-content-research-mcp/README.md) · [中文](packages/youtube-content-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/douyin-content-research-mcp`](https://www.npmjs.com/package/@openanysi/douyin-content-research-mcp) | 6 | Research Douyin video search results, details and available audience feedback. | [EN](packages/douyin-content-research-mcp/README.md) · [中文](packages/douyin-content-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/instagram-content-research-mcp`](https://www.npmjs.com/package/@openanysi/instagram-content-research-mcp) | 6 | Research public Instagram profiles, posts and Reels for content comparisons. | [EN](packages/instagram-content-research-mcp/README.md) · [中文](packages/instagram-content-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/x-social-research-mcp`](https://www.npmjs.com/package/@openanysi/x-social-research-mcp) | 6 | Research X posts and public profiles for sourced conversation analysis. | [EN](packages/x-social-research-mcp/README.md) · [中文](packages/x-social-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/weibo-topic-research-mcp`](https://www.npmjs.com/package/@openanysi/weibo-topic-research-mcp) | 6 | Research Weibo posts, topics and comment samples with preserved sources. | [EN](packages/weibo-topic-research-mcp/README.md) · [中文](packages/weibo-topic-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/zhihu-answer-research-mcp`](https://www.npmjs.com/package/@openanysi/zhihu-answer-research-mcp) | 6 | Research Zhihu questions, answers and available comments for sourced insight briefs. | [EN](packages/zhihu-answer-research-mcp/README.md) · [中文](packages/zhihu-answer-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/wechat-article-research-mcp`](https://www.npmjs.com/package/@openanysi/wechat-article-research-mcp) | 6 | Research WeChat public-account articles and available account information. | [EN](packages/wechat-article-research-mcp/README.md) · [中文](packages/wechat-article-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/tiktok-content-research-mcp`](https://www.npmjs.com/package/@openanysi/tiktok-content-research-mcp) | 5 | Search international TikTok videos and read available video-comment samples for content research. | [EN](packages/tiktok-content-research-mcp/README.md) · [中文](packages/tiktok-content-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/telegram-channel-research-mcp`](https://www.npmjs.com/package/@openanysi/telegram-channel-research-mcp) | 6 | Research known public Telegram channels, recent post samples and individual posts. | [EN](packages/telegram-channel-research-mcp/README.md) · [中文](packages/telegram-channel-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/threads-conversation-research-mcp`](https://www.npmjs.com/package/@openanysi/threads-conversation-research-mcp) | 6 | Research Threads posts and public profiles for conversation briefs. | [EN](packages/threads-conversation-research-mcp/README.md) · [中文](packages/threads-conversation-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/bluesky-community-research-mcp`](https://www.npmjs.com/package/@openanysi/bluesky-community-research-mcp) | 6 | Research known Bluesky profiles and their public posts for community analysis. | [EN](packages/bluesky-community-research-mcp/README.md) · [中文](packages/bluesky-community-research-mcp/docs/README.zh-CN.md) |

### Commerce, Sourcing & Reviews

| Package (npm) | Tools | Scope | Docs |
| --- | :---: | --- | --- |
| [`@openanysi/tiktok-shop-research-mcp`](https://www.npmjs.com/package/@openanysi/tiktok-shop-research-mcp) | 8 | TikTok Shop product search, details, buyer reviews, and public creator profiles/showcases | [EN](packages/tiktok-shop-research-mcp/README.md) · [中文](packages/tiktok-shop-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/amazon-review-research-mcp`](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp) | 6 | Amazon product details, filtered ordinary reviews, and top reviews by URL/ASIN | [EN](packages/amazon-review-research-mcp/README.md) · [中文](packages/amazon-review-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/1688-sourcing-research-mcp`](https://www.npmjs.com/package/@openanysi/1688-sourcing-research-mcp) | 6 | Research 1688 products, factory search results and product details for sourcing briefs. | [EN](packages/1688-sourcing-research-mcp/README.md) · [中文](packages/1688-sourcing-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/taobao-product-research-mcp`](https://www.npmjs.com/package/@openanysi/taobao-product-research-mcp) | 6 | Research Taobao and Tmall products and available review samples. | [EN](packages/taobao-product-research-mcp/README.md) · [中文](packages/taobao-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/app-review-research-mcp`](https://www.npmjs.com/package/@openanysi/app-review-research-mcp) | 6 | Discover Apple App Store apps and read separate App Store and Google Play review samples. | [EN](packages/app-review-research-mcp/README.md) · [中文](packages/app-review-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/aliexpress-product-research-mcp`](https://www.npmjs.com/package/@openanysi/aliexpress-product-research-mcp) | 5 | Research AliExpress product search results and available product information. | [EN](packages/aliexpress-product-research-mcp/README.md) · [中文](packages/aliexpress-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/walmart-product-research-mcp`](https://www.npmjs.com/package/@openanysi/walmart-product-research-mcp) | 5 | Research Walmart product search results and available product information. | [EN](packages/walmart-product-research-mcp/README.md) · [中文](packages/walmart-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/shopify-store-research-mcp`](https://www.npmjs.com/package/@openanysi/shopify-store-research-mcp) | 4 | Read a known Shopify store's public products for catalogue and positioning research. | [EN](packages/shopify-store-research-mcp/README.md) · [中文](packages/shopify-store-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/google-shopping-research-mcp`](https://www.npmjs.com/package/@openanysi/google-shopping-research-mcp) | 4 | Research Google Shopping product offers for sourced shopping comparisons. | [EN](packages/google-shopping-research-mcp/README.md) · [中文](packages/google-shopping-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/home-improvement-product-research-mcp`](https://www.npmjs.com/package/@openanysi/home-improvement-product-research-mcp) | 5 | Research home-improvement and furniture product listings for specification comparisons. | [EN](packages/home-improvement-product-research-mcp/README.md) · [中文](packages/home-improvement-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/import-supply-chain-research-mcp`](https://www.npmjs.com/package/@openanysi/import-supply-chain-research-mcp) | 5 | Research ImportYeti company and shipment-related data for sourcing briefs. | [EN](packages/import-supply-chain-research-mcp/README.md) · [中文](packages/import-supply-chain-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/consumer-electronics-research-mcp`](https://www.npmjs.com/package/@openanysi/consumer-electronics-research-mcp) | 5 | Research phone specifications and available device comparison data. | [EN](packages/consumer-electronics-research-mcp/README.md) · [中文](packages/consumer-electronics-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/pc-component-research-mcp`](https://www.npmjs.com/package/@openanysi/pc-component-research-mcp) | 5 | Research PC component listings and available specification information. | [EN](packages/pc-component-research-mcp/README.md) · [中文](packages/pc-component-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/electronic-component-sourcing-mcp`](https://www.npmjs.com/package/@openanysi/electronic-component-sourcing-mcp) | 5 | Search component catalogues and inspect distributor part details for BOM sourcing. | [EN](packages/electronic-component-sourcing-mcp/README.md) · [中文](packages/electronic-component-sourcing-mcp/docs/README.zh-CN.md) |
| [`@openanysi/collectibles-price-research-mcp`](https://www.npmjs.com/package/@openanysi/collectibles-price-research-mcp) | 6 | Research collectible and trading-card metadata with available price observations. | [EN](packages/collectibles-price-research-mcp/README.md) · [中文](packages/collectibles-price-research-mcp/docs/README.zh-CN.md) |

### SEO, GEO & Website Quality

| Package (npm) | Tools | Scope | Docs |
| --- | :---: | --- | --- |
| [`@openanysi/competitor-seo-research-mcp`](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp) | 6 | Domain ranked keywords, backlink summaries, and keyword metrics | [EN](packages/competitor-seo-research-mcp/README.md) · [中文](packages/competitor-seo-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/ai-search-visibility-mcp`](https://www.npmjs.com/package/@openanysi/ai-search-visibility-mcp) | 7 | Google AI Overview, Google AI Mode, and indexed Google/ChatGPT brand & domain mentions | [EN](packages/ai-search-visibility-mcp/README.md) · [中文](packages/ai-search-visibility-mcp/docs/README.zh-CN.md) |
| [`@openanysi/ad-creative-research-mcp`](https://www.npmjs.com/package/@openanysi/ad-creative-research-mcp) | 7 | Meta Ad Library search, creative details, video speech transcripts, and Google Ads Transparency lists | [EN](packages/ad-creative-research-mcp/README.md) · [中文](packages/ad-creative-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/website-quality-audit-mcp`](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp) | 6 | Discover sitemap URLs and inspect individual pages with technical and Lighthouse audit data. | [EN](packages/website-quality-audit-mcp/README.md) · [中文](packages/website-quality-audit-mcp/docs/README.zh-CN.md) |

### Companies, Contacts & Work

| Package (npm) | Tools | Scope | Docs |
| --- | :---: | --- | --- |
| [`@openanysi/b2b-prospect-research-mcp`](https://www.npmjs.com/package/@openanysi/b2b-prospect-research-mcp) | 7 | B2B company discovery, domain enrichment, domain email search, and known-person email lookup | [EN](packages/b2b-prospect-research-mcp/README.md) · [中文](packages/b2b-prospect-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/china-company-risk-mcp`](https://www.npmjs.com/package/@openanysi/china-company-risk-mcp) | 7 | Chinese company risk scans, business exceptions, administrative penalties, and case filings | [EN](packages/china-company-risk-mcp/README.md) · [中文](packages/china-company-risk-mcp/docs/README.zh-CN.md) |
| [`@openanysi/google-maps-business-research-mcp`](https://www.npmjs.com/package/@openanysi/google-maps-business-research-mcp) | 6 | Research Google Maps business listings and available place details for local-market briefs. | [EN](packages/google-maps-business-research-mcp/README.md) · [中文](packages/google-maps-business-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/linkedin-research-mcp`](https://www.npmjs.com/package/@openanysi/linkedin-research-mcp) | 6 | Search LinkedIn companies and research public company profiles and posts for sourced business briefs. | [EN](packages/linkedin-research-mcp/README.md) · [中文](packages/linkedin-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/hiring-signal-research-mcp`](https://www.npmjs.com/package/@openanysi/hiring-signal-research-mcp) | 5 | Research company hiring signals and available public business changes. | [EN](packages/hiring-signal-research-mcp/README.md) · [中文](packages/hiring-signal-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/remote-job-research-mcp`](https://www.npmjs.com/package/@openanysi/remote-job-research-mcp) | 5 | Research public remote-job listings for supplied role and location criteria. | [EN](packages/remote-job-research-mcp/README.md) · [中文](packages/remote-job-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/china-tender-bid-mcp`](https://www.npmjs.com/package/@openanysi/china-tender-bid-mcp) | 5 | Research Chinese tender participants and company tender or award records for procurement research. | [EN](packages/china-tender-bid-mcp/README.md) · [中文](packages/china-tender-bid-mcp/docs/README.zh-CN.md) |
| [`@openanysi/startup-acquisition-research-mcp`](https://www.npmjs.com/package/@openanysi/startup-acquisition-research-mcp) | 5 | Research business-for-sale listings and available marketplace details. | [EN](packages/startup-acquisition-research-mcp/README.md) · [中文](packages/startup-acquisition-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/crowdfunding-project-research-mcp`](https://www.npmjs.com/package/@openanysi/crowdfunding-project-research-mcp) | 5 | Research crowdfunding projects and available campaign information. | [EN](packages/crowdfunding-project-research-mcp/README.md) · [中文](packages/crowdfunding-project-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/contact-hygiene-mcp`](https://www.npmjs.com/package/@openanysi/contact-hygiene-mcp) | 6 | Check supplied email addresses, disposable-email flags and phone-number formatting. | [EN](packages/contact-hygiene-mcp/README.md) · [中文](packages/contact-hygiene-mcp/docs/README.zh-CN.md) |
| [`@openanysi/company-registry-filings-mcp`](https://www.npmjs.com/package/@openanysi/company-registry-filings-mcp) | 7 | Resolve registered company identities and inspect company records and filing metadata. | [EN](packages/company-registry-filings-mcp/README.md) · [中文](packages/company-registry-filings-mcp/docs/README.zh-CN.md) |

### Finance, Economics & Crypto

| Package (npm) | Tools | Scope | Docs |
| --- | :---: | --- | --- |
| [`@openanysi/stock-fundamentals-research-mcp`](https://www.npmjs.com/package/@openanysi/stock-fundamentals-research-mcp) | 9 | Research company facts, financial statements and disclosed institutional holdings for sourced stock research. | [EN](packages/stock-fundamentals-research-mcp/README.md) · [中文](packages/stock-fundamentals-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/macro-economic-research-mcp`](https://www.npmjs.com/package/@openanysi/macro-economic-research-mcp) | 6 | Research economic series, observations and vintage metadata with date and unit context. | [EN](packages/macro-economic-research-mcp/README.md) · [中文](packages/macro-economic-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/us-market-catalyst-research-mcp`](https://www.npmjs.com/package/@openanysi/us-market-catalyst-research-mcp) | 7 | Research US stock analyst rating changes, M&A and FDA calendars, and unusual options activity. | [EN](packages/us-market-catalyst-research-mcp/README.md) · [中文](packages/us-market-catalyst-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/crypto-market-research-mcp`](https://www.npmjs.com/package/@openanysi/crypto-market-research-mcp) | 6 | Research cryptocurrency market metadata and available historical observations. | [EN](packages/crypto-market-research-mcp/README.md) · [中文](packages/crypto-market-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/dex-liquidity-research-mcp`](https://www.npmjs.com/package/@openanysi/dex-liquidity-research-mcp) | 6 | Research DEX pairs, pools and available liquidity or volume data. | [EN](packages/dex-liquidity-research-mcp/README.md) · [中文](packages/dex-liquidity-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/solana-token-risk-research-mcp`](https://www.npmjs.com/package/@openanysi/solana-token-risk-research-mcp) | 5 | Research Solana token-security flags and available token risk reports. | [EN](packages/solana-token-risk-research-mcp/README.md) · [中文](packages/solana-token-risk-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/nft-collection-research-mcp`](https://www.npmjs.com/package/@openanysi/nft-collection-research-mcp) | 6 | Research NFT metadata, collections and available owner records. | [EN](packages/nft-collection-research-mcp/README.md) · [中文](packages/nft-collection-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/prediction-market-research-mcp`](https://www.npmjs.com/package/@openanysi/prediction-market-research-mcp) | 6 | Research prediction-market events, prices and available order-book data. | [EN](packages/prediction-market-research-mcp/README.md) · [中文](packages/prediction-market-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/hyperliquid-perps-research-mcp`](https://www.npmjs.com/package/@openanysi/hyperliquid-perps-research-mcp) | 6 | Research Hyperliquid perpetual-market metadata, candles and historical funding rates. | [EN](packages/hyperliquid-perps-research-mcp/README.md) · [中文](packages/hyperliquid-perps-research-mcp/docs/README.zh-CN.md) |

### Travel, Property & Transport

| Package (npm) | Tools | Scope | Docs |
| --- | :---: | --- | --- |
| [`@openanysi/tripadvisor-travel-research-mcp`](https://www.npmjs.com/package/@openanysi/tripadvisor-travel-research-mcp) | 6 | Research Tripadvisor travel listings and available reviews for destination briefs. | [EN](packages/tripadvisor-travel-research-mcp/README.md) · [中文](packages/tripadvisor-travel-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/airbnb-listing-research-mcp`](https://www.npmjs.com/package/@openanysi/airbnb-listing-research-mcp) | 4 | Research available Airbnb search results for supplied travel criteria. | [EN](packages/airbnb-listing-research-mcp/README.md) · [中文](packages/airbnb-listing-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/zillow-property-research-mcp`](https://www.npmjs.com/package/@openanysi/zillow-property-research-mcp) | 5 | Research Zillow property listings and available property details. | [EN](packages/zillow-property-research-mcp/README.md) · [中文](packages/zillow-property-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/flight-fare-research-mcp`](https://www.npmjs.com/package/@openanysi/flight-fare-research-mcp) | 4 | Research available Google Flights itineraries and fare quotes for supplied routes and dates. | [EN](packages/flight-fare-research-mcp/README.md) · [中文](packages/flight-fare-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/airport-flight-status-research-mcp`](https://www.npmjs.com/package/@openanysi/airport-flight-status-research-mcp) | 5 | Research airline airborne-flight lists and available airport flight-board information. | [EN](packages/airport-flight-status-research-mcp/README.md) · [中文](packages/airport-flight-status-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/ev-charging-location-mcp`](https://www.npmjs.com/package/@openanysi/ev-charging-location-mcp) | 6 | Research EV charging locations and available station information. | [EN](packages/ev-charging-location-mcp/README.md) · [中文](packages/ev-charging-location-mcp/docs/README.zh-CN.md) |
| [`@openanysi/commercial-property-research-mcp`](https://www.npmjs.com/package/@openanysi/commercial-property-research-mcp) | 5 | Research commercial property listings and available details for supplied criteria. | [EN](packages/commercial-property-research-mcp/README.md) · [中文](packages/commercial-property-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/eurostar-fare-research-mcp`](https://www.npmjs.com/package/@openanysi/eurostar-fare-research-mcp) | 4 | Research Eurostar journeys and available fare quotes for supplied travel criteria. | [EN](packages/eurostar-fare-research-mcp/README.md) · [中文](packages/eurostar-fare-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/vessel-tracking-research-mcp`](https://www.npmjs.com/package/@openanysi/vessel-tracking-research-mcp) | 6 | Research vessel profiles, positions and available port information. | [EN](packages/vessel-tracking-research-mcp/README.md) · [中文](packages/vessel-tracking-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/weather-location-research-mcp`](https://www.npmjs.com/package/@openanysi/weather-location-research-mcp) | 5 | Retrieve location-based weather forecasts and available public weather data. | [EN](packages/weather-location-research-mcp/README.md) · [中文](packages/weather-location-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/vehicle-research-mcp`](https://www.npmjs.com/package/@openanysi/vehicle-research-mcp) | 8 | Research used-car listings, decode VIN data and search auto-parts catalogues with separate evidence for each task. | [EN](packages/vehicle-research-mcp/README.md) · [中文](packages/vehicle-research-mcp/docs/README.zh-CN.md) |

### Developer Tools & Infrastructure

| Package (npm) | Tools | Scope | Docs |
| --- | :---: | --- | --- |
| [`@openanysi/dependency-risk-research-mcp`](https://www.npmjs.com/package/@openanysi/dependency-risk-research-mcp) | 8 | Research package metadata, releases and known vulnerability records for dependency risk reviews. | [EN](packages/dependency-risk-research-mcp/README.md) · [中文](packages/dependency-risk-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/docker-image-research-mcp`](https://www.npmjs.com/package/@openanysi/docker-image-research-mcp) | 6 | Research Docker Hub images, tags and available repository metadata. | [EN](packages/docker-image-research-mcp/README.md) · [中文](packages/docker-image-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/github-repository-research-mcp`](https://www.npmjs.com/package/@openanysi/github-repository-research-mcp) | 6 | Research public GitHub repositories, trending lists and known-user repositories. | [EN](packages/github-repository-research-mcp/README.md) · [中文](packages/github-repository-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/huggingface-model-research-mcp`](https://www.npmjs.com/package/@openanysi/huggingface-model-research-mcp) | 6 | Research Hugging Face model and dataset metadata for model selection briefs. | [EN](packages/huggingface-model-research-mcp/README.md) · [中文](packages/huggingface-model-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/stackoverflow-question-research-mcp`](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp) | 4 | Search Stack Overflow questions by tag for sourced technical problem research. | [EN](packages/stackoverflow-question-research-mcp/README.md) · [中文](packages/stackoverflow-question-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/gpu-rental-price-research-mcp`](https://www.npmjs.com/package/@openanysi/gpu-rental-price-research-mcp) | 5 | Read GPU rental-price snapshots and historical series for compute-budget research. | [EN](packages/gpu-rental-price-research-mcp/README.md) · [中文](packages/gpu-rental-price-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/ip-network-intelligence-mcp`](https://www.npmjs.com/package/@openanysi/ip-network-intelligence-mcp) | 6 | Look up supplied public IP and ASN records and parse User-Agent strings. | [EN](packages/ip-network-intelligence-mcp/README.md) · [中文](packages/ip-network-intelligence-mcp/docs/README.zh-CN.md) |

### Science, Education & Reference Data

| Package (npm) | Tools | Scope | Docs |
| --- | :---: | --- | --- |
| [`@openanysi/academic-paper-research-mcp`](https://www.npmjs.com/package/@openanysi/academic-paper-research-mcp) | 12 | Research scholarly paper metadata, references, public peer reviews and research-data records for sourced literature briefs. | [EN](packages/academic-paper-research-mcp/README.md) · [中文](packages/academic-paper-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/kaggle-dataset-research-mcp`](https://www.npmjs.com/package/@openanysi/kaggle-dataset-research-mcp) | 5 | Research Kaggle dataset metadata and available dataset descriptions. | [EN](packages/kaggle-dataset-research-mcp/README.md) · [中文](packages/kaggle-dataset-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/biodiversity-observation-research-mcp`](https://www.npmjs.com/package/@openanysi/biodiversity-observation-research-mcp) | 6 | Research biodiversity records and available species observations. | [EN](packages/biodiversity-observation-research-mcp/README.md) · [中文](packages/biodiversity-observation-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/wikipedia-source-research-mcp`](https://www.npmjs.com/package/@openanysi/wikipedia-source-research-mcp) | 6 | Research Wikipedia articles and available reference links for background briefs. | [EN](packages/wikipedia-source-research-mcp/README.md) · [中文](packages/wikipedia-source-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/university-directory-research-mcp`](https://www.npmjs.com/package/@openanysi/university-directory-research-mcp) | 5 | Research university directory records and available ranking information. | [EN](packages/university-directory-research-mcp/README.md) · [中文](packages/university-directory-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/course-catalog-research-mcp`](https://www.npmjs.com/package/@openanysi/course-catalog-research-mcp) | 6 | Research public course catalogues and available course details. | [EN](packages/course-catalog-research-mcp/README.md) · [中文](packages/course-catalog-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/book-metadata-research-mcp`](https://www.npmjs.com/package/@openanysi/book-metadata-research-mcp) | 6 | Research book metadata, editions and available public-domain catalogues. | [EN](packages/book-metadata-research-mcp/README.md) · [中文](packages/book-metadata-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/energy-data-research-mcp`](https://www.npmjs.com/package/@openanysi/energy-data-research-mcp) | 6 | Research regional electricity demand, day-ahead prices and carbon-intensity data. | [EN](packages/energy-data-research-mcp/README.md) · [中文](packages/energy-data-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/news-source-research-mcp`](https://www.npmjs.com/package/@openanysi/news-source-research-mcp) | 5 | Research news search results and RSS sources for evidence-based briefs. | [EN](packages/news-source-research-mcp/README.md) · [中文](packages/news-source-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/web-archive-research-mcp`](https://www.npmjs.com/package/@openanysi/web-archive-research-mcp) | 6 | Research historical web captures and available archived page content. | [EN](packages/web-archive-research-mcp/README.md) · [中文](packages/web-archive-research-mcp/docs/README.zh-CN.md) |

### Media, Food & Hobbies

| Package (npm) | Tools | Scope | Docs |
| --- | :---: | --- | --- |
| [`@openanysi/3d-print-model-research-mcp`](https://www.npmjs.com/package/@openanysi/3d-print-model-research-mcp) | 6 | Research physical-print examples and available metadata for known 3D-print models. | [EN](packages/3d-print-model-research-mcp/README.md) · [中文](packages/3d-print-model-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/game-critic-research-mcp`](https://www.npmjs.com/package/@openanysi/game-critic-research-mcp) | 6 | Research game metadata, regional prices and professional critic reviews. | [EN](packages/game-critic-research-mcp/README.md) · [中文](packages/game-critic-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/movie-streaming-research-mcp`](https://www.npmjs.com/package/@openanysi/movie-streaming-research-mcp) | 6 | Research film metadata and available regional streaming listings. | [EN](packages/movie-streaming-research-mcp/README.md) · [中文](packages/movie-streaming-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/music-credit-research-mcp`](https://www.npmjs.com/package/@openanysi/music-credit-research-mcp) | 5 | Research music recordings, releases and available artist credits. | [EN](packages/music-credit-research-mcp/README.md) · [中文](packages/music-credit-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/recipe-search-mcp`](https://www.npmjs.com/package/@openanysi/recipe-search-mcp) | 5 | Research recipe listings, ingredients and available cooking instructions. | [EN](packages/recipe-search-mcp/README.md) · [中文](packages/recipe-search-mcp/docs/README.zh-CN.md) |
| [`@openanysi/football-match-research-mcp`](https://www.npmjs.com/package/@openanysi/football-match-research-mcp) | 5 | Research football fixtures and available team or match statistics. | [EN](packages/football-match-research-mcp/README.md) · [中文](packages/football-match-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/chess-game-research-mcp`](https://www.npmjs.com/package/@openanysi/chess-game-research-mcp) | 6 | Research chess player records and available games with PGN data. | [EN](packages/chess-game-research-mcp/README.md) · [中文](packages/chess-game-research-mcp/docs/README.zh-CN.md) |

## Source-Only Packages

These 17 directories are available for source review and local development. They are not published on npm.

| Source Directory | Scope | Docs |
| --- | --- | --- |
| [blockchain-address-research-mcp](packages/blockchain-address-research-mcp) | Research blockchain addresses and available transaction or contract records. | [EN](packages/blockchain-address-research-mcp/README.md) · [中文](packages/blockchain-address-research-mcp/docs/README.zh-CN.md) |
| [china-legal-research-mcp](packages/china-legal-research-mcp) | Research Chinese legal provisions and available case records with jurisdiction and source context. | [EN](packages/china-legal-research-mcp/README.md) · [中文](packages/china-legal-research-mcp/docs/README.zh-CN.md) |
| [defi-protocol-research-mcp](packages/defi-protocol-research-mcp) | Research DeFi protocol metadata and available TVL observations. | [EN](packages/defi-protocol-research-mcp/README.md) · [中文](packages/defi-protocol-research-mcp/docs/README.zh-CN.md) |
| [ebay-marketplace-research-mcp](packages/ebay-marketplace-research-mcp) | Research eBay listing data and available seller information. | [EN](packages/ebay-marketplace-research-mcp/README.md) · [中文](packages/ebay-marketplace-research-mcp/docs/README.zh-CN.md) |
| [etsy-product-research-mcp](packages/etsy-product-research-mcp) | Research Etsy search results and available product details. | [EN](packages/etsy-product-research-mcp/README.md) · [中文](packages/etsy-product-research-mcp/docs/README.zh-CN.md) |
| [event-conference-research-mcp](packages/event-conference-research-mcp) | Research conferences and public events for business and attendance planning. | [EN](packages/event-conference-research-mcp/README.md) · [中文](packages/event-conference-research-mcp/docs/README.zh-CN.md) |
| [facebook-page-research-mcp](packages/facebook-page-research-mcp) | Research public Facebook pages, posts and available comment samples. | [EN](packages/facebook-page-research-mcp/README.md) · [中文](packages/facebook-page-research-mcp/docs/README.zh-CN.md) |
| [jd-product-research-mcp](packages/jd-product-research-mcp) | Research JD.com product information and available buyer feedback. | [EN](packages/jd-product-research-mcp/README.md) · [中文](packages/jd-product-research-mcp/docs/README.zh-CN.md) |
| [kuaishou-content-research-mcp](packages/kuaishou-content-research-mcp) | Research Kuaishou videos and public creator data for content comparisons. | [EN](packages/kuaishou-content-research-mcp/README.md) · [中文](packages/kuaishou-content-research-mcp/docs/README.zh-CN.md) |
| [pinterest-content-research-mcp](packages/pinterest-content-research-mcp) | Research Pinterest pins and boards for sourced visual content planning. | [EN](packages/pinterest-content-research-mcp/README.md) · [中文](packages/pinterest-content-research-mcp/docs/README.zh-CN.md) |
| [restaurant-review-research-mcp](packages/restaurant-review-research-mcp) | Research restaurant listings and available review samples for dining comparisons. | [EN](packages/restaurant-review-research-mcp/README.md) · [中文](packages/restaurant-review-research-mcp/docs/README.zh-CN.md) |
| [serp-result-research-mcp](packages/serp-result-research-mcp) | Research search-result pages and available result features for supplied queries. | [EN](packages/serp-result-research-mcp/README.md) · [中文](packages/serp-result-research-mcp/docs/README.zh-CN.md) |
| [shopee-product-research-mcp](packages/shopee-product-research-mcp) | Research Shopee listings and available reviews within an explicit marketplace. | [EN](packages/shopee-product-research-mcp/README.md) · [中文](packages/shopee-product-research-mcp/docs/README.zh-CN.md) |
| [spotify-podcast-research-mcp](packages/spotify-podcast-research-mcp) | Search Spotify and research known podcast shows and episode metadata for content planning. | [EN](packages/spotify-podcast-research-mcp/README.md) · [中文](packages/spotify-podcast-research-mcp/docs/README.zh-CN.md) |
| [vc-startup-funding-research-mcp](packages/vc-startup-funding-research-mcp) | Search startup funding rounds and research company funding histories and round investors. | [EN](packages/vc-startup-funding-research-mcp/README.md) · [中文](packages/vc-startup-funding-research-mcp/docs/README.zh-CN.md) |
| [web-content-extraction-mcp](packages/web-content-extraction-mcp) | Extract available web-page content for client-side research and comparison. | [EN](packages/web-content-extraction-mcp/README.md) · [中文](packages/web-content-extraction-mcp/docs/README.zh-CN.md) |
| [wechat-channels-creator-mcp](packages/wechat-channels-creator-mcp) | Search WeChat Channels videos and accounts, and research available account details for a supplied finder username. | [EN](packages/wechat-channels-creator-mcp/README.md) · [中文](packages/wechat-channels-creator-mcp/docs/README.zh-CN.md) |

## Quick Start

### Prerequisites

- **Node.js 22+**
- Any local `stdio` MCP client (**Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code**, etc.)
- For data requests, an OpenAny API key from [OpenAny API Keys](https://openany.si/dashboard/?page=api-keys) (see the [setup guide](https://openany.si/setup.md) and [usage & costs](https://openany.si/dashboard/?page=usage))

### Configure Your Client

For clients that support `mcpServers`, add the selected package to their JSON configuration. Other clients can register the same command, arguments, and environment variable through their MCP settings:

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

### Verify It Works

- **Without an API key (free)**: Omit `env` and ask your client to call `get_tool_info` for a tool, load a guide via `get_workflow` (pass `language: "en"` for English), or discover other capabilities via `search_openany_capabilities`.
- **With an API key**: Inspect the selected data tool with `get_tool_info`, confirm its required inputs and pricing, then authorize a scoped request. Use the spending controls exposed by that tool.

## Runtime, Data & Billing Boundaries

- **Shared core runtime**: All packages build on [`@openanysi/openany-core`](https://www.npmjs.com/package/@openanysi/openany-core) for authentication, contract inspection, strict JSON Schema validation, single-request execution, and credential redaction.
- **No silent retries on uncertain states**: If a request times out or returns an unknown execution/billing state, the server preserves the request ID and recovery guidance without replaying it automatically.
- **Contract inspection before execution**: The runtime requires `get_tool_info` for the selected data tool before it can run. Each package README documents its inputs, sampling limits, and data boundaries.
- **Local transport, remote data**: The client connects over local `stdio`; data requests and their supported inputs are sent to OpenAny. The client supplies its own model for analysis and writing.

## Local Development

Install shared workspace dependencies and run checks/tests across all packages:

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

## About OpenAny

[OpenAny](https://openany.si/) is the B2A (Business-to-Agent) Gateway that connects AI agents to models, data APIs, and tools—with one key and one shared balance. Connect via MCP or REST. Pay per use, no subscriptions. Looking for capabilities beyond the servers listed here? Connect the general [OpenAny MCP](https://mcp.openany.si/) or run `search_openany_capabilities` in any server.

Looking for capabilities beyond the servers listed here? Connect the general [OpenAny MCP](https://mcp.openany.si/) or run `search_openany_capabilities` in any server.

## License

[Apache-2.0](LICENSE)

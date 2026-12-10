# Just MCPs: MCP Servers for Claude, Cursor & AI Agents

**Just MCPs** is an open-source collection of focused [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) servers. Each one gives Claude, Claude Code, Cursor, Codex, Windsurf, Cline and other AI agents live data from one domain: social platforms such as TikTok, Xiaohongshu, YouTube, Reddit and X, plus commerce and reviews, company and lead research, crypto and finance, travel and property, SEO and developer data. Each server is a single package (`@openanysi/<name>`) that runs locally over `stdio`; published servers start with one `npx` command and one API key. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)
[![OpenAny](https://img.shields.io/badge/powered%20by-OpenAny-orange.svg)](https://openany.si/)

English | [简体中文](docs/README.zh-CN.md)

## Table of Contents

- [Quick Start](#quick-start)
- [MCP Server Index](#mcp-server-index)
- [Why Just MCPs?](#why-just-mcps)
- [Example Prompts](#example-prompts)
- [Runtime, Data & Billing Boundaries](#runtime-data--billing-boundaries)
- [Local Development](#local-development)
- [About OpenAny](#about-openany)
- [License](#license)

## Quick Start

Pick a server from the [index](#mcp-server-index) and run it with `npx`. Data tools need an OpenAny API key; the utility tools in every server work without one.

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

**Claude Code**

```bash
claude mcp add --transport stdio tiktok-content-research-mcp -- npx -y @openanysi/tiktok-content-research-mcp
```

**Codex**

```bash
codex mcp add tiktok-content-research-mcp -- npx -y @openanysi/tiktok-content-research-mcp
```

Replace the package name with any published server from the index. For Cursor, Claude Desktop, Windsurf and Cline, merge the JSON above into the client's private MCP settings (for Cursor, `~/.cursor/mcp.json`).

### Verify It Works

- **Without an API key (free)**: Omit `env` and ask your client to call `get_tool_info` for a tool, load a guide via `get_workflow` (pass `language: "en"` for English), or discover other capabilities via `search_openany_capabilities`.
- **With an API key**: Inspect the selected data tool with `get_tool_info`, confirm its required inputs and pricing, then authorize a scoped request. Use the spending controls exposed by that tool.

## MCP Server Index

Each row links to the package folder with its own README, tool reference and example prompts. Package names follow `@openanysi/<folder>`.

### Content & Social Research

| MCP server | What it does | Package |
| --- | --- | --- |
| [Xiaohongshu MCP Server](packages/xiaohongshu-research-mcp) | Search Xiaohongshu (RedNote) notes by keyword and read note details and comments without cookies. | [npm](https://www.npmjs.com/package/@openanysi/xiaohongshu-research-mcp) |
| [Bilibili MCP Server](packages/bilibili-creator-research-mcp) | Read Bilibili creator (UP) profiles, stats, uploads, video details and audience comments. | [npm](https://www.npmjs.com/package/@openanysi/bilibili-creator-research-mcp) |
| [Reddit MCP Server](packages/reddit-hn-painpoint-mcp) | Search Reddit and Hacker News and read comment threads to surface pain points and feature requests. | [npm](https://www.npmjs.com/package/@openanysi/reddit-hn-painpoint-mcp) |
| [YouTube MCP Server](packages/youtube-content-research-mcp) | Search YouTube videos and read channel uploads and video comments. | [npm](https://www.npmjs.com/package/@openanysi/youtube-content-research-mcp) |
| [Douyin MCP Server](packages/douyin-content-research-mcp) | Search Douyin videos and read video details and audience comments. | [npm](https://www.npmjs.com/package/@openanysi/douyin-content-research-mcp) |
| [Instagram MCP Server](packages/instagram-content-research-mcp) | Read public Instagram profiles, Reels and post comments for content comparisons. | [npm](https://www.npmjs.com/package/@openanysi/instagram-content-research-mcp) |
| [X (Twitter) MCP Server](packages/x-social-research-mcp) | Search X posts and read public profiles and threads. | [npm](https://www.npmjs.com/package/@openanysi/x-social-research-mcp) |
| [Weibo MCP Server](packages/weibo-topic-research-mcp) | Search Weibo posts and topics and read posts and comment samples. | [npm](https://www.npmjs.com/package/@openanysi/weibo-topic-research-mcp) |
| [Zhihu MCP Server](packages/zhihu-answer-research-mcp) | Search Zhihu answers and read answers and comment samples. | [npm](https://www.npmjs.com/package/@openanysi/zhihu-answer-research-mcp) |
| [WeChat MCP Server](packages/wechat-article-research-mcp) | Search WeChat public-account content and read articles and account article lists. | [npm](https://www.npmjs.com/package/@openanysi/wechat-article-research-mcp) |
| [TikTok MCP Server](packages/tiktok-content-research-mcp) | Search international TikTok videos and read video comment samples. | [npm](https://www.npmjs.com/package/@openanysi/tiktok-content-research-mcp) |
| [Telegram MCP Server](packages/telegram-channel-research-mcp) | Read known public Telegram channels, recent post samples and individual posts. | [npm](https://www.npmjs.com/package/@openanysi/telegram-channel-research-mcp) |
| [Threads MCP Server](packages/threads-conversation-research-mcp) | Search Threads posts and read posts and public profiles for conversation research. | [npm](https://www.npmjs.com/package/@openanysi/threads-conversation-research-mcp) |
| [Bluesky MCP Server](packages/bluesky-community-research-mcp) | Read known Bluesky profiles and their public posts for community analysis. | [npm](https://www.npmjs.com/package/@openanysi/bluesky-community-research-mcp) |
| [Facebook Pages MCP Server](packages/facebook-page-research-mcp) | Search public Facebook pages and read page posts and comment samples. | [npm](https://www.npmjs.com/package/@openanysi/facebook-page-research-mcp) |
| [Kuaishou MCP Server](packages/kuaishou-content-research-mcp) | Search Kuaishou videos and read video details and comments. | [npm](https://www.npmjs.com/package/@openanysi/kuaishou-content-research-mcp) |
| [Pinterest MCP Server](packages/pinterest-content-research-mcp) | Search Pinterest pins and read pin and board details for visual content planning. | [npm](https://www.npmjs.com/package/@openanysi/pinterest-content-research-mcp) |
| [WeChat Channels MCP Server](packages/wechat-channels-creator-mcp) | Search WeChat Channels videos and accounts and read account details for a supplied finder username. | [npm](https://www.npmjs.com/package/@openanysi/wechat-channels-creator-mcp) |

### Commerce, Sourcing & Reviews

| MCP server | What it does | Package |
| --- | --- | --- |
| [TikTok Shop MCP Server](packages/tiktok-shop-research-mcp) | Search TikTok Shop products and read product details, buyer reviews and public creator showcases. | [npm](https://www.npmjs.com/package/@openanysi/tiktok-shop-research-mcp) |
| [Amazon Reviews MCP Server](packages/amazon-review-research-mcp) | Read Amazon product details by ASIN and analyze customer reviews for competitor and voice-of-customer research. | [npm](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp) |
| [1688 MCP Server](packages/1688-sourcing-research-mcp) | Search 1688 products and factories and read product details for sourcing briefs. | [npm](https://www.npmjs.com/package/@openanysi/1688-sourcing-research-mcp) |
| [Taobao MCP Server](packages/taobao-product-research-mcp) | Search Taobao and Tmall products and read product details and review samples. | [npm](https://www.npmjs.com/package/@openanysi/taobao-product-research-mcp) |
| [App Store Reviews MCP Server](packages/app-review-research-mcp) | Discover Apple App Store apps and read App Store and Google Play review samples. | [npm](https://www.npmjs.com/package/@openanysi/app-review-research-mcp) |
| [AliExpress MCP Server](packages/aliexpress-product-research-mcp) | Search AliExpress products and read product details. | [npm](https://www.npmjs.com/package/@openanysi/aliexpress-product-research-mcp) |
| [Walmart MCP Server](packages/walmart-product-research-mcp) | Search Walmart products and read product details. | [npm](https://www.npmjs.com/package/@openanysi/walmart-product-research-mcp) |
| [Shopify Store MCP Server](packages/shopify-store-research-mcp) | Read a known Shopify store's public products for catalogue and positioning research. | [npm](https://www.npmjs.com/package/@openanysi/shopify-store-research-mcp) |
| [Google Shopping MCP Server](packages/google-shopping-research-mcp) | Search Google Shopping product offers for sourced price comparisons. | [npm](https://www.npmjs.com/package/@openanysi/google-shopping-research-mcp) |
| [Home Depot & IKEA MCP Server](packages/home-improvement-product-research-mcp) | Search Home Depot products and read IKEA product details for specification comparisons. | [npm](https://www.npmjs.com/package/@openanysi/home-improvement-product-research-mcp) |
| [Import Supply Chain MCP Server](packages/import-supply-chain-research-mcp) | Search trade entities and read supplier and shipment-related records for sourcing research. | [npm](https://www.npmjs.com/package/@openanysi/import-supply-chain-research-mcp) |
| [Phone Specs MCP Server](packages/consumer-electronics-research-mcp) | Search phones and read specifications for device comparison. | [npm](https://www.npmjs.com/package/@openanysi/consumer-electronics-research-mcp) |
| [PC Parts MCP Server](packages/pc-component-research-mcp) | Search PC component listings and read specifications. | [npm](https://www.npmjs.com/package/@openanysi/pc-component-research-mcp) |
| [Electronic Components MCP Server](packages/electronic-component-sourcing-mcp) | Search electronic component catalogues and read distributor part details for BOM sourcing. | [npm](https://www.npmjs.com/package/@openanysi/electronic-component-sourcing-mcp) |
| [Collectibles MCP Server](packages/collectibles-price-research-mcp) | Search collectibles and trading cards and read metadata with available price observations. | [npm](https://www.npmjs.com/package/@openanysi/collectibles-price-research-mcp) |
| [eBay MCP Server](packages/ebay-marketplace-research-mcp) | Search eBay listings and read product details and seller information. | [npm](https://www.npmjs.com/package/@openanysi/ebay-marketplace-research-mcp) |
| [Etsy MCP Server](packages/etsy-product-research-mcp) | Search Etsy products and read product details. | [npm](https://www.npmjs.com/package/@openanysi/etsy-product-research-mcp) |
| [JD.com MCP Server](packages/jd-product-research-mcp) | Search JD.com products and read product details and buyer reviews. | [npm](https://www.npmjs.com/package/@openanysi/jd-product-research-mcp) |
| [Shopee MCP Server](packages/shopee-product-research-mcp) | Search Shopee listings and read product details and reviews for a chosen storefront region. | [npm](https://www.npmjs.com/package/@openanysi/shopee-product-research-mcp) |

### SEO, GEO & Website Quality

| MCP server | What it does | Package |
| --- | --- | --- |
| [SEO MCP Server](packages/competitor-seo-research-mcp) | Read a domain's ranked keywords, backlink summary and keyword metrics for competitor SEO research. | [npm](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp) |
| [AI Search Visibility MCP Server](packages/ai-search-visibility-mcp) | Inspect Google AI Overview and AI Mode answers and find Google and ChatGPT brand and domain mentions. | [npm](https://www.npmjs.com/package/@openanysi/ai-search-visibility-mcp) |
| [Meta Ad Library MCP Server](packages/ad-creative-research-mcp) | Search Meta Ad Library and Google Ads Transparency ads, inspect creatives and get Meta video ad transcripts. | [npm](https://www.npmjs.com/package/@openanysi/ad-creative-research-mcp) |
| [Website Audit MCP Server](packages/website-quality-audit-mcp) | List sitemap URLs, inspect pages and run Lighthouse audits. | [npm](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp) |
| [SERP MCP Server](packages/serp-result-research-mcp) | Search organic, Brave and video results pages and read available result features. | [npm](https://www.npmjs.com/package/@openanysi/serp-result-research-mcp) |

### Companies, Contacts & Work

| MCP server | What it does | Package |
| --- | --- | --- |
| [B2B Lead Generation MCP Server](packages/b2b-prospect-research-mcp) | Discover companies, enrich company domains and find decision-maker emails for B2B prospecting. | [npm](https://www.npmjs.com/package/@openanysi/b2b-prospect-research-mcp) |
| [China Company Risk MCP Server](packages/china-company-risk-mcp) | Scan Chinese companies for risk and read business exceptions, administrative penalties and case filings. | [npm](https://www.npmjs.com/package/@openanysi/china-company-risk-mcp) |
| [Google Maps MCP Server](packages/google-maps-business-research-mcp) | Search Google Maps business listings and read place details for local-market research. | [npm](https://www.npmjs.com/package/@openanysi/google-maps-business-research-mcp) |
| [LinkedIn MCP Server](packages/linkedin-research-mcp) | Search LinkedIn companies and read public company profiles and posts. | [npm](https://www.npmjs.com/package/@openanysi/linkedin-research-mcp) |
| [Hiring Signals MCP Server](packages/hiring-signal-research-mcp) | Search job postings and read company events as hiring and business-change signals. | [npm](https://www.npmjs.com/package/@openanysi/hiring-signal-research-mcp) |
| [Remote Jobs MCP Server](packages/remote-job-research-mcp) | Search public RemoteOK and We Work Remotely job listings. | [npm](https://www.npmjs.com/package/@openanysi/remote-job-research-mcp) |
| [China Tender MCP Server](packages/china-tender-bid-mcp) | Look up Chinese tender participants and company tender or award records. | [npm](https://www.npmjs.com/package/@openanysi/china-tender-bid-mcp) |
| [Startup Acquisition MCP Server](packages/startup-acquisition-research-mcp) | Search businesses for sale and read acquisition listing details. | [npm](https://www.npmjs.com/package/@openanysi/startup-acquisition-research-mcp) |
| [Crowdfunding MCP Server](packages/crowdfunding-project-research-mcp) | Search crowdfunding projects and list campaign updates. | [npm](https://www.npmjs.com/package/@openanysi/crowdfunding-project-research-mcp) |
| [Email Verification MCP Server](packages/contact-hygiene-mcp) | Verify email addresses, flag disposable emails and validate phone-number formats. | [npm](https://www.npmjs.com/package/@openanysi/contact-hygiene-mcp) |
| [Company Registry MCP Server](packages/company-registry-filings-mcp) | Find registered companies and read company records and filing metadata. | [npm](https://www.npmjs.com/package/@openanysi/company-registry-filings-mcp) |
| [China Legal MCP Server](packages/china-legal-research-mcp) | Search Chinese laws and similar court cases with jurisdiction and source context. | [npm](https://www.npmjs.com/package/@openanysi/china-legal-research-mcp) |
| [Events & Conferences MCP Server](packages/event-conference-research-mcp) | Search conferences and public events and read event details for attendance planning. | [npm](https://www.npmjs.com/package/@openanysi/event-conference-research-mcp) |
| [Startup Funding MCP Server](packages/vc-startup-funding-research-mcp) | Search startup funding rounds and read company funding histories and round investors. | [npm](https://www.npmjs.com/package/@openanysi/vc-startup-funding-research-mcp) |

### Finance, Economics & Crypto

| MCP server | What it does | Package |
| --- | --- | --- |
| [Stock Fundamentals MCP Server](packages/stock-fundamentals-research-mcp) | Read company facts, income statements, balance sheets and institutional, beneficial and insider ownership. | [npm](https://www.npmjs.com/package/@openanysi/stock-fundamentals-research-mcp) |
| [Economic Data MCP Server](packages/macro-economic-research-mcp) | Search economic data series and read observations and vintage dates with unit context. | [npm](https://www.npmjs.com/package/@openanysi/macro-economic-research-mcp) |
| [US Stock Catalysts MCP Server](packages/us-market-catalyst-research-mcp) | List US stock analyst rating changes, merger and FDA events and unusual options activity. | [npm](https://www.npmjs.com/package/@openanysi/us-market-catalyst-research-mcp) |
| [Crypto Market Data MCP Server](packages/crypto-market-research-mcp) | List coin markets, read coin metadata and fetch historical price charts. | [npm](https://www.npmjs.com/package/@openanysi/crypto-market-research-mcp) |
| [DEX MCP Server](packages/dex-liquidity-research-mcp) | Search DEX pairs and new pools and read available liquidity and volume data. | [npm](https://www.npmjs.com/package/@openanysi/dex-liquidity-research-mcp) |
| [Solana Token Risk MCP Server](packages/solana-token-risk-research-mcp) | Read Solana token-security flags and token risk reports. | [npm](https://www.npmjs.com/package/@openanysi/solana-token-risk-research-mcp) |
| [NFT MCP Server](packages/nft-collection-research-mcp) | Read NFT metadata, list a contract's NFTs and look up collection owners. | [npm](https://www.npmjs.com/package/@openanysi/nft-collection-research-mcp) |
| [Prediction Markets MCP Server](packages/prediction-market-research-mcp) | List prediction-market events and read market prices and order books. | [npm](https://www.npmjs.com/package/@openanysi/prediction-market-research-mcp) |
| [Hyperliquid MCP Server](packages/hyperliquid-perps-research-mcp) | Read Hyperliquid perpetual-market metadata, candles and historical funding rates. | [npm](https://www.npmjs.com/package/@openanysi/hyperliquid-perps-research-mcp) |
| [Blockchain Address MCP Server](packages/blockchain-address-research-mcp) | Read blockchain address details, transaction lists and token balances. | [npm](https://www.npmjs.com/package/@openanysi/blockchain-address-research-mcp) |
| [DeFi MCP Server](packages/defi-protocol-research-mcp) | List DeFi protocols and read protocol metadata and TVL observations. | [npm](https://www.npmjs.com/package/@openanysi/defi-protocol-research-mcp) |

### Travel, Property & Transport

| MCP server | What it does | Package |
| --- | --- | --- |
| [Tripadvisor MCP Server](packages/tripadvisor-travel-research-mcp) | Search Tripadvisor places and read place details and reviews for destination research. | [npm](https://www.npmjs.com/package/@openanysi/tripadvisor-travel-research-mcp) |
| [Airbnb MCP Server](packages/airbnb-listing-research-mcp) | Search Airbnb stays for the travel criteria you supply. | [npm](https://www.npmjs.com/package/@openanysi/airbnb-listing-research-mcp) |
| [Zillow MCP Server](packages/zillow-property-research-mcp) | Search Zillow property listings and read property details. | [npm](https://www.npmjs.com/package/@openanysi/zillow-property-research-mcp) |
| [Google Flights MCP Server](packages/flight-fare-research-mcp) | Search Google Flights itineraries and fare quotes for routes and dates you supply. | [npm](https://www.npmjs.com/package/@openanysi/flight-fare-research-mcp) |
| [Flight Status MCP Server](packages/airport-flight-status-research-mcp) | List an airline's airborne flights and read airport flight boards. | [npm](https://www.npmjs.com/package/@openanysi/airport-flight-status-research-mcp) |
| [EV Charging MCP Server](packages/ev-charging-location-mcp) | Find EV charging stations near a location and read station details. | [npm](https://www.npmjs.com/package/@openanysi/ev-charging-location-mcp) |
| [Commercial Real Estate MCP Server](packages/commercial-property-research-mcp) | Search commercial property listings and read listing details for criteria you supply. | [npm](https://www.npmjs.com/package/@openanysi/commercial-property-research-mcp) |
| [Eurostar MCP Server](packages/eurostar-fare-research-mcp) | Search Eurostar journeys and fare quotes for travel criteria you supply. | [npm](https://www.npmjs.com/package/@openanysi/eurostar-fare-research-mcp) |
| [Vessel Tracking MCP Server](packages/vessel-tracking-research-mcp) | Search vessels and read vessel profiles, positions and port information. | [npm](https://www.npmjs.com/package/@openanysi/vessel-tracking-research-mcp) |
| [Weather MCP Server](packages/weather-location-research-mcp) | Get location-based weather forecasts, including US hourly forecasts. | [npm](https://www.npmjs.com/package/@openanysi/weather-location-research-mcp) |
| [Used Car MCP Server](packages/vehicle-research-mcp) | Search used-car listings, decode VINs and search auto-parts catalogues. | [npm](https://www.npmjs.com/package/@openanysi/vehicle-research-mcp) |

### Developer Tools & Infrastructure

| MCP server | What it does | Package |
| --- | --- | --- |
| [Dependency Risk MCP Server](packages/dependency-risk-research-mcp) | Read package metadata and releases and query known vulnerability records for dependency risk reviews. | [npm](https://www.npmjs.com/package/@openanysi/dependency-risk-research-mcp) |
| [Docker Hub MCP Server](packages/docker-image-research-mcp) | Search Docker Hub images and list image tags and repository metadata. | [npm](https://www.npmjs.com/package/@openanysi/docker-image-research-mcp) |
| [GitHub Trending MCP Server](packages/github-repository-research-mcp) | Read public GitHub repositories, trending lists and a known user's repositories. | [npm](https://www.npmjs.com/package/@openanysi/github-repository-research-mcp) |
| [Hugging Face MCP Server](packages/huggingface-model-research-mcp) | Search Hugging Face models and read model and dataset metadata. | [npm](https://www.npmjs.com/package/@openanysi/huggingface-model-research-mcp) |
| [Stack Overflow MCP Server](packages/stackoverflow-question-research-mcp) | Search Stack Overflow questions by tag for technical problem research. | [npm](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp) |
| [GPU Price MCP Server](packages/gpu-rental-price-research-mcp) | Read GPU rental-price snapshots and historical series for compute-budget research. | [npm](https://www.npmjs.com/package/@openanysi/gpu-rental-price-research-mcp) |
| [IP Lookup MCP Server](packages/ip-network-intelligence-mcp) | Look up public IP and ASN records and parse User-Agent strings. | [npm](https://www.npmjs.com/package/@openanysi/ip-network-intelligence-mcp) |
| [Web Scraping MCP Server](packages/web-content-extraction-mcp) | Fetch web pages and extract page content for client-side research. | [npm](https://www.npmjs.com/package/@openanysi/web-content-extraction-mcp) |

### Science, Education & Reference Data

| MCP server | What it does | Package |
| --- | --- | --- |
| [Academic Paper MCP Server](packages/academic-paper-research-mcp) | Search arXiv and scholarly papers, read references, citations, public peer reviews and research-data records. | [npm](https://www.npmjs.com/package/@openanysi/academic-paper-research-mcp) |
| [Kaggle MCP Server](packages/kaggle-dataset-research-mcp) | Search Kaggle datasets and read dataset metadata and descriptions. | [npm](https://www.npmjs.com/package/@openanysi/kaggle-dataset-research-mcp) |
| [Biodiversity MCP Server](packages/biodiversity-observation-research-mcp) | Search biodiversity occurrence records and read species media and individual observations. | [npm](https://www.npmjs.com/package/@openanysi/biodiversity-observation-research-mcp) |
| [Wikipedia MCP Server](packages/wikipedia-source-research-mcp) | Search Wikipedia articles and read articles and external reference links. | [npm](https://www.npmjs.com/package/@openanysi/wikipedia-source-research-mcp) |
| [University MCP Server](packages/university-directory-research-mcp) | Search university directory records and read ranking information. | [npm](https://www.npmjs.com/package/@openanysi/university-directory-research-mcp) |
| [Online Courses MCP Server](packages/course-catalog-research-mcp) | Search public course catalogues and read Coursera and Udemy course details. | [npm](https://www.npmjs.com/package/@openanysi/course-catalog-research-mcp) |
| [Book Metadata MCP Server](packages/book-metadata-research-mcp) | Search books, look up an ISBN and read edition metadata from public catalogues. | [npm](https://www.npmjs.com/package/@openanysi/book-metadata-research-mcp) |
| [Energy Data MCP Server](packages/energy-data-research-mcp) | Read regional electricity demand, day-ahead prices and carbon-intensity data. | [npm](https://www.npmjs.com/package/@openanysi/energy-data-research-mcp) |
| [News Search MCP Server](packages/news-source-research-mcp) | Search news results and read RSS feeds for evidence-based briefs. | [npm](https://www.npmjs.com/package/@openanysi/news-source-research-mcp) |
| [Wayback Machine MCP Server](packages/web-archive-research-mcp) | List archived snapshots, find the nearest capture to a date and read archived page content. | [npm](https://www.npmjs.com/package/@openanysi/web-archive-research-mcp) |

### Media, Food & Hobbies

| MCP server | What it does | Package |
| --- | --- | --- |
| [3D Print MCP Server](packages/3d-print-model-research-mcp) | Look up Thingiverse and MakerWorld model metadata and search real print examples. | [npm](https://www.npmjs.com/package/@openanysi/3d-print-model-research-mcp) |
| [Steam & Game Reviews MCP Server](packages/game-critic-research-mcp) | Read Steam game metadata and regional prices plus critic scores and professional reviews. | [npm](https://www.npmjs.com/package/@openanysi/game-critic-research-mcp) |
| [Movie & Streaming Availability MCP Server](packages/movie-streaming-research-mcp) | Look up where a title streams by region, list new streaming offers and read IMDb title data. | [npm](https://www.npmjs.com/package/@openanysi/movie-streaming-research-mcp) |
| [Music Credits MCP Server](packages/music-credit-research-mcp) | Look up music recordings and master versions with available artist credits. | [npm](https://www.npmjs.com/package/@openanysi/music-credit-research-mcp) |
| [Recipe MCP Server](packages/recipe-search-mcp) | Search recipes and read ingredients and cooking instructions. | [npm](https://www.npmjs.com/package/@openanysi/recipe-search-mcp) |
| [Football MCP Server](packages/football-match-research-mcp) | Read league fixtures, team matches and available team or match statistics. | [npm](https://www.npmjs.com/package/@openanysi/football-match-research-mcp) |
| [Chess MCP Server](packages/chess-game-research-mcp) | Read chess player records, games with PGN data and tournaments. | [npm](https://www.npmjs.com/package/@openanysi/chess-game-research-mcp) |
| [Restaurant MCP Server](packages/restaurant-review-research-mcp) | Search restaurants and read review samples and reservation availability. | [npm](https://www.npmjs.com/package/@openanysi/restaurant-review-research-mcp) |
| [Spotify Podcast MCP Server](packages/spotify-podcast-research-mcp) | Search Spotify and read podcast show and episode metadata. | [npm](https://www.npmjs.com/package/@openanysi/spotify-podcast-research-mcp) |

## Why Just MCPs?

- **One API key, pay-per-request**: Connect Claude Desktop, Cursor, Windsurf, Cline, Codex, Claude Code, or any standard local `stdio` MCP client using a single `OPENANY_API_KEY`; each package documents its actual input and access boundaries.
- **Focused, atomic data tools**: Each package under `packages/` is an independently versioned npm package (`@openanysi/<slug>`) scoped to one clear research domain, keeping tool lists focused and easy to inspect.
- **Free keyless utilities in every server**: Inspect live schemas and per-call pricing (`get_tool_info`), load built-in Chinese/English workflow guides (`get_workflow`), and discover broader capabilities (`search_openany_capabilities`) before spending anything.
- **Tool-specific fallback & budget controls**: Where supported, tools expose compatible fallback after confirmed safe, uncharged failures and spending limits such as `max_total_cost_usd` or `max_cost_usd`. Check the selected tool's schema for its controls.
- **Keep analysis & export in your client**: Data tools return raw, source-backed records while your own LLM/agent controls pagination, synthesis, writing, and local Markdown/CSV exports.

## Example Prompts

Once a server is connected, ask your agent in plain language:

- "Search TikTok videos about standing desks and summarize what viewers say in the top comments." (`tiktok-content-research-mcp`)
- "Find Airbnb stays for two guests in Lisbon next month and compare the results." (`airbnb-listing-research-mcp`)
- "Show Hyperliquid perpetual funding history for BTC and the latest candles." (`hyperliquid-perps-research-mcp`)
- "Pull App Store and Google Play review samples for this app and group the complaints." (`app-review-research-mcp`)
- "Search Reddit and Hacker News for pain points people report about invoicing tools." (`reddit-hn-painpoint-mcp`)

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

[OpenAny, The B2A Gateway](https://openany.si/) connects AI agents to models, data APIs, and tools with one key and one shared balance. Connect via MCP or REST. Pay per use, no subscriptions. Looking for capabilities beyond the servers listed here? Connect the general [OpenAny MCP](https://mcp.openany.si/) or run `search_openany_capabilities` in any server.

## License

[Apache-2.0](LICENSE)

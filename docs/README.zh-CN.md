# Just MCPs — OpenAny 垂直领域 MCP 服务集合

面向内容、电商、企业、金融、科研与技术场景的轻量级本地 `stdio` [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) 服务集合，由 [OpenAny](https://openany.si/) 提供支持。从目录选择独立 npm 包安装；私有 workspace 根包用于仓库开发。

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)
[![OpenAny](https://img.shields.io/badge/powered%20by-OpenAny-orange.svg)](https://openany.si/)

[English](../README.md) | 简体中文

## 目录

- [核心特性](#核心特性)
- [MCP 服务目录](#mcp-服务目录)
- [新增发布的 npm 包](#新增发布的-npm-包)
- [快速开始](#快速开始)
- [架构与安全边界](#架构与安全边界)
- [本地开发](#本地开发)
- [关于 OpenAny](#关于-openany)
- [许可证](#许可证)

## 核心特性

- **单 Key 按次付费**：一个 `OPENANY_API_KEY` 即可接入 Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code 及任意标准本地 `stdio` MCP 客户端，各包说明实际输入和访问边界。
- **聚焦原子数据工具**：`packages/` 下每个子包都是独立版本管理的 npm 包（`@openanysi/<slug>`），聚焦单一垂直研究领域，工具范围聚焦，便于查看与选择。
- **内置 3 个免费无 Key 辅助工具**：每个服务均支持免费查询实时参数与报价（`get_tool_info`）、按需加载中英双语工作流指南（`get_workflow`）以及发现更多 OpenAny 能力（`search_openany_capabilities`）。
- **按工具提供 Fallback 与预算控制**：支持的工具可在确认安全且未扣费失败后使用兼容备选路由，并提供 `max_total_cost_usd` 或 `max_cost_usd` 等费用控制。具体开关和限制以所选工具的 Schema 为准。
- **分析与导出留在客户端**：数据工具返回带来源的原始样本，翻页决策、综合分析、文案撰写与本地 Markdown/CSV 导出完全由你自己的 LLM 与客户端控制。

## MCP 服务目录

已有 88 个服务发布到 npm。各包独立维护版本和文档，npm 链接可查看当前版本。工具数包含 3 个免费辅助工具：`get_tool_info`、`get_workflow` 和 `search_openany_capabilities`。

### 内容与社交研究

| npm 包名 | 工具数 | 能力范围 | 文档 |
| --- | :---: | --- | --- |
| [`@openanysi/xiaohongshu-research-mcp`](https://www.npmjs.com/package/@openanysi/xiaohongshu-research-mcp) | 6 | 免 Cookie 小红书关键词笔记搜索、笔记详情与头部评论样本，内置双语研究指南 | [EN](../packages/xiaohongshu-research-mcp/README.md) · [中文](../packages/xiaohongshu-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/bilibili-creator-research-mcp`](https://www.npmjs.com/package/@openanysi/bilibili-creator-research-mcp) | 8 | B 站 UP 主资料、关系统计、投稿列表、视频详情与视频评论研究 | [EN](../packages/bilibili-creator-research-mcp/README.md) · [中文](../packages/bilibili-creator-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/reddit-hn-painpoint-mcp`](https://www.npmjs.com/package/@openanysi/reddit-hn-painpoint-mcp) | 7 | Reddit 与 Hacker News 讨论检索及评论读取，用于用户痛点与产品机会挖掘 | [EN](../packages/reddit-hn-painpoint-mcp/README.md) · [中文](../packages/reddit-hn-painpoint-mcp/docs/README.zh-CN.md) |
| [`@openanysi/youtube-content-research-mcp`](https://www.npmjs.com/package/@openanysi/youtube-content-research-mcp) | 6 | 选题、频道与视频评论研究 | [EN](../packages/youtube-content-research-mcp/README.md) · [中文](../packages/youtube-content-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/douyin-content-research-mcp`](https://www.npmjs.com/package/@openanysi/douyin-content-research-mcp) | 6 | 抖音视频、选题及受众反馈研究 | [EN](../packages/douyin-content-research-mcp/README.md) · [中文](../packages/douyin-content-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/instagram-content-research-mcp`](https://www.npmjs.com/package/@openanysi/instagram-content-research-mcp) | 6 | Instagram 账号、帖子与 Reels 研究 | [EN](../packages/instagram-content-research-mcp/README.md) · [中文](../packages/instagram-content-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/x-social-research-mcp`](https://www.npmjs.com/package/@openanysi/x-social-research-mcp) | 6 | X 话题、帖子与公开账号研究 | [EN](../packages/x-social-research-mcp/README.md) · [中文](../packages/x-social-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/weibo-topic-research-mcp`](https://www.npmjs.com/package/@openanysi/weibo-topic-research-mcp) | 6 | 微博话题与评论样本研究 | [EN](../packages/weibo-topic-research-mcp/README.md) · [中文](../packages/weibo-topic-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/zhihu-answer-research-mcp`](https://www.npmjs.com/package/@openanysi/zhihu-answer-research-mcp) | 6 | 知乎问题、回答与用户诉求研究 | [EN](../packages/zhihu-answer-research-mcp/README.md) · [中文](../packages/zhihu-answer-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/wechat-article-research-mcp`](https://www.npmjs.com/package/@openanysi/wechat-article-research-mcp) | 6 | 公众号文章与议题研究 | [EN](../packages/wechat-article-research-mcp/README.md) · [中文](../packages/wechat-article-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/tiktok-content-research-mcp`](https://www.npmjs.com/package/@openanysi/tiktok-content-research-mcp) | 5 | 国际 TikTok 关键词视频搜索与指定视频评论样本调研 | [EN](../packages/tiktok-content-research-mcp/README.md) · [中文](../packages/tiktok-content-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/telegram-channel-research-mcp`](https://www.npmjs.com/package/@openanysi/telegram-channel-research-mcp) | 6 | 已知 Telegram 公开频道资料、帖子列表和指定帖子调研 | [EN](../packages/telegram-channel-research-mcp/README.md) · [中文](../packages/telegram-channel-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/threads-conversation-research-mcp`](https://www.npmjs.com/package/@openanysi/threads-conversation-research-mcp) | 6 | Threads 帖子与讨论样本研究 | [EN](../packages/threads-conversation-research-mcp/README.md) · [中文](../packages/threads-conversation-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/bluesky-community-research-mcp`](https://www.npmjs.com/package/@openanysi/bluesky-community-research-mcp) | 6 | 已知 Bluesky 账号与公开帖子研究 | [EN](../packages/bluesky-community-research-mcp/README.md) · [中文](../packages/bluesky-community-research-mcp/docs/README.zh-CN.md) |

### 电商、寻源与评论

| npm 包名 | 工具数 | 能力范围 | 文档 |
| --- | :---: | --- | --- |
| [`@openanysi/tiktok-shop-research-mcp`](https://www.npmjs.com/package/@openanysi/tiktok-shop-research-mcp) | 8 | TikTok Shop 商品搜索、详情、买家评论，以及已知达人公开资料与橱窗研究 | [EN](../packages/tiktok-shop-research-mcp/README.md) · [中文](../packages/tiktok-shop-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/amazon-review-research-mcp`](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp) | 6 | Amazon 商品详情、可筛选普通评论样本与平台精选评论研究（支持 URL/ASIN） | [EN](../packages/amazon-review-research-mcp/README.md) · [中文](../packages/amazon-review-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/1688-sourcing-research-mcp`](https://www.npmjs.com/package/@openanysi/1688-sourcing-research-mcp) | 6 | 1688 商品、工厂和采购线索比较 | [EN](../packages/1688-sourcing-research-mcp/README.md) · [中文](../packages/1688-sourcing-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/taobao-product-research-mcp`](https://www.npmjs.com/package/@openanysi/taobao-product-research-mcp) | 6 | 淘宝天猫商品与评论研究 | [EN](../packages/taobao-product-research-mcp/README.md) · [中文](../packages/taobao-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/app-review-research-mcp`](https://www.npmjs.com/package/@openanysi/app-review-research-mcp) | 6 | 发现 Apple App Store 应用，分别读取 App Store 与 Google Play 评论样本。 | [EN](../packages/app-review-research-mcp/README.md) · [中文](../packages/app-review-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/aliexpress-product-research-mcp`](https://www.npmjs.com/package/@openanysi/aliexpress-product-research-mcp) | 5 | AliExpress 商品搜索与商品资料比较 | [EN](../packages/aliexpress-product-research-mcp/README.md) · [中文](../packages/aliexpress-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/walmart-product-research-mcp`](https://www.npmjs.com/package/@openanysi/walmart-product-research-mcp) | 5 | Walmart 商品搜索与商品资料比较 | [EN](../packages/walmart-product-research-mcp/README.md) · [中文](../packages/walmart-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/shopify-store-research-mcp`](https://www.npmjs.com/package/@openanysi/shopify-store-research-mcp) | 4 | 已知 Shopify 店铺公开商品目录研究 | [EN](../packages/shopify-store-research-mcp/README.md) · [中文](../packages/shopify-store-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/google-shopping-research-mcp`](https://www.npmjs.com/package/@openanysi/google-shopping-research-mcp) | 4 | Google Shopping 商品报价研究 | [EN](../packages/google-shopping-research-mcp/README.md) · [中文](../packages/google-shopping-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/home-improvement-product-research-mcp`](https://www.npmjs.com/package/@openanysi/home-improvement-product-research-mcp) | 5 | 家装和家具商品规格比较 | [EN](../packages/home-improvement-product-research-mcp/README.md) · [中文](../packages/home-improvement-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/import-supply-chain-research-mcp`](https://www.npmjs.com/package/@openanysi/import-supply-chain-research-mcp) | 5 | 进口商、供应商及公开提单线索研究 | [EN](../packages/import-supply-chain-research-mcp/README.md) · [中文](../packages/import-supply-chain-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/consumer-electronics-research-mcp`](https://www.npmjs.com/package/@openanysi/consumer-electronics-research-mcp) | 5 | 手机规格、型号与配置比较 | [EN](../packages/consumer-electronics-research-mcp/README.md) · [中文](../packages/consumer-electronics-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/pc-component-research-mcp`](https://www.npmjs.com/package/@openanysi/pc-component-research-mcp) | 5 | 电脑配件规格与公开组合比较 | [EN](../packages/pc-component-research-mcp/README.md) · [中文](../packages/pc-component-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/electronic-component-sourcing-mcp`](https://www.npmjs.com/package/@openanysi/electronic-component-sourcing-mcp) | 5 | 搜索电子元件目录并读取分销商零件详情，辅助 BOM 寻源。 | [EN](../packages/electronic-component-sourcing-mcp/README.md) · [中文](../packages/electronic-component-sourcing-mcp/docs/README.zh-CN.md) |
| [`@openanysi/collectibles-price-research-mcp`](https://www.npmjs.com/package/@openanysi/collectibles-price-research-mcp) | 6 | 游戏收藏品和卡牌价格资料比较 | [EN](../packages/collectibles-price-research-mcp/README.md) · [中文](../packages/collectibles-price-research-mcp/docs/README.zh-CN.md) |

### SEO、GEO 与网站质量

| npm 包名 | 工具数 | 能力范围 | 文档 |
| --- | :---: | --- | --- |
| [`@openanysi/competitor-seo-research-mcp`](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp) | 6 | 域名排名关键词样本、外链摘要与关键词指标查询 | [EN](../packages/competitor-seo-research-mcp/README.md) · [中文](../packages/competitor-seo-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/ai-search-visibility-mcp`](https://www.npmjs.com/package/@openanysi/ai-search-visibility-mcp) | 7 | Google AI Overview、Google AI Mode 答案与索引 Google/ChatGPT 品牌及域名提及检索 | [EN](../packages/ai-search-visibility-mcp/README.md) · [中文](../packages/ai-search-visibility-mcp/docs/README.zh-CN.md) |
| [`@openanysi/ad-creative-research-mcp`](https://www.npmjs.com/package/@openanysi/ad-creative-research-mcp) | 7 | Meta 广告库搜索、创意详情、视频语音转录与 Google 广告主公开广告列表 | [EN](../packages/ad-creative-research-mcp/README.md) · [中文](../packages/ad-creative-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/website-quality-audit-mcp`](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp) | 6 | 发现站点地图 URL，读取单页技术检查与 Lighthouse 审计数据。 | [EN](../packages/website-quality-audit-mcp/README.md) · [中文](../packages/website-quality-audit-mcp/docs/README.zh-CN.md) |

### 企业、联系人与招聘

| npm 包名 | 工具数 | 能力范围 | 文档 |
| --- | :---: | --- | --- |
| [`@openanysi/b2b-prospect-research-mcp`](https://www.npmjs.com/package/@openanysi/b2b-prospect-research-mcp) | 7 | 目标公司发现、域名公司资料补全、域名邮箱检索与已知姓名工作邮箱查找 | [EN](../packages/b2b-prospect-research-mcp/README.md) · [中文](../packages/b2b-prospect-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/china-company-risk-mcp`](https://www.npmjs.com/package/@openanysi/china-company-risk-mcp) | 7 | 中国企业风险扫描、经营异常、行政处罚与立案信息核查 | [EN](../packages/china-company-risk-mcp/README.md) · [中文](../packages/china-company-risk-mcp/docs/README.zh-CN.md) |
| [`@openanysi/google-maps-business-research-mcp`](https://www.npmjs.com/package/@openanysi/google-maps-business-research-mcp) | 6 | 本地商家发现与公开商家资料研究 | [EN](../packages/google-maps-business-research-mcp/README.md) · [中文](../packages/google-maps-business-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/linkedin-research-mcp`](https://www.npmjs.com/package/@openanysi/linkedin-research-mcp) | 6 | LinkedIn 公司发现、公开公司资料与帖子调研 | [EN](../packages/linkedin-research-mcp/README.md) · [中文](../packages/linkedin-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/hiring-signal-research-mcp`](https://www.npmjs.com/package/@openanysi/hiring-signal-research-mcp) | 5 | 公司招聘与业务变化信号研究 | [EN](../packages/hiring-signal-research-mcp/README.md) · [中文](../packages/hiring-signal-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/remote-job-research-mcp`](https://www.npmjs.com/package/@openanysi/remote-job-research-mcp) | 5 | 远程岗位发现与求职清单整理 | [EN](../packages/remote-job-research-mcp/README.md) · [中文](../packages/remote-job-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/china-tender-bid-mcp`](https://www.npmjs.com/package/@openanysi/china-tender-bid-mcp) | 5 | 中国企业招投标参与主体与已知企业招采、中标记录调研 | [EN](../packages/china-tender-bid-mcp/README.md) · [中文](../packages/china-tender-bid-mcp/docs/README.zh-CN.md) |
| [`@openanysi/startup-acquisition-research-mcp`](https://www.npmjs.com/package/@openanysi/startup-acquisition-research-mcp) | 5 | 待售网站与企业挂牌研究 | [EN](../packages/startup-acquisition-research-mcp/README.md) · [中文](../packages/startup-acquisition-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/crowdfunding-project-research-mcp`](https://www.npmjs.com/package/@openanysi/crowdfunding-project-research-mcp) | 5 | 众筹项目、品类与项目进展研究 | [EN](../packages/crowdfunding-project-research-mcp/README.md) · [中文](../packages/crowdfunding-project-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/contact-hygiene-mcp`](https://www.npmjs.com/package/@openanysi/contact-hygiene-mcp) | 6 | 核查给定邮箱、一次性邮箱标记与电话号码格式。 | [EN](../packages/contact-hygiene-mcp/README.md) · [中文](../packages/contact-hygiene-mcp/docs/README.zh-CN.md) |
| [`@openanysi/company-registry-filings-mcp`](https://www.npmjs.com/package/@openanysi/company-registry-filings-mcp) | 7 | 确认注册企业身份，读取企业记录与申报文件元数据。 | [EN](../packages/company-registry-filings-mcp/README.md) · [中文](../packages/company-registry-filings-mcp/docs/README.zh-CN.md) |

### 金融、经济与加密市场

| npm 包名 | 工具数 | 能力范围 | 文档 |
| --- | :---: | --- | --- |
| [`@openanysi/stock-fundamentals-research-mcp`](https://www.npmjs.com/package/@openanysi/stock-fundamentals-research-mcp) | 9 | 股票公司基本面、财务报表与机构披露持仓调研 | [EN](../packages/stock-fundamentals-research-mcp/README.md) · [中文](../packages/stock-fundamentals-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/macro-economic-research-mcp`](https://www.npmjs.com/package/@openanysi/macro-economic-research-mcp) | 6 | 宏观序列发现、观测值与数据版本比较 | [EN](../packages/macro-economic-research-mcp/README.md) · [中文](../packages/macro-economic-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/us-market-catalyst-research-mcp`](https://www.npmjs.com/package/@openanysi/us-market-catalyst-research-mcp) | 7 | 美股评级变化、并购、FDA 事件与异动期权数据调研 | [EN](../packages/us-market-catalyst-research-mcp/README.md) · [中文](../packages/us-market-catalyst-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/crypto-market-research-mcp`](https://www.npmjs.com/package/@openanysi/crypto-market-research-mcp) | 6 | 加密资产行情与市场数据比较 | [EN](../packages/crypto-market-research-mcp/README.md) · [中文](../packages/crypto-market-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/dex-liquidity-research-mcp`](https://www.npmjs.com/package/@openanysi/dex-liquidity-research-mcp) | 6 | DEX 交易对、池子与流动性比较 | [EN](../packages/dex-liquidity-research-mcp/README.md) · [中文](../packages/dex-liquidity-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/solana-token-risk-research-mcp`](https://www.npmjs.com/package/@openanysi/solana-token-risk-research-mcp) | 5 | Solana 代币公开风险指标与报告核查 | [EN](../packages/solana-token-risk-research-mcp/README.md) · [中文](../packages/solana-token-risk-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/nft-collection-research-mcp`](https://www.npmjs.com/package/@openanysi/nft-collection-research-mcp) | 6 | NFT 元数据、集合与持有者记录研究 | [EN](../packages/nft-collection-research-mcp/README.md) · [中文](../packages/nft-collection-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/prediction-market-research-mcp`](https://www.npmjs.com/package/@openanysi/prediction-market-research-mcp) | 6 | 预测市场事件、报价与公开订单簿研究 | [EN](../packages/prediction-market-research-mcp/README.md) · [中文](../packages/prediction-market-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/hyperliquid-perps-research-mcp`](https://www.npmjs.com/package/@openanysi/hyperliquid-perps-research-mcp) | 6 | Hyperliquid 永续市场元数据、K 线与资金费率研究 | [EN](../packages/hyperliquid-perps-research-mcp/README.md) · [中文](../packages/hyperliquid-perps-research-mcp/docs/README.zh-CN.md) |

### 出行、房产与交通

| npm 包名 | 工具数 | 能力范围 | 文档 |
| --- | :---: | --- | --- |
| [`@openanysi/tripadvisor-travel-research-mcp`](https://www.npmjs.com/package/@openanysi/tripadvisor-travel-research-mcp) | 6 | 目的地、景点与旅行评价研究 | [EN](../packages/tripadvisor-travel-research-mcp/README.md) · [中文](../packages/tripadvisor-travel-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/airbnb-listing-research-mcp`](https://www.npmjs.com/package/@openanysi/airbnb-listing-research-mcp) | 4 | Airbnb 房源搜索与入住条件比较 | [EN](../packages/airbnb-listing-research-mcp/README.md) · [中文](../packages/airbnb-listing-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/zillow-property-research-mcp`](https://www.npmjs.com/package/@openanysi/zillow-property-research-mcp) | 5 | 美国住宅挂牌与房源资料研究 | [EN](../packages/zillow-property-research-mcp/README.md) · [中文](../packages/zillow-property-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/flight-fare-research-mcp`](https://www.npmjs.com/package/@openanysi/flight-fare-research-mcp) | 4 | 指定航线与日期的 Google Flights 行程和报价调研 | [EN](../packages/flight-fare-research-mcp/README.md) · [中文](../packages/flight-fare-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/airport-flight-status-research-mcp`](https://www.npmjs.com/package/@openanysi/airport-flight-status-research-mcp) | 5 | 航空公司在飞航班与机场航班板信息调研 | [EN](../packages/airport-flight-status-research-mcp/README.md) · [中文](../packages/airport-flight-status-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/ev-charging-location-mcp`](https://www.npmjs.com/package/@openanysi/ev-charging-location-mcp) | 6 | 充电站发现与站点资料比较 | [EN](../packages/ev-charging-location-mcp/README.md) · [中文](../packages/ev-charging-location-mcp/docs/README.zh-CN.md) |
| [`@openanysi/commercial-property-research-mcp`](https://www.npmjs.com/package/@openanysi/commercial-property-research-mcp) | 5 | 商业地产挂牌筛选与物业比较 | [EN](../packages/commercial-property-research-mcp/README.md) · [中文](../packages/commercial-property-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/eurostar-fare-research-mcp`](https://www.npmjs.com/package/@openanysi/eurostar-fare-research-mcp) | 4 | Eurostar 指定行程的列车与可用票价调研 | [EN](../packages/eurostar-fare-research-mcp/README.md) · [中文](../packages/eurostar-fare-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/vessel-tracking-research-mcp`](https://www.npmjs.com/package/@openanysi/vessel-tracking-research-mcp) | 6 | 船舶、港口与航迹样本研究 | [EN](../packages/vessel-tracking-research-mcp/README.md) · [中文](../packages/vessel-tracking-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/weather-location-research-mcp`](https://www.npmjs.com/package/@openanysi/weather-location-research-mcp) | 5 | 指定地点天气与气象资料研究 | [EN](../packages/weather-location-research-mcp/README.md) · [中文](../packages/weather-location-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/vehicle-research-mcp`](https://www.npmjs.com/package/@openanysi/vehicle-research-mcp) | 8 | 二手车挂牌比较、VIN 识别与配件目录查询 | [EN](../packages/vehicle-research-mcp/README.md) · [中文](../packages/vehicle-research-mcp/docs/README.zh-CN.md) |

### 开发工具与基础设施

| npm 包名 | 工具数 | 能力范围 | 文档 |
| --- | :---: | --- | --- |
| [`@openanysi/dependency-risk-research-mcp`](https://www.npmjs.com/package/@openanysi/dependency-risk-research-mcp) | 8 | 软件包元数据、版本与已知漏洞记录调研 | [EN](../packages/dependency-risk-research-mcp/README.md) · [中文](../packages/dependency-risk-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/docker-image-research-mcp`](https://www.npmjs.com/package/@openanysi/docker-image-research-mcp) | 6 | 容器镜像、标签与公开项目资料比较 | [EN](../packages/docker-image-research-mcp/README.md) · [中文](../packages/docker-image-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/github-repository-research-mcp`](https://www.npmjs.com/package/@openanysi/github-repository-research-mcp) | 6 | 公开仓库、趋势榜与用户仓库研究 | [EN](../packages/github-repository-research-mcp/README.md) · [中文](../packages/github-repository-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/huggingface-model-research-mcp`](https://www.npmjs.com/package/@openanysi/huggingface-model-research-mcp) | 6 | 模型卡、数据集与公开模型比较 | [EN](../packages/huggingface-model-research-mcp/README.md) · [中文](../packages/huggingface-model-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/stackoverflow-question-research-mcp`](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp) | 4 | 按标签搜索 Stack Overflow 问题并整理问题线索 | [EN](../packages/stackoverflow-question-research-mcp/README.md) · [中文](../packages/stackoverflow-question-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/gpu-rental-price-research-mcp`](https://www.npmjs.com/package/@openanysi/gpu-rental-price-research-mcp) | 5 | 读取 GPU 租赁价格快照与历史序列，辅助算力预算研究。 | [EN](../packages/gpu-rental-price-research-mcp/README.md) · [中文](../packages/gpu-rental-price-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/ip-network-intelligence-mcp`](https://www.npmjs.com/package/@openanysi/ip-network-intelligence-mcp) | 6 | 查询给定公共 IP 与 ASN 记录，并解析 User-Agent 字符串。 | [EN](../packages/ip-network-intelligence-mcp/README.md) · [中文](../packages/ip-network-intelligence-mcp/docs/README.zh-CN.md) |

### 科研、教育与参考资料

| npm 包名 | 工具数 | 能力范围 | 文档 |
| --- | :---: | --- | --- |
| [`@openanysi/academic-paper-research-mcp`](https://www.npmjs.com/package/@openanysi/academic-paper-research-mcp) | 12 | 论文发现、引用关系、公开审稿及研究数据与 DOI 元数据调研 | [EN](../packages/academic-paper-research-mcp/README.md) · [中文](../packages/academic-paper-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/kaggle-dataset-research-mcp`](https://www.npmjs.com/package/@openanysi/kaggle-dataset-research-mcp) | 5 | 数据集发现、数据卡与可用性研究 | [EN](../packages/kaggle-dataset-research-mcp/README.md) · [中文](../packages/kaggle-dataset-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/biodiversity-observation-research-mcp`](https://www.npmjs.com/package/@openanysi/biodiversity-observation-research-mcp) | 6 | 物种与生物多样性观察数据研究 | [EN](../packages/biodiversity-observation-research-mcp/README.md) · [中文](../packages/biodiversity-observation-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/wikipedia-source-research-mcp`](https://www.npmjs.com/package/@openanysi/wikipedia-source-research-mcp) | 6 | 百科条目、引用关系与背景研究 | [EN](../packages/wikipedia-source-research-mcp/README.md) · [中文](../packages/wikipedia-source-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/university-directory-research-mcp`](https://www.npmjs.com/package/@openanysi/university-directory-research-mcp) | 5 | 大学目录与排名资料研究 | [EN](../packages/university-directory-research-mcp/README.md) · [中文](../packages/university-directory-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/course-catalog-research-mcp`](https://www.npmjs.com/package/@openanysi/course-catalog-research-mcp) | 6 | 课程目录检索、课程详情与元数据比较 | [EN](../packages/course-catalog-research-mcp/README.md) · [中文](../packages/course-catalog-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/book-metadata-research-mcp`](https://www.npmjs.com/package/@openanysi/book-metadata-research-mcp) | 6 | 图书元数据、版本与公版目录检索 | [EN](../packages/book-metadata-research-mcp/README.md) · [中文](../packages/book-metadata-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/energy-data-research-mcp`](https://www.npmjs.com/package/@openanysi/energy-data-research-mcp) | 6 | 电力需求、日前价格与碳强度研究 | [EN](../packages/energy-data-research-mcp/README.md) · [中文](../packages/energy-data-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/news-source-research-mcp`](https://www.npmjs.com/package/@openanysi/news-source-research-mcp) | 5 | 新闻检索与来源对照研究 | [EN](../packages/news-source-research-mcp/README.md) · [中文](../packages/news-source-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/web-archive-research-mcp`](https://www.npmjs.com/package/@openanysi/web-archive-research-mcp) | 6 | 历史网页、快照与版本变化研究 | [EN](../packages/web-archive-research-mcp/README.md) · [中文](../packages/web-archive-research-mcp/docs/README.zh-CN.md) |

### 文娱、食谱与爱好

| npm 包名 | 工具数 | 能力范围 | 文档 |
| --- | :---: | --- | --- |
| [`@openanysi/3d-print-model-research-mcp`](https://www.npmjs.com/package/@openanysi/3d-print-model-research-mcp) | 6 | 3D 打印实物案例与已知模型元数据调研 | [EN](../packages/3d-print-model-research-mcp/README.md) · [中文](../packages/3d-print-model-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/game-critic-research-mcp`](https://www.npmjs.com/package/@openanysi/game-critic-research-mcp) | 6 | 游戏资料、区域价格与专业媒体评测调研 | [EN](../packages/game-critic-research-mcp/README.md) · [中文](../packages/game-critic-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/movie-streaming-research-mcp`](https://www.npmjs.com/package/@openanysi/movie-streaming-research-mcp) | 6 | 影视资料与地区播放平台研究 | [EN](../packages/movie-streaming-research-mcp/README.md) · [中文](../packages/movie-streaming-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/music-credit-research-mcp`](https://www.npmjs.com/package/@openanysi/music-credit-research-mcp) | 5 | 录音、唱片版本与音乐署名研究 | [EN](../packages/music-credit-research-mcp/README.md) · [中文](../packages/music-credit-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/recipe-search-mcp`](https://www.npmjs.com/package/@openanysi/recipe-search-mcp) | 5 | 食谱发现、食材和烹饪资料研究 | [EN](../packages/recipe-search-mcp/README.md) · [中文](../packages/recipe-search-mcp/docs/README.zh-CN.md) |
| [`@openanysi/football-match-research-mcp`](https://www.npmjs.com/package/@openanysi/football-match-research-mcp) | 5 | 足球赛程、球队与比赛资料研究 | [EN](../packages/football-match-research-mcp/README.md) · [中文](../packages/football-match-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/chess-game-research-mcp`](https://www.npmjs.com/package/@openanysi/chess-game-research-mcp) | 6 | 棋手、对局与 PGN 样本研究 | [EN](../packages/chess-game-research-mcp/README.md) · [中文](../packages/chess-game-research-mcp/docs/README.zh-CN.md) |

## 新增发布的 npm 包

以下包已发布到 npm，可以用 `npx -y @openanysi/<包名>` 直接运行。

| npm 包名 | 定位 | 文档 |
| --- | --- | --- |
| [`@openanysi/blockchain-address-research-mcp`](https://www.npmjs.com/package/@openanysi/blockchain-address-research-mcp) | 地址、交易与合约公开数据研究 | [EN](../packages/blockchain-address-research-mcp/README.md) · [中文](../packages/blockchain-address-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/china-legal-research-mcp`](https://www.npmjs.com/package/@openanysi/china-legal-research-mcp) | 中国法律条文与公开案例证据检索 | [EN](../packages/china-legal-research-mcp/README.md) · [中文](../packages/china-legal-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/defi-protocol-research-mcp`](https://www.npmjs.com/package/@openanysi/defi-protocol-research-mcp) | DeFi 协议与 TVL 资料研究 | [EN](../packages/defi-protocol-research-mcp/README.md) · [中文](../packages/defi-protocol-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/ebay-marketplace-research-mcp`](https://www.npmjs.com/package/@openanysi/ebay-marketplace-research-mcp) | eBay 商品、卖家与成交线索研究 | [EN](../packages/ebay-marketplace-research-mcp/README.md) · [中文](../packages/ebay-marketplace-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/etsy-product-research-mcp`](https://www.npmjs.com/package/@openanysi/etsy-product-research-mcp) | Etsy 商品搜索与详情比较 | [EN](../packages/etsy-product-research-mcp/README.md) · [中文](../packages/etsy-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/event-conference-research-mcp`](https://www.npmjs.com/package/@openanysi/event-conference-research-mcp) | 会议展会与活动发现研究 | [EN](../packages/event-conference-research-mcp/README.md) · [中文](../packages/event-conference-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/facebook-page-research-mcp`](https://www.npmjs.com/package/@openanysi/facebook-page-research-mcp) | Facebook 公开页面与内容研究 | [EN](../packages/facebook-page-research-mcp/README.md) · [中文](../packages/facebook-page-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/jd-product-research-mcp`](https://www.npmjs.com/package/@openanysi/jd-product-research-mcp) | 京东商品与评论样本研究 | [EN](../packages/jd-product-research-mcp/README.md) · [中文](../packages/jd-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/kuaishou-content-research-mcp`](https://www.npmjs.com/package/@openanysi/kuaishou-content-research-mcp) | 快手内容和公开账号比较 | [EN](../packages/kuaishou-content-research-mcp/README.md) · [中文](../packages/kuaishou-content-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/pinterest-content-research-mcp`](https://www.npmjs.com/package/@openanysi/pinterest-content-research-mcp) | Pinterest Pin 与视觉选题研究 | [EN](../packages/pinterest-content-research-mcp/README.md) · [中文](../packages/pinterest-content-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/restaurant-review-research-mcp`](https://www.npmjs.com/package/@openanysi/restaurant-review-research-mcp) | 餐厅发现和评价样本研究 | [EN](../packages/restaurant-review-research-mcp/README.md) · [中文](../packages/restaurant-review-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/serp-result-research-mcp`](https://www.npmjs.com/package/@openanysi/serp-result-research-mcp) | 搜索结果、页面与问答展示样本研究 | [EN](../packages/serp-result-research-mcp/README.md) · [中文](../packages/serp-result-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/shopee-product-research-mcp`](https://www.npmjs.com/package/@openanysi/shopee-product-research-mcp) | Shopee 站点商品与评论比较 | [EN](../packages/shopee-product-research-mcp/README.md) · [中文](../packages/shopee-product-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/spotify-podcast-research-mcp`](https://www.npmjs.com/package/@openanysi/spotify-podcast-research-mcp) | Spotify 搜索结果、已知播客节目与单集元数据调研 | [EN](../packages/spotify-podcast-research-mcp/README.md) · [中文](../packages/spotify-podcast-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/vc-startup-funding-research-mcp`](https://www.npmjs.com/package/@openanysi/vc-startup-funding-research-mcp) | 初创公司融资轮次搜索、已知公司融资历史及轮次投资人调研 | [EN](../packages/vc-startup-funding-research-mcp/README.md) · [中文](../packages/vc-startup-funding-research-mcp/docs/README.zh-CN.md) |
| [`@openanysi/web-content-extraction-mcp`](https://www.npmjs.com/package/@openanysi/web-content-extraction-mcp) | URL 正文和结构化网页信息读取 | [EN](../packages/web-content-extraction-mcp/README.md) · [中文](../packages/web-content-extraction-mcp/docs/README.zh-CN.md) |
| [`@openanysi/wechat-channels-creator-mcp`](https://www.npmjs.com/package/@openanysi/wechat-channels-creator-mcp) | 微信视频号视频与账号搜索、已知 finder 用户名账号资料调研 | [EN](../packages/wechat-channels-creator-mcp/README.md) · [中文](../packages/wechat-channels-creator-mcp/docs/README.zh-CN.md) |

## 快速开始

### 前置条件

- **Node.js 22+**
- 任意支持本地 `stdio` 的 MCP 客户端（**Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 等）
- 数据请求需要在 [OpenAny API Keys](https://openany.si/dashboard/?page=api-keys) 创建的 API Key（详见 [接入指南](https://openany.si/setup.md) 与 [用量与费用](https://openany.si/dashboard/?page=usage)）

### 配置客户端

支持 `mcpServers` 的客户端可添加以下 JSON；其他客户端可通过各自 MCP 设置注册相同命令、参数和环境变量：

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

### 验证可用性

- **无 Key 免费试用**：不配置 `env`，直接让客户端调用 `get_tool_info` 查看工具参数与实时报价、调用 `get_workflow` 加载中文或英文指南，或调用 `search_openany_capabilities` 探索更多能力。
- **带 Key 执行数据任务**：先通过 `get_tool_info` 查看所选数据工具，确认必填输入与价格，再授权执行明确范围的请求；费用控制使用该工具实际提供的参数。

## 架构与安全边界

- **统一公共运行时**：所有服务共享 [`@openanysi/openany-core`](https://www.npmjs.com/package/@openanysi/openany-core)，统一处理鉴权、契约读取、严格 JSON Schema 校验、单次请求执行与凭据脱敏。
- **未知状态不自动重放**：若请求超时或返回未知执行/计费状态，服务会完整保留 `request_id` 与恢复建议，绝不盲目重试造成重复扣费。
- **执行前检查契约**：运行时要求先通过 `get_tool_info` 查看所选数据工具，再执行请求。各包 README 说明实际输入、采样范围与数据边界。
- **本地连接与远程数据**：客户端通过本地 `stdio` 连接；数据请求及支持的输入会发送至 OpenAny。分析与写作使用客户端自己的模型。

## 本地开发

在仓库根目录安装共享依赖并运行全仓检查与测试：

```sh
npm install --ignore-scripts
npm run check
npm test
```

针对单个包运行检查或测试：

```sh
npm run check -w @openanysi/xiaohongshu-research-mcp
npm test -w @openanysi/xiaohongshu-research-mcp
```

## 关于 OpenAny

[OpenAny](https://openany.si/) 是 B2A（Business-to-Agent）网关，连接 AI Agent 与模型、数据 API 和工具。一个 API Key、一个共享余额，通过 MCP 或 REST 即可接入。按使用付费，无需月费订阅。

如果需要本仓库之外的能力，可接入通用 [OpenAny MCP](https://mcp.openany.si/) 或在任意服务中调用 `search_openany_capabilities`。

## 许可证

[Apache-2.0](../LICENSE)

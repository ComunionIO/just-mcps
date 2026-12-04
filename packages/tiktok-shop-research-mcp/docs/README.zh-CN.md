# tiktok-shop-research-mcp：TikTok Shop 商品、评论与达人橱窗研究 MCP

面向 TikTok Shop 商品搜索、详情、买家评论和达人公开橱窗的 MCP 服务，内置双语研究与视频脚本指南。适用于 Claude、Cursor 及其他 AI Agent。由 [OpenAny](https://openany.si/) 提供支持。

[![npm version](https://img.shields.io/npm/v/@openanysi/tiktok-shop-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/tiktok-shop-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概述

`@openanysi/tiktok-shop-research-mcp` 是由 [OpenAny](https://openany.si/) 提供支持的轻量 TikTok Shop 研究 MCP（Model Context Protocol）服务。可直接用于 **Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 及任何标准本地 `stdio` MCP 客户端。

只需一个 OpenAny API Key，无需 TikTok 登录或浏览器 Cookie，Agent 即可在支持的市场搜索 TikTok Shop 商品、查看单个商品详情与买家评论、研究已知账号的公开资料和 Shop 橱窗，并按照内置双语指南生成附来源的商品比较、购买顾虑分析、达人简报和原创推广视频脚本。

**适合与不适合的任务**

- **适合：** 在支持市场比较 TikTok Shop 商品并研究买家顾虑。
- **适合：** 查看已知账号的公开资料和 Shop 橱窗快照。
- **适合：** 依据真实产品事实，在 Claude 或 Cursor 中起草原创推广脚本。
- **不适合：** 7/30 天销量、达人归因 GMV 或佣金分析。
- **不适合：** 按类目发现达人、私密联系人数据库或卖家账号操作。
- **不适合：** 发布视频、提取视频转录或生成视频文件。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择 tiktok-shop-research-mcp？](#为什么选择-tiktok-shop-research-mcp)
- [可以构建和交付什么](#可以构建和交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [端到端示例：从商品搜索到视频脚本](#端到端示例从商品搜索到视频脚本)
- [常见问题](#常见问题)
- [错误处理与重试](#错误处理与重试)
- [范围、数据与计费说明](#范围数据与计费说明)
- [相关 MCP 服务](#相关-mcp-服务)
- [开发](#开发)
- [关于 OpenAny](#关于-openany)
- [许可证](#许可证)
- [联系我们](#联系我们)

## 快速开始

### 前置条件

- **Node.js 22 或更新版本**
- 支持本地 `stdio` 的 MCP 客户端（**Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 或其他标准 MCP 宿主）
- 数据工具需要 **OpenAny API Key**：可在 [API Keys](https://openany.si/dashboard/?page=api-keys) 创建，参考[配置指南](https://openany.si/setup.md)，并查看[用量与费用](https://openany.si/dashboard/?page=usage)；辅助工具无需 Key。

### 配置客户端

[<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Desktop](https://modelcontextprotocol.io/docs/develop/connect-local-servers) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cursor.svg" width="20" height="20" alt=""> Cursor](https://cursor.com/docs/context/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/windsurf.svg" width="20" height="20" alt=""> Windsurf](https://docs.windsurf.com/windsurf/cascade/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cline.svg" width="20" height="20" alt=""> Cline](https://docs.cline.bot/mcp/mcp-overview) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Code](https://code.claude.com/docs/en/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openai.svg" width="20" height="20" alt=""> Codex](https://developers.openai.com/codex/mcp/)

**使用 npx 运行（无需全局安装）：**

```bash
npx -y @openanysi/tiktok-shop-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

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

**API Key：** 数据工具需要配置 `OPENANY_API_KEY`；仅使用免 Key 辅助工具时可省略 `env`。请将真实 Key 保存在客户端私有设置或环境变量中，不要写入聊天记录或公开仓库。

**各 Agent 的接入方式**

- **Claude Desktop：** 打开 **Settings → Developer → Edit Config**，合并上方 JSON，然后重启 Claude Desktop。
- **Cursor：** 将 JSON 合并到私有 `~/.cursor/mcp.json`，然后刷新 MCP 服务列表。
- **Windsurf：** 打开 MCP 设置，使用上方 `command`、`args` 和私有 `env` 添加本地 `stdio` 服务。
- **Cline：** 打开 **MCP Servers → Configure → Configure MCP Servers**，合并上方 JSON。

**Claude Code**

```bash
claude mcp add --transport stdio tiktok-shop-research-mcp -- npx -y @openanysi/tiktok-shop-research-mcp
```

**Codex**

```bash
codex mcp add tiktok-shop-research-mcp -- npx -y @openanysi/tiktok-shop-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证是否可用

重启或刷新客户端后，可以尝试：

- **无需 API Key：** *“使用 `get_tool_info` 查看 `search_shop_products`，再通过 `get_workflow` 加载 `product_research`，设置 `language: "en"`。解释参数和当前价格，不获取商品。”*
- **配置 API Key 后：** *“在美国 TikTok Shop 搜索 MagSafe 手机壳，查看最相关的 3 个候选商品，从第一页评论总结买家顾虑，并为我的产品简报提出一个原创视频角度。”*

## 核心特性

- **无需 TikTok Cookie：** 仅通过 `OPENANY_API_KEY` 鉴权，无需 TikTok 浏览器登录或会话 Cookie 维护。
- **多市场商品搜索与详情：** 在 15 个支持的市场代码下按关键词搜索 TikTok Shop 商品，并查看单个商品页。
- **买家评论与购买顾虑挖掘：** 按需读取商品评论页，发现客户问题、抱怨及反复出现的购买顾虑。
- **已知账号与公开橱窗查看：** 查看已知达人账号的公开 TikTok 资料和公开 Shop 橱窗（以美国为基准，地区覆盖情况可能不同）。
- **内置指南与可选 Skill：** 加载商品研究、评论洞察、达人简报和原创视频脚本的双语（`zh` / `en`）指南。
- **调用前查看价格和 Schema：** 在执行付费调用前，通过 `get_tool_info` 查看实时 Schema、使用价格、计费单位及市场说明。
- **使用客户端模型分析与发现 OpenAny 能力：** 利用客户端自己的 LLM 分析、撰写和导出 CSV/Markdown，并通过内置 OpenAny 目录搜索发现额外能力。

## 示例提示词

- *“在美国 TikTok Shop 搜索 MagSafe 手机壳，比较 3–5 个相关商品，生成附来源的表格。”*
- *“读取这些商品 URL，总结价格、评分和卖家详情的差异。”*
- *“读取这个美国商品 URL 的第一页评论，对主要买家顾虑分组，并附代表性引文。”*
- *“查看这些已知 TikTok 账号，列出其公开美国 Shop 橱窗当前展示的商品。”*
- *“使用我的产品简报和采集到的评论主题，撰写三个原创视频开场和一份 30 秒脚本。”*
- *“仅使用我提供的产品简报起草视频大纲，不获取任何新数据。”*

## 为什么选择 tiktok-shop-research-mcp？

| 你关心的问题 | 我们如何处理 | 对你的价值 |
| --- | --- | --- |
| **免去 TikTok Cookie 或登录配置** | 仅通过 `OPENANY_API_KEY` 鉴权 | 无需维护 TikTok 浏览器会话即可使用 |
| **可执行的电商研究工作流** | 提供商品、评论、达人和视频脚本 4 份双语指南 | 将原始 Shop 商品信息和评论转化为结构化简报及脚本 |
| **可预估的按次计费** | `get_tool_info` 在执行前返回实时参数和当前费率 | 提前查看费用，无需按月订阅 SaaS |
| **继续使用自己的 Agent 和 LLM** | 客户端控制采样、分页、分析和脚本撰写 | 融入现有 MCP 工作流，自主控制模型与导出 |
| **准确、可核验的归属说明** | 指南保留来源 URL，区分观察到的计数和估算值 | 避免编造 7 天/30 天 GMV 或未经验证的达人指标 |
| **扩展到 TikTok Shop 之外** | 内置 `search_openany_capabilities` 目录发现工具 | 同一个 OpenAny Key 可用于 Amazon、广告素材库、SEO 和 AI 模型 |

### Shop 调研与卖家 / 达人运营的区别

| 维度 | 本 MCP | 需要其他工具的部分 |
| --- | --- | --- |
| 接入 | 使用 OpenAny API Key，无需向本服务提供 TikTok 登录或浏览器 Cookie | 账号运营需单独配置工作流 |
| 覆盖 | 商品/评论样本和已知账号公开橱窗 | 历史 GMV、佣金或按类目发现达人 |
| 交付 | 附来源的比较、顾虑简报和原创脚本文本 | 发布、联系外联、视频转录或视频生成 |

## 可以构建和交付什么

| 使用场景 | Agent 如何执行 | 典型交付物 |
| --- | --- | --- |
| **商品发现与比较** | 搜索 Shop 关键词并读取选定商品页 | 附来源的商品比较表（价格、评分、卖家、信息缺口） |
| **买家评论与购买顾虑分析** | 分页读取评论，并对重复主题聚类 | 顾虑矩阵、客户 FAQ 和原文证据引文 |
| **达人与橱窗审查** | 查看已知账号的公开资料和 Shop 橱窗 | 账号快照及当前展示的橱窗商品清单 |
| **原创视频脚本规划** | 使用 `video_script` 将评论洞察与产品简报结合 | 视频开场、角度选项及 30–60 秒原创推广脚本 |
| **结构化导出** | 使用客户端本地文件工具保存采集到的发现 | 清晰的 CSV 表格或 Markdown 研究简报 |

## 工具参考

本 MCP 服务注册 **8 个工具**：5 个原子数据工具（需要 `OPENANY_API_KEY`），以及 3 个免费且无需 Key 的辅助工具。主路径成功时只发一个请求，兼容 fallback 可增加一次备用尝试，由 Agent 决定下一步获取什么。

### 数据工具

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `search_shop_products` | `query`（必填）；`country`（可选市场代码）；`limit`（可选，`1–30`） | 按关键词搜索 TikTok Shop 商品（`limit` 在美国搜索中生效） |
| `get_shop_product` | `url`（必填商品 URL）；`region`（可选两字母代码） | 读取单个商品 URL 的可用详情 |
| `get_shop_product_reviews` | `url`（必填商品 URL）；`page`（可选整数，`>= 1`）；`region`（可选两字母代码） | 读取一页商品评论，页码从 1 开始 |
| `get_creator_profile` | `handle`（必填，不含 `@`、空格或 URL） | 读取已知 TikTok 账号的公开资料和可用计数 |
| `get_creator_showcase` | `handle`（必填）；`region`（可选两字母代码）；`cursor`（可选，使用返回的令牌） | 读取已知账号公开 Shop 橱窗的一页数据 |

`search_shop_products` 支持的 `country` 代码：`US`、`VN`、`TH`、`PH`、`MY`、`ID`、`GB`、`SG`、`ES`、`MX`、`DE`、`IT`、`FR`、`BR`、`JP`。完整组合工作流建议以 `US` 为基准。

#### 典型返回字段

| 工具 | 返回数据概览 | 证据范围 |
| --- | --- | --- |
| `search_shop_products` | `productId`, `title`, `price`, `image`, `shopName`, `sellerId`, `soldCount`, `url` — 商品搜索记录。 | 已有真实响应样本 |
| `get_shop_product` | `productId`, `title`, `price`, `currency`, `rating`, `reviewCount`, `images`, `sellerName`, `soldCount`, `url` — 可用商品和卖家详情。 | 已有真实响应样本 |
| `get_shop_product_reviews` | `id`, `text`, `rating`, `reviewerName`, `createdUtc`, `verifiedPurchase`, `images`, `hasMore`, `totalReviews` — 评论记录及可用分页元数据。 | 已有真实响应样本 |
| `get_creator_profile` | `user`, `uniqueId`, `nickname`, `signature`, `stats`, `followerCount`, `videoCount` — 公开用户资料和可用账号计数。 | 已有真实响应样本 |
| `get_creator_showcase` | `product_id`, `title`, `image`, `product_price_info`, `rate_info`, `seller_info`, `sold_info`, `cursor` — 展示中的商品记录及可用续页令牌。 | 已有真实响应样本 |

服务端转发所选 API 的业务响应，并未定义固定输出 Schema。上表区分真实响应样本、公开样例和文档能力说明，不构成必有字段契约。字段名称、存在性、完整性和续页元数据均**依数据源而定（provider-dependent）**。缺失字段保留为未知；续页值只能用于对应工具实际提供的输入参数。

### 自动 Fallback

`search_shop_products`, `get_shop_product`, `get_shop_product_reviews`, `get_creator_profile`, `get_creator_showcase` 的兼容备用路由**默认启用**。调用前，`get_tool_info` 检查主备契约，披露价格、上限与适用范围。一次工具调用最多发起两次 OpenAny 业务请求，仅在明确可安全切换、确认未扣费的失败后尝试备用。成功但为空或部分结果、状态未知、超时、已扣费失败、鉴权／余额／输入错误、契约变化与取消均不切换。

- 设置 `allow_fallback: false` 可只使用主路径。
- `max_total_cost_usd` 可选，使用正数美元十进制字符串（最多六位小数）。不传时采用已检查路由中的最高费用上限；已有的 `max_cost_usd` 也限制备用调用。这是单次工具调用上限，不是整场调研预算。没有可核验的有限上限时，不自动使用备用。
- 备用有独立的输入和样本范围。不支持的筛选或来源专属游标会阻止切换，不会为凑出结果而丢弃条件；以当前契约披露范围为准。

| 工具 | 备用范围 |
| --- | --- |
| `search_shop_products` | 相同关键词与市场；US limit 在本地裁剪返回样本，不改变 API 费用。 |
| `get_shop_product` | 同一商品 URL，仅 US 市场。 |
| `get_shop_product_reviews` | 同一商品 URL、页码与 US 市场，不视为完整评论普查。 |
| `get_creator_profile` | 同一已知 TikTok 公开账号，字段和统计覆盖可能不同。 |
| `get_creator_showcase` | 仅 US 橱窗第一页且不带 cursor；备用游标不能通过主路径继续。 |

`fallback.used` 与 `fallback.attempts` 保留可用请求 ID、状态、耗时和已报告费用；`source_payload` 保留完整备用原响应，字段和结构可能不同。未报告费用与缺失字段仍为未知。不要将备用游标交给主路径继续。主备契约须先检查；主契约检查失败时直接停止。分析和创作仍由客户端 Agent 完成。

### 辅助工具（免费，无需 API Key）

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | `tool_name`（必填，取 5 个数据工具名称之一） | 返回实时输入 Schema、当前使用价格及已知限制 |
| `get_workflow` | `workflow`（必填：`product_research` / `review_insights` / `creator_research` / `video_script`）；`language`（可选：`zh` 或 `en`，默认 `zh`） | 返回离线研究指南、证据规则和交付模板 |
| `search_openany_capabilities` | `query`（必填，1–256 字符）；`limit`（可选，1–10，默认 5） | 搜索 OpenAny 目录中的相关能力，不执行这些能力 |

## 内置工作流指南

在执行多步骤研究或脚本任务前，调用 `get_workflow` 并设置 `language: "en"`，即可获取英文指南。

| 指南 ID | 适用任务 | 提供的内容 |
| --- | --- | --- |
| `product_research` | 关键词发现与商品比较 | 市场范围、候选选择和附来源的比较表模板 |
| `review_insights` | 挖掘买家顾虑和商品反馈 | 评论采样、主题聚类和有引文支持的顾虑模板 |
| `creator_research` | 审查已知 TikTok 账号与橱窗 | 公开资料和橱窗快照规则，避免编造归属关系 |
| `video_script` | 将调研与产品事实转化为脚本 | 开场角度、卖点证据及原创推广视频脚本结构 |

### 配套 Skill（可选）

支持原生 Skill 的宿主还可将 [tiktok-shop-research Skill](../skills/tiktok-shop-research/SKILL.md) 复制到自己的 Skills 目录。无需安装 Skill，`get_workflow` 也能在任何 MCP 客户端中直接提供相同指南。

## 端到端示例：从商品搜索到视频脚本

**提示词：** *“在美国 TikTok Shop 搜索便携榨汁机，比较 3 个重点商品，从评论样本总结买家抱怨，查看 `@known_handle` 的橱窗商品，并根据我的产品简报起草一份原创 30 秒视频脚本。”*

**Agent 的执行方式：**

1. 通过 `get_workflow` 加载 `product_research` 和 `review_insights`（`language: "en"`），并通过 `get_tool_info` 查看当前价格。
2. 调用 `search_shop_products`（`country: "US"`），选择 3 个相关候选 URL。
3. 对每个选定 URL 调用 `get_shop_product`，比较价格、评分和卖家详情。
4. 对重点候选调用 `get_shop_product_reviews`（`page: 1`），附引文对买家抱怨聚类。
5. 对提供的账号调用 `get_creator_profile` 和 `get_creator_showcase`，查看公开展示的商品。
6. 加载 `video_script`，结合证据与真实产品简报，起草原创脚本（具有文件工具时可导出 Markdown/CSV）。

## 常见问题

### tiktok-shop-research-mcp 如何收费？

开源 MCP 包免费使用，无需支付 MCP 订阅费。3 个辅助工具免费且无需 API Key；5 个数据工具按所选 OpenAny API 的当前价格和计费单位收费。调用前通过 `get_tool_info` 查看价格；费用可能取决于 API 和数量。客户端自身的 LLM 用量另计。

### 与卖家账号或视频自动化工具有什么区别？

本服务通过 OpenAny API 读取公开 Shop 和已知账号数据，由客户端 LLM 起草原创脚本文本；MCP 不管理卖家账号、不发布视频、不提取字幕，也不生成视频文件。

### 哪些客户端可用，能导出 Markdown 或 CSV 吗？

使用标准本地 `stdio` MCP 客户端。`mcpServers` 宿主采用上方 JSON，其他宿主注册相同命令、参数与 `OPENANY_API_KEY`。客户端具备文件工具和权限时可导出 Markdown / CSV，否则在聊天中返回格式化文本。

### 会估算 7 天或 30 天销量或 GMV 吗？

不会。没有历史销量窗口估算功能。返回的销售计数保留原始定义，不将其视为近期销量、收入或归因于达人的 GMV。

### 可以按类目搜索达人或获取达人联系方式吗？

不可以。`get_creator_profile` 和 `get_creator_showcase` 需要已知 TikTok 账号，只返回公开资料和橱窗数据。

### 需要 TikTok Cookie 或卖家账号吗？

不需要。所有数据调用仅通过 `OPENANY_API_KEY` 鉴权，无需 TikTok 登录、卖家中心凭据或浏览器 Cookie。

### 为什么超时调用没有自动重试？

为避免意外重复收费，服务端不会在超时或结果不确定时自动重放付费业务请求。先检查请求 ID 和状态，再决定是否重试。

## 错误处理与重试

| 执行状态 | 典型表现 | 是否计费？ | 可以安全重试吗？ |
| --- | --- | --- | --- |
| **失败** | 发出请求前发现账号/URL 无效、缺少参数或缺少 API Key | 否 | 可以，先修正输入或凭据 |
| **成功** | 返回业务数据（商品、评论、资料或橱窗商品） | 是 | 不要重新提交 |
| **不确定／超时** | 在收到最终状态前请求超时或连接中断 | 未知 | 先核查原请求状态，再决定是否重试 |

## 范围、数据与计费说明

- **执行与计费：** 业务数据工具即使是只读操作也会产生按次 OpenAny API 费用（包括空匹配结果）。执行前通过 `get_tool_info` 查看当前费率。分析和脚本撰写使用客户端自己的模型。
- **采样与数据边界：** 每个数据工具返回一页数据或一个快照。服务端不会自动分页、抓取完整目录、估算 7/30 天 GMV，也不会根据橱窗商品列表认定存在付费合作关系。
- **报告标准：** 区分**观察到的数据**、**来源 URL/账号**、**分析**、**起草脚本**和**样本覆盖情况**。缺失字段标记为未知。
- **网络与隐私：** MCP 服务在本地通过 stdio 运行，目录查询和业务工具输入会发送到 OpenAny API。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [tiktok-content-research-mcp](https://www.npmjs.com/package/@openanysi/tiktok-content-research-mcp)：国际 TikTok 关键词视频搜索与指定视频评论样本调研。
- [amazon-review-research-mcp](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp)：Amazon 商品详情、可筛选普通评论样本与平台精选评论研究（支持 URL/ASIN）。
- [ad-creative-research-mcp](https://www.npmjs.com/package/@openanysi/ad-creative-research-mcp)：Meta 广告库搜索、创意详情、视频语音转录与 Google 广告主公开广告列表。

## 开发

```sh
npm ci --ignore-scripts
npm test
npm run check
```

若要在 stdio MCP 客户端中运行本地源码，将 `command` 指向 `node`，将 `args` 指向 `["/absolute/path/to/tiktok-shop-research-mcp/bin/server.js"]`。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是面向 AI Agent 的 **B2A（Business-to-Agent）市场**，提供 **AI 模型、数据与业务 API、工具／MCP 服务以及可直接调用的 Runs**。开发者和 Agent 通过一个 OpenAny API Key 即可按次付费访问外部资源，无需分别维护供应商集成或订阅月费服务。

`tiktok-shop-research-mcp` 专注于 TikTok Shop 商品、评论和公开橱窗研究，让 Agent 按需编排有数据依据的工作流。任务需要跨平台数据、其他模型或额外工具时，Agent 可通过 `search_openany_capabilities` 发现相关能力，或连接通用 [OpenAny MCP](https://mcp.openany.si/)。

## 许可证

[Apache-2.0](../LICENSE)

## 联系我们

有问题、反馈或需要接入帮助？欢迎加入 [Telegram 社区](https://t.me/openanylabs)，或发送邮件至 [team@openany.si](mailto:team@openany.si)。

# amazon-review-research-mcp：Amazon ASIN 商品与客户评论研究 MCP

面向 Amazon ASIN 商品详情、客户评论分析及客户之声（VoC）洞察的 MCP 服务，支持竞品研究和双语指南。适用于 Claude、Cursor 及其他 AI Agent。由 [OpenAny](https://openany.si/) 提供支持。

[![npm version](https://img.shields.io/npm/v/@openanysi/amazon-review-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概述

`@openanysi/amazon-review-research-mcp` 是由 [OpenAny](https://openany.si/) 提供支持的轻量 Amazon 商品与客户之声（VoC）研究 MCP（Model Context Protocol）服务。可直接用于 **Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 及任何标准本地 `stdio` MCP 客户端。

只需一个 OpenAny API Key，无需 Amazon Cookie 或抓取代理，你的 Agent 即可通过 HTTPS 商品 URL 查看商品详情，按 ASIN 抽样获取经过筛选的普通评论（`get_reviews`）或平台精选的热门评论（`get_top_reviews`），按照统一采样规则比较竞品，并撰写有证据支持的商品改进简报。

**适合与不适合的任务**

- **适合：** 研究 ASIN 商品，并采样获取经过筛选的客户之声评论。
- **适合：** 按一致站点和采样规则开展竞品比较。
- **适合：** 在 Claude 或 Cursor 中整理有来源的改进假设和 CSV/Markdown 简报。
- **不适合：** 穷尽采集全部评论或估计具有代表性的缺陷率。
- **不适合：** 发布评论、修改商品页面或操作卖家账号。
- **不适合：** 假设热门评论样本也支持普通评论工具的筛选或分页。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择 amazon-review-research-mcp？](#为什么选择-amazon-review-research-mcp)
- [可以构建和交付什么](#可以构建和交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [端到端示例：竞品 ASIN 客户之声与改进简报](#端到端示例竞品-asin-客户之声与改进简报)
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
npx -y @openanysi/amazon-review-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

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

**API Key：** 数据工具需要配置 `OPENANY_API_KEY`；仅使用免 Key 辅助工具时可省略 `env`。请将真实 Key 保存在客户端私有设置或环境变量中，不要写入聊天记录或公开仓库。

**各 Agent 的接入方式**

- **Claude Desktop：** 打开 **Settings → Developer → Edit Config**，合并上方 JSON，然后重启 Claude Desktop。
- **Cursor：** 将 JSON 合并到私有 `~/.cursor/mcp.json`，然后刷新 MCP 服务列表。
- **Windsurf：** 打开 MCP 设置，使用上方 `command`、`args` 和私有 `env` 添加本地 `stdio` 服务。
- **Cline：** 打开 **MCP Servers → Configure → Configure MCP Servers**，合并上方 JSON。

**Claude Code**

```bash
claude mcp add --transport stdio amazon-review-research-mcp -- npx -y @openanysi/amazon-review-research-mcp
```

**Codex**

```bash
codex mcp add amazon-review-research-mcp -- npx -y @openanysi/amazon-review-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证是否可用

重启或刷新客户端后，可以尝试：

- **无需 API Key：** *“使用 `get_tool_info` 查看 `get_reviews` 的参数和价格，再通过 `get_workflow` 加载 `review_research`，设置 `language: "en"`。解释筛选条件和当前费率，不获取评论。”*
- **配置 API Key 后：** *“针对我提供的 Amazon 商品 URL，先查看相关工具和价格，在我的预算内商定一份小规模美国站评论样本，再整理有证据支持的客户抱怨。”*

## 核心特性

- **无需 Amazon Cookie 或代理：** 仅通过 `OPENANY_API_KEY` 鉴权，无需浏览器会话或轮换抓取器。
- **通过 URL 获取商品详情：** 从支持的 HTTPS 商品 URL 提取可用的 Amazon 商品详情及变体信息（`get_product`）。
- **筛选客户评论样本：** 获取最多 50 条普通评论（`get_reviews`），支持按 `sort`、`ratings`（`"1"`–`"5"`）、`keyword`、`start_date`、`end_date` 和 `verified_only` 筛选。
- **按 ASIN 和国家获取热门评论：** 使用 10 位大写 ASIN 和国家代码（`US`、`GB`、`JP` 等），快速获取平台精选的热门评论（`get_top_reviews`）。
- **单次请求费用上限：** `get_product` 和 `get_reviews` 支持可选的 `max_cost_usd` 上限，并可通过 `get_tool_info` 查看实时价格。
- **内置双语 VoC 指南：** 按需加载 `review_research`、`competitor_review_comparison` 和 `product_improvement_brief`。
- **使用客户端模型分析与导出：** 利用客户端自己的 LLM 对反馈聚类；客户端具有本地文件工具时，可导出 CSV 或 Markdown 报告。

## 示例提示词

- *“使用我提供的 ASIN 和 `amazon.com` 站点，抽样获取 1–3 星已验证购买评论，区分实际抱怨与分析解读。”*
- *“使用相同站点和筛选条件比较这两个竞品 ASIN 的评论，列出实际样本量和缺失信息。”*
- *“获取 ASIN `<ASIN>` 在 `US` 的热门评论，总结主要好评点和反复出现的缺陷。”*
- *“根据采集到的评论引文，提出商品改进假设和商品页面文案角度，再导出为 CSV。”*
- *“仅使用我提供的评论摘录撰写商品改进简报，不发起任何新的数据请求。”*

## 为什么选择 amazon-review-research-mcp？

| 你关心的问题 | 我们如何处理 | 对你的价值 |
| --- | --- | --- |
| **无需抓取器挖掘 Amazon 客户之声** | 通过 `OPENANY_API_KEY` 鉴权，无需 Cookie、验证码或代理 | 直接在 AI Agent 内采集评论样本 |
| **定向筛选缺陷与购买顾虑** | `get_reviews` 支持评分、日期、关键词、排序及 `verified_only` 筛选 | 直接聚焦 1–3 星已验证购买评论中的抱怨或特定功能反馈 |
| **公平比较竞品** | 指南要求各 ASIN 使用一致站点和采样规则 | 减少比较偏差，并记录准确样本量 |
| **可预估的按次计费** | `get_tool_info` 提前展示实时费率，支持的工具可设置 `max_cost_usd` | 无需订阅按月付费的 Amazon 分析套件 |
| **继续使用自己的 Agent 和 LLM** | 客户端控制采样、聚类、简报撰写和 CSV/Markdown 导出 | 融入产品管理、电商及文案工作流 |
| **跨平台电商研究** | 内置 `search_openany_capabilities` 目录发现工具 | 同一个 OpenAny Key 可用于 TikTok Shop、广告素材库或 SEO |

### 在评论研究中的定位

| 维度 | 本 MCP | 全量评论 / 卖家运营 |
| --- | --- | --- |
| 接入 | 使用 OpenAny API Key，无需向本服务提供 Amazon Cookie | 已有评论导出文件可以直接分析，无需新数据调用 |
| 覆盖 | 每次返回一份有上限的普通评论或平台精选热门评论样本 | 公开工具不覆盖完整评论历史 |
| 操作 | 只读商品和评论研究 | 发布评论及修改商品页面需要其他工作流 |

## 可以构建和交付什么

| 使用场景 | Agent 如何执行 | 典型交付物 |
| --- | --- | --- |
| **客户之声（VoC）分析** | 读取一个 ASIN 的商品详情和经过筛选的评论样本 | 分类好评、缺陷主题及买家原话 |
| **竞品评论比较** | 对竞品 ASIN 应用相同筛选条件 | 附样本量的优劣势对照矩阵 |
| **商品改进简报** | 将缺陷证据与 `product_improvement_brief` 结合 | 排序后的改进假设、不确定性及验证问题 |
| **结构化研究导出** | 使用客户端文件工具保存采集到的评论主题 | 清晰的 CSV 表格或 Markdown VoC 报告 |

## 工具参考

本 MCP 服务提供 **6 个工具**：3 个原子数据工具（需要 `OPENANY_API_KEY`），以及 3 个免费且无需 Key 的辅助工具。主路径成功时只发一个请求，兼容 fallback 可增加一次备用尝试。

### 数据工具

| 工具 | 必填输入 | 可选输入 | 行为 |
| --- | --- | --- | --- |
| `get_product` | `url` | `max_cost_usd` | 从支持的 HTTPS Amazon 商品 URL 读取可用的商品详情 |
| `get_reviews` | `product`, `region` | `sort`, `ratings`, `limit`, `keyword`, `start_date`, `end_date`, `verified_only`, `max_cost_usd` | 使用支持的筛选条件读取一份普通评论样本 |
| `get_top_reviews` | `asin`, `country` | 无 | 读取一份平台精选的热门评论样本 |

请使用 10 位大写 ASIN。支持的 HTTPS 商品 URL 需在 `/dp/`、`/gp/product/` 或 `/product-reviews/` 后包含 ASIN（不接受搜索页和短链接）。对于 `get_reviews`，`region` 为 `amazon.com` 或 `amazon.co.uk` 等站点域名；`sort` 为 `helpful` 或 `recent`；`ratings` 为由 `"1"`–`"5"` 组成的数组；`limit` 为 `1–50`；日期采用包含起止日在内的 `YYYY-MM-DD`。对于 `get_top_reviews`，`country` 为 `US`、`GB` 或 `JP` 等代码。两个评论工具均不提供分页。

#### 典型返回字段

| 工具 | 返回数据概览 | 证据范围 |
| --- | --- | --- |
| `get_product` | `asin`, `title`, `brand`, `price`, `currency`, `rating`, `reviewsCount`, `image`, `images`, `variantAsins` — 可用样例中的商品记录。 | 公开响应样例 |
| `get_reviews` | `title`, `text`, `rating`, `reviewer`, `createdUtc`, `helpfulVotes`, `verifiedPurchase`, `url` — 可用样例中的普通评论记录。 | 公开响应样例 |
| `get_top_reviews` | 平台精选热门评论记录；本 MCP 不固定单条评论的字段。 | API 能力说明；具体字段名可能变化 |

服务端转发所选 API 的业务响应，并未定义固定输出 Schema。上表区分真实响应样本、公开样例和文档能力说明，不构成必有字段契约。字段名称、存在性、完整性和续页元数据均**依数据源而定（provider-dependent）**。缺失字段保留为未知；续页值只能用于对应工具实际提供的输入参数。

### 自动 Fallback

`get_product` 的兼容备用路由**默认启用**。调用前，`get_tool_info` 检查主备契约，披露价格、上限与适用范围。一次工具调用最多发起两次 OpenAny 业务请求，仅在明确可安全切换、确认未扣费的失败后尝试备用。成功但为空或部分结果、状态未知、超时、已扣费失败、鉴权／余额／输入错误、契约变化与取消均不切换。

- 设置 `allow_fallback: false` 可只使用主路径。
- `max_total_cost_usd` 可选，使用正数美元十进制字符串（最多六位小数）。不传时采用已检查路由中的最高费用上限；已有的 `max_cost_usd` 也限制备用调用。这是单次工具调用上限，不是整场调研预算。没有可核验的有限上限时，不自动使用备用。
- 备用有独立的输入和样本范围。不支持的筛选或来源专属游标会阻止切换，不会为凑出结果而丢弃条件；以当前契约披露范围为准。

| 工具 | 备用范围 |
| --- | --- |
| `get_product` | 仅无查询选项的 Amazon 标准 /dp/ASIN 或 /gp/product/ASIN 链接，保留站点国家。 |

`fallback.used` 与 `fallback.attempts` 保留可用请求 ID、状态、耗时和已报告费用；`source_payload` 保留完整备用原响应，字段和结构可能不同。未报告费用与缺失字段仍为未知。不要将备用游标交给主路径继续。主备契约须先检查；主契约检查失败时直接停止。分析和创作仍由客户端 Agent 完成。

### 辅助工具（免费，无需 API Key）

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | `tool_name`（必填，取 3 个数据工具名称之一） | 返回实时输入 Schema、使用价格及已知限制 |
| `get_workflow` | `workflow`（必填：`review_research` / `competitor_review_comparison` / `product_improvement_brief`）；`language`（可选：`zh` 或 `en`，默认 `zh`） | 加载双语 VoC 指南和输出模板 |
| `search_openany_capabilities` | 必填 `query`，1–256 个字符；可选 `limit`，1–10，默认 5 | 查找相关 OpenAny API 和模型，不执行它们 |

## 内置工作流指南

在执行多步骤 VoC 研究前，调用 `get_workflow` 并设置 `language: "en"`，即可获取英文指南。

| 指南 ID | 适用任务 | 提供的内容 |
| --- | --- | --- |
| `review_research` | 单个 ASIN 的商品与评论研究 | 站点与筛选配置、引文归属及 VoC 主题模板 |
| `competitor_review_comparison` | 比较竞品 ASIN | 一致的采样规则和并排比较矩阵 |
| `product_improvement_brief` | 将抱怨转化为产品路线图事项 | 改进假设、尚未解决的不确定性及验证步骤 |

## 端到端示例：竞品 ASIN 客户之声与改进简报

**提示词：** *“比较 `amazon.com` 上的 ASIN `<ASIN_A>` 和 `<ASIN_B>`，每个最多使用 20 条 1–3 星已验证购买评论，引用原话总结反复出现的主要缺陷，并撰写商品改进简报。”*

**Agent 的执行方式：**

1. 通过 `get_workflow` 加载 `competitor_review_comparison` 和 `product_improvement_brief`（`language: "en"`），并通过 `get_tool_info` 查看当前价格。
2. 对两个商品 URL 调用 `get_product`，记录基础规格和变体信息。
3. 对每个 ASIN 调用 `get_reviews`（`region: "amazon.com"`、`ratings: ["1", "2", "3"]`、`verified_only: true`、`limit: 20`）。
4. 对反复出现的缺陷聚类，附准确样本量并排比较两个商品，撰写改进假设（启用文件工具时可导出 CSV/Markdown）。

## 常见问题

### amazon-review-research-mcp 如何收费？

开源 MCP 包免费使用，无需支付 MCP 订阅费。3 个辅助工具免费且无需 API Key；3 个数据工具按所选 OpenAny API 的当前价格和计费单位收费。调用前通过 `get_tool_info` 查看价格；费用可能取决于 API 和数量。客户端自身的 LLM 用量另计。

### 这是 Amazon 卖家自动化 MCP 吗？

不是。它提供只读商品与评论样本用于研究，不发布评论、不修改商品页面，也不管理卖家账号。

### 支持 Cursor、Claude Desktop 和 Claude Code 吗？

支持。本服务采用标准本地 `stdio` MCP。采用 `mcpServers` 格式的客户端可使用上方配置；其他宿主可通过各自的 MCP 设置或 CLI 注册相同的 `npx` 命令、参数及 `OPENANY_API_KEY`。

### 查看 Amazon 商品或其评论需要哪些输入？

需要一个 10 位大写 ASIN 或支持的 HTTPS Amazon 商品 URL；使用 `get_reviews` 时还需提供站点 `region`（例如 `amazon.com`），使用 `get_top_reviews` 时需提供 `country` 代码（例如 `US`）。

### 能按评分、日期、关键词或已验证购买状态筛选 Amazon 评论吗？

可以。`get_reviews` 支持可选参数 `sort`、`ratings`、`limit`、`keyword`、`start_date`、`end_date`、`verified_only` 和 `max_cost_usd`。

### 可以不填 API Key 试用，或将结果导出为 CSV 吗？

可以。省略 `env` 后，可通过 `get_tool_info` 查看实时价格，并通过 `get_workflow` 加载双语 VoC 指南。启用文件工具时，MCP 客户端可将发现导出为 CSV 或 Markdown。

### 能分页获取一个 ASIN 的全部数千条评论吗？

不能。两个评论工具均不提供分页；每次调用只返回一份有上限的样本（`get_reviews` 最多 50 条，`get_top_reviews` 返回平台精选的热门评论）。

### 请求超时后应如何处理？

重试前先查看返回的请求 ID 和错误状态。为避免意外重复扣费，服务不会自动重放付费业务请求。

## 错误处理与重试

| 执行状态 | 典型表现 | 是否计费？ | 可以安全重试吗？ |
| --- | --- | --- | --- |
| **失败** | 发出请求前发现 ASIN/URL/region 无效、超出 `max_cost_usd` 或缺少 API Key | 否 | 可以，先修正输入或预算 |
| **成功** | 返回业务数据（商品详情或评论样本） | 是 | 不要重新提交 |
| **不确定／超时** | 在收到最终状态前请求超时或连接中断 | 未知 | 先核查原请求状态，再决定是否重试 |

## 范围、数据与计费说明

- **执行与计费：** 数据操作虽为只读，仍会按当前单次调用费率计入你的 OpenAny 账户。请提前查看 `get_tool_info`。分析和简报撰写消耗客户端自身的 LLM 配额。
- **采样与数据边界：** 评论工具返回单次调用样本，不支持分页。结论描述采集到的样本和筛选范围，不能代表全部买家的总体缺陷率。
- **报告标准：** 区分**观察到的引文/元数据**、**ASIN 与筛选范围**、**分析**、**改进假设**和**样本覆盖情况**。缺失字段标记为未知。
- **网络与隐私：**通过 stdio 在本地运行不代表离线执行；为完成所选请求，查询输入会发送给 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [walmart-product-research-mcp](https://www.npmjs.com/package/@openanysi/walmart-product-research-mcp)：Walmart 商品搜索与商品资料比较。
- [aliexpress-product-research-mcp](https://www.npmjs.com/package/@openanysi/aliexpress-product-research-mcp)：AliExpress 商品搜索与商品资料比较。
- [tiktok-shop-research-mcp](https://www.npmjs.com/package/@openanysi/tiktok-shop-research-mcp)：TikTok Shop 商品搜索、详情、买家评论，以及已知达人公开资料与橱窗研究。

## 开发

本地源码配置、测试和贡献检查见 [CONTRIBUTING.md](../CONTRIBUTING.md)。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是面向 AI Agent 的 **B2A（Business-to-Agent）市场**，提供 **AI 模型、数据与业务 API、工具／MCP 服务以及可直接调用的 Runs**。开发者和 Agent 通过一个 OpenAny API Key 即可按次付费访问外部资源，无需分别维护供应商集成或订阅月费服务。

`amazon-review-research-mcp` 专注于 Amazon 商品详情和客户之声评论研究。任务需要 TikTok Shop、广告素材库、SEO、其他模型或额外工具时，Agent 可通过 `search_openany_capabilities` 发现相关能力，或连接通用 [OpenAny MCP](https://mcp.openany.si/)。

## 许可证

[Apache-2.0](../LICENSE)

## 联系我们

有问题、反馈或需要接入帮助？欢迎加入 [Telegram 社区](https://t.me/openanylabs)，或发送邮件至 [team@openany.si](mailto:team@openany.si)。

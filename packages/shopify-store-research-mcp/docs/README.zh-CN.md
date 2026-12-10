# shopify-store-research-mcp：已知 Shopify 店铺公开商品目录研究 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供已知 Shopify 店铺公开商品目录研究。本地 `stdio` 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/shopify-store-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/shopify-store-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

逐页读取已知 Shopify 店铺的公开商品目录。提供 request.store 及已支持的 page/limit 条件，再比较可见商品、价格区间与可用状态。

公开目录记录用于选品结构研究；订单、客户记录和销售分析需使用独立商家集成。

**适合 / 不适合**

- **适合：**查看已知店铺的公开商品结构。
- **适合：**区分商品价格区间、可用状态与销售估算。
- **适合：**比较明确选取的目录页面并记录覆盖缺口。
- **适合：**仅分析用户提供的记录，不增加采集。
- **不适合：**工具参考未开放的操作和筛选；覆盖限制见下文。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择本 MCP](#为什么选择本-mcp)
- [可以构建与交付什么](#可以构建与交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [完整示例](#完整示例)
- [常见问题](#常见问题)
- [错误处理与重试](#错误处理与重试)
- [范围、数据与计费](#范围数据与计费)
- [相关 MCP 服务](#相关-mcp-服务)
- [开发](#开发)
- [关于 OpenAny](#关于-openany)
- [联系我们](#联系我们)
- [许可证](#许可证)

## 快速开始

### 前置条件

- Node.js 22+ 和支持本地 `stdio` MCP 的客户端。
- 数据调用需要 OpenAny Key：[API Keys](https://openany.si/dashboard/?page=api-keys)、[配置指南](https://openany.si/setup.md)、[用量和费用](https://openany.si/dashboard/?page=usage)。
- 三个辅助工具免 Key。

### 配置客户端

[<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Desktop](https://modelcontextprotocol.io/docs/develop/connect-local-servers) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cursor.svg" width="20" height="20" alt=""> Cursor](https://cursor.com/docs/context/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/windsurf.svg" width="20" height="20" alt=""> Windsurf](https://docs.windsurf.com/windsurf/cascade/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cline.svg" width="20" height="20" alt=""> Cline](https://docs.cline.bot/mcp/mcp-overview) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Code](https://code.claude.com/docs/en/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openai.svg" width="20" height="20" alt=""> Codex](https://developers.openai.com/codex/mcp/)

**使用 npx 运行（无需全局安装）：**

```bash
npx -y @openanysi/shopify-store-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "shopify-store-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/shopify-store-research-mcp"],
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
claude mcp add --transport stdio shopify-store-research-mcp -- npx -y @openanysi/shopify-store-research-mcp
```

**Codex**

```bash
codex mcp add shopify-store-research-mcp -- npx -y @openanysi/shopify-store-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **读取公开店铺商品目录：**通过 `list_store_products` 独立读取；输入和可用字段见工具参考。
- **保留比较口径：**记录店铺 URL、商品 / 规格、可用价格，缺失字段标未知。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。
- **相关能力发现：**当本领域需要其他操作时查看 OpenAny 目录；发现结果不会自动调用或安装。
- **客户端证据导出：**按下方领域证据列整理返回记录；CSV / Markdown 导出由客户端文件工具完成。

## 示例提示词

- “研究指定 Shopify 店铺的公开商品目录。”
- “从我的店铺 URL 读取少量目录样本，整理返回的商品与规格。”
- “比较我提供的公开目录，不根据商品数量估计订单或销量。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 方案 | 适用任务 | 接入与边界 |
| --- | --- | --- |
| 本 MCP | 只读公开目录调研 | 使用 OpenAny Key；提供已知店铺及开放的 page/limit，不执行后台写入。 |
| [Shopify Storefront API](https://shopify.dev/docs/api/storefront/latest) | 构建面向买家的店面 | 既有基础免 Token 访问，也有基于 Token 的能力；访问范围取决于店铺配置。 |
| [Shopify Admin API](https://shopify.dev/docs/api/usage/authentication) | 获授权的商家操作 | 通过限定权限的应用访问商家数据并执行获准读写。 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 商品结构快照 | 读取已知公开店铺的一页目录 | 可见商品属性、价格区间与可用状态。 |
| 目录比较 | 区分店铺、页码与采集背景 | 可比商品及明确的覆盖缺口。 |

## 工具参考

共 **4 个工具**：1 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `list_store_products` | `request` (object, required) | 读取公开店铺商品目录 | `handle`, `title`, `url`, `price`, `available`；字段与完整性取决于实际来源。 |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

仅公开目录；没有后台订单、客户或真实收入。

#### 嵌套请求结构

字段路径表示实际嵌套位置，不应改成顶层参数。数组使用 `[]` 表示元素；必填性按所属对象判断，其他条件以当前 `get_tool_info` 为准。

**`list_store_products`**

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `request.limit` | 可选 | integer (1–250) |
| `request.page` | 可选 | integer (1–…) |
| `request.store` | 所属对象内必填 | string |

### 已记录输出示例

选取 **2026-12-03** 已记录 `list_store_products` 结果中的部分业务字段，省略身份、正文、URL 与外层包装；本片段不是固定输出 Schema。

```json
{
  "price": "110.00",
  "price_max": "110.00",
  "available": true
}
```

**观察边界：**该商品的价格为十进制字符串，未带币种字段。`available` 是商品观察值，不能当作库存数量、订单量或收入；公开目录可能被关闭或不完整。

### 免费辅助工具

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | 必填 `tool_name`，取数据工具名 | 查看参数、价格与限制 |
| `get_workflow` | 必填 `workflow`；可选 `language`，zh/en，默认 zh | 读取指南；英文传 `language: "en"` |
| `search_openany_capabilities` | 必填 `query`，1–256 字符；可选 `limit`，1–10，默认 5 | 查找候选能力，不执行 |

## 内置工作流指南

`get_workflow` 返回供客户端使用的说明，本身不调用数据或模型；英文指南传 `language: "en"`。

| 指南 ID | 适用任务 | 内容 |
| --- | --- | --- |
| `research` | 选择本领域采集路径 | 核对可用工具、输入标识和采样边界。 |
| `evidence_brief` | 根据已有材料撰写简报 | 保留来源、比较口径、缺失信息与后续问题。 |

### 可选 companion Skill

[领域 Skill](../skills/shopify-store-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“从我的店铺 URL 读取少量目录样本，整理返回的商品与规格。”

**客户端执行方式：**

1. 加载 `research`，明确对象、范围和预算，选择实际需要的工具：`list_store_products`。
2. 通过 `get_tool_info` 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 在目录请求中使用已核实店铺地址，读取受控页面，比较返回的商品和规格记录。公开目录观察不等同于私密订单、收入或库存保证。
4. 按以下列保留证据：店铺 URL | 商品 / 规格 | 可用价格 | 采集日期 | 目录覆盖 | 缺失指标。缺失字段标未知。
5. 加载 `evidence_brief`，写出有证据支持的发现与后续问题；有文件工具时再导出 Markdown / CSV。

## 常见问题

### available 能证明库存或销量吗？

不能。它只保留返回的商品可用标记，不能证明库存数量、订单、销量或收入。

### 如何继续比较店铺目录？

检查 `request.store`、`request.page` 与 `request.limit`，只请求所需页面；缺失币种与未完整覆盖的目录保持未知。

### 需要平台账号或 Cookie 吗？

本 MCP 的数据请求使用 `OPENANY_API_KEY`，不接收个人平台登录或浏览器 Cookie；工具已开放的只读范围仍然适用。

### 哪些操作收费，无 Key 如何开始？

Apache-2.0 软件包没有 MCP 订阅费，3 个辅助工具免费免 Key；1 个数据工具通过 `get_tool_info` 查看当前 OpenAny 价格，客户端模型费用另计。

### 客户端和文件导出如何配置？

使用本地 `stdio` MCP 客户端；示例 JSON 适用于 `mcpServers` 宿主。英文指南通过 `get_workflow` 传 `language: "en"`。客户端负责分析和可用的 Markdown / CSV 导出，缺失字段保留未知。

### 请求超时怎么办？

保留原请求 ID，先核对执行和收费结果再决定下一次尝试。缺少最终响应不能证明未收费，不自动重放未知请求。

## 错误处理与重试

| 执行状态 | 常见情况 | 收费情况 | 是否可重试 |
| --- | --- | --- | --- |
| 失败 | 发送前参数或凭据被拒绝 | 不收费 | 修正输入后再决定 |
| 成功 | 返回业务数据 | 按接口计费规则 | 不要重复提交同一请求 |
| 不确定 / 超时 | 未收到最终结果 | 未知 | 先核对原请求 |

## 范围、数据与计费

- **执行和计费：**逐次检查并执行；空结果也可能按所选规则收费。
- **采样边界：**仅公开目录；没有后台订单、客户或真实收入。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [google-shopping-research-mcp](https://www.npmjs.com/package/@openanysi/google-shopping-research-mcp)：Google Shopping 商品报价研究。
- [amazon-review-research-mcp](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp)：Amazon 商品详情、可筛选普通评论样本与平台精选评论研究（支持 URL/ASIN）。
- [competitor-seo-research-mcp](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp)：域名排名关键词样本、外链摘要与关键词指标查询。

## 开发

见英文 [CONTRIBUTING.md](../CONTRIBUTING.md)，包含安装、验证及指南维护说明。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是 B2A（Business-to-Agent）网关，连接 AI Agent 与模型、数据 API 和工具。一个 API Key、一个共享余额，通过 MCP 或 REST 即可接入。按使用付费，无需月费订阅。

使用 `search_openany_capabilities` 或连接 [OpenAny 通用 MCP](https://mcp.openany.si/) 扩展能力。

## 联系我们

- 社区交流与使用讨论：[Telegram 社区](https://t.me/openanylabs)
- 接入支持与商务合作：[team@openany.si](mailto:team@openany.si)

## 许可证

[Apache-2.0](../LICENSE)

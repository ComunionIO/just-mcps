# google-shopping-research-mcp：Google Shopping 商品报价研究 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供 Google Shopping 商品报价研究。本地 `stdio` 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/google-shopping-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/google-shopping-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

在明确国家和语言背景下比较 Google Shopping 商品搜索观察。把商家身份、展示价格文本、配送文本和目标链接放在一起。

本包用于 Agent 发现商品报价，不管理商家账号，也不确认结算总价。

**适合 / 不适合**

- **适合：**按给定查询发现商家报价候选。
- **适合：**在同一市场内比较展示价格与配送表述。
- **适合：**整理需要继续核查商品页面的候选表。
- **适合：**仅分析用户提供的记录，不增加采集。
- **不适合：**工具参考未开放的操作和筛选；覆盖限制见下文。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择本 MCP](#为什么选择本-mcp)
- [可以构建与交付什么](#可以构建与交付什么)
- [工具参考](#工具参考)
- [兼容备用路径](#兼容备用路径)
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
npx -y @openanysi/google-shopping-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "google-shopping-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/google-shopping-research-mcp"],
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
claude mcp add --transport stdio google-shopping-research-mcp -- npx -y @openanysi/google-shopping-research-mcp
```

**Codex**

```bash
codex mcp add google-shopping-research-mcp -- npx -y @openanysi/google-shopping-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **搜索 Google Shopping 结果：**通过 `search_shopping` 独立读取；输入和可用字段见工具参考。
- **保留比较口径：**记录商品查询 / 市场、报价来源、规格 / 卖家，缺失字段标未知。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。
- **相关能力发现：**当本领域需要其他操作时查看 OpenAny 目录；发现结果不会自动调用或安装。
- **客户端证据导出：**按下方领域证据列整理返回记录；CSV / Markdown 导出由客户端文件工具完成。

## 示例提示词

- “比较指定商品查询与市场的 Google Shopping 结果样本。”
- “按我提供的国家和语言搜索商品，只比较商品背景匹配的返回报价。”
- “区分价格观察与结账总额，标记缺失运费或规格信息。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 方案 | 适用任务 | 接入与边界 |
| --- | --- | --- |
| 本 MCP | 研究 Shopping 返回的商品报价 | 使用 OpenAny Key；支持 query、gl/hl 及已开放分页输入。 |
| [Google Merchant API](https://developers.google.com/merchant/api/overview) | 管理自身 Merchant Center 商品与账号 | 需要商家集成和账号设置，用途是商品管理。 |
| [自建浏览器流程](https://playwright.dev/docs/locators) | 提取额外可见页面背景 | 自行维护定位、本地化及价格、商家字段的解释。 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 商家报价候选表 | 使用一致的 gl/hl 搜索 query | 展示价格字符串、商家及待核查链接。 |
| 报价覆盖简报 | 检查结果实际含有哪些字段 | 配送背景与缺失的比较字段。 |

## 工具参考

共 **4 个工具**：1 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_shopping` | `gl` (string, optional); `hl` (string, optional); `num` (integer, optional; 40); `page` (integer, optional); `query` (string, required) | 搜索 Google Shopping 结果 | `title`, `price`, `link`, `productId`；字段与完整性取决于实际来源。 |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

报价时点、货币及卖家不同需分开；不自动购买。

### 已记录输出示例

选取 **2026-12-03** 已记录 `search_shopping` 结果中的部分业务字段，省略身份、正文、URL 与外层包装；本片段不是固定输出 Schema。

```json
{
  "position": 1,
  "price": "$14.99"
}
```

**观察边界：**示例价格为字符串。这条记录没有评分、评论量或独立币种字段。缺失值标未知，不能仅凭货币符号完成跨市场归一化。

### 免费辅助工具

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | 必填 `tool_name`，取数据工具名 | 查看参数、价格与限制 |
| `get_workflow` | 必填 `workflow`；可选 `language`，zh/en，默认 zh | 读取指南；英文传 `language: "en"` |
| `search_openany_capabilities` | 必填 `query`，1–256 字符；可选 `limit`，1–10，默认 5 | 查找候选能力，不执行 |

## 兼容备用路径

以下工具默认启用兼容备用。使用 `get_tool_info` 检查两路报价；一次请求最多两次物理尝试，仅明确安全、未收费的失败可切换。执行或计费未知、超时、参数或鉴权错误，以及成功但为空或部分结果均不切换。

| 工具 | 备用范围 |
| --- | --- |
| `search_shopping` | 购物搜索首页，保留关键词、语言、国家及请求数量；后续页不切换。 |

仅上述工具支持 `allow_fallback`（可选布尔值，默认 `true`）和 `max_total_cost_usd`（可选正十进制 USD 字符串，最多六位小数）。默认总额上限取已检查的主备报价较大值；已有 `max_cost_usd` 仍为更严格上限。`allow_fallback: false` 仅使用主路径。备用布局与覆盖可能不同，应保留原始来源与样本标记，游标不跨路径使用。

## 内置工作流指南

`get_workflow` 返回供客户端使用的说明，本身不调用数据或模型；英文指南传 `language: "en"`。

| 指南 ID | 适用任务 | 内容 |
| --- | --- | --- |
| `research` | 选择本领域采集路径 | 核对可用工具、输入标识和采样边界。 |
| `evidence_brief` | 根据已有材料撰写简报 | 保留来源、比较口径、缺失信息与后续问题。 |

### 可选 companion Skill

[领域 Skill](../skills/google-shopping-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“按我提供的国家和语言搜索商品，只比较商品背景匹配的返回报价。”

**客户端执行方式：**

1. 加载 `research`，明确对象、范围和预算，选择实际需要的工具：`search_shopping`。
2. 通过 `get_tool_info` 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 明确 query、国家和语言，再比较返回的购物记录。保留卖家、规格、币种与观察时间，续页不能复用另一条路由的游标。
4. 按以下列保留证据：商品查询 / 市场 | 报价来源 | 规格 / 卖家 | 价格 / 币种 | 采集时间 | 缺失条件。缺失字段标未知。
5. 加载 `evidence_brief`，写出有证据支持的发现与后续问题；有文件工具时再导出 Markdown / CSV。

## 常见问题

### 每条结果都能按评分或评论量排名吗？

不能。已观察示例缺少这些字段。仅使用实际存在且可比的证据，缺失评分或评论量标未知。

### 如何保持市场比较口径一致？

为 query 设置目标 gl 和 hl，保留商家及配送背景，并在目标页面核对币种与最终条款。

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
- **采样边界：**报价时点、货币及卖家不同需分开；不自动购买。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [shopify-store-research-mcp](https://www.npmjs.com/package/@openanysi/shopify-store-research-mcp)：已知 Shopify 店铺公开商品目录研究。
- [walmart-product-research-mcp](https://www.npmjs.com/package/@openanysi/walmart-product-research-mcp)：Walmart 商品搜索与商品资料比较。
- [amazon-review-research-mcp](https://www.npmjs.com/package/@openanysi/amazon-review-research-mcp)：Amazon 商品详情、可筛选普通评论样本与平台精选评论研究（支持 URL/ASIN）。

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

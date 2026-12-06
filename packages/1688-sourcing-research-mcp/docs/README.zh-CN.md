# 1688-sourcing-research-mcp：1688 采购调研 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供 1688 商品、工厂和采购线索比较。本地 `stdio` 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/1688-sourcing-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/1688-sourcing-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

通过三个独立工具研究 1688 批发商品、工厂线索与商品详情。商品搜索支持 MOQ 和价格条件，工厂搜索有独立排序选项，适合采购团队比较某类商品或核查已知商品。

客户端可整理保留规格、数量条件、币种和供应商核实问题的寻源清单。

**适合 / 不适合**

- **适合：**按指定 MOQ 和价格条件初筛批发商品。
- **适合：**独立寻找工厂线索，不与商品列表混为一谈。
- **适合：**核查已确认商品 ID 的规格和报价条件。
- **适合：**仅分析用户提供的已有材料，不为写报告新增采集。
- **不适合：**使用工具未开放的操作或筛选，或将样本当作完整覆盖；具体范围见 FAQ。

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
npx -y @openanysi/1688-sourcing-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "1688-sourcing-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/1688-sourcing-research-mcp"],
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
claude mcp add --transport stdio 1688-sourcing-research-mcp -- npx -y @openanysi/1688-sourcing-research-mcp
```

**Codex**

```bash
codex mcp add 1688-sourcing-research-mcp -- npx -y @openanysi/1688-sourcing-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **搜索 1688 商品：**通过 `search_products` 独立读取；输入和可用字段见工具参考。
- **搜索工厂线索：**通过 `search_factories` 独立读取；输入和可用字段见工具参考。
- **读取商品详情：**通过 `get_product` 独立读取；输入和可用字段见工具参考。
- **保留比较口径：**记录商品 ID / 工厂来源、规格、数量 / MOQ，缺失字段标未知。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。

## 示例提示词

- “为批发咖啡配件建立 1688 商品与工厂线索清单。”
- “按我的 MOQ 和价格范围搜索咖啡配件商品，另外使用 `repurchase_rate` 排序工厂线索。”
- “比较选中 `item_id` 的规格与报价条件，区分工厂线索和认证供应商。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 方案 | 适用任务 | 接入与边界 |
| --- | --- | --- |
| 本 MCP | 批发商品、工厂线索与选中商品研究 | 使用 OpenAny Key；商品 MOQ、价格条件与工厂排序分别属于不同工具。 |
| [1688 网站](https://www.1688.com/) | 可视化查看报价及沟通供应商 | 通过市场页面查看所展示报价、与卖家沟通并确认商业条款。 |
| [自建浏览器流程](https://playwright.dev/docs/locators) | 定制提取与核对流程 | 维护页面交互与会话，另行核实供应商资质。 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 商品初筛 | 通过 `search_products` 使用已支持的 MOQ 和价格筛选 | 含选样条件和价格背景的商品参考 |
| 工厂线索比较 | 独立搜索工厂，查看其支持的排序 | 工厂参考与资质核查问题 |
| 供应商跟进简报 | 读取选中商品详情，保留数量与规格条件 | 采购前需确认的规格缺口和报价条款 |

## 工具参考

共 **6 个工具**：3 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_products` | `query` (string, required); `page` (integer, optional); `page_size` (integer, optional); `moq` (integer, optional); `sort` (string, optional; default, sales, `price_up`, `price_down`); `min_price` (string, optional); `max_price` (string, optional) | 搜索 1688 商品 | `item_id`, `price`, `title`; provider-dependent. |
| `search_factories` | `query` (string, required); `page` (integer, optional); `page_size` (integer, optional); `sort` (string, optional; default, `repurchase_rate`) | 搜索工厂线索 | `company_name`, `location`, `user_id`; provider-dependent. |
| `get_product` | `item_id` (string, required); `language` (string, optional; en, zh, ru, th, pt, es, tr, vi, ja, ko) | 读取商品详情 | `created_at`, `currency`, `item_id`, `title`; provider-dependent. |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

工厂搜索命中不等于资质认证；运费与起订量按返回核对。

### 已记录输出示例

选取 **2026-12-03** 已记录 `get_product` 结果中的部分业务字段，省略身份、正文、URL 与外层包装；本片段不是固定输出 Schema。

```json
{
  "currency": "CNY",
  "moq": 1,
  "is_sold_out": false,
  "price_info": {
    "price_min": "2.20",
    "price_max": "17.00"
  }
}
```

**观察边界：**已记录商品带有价格区间和 MOQ。最低价不能代表所有规格或数量的报价，`is_sold_out` 也不能证明供应商资质或最终商业条款。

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

[领域 Skill](../skills/1688-sourcing-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“按我的 MOQ 和价格范围搜索咖啡配件商品，另外使用 `repurchase_rate` 排序工厂线索。”

**客户端执行方式：**

1. 加载 `research`，明确对象、范围和预算，选择实际需要的工具：`search_products`, `search_factories`, `get_product`。
2. 通过 `get_tool_info` 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 商品搜索使用已支持的 MOQ 和价格条件，工厂搜索使用自己的排序，再按核实 `item_id` 查看详情。保留数量阶梯、规格与币种。
4. 按以下列保留证据：商品 ID / 工厂来源 | 规格 | 数量 / MOQ | 价格 / 币种 | 采集日期 | 核实问题。缺失字段标未知。
5. 加载 `evidence_brief`，写出有证据支持的发现与后续问题；有文件工具时再导出 Markdown / CSV。

## 常见问题

### 商品和工厂能共用筛选吗？

不能。商品搜索提供 `moq`、`min_price`、`max_price` 及自己的排序；工厂搜索单独支持 `sort=repurchase_rate`，应分别检查工具。

### 工厂命中代表供应商已认证吗？

不代表。它只是寻源线索，资质、包装、数量和商业条款需与供应商确认；本 MCP 不下单或联系卖家。

### 需要平台登录或 Cookie 吗？

数据请求使用 `OPENANY_API_KEY`，MCP 不接收个人平台登录或浏览器 Cookie；访问仍限于已开放的只读操作。

### 有哪些费用，哪些工具免 Key？

Apache-2.0 软件包没有 MCP 订阅费；3 个辅助工具免费免 Key，3 个数据工具通过 `get_tool_info` 查看当前 OpenAny 价格，客户端模型另行计费。

### 如何接入客户端和导出简报？

使用本地 `stdio`；JSON 示例适用于 `mcpServers` 宿主。英文 `get_workflow` 指南传 `language: "en"`。分析和可用的 Markdown / CSV 导出由客户端完成，缺失事实保持未知。

### 调用超时怎么办？

保留原请求 ID，核对执行和收费情况后再决定下一步；未知状态的请求不自动重放。

## 错误处理与重试

| 执行状态 | 常见情况 | 收费情况 | 是否可重试 |
| --- | --- | --- | --- |
| 失败 | 发送前参数或凭据被拒绝 | 不收费 | 修正输入后再决定 |
| 成功 | 返回业务数据 | 按接口计费规则 | 不要重复提交同一请求 |
| 不确定 / 超时 | 未收到最终结果 | 未知 | 先核对原请求 |

## 范围、数据与计费

- **执行和计费：**逐次检查并执行；空结果也可能按所选规则收费。
- **采样边界：**工厂搜索命中不等于资质认证；运费与起订量按返回核对。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [taobao-product-research-mcp](https://www.npmjs.com/package/@openanysi/taobao-product-research-mcp)：淘宝天猫商品与评论研究。
- [aliexpress-product-research-mcp](https://www.npmjs.com/package/@openanysi/aliexpress-product-research-mcp)：AliExpress 商品搜索与商品资料比较。
- [import-supply-chain-research-mcp](https://www.npmjs.com/package/@openanysi/import-supply-chain-research-mcp)：进口商、供应商及公开提单线索研究。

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

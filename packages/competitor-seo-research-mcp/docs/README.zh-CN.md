# competitor-seo-research-mcp：竞品 SEO、关键词差距与外链研究 MCP

面向竞品 SEO 和关键词差距研究的 MCP 服务，提供域名排名关键词、外链概览、关键词指标及双语工作流指南。适用于 Claude、Cursor 及其他 AI Agent。由 [OpenAny](https://openany.si/) 提供支持。

[![npm version](https://img.shields.io/npm/v/@openanysi/competitor-seo-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概述

`@openanysi/competitor-seo-research-mcp` 是由 [OpenAny](https://openany.si/) 提供支持的轻量竞品 SEO 与关键词差距 MCP（Model Context Protocol）服务。可直接用于 **Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 及任何标准本地 `stdio` MCP 客户端。

快速研究域名，无需订阅复杂的 SEO SaaS。只需一个 OpenAny API Key，Agent 即可获取竞品域名的排名关键词样本、比较域名外链概览、查询目标关键词短名单的指标，并按照内置双语指南交付关键词差距表、外链对比和按优先级排列的内容计划。

**适合与不适合的任务**

- **适合：** 在一致市场和语言设置下获取竞品排名关键词样本。
- **适合：** 比较域名外链概览，研究候选关键词指标。
- **适合：** 在 Claude 或 Cursor 中整理有来源、按优先级排列的内容计划。
- **不适合：** 全站抓取、完整外链导出或保证流量/排名增长。
- **不适合：** 发布页面、修改链接或操作搜索引擎账号。
- **不适合：** 将样本中的缺词视为某域名从未获得该词排名的证明。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择 competitor-seo-research-mcp？](#为什么选择-competitor-seo-research-mcp)
- [可以构建和交付什么](#可以构建和交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [端到端示例：竞品关键词差距与内容计划](#端到端示例竞品关键词差距与内容计划)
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
npx -y @openanysi/competitor-seo-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "competitor-seo-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/competitor-seo-research-mcp"],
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
claude mcp add --transport stdio competitor-seo-research-mcp -- npx -y @openanysi/competitor-seo-research-mcp
```

**Codex**

```bash
codex mcp add competitor-seo-research-mcp -- npx -y @openanysi/competitor-seo-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证是否可用

重启或刷新客户端后，可以尝试：

- **无需 API Key：** *“使用 `get_tool_info` 查看 `get_ranked_keywords`，再通过 `get_workflow` 加载 `keyword_gap`，设置 `language: "en"`。解释参数和当前价格，不获取 SEO 数据。”*
- **配置 API Key 后：** *“在相同地区、语言和排序规则下，比较 `mydomain.com` 与 `competitor.com`，每个域名最多使用 20 个排名关键词。先查看当前价格，并遵守我批准的预算。”*

## 核心特性

- **按次付费的竞品 SEO：** 使用 `OPENANY_API_KEY` 鉴权，无需另行订阅 SEO 平台。
- **域名排名关键词：** 按域名获取排名关键词样本，可控制 `language`、`location`、`limit`、`offset` 和 `order_by`。
- **域名外链概览：** 比较外链数和引用域名，使用 `include_subdomains` 明确控制子域名范围。
- **关键词指标查询：** 获取所提供目标关键词短名单的可用搜索指标，辅助确定内容规划优先级。
- **单次请求费用上限：** 三个数据工具均支持可选的 `max_cost_usd` 上限，并可通过 `get_tool_info` 查看实时价格。
- **内置双语 SEO 指南：** 按需加载中文或英文的 `keyword_gap`、`backlink_comparison` 和 `content_opportunities` 指南。
- **使用客户端模型分析与发现 OpenAny 能力：** 利用客户端自己的 LLM 汇总并导出 CSV/Markdown，通过 `search_openany_capabilities` 将 SEO 与 AI 搜索可见性或广告研究结合。

## 示例提示词

- *“在相同市场比较这两个域名，区分共同关键词和我方返回样本中缺失的词，并排除我们的品牌词。”*
- *“使用 `include_subdomains: true` 比较这些域名的外链概览，分别报告链接数和引用域名数。”*
- *“根据这份关键词短名单起草内容计划。仅在必要时获取关键词指标，缺失值保留为未知。”*
- *“为 `competitor.com` 编写竞品 SEO 简报，并将关键词差距表导出为 CSV。”*
- *“仅使用我提供的 SEO 导出文件起草竞品简报，不采集新数据。”*

## 为什么选择 competitor-seo-research-mcp？

| 你关心的问题 | 我们如何处理 | 对你的价值 |
| --- | --- | --- |
| **按实际用量开展 SEO 研究** | 通过 `OPENANY_API_KEY` 按次付费，使用 `get_tool_info` 查看实时价格 | 以透明的用量费用进行临时竞品审查 |
| **保证域名间样本可比** | 明确要求 `location`、`language`、`order_by` 和 `include_subdomains` 一致 | 避免在不同口径下比较关键词和外链 |
| **内置 SEO 工作流结构** | 提供关键词差距、外链比较和内容机会 3 份双语指南 | 将原始域名指标转化为按优先级排列的内容简报 |
| **单次请求预算约束** | 每次数据调用都支持可选的 `max_cost_usd` | 让 Agent 驱动的 SEO 探索保持在批准支出内 |
| **继续使用自己的 Agent 和 LLM** | 客户端控制分页、聚类、分析和 CSV/Markdown 导出 | 可在 Cursor、Claude Desktop 或现有内容工作流中使用 |
| **将 SEO 与 GEO/AEO 结合** | 内置 `search_openany_capabilities` 目录发现工具 | 同一个 OpenAny Key 可用于 Google AI Overview 和 ChatGPT 可见性研究 |

### 关键词样本与完整 SEO 审查的区别

| 维度 | 本 MCP | 需要额外工作的部分 |
| --- | --- | --- |
| 覆盖 | 每次返回一份排名样本、关键词指标响应或外链概览 | 全域名抓取和逐条外链清单 |
| 比较 | 显式设置地区、语言、排序和子域名范围 | 更广泛结论需匹配范围与采集背景 |
| 操作 | 提供只读证据，由客户端进行内容规划 | 发布、技术 SEO 修复和实际排名变化测量 |

## 可以构建和交付什么

| 使用场景 | Agent 如何执行 | 典型交付物 |
| --- | --- | --- |
| **关键词差距研究** | 获取你方域名与竞品的排名关键词样本 | 注明市场/排序范围的共同与缺失关键词差距表 |
| **外链情况比较** | 使用一致的子域名设置获取外链概览 | 外链与引用域名的并排对照 |
| **内容机会规划** | 通过 `get_keyword_metrics` 评估候选关键词 | 按优先级排列的选题清单和有指标支撑的内容简报 |
| **结构化 SEO 导出** | 使用客户端本地文件工具保存采集表格 | 清晰的 CSV 表格或 Markdown 竞品 SEO 报告 |

## 工具参考

本 MCP 服务提供 **6 个工具**：3 个原子数据工具（需要 `OPENANY_API_KEY`），以及 3 个免费且无需 Key 的辅助工具。每个数据工具发出一次请求。

### 数据工具

| 工具 | 必填输入 | 可选输入 | 行为 |
| --- | --- | --- | --- |
| `get_ranked_keywords` | `domain` | `language`, `location`, `limit`, `offset`, `order_by`, `max_cost_usd` | 获取一个域名可用的排名关键词与指标 |
| `get_backlink_summary` | `domain` | `include_subdomains`, `max_cost_usd` | 获取一个域名可用的外链概览 |
| `get_keyword_metrics` | `keywords` | `language`, `location`, `max_cost_usd` | 获取非空关键词数组对应的可用指标 |

`domain` 不要包含协议或开头的 `www.`。`language` 为字符串代码；`location` 为整数代码。对于 `get_ranked_keywords`，`limit` 为 `1–1000`，`offset` 为非负整数，`order_by` 接受 `position_asc`、`position_desc`、`volume_desc` 或 `etv_desc`。不会自动分批或分页。

#### 典型返回字段

| 工具 | 返回数据概览 | 证据范围 |
| --- | --- | --- |
| `get_ranked_keywords` | 可用关键词、排名位置、流量估算、搜索量、CPC、难度和意图。 | API 能力说明；具体字段名可能变化 |
| `get_backlink_summary` | 可用外链总数、引用域名数、权威度排名、垃圾评分和失效链接数。 | API 能力说明；具体字段名可能变化 |
| `get_keyword_metrics` | 所给关键词的可用搜索量、CPC、竞争度、难度和搜索意图。 | API 能力说明；具体字段名可能变化 |

服务端转发所选 API 的业务响应，并未定义固定输出 Schema。上表区分真实响应样本、公开样例和文档能力说明，不构成必有字段契约。字段名称、存在性、完整性和续页元数据均**依数据源而定（provider-dependent）**。缺失字段保留为未知；续页值只能用于对应工具实际提供的输入参数。

### 辅助工具（免费，无需 API Key）

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | `tool_name`（必填，取 3 个数据工具名称之一） | 返回当前输入 Schema、使用价格及已知限制 |
| `get_workflow` | `workflow`（必填：`keyword_gap` / `backlink_comparison` / `content_opportunities`）；`language`（可选：`zh` 或 `en`，默认 `zh`） | 加载双语 SEO 任务指南和输出模板 |
| `search_openany_capabilities` | `query`（必填，1–256 字符）；`limit`（可选，1–10，默认 5） | 发现相关 OpenAny API 和模型，不执行这些能力 |

## 内置工作流指南

在执行多步骤竞品审查前，调用 `get_workflow` 并设置 `language: "en"`，即可获取英文指南。

| 指南 ID | 适用任务 | 提供的内容 |
| --- | --- | --- |
| `keyword_gap` | 比较不同域名的排名关键词 | 市场/排序口径一致规则、品牌词筛选和差距表模板 |
| `backlink_comparison` | 审查域名权威性和链接概览 | 子域名口径对齐规则，以及链接数与引用域名数比较 |
| `content_opportunities` | 确定内容目标关键词的优先级 | 指标评估步骤和有事实依据的内容简报模板 |

## 端到端示例：竞品关键词差距与内容计划

**提示词：** *“在美国英语市场（`location: 2840`、`language: "en"`）比较 `mydomain.com` 和 `competitor.com`，分别获取搜索量最高的前 25 个排名关键词，比较外链概览，并提出 5 个内容机会。”*

**Agent 的执行方式：**

1. 通过 `get_workflow` 加载 `keyword_gap` 和 `content_opportunities`（`language: "en"`），并通过 `get_tool_info` 查看当前价格。
2. 对两个域名调用 `get_ranked_keywords`，使用一致的 `location`、`language`、`order_by: "volume_desc"` 和 `limit: 25`。
3. 对两个域名调用 `get_backlink_summary`，使用相同的 `include_subdomains` 设置。
4. 区分共同关键词与仅竞品返回的关键词，可选用 `get_keyword_metrics` 检查候选词，并起草 5 份按优先级排列的内容简报（启用文件工具时可导出 CSV/Markdown）。

## 常见问题

### competitor-seo-research-mcp 如何收费？

开源 MCP 包免费使用，无需支付 MCP 订阅费。3 个辅助工具免费且无需 API Key；3 个数据工具按所选 OpenAny API 的当前价格和计费单位收费。调用前通过 `get_tool_info` 查看价格；费用可能取决于 API 和数量。客户端自身的 LLM 用量另计。

### 会抓取整个网站或自动提升排名吗？

不会。它读取关键词样本、外链概览和关键词指标；Agent 负责内容规划，抓取、发布和排名测量需要另行完成。

### 支持 Cursor、Claude Desktop 和 Claude Code 吗？

支持。本服务采用标准本地 `stdio` MCP。采用 `mcpServers` 格式的客户端可使用上方配置；其他宿主可通过各自的 MCP 设置或 CLI 注册相同的 `npx` 命令、参数及 `OPENANY_API_KEY`。

### 需要另行订阅 SEO 平台吗？

不需要。数据请求通过 `OPENANY_API_KEY` 鉴权并按次计费，每个数据工具均支持可选的单次请求 `max_cost_usd` 上限。

### 竞品与关键词差距分析可以获取哪些 SEO 数据？

域名排名关键词（`get_ranked_keywords`）、域名外链概览（`get_backlink_summary`），以及提供的关键词短名单指标（`get_keyword_metrics`）。

### 可以不填 OpenAny API Key 试用吗？

可以。省略 `env` 后，可通过 `get_tool_info` 查看实时参数和价格，通过 `get_workflow` 加载双语 SEO 指南，并通过 `search_openany_capabilities` 搜索相关能力。

### 可以将关键词差距表导出为 CSV 或 Markdown 吗？

可以。如果 MCP 客户端启用了本地文件写入工具，Agent 可直接保存结构化 CSV 或 Markdown 报告；否则在聊天中输出格式化文本。

### 请求超时后应如何处理？

重试前，先检查返回的请求 ID 和错误状态。为防止意外重复收费，服务端不会自动重放付费业务请求。

## 错误处理与重试

| 执行状态 | 典型表现 | 是否计费？ | 可以安全重试吗？ |
| --- | --- | --- | --- |
| **失败** | 发出请求前发现域名/参数无效、超出 `max_cost_usd` 或缺少 API Key | 否 | 可以，先修正输入或预算 |
| **成功** | 返回业务数据（排名关键词、外链概览或关键词指标） | 是 | 不要重新提交 |
| **不确定／超时** | 在收到最终状态前请求超时或连接中断 | 未知 | 先核查原请求状态，再决定是否重试 |

## 范围、数据与计费说明

- **执行与计费：** 数据操作虽为只读，仍会按当前单次调用费率计入你的 OpenAny 账户。请提前查看 `get_tool_info`，并按需使用 `max_cost_usd`。分析和简报撰写消耗客户端自身的 LLM 配额。
- **采样与数据边界：** 每次调用返回一页样本或一份概览，不会抓取整个域名。关键词差距反映所比较的样本，以及声明的市场/排序设置。
- **报告标准：** 区分**观察到的指标**、**市场/子域名范围**、**分析**、**内容建议**和**样本覆盖情况**。缺失值标记为未知。
- **网络与隐私：**通过 stdio 在本地运行不代表离线执行；为完成所选请求，查询输入会发送给 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [ai-search-visibility-mcp](https://www.npmjs.com/package/@openanysi/ai-search-visibility-mcp)：Google AI Overview、Google AI Mode 答案与索引 Google/ChatGPT 品牌及域名提及检索。
- [website-quality-audit-mcp](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp)：发现站点地图 URL，读取单页技术检查与 Lighthouse 审计数据。
- [ad-creative-research-mcp](https://www.npmjs.com/package/@openanysi/ad-creative-research-mcp)：Meta 广告库搜索、创意详情、视频语音转录与 Google 广告主公开广告列表。

## 开发

本地源码配置、测试和贡献检查见 [CONTRIBUTING.md](../CONTRIBUTING.md)。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是面向 AI Agent 的 **B2A（Business-to-Agent）市场**，提供 **AI 模型、数据与业务 API、工具／MCP 服务以及可直接调用的 Runs**。开发者和 Agent 通过一个 OpenAny API Key 即可按次付费访问外部资源，无需分别维护供应商集成或订阅月费服务。

`competitor-seo-research-mcp` 专注于竞品 SEO、关键词差距和外链研究。任务需要 AI 搜索可见性（GEO/AEO）、其他模型或额外工具时，Agent 可通过 `search_openany_capabilities` 发现相关能力，或连接通用 [OpenAny MCP](https://mcp.openany.si/)。

## 许可证

[Apache-2.0](../LICENSE)

## 联系我们

有问题、反馈或需要接入帮助？欢迎加入 [Telegram 社区](https://t.me/openanylabs)，或发送邮件至 [team@openany.si](mailto:team@openany.si)。

# ai-search-visibility-mcp：GEO／AEO AI 搜索可见性与品牌引用 MCP

面向 GEO／AEO 研究的 MCP 服务：查看 Google AI Overview 和 AI Mode 答案、Google／ChatGPT 品牌提及及域名引用，并提供双语指南。适用于 Claude、Cursor 等 AI Agent，由 [OpenAny](https://openany.si/) 提供支持。

[![npm version](https://img.shields.io/npm/v/@openanysi/ai-search-visibility-mcp.svg)](https://www.npmjs.com/package/@openanysi/ai-search-visibility-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概述

`@openanysi/ai-search-visibility-mcp` 是由 [OpenAny](https://openany.si/) 提供支持的轻量生成式引擎优化（GEO）及答案引擎优化（AEO）MCP（模型上下文协议）服务，可直接用于 **Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 以及支持本地 `stdio` 的标准 MCP 客户端。

只需一个 OpenAny API Key，Agent 就能查看针对购买决策问题的实时 Google AI Overview 和 Google AI Mode 答案，按域名或品牌关键词发现被索引的 Google AI Overview／ChatGPT 提及，区分品牌文字提及和实际域名引用，并将限定范围内的证据整理成竞品可见性简报。

**适合与不适合的任务**

- **适合：** 针对明确的买家问题查看 Google AI Overview 和 AI Mode 回答样本。
- **适合：** 按明确筛选条件研究索引中的 Google 或 ChatGPT 品牌/域名提及。
- **适合：** 在 Claude 或 Cursor 中整理附来源的 GEO/AEO 简报和对照表。
- **不适合：** 计算全网可见性评分、具有代表性的声量份额或保证 AI 推荐。
- **不适合：** 自动修改网站、发布内容或提升排名。
- **不适合：** 假设每个回答渠道都支持地区控制或分页。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择 ai-search-visibility-mcp？](#为什么选择-ai-search-visibility-mcp)
- [可以构建和交付什么](#可以构建和交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [端到端示例：GEO／AEO 引用审查与竞品简报](#端到端示例geoaeo-引用审查与竞品简报)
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
npx -y @openanysi/ai-search-visibility-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "ai-search-visibility-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/ai-search-visibility-mcp"],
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
claude mcp add --transport stdio ai-search-visibility-mcp -- npx -y @openanysi/ai-search-visibility-mcp
```

**Codex**

```bash
codex mcp add ai-search-visibility-mcp -- npx -y @openanysi/ai-search-visibility-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证是否可用

重启或刷新客户端后，可以尝试：

- **无需 API Key：** *“通过 `get_tool_info` 查看 `get_ai_overview`，再用 `get_workflow` 加载 `answer_citation_audit`，指定 `language: "en"`。展示审查计划和当前价格，不进行数据调用。”*
- **需要 API Key：** *“在已批准的预算内确认当前价格后，为我的购买决策问题查看一条 Google AI Overview，提供证据说明是否提到我的品牌，以及是否引用我的域名。”*

## 核心特性

- **实时 Google AI 答案查看：**通过 `get_ai_overview` 和 `get_ai_mode` 获取具体购买决策查询的 Google AI Overview 与 Google AI Mode 实时答案。
- **Google 与 ChatGPT 索引提及：**通过 `find_domain_mentions` 或 `find_brand_mentions`，在 `google` 和 `chat_gpt` 中查找与域名或品牌短语相关的已索引答案。
- **区分引用与提及：**内置审查规则将答案可用性、普通品牌提及、被引用域名和常规搜索结果展示分别处理。
- **单次请求费用上限：**4 个数据工具均支持可选的 `max_cost_usd`；调用前可通过 `get_tool_info` 检查当前价格。
- **内置 GEO／AEO 指南：**按需加载双语（`zh` / `en`）引用审查、品牌提及研究和竞品可见性简报指南。
- **客户端模型分析与导出：**使用客户端自有 LLM 汇总简报；具备文件工具时导出 Markdown 或 CSV。
- **OpenAny 生态发现：**通过 `search_openany_capabilities`，将 AI 可见性研究与竞品 SEO 或其他 API 能力结合。

## 示例提示词

- *“针对同一个购买决策问题，比较 Google AI Overview 和 Google AI Mode。先查看两项价格并确认预算。”*
- *“查找最多 5 条提及 `example.com` 的 Google 索引答案，再区分域名引用与搜索结果展示。”*
- *“按英文查找我的品牌关键词在 ChatGPT 索引中的提及（地区代码 `2840`），保留返回日期和未知字段。”*
- *“围绕这 5 个购买决策问题，比较我的品牌和两家竞品的可见性，撰写带来源的 GEO／AEO 简报。”*
- *“只使用我提供的答案快照，撰写竞品可见性简报，不获取新数据。”*

## 为什么选择 ai-search-visibility-mcp？

| 你关心的问题 | 我们如何处理 | 对你的价值 |
| --- | --- | --- |
| **跟踪多个 AI 答案渠道的可见性** | 覆盖 Google AI Overview、Google AI Mode 及 ChatGPT／Google 索引提及 | 在一个 MCP 中审查实时 Google 答案和已索引的 AI 提及 |
| **按次付费的 GEO／AEO 研究，不绑定 SaaS** | 使用 `OPENANY_API_KEY`，通过 `get_tool_info` 查看实时价格，设置 `max_cost_usd` | 无需昂贵的 AI 跟踪月费订阅，即可做聚焦审查 |
| **严谨区分引用与提及证据** | 指南分别处理答案出现、品牌提及、被引用域名和证据缺口 | 避免基于小样本生成误导性的“可见性评分” |
| **继续使用自己的 Agent 和 LLM** | 客户端负责查询编排、预算范围、分析和 CSV/Markdown 导出 | 直接接入现有 SEO／内容 Agent 工作流 |
| **双语 GEO／AEO 模板** | 提供 `zh` 和 `en` 的审查与竞品简报指南 | 开箱即可产出一致、便于审阅的交付物 |
| **连接 GEO 与传统 SEO** | 内置 `search_openany_capabilities` 目录发现 | 复用同一个 OpenAny Key 获取排名关键词、外链等数据 |

### 在 GEO / AEO 审查中的定位

| 维度 | 本 MCP | 需要其他证据的部分 |
| --- | --- | --- |
| 直接回答 | 在支持的渠道针对给定问题发出一次回答请求 | 跨问题、时间和上下文的重复研究 |
| 索引提及 | 品牌或域名在所选语料中的匹配结果 | 声量份额结论所需的代表性分母 |
| 操作 | 只读获取证据，由客户端分析 | 网站修改、发布或已证实的排名提升 |

## 可以构建和交付什么

| 使用场景 | Agent 如何执行 | 典型交付物 |
| --- | --- | --- |
| **答案与引用审查** | 将购买决策问题发送到 Google AI Overview 或 AI Mode | 区分答案出现、品牌提及和被引用域名的带来源审查报告 |
| **品牌与域名提及发现** | 明确限定较小数量，查询 Google 或 ChatGPT 的索引提及 | 匹配问题、答案及可用参考来源的表格 |
| **竞品可见性简报** | 在声明的问题集内比较自身品牌与竞品 | 限定范围的 GEO／AEO 差距简报和有优先级的内容机会 |
| **结构化导出** | 使用客户端本地文件工具保存已收集快照 | 整洁的 CSV 表格或 Markdown GEO／AEO 报告 |

## 工具参考

本 MCP 提供 **7 个工具**：4 个需要 `OPENANY_API_KEY` 的原子数据工具，以及 3 个免费、免 Key 辅助工具。每次数据调用对应一次请求。

### 数据工具

| 工具 | 必填输入 | 可选输入 | 行为 |
| --- | --- | --- | --- |
| `get_ai_overview` | `query` | `max_cost_usd` | 获取一条实时 Google AI Overview 响应 |
| `get_ai_mode` | `query` | `max_cost_usd` | 获取一条实时 Google AI Mode 响应 |
| `find_domain_mentions` | `domain` | `platform`、`language`、`location`、`limit`、`max_cost_usd` | 搜索与域名相关的已索引答案 |
| `find_brand_mentions` | `keyword` | `platform`、`language`、`location`、`limit`、`max_cost_usd` | 搜索匹配品牌名称或短语的已索引答案 |

提及工具参数：`platform` 为 `google`（Google AI Overviews）或 `chat_gpt`；`language` 为语言代码，如 `en`；`location` 为整数地区代码，如 `2840`；`limit` 为 `1–1000`，建议显式选择较小数量。`domain` 只传 ASCII/Punycode 域名，不含协议、路径、端口或前置 `www.`。答案工具没有国家、语言或设备控制；提及工具没有日期范围、cursor 或 offset。

#### 典型返回字段

| 工具 | 返回数据概览 | 证据范围 |
| --- | --- | --- |
| `get_ai_overview` | `answer`, `answerMarkdown`, `prompt`, `citations` — 回答文本、问题上下文及返回时可用的引用记录。 | 已有真实响应样本 |
| `get_ai_mode` | `answer`, `answerMarkdown`, `prompt`, `citations` — 回答文本和问题上下文；引用列表可能为空。 | 已有真实响应样本 |
| `find_domain_mentions` | 可用时返回匹配域名的索引回答/提及记录；具体记录字段需查看返回数据。 | API 能力说明；具体字段名可能变化 |
| `find_brand_mentions` | 可用时返回匹配品牌关键词的索引回答/提及记录；覆盖情况取决于所选筛选条件。 | API 能力说明；具体字段名可能变化 |

服务端转发所选 API 的业务响应，并未定义固定输出 Schema。上表区分真实响应样本、公开样例和文档能力说明，不构成必有字段契约。字段名称、存在性、完整性和续页元数据均**依数据源而定（provider-dependent）**。缺失字段保留为未知；续页值只能用于对应工具实际提供的输入参数。

### 辅助工具（免费，无需 API Key）

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | 必填 `tool_name`，为 4 个数据工具名之一 | 返回当前输入 schema、使用价格及已知限制 |
| `get_workflow` | 必填 `workflow`：`answer_citation_audit` / `brand_mention_research` / `competitor_visibility_brief`；可选 `language`：`zh` 或 `en`，默认 `zh` | 加载完整的双语 GEO／AEO 任务指南 |
| `search_openany_capabilities` | 必填 `query`，1–256 个字符；可选 `limit`，1–10，默认 5 | 查找相关 OpenAny API 和模型，不执行它们 |

## 内置工作流指南

进行多步骤审查前，可调用 `get_workflow` 并指定 `language: "en"`，读取英文指南。

| 指南 ID | 适用任务 | 提供的内容 |
| --- | --- | --- |
| `answer_citation_audit` | 审查单个购买决策问题 | 区分提及、引用与不可用证据的规则 |
| `brand_mention_research` | 发现索引中的品牌／域名提及 | 平台与筛选范围定义，以及带来源的提及表模板 |
| `competitor_visibility_brief` | 跨问题集比较品牌 | 结构化竞品可见性矩阵和内容机会简报 |

## 端到端示例：GEO／AEO 引用审查与竞品简报

**提示词：** *“针对‘best CRM for small agencies’查看 Google AI Overview 和 AI Mode，查找最多 5 条提及 `example.com` 的 ChatGPT 索引记录，并在已批准预算内撰写竞品可见性简报。”*

**Agent 的执行方式：**

1. 通过 `get_workflow` 加载 `answer_citation_audit` 和 `competitor_visibility_brief`（`language: "en"`），再通过 `get_tool_info` 查看单次费率。
2. 为购买决策问题调用 `get_ai_overview` 和 `get_ai_mode`，设置 `max_cost_usd`，分别记录被引用域名与被提及品牌。
3. 调用 `find_domain_mentions`（`domain: "example.com"`、`platform: "chat_gpt"`、`limit: 5`），采样 ChatGPT 索引答案。
4. 将观察到的引用和提及与竞品比较，将不可用渠道标为未知。
5. 输出带来源的 GEO／AEO 简报；具备文件工具时导出 Markdown 或 CSV。

## 常见问题

### ai-search-visibility-mcp 如何收费？

开源 MCP 包免费使用，无需支付 MCP 订阅费。3 个辅助工具免费且无需 API Key；4 个数据工具按所选 OpenAny API 的当前价格和计费单位收费。调用前通过 `get_tool_info` 查看价格；费用可能取决于 API 和数量。客户端自身的 LLM 用量另计。

### 会自动提升 AI 搜索排名吗？

不会。它为 Agent 获取回答和提及证据，不修改内容，也不保证引用、排名或推荐频率。

### 支持 Cursor、Claude Desktop 和 Claude Code 吗？

支持。本服务采用标准本地 `stdio` MCP。采用 `mcpServers` 格式的客户端可使用上方配置；其他宿主可通过各自的 MCP 设置或 CLI 注册相同的 `npx` 命令、参数及 `OPENANY_API_KEY`。

### GEO 和 AEO 覆盖哪些 AI 搜索渠道？

按查询获取实时 Google AI Overview 与 Google AI Mode 答案；也可按域名或品牌关键词搜索 Google AI Overview（`google`）和 ChatGPT（`chat_gpt`）的索引提及。

### 可以控制单次费用，或免 API Key 试用吗？

可以。省略 `env` 即可通过 `get_tool_info` 查看当前价格，并通过 `get_workflow` 加载双语 GEO／AEO 指南。4 个数据工具也都支持可选的单次 `max_cost_usd` 上限。

### 它能衡量所有提示词中的全网声量占比吗？

不能。每次调用返回一条答案或一组索引提及样本。研究结果仅反映已声明的问题集与采集范围，不代表整个平台的声量占比。

### 可以把研究结果导出为 CSV 或 Markdown 吗？

可以。MCP 客户端启用本地文件写入工具时，Agent 可直接保存结构化表格和简报；否则在聊天中输出格式化文本。

### 请求超时后应如何处理？

重试前先查看返回的请求 ID 和错误状态。为避免意外重复扣费，服务不会自动重放付费业务请求。

## 错误处理与重试

| 执行状态 | 典型表现 | 是否计费？ | 可以安全重试吗？ |
| --- | --- | --- | --- |
| **失败** | 请求发出前发现无效域名／平台、超过 `max_cost_usd` 或缺少 API Key | 否 | 修正输入或预算后可以 |
| **成功** | 返回业务数据（AI 答案或索引提及记录） | 是 | 否，不要重复提交 |
| **不确定／超时** | 在收到最终状态前请求超时或连接中断 | 未知 | 先核查原请求状态，再决定是否重试 |

## 范围、数据与计费说明

- **执行与计费：**即使操作是只读，数据调用仍按当前单次费率从 OpenAny 账户计费。先查看 `get_tool_info`，按需设置 `max_cost_usd`。分析和撰写使用客户端自有 LLM 额度。
- **采样与数据边界：**每个工具只执行一次独立请求。索引提及覆盖因平台、语言和地区而异；样本中未出现，不证明品牌在全网没有可见性。
- **报告规范：**区分**观察到的答案／引用**、**来源域名／日期**、**分析**、**内容建议**及**样本覆盖**；缺失字段保持未知。
- **网络与隐私：**通过 stdio 在本地运行不代表离线执行；为完成所选请求，查询输入会发送给 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [competitor-seo-research-mcp](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp)：域名排名关键词样本、外链摘要与关键词指标查询。
- [website-quality-audit-mcp](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp)：发现站点地图 URL，读取单页技术检查与 Lighthouse 审计数据。
- [news-source-research-mcp](https://www.npmjs.com/package/@openanysi/news-source-research-mcp)：新闻检索与来源对照研究。

## 开发

本地源码配置、测试和贡献检查见 [CONTRIBUTING.md](../CONTRIBUTING.md)。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是面向 AI Agent 的 **B2A（Business-to-Agent）市场**，提供 **AI 模型、数据与业务 API、工具／MCP 服务以及可直接调用的 Runs**。开发者和 Agent 通过一个 OpenAny API Key 即可按次付费访问外部资源，无需分别维护供应商集成或订阅月费服务。

`ai-search-visibility-mcp` 聚焦 Google AI 答案与 ChatGPT 提及的 GEO／AEO 研究。需要传统 SEO 数据、其他模型或更多工具时，Agent 可以使用 `search_openany_capabilities` 发现相关能力，或连接通用 [OpenAny MCP](https://mcp.openany.si/)。

## 许可证

[Apache-2.0](../LICENSE)

## 联系我们

有问题、反馈或需要接入帮助？欢迎加入 [Telegram 社区](https://t.me/openanylabs)，或发送邮件至 [team@openany.si](mailto:team@openany.si)。

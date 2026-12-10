# app-review-research-mcp：应用商店评论调研 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供 App Store 与 Google Play 评论及需求研究。本地 `stdio` 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/app-review-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/app-review-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

本包面向产品经理与独立应用团队。研究范围包括搜索 Apple App Store 应用、读取 Apple App Store 评论样本、读取 Google Play 评论样本。

可交付的成果包括：按商店区分的反馈简报，将用户报告的问题关联到可用评论、缺失背景与产品假设。

**适合 / 不适合**

- **适合：**按主题或开发者发现 Apple App Store 候选，再确认数字应用 ID。
- **适合：**分别研究 App Store 与 Google Play 样本中的用户抱怨和功能诉求。
- **适合：**比较用户提供的应用，保留商店、筛选条件和样本量。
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
npx -y @openanysi/app-review-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "app-review-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/app-review-research-mcp"],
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
claude mcp add --transport stdio app-review-research-mcp -- npx -y @openanysi/app-review-research-mcp
```

**Codex**

```bash
codex mcp add app-review-research-mcp -- npx -y @openanysi/app-review-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **搜索 Apple App Store 应用：**通过 `search_apps` 独立读取；输入和可用字段见工具参考。
- **读取 Apple App Store 评论样本：**通过 `get_app_store_reviews` 独立读取；输入和可用字段见工具参考。
- **读取 Google Play 评论样本：**通过 `get_google_play_reviews` 独立读取；输入和可用字段见工具参考。
- **保留比较口径：**记录商店 / 应用标识、商店地区 / 筛选、评论证据，缺失字段标未知。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。

## 示例提示词

- “调查我指定的 iOS 与 Android 应用的新手引导抱怨和功能诉求。”
- “查找最多三个美国商店的 iPhone 习惯追踪应用，展示返回的 ID 和商店链接，等我选择后再采集最多 20 条评论。”
- “按我提供的 Android 包名读取少量包含 sync 或 login 的一星英文评论，先说明筛选和样本边界，再归纳抱怨。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 方案 | 适用任务 | 接入与边界 |
| --- | --- | --- |
| 本 MCP | 发现应用并分别研究不同商店评论 | 使用 OpenAny Key；Apple 应用搜索与两商店评论工具独立，不提供回复或发布操作。 |
| [Apple App Store Connect](https://developer.apple.com/documentation/appstoreconnectapi/customer-reviews) | 读取自己应用的评论 | 通过获授权的 App Store Connect 访问开发者评论管理能力。 |
| [Google Play Developer API](https://developers.google.com/android-publisher/reply-to-reviews) | 管理自身应用反馈 | 需要该应用的开发者授权，与公开竞品评论研究用途不同。 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| Apple 竞品初筛 | 在指定商店按主题或开发者搜索并核对应用 ID | 带可用元数据和商店链接的候选表 |
| 用户抱怨调查 | 读取选定应用样本，适用时使用 Google Play 筛选 | 含评论证据与缺失背景的问题聚类 |
| 功能机会简报 | 对比用户提供的应用并分开商店证据 | 产品假设、反例与验证问题 |

## 工具参考

共 **6 个工具**：3 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_apps` | `request` (object, required) | 搜索 Apple App Store 应用 | `description`, `id`, `link`, `price`, `rating`, `title`, `version`; provider-dependent. |
| `get_app_store_reviews` | `app_id` (string, required); `country` (string, optional); `cursor` (string, optional); `limit` (integer, optional, 1–100); `max_cost_usd` (string, optional) | 读取 Apple App Store 评论样本 | 原始响应；字段和完整性取决于实际数据接口（provider-dependent）。 |
| `get_google_play_reviews` | `app_id` (string, required); `limit` (integer, optional, 1–100); `rating` (integer, optional); `sort_by` (string, optional); `languages` (array, optional); `keywords` (array, optional); `max_cost_usd` (string, optional) | 读取 Google Play 评论样本 | `author`, `createdUtc`, `id`, `rating`, `text`, `version`; provider-dependent. |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

覆盖 Apple App Store 与 Google Play；Google Play 缺少发现入口需提供应用 ID；两个商店评分不混合，不承诺全量评论或下载量。

#### 嵌套请求结构

字段路径表示实际嵌套位置，不应改成顶层参数。数组使用 `[]` 表示元素；必填性按所属对象判断，其他条件以当前 `get_tool_info` 为准。

**`search_apps`**

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `request.category_id` | 可选 | integer (1–2147483647) 或 null |
| `request.country` | 可选 | string; ^[a-zA-Z]{2}$ |
| `request.device` | 可选 | "mobile", "tablet", "desktop" |
| `request.disallow_explicit` | 可选 | boolean |
| `request.lang` | 可选 | string; ^[a-zA-Z]{2,3}-[a-zA-Z]{2}$ |
| `request.num` | 可选 | integer (1–200) |
| `request.property` | 可选 | "developer" 或 null |
| `request.term` | 所属对象内必填 | string (长度 1–2048) |

#### 最小调用示例

以下为 `search_apps` 的参数结构示例，未执行真实业务请求。

```json
{
  "request": {
    "term": "habit tracker",
    "country": "us",
    "device": "mobile",
    "num": 3
  }
}
```

Apple 搜索字段全部放在 `request` 内；`property: "developer"` 用于开发者名称匹配。Apple 数字应用 ID 不带 URL 中的 `id` 前缀；Google Play 使用 Android 包名或受支持的商店 URL。两个评论工具的 `limit` 都为 1–100，均未开放评论日期筛选。Google Play 文档所述评分范围为 1–5，排序值为 `mostRelevant`、`newest`、`rating`；当前约束以 `get_tool_info` 为准。`max_cost_usd` 仅在评论工具开放，Apple 搜索不接受此参数。

### 已记录输出示例

选取 **2026-12-03** 已记录 `get_google_play_reviews` 结果中的部分业务字段，省略身份、正文、URL 与外层包装；本片段不是固定输出 Schema。

```json
{
  "rating": 2,
  "version": "9.0.10.415",
  "helpfulVotes": 737
}
```

**观察边界：**该片段来自 Google Play 评论对象，`version` 是被评应用版本，不是 MCP 版本。另一条已记录 App Store 请求未返回记录；需分开保留商店与筛选条件，不能据空样本推断应用没有评论。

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

[领域 Skill](../skills/app-review-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“查找最多三个美国商店的 iPhone 习惯追踪应用，展示返回的 ID 和商店链接，等我选择后再采集最多 20 条评论。”

**客户端执行方式：**

1. 加载 `research`，明确对象、范围和预算，选择实际需要的工具：`search_apps`, `get_app_store_reviews`, `get_google_play_reviews`。
2. 通过 `get_tool_info` 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 按关键词或开发者搜索 Apple 应用，确认数字应用 ID 后读取指定商店地区的一份评论样本。Google Play 从用户提供的 Android 包名或受支持的商店 URL 开始。对比反馈主题时分别记录商店身份和样本量。
4. 按以下列保留证据：商店 / 应用标识 | 商店地区 / 筛选 | 评论证据 | 可用日期 / 版本 | 问题或诉求 | 缺失背景。缺失字段标未知。
5. 加载 `evidence_brief`，写出有证据支持的发现与后续问题；有文件工具时再导出 Markdown / CSV。

## 常见问题

### 一个 app_id 能对应两个商店吗？

不能。Apple 数字应用 ID 与 Google Play 包名需分别确认。`search_apps` 发现 Apple App Store 候选，不提供 Google Play 应用详情。

### App Store 空样本代表什么？

代表该请求没有返回评论记录。保留应用、商店与输入条件，不能据此确定所有市场都没有评论。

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
- **采样边界：**覆盖 Apple App Store 与 Google Play；Google Play 缺少发现入口需提供应用 ID；两个商店评分不混合，不承诺全量评论或下载量。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [reddit-hn-painpoint-mcp](https://www.npmjs.com/package/@openanysi/reddit-hn-painpoint-mcp)：Reddit 与 Hacker News 讨论检索及评论读取，用于用户痛点与产品机会挖掘。
- [stackoverflow-question-research-mcp](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp)：按标签搜索 Stack Overflow 问题并整理问题线索。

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

# reddit-hn-painpoint-mcp：Reddit 与 Hacker News 痛点研究及产品机会发现 MCP

面向 Reddit 和 Hacker News 痛点研究、功能诉求与客户反馈的 MCP 服务，内置双语指南，帮助开展有来源依据的产品机会发现。适用于 Claude、Cursor 及其他 AI Agent。由 [OpenAny](https://openany.si/) 提供支持。

[![npm version](https://img.shields.io/npm/v/@openanysi/reddit-hn-painpoint-mcp.svg)](https://www.npmjs.com/package/@openanysi/reddit-hn-painpoint-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概述

`@openanysi/reddit-hn-painpoint-mcp` 是由 [OpenAny](https://openany.si/) 提供支持的轻量 Reddit 与 Hacker News 客户需求发现 MCP（Model Context Protocol）服务。可直接用于 **Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 及任何标准本地 `stdio` MCP 客户端。

无需配置 Reddit OAuth 应用或维护易失效的抓取器。只需一个 OpenAny API Key，Agent 即可搜索 Reddit 帖子与 Hacker News 讨论、分批读取评论，梳理真实用户痛点、应对办法和反证，并将带来源的讨论整理成结构化产品机会简报。

**适合与不适合的任务**

- **适合：** 跨社区研究客户问题和功能诉求。
- **适合：** 保留来源上下文，阅读选定 Reddit 讨论和 Hacker News 帖子评论。
- **适合：** 无需配置 Reddit OAuth，在 Claude 或 Cursor 中整理有证据的机会简报。
- **不适合：** 通过讨论数量估计具有代表性的市场规模或证明付费意愿。
- **不适合：** 发帖、投票、发送消息或修改社区账号。
- **不适合：** 采集整个 subreddit，或自动遍历全部评论树。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择 reddit-hn-painpoint-mcp？](#为什么选择-reddit-hn-painpoint-mcp)
- [可以构建和交付什么](#可以构建和交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [端到端示例：从社区抱怨到机会简报](#端到端示例从社区抱怨到机会简报)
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
npx -y @openanysi/reddit-hn-painpoint-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "reddit-hn-painpoint-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/reddit-hn-painpoint-mcp"],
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
claude mcp add --transport stdio reddit-hn-painpoint-mcp -- npx -y @openanysi/reddit-hn-painpoint-mcp
```

**Codex**

```bash
codex mcp add reddit-hn-painpoint-mcp -- npx -y @openanysi/reddit-hn-painpoint-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证是否可用

重启或刷新客户端后，可以尝试：

- **无需 API Key：** *“使用 `get_tool_info` 查看 `search_reddit_posts`，再通过 `get_workflow` 加载 `painpoint_discovery`，设置 `language: "en"`。解释参数和价格，不获取帖子。”*
- **配置 API Key 后：** *“研究 Reddit 和 Hacker News 上反复出现的 SaaS 新用户引导问题。先查看当前价格，阅读几条相关讨论，再总结证据、应对办法和未解答问题。”*

## 核心特性

- **无需 Reddit OAuth 或 Cookie：** 仅通过 `OPENANY_API_KEY` 鉴权，无需注册开发者应用或抓取会话。
- **跨社区搜索：** 在同一工作流中查询 Reddit 讨论（支持 `sort`、`timeframe` 和 `cursor`）及 Hacker News 帖子/评论（`tags`）。
- **深入阅读讨论：** 对选定的 Reddit 讨论 URL 和 Hacker News 帖子 ID 分批获取评论，保留日期和父级上下文。
- **内置需求发现指南：** 按需加载痛点发现、讨论分析和机会简报的双语（`zh` / `en`）指南。
- **调用前查看价格和 Schema：** 在执行付费调用前，通过 `get_tool_info` 查看当前参数、使用价格及已知限制。
- **使用客户端模型分析与导出：** 利用客户端自己的 LLM 汇总；具有本地文件工具时，可导出 CSV 或 Markdown。
- **OpenAny 生态能力发现：** 研究需要 SEO、评论或 B2B 数据时，搜索更广泛的 OpenAny 目录。

## 示例提示词

- *“搜索 Reddit 上近期关于项目管理工具的抱怨，保留日期和原始讨论链接。”*
- *“阅读这些 Reddit 讨论 URL，识别功能诉求、应对办法和不同意见。”*
- *“查找 Hacker News 上与 CI/CD 计费痛点相关的讨论，并与 Reddit 样本中的证据比较。”*
- *“将这些讨论中反复出现的抱怨聚类，形成包含假设、反证和验证步骤的机会简报。”*
- *“仅使用我提供的调研笔记起草机会简报，不获取新数据。”*

## 为什么选择 reddit-hn-painpoint-mcp？

| 你关心的问题 | 我们如何处理 | 对你的价值 |
| --- | --- | --- |
| **无需配置 Reddit OAuth** | 仅通过 `OPENANY_API_KEY` 鉴权 | 无需等待 API 应用审批，即可开始客户需求发现 |
| **结合大众用户与开发者声音** | 在一个 MCP 服务中整合 Reddit 和 Hacker News 工具 | 将终端用户的不便与技术开发者讨论交叉核对 |
| **减少确认偏误** | 指南要求保留反证、日期和原始讨论链接 | 生成平衡的机会简报，避免只挑选支持观点的引文 |
| **透明、可预估的费用** | `get_tool_info` 提前返回实时参数和单次调用费率 | 按次付费，无需按月订阅研究工具 |
| **继续使用自己的 Agent 和 LLM** | 客户端控制采样、分页、分析和导出 | 融入现有 IDE 或桌面 AI 工作流 |
| **扩展产品研究** | 内置 `search_openany_capabilities` 目录发现工具 | 同一个 OpenAny Key 可用于竞品 SEO、Amazon 评论或 B2B 数据 |

### 社区证据与市场需求结论的区别

| 维度 | 本 MCP | 需要其他证据的部分 |
| --- | --- | --- |
| 接入 | 使用 OpenAny API Key，无需在此提供 Reddit OAuth 应用或浏览器会话 | 已有讨论导出文件可直接分析，无需再次获取 |
| 操作 | 只读搜索和选定评论响应 | 发帖、投票或发送消息不属于本 MCP 的能力 |
| 解读 | 附来源的问题、应对办法、反证和假设 | 具有代表性的需求、市场规模和付费意愿 |

## 可以构建和交付什么

| 使用场景 | Agent 如何执行 | 典型交付物 |
| --- | --- | --- |
| **客户痛点发现** | 在 Reddit 和 Hacker News 中执行关键词搜索 | 附日期、URL 和样本覆盖说明的相关讨论表 |
| **功能诉求与应对办法挖掘** | 读取选定 Reddit URL 和 HN 帖子 ID 下的评论 | 分类整理的问题、功能诉求和用户自建解决办法 |
| **竞品反馈拆解** | 比较不同讨论中的用户情绪与分歧 | 有原文引用支持的竞品短板矩阵 |
| **产品机会简报** | 将 `opportunity_brief` 指南应用于已核查的讨论证据 | 问题假设、反证、替代方案和验证步骤 |
| **结构化导出** | 使用客户端文件工具保存采集到的发现 | 清晰的 CSV 表格或 Markdown 需求发现简报 |

## 工具参考

本 MCP 服务提供 **7 个工具**：4 个原子数据工具（需要 `OPENANY_API_KEY`），以及 3 个免费且无需 Key 的辅助工具。主路径成功时只发一个请求，兼容 fallback 可增加一次备用尝试。

### 数据工具

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `search_reddit_posts` | `query`（必填）；`sort`, `timeframe`, `cursor`（可选） | 搜索 Reddit 讨论并获取可用元数据 |
| `get_reddit_comments` | `url`（必填）；`cursor`（可选） | 读取一个 Reddit 讨论 URL 下的评论和可用帖子信息 |
| `search_hn_discussions` | `query`（必填）；`tags`（可选） | 搜索 Hacker News；`tags` 可选择帖子或评论 |
| `get_hn_comments` | `story_id`（必填） | 读取一个 Hacker News 帖子 ID 下的可用评论 |

Reddit `sort` 可选值：`relevance`、`hot`、`top`、`new`、`comments`。`timeframe` 可选值：`hour`、`day`、`week`、`month`、`year`、`all`。仅使用返回的 `cursor` 继续分页；搜索与评论的游标各自独立。Hacker News 搜索不提供日期范围或分页输入，`get_hn_comments` 需要 `story_id`，不能传评论 ID。

#### 典型返回字段

| 工具 | 返回数据概览 | 证据范围 |
| --- | --- | --- |
| `search_reddit_posts` | `id`, `title`, `selftext`, `author`, `subreddit`, `score`, `numComments`, `createdUtc`, `permalink`, `nextCursor` — 帖子记录及可用续页元数据。 | 已有真实响应样本 |
| `get_reddit_comments` | `id`, `body`, `author`, `parent_id`, `score`, `created_utc`, `permalink`, `replies`, `more`, `cursor`, `has_more` — 评论记录、可用帖子背景及续页元数据。 | 已有真实响应样本 |
| `search_hn_discussions` | `id`, `title`, `url`, `author`, `points`, `comments`, `createdUtc`, `permalink` — 已观察到的帖子搜索样本字段；评论标签结果可能不同。 | 已有真实响应样本 |
| `get_hn_comments` | `id`, `text`, `author`, `parentId`, `postId`, `createdUtc`, `permalink` — 与帖子关联的可用评论记录。 | 已有真实响应样本 |

服务端转发所选 API 的业务响应，并未定义固定输出 Schema。上表区分真实响应样本、公开样例和文档能力说明，不构成必有字段契约。字段名称、存在性、完整性和续页元数据均**依数据源而定（provider-dependent）**。缺失字段保留为未知；续页值只能用于对应工具实际提供的输入参数。

### 自动 Fallback

`search_reddit_posts`, `get_reddit_comments` 的兼容备用路由**默认启用**。调用前，`get_tool_info` 检查主备契约，披露价格、上限与适用范围。一次工具调用最多发起两次 OpenAny 业务请求，仅在明确可安全切换、确认未扣费的失败后尝试备用。成功但为空或部分结果、状态未知、超时、已扣费失败、鉴权／余额／输入错误、契约变化与取消均不切换。

- 设置 `allow_fallback: false` 可只使用主路径。
- `max_total_cost_usd` 可选，使用正数美元十进制字符串（最多六位小数）。不传时采用已检查路由中的最高费用上限；已有的 `max_cost_usd` 也限制备用调用。这是单次工具调用上限，不是整场调研预算。没有可核验的有限上限时，不自动使用备用。
- 备用有独立的输入和样本范围。不支持的筛选或来源专属游标会阻止切换，不会为凑出结果而丢弃条件；以当前契约披露范围为准。

| 工具 | 备用范围 |
| --- | --- |
| `search_reddit_posts` | 仅第一页，不带 cursor、hot 排序或 hour 时间范围；保留支持的显式排序和时间筛选。 |
| `get_reddit_comments` | 仅完整 Reddit 讨论链接的第一页，不带 cursor、查询选项、锚点或指定评论子线程链接；备用评论为扁平样本。 |

`fallback.used` 与 `fallback.attempts` 保留可用请求 ID、状态、耗时和已报告费用；`source_payload` 保留完整备用原响应，字段和结构可能不同。未报告费用与缺失字段仍为未知。不要将备用游标交给主路径继续。主备契约须先检查；主契约检查失败时直接停止。分析和创作仍由客户端 Agent 完成。

### 辅助工具（免费，无需 API Key）

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | 必填 `tool_name`，为 4 个数据工具名之一 | 返回当前输入 schema、使用价格及已知限制 |
| `get_workflow` | `workflow`（必填：`painpoint_discovery` / `thread_analysis` / `opportunity_brief`）；`language`（可选：`zh` 或 `en`，默认 `zh`） | 加载双语调研指南和输出模板 |
| `search_openany_capabilities` | `query`（必填，1–256 字符）；`limit`（可选，1–10，默认 5） | 发现相关 OpenAny 能力，不执行这些能力 |

## 内置工作流指南

在执行多步骤需求发现前，调用 `get_workflow` 并设置 `language: "en"`，即可获取英文指南。

| 指南 ID | 适用任务 | 提供的内容 |
| --- | --- | --- |
| `painpoint_discovery` | 聚焦查询与讨论选择 | 查询设计、社区选择和样本覆盖追踪 |
| `thread_analysis` | 阅读评论并提取主题 | 评论上下文规则、去重、应对办法和反证 |
| `opportunity_brief` | 汇总产品假设 | 附来源的机会简报结构、替代方案和后续验证步骤 |

### 配套 Skill（可选）

支持原生 Skill 的宿主可使用包内附带的 [reddit-hn-painpoint-research Skill](../skills/reddit-hn-painpoint-research/SKILL.md)，将其目录复制到宿主的 Skills 文件夹即可。无需安装 Skill，`get_workflow` 也能直接提供完整指南。

## 端到端示例：从社区抱怨到机会简报

**提示词：** *“在 Reddit 和 Hacker News 上查找近期关于发票自动化工具的抱怨，阅读最相关的讨论，并起草附来源的机会简报，突出应对办法与不同意见。”*

**Agent 的执行方式：**

1. 通过 `get_workflow` 加载 `painpoint_discovery` 和 `thread_analysis`（`language: "en"`），并通过 `get_tool_info` 查看价格。
2. 调用 `search_reddit_posts`（使用 `timeframe: "year"`）和 `search_hn_discussions`，收集候选讨论。
3. 选择信息价值较高的 Reddit URL 和 HN 帖子 ID，在预算内调用 `get_reddit_comments` 和 `get_hn_comments`。
4. 对使用障碍、用户自建解决办法和反例聚类，同时保留日期和讨论 URL。
5. 加载 `opportunity_brief` 起草假设和验证步骤；启用文件工具时导出 Markdown 或 CSV。

## 常见问题

### reddit-hn-painpoint-mcp 如何收费？

开源 MCP 包免费使用，无需支付 MCP 订阅费。3 个辅助工具免费且无需 API Key；4 个数据工具按所选 OpenAny API 的当前价格和计费单位收费。调用前通过 `get_tool_info` 查看价格；费用可能取决于 API 和数量。客户端自身的 LLM 用量另计。

### 能自动回复或验证市场需求吗？

不能。它读取讨论证据供客户端分析，不发帖、不投票、不联系用户；需求结论仍需进一步验证。

### 支持 Cursor、Claude Desktop 和 Claude Code 吗？

支持。本服务采用标准本地 `stdio` MCP。采用 `mcpServers` 格式的客户端可使用上方配置；其他宿主可通过各自的 MCP 设置或 CLI 注册相同的 `npx` 命令、参数及 `OPENANY_API_KEY`。

### 需要 Reddit 或 Hacker News API 凭据吗？

不需要。数据请求仅使用 `OPENANY_API_KEY` 鉴权，无需配置 Reddit OAuth 或抓取 Cookie。

### 可以不填 OpenAny API Key 试用吗？

可以。省略 `env` 配置块后，可通过 `get_tool_info` 查看实时 Schema 和价格，通过 `get_workflow` 加载双语指南，并通过 `search_openany_capabilities` 搜索相关 API。

### 会自动分页或调用 LLM 吗？

不会。每个数据工具返回调研数据，安全未扣费失败后最多增加一次兼容备用尝试；客户端控制采样和分页，使用自己的模型分析和导出。

### 能通过 Reddit 或 HN 的讨论数量证明市场规模吗？

不能。讨论样本展示的是定性的用户问题和待验证假设，不能代表总体潜在市场规模或有代表性的人群占比。

### 请求超时后应如何处理？

重试前先查看返回的请求 ID 和错误状态。为避免意外重复扣费，服务不会自动重放付费业务请求。

## 错误处理与重试

| 执行状态 | 典型表现 | 是否计费？ | 可以安全重试吗？ |
| --- | --- | --- | --- |
| **失败** | 发出请求前发现 URL/帖子 ID 无效、缺少参数或缺少 API Key | 否 | 可以，先修正输入或凭据 |
| **成功** | 返回业务数据（讨论或评论记录） | 是 | 不要重新提交 |
| **不确定／超时** | 在收到最终状态前请求超时或连接中断 | 未知 | 先核查原请求状态，再决定是否重试 |

## 范围、数据与计费说明

- **执行与计费：** 数据操作虽为只读，仍会按当前单次调用费率计入你的 OpenAny 账户。请提前查看 `get_tool_info`。分析和简报撰写消耗客户端自身的 LLM 配额。
- **采样与数据边界：** 主路径成功时只发一个请求，兼容 fallback 可增加一次备用尝试，不会抓取整个 subreddit 或完整评论树。研究结果仅反映已采集样本。
- **报告标准：** 区分**观察到的评论**、**来源链接/日期**、**分析/假设**、**反证**和**样本覆盖情况**。缺失字段标记为未知。
- **网络与隐私：**通过 stdio 在本地运行不代表离线执行；为完成所选请求，查询输入会发送给 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [stackoverflow-question-research-mcp](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp)：按标签搜索 Stack Overflow 问题并整理问题线索。
- [app-review-research-mcp](https://www.npmjs.com/package/@openanysi/app-review-research-mcp)：发现 Apple App Store 应用，分别读取 App Store 与 Google Play 评论样本。
- [zhihu-answer-research-mcp](https://www.npmjs.com/package/@openanysi/zhihu-answer-research-mcp)：知乎问题、回答与用户诉求研究。

## 开发

本地源码配置、测试和贡献检查见 [CONTRIBUTING.md](../CONTRIBUTING.md)。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是面向 AI Agent 的 **B2A（Business-to-Agent）市场**，提供 **AI 模型、数据与业务 API、工具／MCP 服务以及可直接调用的 Runs**。开发者和 Agent 通过一个 OpenAny API Key 即可按次付费访问外部资源，无需分别维护供应商集成或订阅月费服务。

`reddit-hn-painpoint-mcp` 专注于 Reddit 与 Hacker News 痛点研究及产品机会发现。任务需要跨平台数据、其他模型或额外工具时，Agent 可通过 `search_openany_capabilities` 发现相关能力，或连接通用 [OpenAny MCP](https://mcp.openany.si/)。

## 许可证

[Apache-2.0](../LICENSE)

## 联系我们

有问题、反馈或需要接入帮助？欢迎加入 [Telegram 社区](https://t.me/openanylabs)，或发送邮件至 [team@openany.si](mailto:team@openany.si)。

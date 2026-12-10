# stackoverflow-question-research-mcp：按标签搜索 Stack Overflow 问题并整理问题线索 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供按标签搜索 Stack Overflow 问题并整理问题线索。本地 `stdio` 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/stackoverflow-question-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

按给定标签研究公开 Stack Overflow 问题，选择已支持排序和明确的数量。把问题分数、回答数、已回答标记和可用文本分别作为观察。

结果用于技术问题候选表；本工具不读取完整回答串，也不执行建议代码。

**适合 / 不适合**

- **适合：**按明确的 request.tag 发现公开问题。
- **适合：**在相同排序和采集背景下比较问题信号。
- **适合：**阅读实际回答前整理带来源的问题列表。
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
npx -y @openanysi/stackoverflow-question-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "stackoverflow-question-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/stackoverflow-question-research-mcp"],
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
claude mcp add --transport stdio stackoverflow-question-research-mcp -- npx -y @openanysi/stackoverflow-question-research-mcp
```

**Codex**

```bash
codex mcp add stackoverflow-question-research-mcp -- npx -y @openanysi/stackoverflow-question-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **搜索技术问题：**通过 `search_questions` 独立读取；输入和可用字段见工具参考。
- **保留比较口径：**记录问题 URL、查询 / 标签、版本背景，缺失字段标未知。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。
- **相关能力发现：**当本领域需要其他操作时查看 OpenAny 目录；发现结果不会自动调用或安装。
- **客户端证据导出：**按下方领域证据列整理返回记录；CSV / Markdown 导出由客户端文件工具完成。

## 示例提示词

- “研究指定技术错误的 Stack Overflow 讨论。”
- “搜索我提供的精确错误与技术名称，保留链接和相关版本背景。”
- “区分网友变通方案和在我环境实测的修复。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 方案 | 适用任务 | 接入与边界 |
| --- | --- | --- |
| 本 MCP | 在 MCP 客户端中按标签研究问题 | 使用 OpenAny Key；一个问题搜索工具，提供已开放排序与数量。 |
| [Stack Exchange API](https://api.stackexchange.com/docs/questions) | 跨问题、回答端点的定制集成 | 遵循当前鉴权、配额及退避规则，并明确选择字段和端点。 |
| [自建浏览器流程](https://playwright.dev/docs/locators) | 阅读选中讨论的可见背景 | 维护页面提取，采用代码前另行核查回答正文。 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 问题阅读清单 | 以选定排序搜索标签 | 附分数、回答数及已回答标记的问题引用。 |
| 技术问题简报 | 查看已返回文本及其缺口 | 问题主题与需核查实际回答的事项。 |

## 工具参考

共 **4 个工具**：1 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_questions` | `request` (object, required) | 搜索技术问题 | `id`, `title`, `url`, `tags`, `score`；字段与完整性取决于实际来源。 |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

当前只有问题搜索；不承诺答案正文、已验证解决方案或代码执行。

#### 嵌套请求结构

字段路径表示实际嵌套位置，不应改成顶层参数。数组使用 `[]` 表示元素；必填性按所属对象判断，其他条件以当前 `get_tool_info` 为准。

**`search_questions`**

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `request.limit` | 可选 | integer (1–100) |
| `request.sort` | 可选 | "activity", "votes", "creation", "hot", "week", "month" |
| `request.tag` | 所属对象内必填 | string |

### 已记录输出示例

选取 **2026-12-03** 已记录 `search_questions` 结果中的部分业务字段，省略身份、正文、URL 与外层包装；本片段不是固定输出 Schema。

```json
{
  "tags": [
    "python",
    "iterator",
    "generator",
    "yield"
  ],
  "score": 13138,
  "answers": 51,
  "answered": true
}
```

**观察边界：**`score` 是问题分数，`answers` 是数量，`answered` 是独立标记，均不提供已采纳回答正文。可用文本可能是摘录，采用方案前需回到原讨论核查。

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

[领域 Skill](../skills/stackoverflow-question-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“搜索我提供的精确错误与技术名称，保留链接和相关版本背景。”

**客户端执行方式：**

1. 加载 `research`，明确对象、范围和预算，选择实际需要的工具：`search_questions`。
2. 通过 `get_tool_info` 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 构造支持的 request 对象，保留查询和标签背景，核对返回问题来源；判断答案适用性前匹配版本。
4. 按以下列保留证据：问题 URL | 查询 / 标签 | 版本背景 | 建议方案 | 证据 | 未实测步骤。缺失字段标未知。
5. 加载 `evidence_brief`，写出有证据支持的发现与后续问题；有文件工具时再导出 Markdown / CSV。

## 常见问题

### answered 标记是否附带已验证方案？

不附带。工具列出问题及可用摘录；标记或回答数不能读取、验证或执行某条回答。

### 开放了哪些查询条件？

使用 `request.tag`、已声明的 `request.sort` 与 `request.limit`；不能传入 Schema 未开放的全文搜索或回答详情操作。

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
- **采样边界：**当前只有问题搜索；不承诺答案正文、已验证解决方案或代码执行。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [github-repository-research-mcp](https://www.npmjs.com/package/@openanysi/github-repository-research-mcp)：公开仓库、趋势榜与用户仓库研究。
- [dependency-risk-research-mcp](https://www.npmjs.com/package/@openanysi/dependency-risk-research-mcp)：软件包元数据、版本与已知漏洞记录调研。
- [app-review-research-mcp](https://www.npmjs.com/package/@openanysi/app-review-research-mcp)：发现 Apple App Store 应用，分别读取 App Store 与 Google Play 评论样本。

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

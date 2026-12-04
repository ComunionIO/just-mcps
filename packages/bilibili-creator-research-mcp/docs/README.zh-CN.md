# bilibili-creator-research-mcp：哔哩哔哩 UP 主、视频与观众反馈研究 MCP

面向哔哩哔哩 UP 主资料、账号统计、已发布视频和观众评论反馈的 MCP 服务，内置双语工作流指南。适用于 Claude、Cursor 及其他 AI Agent。由 [OpenAny](https://openany.si/) 提供支持。

[![npm version](https://img.shields.io/npm/v/@openanysi/bilibili-creator-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/bilibili-creator-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概述

`@openanysi/bilibili-creator-research-mcp` 是由 [OpenAny](https://openany.si/) 提供支持的轻量哔哩哔哩创作者与视频研究 MCP（Model Context Protocol）服务。可直接用于 **Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 及任何标准本地 `stdio` MCP 客户端。

省去维护哔哩哔哩登录 Cookie 和应对反爬的麻烦。只需一个 OpenAny API Key，Agent 即可查看已知创作者的公开资料、关系统计和已发布视频分页数据，比较指定 BVID 的视频，并按 AID 分析观众评论；内置双语指南可辅助完成创作者快照、视频比较和内容规划。

**适合与不适合的任务**

- **适合：** 查看已知 UID 创作者快照和已发布视频样本。
- **适合：** 比较指定 BVID 视频，并按 AID 研究观众评论。
- **适合：** 无需哔哩哔哩 Cookie，在 Claude 或 Cursor 中开展有来源的内容策划。
- **不适合：** 按关键词发现创作者，或获取完整投稿/评论历史。
- **不适合：** 上传视频、点赞、关注或发送消息。
- **不适合：** 视频转录、弹幕分析、历史增长或收入估算。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择 bilibili-creator-research-mcp？](#为什么选择-bilibili-creator-research-mcp)
- [可以构建和交付什么](#可以构建和交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [端到端示例：创作者拆解与观众选题简报](#端到端示例创作者拆解与观众选题简报)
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
npx -y @openanysi/bilibili-creator-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "bilibili-creator-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/bilibili-creator-research-mcp"],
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
claude mcp add --transport stdio bilibili-creator-research-mcp -- npx -y @openanysi/bilibili-creator-research-mcp
```

**Codex**

```bash
codex mcp add bilibili-creator-research-mcp -- npx -y @openanysi/bilibili-creator-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证是否可用

重启或刷新客户端后，可以尝试：

- **无需 API Key：** *“使用 `get_tool_info` 查看 `get_creator_profile`，再通过 `get_workflow` 加载 `creator_research`，设置 `language: "en"`。解释所需标识符和当前价格，不获取数据。”*
- **配置 API Key 后：** *“研究 UID 为 `<CREATOR_UID>` 的哔哩哔哩创作者。先查看当前价格，再读取资料、关系统计和一页已发布视频，附来源引用总结观察到的内容主题。”*

## 核心特性

- **无需哔哩哔哩 Cookie：** 仅通过 `OPENANY_API_KEY` 鉴权，无需登录哔哩哔哩账号或轮换浏览器 Cookie。
- **创作者资料与账号统计：** 根据已知创作者 UID 获取公开资料详情和当前账号关系统计。
- **分页获取投稿记录：** 使用返回的 `param` 令牌逐页列出已发布视频，由 Agent 控制采样深度。
- **视频元数据比较：** 根据 `bvid` 查看单个视频详情，比较不同投稿中可用的元数据和互动字段。
- **观众评论洞察：** 使用 `aid` 和 `cursor` 逐页获取视频评论，对观众问题、异议和选题诉求聚类。
- **内置双语指南：** 按需加载中文或英文的 `creator_research`、`video_comparison` 和 `audience_feedback` 指南。
- **调用前查价与 OpenAny 能力发现：** 通过 `get_tool_info` 查看实时 Schema 和单次调用费率，或通过 `search_openany_capabilities` 发现跨平台能力。

## 示例提示词

- *“比较创作者 `<UID_A>` 和 `<UID_B>`，每人使用一页投稿样本。解释样本主题和可用指标的差异。”*
- *“比较这些 BVID 的可用元数据：`<BVID_A>` 和 `<BVID_B>`。保留缺失值标记，并考虑发布时间差异。”*
- *“针对视频 AID `<VIDEO_AID>`，读取一页评论，将观众问题分组并整理为附来源链接的简报。”*
- *“区分观众反馈观察与原创选题建议，并将研究结果导出为 CSV。”*
- *“仅使用我提供的已保存响应，撰写 Markdown 创作者报告，不发起新的数据调用。”*

## 为什么选择 bilibili-creator-research-mcp？

| 你关心的问题 | 我们如何处理 | 对你的价值 |
| --- | --- | --- |
| **免维护哔哩哔哩 Cookie** | 仅通过 `OPENANY_API_KEY` 鉴权 | 开箱即用，无需管理哔哩哔哩浏览器会话 |
| **结构化创作者与视频拆解** | 提供创作者、视频比较和观众反馈 3 份双语指南 | 将原始 UID/BVID/AID 查询转化为可复用的研究简报 |
| **明确处理标识符** | 工具 Schema 明确区分 `uid`、`bvid` 和 `aid` 的契约 | 减少 Agent 从视频查询转到评论查询时的参数错误 |
| **透明、可预估的费用** | `get_tool_info` 提前返回实时参数和单次调用费率 | 按次付费，无需按月订阅分析平台 |
| **继续使用自己的 Agent 和 LLM** | 客户端控制采样、分页、分析和本地导出 | 顺畅融入现有 AI 工作空间 |
| **扩展到其他内容平台** | 内置 `search_openany_capabilities` 目录发现工具 | 同一个 OpenAny Key 可用于小红书、TikTok Shop 或 SEO 研究 |

### 在哔哩哔哩研究中的定位

| 维度 | 本 MCP | 浏览器 / 账号工作流 |
| --- | --- | --- |
| 接入 | 使用 OpenAny API Key 和已知 UID/BVID/AID，无需向本服务提供哔哩哔哩会话 | 浏览器交互需要单独配置 |
| 操作 | 只读查询资料、统计、视频和评论 | 账号操作与发布不属于本 MCP 的能力 |
| 适合任务 | 限定范围的创作者比较和附来源的观众反馈简报 | 与账号页面交互，或采集本 MCP 不支持的媒体类型 |

## 可以构建和交付什么

| 使用场景 | Agent 如何执行 | 典型交付物 |
| --- | --- | --- |
| **创作者对标** | 对每个 UID 读取资料、关系统计和一页投稿 | 附来源的账号快照和内容主题拆解 |
| **视频表现比较** | 并排获取指定 BVID 的详情 | 注明发布时间的元数据与互动指标对照表 |
| **观众反馈与选题挖掘** | 读取已知 AID 的评论页，并对观众问题聚类 | 附来源的常见问题、观众异议和原创视频选题清单 |
| **结构化研究导出** | 使用客户端文件工具保存采集到的发现 | 清晰的 CSV 表格或 Markdown 研究报告 |

## 工具参考

本 MCP 服务提供 **8 个工具**：5 个原子数据工具（需要 `OPENANY_API_KEY`），以及 3 个免费且无需 Key 的辅助工具。主路径成功时只发一个请求，兼容 fallback 可增加一次备用尝试。

### 数据工具

| 工具 | 必填输入 | 可选输入 | 行为 |
| --- | --- | --- | --- |
| `get_creator_profile` | `uid` | 无 | 读取创作者公开资料 |
| `get_creator_stats` | `uid` | 无 | 读取当前账号关系统计 |
| `list_creator_videos` | `uid` | `param` | 读取一页已发布视频；下一页请求需原样传入返回的 `param` |
| `get_video` | `bvid` | 无 | 读取一个视频的可用详情 |
| `get_video_comments` | `aid` | `cursor` | 读取一页视频评论；下一页请求需原样传入返回的 `cursor` |

所有标识符和分页令牌均为字符串。`uid` 和 `aid` 为十进制数字；`bvid` 以 `BV` 开头。`get_video_comments` 需要 `aid`，不要用 `bvid` 替代。第一次请求省略分页输入。工具不提供每页条数或日期范围参数。

#### 典型返回字段

| 工具 | 返回数据概览 | 证据范围 |
| --- | --- | --- |
| `get_creator_profile` | `mid`, `name`, `face`, `sign` — 可用创作者资料字段。 | 已有真实响应样本 |
| `get_creator_stats` | `mid`, `follower`, `following` — 当前账号关系统计。 | 已有真实响应样本 |
| `list_creator_videos` | `bvid`, `title`, `author`, `play`, `ctime`, `param` — 视频记录及可用续页元数据。 | 已有真实响应样本 |
| `get_video` | `aid`, `bvid`, `title`, `desc`, `pubdate`, `owner`, `stat` — 所选视频元数据、UP 主和统计信息。 | 已有真实响应样本 |
| `get_video_comments` | `rpid`, `oid`, `content`, `member`, `like`, `ctime`, `cursor` — 评论记录及可用分页元数据。 | 已有真实响应样本 |

服务端转发所选 API 的业务响应，并未定义固定输出 Schema。上表区分真实响应样本、公开样例和文档能力说明，不构成必有字段契约。字段名称、存在性、完整性和续页元数据均**依数据源而定（provider-dependent）**。缺失字段保留为未知；续页值只能用于对应工具实际提供的输入参数。

### 自动 Fallback

`get_creator_stats`, `list_creator_videos` 的兼容备用路由**默认启用**。调用前，`get_tool_info` 检查主备契约，披露价格、上限与适用范围。一次工具调用最多发起两次 OpenAny 业务请求，仅在明确可安全切换、确认未扣费的失败后尝试备用。成功但为空或部分结果、状态未知、超时、已扣费失败、鉴权／余额／输入错误、契约变化与取消均不切换。

- 设置 `allow_fallback: false` 可只使用主路径。
- `max_total_cost_usd` 可选，使用正数美元十进制字符串（最多六位小数）。不传时采用已检查路由中的最高费用上限；已有的 `max_cost_usd` 也限制备用调用。这是单次工具调用上限，不是整场调研预算。没有可核验的有限上限时，不自动使用备用。
- 备用有独立的输入和样本范围。不支持的筛选或来源专属游标会阻止切换，不会为凑出结果而丢弃条件；以当前契约披露范围为准。

| 工具 | 备用范围 |
| --- | --- |
| `get_creator_stats` | 同一 UID 的关系统计，保留备用响应结构。 |
| `list_creator_videos` | 仅默认第一页且未传 param 的调用，保留备用响应结构。 |

`fallback.used` 与 `fallback.attempts` 保留可用请求 ID、状态、耗时和已报告费用；`source_payload` 保留完整备用原响应，字段和结构可能不同。未报告费用与缺失字段仍为未知。不要将备用游标交给主路径继续。主备契约须先检查；主契约检查失败时直接停止。分析和创作仍由客户端 Agent 完成。

### 辅助工具（免费，无需 API Key）

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | `tool_name`（必填，取 5 个数据工具名称之一） | 返回当前输入 Schema、使用价格及已知限制 |
| `get_workflow` | `workflow`（必填：`creator_research` / `video_comparison` / `audience_feedback`）；`language`（可选：`zh` 或 `en`，默认 `zh`） | 加载双语任务指南和输出模板 |
| `search_openany_capabilities` | `query`（必填，1–256 字符）；`limit`（可选，1–10，默认 5） | 发现相关 OpenAny API 和模型（不搜索哔哩哔哩账号） |

## 内置工作流指南

在执行多步骤研究前，调用 `get_workflow` 并设置 `language: "en"`，即可获取英文指南。

| 指南 ID | 适用任务 | 提供的内容 |
| --- | --- | --- |
| `creator_research` | 已知创作者快照和投稿采样 | 采样步骤、内容主题分组和附来源的账号模板 |
| `video_comparison` | 根据 BVID 比较指定视频 | 并排字段对齐、日期背景规则和缺失字段处理 |
| `audience_feedback` | 将视频评论转化为选题想法 | 评论去重、问题聚类，以及观察与建议分离 |

## 端到端示例：创作者拆解与观众选题简报

**提示词：** *“研究哔哩哔哩创作者 `<UID>`，根据 BVID 比较其最近 2 个视频，读取重点视频 AID 下的一页评论，并提出 5 个原创后续选题。”*

**Agent 的执行方式：**

1. 通过 `get_workflow` 加载 `creator_research` 和 `audience_feedback`（`language: "en"`），并通过 `get_tool_info` 查看当前价格。
2. 针对 `<UID>` 调用 `get_creator_profile`、`get_creator_stats` 和 `list_creator_videos`，生成账号快照。
3. 选择最近的 2 个 BVID，分别调用 `get_video`，比较可用元数据并提取目标视频的 `aid`。
4. 使用该 `aid` 调用 `get_video_comments`，对反复出现的观众问题和异议分组。
5. 撰写附来源的简报，区分原始观察与 5 个原创选题建议；具有文件工具时导出 Markdown 或 CSV。

## 常见问题

### bilibili-creator-research-mcp 如何收费？

开源 MCP 包免费使用，无需支付 MCP 订阅费。3 个辅助工具免费且无需 API Key；5 个数据工具按所选 OpenAny API 的当前价格和计费单位收费。调用前通过 `get_tool_info` 查看价格；费用可能取决于 API 和数量。客户端自身的 LLM 用量另计。

### 能发布视频或分析完整视频音频和弹幕吗？

不能。公开工具读取资料、视频元数据和评论样本，不发布视频、不转录视频音频，也不读取弹幕。

### 支持 Cursor、Claude Desktop 和 Claude Code 吗？

支持。本服务采用标准本地 `stdio` MCP。采用 `mcpServers` 格式的客户端可使用上方配置；其他宿主可通过各自的 MCP 设置或 CLI 注册相同的 `npx` 命令、参数及 `OPENANY_API_KEY`。

### 需要哔哩哔哩 Cookie 或账号登录吗？

不需要。数据请求仅使用 `OPENANY_API_KEY` 鉴权，无需哔哩哔哩登录或浏览器 Cookie。

### 能按关键词搜索哔哩哔哩创作者，还是必须提供 UID/BVID/AID？

需要从已知创作者 `uid`、视频 `bvid` 或视频 `aid` 开始。请注意，`get_video_comments` 需要十进制 `aid`，不能传 `bvid`；`search_openany_capabilities` 搜索的是 OpenAny 目录，而非哔哩哔哩账号。

### 可以不填 OpenAny API Key 试用吗？

可以。省略 `env` 后，可通过 `get_tool_info` 查看实时 Schema 和价格，通过 `get_workflow` 加载双语指南，并通过 `search_openany_capabilities` 搜索相关能力。

### 可以将结果导出为 CSV 或 Markdown 吗？

可以。如果 MCP 客户端启用了本地文件写入工具，Agent 可直接将报告保存为 CSV 或 Markdown；否则在聊天中输出格式化文本。

### 请求超时后应如何处理？

重试前先查看返回的请求 ID 和错误状态。为避免意外重复扣费，服务不会自动重放付费业务请求。

## 错误处理与重试

| 执行状态 | 典型表现 | 是否计费？ | 可以安全重试吗？ |
| --- | --- | --- | --- |
| **失败** | 发出请求前发现 UID/BVID/AID 无效、缺少参数或缺少 API Key | 否 | 可以，先修正输入或凭据 |
| **成功** | 返回业务数据（资料、统计、视频或评论） | 是 | 不要重新提交 |
| **不确定／超时** | 在收到最终状态前请求超时或连接中断 | 未知 | 先核查原请求状态，再决定是否重试 |

## 范围、数据与计费说明

- **执行与计费：** 数据操作虽为只读，仍会按当前单次调用费率计入你的 OpenAny 账户。请提前查看 `get_tool_info`。分析和撰写消耗客户端自身的 LLM 配额。
- **采样与数据边界：** 每次逻辑调用读取单页，兼容 fallback 可增加一次备用尝试，不会抓取完整投稿历史或全部评论线程。研究结果仅反映已采集样本。
- **报告标准：** 区分**观察到的数据**、**来源 UID/BVID/AID**、**分析**、**选题建议**和**样本覆盖情况**。缺失字段标记为未知。
- **网络与隐私：**通过 stdio 在本地运行不代表离线执行；为完成所选请求，查询输入会发送给 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [youtube-content-research-mcp](https://www.npmjs.com/package/@openanysi/youtube-content-research-mcp)：选题、频道与视频评论研究。
- [douyin-content-research-mcp](https://www.npmjs.com/package/@openanysi/douyin-content-research-mcp)：抖音视频、选题及受众反馈研究。
- [xiaohongshu-research-mcp](https://www.npmjs.com/package/@openanysi/xiaohongshu-research-mcp)：免 Cookie 小红书关键词笔记搜索、笔记详情与头部评论样本，内置双语研究指南。

## 开发

本地源码配置、测试和贡献检查见 [CONTRIBUTING.md](../CONTRIBUTING.md)。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是面向 AI Agent 的 **B2A（Business-to-Agent）市场**，提供 **AI 模型、数据与业务 API、工具／MCP 服务以及可直接调用的 Runs**。开发者和 Agent 通过一个 OpenAny API Key 即可按次付费访问外部资源，无需分别维护供应商集成或订阅月费服务。

`bilibili-creator-research-mcp` 专注于哔哩哔哩创作者、视频和观众研究。任务需要跨平台数据、其他模型或额外工具时，Agent 可通过 `search_openany_capabilities` 发现相关能力，或连接通用 [OpenAny MCP](https://mcp.openany.si/)。

## 许可证

[Apache-2.0](../LICENSE)

## 联系我们

有问题、反馈或需要接入帮助？欢迎加入 [Telegram 社区](https://t.me/openanylabs)，或发送邮件至 [team@openany.si](mailto:team@openany.si)。

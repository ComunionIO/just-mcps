# xiaohongshu-research-mcp：免 Cookie 的小红书（RedNote）笔记搜索与评论分析 MCP

面向 Claude / Cursor 小红书调研的轻量小红书 MCP，免 Cookie 即可进行关键词笔记搜索、笔记详情读取和评论分析，内置双语内容调研指南。适用于 Claude、Cursor 及其他 AI Agent。由 [OpenAny](https://openany.si/) 提供支持。

[![npm 版本](https://img.shields.io/npm/v/@openanysi/xiaohongshu-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/xiaohongshu-research-mcp)
[![许可证](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概述

`@openanysi/xiaohongshu-research-mcp` 是由 [OpenAny](https://openany.si/) 提供支持的轻量小红书（RedNote）调研 MCP（Model Context Protocol）服务。可直接用于 **Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 及任何标准本地 `stdio` MCP 客户端。

省去抓包、导出或轮换小红书 Cookie 的麻烦。只需一个 OpenAny API Key，Agent 即可按关键词搜索参考笔记、读取可用笔记详情及头部评论样本，再按照内置双语调研与写作指南，将真实平台样本整理为竞品比较表、用户痛点清单、标题、文案草稿和视觉大纲。

**适合与不适合的任务**

- **适合：** 基于公开笔记样本的关键词竞品调研与内容研究。
- **适合：** 分析评论，识别反复出现的问题、痛点和购买顾虑。
- **适合：** 无需提供小红书 Cookie，即可在 Claude 或 Cursor 中开展小红书调研。
- **不适合：** 自动发帖、点赞、收藏或发送私信。
- **不适合：** 全平台实时排名、关键词搜索量统计或穷尽式采集。
- **不适合：** 绕过登录或访问控制获取私密内容。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择 xiaohongshu-research-mcp](#为什么选择-xiaohongshu-research-mcp)
- [可以构建和交付什么](#可以构建和交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [端到端示例](#端到端示例从选题调研到笔记大纲)
- [常见问题](#常见问题)
- [错误处理与重试](#错误处理与重试)
- [范围、数据与计费说明](#范围数据与计费说明)
- [开发](#开发)
- [关于 OpenAny](#关于-openany)
- [许可证](#许可证)

## 快速开始

### 前置条件

- **Node.js 22 或更新版本**
- 一个本地 `stdio` MCP 客户端（**Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 或任何标准 MCP 宿主）
- 数据工具需要 **OpenAny API Key**：在 [API Keys](https://openany.si/dashboard/?page=api-keys) 创建，参考[配置指南](https://openany.si/setup.md)，并查看[用量与费用](https://openany.si/dashboard/?page=usage)（辅助工具无需 Key）

### 配置客户端

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`：

```json
{
  "mcpServers": {
    "xiaohongshu-research-mcp": {
      "command": "npx",
      "args": ["-y", "@openanysi/xiaohongshu-research-mcp"],
      "env": {
        "OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"
      }
    }
  }
}
```

**安全提示：** 将 `OPENANY_API_KEY` 保存在客户端密钥设置或继承的 Shell 环境中（仅使用免 Key 辅助工具时可省略 `env`）。不要把真实 Key 粘贴到聊天记录、提示词、截图或公开仓库。

### 验证是否可用

重启或刷新客户端后，可以尝试：

- **无需 API Key：** *“使用 `get_tool_info` 查看 `search_notes`，再通过 `get_workflow` 加载 `topic_research`，设置 `language: "en"`。解释参数和当前价格，不获取笔记。”*
- **配置 API Key 后：** *“在小红书调研便携咖啡装备。先查看工具价格，在我的预算内搜索参考笔记，查看几个相关笔记 ID 的详情，再附来源链接总结主要内容角度。”*

## 核心特性

- **无需小红书 Cookie：** 通过 `OPENANY_API_KEY` 鉴权，无需提取或轮换 `XHS_COOKIE`，也无需维护过期会话。
- **关键词笔记搜索：** 按主题或关键词搜索小红书（RedNote）参考笔记，快速梳理内容角度。
- **笔记详情与头部评论：** 按 ID 读取笔记详情；使用含 token 的完整笔记链接或匹配的 ID／token，取得有限头部评论及回复预览。
- **内置调研与写作指南：** 按需加载选题调研、评论洞察和内容创作的双语（`zh` / `en`）指南及输出模板。
- **调用前查看价格和 Schema：** 在执行付费调用前，通过 `get_tool_info` 查看当前输入 Schema、使用价格、计费单位及限制。
- **使用客户端模型分析与导出：** 利用客户端自己的 LLM 分析和撰写；启用本地文件工具时，可导出 CSV 或 Markdown。
- **OpenAny 生态能力发现：** 在同一会话中搜索更广泛的 OpenAny 目录，查找跨平台数据或其他 AI 模型。

## 示例提示词

- *“在小红书调研便携咖啡装备，拆解参考笔记使用的主要内容角度。”*
- *“读取这些完整笔记链接的可见头部评论，对样本中的用户问题和购买顾虑分类。”*
- *“比较这些竞品笔记的定位和标题结构，并附来源链接或 ID。”*
- *“结合这些参考笔记和我的产品简报，提出五个笔记选题，再完整起草其中一篇。”*
- *“总结采集到的评论中反复出现的问题，并将结果导出为 CSV。”*
- *“仅使用我提供的调研材料，写出三个标题角度和逐页视觉大纲，不获取新数据。”*

## 为什么选择 xiaohongshu-research-mcp

| 你关心的问题 | 我们如何处理 | 对你的价值 |
| --- | --- | --- |
| **免维护小红书 Cookie** | 使用 `OPENANY_API_KEY` 鉴权，不要求也不接受 `XHS_COOKIE` | 开箱即用，无需抓包或持续刷新 Cookie |
| **知道从哪里开始调研** | 提供选题调研、评论洞察和内容创作三份工作流指南 | Agent 同时获得结构化数据、分步指导和输出模板 |
| **透明、可预估的费用** | `get_tool_info` 在执行前返回实时 Schema、价格和计费单位 | 提前确认参数及单次费率，按量付费，无需订阅 |
| **继续使用自己的 Agent 和 LLM** | 客户端控制工具编排、笔记选择、样本量和写作 | 融入现有工作流，无需绑定独立写作服务 |
| **可核验、有引用的输出** | 指南要求保留来源链接/ID，并区分原始观察与分析 | 每项结论可追溯，便于团队审阅和后续引用 |
| **扩展到跨平台研究** | 内置 `search_openany_capabilities` 目录发现工具 | 同一个 OpenAny Key 可用于其他平台、API 和模型 |

### 与 Cookie 或浏览器自动化小红书 MCP 的对比

| 维度 | 本 MCP：OpenAny API | Cookie 或浏览器自动化方案 |
| --- | --- | --- |
| **鉴权与配置** | 使用 OpenAny API Key；无需小红书登录、Cookie 导出或本地浏览器自动化 | 通常需要已登录的浏览器会话、扫码登录或导入 Cookie，具体配置因方案而异 |
| **账号风险** | 不使用你的小红书个人账号或 Cookie；仍受 API 和平台可用性影响 | 使用已登录账号；会话过期、重新登录及平台校验取决于具体实现和使用方式 |
| **操作范围** | 只读笔记搜索、笔记详情和评论读取 | 部分服务支持发帖、评论、点赞或其他账号操作，具体以对应服务为准 |
| **适合任务** | 公开数据调研、竞品比较、评论分析和内容策划 | 需要已登录会话的账号运营和浏览器工作流 |

浏览器方案示例可参考 [Xiaohongshu MCP 项目文档](https://github.com/xpzouying/xiaohongshu-mcp/blob/main/README_EN.md)。本表说明访问方式和工作流差异，不承诺更高可用率或账号零风险。

## 可以构建和交付什么

| 使用场景 | Agent 如何执行 | 典型交付物 |
| --- | --- | --- |
| **选题与内容调研** | 搜索参考笔记，读取选定样本的详情 | 参考笔记表、内容角度拆解、选题清单 |
| **竞品内容拆解** | 读取多篇竞品笔记，并排比较表达方式 | 标题结构、定位及可用互动字段对照表 |
| **评论洞察与痛点挖掘** | 读取头部评论样本及有限回复预览，对问题和购买顾虑聚类 | 以原始评论 ID 为依据的分类 FAQ 和反馈主题 |
| **内容策划与撰写** | 按写作指南结合调研发现和真实产品事实 | 内容简报、多角度标题、笔记文案、封面文案和视觉大纲 |
| **结构化调研导出** | 使用客户端本地文件工具整理采集材料 | 清晰的 CSV 表格或 Markdown 调研报告 |

## 工具参考

本 MCP 服务提供 **6 个工具**：3 个数据工具（需要 `OPENANY_API_KEY`），以及 3 个免费且无需 Key 的辅助工具。Agent 控制调研顺序和样本范围。每次数据调用默认只发一个请求；列出的兼容工具可在已检查或自定义的单次上限内尝试一次备用。

### 数据工具

| 工具 | 参数 | 行为 | 典型返回字段 |
| --- | --- | --- | --- |
| `search_notes` | `query`（必填，非空字符串） | 执行一次小红书关键词笔记搜索 | 笔记记录：`noteId`、`title`、`description`、`authorNickname`、`authorUserId`、`likeCount`、`collectCount`、`commentCount`、`createdUtc`、`image`、`xsecToken`（依数据源而定，provider-dependent） |
| `get_note` | `note_id`（必填，非空字符串） | 获取一个笔记 ID 的可用详情 | `noteId`、`title`、`description`（笔记正文）、作者字段、`likeCount`、`collectCount`、`commentCount`、`shareCount`、`createdUtc`、`updatedUtc`、`image`、`url`、`language`、`location`（依数据源而定，provider-dependent） |
| `get_comments` | 可选 `allow_fallback`（布尔值，默认 `true`）与 `max_total_cost_usd`（正数美元十进制字符串）；业务输入仅选一种方式：含 `xsec_token` 的完整 HTTPS 小红书笔记 `url`；或 `note_id`（24 位十六进制）＋匹配的非空 `xsec_token` | 默认读取可见头部评论，通常约 5 条，每条最多 3 条回复预览；兼容备用接口返回第一页样本；不支持分页 | `comments`：`id`、`content`、`likes`、`created_at`、`user`、`pictures`、`reply_count`、`replies`；元数据：`note_id`、`count`、`total`、`top_level_total`、`has_more`、`next_cursor`、`cached`、`fetched_at`（依数据源而定，provider-dependent） |

返回字段概览依据已记录响应与公开契约示例。默认保留所选 API 的原始 payload；兼容评论备用接口将可用字段映射到 `comments`，并在 `source_payload` 保留完整原始响应。字段是否存在及完整性均**依数据源而定（provider-dependent）**。缺失字段保留为未知。声明的评论总数与实际返回的主评论、回复条数分别记录。评论不支持分页，即使 `has_more` 为 true，也不要用 `next_cursor` 请求下一页。响应可能使用 24 小时缓存，报告采集时间时保留 `cached` 与 `fetched_at`。

`get_note` 输入单个笔记 ID。`get_comments` 使用 `https://www.xiaohongshu.com/explore/<id>?xsec_token=...` 或 `/discovery/item/<id>?xsec_token=...` 完整链接，也可传同一搜索记录的 `noteId` 与 `xsecToken`，分别作为 `note_id` 和 `xsec_token`。两种方式不可混用。不支持短分享链接、仅凭 ID 读取评论、`cursor`、`limit`、排序或日期范围输入。已有评论输入时无需先调用详情。

### 自动 Fallback

`search_notes`, `get_note`, `get_comments` 的兼容备用路由**默认启用**。调用前，`get_tool_info` 检查主备契约，披露价格、上限与适用范围。一次工具调用最多发起两次 OpenAny 业务请求，仅在明确可安全切换、确认未扣费的失败后尝试备用。成功但为空或部分结果、状态未知、超时、已扣费失败、鉴权／余额／输入错误、契约变化与取消均不切换。

- 设置 `allow_fallback: false` 可只使用主路径。
- `max_total_cost_usd` 可选，使用正数美元十进制字符串（最多六位小数）。不传时采用已检查路由中的最高费用上限；已有的 `max_cost_usd` 也限制备用调用。这是单次工具调用上限，不是整场调研预算。没有可核验的有限上限时，不自动使用备用。
- 备用有独立的输入和样本范围。不支持的筛选或来源专属游标会阻止切换，不会为凑出结果而丢弃条件；以当前契约披露范围为准。

| 工具 | 备用范围 |
| --- | --- |
| `search_notes` | 仅关键词搜索；备用笔记可能缺少 xsecToken，不编造 token，也不使用裸 ID 读取评论。 |
| `get_note` | 单个有效的 24 位笔记 ID；字段覆盖可能不同，保留原始响应。 |
| `get_comments` | 备用是第一页评论样本，不是头部排序样本；不支持分页。 |

`fallback.used` 与 `fallback.attempts` 保留可用请求 ID、状态、耗时和已报告费用；`source_payload` 保留完整备用原响应，字段和结构可能不同。未报告费用与缺失字段仍为未知。不要将备用游标交给主路径继续。主备契约须先检查；主契约检查失败时直接停止。分析和创作仍由客户端 Agent 完成。

### 辅助工具（免费，无需 API Key）

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | `tool_name`（必填，取 3 个数据工具名称之一） | 返回当前输入 Schema、使用价格、计费单位和已知限制；评论另含主备报价及 fallback 控制项 |
| `get_workflow` | `workflow`（必填：`topic_research` / `comment_insights` / `content_creation`）；`language`（可选：`zh` 或 `en`，默认 `zh`） | 返回分步说明、共用证据规则和输出模板 |
| `search_openany_capabilities` | `query`（必填，1–256 字符）；`limit`（可选，1–10，默认 5） | 搜索 OpenAny 目录中的相关 API 或模型，不执行这些能力 |

## 内置工作流指南

多步骤调研或撰写任务，可先让 Agent 调用 `get_workflow`（传入 `language: "en"` 获取英文指南）。简单查询可直接使用数据工具。

| 指南 ID | 适用任务 | 提供的内容 |
| --- | --- | --- |
| `topic_research` | 收集参考笔记、拆解内容角度、建立选题清单 | 查询规划、样本选择、证据检查和调研表模板 |
| `comment_insights` | 总结用户问题、购买顾虑和产品反馈 | 评论去重、主题聚类、引用关联和计数规则 |
| `content_creation` | 根据调研与真实产品事实撰写笔记 | 受众/事实核对、角度选择、草稿结构和质量检查清单 |

### 配套 Skill（可选）

支持原生 Skill 的宿主还可安装包内附带的 [xiaohongshu-research Skill](../skills/xiaohongshu-research/SKILL.md)，将其目录复制到宿主的 Skills 文件夹即可。通过 `npx` 连接不会自动安装 Skill；无需 Skill，`get_workflow` 也能提供完整指南。

## 端到端示例：从选题调研到笔记大纲

**提示词：** *“在小红书调研便携咖啡装备，识别样本评论中的常见问题，并使用我的产品简报，为周末露营人群写一份笔记大纲。”*

**Agent 的执行方式：**

1. 通过 `get_workflow` 加载 `topic_research` 和 `comment_insights`（`language: "en"`），并通过 `get_tool_info` 查看 Schema 和价格。
2. 在你批准的范围内调用 `search_notes`，查找便携咖啡装备参考笔记。
3. 选取相关搜索记录，保留配对的 `noteId` 与 `xsecToken`；仅在需要额外详情时调用 `get_note`。
4. 使用含 token 的完整链接或匹配的 ID／token，对每篇选定笔记调用一次 `get_comments`，保留来源 ID，对样本内的问题和异议分组，不执行分页。
5. 加载 `content_creation`，结合调研发现与真实产品简报，撰写面向露营场景的笔记大纲。
6. 如果客户端启用了本地文件写入工具，将完整报告保存为 Markdown 或 CSV。

## 常见问题

### xiaohongshu-research-mcp 如何收费？

开源 MCP 包免费使用，无需支付 MCP 订阅费。3 个辅助工具免费且无需 API Key；3 个数据工具按所选 OpenAny API 的当前费率逐次调用计费。调用数据工具前，使用 `get_tool_info` 查看实时价格和计费单位。客户端自身的 LLM 用量另计。

### 与 Playwright 或基于 Cookie 的小红书 MCP 有什么区别？

本服务使用 API Key 通过 OpenAny API 读取数据，无需本地浏览器、小红书登录或 Cookie。它提供只读调研工具；浏览器方案还可能自动执行账号操作。在这里无需维护个人浏览器会话，但数据可用性和请求可靠性仍取决于 API 及平台。

### 支持 Cursor、Claude Desktop 和 Claude Code 吗？

支持。本服务采用标准本地 `stdio` MCP，可用于 Cursor、Claude Desktop 和 Claude Code。使用 `mcpServers` 配置格式的客户端可复制上方配置；其他客户端可通过各自的 MCP 设置或 CLI 注册相同的 `npx` 命令、参数及 `OPENANY_API_KEY`。

### 需要提供小红书 Cookie 吗？

不需要。所有数据请求均通过 `OPENANY_API_KEY` 鉴权。本 MCP 服务不要求也不接受 `XHS_COOKIE`，无需抓包、导出或刷新 Cookie。

### get_comments 需要什么输入，能读取全部评论吗？

需要含 token 的完整笔记链接，或匹配的 `note_id` 与 `xsec_token`。token 来自笔记链接，与 OpenAny API Key 不同；可复用搜索记录中的 `noteId` 和 `xsecToken`。默认返回有限头部评论和回复预览；兼容备用接口改为第一页样本。两者均不支持分页，也不保证取得全部评论。

### 能直接撰写并发布笔记到小红书吗？

它可以帮助 Agent 起草笔记，但不负责发布。客户端的 LLM 使用采集到的调研材料、内置写作指南和你的产品信息撰写文案。服务端仅只读查询公开调研数据，不发帖、不发私信、不点赞、不收藏。

### 可以将结果导出为 CSV 或 Markdown 吗？

可以。如果 MCP 客户端（如 Cursor 或 Claude Desktop）启用了本地文件写入工具及权限，Agent 可将结果保存为 CSV 或 Markdown；否则返回可直接复制的格式化文本。

### 可以按日期范围或排序方式筛选笔记吗？

不可以。数据工具未提供日期范围或排序请求参数。返回笔记含时间戳时，Agent 可以在本地筛选已采集样本，并在报告中注明覆盖范围。

### 可以不填 OpenAny API Key 试用吗？

可以。省略 `env` 配置块后，仍可列出工具，通过 `get_tool_info` 查看实时价格和 Schema，通过 `get_workflow` 加载双语指南，以及搜索 OpenAny 能力。

### 请求超时后应如何处理？

重试前，先检查返回的请求 ID 和错误状态。为防止意外重复收费，服务端不会在超时后自动重放付费业务请求。

## 错误处理与重试

| 执行状态 | 典型表现 | 是否计费？ | 可以安全重试吗？ |
| --- | --- | --- | --- |
| **失败** | 发出请求前发现缺少参数、校验错误或缺少 API Key | 否 | 可以，先修正输入或凭据 |
| **成功** | 返回业务数据（笔记或评论记录） | 按当前 API 计费规则 | 不要重新提交 |
| **不确定 / 超时** | 请求超时，或在最终状态返回前连接中断 | 未知 | 先核实原始请求状态，再决定是否重试 |

## 范围、数据与计费说明

- **执行与计费：** 数据操作虽为只读，仍会按所选 API 的当前费率计入你的 OpenAny 账户。请提前查看 `get_tool_info`，确认价格和计费单位。分析和写作消耗客户端自身的 LLM 配额。
- **采样与数据边界：** 数据工具默认各发一次请求。适用的 fallback 发生时，一次工具调用最多有两次尝试，须分别计数并记录。评论仅覆盖有限头部样本或备用第一页样本，并非全部反馈。结论仅反映已采集样本，不能代表全平台排名、关键词搜索量、市场规模或转化率。评论条数不等于独立用户数。
- **报告标准：** 区分**观察到的数据**（笔记/评论和时间戳）、**来源**（链接/ID 和采集时间）、**分析**、**起草内容**和**样本覆盖情况**。缺失字段标记为未知。
- **网络与隐私：** 在本地通过 stdio 运行 MCP 服务并不代表离线执行；查询输入会发送到 OpenAny，用于完成你选择的请求。

## 开发

本地检出配置、指南同步、测试及验证脚本请参阅 [CONTRIBUTING.md](../CONTRIBUTING.md)。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是为 AI Agent 构建的 **B2A（Business-to-Agent）市场**，提供 **AI 模型、数据与业务 API、工具/MCP 服务，以及可直接调用的 Runs**。开发者和 Agent 使用一个 OpenAny API Key，即可按次访问外部资源，无需分别维护多个供应商集成或按月订阅。

`xiaohongshu-research-mcp` 专注于小红书内容调研与策划，让 Agent 按需编排有数据依据的工作流。任务需要跨平台数据、其他模型或额外工具时，Agent 可通过 `search_openany_capabilities` 发现相关能力，或连接通用 [OpenAny MCP](https://mcp.openany.si/)。

## 许可证

[Apache-2.0](../LICENSE)

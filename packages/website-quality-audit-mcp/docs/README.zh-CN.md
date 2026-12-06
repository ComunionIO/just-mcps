# website-quality-audit-mcp：网站质量与性能审计 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供网站质量与性能审计。本地 `stdio` 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/website-quality-audit-mcp.svg)](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

本包面向网站负责人及技术 SEO 团队。研究范围包括发现站点 URL、检查单个页面、执行单页 Lighthouse 审计。

可交付的成果包括：含审计证据与范围说明的网页修复优先级简报。

**适合 / 不适合**

- **适合：**发现站点 URL，用于付费审计前选择真实 HTML 页面。
- **适合：**检查单个页面，用于检查页面专属技术证据。
- **适合：**执行单页 Lighthouse 审计，用于在明确设备背景下比较实验室性能。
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
npx -y @openanysi/website-quality-audit-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "website-quality-audit-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/website-quality-audit-mcp"],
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
claude mcp add --transport stdio website-quality-audit-mcp -- npx -y @openanysi/website-quality-audit-mcp
```

**Codex**

```bash
codex mcp add website-quality-audit-mcp -- npx -y @openanysi/website-quality-audit-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **发现站点 URL：**通过 `list_sitemap_urls` 独立读取；输入和可用字段见工具参考。
- **检查单个页面：**通过 `inspect_page` 独立读取；输入和可用字段见工具参考。
- **执行单页 Lighthouse 审计：**通过 `run_lighthouse` 独立读取；输入和可用字段见工具参考。
- **保留比较口径：**记录页面 URL、审计 / 任务状态、设备 / 运行时间，缺失字段标未知。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。

## 示例提示词

- “检查选定网页，对照技术检查与 Lighthouse 观察。”
- “发现网站链接，选择一个 HTML 页面，将技术检查与桌面 Lighthouse 审计对照。”
- “区分 Lighthouse 实验室结果、真实用户 Core Web Vitals 和全站覆盖。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 方案 | 适用任务 | 接入与边界 |
| --- | --- | --- |
| 本 MCP | Agent 组织的站点地图发现、单页检查与 Lighthouse 研究 | 使用 OpenAny Key；三个数据工具独立选择，分别检查各自输入。 |
| [Lighthouse CLI / DevTools](https://developer.chrome.com/docs/lighthouse/overview/) | 在选定本地浏览器环境运行审计 | 设置浏览器或 CLI 并控制环境；Lighthouse 也支持本地已登录页面流程。 |
| [自建浏览器流程](https://playwright.dev/docs/locators) | 检查应用状态或定制页面交互 | 明确编写交互与断言；本 MCP 不执行任意浏览器脚本。 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 发现站点 URL | 选择 `list_sitemap_urls`，按当前契约提供所需标识和输入。 | 用于付费审计前选择真实 HTML 页面的来源证据表。 |
| 检查单个页面 | 选择 `inspect_page`，按当前契约提供所需标识和输入。 | 用于检查页面专属技术证据的来源证据表。 |
| 领域比较简报 | 对齐已采集记录的对象、日期和单位，再解释差异。 | 有来源的观察、未解决差异和后续核查问题。 |

## 工具参考

共 **6 个工具**：3 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `list_sitemap_urls` | `url` (string, required); `type` (string, optional; sitemap, all) | 发现站点 URL | `links`；字段取决于接口，部分字段可能缺失。 |
| `inspect_page` | `tasks` (array, required) | 检查单个页面 | `url`, `status_code`, `onpage_score`, `checks`, `meta`, `page_timing`；字段取决于接口，部分字段可能缺失。 |
| `run_lighthouse` | `tasks` (array, required) | 执行单页 Lighthouse 审计 | `requestedUrl`, `finalUrl`, `categories`, `audits`, `fetchTime`；字段取决于接口，部分字段可能缺失。 |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

先发现 URL，再逐页检查。tasks 数组只允许一个页面，需检查任务级状态并保留运行环境。Lighthouse 是实验室测量，不是真实用户 Core Web Vitals，也不自动审计全站。

`list_sitemap_urls` 必填 url，可选 type（sitemap/all）。检查返回链接，保持目标域名并选择 HTML 页面，不将 sitemap 文件当作页面审计。审计 tasks 必须恰好包含一个对象且提供 url；`inspect_page` 对象内可选 `enable_javascript`、`browser_preset`、`accept_language`；`run_lighthouse` 对象内可选 `for_mobile`、categories、audits、`language_code`。

#### 嵌套请求结构

字段路径表示实际嵌套位置，不应改成顶层参数。数组使用 `[]` 表示元素；必填性按所属对象判断，其他条件以当前 `get_tool_info` 为准。

**`inspect_page`** — `tasks` 数组元素数：1–1。

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `tasks[].accept_language` | 可选 | string / null |
| `tasks[].browser_preset` | 可选 | string / null |
| `tasks[].enable_javascript` | 可选 | boolean / null |
| `tasks[].url` | 所属对象内必填 | string (长度 1–…) |

**`run_lighthouse`** — `tasks` 数组元素数：1–1。

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `tasks[].audits` | 可选 | array / null |
| `tasks[].categories` | 可选 | array / null |
| `tasks[].for_mobile` | 可选 | boolean / null |
| `tasks[].language_code` | 可选 | string / null |
| `tasks[].url` | 所属对象内必填 | string (长度 1–…) |

### 已记录输出示例

选取 **2026-12-04** 已记录 `run_lighthouse` 结果中的部分业务字段，省略身份、正文、URL 与外层包装；本片段不是固定输出 Schema。

```json
{
  "lighthouseVersion": "13.4.0",
  "categories": {
    "performance": {
      "score": 1
    },
    "seo": {
      "score": 0.8
    }
  }
}
```

**观察边界：**这是某次已记录实验室报告中 0–1 区间的分数，不能代表真实用户 Core Web Vitals、全站覆盖或 Google 排名、收录保证；比较审计前需核对环境和页面状态。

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

[领域 Skill](../skills/website-quality-audit/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“发现网站链接，选择一个 HTML 页面，将技术检查与桌面 Lighthouse 审计对照。”

**客户端执行方式：**

1. 加载 `research`，明确对象、范围和预算，选择实际需要的工具：`list_sitemap_urls`, `inspect_page`, `run_lighthouse`。
2. 通过 `get_tool_info` 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 发现 URL 后选择同域 HTML 页面，再在每个审计 tasks 数组中提交恰好一页。解读发现前保留设备和运行背景，核对任务级成功状态。
4. 按以下列保留证据：页面 URL | 审计 / 任务状态 | 设备 / 运行时间 | 观察问题 | 证据 | 优先级假设。缺失字段标未知。
5. 加载 `evidence_brief`，写出有证据支持的发现与后续问题；有文件工具时再导出 Markdown / CSV。

## 常见问题

### 每个页面都应调用三个工具吗？

不应。`list_sitemap_urls` 用于发现 URL，`inspect_page` 检查单页技术信息，`run_lighthouse` 执行选定实验室审计；检查所选工具后仅采集问题所需内容。

### Lighthouse 分数能确认收录或真实用户性能吗？

不能。它描述一次实验室运行；比较时要核对环境与页面状态，搜索收录和真实用户性能需要各自证据。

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
- **采样边界：**先发现 URL，再逐页检查。tasks 数组只允许一个页面，需检查任务级状态并保留运行环境。Lighthouse 是实验室测量，不是真实用户 Core Web Vitals，也不自动审计全站。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [competitor-seo-research-mcp](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp)：域名排名关键词样本、外链摘要与关键词指标查询。
- [ai-search-visibility-mcp](https://www.npmjs.com/package/@openanysi/ai-search-visibility-mcp)：Google AI Overview、Google AI Mode 答案与索引 Google/ChatGPT 品牌及域名提及检索。
- [ip-network-intelligence-mcp](https://www.npmjs.com/package/@openanysi/ip-network-intelligence-mcp)：查询给定公共 IP 与 ASN 记录，并解析 User-Agent 字符串。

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

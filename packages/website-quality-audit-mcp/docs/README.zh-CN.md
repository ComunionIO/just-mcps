# website-quality-audit-mcp：网站质量与性能审计 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供网站质量与性能审计。本地 stdio 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/website-quality-audit-mcp.svg)](https://www.npmjs.com/package/@openanysi/website-quality-audit-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

本包包含 3 个只读数据工具和三个免费辅助工具。每个数据工具执行一个独立请求，采样、分页、标识衔接和下一步由客户端决定。

发现 URL 后选择同域 HTML 页面，再在每个审计 tasks 数组中提交恰好一页。解读发现前保留设备和运行背景，核对任务级成功状态。

含审计证据与范围说明的网页修复优先级简报。

**适合 / 不适合**
- **适合：**网站负责人及技术 SEO 团队。
- **适合：**检查选定网页，对照技术检查与 Lighthouse 观察。
- **适合：**区分 Lighthouse 实验室结果、真实用户 Core Web Vitals 和全站覆盖。
- **适合：**仅分析用户提供的已有材料，保留来源与缺失字段。
- **不适合：**超出工具表的操作、未开放的筛选，或将返回样本当作完整覆盖；具体领域限制见 FAQ。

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
- [开发](#开发)
- [关于 OpenAny](#关于-openany)
- [许可证](#许可证)

## 快速开始

### 前置条件

- Node.js 22+ 和支持本地 stdio MCP 的客户端。
- 数据调用需要 OpenAny Key：[API Keys](https://openany.si/dashboard/?page=api-keys)、[配置指南](https://openany.si/setup.md)、[用量和费用](https://openany.si/dashboard/?page=usage)。
- 三个辅助工具免 Key。

### 配置客户端

支持 `mcpServers` 的客户端可复制以下配置；其他宿主通过自身设置注册相同命令、参数和环境变量。

```json
{
  "mcpServers": {
    "website-quality-audit-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/website-quality-audit-mcp"
      ],
      "env": {
        "OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"
      }
    }
  }
}
```

将 `OPENANY_API_KEY` 保存在私密客户端设置或继承环境中。仅试用辅助工具时可省略 env；不要将真实 Key 写入聊天或仓库。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **发现站点 URL：**通过 `list_sitemap_urls` 独立读取；输入和可用字段见工具参考。
- **检查单个页面：**通过 `inspect_page` 独立读取；输入和可用字段见工具参考。
- **执行单页 Lighthouse 审计：**通过 `run_lighthouse` 独立读取；输入和可用字段见工具参考。
- **领域方法：**发现 URL 后选择同域 HTML 页面，再在每个审计 tasks 数组中提交恰好一页。解读发现前保留设备和运行背景，核对任务级成功状态。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。

## 示例提示词

- “检查选定网页，对照技术检查与 Lighthouse 观察。”
- “发现网站链接，选择一个 HTML 页面，将技术检查与桌面 Lighthouse 审计对照。”
- “区分 Lighthouse 实验室结果、真实用户 Core Web Vitals 和全站覆盖。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 关注点 | 处理方式 | 用户价值 |
| --- | --- | --- |
| 发现站点 URL | 使用 `list_sitemap_urls`，按当前契约提供 `url` | 付费审计前选择真实 HTML 页面 |
| 检查单个页面 | 使用 `inspect_page`，按当前契约提供 `tasks` | 检查页面专属技术证据 |
| 执行单页 Lighthouse 审计 | 使用 `run_lighthouse`，按当前契约提供 `tasks` | 在明确设备背景下比较实验室性能 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 完成本次领域研究 | 检查选定网页，对照技术检查与 Lighthouse 观察。 | 含审计证据与范围说明的网页修复优先级简报。 |
| 复核记录差异 | 区分 Lighthouse 实验室结果、真实用户 Core Web Vitals 和全站覆盖。 | 页面 URL  /  审计 / 任务状态  /  设备 / 运行时间  /  观察问题  /  证据  /  优先级假设 |
| 形成下一步行动 | 付费审计前选择真实 HTML 页面；检查页面专属技术证据；在明确设备背景下比较实验室性能 | 有来源的观察、反例和待核查项 |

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

list_sitemap_urls 必填 url，可选 type（sitemap/all）。检查返回链接，保持目标域名并选择 HTML 页面，不将 sitemap 文件当作页面审计。审计 tasks 必须恰好包含一个对象且提供 url；inspect_page 对象内可选 enable_javascript、browser_preset、accept_language；run_lighthouse 对象内可选 for_mobile、categories、audits、language_code。

#### 嵌套请求结构

字段路径表示实际嵌套位置，不应改成顶层参数。数组使用 `[]` 表示元素；必填性按所属对象判断，其他条件以当前 `get_tool_info` 为准。

**inspect_page** — `tasks` 数组元素数：1–1

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `tasks[].accept_language` | 可选 | string / null |
| `tasks[].browser_preset` | 可选 | string / null |
| `tasks[].enable_javascript` | 可选 | boolean / null |
| `tasks[].url` | 所属对象内必填 | string (长度 1–…) |

**run_lighthouse** — `tasks` 数组元素数：1–1

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `tasks[].audits` | 可选 | array / null |
| `tasks[].categories` | 可选 | array / null |
| `tasks[].for_mobile` | 可选 | boolean / null |
| `tasks[].language_code` | 可选 | string / null |
| `tasks[].url` | 所属对象内必填 | string (长度 1–…) |

### 免费辅助工具

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | 必填 `tool_name`，取数据工具名 | 查看参数、价格与限制 |
| `get_workflow` | 必填 `workflow`；可选 `language`，zh/en，默认 zh | 读取指南；英文传 `language: "en"` |
| `search_openany_capabilities` | 必填 `query`，1–256 字符；可选 `limit`，1–10，默认 5 | 查找候选能力，不执行 |

## 内置工作流指南

get_workflow 返回供客户端使用的说明，本身不调用数据或模型。英文指南传 language: "en"。

| 指南 ID | 适用任务 | 内容 |
| --- | --- | --- |
| research | 检查选定网页，对照技术检查与 Lighthouse 观察。 | 发现 URL 后选择同域 HTML 页面，再在每个审计 tasks 数组中提交恰好一页。解读发现前保留设备和运行背景，核对任务级成功状态。 |
| evidence_brief | 含审计证据与范围说明的网页修复优先级简报。 | 页面 URL  /  审计 / 任务状态  /  设备 / 运行时间  /  观察问题  /  证据  /  优先级假设 |

### 可选 companion Skill

[领域 Skill](../skills/website-quality-audit/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“发现网站链接，选择一个 HTML 页面，将技术检查与桌面 Lighthouse 审计对照。”

**客户端执行方式：**

1. 加载 research，明确对象、范围和预算，选择实际需要的工具：`list_sitemap_urls`, `inspect_page`, `run_lighthouse`。
2. 通过 get_tool_info 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 发现 URL 后选择同域 HTML 页面，再在每个审计 tasks 数组中提交恰好一页。解读发现前保留设备和运行背景，核对任务级成功状态。
4. 按以下列保留证据：页面 URL | 审计 / 任务状态 | 设备 / 运行时间 | 观察问题 | 证据 | 优先级假设。缺失字段标未知。
5. 加载 evidence_brief，完成含审计证据与范围说明的网页修复优先级简报。客户端具备文件工具时再导出 Markdown / CSV。

## 常见问题

### 这个包适合解决什么问题？

检查选定网页，对照技术检查与 Lighthouse 观察。 发现 URL 后选择同域 HTML 页面，再在每个审计 tasks 数组中提交恰好一页。解读发现前保留设备和运行背景，核对任务级成功状态。

### 应保留哪些证据？

页面 URL | 审计 / 任务状态 | 设备 / 运行时间 | 观察问题 | 证据 | 优先级假设。含审计证据与范围说明的网页修复优先级简报。

### 有哪些领域范围限制？

先发现 URL，再逐页检查。tasks 数组只允许一个页面，需检查任务级状态并保留运行环境。Lighthouse 是实验室测量，不是真实用户 Core Web Vitals，也不自动审计全站。

### 使用费用是多少？

Apache-2.0 软件包没有 MCP 订阅费。3 个辅助工具免费免 Key；3 个数据工具按 OpenAny 当前价格计费，调用前通过 get_tool_info 查看。客户端模型费用另计。

### 需要目标平台账号或 Cookie 吗？

本包的数据调用使用 OPENANY_API_KEY，不要求在 MCP 配置中保存个人平台账号或浏览器 Cookie。它不能借此访问未提供的私密账号数据。

### 支持哪些客户端，无 Key 能做什么？

支持标准本地 stdio MCP。配置 JSON 适用于采用 mcpServers 的宿主；其他客户端注册相同命令。无 Key 时可查看工具信息、读取指南和发现相关能力。

### 可以把缺失字段当作零，或推断全量结果吗？

不能。保留对象、来源、筛选和采样范围；缺失值标未知，结果不代表未采集到的记录。

### 谁负责报告与文件导出？

客户端 Agent 负责分析和写作，导出 Markdown / CSV 需要其文件工具。MCP 返回数据和指南，不直接生成报告。包外能力可通过 search_openany_capabilities 或 OpenAny 通用 MCP 查找。

### 超时或执行状态不明怎么办？

保留原请求 ID，先核查结果再决定后续调用；未收到最终结果不代表未收费，不自动重放未知请求。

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

## 开发

见英文 [CONTRIBUTING.md](../CONTRIBUTING.md)，包含安装、验证及指南维护说明。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是 B2A（Business-to-Agent）市场，提供 AI 模型、数据和业务 API、MCP 工具以及 ready-to-call Runs。一枚 Key 按调用付费，无需强制月费订阅。

使用 search_openany_capabilities 或连接 [OpenAny 通用 MCP](https://mcp.openany.si/) 扩展能力。

## 许可证

[Apache-2.0](../LICENSE)

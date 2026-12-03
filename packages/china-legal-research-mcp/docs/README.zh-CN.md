# china-legal-research-mcp：中国法律条文与公开案例证据检索 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供中国法律条文与公开案例证据检索。本地 stdio 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/china-legal-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/china-legal-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

本包包含 3 个只读数据工具和三个免费辅助工具。每个数据工具执行一个独立请求，采样、分页、标识衔接和下一步由客户端决定。

**适合 / 不适合**

- 适合指定平台范围内带来源的记录比较。
- 适合使用 Claude、Cursor 等客户端整理证据表和调研简报。
- 适合仅分析用户提供的已有结果。
- 不适合账号运营、发布、购买或隐藏的多请求编排。
- 不适合用小样本推断全平台统计或承诺未经核实的结果。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择本 MCP](#为什么选择本-mcp)
- [可以构建与交付什么](#可以构建与交付什么)
- [工具参考](#工具参考)
- [兼容备用路径](#兼容备用路径)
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
    "china-legal-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/china-legal-research-mcp"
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

- 3 个原子数据工具，具体能力见下表。
- 调用前通过 `get_tool_info` 查看当前参数和价格。
- 调研与证据简报两套中英文指南。
- 附带与指南文本同步的可选 companion Skill。
- 分页、比较及可用的 CSV/Markdown 导出由客户端决定。
- 通过 OpenAny 通用目录发现包外能力。

## 示例提示词

- “先加载调研指南，围绕我的问题制定带来源的采样方案，调用前查价。”
- “比较相关工具返回的记录，保留标识、日期和缺失字段。”
- “将已有样本整理成证据简报，区分观察和假设。”
- “仅使用我提供的结果，不新增数据调用，输出比较表。”

## 为什么选择本 MCP

| 关注点 | 处理方式 | 用户价值 |
| --- | --- | --- |
| 明确范围 | 单一调研领域的只读工具 | 工具集合小且可检查 |
| 控制费用 | 每次请求前查价 | 对每次付费调用作明确决定 |
| 可追溯证据 | 保留原记录与样本边界 | 便于复核比较与简报 |
| 灵活交付 | 客户端模型分析和写作 | 使用自己的模型及文件工具 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 来源采集 | 选择相关工具并读取受控样本 | 带链接的证据表 |
| 对比研究 | 对齐记录对象及范围 | 比较表与缺失字段 |
| 证据简报 | 使用 `evidence_brief` 分析已有输出 | Markdown 简报及后续问题 |

## 工具参考

共 **6 个工具**：3 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_similar_cases` | `request` (object, required): `case_grade` optional, `case_type` optional, `courthouse_name` optional, `courthouse_province` optional, `decision_date_end` optional, `decision_date_start` optional, `doc_type` optional, `size` optional, `text` required；`allow_fallback`（可选布尔值，默认 true）；`max_total_cost_usd`（可选正十进制 USD 字符串） | Search similar cases | 字段随路径变化；备用记录可能包含 `title`, `ah`, `content`, `url`, `jaDate`。 |
| `search_case_keywords` | `request` (object, required): `accusation` optional, `caseClassName` optional, `caseFlag` optional, `caseGrade` optional, `category` optional, `court` optional, `courtLevel` optional, `cursor` optional, `documentAttr` optional, `endLastInstanceDate` optional, `finalResult` optional, `fulltext` optional, `gist` optional, `judge` optional, `pageSize` optional, `party` optional, `penalty` optional, `procedure` optional, `sort` optional, `startLastInstanceDate` optional, `subjectAmount` optional；`allow_fallback`（可选布尔值，默认 true）；`max_total_cost_usd`（可选正十进制 USD 字符串） | Search case keywords | 字段随路径变化；备用记录可能包含 `id`, `title`, `content`, `url`, `cprq`。 |
| `search_laws` | `fatiao_filter` (object, optional); `query` (string, required); `return_num` (integer, optional); `rewrite_flag` (boolean, optional) | Search laws | `fgtitle`, `content`, `ftid`, `url`, `effect1`, `location`；字段及完整性由来源决定。 |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

聚焦中国法律库，标注司法辖区、效力和时间；不承诺其他国家法律覆盖。

### 免费辅助工具

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | 必填 `tool_name`，取数据工具名 | 查看参数、价格与限制 |
| `get_workflow` | 必填 `workflow`；可选 `language`，zh/en，默认 zh | 读取指南；英文传 `language: "en"` |
| `search_openany_capabilities` | 必填 `query`，1–256 字符；可选 `limit`，1–10，默认 5 | 查找候选能力，不执行 |


## 兼容备用路径

以下工具默认启用经过验证的备用：`search_similar_cases`, `search_case_keywords`。`get_tool_info` 同时检查两份当前契约和价格。一次请求最多两次物理尝试，仅明确安全、未收费的失败可切换；执行或计费未知、超时、参数或鉴权错误，以及成功但空白或部分结果均不切换。

| 工具 | 备用支持范围 |
| --- | --- |
| `search_similar_cases` | 字段随路径变化；备用记录可能包含 `title`, `ah`, `content`, `url`, `jaDate`。 |
| `search_case_keywords` | 字段随路径变化；备用记录可能包含 `id`, `title`, `content`, `url`, `cprq`。 |

仅上述工具提供 `allow_fallback`（可选布尔值，默认 `true`）与 `max_total_cost_usd`（可选正十进制 USD 字符串，最多六位小数）。默认总额上限取已检查的主备报价较大值；已有 `max_cost_usd` 仍作为更严格限制。设置 `allow_fallback: false` 仅使用主路径。

备用数据结构与采样可能不同；响应保留原始来源 payload 并标记备用样本。依据展示样本与声明范围分析，不跨路径复用游标，不把不同页面当作相同覆盖。

## 内置工作流指南

`get_workflow` 返回客户端使用的说明和模板，本身不调用数据、模型，也不直接生成报告。

| 指南 ID | 适用任务 | 内容 |
| --- | --- | --- |
| `research` | 规划和收集样本 | 工具选择、标识核对与证据表 |
| `evidence_brief` | 根据已有记录撰写简报 | 来源、发现、缺口与后续问题 |

### 可选 companion Skill

[领域 Skill](../skills/china-legal-research/SKILL.md) 包含相同双语指南；仅在客户端支持 Skill 时安装该目录。不安装仍可使用 MCP 内置指南。

## 完整示例

**提示词：**“围绕我的中国法律条文与公开案例证据检索问题，每个相关工具只采集一个小样本，输出比较表和证据简报。”

1. 加载 `research`，明确问题、标识和预算。
2. 通过 `get_tool_info` 检查每个目标数据工具。
3. 执行已批准的独立请求，检查真实结果后再复用标识。
4. 保留来源和未知字段，使用 `evidence_brief` 整理观察与假设。
5. 客户端具备文件工具时再导出 Markdown 或 CSV。

## 常见问题

### 使用费用是多少？

Apache-2.0 软件包免费，3 个辅助工具免费免 Key；3 个数据工具按 OpenAny 当前 API 定价计费。调用前用 `get_tool_info` 查价，客户端模型费用另计。

### 支持 Cursor、Claude Desktop 和 Claude Code 吗？

支持标准本地 stdio MCP。上述 JSON 适用于采用 mcpServers 格式的宿主，其他客户端使用各自设置注册相同启动命令。

### 无 Key 可以体验吗？

可以，三个辅助工具可读取参数、指南和能力候选；数据请求需要 OPENANY_API_KEY。

### MCP 会直接撰写最终报告吗？

报告由客户端 Agent 撰写。get_workflow 提供指南和模板，数据工具提供证据。

### 会自动分页或重试吗？

客户端选择后续页面。符合条件的工具可在明确安全、未收费的失败后使用一次兼容备用；执行不明的请求不重放。游标只用于原路径及原查询条件。

### 缺少能力怎么办？

使用 search_openany_capabilities 或连接 [OpenAny 通用 MCP](https://mcp.openany.si/)。目录发现不会自动调用或安装另一个服务。

### 超时如何处理？

保留请求 ID，先核对原请求再决定下一次调用；缺少最终响应不代表未收费。

## 错误处理与重试

| 执行状态 | 常见情况 | 收费情况 | 是否可重试 |
| --- | --- | --- | --- |
| 失败 | 发送前参数或凭据被拒绝 | 不收费 | 修正输入后再决定 |
| 成功 | 返回业务数据 | 按接口计费规则 | 不要重复提交同一请求 |
| 不确定 / 超时 | 未收到最终结果 | 未知 | 先核对原请求 |

## 范围、数据与计费

- **执行和计费：**逐次检查并执行；空结果也可能按所选规则收费。
- **采样边界：**聚焦中国法律库，标注司法辖区、效力和时间；不承诺其他国家法律覆盖。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 开发

见英文 [CONTRIBUTING.md](../CONTRIBUTING.md)，包含安装、验证及指南维护说明。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是 B2A（Business-to-Agent）市场，提供 AI 模型、数据和业务 API、MCP 工具以及 ready-to-call Runs。一枚 Key 按调用付费，无需强制月费订阅。

使用 search_openany_capabilities 或连接 [OpenAny 通用 MCP](https://mcp.openany.si/) 扩展能力。

## 许可证

[Apache-2.0](../LICENSE)

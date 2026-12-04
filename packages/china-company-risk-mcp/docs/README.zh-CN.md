# china-company-risk-mcp：中国企业尽调与供应商风险筛查 MCP

面向中国企业尽调与供应商筛查的 MCP 服务，涵盖风险扫描、经营异常、行政处罚和立案信息。适用于 Claude、Cursor 及其他 AI Agent。由 [OpenAny](https://openany.si/) 提供支持。

[![npm version](https://img.shields.io/npm/v/@openanysi/china-company-risk-mcp.svg)](https://www.npmjs.com/package/@openanysi/china-company-risk-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概述

`@openanysi/china-company-risk-mcp` 是由 [OpenAny](https://openany.si/) 提供支持的轻量中国企业尽调、KYB 和供应商风险筛查 MCP（Model Context Protocol）服务。可直接用于 **Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 及任何标准本地 `stdio` MCP 客户端。

只需一个 OpenAny API Key，Agent 即可通过中国企业完整注册名称或统一社会信用代码开展筛查，查看风险维度记录数、经营异常、行政处罚和立案信息，并整理有日期依据的事实性尽调清单及多供应商比较表。

**适合与不适合的任务**

- **适合：** 使用完整注册名称或信用代码筛查中国企业及供应商。
- **适合：** 查看风险扫描、经营异常、处罚和区分当事人角色的立案信息。
- **适合：** 在 Claude 或 Cursor 中整理带日期的事实性尽调清单。
- **不适合：** 正式法律意见、合规认证或零风险保证。
- **不适合：** 用模糊品牌名搜索企业，或根据域名推断企业身份。
- **不适合：** 穷尽发现全部诉讼、自动风险评分或修改企业记录。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择 china-company-risk-mcp？](#为什么选择-china-company-risk-mcp)
- [可以构建和交付什么](#可以构建和交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [端到端示例：供应商风险筛查清单](#端到端示例供应商风险筛查清单)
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
npx -y @openanysi/china-company-risk-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "china-company-risk-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/china-company-risk-mcp"],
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
claude mcp add --transport stdio china-company-risk-mcp -- npx -y @openanysi/china-company-risk-mcp
```

**Codex**

```bash
codex mcp add china-company-risk-mcp -- npx -y @openanysi/china-company-risk-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证是否可用

重启或刷新客户端后，可以尝试：

- **无需 API Key：** *“使用 `get_tool_info` 查看 `scan_company_risk`，再通过 `get_workflow` 加载 `company-risk-review`，设置 `language: "en"`。展示必填输入和当前价格，不查询企业。”*
- **配置 API Key 后：** *“使用完整注册名称审查这家中国供应商。先查看工具当前价格，运行企业风险扫描，再检查相关经营异常、处罚或立案信息，保留日期和信息缺口。”*

## 核心特性

- **按次付费的 KYB 与供应商筛查：** 使用 `OPENANY_API_KEY` 鉴权，无需另行签订企业征信平台合同。
- **企业风险维度扫描：** 先运行 `scan_company_risk` 查看风险维度和记录数，再深入查看详情。
- **经营异常审查：** 获取经营异常记录（`get_business_exceptions`），建立带日期的状态时间线。
- **行政处罚查询：** 查询行政处罚（`get_administrative_penalties`），可通过 `date_from`（`YYYY-MM-DD`）设置日期下限。
- **区分当事人角色的立案查询：** 获取立案信息（`get_case_filings`），可按 `year` 和当事人 `role` 筛选。
- **内置尽调指南：** 按需加载 `company-risk-review` 和 `company-comparison` 的双语（`zh` / `en`）指南。
- **调用前查价与 OpenAny 能力发现：** 通过 `get_tool_info` 查看实时 Schema（包括准确的角色可选值）和费率，或通过 `search_openany_capabilities` 发现相关 API。

## 示例提示词

- *“审查我的供应商自 `2023-01-01` 起的经营异常和行政处罚。保留记录日期，并区分当前状态与历史状态。”*
- *“查找这家企业在 `2025` 年的立案信息。保留每个当事人角色，区分观察到的事实与后续尽调问题。”*
- *“以相同风险维度和时间范围比较提供的这三家中国企业。明确标记失败或空结果检查，并导出 CSV。”*
- *“仅使用我提供的风险记录，准备管理层供应商筛查清单，不发起新的数据调用。”*

## 为什么选择 china-company-risk-mcp？

| 你关心的问题 | 我们如何处理 | 对你的价值 |
| --- | --- | --- |
| **快速核查中国供应商与合作伙伴** | 在一个 MCP 中提供风险扫描、经营异常、处罚和立案查询 | 几分钟内在现有 AI 工作流中筛查供应商 |
| **免去企业 KYB 订阅** | 通过 `OPENANY_API_KEY` 按次付费，提前使用 `get_tool_info` 查看价格 | 无需年度席位即可进行临时合规检查 |
| **保留事实与角色的法律背景** | 保留记录日期、当前/历史状态及当事人角色 | 避免混淆原告与被告立案情况，或误用过时记录 |
| **结构化尽调输出** | 提供双语 `company-risk-review` 和 `company-comparison` 指南 | 生成便于审查的清单和供应商对照表 |
| **继续使用自己的 Agent 和 LLM** | 客户端决定执行哪些检查、总结证据并导出 CSV/Markdown | 融入采购、合规与投资研究工作流 |
| **扩展到更广泛的 B2B 研究** | 内置 `search_openany_capabilities` 目录发现工具 | 同一个 OpenAny Key 可用于全球 B2B 信息补全及其他 API |

### 筛查证据与正式风险结论的区别

| 维度 | 本 MCP | 需要进一步审查的部分 |
| --- | --- | --- |
| 身份 | 准确注册名称或统一社会信用代码 | 名称有歧义时，查询前需确认企业身份 |
| 覆盖 | 每个选定风险维度返回一次响应 | 缺少记录或检查失败不能证明企业无风险 |
| 决策 | 事实记录和后续核查问题 | 法律意见、认证和采购决策需各自审查 |

## 可以构建和交付什么

| 使用场景 | Agent 如何执行 | 典型交付物 |
| --- | --- | --- |
| **供应商风险筛查** | 运行 `scan_company_risk` 和定向后续检查 | 包含记录数和信息缺口的专项尽调清单 |
| **合规与处罚时间线** | 获取经营异常及带日期的行政处罚 | 区分当前有效记录与历史记录的时间线 |
| **诉讼背景审查** | 按年份和当事人角色查询 `get_case_filings` | 区分角色的案件概览，将事实与后续问题分开 |
| **多供应商比较** | 对提供的企业执行一致检查 | 可导出为 CSV 或 Markdown 的并排比较矩阵 |

## 工具参考

本 MCP 服务提供 **7 个工具**：4 个原子数据工具（需要 `OPENANY_API_KEY`），以及 3 个免费且无需 Key 的辅助工具。每个数据工具发出一次请求。

### 数据工具

四个数据工具均需要一个包含 `searchKey` 的 `request` 对象：其值为企业的**完整中文注册名称**或**统一社会信用代码**（不能使用品牌名、域名或简称）。

| 工具 | 额外请求字段 | 行为 |
| --- | --- | --- |
| `scan_company_risk` | 无 | 扫描企业风险维度及返回的记录数 |
| `get_business_exceptions` | 无 | 获取经营异常记录 |
| `get_administrative_penalties` | `date_from`（可选，`YYYY-MM-DD`） | 获取指定日期下限起的行政处罚 |
| `get_case_filings` | `year`（可选整数，`1900–2999`）；`role`（可选字符串数组） | 获取指定年份和当事人角色的立案信息 |

省略 `year` 即默认查询所有年份（不要逐年循环）。省略 `role` 或传入空数组即查询所有角色；准确的中文角色可选值请查看 `get_tool_info`。这些工具不提供分页、结果条数限制或日期上限。

#### 典型返回字段

| 工具 | 返回数据概览 | 证据范围 |
| --- | --- | --- |
| `scan_company_risk` | 返回内容中的风险维度发现和可用记录数。 | API 能力说明；具体字段名可能变化 |
| `get_business_exceptions` | 可用经营异常信息；本工具未固定记录、日期和状态字段名。 | API 能力说明；具体字段名可能变化 |
| `get_administrative_penalties` | 所请求范围内可用的行政处罚信息。 | API 能力说明；具体字段名可能变化 |
| `get_case_filings` | 所请求年份/角色范围内可用的立案信息。 | API 能力说明；具体字段名可能变化 |

服务端转发所选 API 的业务响应，并未定义固定输出 Schema。上表区分真实响应样本、公开样例和文档能力说明，不构成必有字段契约。字段名称、存在性、完整性和续页元数据均**依数据源而定（provider-dependent）**。缺失字段保留为未知；续页值只能用于对应工具实际提供的输入参数。

### 辅助工具（免费，无需 API Key）

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | `tool_name`（必填，取 4 个数据工具名称之一） | 返回实时输入 Schema（包括角色可选值）、价格及限制 |
| `get_workflow` | `workflow`（必填：`company-risk-review` / `company-comparison`）；`language`（可选：`zh` 或 `en`，默认 `zh`） | 加载双语尽调指南和输出模板 |
| `search_openany_capabilities` | `query`（必填，1–256 字符）；`limit`（可选，1–10，默认 5） | 发现相关 OpenAny API 和模型，不执行这些能力 |

## 内置工作流指南

在执行供应商或合规审查前，调用 `get_workflow` 并设置 `language: "en"`，即可获取英文指南。

| 指南 ID | 适用任务 | 提供的内容 |
| --- | --- | --- |
| `company-risk-review` | 单家企业尽调 | 风险优先的分流步骤、日期/角色规则及事实性清单模板 |
| `company-comparison` | 比较多家中国企业 | 一致的维度/范围规则和并排比较表 |

## 端到端示例：供应商风险筛查清单

**提示词：** *“为我们的采购审查筛查中国供应商 `<FULL_REGISTERED_NAME>`。先运行风险扫描，再检查自 `2023-01-01` 起的经营异常和行政处罚，准备事实性尽调摘要。”*

**Agent 的执行方式：**

1. 通过 `get_workflow` 加载 `company-risk-review`（`language: "en"`），并通过 `get_tool_info` 查看当前 Schema 和价格。
2. 使用准确注册企业名称调用 `scan_company_risk`，识别有记录的风险维度。
3. 根据扫描结果调用 `get_business_exceptions` 和 `get_administrative_penalties`（`date_from: "2023-01-01"`）。
4. 出现诉讼信号时调用 `get_case_filings`，保留当事人角色和日期。
5. 汇总事实性清单，区分观察到的记录与后续问题；具有文件工具时导出 Markdown 或 CSV。

## 常见问题

### china-company-risk-mcp 如何收费？

开源 MCP 包免费使用，无需支付 MCP 订阅费。3 个辅助工具免费且无需 API Key；4 个数据工具按所选 OpenAny API 的当前价格和计费单位收费。调用前通过 `get_tool_info` 查看价格；费用可能取决于 API 和数量。客户端自身的 LLM 用量另计。

### 没有返回记录就代表企业无风险吗？

不代表。应明确报告检查维度及空结果、缺失或失败项；一次响应不能证明所有法律或经营风险均不存在。

### 支持 Cursor、Claude Desktop 和 Claude Code 吗？

支持。本服务采用标准本地 `stdio` MCP。采用 `mcpServers` 格式的客户端可使用上方配置；其他宿主可通过各自的 MCP 设置或 CLI 注册相同的 `npx` 命令、参数及 `OPENANY_API_KEY`。

### 尽调检查需要什么企业标识？

四个数据工具均要求将 `searchKey` 设置为企业完整中文注册名称或统一社会信用代码，不能使用品牌名、域名或简称。

### 供应商筛查可以检查哪些风险信号？

企业风险维度扫描（`scan_company_risk`）、经营异常（`get_business_exceptions`）、行政处罚（`get_administrative_penalties`）和立案信息（`get_case_filings`）。

### 可以不填 OpenAny API Key 查看 Schema 和价格吗？

可以。省略 `env` 后，可运行 `get_tool_info`（包括准确的角色可选值和实时单次调用费率）、通过 `get_workflow` 加载双语指南，并搜索相关能力。

### 可以替代正式法律或合规意见吗？

不能。本 MCP 返回公开风险记录数据，用于辅助筛查和提出后续问题；这些数据不构成法律意见或完整合规认证。

### 请求超时后应如何处理？

重试前先查看返回的请求 ID 和错误状态。为避免意外重复扣费，服务不会自动重放付费业务请求。

## 错误处理与重试

| 执行状态 | 典型表现 | 是否计费？ | 可以安全重试吗？ |
| --- | --- | --- | --- |
| **失败** | 发出请求前发现 `searchKey`/`year`/`date_from` 无效、缺少参数或缺少 API Key | 否 | 可以，先修正输入或凭据 |
| **成功** | 返回业务数据（风险扫描、经营异常、处罚或立案信息） | 是 | 不要重新提交 |
| **不确定／超时** | 在收到最终状态前请求超时或连接中断 | 未知 | 先核查原请求状态，再决定是否重试 |

## 范围、数据与计费说明

- **执行与计费：** 数据操作虽为只读，仍会按当前单次调用费率计入你的 OpenAny 账户。请提前查看 `get_tool_info`。分析和报告撰写消耗客户端自身的 LLM 配额。
- **采样与数据边界：** 每个工具执行一次独立请求，不提供分页或日期上限。没有返回记录，并不保证不存在法律或经营风险。
- **报告标准：** 区分**观察到的记录**、**日期与当事人角色**、**后续问题**和**检查覆盖情况**。缺失或失败的检查标记为未知。
- **网络与隐私：**通过 stdio 在本地运行不代表离线执行；为完成所选请求，查询输入会发送给 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [company-registry-filings-mcp](https://www.npmjs.com/package/@openanysi/company-registry-filings-mcp)：确认注册企业身份，读取企业记录与申报文件元数据。
- [b2b-prospect-research-mcp](https://www.npmjs.com/package/@openanysi/b2b-prospect-research-mcp)：目标公司发现、域名公司资料补全、域名邮箱检索与已知姓名工作邮箱查找。
- [china-tender-bid-mcp](https://www.npmjs.com/package/@openanysi/china-tender-bid-mcp)：中国企业招投标参与主体与已知企业招采、中标记录调研。

## 开发

本地源码配置、测试和贡献检查见 [CONTRIBUTING.md](../CONTRIBUTING.md)。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是面向 AI Agent 的 **B2A（Business-to-Agent）市场**，提供 **AI 模型、数据与业务 API、工具／MCP 服务以及可直接调用的 Runs**。开发者和 Agent 通过一个 OpenAny API Key 即可按次付费访问外部资源，无需分别维护供应商集成或订阅月费服务。

`china-company-risk-mcp` 专注于中国企业尽调和供应商风险筛查。任务需要全球 B2B 信息补全、其他模型或额外工具时，Agent 可通过 `search_openany_capabilities` 发现相关能力，或连接通用 [OpenAny MCP](https://mcp.openany.si/)。

## 许可证

[Apache-2.0](../LICENSE)

## 联系我们

有问题、反馈或需要接入帮助？欢迎加入 [Telegram 社区](https://t.me/openanylabs)，或发送邮件至 [team@openany.si](mailto:team@openany.si)。

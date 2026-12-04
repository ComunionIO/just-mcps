# b2b-prospect-research-mcp：B2B 企业发现、信息补全与邮箱查找 MCP

面向 B2B 潜在客户研究与线索获取的 MCP 服务，提供企业发现、域名信息补全和决策者邮箱查找，以及双语指南。适用于 Claude、Cursor 及其他 AI Agent。由 [OpenAny](https://openany.si/) 提供支持。

[![npm version](https://img.shields.io/npm/v/@openanysi/b2b-prospect-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/b2b-prospect-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概述

`@openanysi/b2b-prospect-research-mcp` 是由 [OpenAny](https://openany.si/) 提供支持的轻量 B2B 潜在客户研究与线索获取 MCP（Model Context Protocol）服务。可直接用于 **Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 及任何标准本地 `stdio` MCP 客户端。

只需一个 OpenAny API Key，无需按月订阅销售情报席位，你的 Agent 即可发现符合理想客户画像（ICP）的目标企业，补全企业域名信息，查找按角色筛选的商务邮箱或决策者邮箱，查询已知人员的邮箱，并整理可追踪来源并保留返回验证背景的潜在客户短名单。

**适合与不适合的任务**

- **适合：** 按明确 ICP 查找企业，并补全已确认域名的信息。
- **适合：** 研究商务联系人匹配结果，保留返回的验证和来源背景。
- **适合：** 在 Claude 或 Cursor 中整理去重后的潜在客户表和企业简报。
- **不适合：** 自动发送开发邮件、修改 CRM 记录或管理营销活动。
- **不适合：** 保证邮件可送达，或根据返回邮箱推断收件人已同意联系。
- **不适合：** 编造缺失联系方式，或将推断地址当成已确认地址。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择 b2b-prospect-research-mcp？](#为什么选择-b2b-prospect-research-mcp)
- [可以构建和交付什么](#可以构建和交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [端到端示例：从 ICP 短名单到决策者联系人](#端到端示例从-icp-短名单到决策者联系人)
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
npx -y @openanysi/b2b-prospect-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "b2b-prospect-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/b2b-prospect-research-mcp"],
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
claude mcp add --transport stdio b2b-prospect-research-mcp -- npx -y @openanysi/b2b-prospect-research-mcp
```

**Codex**

```bash
codex mcp add b2b-prospect-research-mcp -- npx -y @openanysi/b2b-prospect-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证是否可用

重启或刷新客户端后，可以尝试：

- **无需 API Key：** *“使用 `get_tool_info` 查看 `discover_companies`，再通过 `get_workflow` 加载 `company_discovery`，设置 `language: "en"`。解释参数和当前价格，不查询企业。”*
- **配置 API Key 后：** *“查找最多 10 家欧洲软件开发企业。先查看当前价格，解释每个结果为何符合我们的 ICP，并在第一页后停止。”*

## 核心特性

- **自然语言发现企业：** 根据 ICP 查询发现目标客户（`discover_companies`），可显式控制 `limit` 和 `offset`。
- **按域名补全企业信息：** 获取已知域名对应的可用企业资料元数据（`get_company`）。
- **按角色和决策者查找邮箱：** 搜索与域名关联的商务邮箱（`find_domain_emails`），支持按 `type`、`department`、`seniority`、`job_titles`、`decision_maker`、`verification_status` 和 `provenance` 筛选。
- **人员邮箱查询：** 使用 `domain` 和 `full_name` 查询已知人员可用的商务邮箱（`find_person_email`）。
- **内置 B2B 研究指南：** 按需加载 `company_discovery`、`company_enrichment` 和 `contact_research` 的双语（`zh` / `en`）指南。
- **调用前查看价格和 Schema：** 在执行付费调用前，通过 `get_tool_info` 查看实时 Schema、使用价格及已知限制。
- **使用客户端模型分析与导出：** 利用客户端自己的 LLM 评估 ICP 匹配度、按域名去重；具有文件工具时，可导出 CSV 或 Markdown 潜在客户名单。

## 示例提示词

- *“查找符合我们 ICP 的欧洲 B2B SaaS 企业，获取第一页的 10 家样本，解释每个匹配结果的依据。”*
- *“补全这五个企业域名的信息，并生成比较表，明确标记缺失字段。”*
- *“针对 `example.com`，研究最多 10 名职位为 CTO 或 VP Engineering 的决策者联系人，保留来源和验证状态。”*
- *“查询 `example.com` 的 `Jane Doe` 的商务邮箱，并区分未验证地址与未找到匹配结果。”*
- *“仅使用我提供的潜在客户记录，按域名去重并导出 CSV，不获取新数据。”*

## 为什么选择 b2b-prospect-research-mcp？

| 你关心的问题 | 我们如何处理 | 对你的价值 |
| --- | --- | --- |
| **避免昂贵的 B2B 按月席位许可** | 通过 `OPENANY_API_KEY` 按次付费，提前使用 `get_tool_info` 查看价格 | 无需年度合同即可开展定向企业和联系人研究 |
| **寻找实际决策者，避免仅得到通用邮箱** | `find_domain_emails` 支持 `type`、`seniority`、`job_titles` 和 `decision_maker` 筛选 | 直接聚焦相关利益方，并清楚展示验证状态 |
| **清晰、可审查的潜在客户数据** | 指南要求按域名去重、追踪来源并明确标记未知值 | 避免编造邮箱或作出未经验证的触达声明 |
| **结构化 B2B 工作流** | 提供发现、信息补全和联系人研究 3 份双语指南 | 规范 ICP 短名单和可导入 CRM 的表格 |
| **继续使用自己的 Agent 和 LLM** | 客户端控制分页、评分、撰写和 CSV/Markdown 导出 | 直接融入 Cursor、Claude Desktop 或销售研究 Agent |
| **结合 B2B 线索与企业风险或 SEO 研究** | 内置 `search_openany_capabilities` 目录发现工具 | 同一个 OpenAny Key 可用于尽调、SEO 或广告情报 |

### 在潜在客户开发中的定位

| 维度 | 本 MCP | CRM / 外联操作 |
| --- | --- | --- |
| 输入 | ICP 描述、域名和已知人员姓名 | 已有潜在客户导出文件可直接分析，无需额外查询 |
| 输出 | 保留未知项和返回验证背景的研究记录 | 可送达性和联系许可需另行核实 |
| 操作 | 只读企业与联系人查询 | 发送消息或写入 CRM 不属于本 MCP 的能力 |

## 可以构建和交付什么

| 使用场景 | Agent 如何执行 | 典型交付物 |
| --- | --- | --- |
| **目标企业筛选** | 根据你的 ICP 条件运行 `discover_companies` | 带匹配说明和证据的目标企业短名单 |
| **企业名单信息补全** | 对提供的域名列表调用 `get_company` | 去重后的企业比较表，明确标记缺失字段 |
| **决策者联系人研究** | 按角色、资历和验证状态筛选 `find_domain_emails` | 附来源的相关人员表格，保留邮箱来源与验证状态 |
| **定向人员查询** | 使用域名和全名调用 `find_person_email` | 区分已验证/未验证的邮箱结果，并明确处理未找到的情况 |
| **可导入 CRM 的导出文件** | 使用客户端本地文件工具整理潜在客户名单 | 清晰的 CSV 表格或 Markdown 企业简报 |

## 工具参考

本 MCP 服务提供 **7 个工具**：4 个原子数据工具（需要 `OPENANY_API_KEY`），以及 3 个免费且无需 Key 的辅助工具。主路径成功时只发一个 API 请求，兼容 fallback 可增加一次备用尝试。

### 数据工具

| 工具 | 必填输入 | 可选输入 | 行为 |
| --- | --- | --- | --- |
| `discover_companies` | `query` | `limit`（`1–100`）, `offset`（`0–10000`） | 发现符合自然语言 ICP 查询的企业 |
| `get_company` | `domain` | 无 | 获取一个域名对应的可用企业资料 |
| `find_domain_emails` | `domain` | `limit`（`1–100`）, `offset`, `type`, `department`, `seniority`, `job_titles`, `decision_maker`, `verification_status`, `provenance` | 查找与域名关联的商务邮箱记录 |
| `find_person_email` | `domain`, `full_name` | 无 | 查询指定人员与域名的可用邮箱匹配结果 |

请提供 `example.com` 等纯企业域名。对于 `find_domain_emails`：`type` 为 `personal` 或 `generic`；`verification_status` 接受 `valid`、`accept_all`、`unknown`；`provenance` 为 `found` 或 `inferred`；`department`、`seniority`、`job_titles` 和 `verification_status` 接受逗号分隔的字符串。

#### 典型返回字段

| 工具 | 返回数据概览 | 证据范围 |
| --- | --- | --- |
| `discover_companies` | 企业发现结果及可用结果元数据；企业记录字段可能变化。 | API 能力说明；具体字段名可能变化 |
| `get_company` | 域名对应的可用企业名称、描述和资料元数据。 | API 能力说明；具体字段名可能变化 |
| `find_domain_emails` | 商务邮箱匹配结果及可用职位元数据；返回验证和来源信息时应保留。 | API 能力说明；具体字段名可能变化 |
| `find_person_email` | 所给人员/域名匹配结果中的可用邮箱与职位信息；未命中时不能编造地址。 | API 能力说明；具体字段名可能变化 |

服务端转发所选 API 的业务响应，并未定义固定输出 Schema。上表区分真实响应样本、公开样例和文档能力说明，不构成必有字段契约。字段名称、存在性、完整性和续页元数据均**依数据源而定（provider-dependent）**。缺失字段保留为未知；续页值只能用于对应工具实际提供的输入参数。

### 自动 Fallback

`find_domain_emails`, `get_company` 的兼容备用路由**默认启用**。调用前，`get_tool_info` 检查主备契约，披露价格、上限与适用范围。一次工具调用最多发起两次 OpenAny 业务请求，仅在明确可安全切换、确认未扣费的失败后尝试备用。成功但为空或部分结果、状态未知、超时、已扣费失败、鉴权／余额／输入错误、契约变化与取消均不切换。

- 设置 `allow_fallback: false` 可只使用主路径。
- `max_total_cost_usd` 可选，使用正数美元十进制字符串（最多六位小数）。不传时采用已检查路由中的最高费用上限；已有的 `max_cost_usd` 也限制备用调用。这是单次工具调用上限，不是整场调研预算。没有可核验的有限上限时，不自动使用备用。
- 备用有独立的输入和样本范围。不支持的筛选或来源专属游标会阻止切换，不会为凑出结果而丢弃条件；以当前契约披露范围为准。

| 工具 | 备用范围 |
| --- | --- |
| `find_domain_emails` | 同一域名邮箱操作的 POST 路径，保留筛选与数值 offset；与主路径共用数据服务，不能作为独立服务故障覆盖。 |
| `get_company` | 同一裸域名，不含协议、www 前缀或路径；备用公司资料字段可能不同，返回域名须匹配。 |

`fallback.used` 与 `fallback.attempts` 保留可用请求 ID、状态、耗时和已报告费用；`source_payload` 保留完整备用原响应，字段和结构可能不同。未报告费用与缺失字段仍为未知。不要将备用游标交给主路径继续。主备契约须先检查；主契约检查失败时直接停止。分析和创作仍由客户端 Agent 完成。

### 辅助工具（免费，无需 API Key）

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | 必填 `tool_name`，为 4 个数据工具名之一 | 返回当前输入 schema、使用价格及已知限制 |
| `get_workflow` | `workflow`（必填：`company_discovery` / `company_enrichment` / `contact_research`）；`language`（可选：`zh` 或 `en`，默认 `zh`） | 加载双语 B2B 研究指南和输出模板 |
| `search_openany_capabilities` | `query`（必填，1–256 字符）；`limit`（可选，1–10，默认 5） | 发现相关 OpenAny API 和模型，不执行这些能力 |

## 内置工作流指南

在执行多步骤潜在客户开发前，调用 `get_workflow` 并设置 `language: "en"`，即可获取英文指南。

| 指南 ID | 适用任务 | 提供的内容 |
| --- | --- | --- |
| `company_discovery` | 将 ICP 转化为企业短名单 | 查询范围、分页大小建议及有证据支持的匹配模板 |
| `company_enrichment` | 补全提供的域名列表信息 | 域名规范化、去重和比较表规则 |
| `contact_research` | 查找和核查商务联系人 | 角色筛选、来源/验证状态处理和联系人表格模板 |

## 端到端示例：从 ICP 短名单到决策者联系人

**提示词：** *“发现 10 家德国中型物流软件企业，补全最匹配的 3 个域名信息，并为每个域名查找最多 5 名决策者联系人，保留验证状态。”*

**Agent 的执行方式：**

1. 通过 `get_workflow` 加载 `company_discovery` 和 `contact_research`（`language: "en"`），并通过 `get_tool_info` 查看价格。
2. 调用 `discover_companies`（`limit: 10`），选择最匹配的 3 个企业域名。
3. 对每个选定域名调用 `get_company`，汇总资料详情并标记缺失字段。
4. 对每个域名调用 `find_domain_emails`（`decision_maker: true`、`limit: 5`），完整保留 `verification_status` 和 `provenance`。
5. 具有本地文件工具时，导出去重后的 Markdown 简报或 CSV 潜在客户表。

## 常见问题

### b2b-prospect-research-mcp 如何收费？

开源 MCP 包免费使用，无需支付 MCP 订阅费。3 个辅助工具免费且无需 API Key；4 个数据工具按所选 OpenAny API 的当前价格和计费单位收费。调用前通过 `get_tool_info` 查看价格；费用可能取决于 API 和数量。客户端自身的 LLM 用量另计。

### 邮箱命中能保证可送达或已获联系许可吗？

不能。应保留返回的验证和来源背景；命中地址不代表能够投递到收件箱，也不代表已获得外联许可。

### 支持 Cursor、Claude Desktop 和 Claude Code 吗？

支持。本服务采用标准本地 `stdio` MCP。采用 `mcpServers` 格式的客户端可使用上方配置；其他宿主可通过各自的 MCP 设置或 CLI 注册相同的 `npx` 命令、参数及 `OPENANY_API_KEY`。

### 可以按角色或决策者筛选域名邮箱吗？

可以。`find_domain_emails` 支持可选筛选条件 `type`、`department`、`seniority`、`job_titles`、`decision_maker`、`verification_status` 和 `provenance`。

### 可以查询某个具体人员的商务邮箱吗？

可以。向 `find_person_email` 传入企业 `domain` 和 `full_name`，即可查询可用的商务邮箱匹配结果。

### 可以不填 OpenAny API Key 查看价格或试用吗？

可以。省略 `env` 后，可通过 `get_tool_info` 查看实时 Schema 和价格，通过 `get_workflow` 加载双语 B2B 研究指南，并通过 `search_openany_capabilities` 搜索相关 API。

### 会自动发送开发邮件吗？

不会。本 MCP 服务只读查询企业和联系人信息，不发送邮件，也不修改外部 CRM。

### 请求超时后应如何处理？

重试前先查看返回的请求 ID 和错误状态。为避免意外重复扣费，服务不会自动重放付费业务请求。

## 错误处理与重试

| 执行状态 | 典型表现 | 是否计费？ | 可以安全重试吗？ |
| --- | --- | --- | --- |
| **失败** | 发出请求前发现域名/筛选条件无效、缺少参数或缺少 API Key | 否 | 可以，先修正输入或凭据 |
| **成功** | 返回业务数据（企业记录或邮箱匹配结果） | 是 | 不要重新提交 |
| **不确定／超时** | 在收到最终状态前请求超时或连接中断 | 未知 | 先核查原请求状态，再决定是否重试 |

## 范围、数据与计费说明

- **执行与计费：** 数据操作虽为只读，仍会按当前单次调用费率计入你的 OpenAny 账户。请提前查看 `get_tool_info`。分析和名单格式整理消耗客户端自身的 LLM 配额。
- **采样与数据边界：** 主路径成功时只发一个请求，兼容 fallback 可增加一次备用尝试，不会自动抓取完整目录。邮箱验证值（`valid`、`accept_all`、`unknown`）和来源值（`found`、`inferred`）应按返回结果保留。
- **报告标准：** 区分**观察到的记录**、**验证/来源状态**、**ICP 匹配说明**和**样本覆盖情况**。缺失字段标记为未知。
- **网络与隐私：**通过 stdio 在本地运行不代表离线执行；为完成所选请求，查询输入会发送给 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [company-registry-filings-mcp](https://www.npmjs.com/package/@openanysi/company-registry-filings-mcp)：确认注册企业身份，读取企业记录与申报文件元数据。
- [china-company-risk-mcp](https://www.npmjs.com/package/@openanysi/china-company-risk-mcp)：中国企业风险扫描、经营异常、行政处罚与立案信息核查。
- [contact-hygiene-mcp](https://www.npmjs.com/package/@openanysi/contact-hygiene-mcp)：核查给定邮箱、一次性邮箱标记与电话号码格式。

## 开发

本地源码配置、测试和贡献检查见 [CONTRIBUTING.md](../CONTRIBUTING.md)。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是面向 AI Agent 的 **B2A（Business-to-Agent）市场**，提供 **AI 模型、数据与业务 API、工具／MCP 服务以及可直接调用的 Runs**。开发者和 Agent 通过一个 OpenAny API Key 即可按次付费访问外部资源，无需分别维护供应商集成或订阅月费服务。

`b2b-prospect-research-mcp` 专注于 B2B 企业发现、信息补全和商务联系人研究。任务需要企业风险检查、SEO 数据、其他模型或额外工具时，Agent 可通过 `search_openany_capabilities` 发现相关能力，或连接通用 [OpenAny MCP](https://mcp.openany.si/)。

## 许可证

[Apache-2.0](../LICENSE)

## 联系我们

有问题、反馈或需要接入帮助？欢迎加入 [Telegram 社区](https://t.me/openanylabs)，或发送邮件至 [team@openany.si](mailto:team@openany.si)。

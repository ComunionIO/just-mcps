# remote-job-research-mcp：远程岗位发现与求职清单整理 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供远程岗位发现与求职清单整理。本地 stdio 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/remote-job-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/remote-job-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

本包包含 2 个只读数据工具和三个免费辅助工具。每个数据工具执行一个独立请求，采样、分页、标识衔接和下一步由客户端决定。

通过各自请求结构查询 Remote OK 和 We Work Remotely。保留来源、职位链接、地区资格和可用日期，仅对已确认相同记录去重。

按来源区分、含岗位要求和申请问题的职位清单。

**适合 / 不适合**
- **适合：**职位市场研究与职业分析人员。
- **适合：**比较指定职位或技能的远程招聘样本。
- **适合：**比较岗位要求，不把重复列表当作新增空缺，也不声称自动申请。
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
    "remote-job-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/remote-job-research-mcp"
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

- **搜索 Remote OK 职位：**通过 `search_remoteok_jobs` 独立读取；输入和可用字段见工具参考。
- **搜索 We Work Remotely 职位：**通过 `search_weworkremotely_jobs` 独立读取；输入和可用字段见工具参考。
- **领域方法：**通过各自请求结构查询 Remote OK 和 We Work Remotely。保留来源、职位链接、地区资格和可用日期，仅对已确认相同记录去重。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。
- **相关能力发现：**当本领域需要其他操作时查看 OpenAny 目录；发现结果不会自动调用或安装。

## 示例提示词

- “比较指定职位或技能的远程招聘样本。”
- “只使用每个来源实际开放的筛选研究远程工程师职位。”
- “比较岗位要求，不把重复列表当作新增空缺，也不声称自动申请。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 关注点 | 处理方式 | 用户价值 |
| --- | --- | --- |
| 搜索 Remote OK 职位 | 使用 `search_remoteok_jobs`，按当前契约提供 `request` | 查看一个来源开放的职位样本 |
| 搜索 We Work Remotely 职位 | 使用 `search_weworkremotely_jobs`，按当前契约提供 `request` | 核对另一来源而不假设筛选相同 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 完成本次领域研究 | 比较指定职位或技能的远程招聘样本。 | 按来源区分、含岗位要求和申请问题的职位清单。 |
| 复核记录差异 | 比较岗位要求，不把重复列表当作新增空缺，也不声称自动申请。 | 职位来源 / URL  /  岗位  /  资格 / 地区  /  可用日期  /  要求  /  重复状态 |
| 形成下一步行动 | 查看一个来源开放的职位样本；核对另一来源而不假设筛选相同 | 有来源的观察、反例和待核查项 |

## 工具参考

共 **5 个工具**：2 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_remoteok_jobs` | `request` (object, required): `keyword` optional, `limit` optional, `tag` optional | 搜索 Remote OK 职位 | `title`, `company`, `url`, `description`；字段及完整性由来源决定。 |
| `search_weworkremotely_jobs` | `request` (object, required): `category` optional, `keyword` optional, `limit` optional | 搜索 We Work Remotely 职位 | `title`, `company`, `url`, `description`；字段及完整性由来源决定。 |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

与 B2B 招聘信号任务不同；不保证岗位仍开放，不投递

#### 嵌套请求结构

字段路径表示实际嵌套位置，不应改成顶层参数。数组使用 `[]` 表示元素；必填性按所属对象判断，其他条件以当前 `get_tool_info` 为准。

**search_remoteok_jobs**

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `request.keyword` | 可选 | string |
| `request.limit` | 可选 | integer |
| `request.tag` | 可选 | string |

**search_weworkremotely_jobs**

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `request.category` | 可选 | "programming", "design", "devops", "support", "sales", "product", "management", "all" |
| `request.keyword` | 可选 | string |
| `request.limit` | 可选 | integer (1–100) |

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
| research | 比较指定职位或技能的远程招聘样本。 | 通过各自请求结构查询 Remote OK 和 We Work Remotely。保留来源、职位链接、地区资格和可用日期，仅对已确认相同记录去重。 |
| evidence_brief | 按来源区分、含岗位要求和申请问题的职位清单。 | 职位来源 / URL  /  岗位  /  资格 / 地区  /  可用日期  /  要求  /  重复状态 |

### 可选 companion Skill

[领域 Skill](../skills/remote-job-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“只使用每个来源实际开放的筛选研究远程工程师职位。”

**客户端执行方式：**

1. 加载 research，明确对象、范围和预算，选择实际需要的工具：`search_remoteok_jobs`, `search_weworkremotely_jobs`。
2. 通过 get_tool_info 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 通过各自请求结构查询 Remote OK 和 We Work Remotely。保留来源、职位链接、地区资格和可用日期，仅对已确认相同记录去重。
4. 按以下列保留证据：职位来源 / URL | 岗位 | 资格 / 地区 | 可用日期 | 要求 | 重复状态。缺失字段标未知。
5. 加载 evidence_brief，完成按来源区分、含岗位要求和申请问题的职位清单。客户端具备文件工具时再导出 Markdown / CSV。

## 常见问题

### 这个包适合解决什么问题？

比较指定职位或技能的远程招聘样本。 通过各自请求结构查询 Remote OK 和 We Work Remotely。保留来源、职位链接、地区资格和可用日期，仅对已确认相同记录去重。

### 应保留哪些证据？

职位来源 / URL | 岗位 | 资格 / 地区 | 可用日期 | 要求 | 重复状态。按来源区分、含岗位要求和申请问题的职位清单。

### 有哪些领域范围限制？

与 B2B 招聘信号任务不同；不保证岗位仍开放，不投递

### 使用费用是多少？

Apache-2.0 软件包没有 MCP 订阅费。3 个辅助工具免费免 Key；2 个数据工具按 OpenAny 当前价格计费，调用前通过 get_tool_info 查看。客户端模型费用另计。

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
- **采样边界：**与 B2B 招聘信号任务不同；不保证岗位仍开放，不投递
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 开发

见英文 [CONTRIBUTING.md](../CONTRIBUTING.md)，包含安装、验证及指南维护说明。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是 B2A（Business-to-Agent）市场，提供 AI 模型、数据和业务 API、MCP 工具以及 ready-to-call Runs。一枚 Key 按调用付费，无需强制月费订阅。

使用 search_openany_capabilities 或连接 [OpenAny 通用 MCP](https://mcp.openany.si/) 扩展能力。

## 许可证

[Apache-2.0](../LICENSE)

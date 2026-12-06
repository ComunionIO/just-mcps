# dependency-risk-research-mcp：软件依赖风险调研 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供软件包元数据、版本与已知漏洞记录调研。本地 `stdio` 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/dependency-risk-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/dependency-risk-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

本包面向软件维护者与依赖审查人员。研究范围包括读取包注册表元数据、读取 Maven 构件元数据、按版本或 commit 查询漏洞、读取漏洞通告、批量查询限定数量的包版本。

可交付的成果包括：按版本匹配的依赖证据表，列出漏洞通告、适用性缺口与后续检查。

**适合 / 不适合**

- **适合：**读取包注册表元数据，用于查询漏洞前建立包身份。
- **适合：**读取 Maven 构件元数据，用于保留 Maven 坐标与版本背景。
- **适合：**按版本或 commit 查询漏洞，用于核对已知通告对指定版本的适用性。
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
npx -y @openanysi/dependency-risk-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "dependency-risk-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/dependency-risk-research-mcp"],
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
claude mcp add --transport stdio dependency-risk-research-mcp -- npx -y @openanysi/dependency-risk-research-mcp
```

**Codex**

```bash
codex mcp add dependency-risk-research-mcp -- npx -y @openanysi/dependency-risk-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **读取包注册表元数据：**通过 `get_package` 独立读取；输入和可用字段见工具参考。
- **读取 Maven 构件元数据：**通过 `get_maven_artifact` 独立读取；输入和可用字段见工具参考。
- **按版本或 commit 查询漏洞：**通过 `query_vulnerabilities` 独立读取；输入和可用字段见工具参考。
- **扩展记录核查：**其余 2 个数据工具见工具表，按研究问题选择。
- **保留比较口径：**记录生态 / 包、版本 / commit、漏洞 ID，缺失字段标未知。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。

## 示例提示词

- “审查我提供的软件包版本的元数据与已知漏洞证据。”
- “检查我的依赖清单，将精确版本与已知通告匹配；没有返回通告的包标为尚无发现，不写成安全。”
- “在相同生态和漏洞范围内比较两个指定版本，保留受影响范围证据。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 关注点 | 处理方式 | 用户价值 |
| --- | --- | --- |
| 读取包注册表元数据 | 使用 `get_package`，按当前契约提供 `request` | 查询漏洞前建立包身份 |
| 读取 Maven 构件元数据 | 使用 `get_maven_artifact`，按当前契约提供 `id` | 保留 Maven 坐标与版本背景 |
| 按版本或 commit 查询漏洞 | 使用 `query_vulnerabilities`，按当前契约提供 `request` | 核对已知通告对指定版本的适用性 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 读取包注册表元数据 | 选择 `get_package`，按当前契约提供所需标识和输入。 | 用于查询漏洞前建立包身份的来源证据表。 |
| 读取 Maven 构件元数据 | 选择 `get_maven_artifact`，按当前契约提供所需标识和输入。 | 用于保留 Maven 坐标与版本背景的来源证据表。 |
| 领域比较简报 | 对齐已采集记录的对象、日期和单位，再解释差异。 | 有来源的观察、未解决差异和后续核查问题。 |

## 工具参考

共 **8 个工具**：5 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `get_package` | `request` (object, required) | 读取包注册表元数据 | `description`, `ecosystem`, `license`, `name`, `url`, `version`; provider-dependent. |
| `get_maven_artifact` | `id` (string, required); `version` (string, optional) | 读取 Maven 构件元数据 | `description`, `id`, `last_updated`, `name`, `url`, `version`; provider-dependent. |
| `query_vulnerabilities` | `request` (object, required) | 按版本或 commit 查询漏洞 | `affected`, `id`, `references`, `summary`; provider-dependent. |
| `get_vulnerability` | `id` (string, required) | 读取漏洞通告 | `affected`, `id`, `references`, `summary`; provider-dependent. |
| `batch_query_vulnerabilities` | `request` (object, required) | 批量查询限定数量的包版本 | `id`; provider-dependent. |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

精确匹配生态、包名和版本；查无漏洞不等于安全；元数据和漏洞工具独立执行，不自动升级依赖。

#### 嵌套请求结构

字段路径表示实际嵌套位置，不应改成顶层参数。数组使用 `[]` 表示元素；必填性按所属对象判断，其他条件以当前 `get_tool_info` 为准。

**`get_package`**

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `request.ecosystem` | 可选 | "npm", "pypi", "crates" |
| `request.name` | 所属对象内必填 | string |

**`query_vulnerabilities`**

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `request.commit` | 可选 | string |
| `request.package` | 可选 | object |
| `request.package.ecosystem` | 可选 | string |
| `request.package.name` | 可选 | string |
| `request.package.purl` | 可选 | string |
| `request.page_token` | 可选 | string |
| `request.version` | 可选 | string |

**`batch_query_vulnerabilities`**

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `request.queries` | 所属对象内必填 | array (元素数 1–20) |
| `request.queries[].commit` | 可选 | string |
| `request.queries[].package` | 可选 | object |
| `request.queries[].package.ecosystem` | 可选 | string |
| `request.queries[].package.name` | 可选 | string |
| `request.queries[].package.purl` | 可选 | string |
| `request.queries[].page_token` | 可选 | string |
| `request.queries[].version` | 可选 | string |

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

[领域 Skill](../skills/dependency-risk-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“检查我的依赖清单，将精确版本与已知通告匹配；没有返回通告的包标为尚无发现，不写成安全。”

**客户端执行方式：**

1. 加载 `research`，明确对象、范围和预算，选择实际需要的工具：`get_package`, `get_maven_artifact`, `query_vulnerabilities`, `get_vulnerability`, `batch_query_vulnerabilities`。
2. 通过 `get_tool_info` 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 查询漏洞前确认生态、包名及版本或 commit。分开登记注册表元数据、Maven 标识与漏洞详情；批量只使用用户提供且不超过本地 20 条限制的查询。
4. 按以下列保留证据：生态 / 包 | 版本 / commit | 漏洞 ID | 受影响范围 | 来源日期 | 适用性缺口。缺失字段标未知。
5. 加载 `evidence_brief`，写出有证据支持的发现与后续问题；有文件工具时再导出 Markdown / CSV。

## 常见问题

### 开始前需要确认哪些输入？

`get_package` 需要 `request`；`get_maven_artifact` 需要 `id`；`query_vulnerabilities` 需要 `request`。先按工具表选择查询或已知记录读取；缺少标识时向用户补充，不按相似名称猜测。

### 如何比较本领域的记录？

比较前对齐生态 / 包、版本 / commit、漏洞 ID。将可比观察与未知字段分别记录，所需证据不足时明确列出后续核查项。

### 有哪些领域范围限制？

精确匹配生态、包名和版本；查无漏洞不等于安全；元数据和漏洞工具独立执行，不自动升级依赖。

### 使用费用是多少？

Apache-2.0 软件包没有 MCP 订阅费。3 个辅助工具免费免 Key；5 个数据工具按 OpenAny 当前价格计费，调用前通过 `get_tool_info` 查看。客户端模型费用另计。

### 需要目标平台账号或 Cookie 吗？

本包的数据调用使用 `OPENANY_API_KEY`，不要求在 MCP 配置中保存个人平台账号或浏览器 Cookie。它不能借此访问未提供的私密账号数据。

### 支持哪些客户端，无 Key 能做什么？

支持标准本地 `stdio` MCP。配置 JSON 适用于采用 `mcpServers` 的宿主；其他客户端注册相同命令。无 Key 时可查看工具信息、读取指南和发现相关能力。

### 可以把缺失字段当作零，或推断全量结果吗？

不能。保留对象、来源、筛选和采样范围；缺失值标未知，结果不代表未采集到的记录。

### 谁负责报告与文件导出？

客户端 Agent 负责分析和写作，导出 Markdown / CSV 需要其文件工具。MCP 返回数据和指南，不直接生成报告。包外能力可通过 `search_openany_capabilities` 或 OpenAny 通用 MCP 查找。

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
- **采样边界：**精确匹配生态、包名和版本；查无漏洞不等于安全；元数据和漏洞工具独立执行，不自动升级依赖。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [github-repository-research-mcp](https://www.npmjs.com/package/@openanysi/github-repository-research-mcp)：公开仓库、趋势榜与用户仓库研究。
- [stackoverflow-question-research-mcp](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp)：按标签搜索 Stack Overflow 问题并整理问题线索。
- [docker-image-research-mcp](https://www.npmjs.com/package/@openanysi/docker-image-research-mcp)：容器镜像、标签与公开项目资料比较。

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

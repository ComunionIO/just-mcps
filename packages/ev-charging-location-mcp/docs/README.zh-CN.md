# ev-charging-location-mcp：充电站发现与站点资料比较 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供充电站发现与站点资料比较。本地 `stdio` 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/ev-charging-location-mcp.svg)](https://www.npmjs.com/package/@openanysi/ev-charging-location-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

本包面向电动车出行研究与地点规划人员。研究范围包括搜索附近充电站、读取充电站详情、搜索充电站记录。

可交付的成果包括：含接口背景、来源日期和可用性问题的充电站清单。

**适合 / 不适合**

- **适合：**搜索附近充电站，用于发现地理相关的站点候选。
- **适合：**读取充电站详情，用于核对指定站点的可用详情。
- **适合：**搜索充电站记录，用于在开放范围内使用另一搜索操作。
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
npx -y @openanysi/ev-charging-location-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "ev-charging-location-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/ev-charging-location-mcp"],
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
claude mcp add --transport stdio ev-charging-location-mcp -- npx -y @openanysi/ev-charging-location-mcp
```

**Codex**

```bash
codex mcp add ev-charging-location-mcp -- npx -y @openanysi/ev-charging-location-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **搜索附近充电站：**通过 `search_nearby_stations` 独立读取；输入和可用字段见工具参考。
- **读取充电站详情：**通过 `get_station` 独立读取；输入和可用字段见工具参考。
- **搜索充电站记录：**通过 `search_stations` 独立读取；输入和可用字段见工具参考。
- **保留比较口径：**记录站点 ID / 来源、位置、接口 / 使用条件，缺失字段标未知。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。

## 示例提示词

- “寻找指定地点周边的充电站候选。”
- “查找我提供坐标周边的站点，先列返回的站点 ID 再读取详情。”
- “比较已支持的接口和使用条件，不承诺空闲车位或充电成功。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 关注点 | 处理方式 | 用户价值 |
| --- | --- | --- |
| 搜索附近充电站 | 使用 `search_nearby_stations`，按当前契约提供 `latitude`, `longitude` | 发现地理相关的站点候选 |
| 读取充电站详情 | 使用 `get_station`，按当前契约提供 `id` | 核对指定站点的可用详情 |
| 搜索充电站记录 | 使用 `search_stations`，按当前契约提供 `query` | 在开放范围内使用另一搜索操作 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 搜索附近充电站 | 选择 `search_nearby_stations`，按当前契约提供所需标识和输入。 | 用于发现地理相关的站点候选的来源证据表。 |
| 读取充电站详情 | 选择 `get_station`，按当前契约提供所需标识和输入。 | 用于核对指定站点的可用详情的来源证据表。 |
| 领域比较简报 | 对齐已采集记录的对象、日期和单位，再解释差异。 | 有来源的观察、未解决差异和后续核查问题。 |

## 工具参考

共 **6 个工具**：3 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_nearby_stations` | `amenities` (string, optional); `available_now` (boolean, optional); `coming_soon` (string, optional); values: `include`, `only`, `exclude`; `connectors` (string, optional); `exclude_dealerships` (boolean, optional); `exclude_networks` (string, optional); `exclude_places` (string, optional); `exclude_rivian_only` (boolean, optional); `exclude_tesla_only` (boolean, optional); `free_only` (boolean, optional); `include_restricted` (boolean, optional); `latitude` (number, required); `limit` (integer, optional); `longitude` (number, required); `max_power` (integer, optional); `min_plugscore` (integer, optional); `min_power` (integer, optional); `min_stations` (integer, optional); `networks` (string, optional); `output` (string, optional); values: `json`; `parking` (string, optional); `places` (string, optional); `radius_m` (integer, optional) | 搜索附近充电站 | `id`, `name`, `address`, `latitude`, `longitude`, `connector_types`, `plugscore`；字段及完整性由来源决定。 |
| `get_station` | `id` (string, required); `output` (string, optional); values: `json` | 读取充电站详情 | `id`, `name`, `address`, `latitude`, `longitude`, `stations`；字段及完整性由来源决定。 |
| `search_stations` | `amenities` (string, optional); `available_now` (boolean, optional); `coming_soon` (string, optional); values: `include`, `only`, `exclude`; `connectors` (string, optional); `exclude_dealerships` (boolean, optional); `exclude_networks` (string, optional); `exclude_places` (string, optional); `exclude_rivian_only` (boolean, optional); `exclude_tesla_only` (boolean, optional); `free_only` (boolean, optional); `include_restricted` (boolean, optional); `latitude` (number, optional); `limit` (integer, optional); `longitude` (number, optional); `max_power` (integer, optional); `min_plugscore` (integer, optional); `min_power` (integer, optional); `min_stations` (integer, optional); `networks` (string, optional); `output` (string, optional); values: `json`; `parking` (string, optional); `places` (string, optional); `query` (string, required) | 搜索充电站记录 | `id`, `name`, `address`, `latitude`, `longitude`, `connector_types`, `plugscore`；字段及完整性由来源决定。 |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

状态和兼容性按返回核实；不保证到站可用。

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

[领域 Skill](../skills/ev-charging-location/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“查找我提供坐标周边的站点，先列返回的站点 ID 再读取详情。”

**客户端执行方式：**

1. 加载 `research`，明确对象、范围和预算，选择实际需要的工具：`search_nearby_stations`, `get_station`, `search_stations`。
2. 通过 `get_tool_info` 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 使用所选搜索工具的位置和已支持接口/可用性条件，核对充电站标识后查看指定站点。位置资料与实时运营确定性分开。
4. 按以下列保留证据：站点 ID / 来源 | 位置 | 接口 / 使用条件 | 观察可用性 | 来源日期 | 问题。缺失字段标未知。
5. 加载 `evidence_brief`，写出有证据支持的发现与后续问题；有文件工具时再导出 Markdown / CSV。

## 常见问题

### 开始前需要确认哪些输入？

`search_nearby_stations` 需要 `latitude`, `longitude`；`get_station` 需要 `id`；`search_stations` 需要 `query`。先按工具表选择查询或已知记录读取；缺少标识时向用户补充，不按相似名称猜测。

### 如何比较本领域的记录？

比较前对齐站点 ID / 来源、位置、接口 / 使用条件。将可比观察与未知字段分别记录，所需证据不足时明确列出后续核查项。

### 有哪些领域范围限制？

状态和兼容性按返回核实；不保证到站可用。

### 使用费用是多少？

Apache-2.0 软件包没有 MCP 订阅费。3 个辅助工具免费免 Key；3 个数据工具按 OpenAny 当前价格计费，调用前通过 `get_tool_info` 查看。客户端模型费用另计。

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
- **采样边界：**状态和兼容性按返回核实；不保证到站可用。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [vehicle-research-mcp](https://www.npmjs.com/package/@openanysi/vehicle-research-mcp)：二手车挂牌比较、VIN 识别与配件目录查询。
- [google-maps-business-research-mcp](https://www.npmjs.com/package/@openanysi/google-maps-business-research-mcp)：本地商家发现与公开商家资料研究。
- [weather-location-research-mcp](https://www.npmjs.com/package/@openanysi/weather-location-research-mcp)：指定地点天气与气象资料研究。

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

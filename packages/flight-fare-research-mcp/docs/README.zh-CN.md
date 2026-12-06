# flight-fare-research-mcp：指定航线与日期的 Google Flights 行程和报价调研 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供指定航线与日期的 Google Flights 行程和报价调研。本地 `stdio` 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/flight-fare-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/flight-fare-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

按给定出发地、目的地与出发日期比较 Google Flights 报价观察。比较价格、经停与行程时长前，明确乘客人数、舱位和币种。

结果可用于行程候选表；购票、价格保证与机场实时运行状态分别处理。

**适合 / 不适合**

- **适合：**比较已知航线与出发日期的同口径报价。
- **适合：**在相同乘客与舱位条件下区分直飞和中转方案。
- **适合：**为每个候选保留报价币种与采集背景。
- **适合：**仅分析用户提供的记录，不增加采集。
- **不适合：**工具参考未开放的操作和筛选；覆盖限制见下文。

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
npx -y @openanysi/flight-fare-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "flight-fare-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/flight-fare-research-mcp"],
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
claude mcp add --transport stdio flight-fare-research-mcp -- npx -y @openanysi/flight-fare-research-mcp
```

**Codex**

```bash
codex mcp add flight-fare-research-mcp -- npx -y @openanysi/flight-fare-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **搜索航班行程：**通过 `search_flights` 独立读取；输入和可用字段见工具参考。
- **保留比较口径：**记录航线 / 日期、乘客 / 舱位假设、起降时间，缺失字段标未知。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。
- **相关能力发现：**当本领域需要其他操作时查看 OpenAny 目录；发现结果不会自动调用或安装。
- **客户端证据导出：**按下方领域证据列整理返回记录；CSV / Markdown 导出由客户端文件工具完成。

## 示例提示词

- “比较指定航线与出发日期的航班搜索观察。”
- “按选定币种搜索我的航线与日期，对比返回的直飞与中转方案。”
- “在相同乘客和舱位条件下比较，标明响应无法确定的价格组成。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 方案 | 适用任务 | 接入与边界 |
| --- | --- | --- |
| 本 MCP | 按起点、终点和出发日期进行 Agent 调研 | 使用 OpenAny Key；仅提供已开放的搜索条件，不出票。 |
| [Google Flights](https://support.google.com/travel/answer/2475306?hl=en) | 交互式查看日期及继续预订 | 日历和价格图适合在网站查看，再转至所选预订方。 |
| [自建浏览器流程](https://playwright.dev/docs/locators) | 定制提取或可视化调研 | 需维护页面定位与提取代码，会话要求取决于实际页面。 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 报价候选表 | 统一起终点、出发日期、人数、舱位与币种 | 包含观察价格、经停和时长的表格。 |
| 中转取舍简报 | 在一次搜索背景内比较返回方案 | 时间与价格差异，以及预订前待确认项。 |

## 工具参考

共 **4 个工具**：1 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_flights` | `adults` (integer, optional); `airlines` (string, optional); `alliance` (string, optional); values: `star_alliance`, `skyteam`, `oneworld`; `arrival_window` (string, optional); `cabin` (string, optional); values: `economy`, `premium_economy`, `business`, `first`; `children` (integer, optional); `currency` (string, optional); `depart` (string, required); `departure_window` (string, optional); `destination` (string, required); `infants_in_seat` (integer, optional); `infants_on_lap` (integer, optional); `max_duration` (number, optional); `max_price` (integer, optional); `origin` (string, required); `output` (string, optional); values: `json`; `return` (string, optional); `sort` (string, optional); values: `best`, `price`, `duration`, `departure`, `arrival`, `emissions`; `stops` (string, optional); values: `any`, `nonstop`, `1`, `2` | 搜索航班行程 | `airline`, `departure_airport_code`, `arrival_airport_code`, `departure_date`, `price`, `currency`, `stops`；字段及完整性由来源决定。 |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

查询给定航线与日期，比较前统一人数、舱位、币种和税费背景；报价不保证可预订，不执行购票或预订。

### 已记录输出示例

选取 **2026-12-03** 已记录 `search_flights` 结果中的部分业务字段，省略身份、正文、URL 与外层包装；本片段不是固定输出 Schema。

```json
{
  "price": 169,
  "currency": "USD",
  "stops": 0,
  "duration": "6 hr 31 min"
}
```

**观察边界：**该票价是历史时点观察，时长为展示字符串。保留币种，并另行核对行李、税费及可预订性，不能当作已出票价。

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

[领域 Skill](../skills/flight-fare-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“按选定币种搜索我的航线与日期，对比返回的直飞与中转方案。”

**客户端执行方式：**

1. 加载 `research`，明确对象、范围和预算，选择实际需要的工具：`search_flights`。
2. 通过 `get_tool_info` 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 提供 origin、destination 和 depart，必要时明确币种、舱位与乘客背景。在相同条件与时间背景内比较返回行程。
4. 按以下列保留证据：航线 / 日期 | 乘客 / 舱位假设 | 起降时间 | 经停 | 观察票价 / 币种 | 采集时间。缺失字段标未知。
5. 加载 `evidence_brief`，写出有证据支持的发现与后续问题；有文件工具时再导出 Markdown / CSV。

## 常见问题

### 能确认出票或监控机场吗？

不能。`search_flights` 用于比较报价观察；出票由预订方确认，运行状态使用独立航班状态工具。

### 比较报价时哪些条件必须一致？

统一 origin、destination、depart，以及人数、舱位、币种和相关经停条件。条件不同的低价不能当作同一行程报价。

### 需要平台账号或 Cookie 吗？

本 MCP 的数据请求使用 `OPENANY_API_KEY`，不接收个人平台登录或浏览器 Cookie；工具已开放的只读范围仍然适用。

### 哪些操作收费，无 Key 如何开始？

Apache-2.0 软件包没有 MCP 订阅费，3 个辅助工具免费免 Key；1 个数据工具通过 `get_tool_info` 查看当前 OpenAny 价格，客户端模型费用另计。

### 客户端和文件导出如何配置？

使用本地 `stdio` MCP 客户端；示例 JSON 适用于 `mcpServers` 宿主。英文指南通过 `get_workflow` 传 `language: "en"`。客户端负责分析和可用的 Markdown / CSV 导出，缺失字段保留未知。

### 请求超时怎么办？

保留原请求 ID，先核对执行和收费结果再决定下一次尝试。缺少最终响应不能证明未收费，不自动重放未知请求。

## 错误处理与重试

| 执行状态 | 常见情况 | 收费情况 | 是否可重试 |
| --- | --- | --- | --- |
| 失败 | 发送前参数或凭据被拒绝 | 不收费 | 修正输入后再决定 |
| 成功 | 返回业务数据 | 按接口计费规则 | 不要重复提交同一请求 |
| 不确定 / 超时 | 未收到最终结果 | 未知 | 先核对原请求 |

## 范围、数据与计费

- **执行和计费：**逐次检查并执行；空结果也可能按所选规则收费。
- **采样边界：**查询给定航线与日期，比较前统一人数、舱位、币种和税费背景；报价不保证可预订，不执行购票或预订。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [airport-flight-status-research-mcp](https://www.npmjs.com/package/@openanysi/airport-flight-status-research-mcp)：航空公司在飞航班与机场航班板信息调研。
- [eurostar-fare-research-mcp](https://www.npmjs.com/package/@openanysi/eurostar-fare-research-mcp)：Eurostar 指定行程的列车与可用票价调研。
- [airbnb-listing-research-mcp](https://www.npmjs.com/package/@openanysi/airbnb-listing-research-mcp)：Airbnb 房源搜索与入住条件比较。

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

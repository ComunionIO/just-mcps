# airbnb-listing-research-mcp：Airbnb 房源搜索与入住条件比较 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供 Airbnb 房源搜索与入住条件比较。本地 `stdio` 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/airbnb-listing-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/airbnb-listing-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

按目的地或地图范围研究 Airbnb 房源样本，并尽量明确日期、住客和比较币种。保留返回的价格结构、住宿时长、评分与房源背景。

结果用于行程住宿候选；房源样本不能确认预订、完整评论历史或租金收入预测。

**适合 / 不适合**

- **适合：**在一致日期和住客人数下比较住宿样本。
- **适合：**区分整段住宿价格说明与每晚价格估算。
- **适合：**记录实际返回的路由样本与房源字段。
- **适合：**仅分析用户提供的记录，不增加采集。
- **不适合：**工具参考未开放的操作和筛选；覆盖限制见下文。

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
npx -y @openanysi/airbnb-listing-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "airbnb-listing-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/airbnb-listing-research-mcp"],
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
claude mcp add --transport stdio airbnb-listing-research-mcp -- npx -y @openanysi/airbnb-listing-research-mcp
```

**Codex**

```bash
codex mcp add airbnb-listing-research-mcp -- npx -y @openanysi/airbnb-listing-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证连接

- **无 Key：**通过 `get_tool_info` 查看工具参数和价格，再通过 `get_workflow` 加载 `research`；英文指南显式传 `language: "en"`。
- **有 Key：**先检查目标工具，再按问题采集一个受控样本，保留来源和缺失字段。

## 核心特性

- **搜索 Airbnb 住宿：**通过 `search_stays` 独立读取；输入和可用字段见工具参考。
- **保留比较口径：**记录房源 URL、日期 / 人数、筛选，缺失字段标未知。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。
- **相关能力发现：**当本领域需要其他操作时查看 OpenAny 目录；发现结果不会自动调用或安装。
- **客户端证据导出：**按下方领域证据列整理返回记录；CSV / Markdown 导出由客户端文件工具完成。

## 示例提示词

- “按指定目的地与出行背景研究 Airbnb 住宿列表样本。”
- “按我的目的地、日期和人数搜索住宿，将请求条件与每条房源一起保留。”
- “只在相同日期和人数下比较房源，区分展示房价与最终预订总额。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 方案 | 适用任务 | 接入与边界 |
| --- | --- | --- |
| 本 MCP | 供 Agent 读取房源调研样本 | 使用 OpenAny Key；提供已开放地点、范围和日期条件，兼容备选样本布局独立。 |
| [Airbnb 网站](https://www.airbnb.com/help/article/3117) | 可视化搜索、询问房东与预订 | 网站提供当前筛选及账号、预订流程。 |
| [自建浏览器流程](https://playwright.dev/docs/locators) | 定制可见页面研究 | 维护所选流程的页面交互和会话处理。 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 住宿比较表 | 统一日期和住客，保留原价格限定说明 | 房源引用、评分背景与未确定费用。 |
| 行程预算核对表 | 区分整段住宿金额与每晚价格解释 | 需要在预订页面确认的组成项。 |

## 工具参考

共 **4 个工具**：1 个数据工具和 3 个免费辅助工具。默认发起一次主请求；确认安全且未收费的失败可增加一次兼容备用尝试，后续搜索和页面由客户端选择。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_stays` | `request` (object, required): `accessibility_features` optional, `adults` optional, `airbnb_domain` optional, `amenities` optional, `bathrooms` optional, `bedrooms` optional, `beds` optional, `check_in_date` optional, `check_out_date` optional, `children` optional, `currency` optional, `guest_favorite` optional, `host_languages` optional, `infants` optional, `instant_book` optional, `luxe` optional, `map_bounds` optional, `max_price` optional, `min_price` optional, `page` optional, `pets` optional, `property_types` optional, `q` optional, `room_type` optional, `self_check_in` optional；`allow_fallback`（可选布尔值，默认 true）；`max_total_cost_usd`（可选正十进制 USD 字符串） | 搜索 Airbnb 住宿 | 字段随路径变化；备用记录可能包含 `id`, `title`, `url`, `latitude`, `longitude`, `personCapacity`。 |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

目前只有搜索能力；不承诺入住率、收益或完整评价。

#### 嵌套请求结构

字段路径表示实际嵌套位置，不应改成顶层参数。数组使用 `[]` 表示元素；必填性按所属对象判断，其他条件以当前 `get_tool_info` 为准。

**`search_stays`**

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `request.accessibility_features` | 可选 | string 或 null |
| `request.adults` | 可选 | integer 或 null |
| `request.airbnb_domain` | 可选 | string |
| `request.amenities` | 可选 | string 或 null |
| `request.bathrooms` | 可选 | number 或 null |
| `request.bedrooms` | 可选 | integer 或 null |
| `request.beds` | 可选 | integer 或 null |
| `request.check_in_date` | 可选 | string 或 null |
| `request.check_out_date` | 可选 | string 或 null |
| `request.children` | 可选 | integer 或 null |
| `request.currency` | 可选 | string 或 null |
| `request.guest_favorite` | 可选 | boolean |
| `request.host_languages` | 可选 | string 或 null |
| `request.infants` | 可选 | integer 或 null |
| `request.instant_book` | 可选 | boolean |
| `request.luxe` | 可选 | boolean |
| `request.map_bounds` | 可选 | string 或 null |
| `request.max_price` | 可选 | number 或 null |
| `request.min_price` | 可选 | number 或 null |
| `request.page` | 可选 | integer (1–15) |
| `request.pets` | 可选 | integer 或 null |
| `request.property_types` | 可选 | string 或 null |
| `request.q` | 可选 | string 或 null |
| `request.room_type` | 可选 | "`entire_home`", "`private_room`" 或 null |
| `request.self_check_in` | 可选 | boolean |

### 已记录输出示例

选取 **2026-12-03** 已记录 `search_stays` 结果中的部分业务字段，省略身份、正文、URL 与外层包装；本片段不是固定输出 Schema。

```json
{
  "price": {
    "discountedPrice": "$210",
    "originalPrice": "$255",
    "qualifier": "for 2 nights"
  },
  "rating": 4.94
}
```

**观察边界：**该价格的 qualifier 写明 for 2 nights，`discountedPrice` 是整段住宿观察值，不能直接当作每晚报价。主路由与兼容备选可能使用不同字段名，需保留路由和样本背景。

### 免费辅助工具

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | 必填 `tool_name`，取数据工具名 | 查看参数、价格与限制 |
| `get_workflow` | 必填 `workflow`；可选 `language`，zh/en，默认 zh | 读取指南；英文传 `language: "en"` |
| `search_openany_capabilities` | 必填 `query`，1–256 字符；可选 `limit`，1–10，默认 5 | 查找候选能力，不执行 |

`search_stays.request` 至少需要非空目的地 `q` 或 `map_bounds`。

## 兼容备用路径

以下工具默认启用经过验证的备用：`search_stays`。`get_tool_info` 同时检查两份当前契约和价格。一次请求最多两次物理尝试，仅明确安全、未收费的失败可切换；执行或计费未知、超时、参数或鉴权错误，以及成功但空白或部分结果均不切换。

| 工具 | 备用支持范围 |
| --- | --- |
| `search_stays` | 目的地首屏房源及兼容的入住人数、日期、币种；存在地图范围、设施或不支持筛选时不切换。 |

仅上述工具提供 `allow_fallback`（可选布尔值，默认 `true`）与 `max_total_cost_usd`（可选正十进制 USD 字符串，最多六位小数）。默认总额上限取已检查的主备报价较大值；已有 `max_cost_usd` 仍作为更严格限制。设置 `allow_fallback: false` 仅使用主路径。

备用数据结构与采样可能不同；响应保留原始来源 payload 并标记备用样本。依据展示样本与声明范围分析，不跨路径复用游标，不把不同页面当作相同覆盖。

## 内置工作流指南

`get_workflow` 返回供客户端使用的说明，本身不调用数据或模型；英文指南传 `language: "en"`。

| 指南 ID | 适用任务 | 内容 |
| --- | --- | --- |
| `research` | 选择本领域采集路径 | 核对可用工具、输入标识和采样边界。 |
| `evidence_brief` | 根据已有材料撰写简报 | 保留来源、比较口径、缺失信息与后续问题。 |

### 可选 companion Skill

[领域 Skill](../skills/airbnb-listing-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“按我的目的地、日期和人数搜索住宿，将请求条件与每条房源一起保留。”

**客户端执行方式：**

1. 加载 `research`，明确对象、范围和预算，选择实际需要的工具：`search_stays`。
2. 通过 `get_tool_info` 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 在 request 对象中设置目的地、日期、人数和必要筛选。仅比较相同出行背景，并保留币种与备用筛选限制。
4. 按以下列保留证据：房源 URL | 日期 / 人数 | 筛选 | 币种 / 展示房价 | 来源日期 | 价格缺口。缺失字段标未知。
5. 加载 `evidence_brief`，写出有证据支持的发现与后续问题；有文件工具时再导出 Markdown / CSV。

## 常见问题

### discountedPrice 是每晚价格吗？

先看 `price.qualifier`。已记录示例对应两晚；未确认所含费用前，不自行平摊或追加费用。

### 主备结果能当作同一页吗？

不能。保留来源、样本背景和实际字段，仅使用所检查工具已开放的继续查询输入，不能跨路由混用游标。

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
- **采样边界：**目前只有搜索能力；不承诺入住率、收益或完整评价。
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [tripadvisor-travel-research-mcp](https://www.npmjs.com/package/@openanysi/tripadvisor-travel-research-mcp)：目的地、景点与旅行评价研究。
- [flight-fare-research-mcp](https://www.npmjs.com/package/@openanysi/flight-fare-research-mcp)：指定航线与日期的 Google Flights 行程和报价调研。
- [zillow-property-research-mcp](https://www.npmjs.com/package/@openanysi/zillow-property-research-mcp)：美国住宅挂牌与房源资料研究。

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

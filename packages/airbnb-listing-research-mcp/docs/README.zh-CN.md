# airbnb-listing-research-mcp：Airbnb 房源搜索与入住条件比较 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供 Airbnb 房源搜索与入住条件比较。本地 stdio 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/airbnb-listing-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/airbnb-listing-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

本包包含 1 个只读数据工具和三个免费辅助工具。每个数据工具执行一个独立请求，采样、分页、标识衔接和下一步由客户端决定。

在 request 对象中设置目的地、日期、人数和必要筛选。仅比较相同出行背景，并保留币种与备用筛选限制。

含出行假设、来源链接与未明确价格组成的住宿对照。

**适合 / 不适合**
- **适合：**住宿研究与旅行规划人员。
- **适合：**按指定目的地与出行背景研究 Airbnb 住宿列表样本。
- **适合：**只在相同日期和人数下比较房源，区分展示房价与最终预订总额。
- **适合：**仅分析用户提供的已有材料，保留来源与缺失字段。
- **不适合：**超出工具表的操作、未开放的筛选，或将返回样本当作完整覆盖；具体领域限制见 FAQ。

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
    "airbnb-listing-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/airbnb-listing-research-mcp"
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

- **搜索 Airbnb 住宿：**通过 `search_stays` 独立读取；输入和可用字段见工具参考。
- **领域方法：**在 request 对象中设置目的地、日期、人数和必要筛选。仅比较相同出行背景，并保留币种与备用筛选限制。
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

| 关注点 | 处理方式 | 用户价值 |
| --- | --- | --- |
| 搜索 Airbnb 住宿 | 使用 `search_stays`，按当前契约提供 `request` | 在明确出行背景内比较住宿 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| 完成本次领域研究 | 按指定目的地与出行背景研究 Airbnb 住宿列表样本。 | 含出行假设、来源链接与未明确价格组成的住宿对照。 |
| 复核记录差异 | 只在相同日期和人数下比较房源，区分展示房价与最终预订总额。 | 房源 URL  /  日期 / 人数  /  筛选  /  币种 / 展示房价  /  来源日期  /  价格缺口 |
| 形成下一步行动 | 在明确出行背景内比较住宿 | 有来源的观察、反例和待核查项 |

## 工具参考

共 **4 个工具**：1 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_stays` | `request` (object, required): `accessibility_features` optional, `adults` optional, `airbnb_domain` optional, `amenities` optional, `bathrooms` optional, `bedrooms` optional, `beds` optional, `check_in_date` optional, `check_out_date` optional, `children` optional, `currency` optional, `guest_favorite` optional, `host_languages` optional, `infants` optional, `instant_book` optional, `luxe` optional, `map_bounds` optional, `max_price` optional, `min_price` optional, `page` optional, `pets` optional, `property_types` optional, `q` optional, `room_type` optional, `self_check_in` optional；`allow_fallback`（可选布尔值，默认 true）；`max_total_cost_usd`（可选正十进制 USD 字符串） | 搜索 Airbnb 住宿 | 字段随路径变化；备用记录可能包含 `id`, `title`, `url`, `latitude`, `longitude`, `personCapacity`。 |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

目前只有搜索能力；不承诺入住率、收益或完整评价

#### 嵌套请求结构

字段路径表示实际嵌套位置，不应改成顶层参数。数组使用 `[]` 表示元素；必填性按所属对象判断，其他条件以当前 `get_tool_info` 为准。

**search_stays**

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
| `request.room_type` | 可选 | "entire_home", "private_room" 或 null |
| `request.self_check_in` | 可选 | boolean |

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

get_workflow 返回供客户端使用的说明，本身不调用数据或模型。英文指南传 language: "en"。

| 指南 ID | 适用任务 | 内容 |
| --- | --- | --- |
| research | 按指定目的地与出行背景研究 Airbnb 住宿列表样本。 | 在 request 对象中设置目的地、日期、人数和必要筛选。仅比较相同出行背景，并保留币种与备用筛选限制。 |
| evidence_brief | 含出行假设、来源链接与未明确价格组成的住宿对照。 | 房源 URL  /  日期 / 人数  /  筛选  /  币种 / 展示房价  /  来源日期  /  价格缺口 |

### 可选 companion Skill

[领域 Skill](../skills/airbnb-listing-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“按我的目的地、日期和人数搜索住宿，将请求条件与每条房源一起保留。”

**客户端执行方式：**

1. 加载 research，明确对象、范围和预算，选择实际需要的工具：`search_stays`。
2. 通过 get_tool_info 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 在 request 对象中设置目的地、日期、人数和必要筛选。仅比较相同出行背景，并保留币种与备用筛选限制。
4. 按以下列保留证据：房源 URL | 日期 / 人数 | 筛选 | 币种 / 展示房价 | 来源日期 | 价格缺口。缺失字段标未知。
5. 加载 evidence_brief，完成含出行假设、来源链接与未明确价格组成的住宿对照。客户端具备文件工具时再导出 Markdown / CSV。

## 常见问题

### 这个包适合解决什么问题？

按指定目的地与出行背景研究 Airbnb 住宿列表样本。 在 request 对象中设置目的地、日期、人数和必要筛选。仅比较相同出行背景，并保留币种与备用筛选限制。

### 应保留哪些证据？

房源 URL | 日期 / 人数 | 筛选 | 币种 / 展示房价 | 来源日期 | 价格缺口。含出行假设、来源链接与未明确价格组成的住宿对照。

### 有哪些领域范围限制？

目前只有搜索能力；不承诺入住率、收益或完整评价

### 使用费用是多少？

Apache-2.0 软件包没有 MCP 订阅费。3 个辅助工具免费免 Key；1 个数据工具按 OpenAny 当前价格计费，调用前通过 get_tool_info 查看。客户端模型费用另计。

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
- **采样边界：**目前只有搜索能力；不承诺入住率、收益或完整评价
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 开发

见英文 [CONTRIBUTING.md](../CONTRIBUTING.md)，包含安装、验证及指南维护说明。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是 B2A（Business-to-Agent）市场，提供 AI 模型、数据和业务 API、MCP 工具以及 ready-to-call Runs。一枚 Key 按调用付费，无需强制月费订阅。

使用 search_openany_capabilities 或连接 [OpenAny 通用 MCP](https://mcp.openany.si/) 扩展能力。

## 许可证

[Apache-2.0](../LICENSE)

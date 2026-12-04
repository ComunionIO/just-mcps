# app-review-research-mcp：应用商店评论调研 MCP

通过 OpenAny 为 Claude、Cursor 等客户端提供 App Store 与 Google Play 评论及需求研究。本地 stdio 运行，客户端负责分析、写作与导出。

[![npm](https://img.shields.io/npm/v/@openanysi/app-review-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/app-review-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概览

在撰写产品简报或选择待验证功能前，研究用户如何评价应用。先按关键词或开发者名称搜索 Apple App Store，确认应用身份，再读取限定数量的评论样本。Google Play 评论需要用户提供已知 Android 包名或受支持的商店 URL；本包不提供 Google Play 搜索。

按关键词或开发者搜索 Apple 应用，确认数字应用 ID 后读取指定商店地区的一份评论样本。Google Play 从用户提供的 Android 包名或受支持的商店 URL 开始。对比反馈主题时分别记录商店身份和样本量。

按商店区分的反馈简报，将用户报告的问题关联到可用评论、缺失背景与产品假设。

**适合 / 不适合**
- **适合：**产品经理与独立应用团队。
- **适合：**调查我指定的 iOS 与 Android 应用的新手引导抱怨和功能诉求。
- **适合：**按我提供的 Android 包名读取少量包含 sync 或 login 的一星英文评论，先说明筛选和样本边界，再归纳抱怨。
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
    "app-review-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/app-review-research-mcp"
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

- **搜索 Apple App Store 应用：**通过 `search_apps` 独立读取；输入和可用字段见工具参考。
- **读取 Apple App Store 评论样本：**通过 `get_app_store_reviews` 独立读取；输入和可用字段见工具参考。
- **读取 Google Play 评论样本：**通过 `get_google_play_reviews` 独立读取；输入和可用字段见工具参考。
- **领域方法：**按关键词或开发者搜索 Apple 应用，确认数字应用 ID 后读取指定商店地区的一份评论样本。Google Play 从用户提供的 Android 包名或受支持的商店 URL 开始。对比反馈主题时分别记录商店身份和样本量。
- **一次一决策：**先查当前参数和费用，再决定每个请求；超时或未知状态不自动重放。
- **双语任务指南：**内置采集和简报指南；客户端使用自己的模型完成分析和可用的本地导出。

## 示例提示词

- “调查我指定的 iOS 与 Android 应用的新手引导抱怨和功能诉求。”
- “查找最多三个美国商店的 iPhone 习惯追踪应用，展示返回的 ID 和商店链接，等我选择后再采集最多 20 条评论。”
- “按我提供的 Android 包名读取少量包含 sync 或 login 的一星英文评论，先说明筛选和样本边界，再归纳抱怨。”
- “只使用我提供的记录，不新增数据调用。按下方证据列整理表格，标记缺失字段并提出后续核对问题。”

## 为什么选择本 MCP

| 关注点 | 处理方式 | 用户价值 |
| --- | --- | --- |
| 选对应用 | Apple 搜索后明确核对数字应用 ID | 避免分析同名或错误竞品 |
| 定位用户反馈 | 独立商店评论工具与已支持的 Google Play 筛选 | 调查新手引导、同步或登录抱怨 |
| 同口径竞品证据 | 分别记录应用/商店标识、筛选和样本量 | 展示覆盖差异，避免误导性的合并评分 |
| 无需维护商店会话 | 使用一枚 OpenAny Key，无需个人 Apple/Google Cookie | 在当前 MCP 客户端内完成研究 |

## 可以构建与交付什么

| 场景 | 客户端执行方式 | 交付物 |
| --- | --- | --- |
| Apple 竞品初筛 | 在指定商店按主题或开发者搜索并核对应用 ID | 带可用元数据和商店链接的候选表 |
| 用户抱怨调查 | 读取选定应用样本，适用时使用 Google Play 筛选 | 含评论证据与缺失背景的问题聚类 |
| 功能机会简报 | 对比用户提供的应用并分开商店证据 | 产品假设、反例与验证问题 |

## 工具参考

共 **6 个工具**：3 个数据工具和 3 个免费辅助工具。每次数据工具调用对应一个请求，后续页面和调用由客户端控制。

### 数据工具

参数表保留英文名称及 required/optional 标记，便于与客户端 Schema 对照。

| 工具 | 参数 | 行为 | 返回数据概览 |
| --- | --- | --- | --- |
| `search_apps` | `request` (object, required) | 搜索 Apple App Store 应用 | `description`, `id`, `link`, `price`, `rating`, `title`, `version`; provider-dependent. |
| `get_app_store_reviews` | `app_id` (string, required); `country` (string, optional); `cursor` (string, optional); `limit` (integer, optional, 1–100); `max_cost_usd` (string, optional) | 读取 Apple App Store 评论样本 | 原始响应；字段和完整性取决于实际数据接口（provider-dependent）。 |
| `get_google_play_reviews` | `app_id` (string, required); `limit` (integer, optional, 1–100); `rating` (integer, optional); `sort_by` (string, optional); `languages` (array, optional); `keywords` (array, optional); `max_cost_usd` (string, optional) | 读取 Google Play 评论样本 | `author`, `createdUtc`, `id`, `rating`, `text`, `version`; provider-dependent. |

响应按原接口透传，未编造统一业务 Schema。提取字段或串联标识前先检查真实结果；可选字段可能缺失。只有参数表中存在的工具才接受输入游标。

覆盖 Apple App Store 与 Google Play；Google Play 缺少发现入口需提供应用 ID；两个商店评分不混合，不承诺全量评论或下载量

#### 嵌套请求结构

字段路径表示实际嵌套位置，不应改成顶层参数。数组使用 `[]` 表示元素；必填性按所属对象判断，其他条件以当前 `get_tool_info` 为准。

**search_apps**

| 嵌套字段 | 必填性 | 类型 / 约束 |
| --- | --- | --- |
| `request.category_id` | 可选 | integer (1–2147483647) 或 null |
| `request.country` | 可选 | string; ^[a-zA-Z]{2}$ |
| `request.device` | 可选 | "mobile", "tablet", "desktop" |
| `request.disallow_explicit` | 可选 | boolean |
| `request.lang` | 可选 | string; ^[a-zA-Z]{2,3}-[a-zA-Z]{2}$ |
| `request.num` | 可选 | integer (1–200) |
| `request.property` | 可选 | "developer" 或 null |
| `request.term` | 所属对象内必填 | string (长度 1–2048) |

#### 最小调用示例

以下为 `search_apps` 的参数结构示例，未执行真实业务请求。

```json
{
  "request": {
    "term": "habit tracker",
    "country": "us",
    "device": "mobile",
    "num": 3
  }
}
```

Apple 搜索字段全部放在 `request` 内；`property: "developer"` 用于开发者名称匹配。Apple 数字应用 ID 不带 URL 中的 `id` 前缀；Google Play 使用 Android 包名或受支持的商店 URL。两个评论工具的 `limit` 都为 1–100，均未开放评论日期筛选。Google Play 文档所述评分范围为 1–5，排序值为 `mostRelevant`、`newest`、`rating`；当前约束以 `get_tool_info` 为准。`max_cost_usd` 仅在评论工具开放，Apple 搜索不接受此参数。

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
| research | 调查我指定的 iOS 与 Android 应用的新手引导抱怨和功能诉求。 | 按关键词或开发者搜索 Apple 应用，确认数字应用 ID 后读取指定商店地区的一份评论样本。Google Play 从用户提供的 Android 包名或受支持的商店 URL 开始。对比反馈主题时分别记录商店身份和样本量。 |
| evidence_brief | 按商店区分的反馈简报，将用户报告的问题关联到可用评论、缺失背景与产品假设。 | 商店 / 应用标识  /  商店地区 / 筛选  /  评论证据  /  可用日期 / 版本  /  问题或诉求  /  缺失背景 |

### 可选 companion Skill

[领域 Skill](../skills/app-review-research/SKILL.md) 包含相同双语指南。仅在客户端支持 Skill 时安装；不安装仍可使用 MCP 指南。

## 完整示例

**提示词：**“查找最多三个美国商店的 iPhone 习惯追踪应用，展示返回的 ID 和商店链接，等我选择后再采集最多 20 条评论。”

**客户端执行方式：**

1. 加载 research，明确对象、范围和预算，选择实际需要的工具：`search_apps`, `get_app_store_reviews`, `get_google_play_reviews`。
2. 通过 get_tool_info 核对当前 Schema 和价格。只有标识与必填字段齐全时才发起已获授权的调用；不要编造标识或自动追加页面。
3. 按关键词或开发者搜索 Apple 应用，确认数字应用 ID 后读取指定商店地区的一份评论样本。Google Play 从用户提供的 Android 包名或受支持的商店 URL 开始。对比反馈主题时分别记录商店身份和样本量。
4. 按以下列保留证据：商店 / 应用标识 | 商店地区 / 筛选 | 评论证据 | 可用日期 / 版本 | 问题或诉求 | 缺失背景。缺失字段标未知。
5. 加载 evidence_brief，完成按商店区分的反馈简报，将用户报告的问题关联到可用评论、缺失背景与产品假设。客户端具备文件工具时再导出 Markdown / CSV。

## 常见问题

### 这个包适合解决什么问题？

调查我指定的 iOS 与 Android 应用的新手引导抱怨和功能诉求。 按关键词或开发者搜索 Apple 应用，确认数字应用 ID 后读取指定商店地区的一份评论样本。Google Play 从用户提供的 Android 包名或受支持的商店 URL 开始。对比反馈主题时分别记录商店身份和样本量。

### 应保留哪些证据？

商店 / 应用标识 | 商店地区 / 筛选 | 评论证据 | 可用日期 / 版本 | 问题或诉求 | 缺失背景。按商店区分的反馈简报，将用户报告的问题关联到可用评论、缺失背景与产品假设。

### 有哪些领域范围限制？

仅提供 Apple 应用发现；Apple 评论支持游标，Google Play 评论没有游标输入。两个评论工具都未开放日期、应用版本或设备筛选。名称相似不能证明 iOS 与 Android 应用是同一产品，样本也不能证明总体需求或缺陷率。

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
- **采样边界：**覆盖 Apple App Store 与 Google Play；Google Play 缺少发现入口需提供应用 ID；两个商店评分不混合，不承诺全量评论或下载量
- **报告规范：**区分原始数据、观察、假设与草稿；缺失事实标未知。
- **网络和隐私：**服务在本地运行，目录查询和业务输入会发送到 OpenAny。

## 开发

见英文 [CONTRIBUTING.md](../CONTRIBUTING.md)，包含安装、验证及指南维护说明。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是 B2A（Business-to-Agent）市场，提供 AI 模型、数据和业务 API、MCP 工具以及 ready-to-call Runs。一枚 Key 按调用付费，无需强制月费订阅。

使用 search_openany_capabilities 或连接 [OpenAny 通用 MCP](https://mcp.openany.si/) 扩展能力。

## 许可证

[Apache-2.0](../LICENSE)

# ad-creative-research-mcp：Meta 广告资料库与 Google 广告透明度研究 MCP

用于跨 Meta Ad Library 和 Google Ads Transparency 研究竞品广告的 MCP 服务：搜索广告、查看创意，并获取 Meta 视频广告的语音转录。适用于 Claude、Cursor 等 AI Agent，由 [OpenAny](https://openany.si/) 提供支持。

[![npm version](https://img.shields.io/npm/v/@openanysi/ad-creative-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/ad-creative-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](../LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

[English](../README.md) | 简体中文

## 概述

`@openanysi/ad-creative-research-mcp` 是由 [OpenAny](https://openany.si/) 提供支持的轻量竞品广告创意研究 MCP（模型上下文协议）服务，可直接用于 **Claude Desktop、Cursor、Windsurf、Cline、Codex、Claude Code** 以及任何支持本地 `stdio` 的标准 MCP 客户端。

只需一个 OpenAny API Key，无需登录 Meta 或 Google 广告账户，Agent 就能按关键词搜索公开的 Meta 广告资料库、查看创意详情、获取 Meta 视频广告语音转录，并通过广告主域名或 ID 列出 Google 广告透明度中心的公开广告。内置中英文指南帮助 Agent 整理带来源的竞品拆解和原创创意简报。

**适合与不适合的任务**

- **适合：** 按广告主与市场范围开展 Meta 和 Google 公开竞品广告调研。
- **适合：** 分析语音转录，依据真实产品事实起草原创创意简报。
- **适合：** 无需提供广告账号 Cookie，在 Claude 或 Cursor 中整理广告参考表。
- **不适合：** 投放广告、修改广告或自动执行账号操作。
- **不适合：** 证明竞品花费、转化、ROAS 或完整广告库覆盖。
- **不适合：** 将语音转录当成视觉 OCR 或逐帧视频分析。

## 目录

- [快速开始](#快速开始)
- [核心特性](#核心特性)
- [示例提示词](#示例提示词)
- [为什么选择 ad-creative-research-mcp？](#为什么选择-ad-creative-research-mcp)
- [可以构建和交付什么](#可以构建和交付什么)
- [工具参考](#工具参考)
- [内置工作流指南](#内置工作流指南)
- [端到端示例：跨平台广告拆解与创意简报](#端到端示例跨平台广告拆解与创意简报)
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
npx -y @openanysi/ad-creative-research-mcp
```

在 Agent 中添加本地 `stdio` 服务时，使用此启动命令。

在客户端的私有 `mcpServers` 设置中添加以下配置，并在本机替换 `YOUR_OPENANY_API_KEY`（还没有 Key？[创建 OpenAny API Key](https://openany.si/dashboard/?page=api-keys)）：

```json
{
  "mcpServers": {
    "ad-creative-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/ad-creative-research-mcp"],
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
claude mcp add --transport stdio ad-creative-research-mcp -- npx -y @openanysi/ad-creative-research-mcp
```

**Codex**

```bash
codex mcp add ad-creative-research-mcp -- npx -y @openanysi/ad-creative-research-mcp
```

CLI 客户端在使用数据工具前，请在 Agent 的启动环境或私有服务设置中配置 `OPENANY_API_KEY`。

### 验证是否可用

重启或刷新客户端后，可以尝试：

- **无需 API Key：** *“使用 `get_tool_info` 查看 `search_meta_ads`，再通过 `get_workflow` 加载 `competitor_ad_research`，指定 `language: "en"`。只展示筛选项和当前价格，不获取广告数据。”*
- **需要 API Key：** *“研究我提供的竞品域名和商品类目在 `US` 的公开广告。先查看当前价格、确认采样预算，再从每个相关平台各取一页，然后提出是否需要继续调用。”*

## 核心特性

- **无需广告账户或 Cookie：**仅通过 `OPENANY_API_KEY` 鉴权，不需要登录 Meta Business Manager 或 Google Ads。
- **Meta 广告搜索与创意查看：**通过 `search_meta_ads` 按 `country`、`status`、`media_type`、`sort_by` 及日期筛选公开广告；通过 `get_meta_ad` 按 `ad_id` 查看创意详情。
- **Meta 视频广告转录：**通过 `get_meta_ad_transcript` 获取可用的语音转录，用于研究开头吸引点、论据与行动号召（CTA）。
- **Google 广告透明度数据：**通过 `list_google_ads`，按广告主 `domain` 或 `advertiser_id` 列出 `google_search`、`youtube`、`google_shopping`、`google_play` 和 `google_maps` 的公开广告。
- **单次请求费用上限：**4 个数据工具均支持可选的 `max_cost_usd`，并可通过 `get_tool_info` 查看实时价格。
- **内置创意研究指南：**按需加载 `competitor_ad_research` 和 `creative_brief` 的双语（`zh` / `en`）指南。
- **使用客户端模型分析与导出：**由客户端自有 LLM 分析广告表达；客户端具备文件工具时，可导出 CSV 或 Markdown 广告参考表。

## 示例提示词

- *“用少量美国广告样本比较 `competitor-a.com` 和 `competitor-b.com` 的表达方式，每项观察都注明平台和日期范围。”*
- *“搜索美国正在投放的‘standing desk’Meta 视频广告，查看 3 个相关广告 ID，只为符合我们创意方向的视频广告提取转录。”*
- *“列出 `competitor.com` 在 `US` 的 Google YouTube 和搜索公开广告，归纳反复出现的优惠与 CTA。”*
- *“只使用我粘贴的广告参考和产品事实，写出 3 个原创创意角度及脚本大纲，不获取新数据。”*

## 为什么选择 ad-creative-research-mcp？

| 你关心的问题 | 我们如何处理 | 对你的价值 |
| --- | --- | --- |
| **在一个 MCP 中研究跨平台广告** | 通过 4 个原子工具统一访问 Meta Ad Library 和 Google Ads Transparency | 在同一会话中并排比较 Meta 与 Google 的广告表达 |
| **快速分析视频口播的开头吸引点** | `get_meta_ad_transcript` 获取 Meta 视频广告语音转录 | 无需手工转录，即可拆解开头、优惠、论据与 CTA |
| **避免昂贵的广告情报订阅** | 使用 `OPENANY_API_KEY` 按次付费，调用前查价，并设置 `max_cost_usd` 上限 | 无需绑定月费工具，即可进行聚焦的创意拆解 |
| **输出原创简报，而非复制广告** | `creative_brief` 将竞品观察与依据真实产品事实构思的原创角度区分开 | 生成原创、有来源的创意简报及脚本大纲 |
| **继续使用自己的 Agent 和 LLM** | 客户端控制分页、转录选择、分析和 CSV/Markdown 导出 | 可融入增长、广告投放与创意工作流 |
| **扩展到更广泛的营销研究** | 内置 `search_openany_capabilities` 目录发现 | 复用同一个 OpenAny Key 访问 SEO、TikTok Shop 或 Amazon 客户声音研究能力 |

### 与广告研究工作流的关系

| 维度 | 本 MCP | 已有参考材料 / 广告投放工作 |
| --- | --- | --- |
| 接入 | 使用 OpenAny API Key，无需向本服务提供 Meta 或 Google 广告账号会话 | 已有文件可以直接分析，无需重新获取广告 |
| 操作 | 只读查询公开广告并获取可用语音转录 | 创建广告系列或修改账号需要其他工作流 |
| 适合任务 | 小规模、有来源的竞品样本与原创创意简报 | 实际投放管理或效果测量 |

## 可以构建和交付什么

| 使用场景 | Agent 如何执行 | 典型交付物 |
| --- | --- | --- |
| **竞品广告参考表** | 组合 Meta 关键词搜索与 Google 广告主广告列表 | 按广告主、平台、形式及优惠分组的带来源参考表 |
| **视频开头与脚本拆解** | 查看 Meta 广告详情，选择性提取视频转录 | 区分口播与视觉主张的开头、优惠、论据和 CTA 拆解 |
| **原创创意简报** | 通过 `creative_brief` 将广告模式与真实产品事实结合 | 原创创意角度、标题和视频脚本大纲 |
| **结构化导出** | 使用客户端本地文件工具整理已收集参考 | 整洁的 CSV 表格或 Markdown 创意研究简报 |

## 工具参考

本 MCP 提供 **7 个工具**：4 个需要 `OPENANY_API_KEY` 的原子数据工具，以及 3 个免费、免 Key 的辅助工具。主路径成功时只发一个请求，兼容 fallback 可增加一次备用尝试。

### 数据工具

| 工具 | 必填输入 | 可选输入 | 行为 |
| --- | --- | --- | --- |
| `search_meta_ads` | `query` | `country`、`cursor`、`status`、`media_type`、`search_type`、`sort_by`、`start_date`、`end_date`、`ad_type`、`max_cost_usd` | 按关键词搜索 Meta 广告资料库的公开广告 |
| `get_meta_ad` | `ad_id` | `max_cost_usd` | 获取一个 Meta 广告 ID 的创意详情 |
| `get_meta_ad_transcript` | `ad_id` 或 `ad_url` | 另一个标识、`max_cost_usd` | 获取 Meta 视频广告可用的语音转录 |
| `list_google_ads` | `domain` 或 `advertiser_id` | `cursor`、`region`、`format`、`platform`、`start_date`、`end_date`、`topic`、`max_cost_usd` | 列出已知广告主在 Google 广告透明度中心的公开广告 |

Meta 筛选项：`status`（`ALL`、`ACTIVE`、`INACTIVE`）、`media_type`（`ALL`、`IMAGE`、`VIDEO`、`MEME`、`IMAGE_AND_MEME`、`NONE`）、`search_type`（`keyword_unordered`、`keyword_exact_phrase`）、`sort_by`（`impressions`、`recent`）、`ad_type`（`all`、`political_and_issue_ads`）。Google 筛选项：`format`（`text`、`image`、`video`）、`platform`（`google_maps`、`google_play`、`google_search`、`google_shopping`、`youtube`）、`topic`（`all`、`political`；政治广告需要 `region`）。日期使用 `YYYY-MM-DD`；`country`/`region` 使用大写两字母代码。分页时原样传入返回的 `cursor`。

#### 典型返回字段

| 工具 | 返回数据概览 | 证据范围 |
| --- | --- | --- |
| `search_meta_ads` | 广告主信息、创意文案、CTA、平台、投放日期及可用续页信息。 | API 能力说明；具体字段名可能变化 |
| `get_meta_ad` | 所选广告的可用创意详情；未以固定输出 Schema 规定业务字段名。 | API 能力说明；具体字段名可能变化 |
| `get_meta_ad_transcript` | 所选视频广告可用的语音转录。 | API 能力说明；具体字段名可能变化 |
| `list_google_ads` | 创意 ID、形式、广告 URL、首次/最后展示日期及可用续页信息。 | API 能力说明；具体字段名可能变化 |

服务端转发所选 API 的业务响应，并未定义固定输出 Schema。上表区分真实响应样本、公开样例和文档能力说明，不构成必有字段契约。字段名称、存在性、完整性和续页元数据均**依数据源而定（provider-dependent）**。缺失字段保留为未知；续页值只能用于对应工具实际提供的输入参数。

### 自动 Fallback

`search_meta_ads` 的兼容备用路由**默认启用**。调用前，`get_tool_info` 检查主备契约，披露价格、上限与适用范围。一次工具调用最多发起两次 OpenAny 业务请求，仅在明确可安全切换、确认未扣费的失败后尝试备用。成功但为空或部分结果、状态未知、超时、已扣费失败、鉴权／余额／输入错误、契约变化与取消均不切换。

- 设置 `allow_fallback: false` 可只使用主路径。
- `max_total_cost_usd` 可选，使用正数美元十进制字符串（最多六位小数）。不传时采用已检查路由中的最高费用上限；已有的 `max_cost_usd` 也限制备用调用。这是单次工具调用上限，不是整场调研预算。没有可核验的有限上限时，不自动使用备用。
- 备用有独立的输入和样本范围。不支持的筛选或来源专属游标会阻止切换，不会为凑出结果而丢弃条件；以当前契约披露范围为准。

| 工具 | 备用范围 |
| --- | --- |
| `search_meta_ads` | 仅不带 cursor 的第一页，保留显式筛选和排序；默认来源覆盖可能不同。 |

`fallback.used` 与 `fallback.attempts` 保留可用请求 ID、状态、耗时和已报告费用；`source_payload` 保留完整备用原响应，字段和结构可能不同。未报告费用与缺失字段仍为未知。不要将备用游标交给主路径继续。主备契约须先检查；主契约检查失败时直接停止。分析和创作仍由客户端 Agent 完成。

### 辅助工具（免费，无需 API Key）

| 工具 | 参数 | 行为 |
| --- | --- | --- |
| `get_tool_info` | 必填 `tool_name`，为 4 个数据工具名之一 | 返回当前输入 schema、使用价格及已知限制 |
| `get_workflow` | 必填 `workflow`：`competitor_ad_research` / `creative_brief`；可选 `language`：`zh` 或 `en`，默认 `zh` | 加载双语创意研究指南和输出模板 |
| `search_openany_capabilities` | 必填 `query`，1–256 个字符；可选 `limit`，1–10，默认 5 | 查找相关 OpenAny API 和模型，不执行它们 |

## 内置工作流指南

进行多步骤广告研究前，可调用 `get_workflow` 并指定 `language: "en"`，读取英文指南。

| 指南 ID | 适用任务 | 提供的内容 |
| --- | --- | --- |
| `competitor_ad_research` | 收集和比较 Meta 与 Google 广告 | 平台／日期范围界定、选择性转录规则和广告参考表 |
| `creative_brief` | 撰写原创广告角度及脚本大纲 | 区分竞品模式与产品事实的规则，以及简报模板 |

## 端到端示例：跨平台广告拆解与创意简报

**提示词：** *“研究美国正在投放的‘portable espresso maker’Meta 视频广告，以及 `competitor.com` 的 Google YouTube 广告，转录 2 条相关 Meta 视频广告，并根据我的产品简报构思 3 个原创创意角度。”*

**Agent 的执行方式：**

1. 通过 `get_workflow` 加载 `competitor_ad_research` 和 `creative_brief`（`language: "en"`），通过 `get_tool_info` 查看当前价格。
2. 调用 `search_meta_ads`（`country: "US"`、`status: "ACTIVE"`、`media_type: "VIDEO"`）及 `list_google_ads`（`domain: "competitor.com"`、`region: "US"`、`platform: "youtube"`）。
3. 在已获批准的预算内选取 2 个相关 Meta 广告 ID，调用 `get_meta_ad` 与 `get_meta_ad_transcript`。
4. 归纳重复出现的开头、优惠、论据及 CTA，依据真实产品简报写出 3 个原创角度；具备文件工具时导出 CSV/Markdown。

## 常见问题

### ad-creative-research-mcp 如何收费？

开源 MCP 包免费使用，无需支付 MCP 订阅费。3 个辅助工具免费且无需 API Key；4 个数据工具按所选 OpenAny API 的当前价格和计费单位收费。调用前通过 `get_tool_info` 查看价格；费用可能取决于 API 和数量。客户端自身的 LLM 用量另计。

### 能替代广告投放管理或广告效果工具吗？

不能。它读取公开广告参考和可用转录，不管理广告系列，也不能据此确定花费、转化或 ROAS。

### 支持 Cursor、Claude Desktop 和 Claude Code 吗？

支持。本服务采用标准本地 `stdio` MCP。采用 `mcpServers` 格式的客户端可使用上方配置；其他宿主可通过各自的 MCP 设置或 CLI 注册相同的 `npx` 命令、参数及 `OPENANY_API_KEY`。

### 支持哪些广告平台？

支持公开的 Meta Ad Library（关键词搜索、创意详情、视频广告语音转录）及 Google Ads Transparency（Google Search、YouTube、Shopping、Play、Maps 的广告主广告列表）。

### 需要 Meta 或 Google Ads 账户吗？

不需要。数据请求只用 `OPENANY_API_KEY` 鉴权，无需登录 Meta／Google 广告账户，也无需浏览器 Cookie。

### 可以限制单次费用，或免 API Key 试用吗？

可以。4 个数据工具都支持可选的单次 `max_cost_usd` 上限；辅助工具无需 Key，即可查看当前价格并加载双语创意简报指南。

### 可以把广告参考表导出为 CSV 或 Markdown 吗？

可以。客户端启用本地文件写入工具时，Agent 可以直接保存结构化 CSV 或 Markdown 表格；否则会在聊天中输出格式化文本。

### 请求超时后应如何处理？

重试前先查看返回的请求 ID 和错误状态。为避免意外重复扣费，服务不会自动重放付费业务请求。

## 错误处理与重试

| 执行状态 | 典型表现 | 是否计费？ | 可以安全重试吗？ |
| --- | --- | --- | --- |
| **失败** | 请求发出前发现无效筛选／ID、超过 `max_cost_usd` 或缺少 API Key | 否 | 修正输入或预算后可以 |
| **成功** | 返回业务数据（广告列表、创意详情或视频转录） | 是 | 否，不要重复提交 |
| **不确定／超时** | 在收到最终状态前请求超时或连接中断 | 未知 | 先核查原请求状态，再决定是否重试 |

## 范围、数据与计费说明

- **执行与计费：**即使操作是只读，数据调用仍按当前单次费率从 OpenAny 账户计费。调用前查看 `get_tool_info`，按需设置 `max_cost_usd`。分析与创意撰写使用客户端自有 LLM 额度。
- **采样与数据边界：**每个工具返回一页或一条广告记录，不估算广告花费、ROAS 或转化效果。Meta 日期筛选对应展示日期；Google 日期筛选对应广告首次展示日期。
- **报告规范：**区分**观察到的广告文案／转录**、**平台与日期范围**、**分析**、**原创创意概念**及**样本覆盖**；缺失字段保持未知。
- **网络与隐私：**通过 stdio 在本地运行不代表离线执行；为完成所选请求，查询输入会发送给 OpenAny。

## 相关 MCP 服务

[查看服务目录](https://github.com/siopenany/just-mcps#mcp-server-catalog)，按相邻任务选择服务；各包的输入和覆盖范围独立。

- [tiktok-shop-research-mcp](https://www.npmjs.com/package/@openanysi/tiktok-shop-research-mcp)：TikTok Shop 商品搜索、详情、买家评论，以及已知达人公开资料与橱窗研究。
- [tiktok-content-research-mcp](https://www.npmjs.com/package/@openanysi/tiktok-content-research-mcp)：国际 TikTok 关键词视频搜索与指定视频评论样本调研。
- [competitor-seo-research-mcp](https://www.npmjs.com/package/@openanysi/competitor-seo-research-mcp)：域名排名关键词样本、外链摘要与关键词指标查询。

## 开发

本地源码配置、测试和贡献检查见 [CONTRIBUTING.md](../CONTRIBUTING.md)。

## 关于 OpenAny

[OpenAny](https://openany.si/) 是面向 AI Agent 的 **B2A（Business-to-Agent）市场**，提供 **AI 模型、数据与业务 API、工具／MCP 服务以及可直接调用的 Runs**。开发者和 Agent 通过一个 OpenAny API Key 即可按次付费访问外部资源，无需分别维护供应商集成或订阅月费服务。

`ad-creative-research-mcp` 聚焦 Meta Ad Library 与 Google Ads Transparency 创意研究。需要 SEO、电商评论、其他模型或更多工具时，Agent 可以使用 `search_openany_capabilities` 发现相关能力，或连接通用 [OpenAny MCP](https://mcp.openany.si/)。

## 许可证

[Apache-2.0](../LICENSE)

## 联系我们

有问题、反馈或需要接入帮助？欢迎加入 [Telegram 社区](https://t.me/openanylabs)，或发送邮件至 [team@openany.si](mailto:team@openany.si)。

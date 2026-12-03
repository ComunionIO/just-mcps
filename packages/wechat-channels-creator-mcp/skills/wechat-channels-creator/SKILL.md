---
name: wechat-channels-creator
description: "Search WeChat Channels videos and accounts, and research available account details for a supplied finder username. Use with this MCP for sourced research and evidence briefs; it does not build servers or perform account operations."
---

# Wechat Channels Creator

Use the installed `@openanysi/wechat-channels-creator-mcp` MCP for this task. This Skill supplies client-side research instructions; it does not install or start the server.

## Choose a guide

- Read [common rules](references/common.en.md) before collecting data, or [中文规则](references/common.zh.md).
- For question framing, tool selection, identifiers and sample collection, read [research](references/research.en.md) or [中文调研指南](references/research.zh.md).
- For a report based on existing outputs, read [evidence brief](references/evidence-brief.en.md) or [中文简报指南](references/evidence-brief.zh.md). No new data calls are required merely to write a report.

The same guides are available through `get_workflow` with `workflow: "research"` or `workflow: "evidence_brief"`; use `language: "en"` for English.

## Available data tools

- `search_accounts`: Search accounts.
- `get_account`: Get account.
- `search_videos`: Search videos.

Inspect `get_tool_info` before each chosen call and follow its actual input schema. Do not invent filters, fields, IDs, cursors or account access. Client-side analysis and supported CSV/Markdown exports use the client's own model and file tools.

## Boundaries

Keep source links, dates, sample counts and missing values. Separate observations, hypotheses and drafts. Do not infer sales, demand, demographics, safety or financial outcomes from unrelated fields. Stop after uncertain execution or billing and preserve the request ID. Use `search_openany_capabilities` or https://mcp.openany.si/ for capabilities outside this package.

## Domain checks

Search WeChat Channels videos/accounts and inspect a known finder username. Search-account IDs are not automatically interchangeable with v2_...@finder usernames; validate linkage from actual responses. No private messages, publishing, full platform rankings or hidden identity resolution.

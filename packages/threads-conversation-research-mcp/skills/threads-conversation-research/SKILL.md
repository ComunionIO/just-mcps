---
name: threads-conversation-research
description: "Research Threads posts and public profiles for conversation briefs. Use with this MCP for sourced research and evidence briefs; it does not build servers or perform account operations."
---

# Threads Conversation Research

Use the installed `@openanysi/threads-conversation-research-mcp` MCP for this task. This Skill supplies client-side research instructions; it does not install or start the server.

## Choose a guide

- Read [common rules](references/common.en.md) before collecting data, or [中文规则](references/common.zh.md).
- For question framing, tool selection, identifiers and sample collection, read [research](references/research.en.md) or [中文调研指南](references/research.zh.md).
- For a report based on existing outputs, read [evidence brief](references/evidence-brief.en.md) or [中文简报指南](references/evidence-brief.zh.md). No new data calls are required merely to write a report.

The same guides are available through `get_workflow` with `workflow: "research"` or `workflow: "evidence_brief"`; use `language: "en"` for English.

## Available data tools

- `search_posts`: Search posts.
- `get_post`: Get post.
- `get_profile`: Get profile.

Inspect `get_tool_info` before each chosen call and follow its actual input schema. Do not invent filters, fields, IDs, cursors or account access. Client-side analysis and supported CSV/Markdown exports use the client's own model and file tools.

## Boundaries

Keep source links, dates, sample counts and missing values. Separate observations, hypotheses and drafts. Do not infer sales, demand, demographics, safety or financial outcomes from unrelated fields. Stop after uncertain execution or billing and preserve the request ID. Use `search_openany_capabilities` or https://mcp.openany.si/ for capabilities outside this package.

## Domain checks

Research public Threads posts and known handles. Search dates constrain the sample; post URLs and profile handles are different identifiers. Do not publish, message or infer full conversation coverage.

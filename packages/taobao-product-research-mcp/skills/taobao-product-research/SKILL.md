---
name: taobao-product-research
description: "Research Taobao and Tmall products and available review samples. Use with this MCP for sourced research and evidence briefs; it does not build servers or perform account operations."
---

# Taobao Product Research

Use the installed `@openanysi/taobao-product-research-mcp` MCP for this task. This Skill supplies client-side research instructions; it does not install or start the server.

## Choose a guide

- Read [common rules](references/common.en.md) before collecting data, or [中文规则](references/common.zh.md).
- For question framing, tool selection, identifiers and sample collection, read [research](references/research.en.md) or [中文调研指南](references/research.zh.md).
- For a report based on existing outputs, read [evidence brief](references/evidence-brief.en.md) or [中文简报指南](references/evidence-brief.zh.md). No new data calls are required merely to write a report.

The same guides are available through `get_workflow` with `workflow: "research"` or `workflow: "evidence_brief"`; use `language: "en"` for English.

## Available data tools

- `search_products`: Search Taobao and Tmall products using required `query` and optional `page` starting at 1; sorting, price-range and Tmall-only search filters are unavailable.
- `get_product`: Read details with an exact returned `item_id` string.
- `get_product_reviews`: Read reviews with the same `item_id`; optional `page` and `order` control review pagination and sorting.

Inspect `get_tool_info` before each chosen call and follow its actual input schema. Do not invent filters, fields, IDs, cursors or account access. Client-side analysis and supported CSV/Markdown exports use the client's own model and file tools.

## Boundaries

Keep source links, dates, sample counts and missing values. Separate observations, hypotheses and drafts. Do not infer sales, demand, demographics, safety or financial outcomes from unrelated fields. Stop after uncertain execution or billing and preserve the request ID. Use `search_openany_capabilities` or https://mcp.openany.si/ for capabilities outside this package.

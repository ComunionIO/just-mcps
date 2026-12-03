---
name: academic-paper-research
description: "Research scholarly paper metadata, references, public peer reviews and research-data records for sourced literature briefs. Use with this MCP for sourced research and evidence briefs; it does not build servers or perform account operations."
---

# Academic Paper Research

Use the installed `@openanysi/academic-paper-research-mcp` MCP for this task. This Skill supplies client-side research instructions; it does not install or start the server.

## Choose a guide

- Read [common rules](references/common.en.md) before collecting data, or [中文规则](references/common.zh.md).
- For question framing, tool selection, identifiers and sample collection, read [research](references/research.en.md) or [中文调研指南](references/research.zh.md).
- For a report based on existing outputs, read [evidence brief](references/evidence-brief.en.md) or [中文简报指南](references/evidence-brief.zh.md). No new data calls are required merely to write a report.

The same guides are available through `get_workflow` with `workflow: "research"` or `workflow: "evidence_brief"`; use `language: "en"` for English.

## Available data tools

- `search_arxiv_papers`: Search arXiv paper metadata.
- `search_papers`: Search scholarly paper metadata.
- `get_references`: Read references for a known scholarly paper.
- `search_research_data`: Search research-data records.
- `get_research_record`: Read a research-data record.
- `get_citation`: Read citation data for a research record.
- `search_peer_review_papers`: Search papers with public peer-review records.
- `get_public_reviews`: Read public reviews for a known paper.
- `get_peer_review_paper`: Read a paper from its public review record.

Inspect `get_tool_info` before each chosen call and follow its actual input schema. Do not invent filters, fields, IDs, cursors or account access. Client-side analysis and supported CSV/Markdown exports use the client's own model and file tools.

## Boundaries

Keep source links, dates, sample counts and missing values. Separate observations, hypotheses and drafts. Do not infer sales, demand, demographics, safety or financial outcomes from unrelated fields. Stop after uncertain execution or billing and preserve the request ID. Use `search_openany_capabilities` or https://mcp.openany.si/ for capabilities outside this package.

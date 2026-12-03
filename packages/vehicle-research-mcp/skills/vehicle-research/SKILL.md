---
name: vehicle-research
description: "Research used-car listings, decode VIN data and search auto-parts catalogues with separate evidence for each task. Use with this MCP for sourced research and evidence briefs; it does not build servers or perform account operations."
---

# Vehicle Research

Use the installed `@openanysi/vehicle-research-mcp` MCP for this task. This Skill supplies client-side research instructions; it does not install or start the server.

## Choose a guide

- Read [common rules](references/common.en.md) before collecting data, or [中文规则](references/common.zh.md).
- For question framing, tool selection, identifiers and sample collection, read [research](references/research.en.md) or [中文调研指南](references/research.zh.md).
- For a report based on existing outputs, read [evidence brief](references/evidence-brief.en.md) or [中文简报指南](references/evidence-brief.zh.md). No new data calls are required merely to write a report.

The same guides are available through `get_workflow` with `workflow: "research"` or `workflow: "evidence_brief"`; use `language: "en"` for English.

## Available data tools

- `search_vehicles`: Search vehicles.
- `get_vehicle`: Get vehicle.
- `decode_vin`: Decode vin.
- `list_vehicle_models`: List vehicle models.
- `search_parts`: Search parts.

Inspect `get_tool_info` before each chosen call and follow its actual input schema. Do not invent filters, fields, IDs, cursors or account access. Client-side analysis and supported CSV/Markdown exports use the client's own model and file tools.

## Boundaries

Keep source links, dates, sample counts and missing values. Separate observations, hypotheses and drafts. Do not infer sales, demand, demographics, safety or financial outcomes from unrelated fields. Stop after uncertain execution or billing and preserve the request ID. Use `search_openany_capabilities` or https://mcp.openany.si/ for capabilities outside this package.

## Domain checks

Vehicle listing searches, an exact or explicitly latest vehicle listing, VIN decoding, model directories and parts searches are separate operations. Preserve market, model year, trim and units. VIN metadata is not ownership/accident verification, and a parts search does not establish vehicle fitment.

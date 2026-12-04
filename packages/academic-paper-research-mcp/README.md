# academic-paper-research-mcp: Academic Paper Research MCP

MCP server to research scholarly paper metadata, references, public peer reviews and research-data records for sourced literature briefs. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/academic-paper-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/academic-paper-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research scholarly paper metadata, references, public peer reviews and research-data records for sourced literature briefs. The server provides 9 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Search the relevant paper or research-data catalogue, verify its identifiers, and select references, citation metadata or public reviews as distinct evidence. Match DOI, record version and review venue before combining findings.

A literature map separating paper claims, references, public reviews and supporting-data records.

**Best For / Not For**
- **Best For:** researchers and literature-review teams.
- **Best For:** Build a sourced literature brief on a research topic using paper, citation and public-review records.
- **Best For:** Compare a paper's available review record with its cited research-data metadata; keep excerpts and full text distinct.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why academic-paper-research-mcp?](#why-academic-paper-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example](#end-to-end-example)
- [FAQ](#faq)
- [Error Handling & Retries](#error-handling--retries)
- [Scope, Data & Billing Notes](#scope-data--billing-notes)
- [Development](#development)
- [About OpenAny](#about-openany)
- [License](#license)

## Quick Start

### Prerequisites

- Node.js 22+ and a client supporting local `stdio` MCP servers.
- An OpenAny API key for data tools: [API Keys](https://openany.si/dashboard/?page=api-keys), [setup guide](https://openany.si/setup.md), [usage and costs](https://openany.si/dashboard/?page=usage).
- Utility tools work without a key.

### Configure Your Client

For clients using `mcpServers`, add this to private settings. Other hosts register the same command, arguments and environment through their MCP settings or CLI.

```json
{
  "mcpServers": {
    "academic-paper-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/academic-paper-research-mcp"
      ],
      "env": {
        "OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"
      }
    }
  }
}
```

Store `OPENANY_API_KEY` in private client settings or the inherited environment. Omit `env` for utility-only use. Keep real keys out of chat and repositories.

### Verify It Works

- **Without an API key:** Inspect `search_arxiv_papers` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search arXiv paper metadata:** use `search_arxiv_papers` as an independent operation; inspect its inputs and available fields below.
- **Search scholarly paper metadata:** use `search_papers` as an independent operation; inspect its inputs and available fields below.
- **Read references for a known scholarly paper:** use `get_references` as an independent operation; inspect its inputs and available fields below.
- **Additional record checks:** select the other 6 data tools from Tools Reference when the question needs them.
- **Research method:** Search the relevant paper or research-data catalogue, verify its identifiers, and select references, citation metadata or public reviews as distinct evidence. Match DOI, record version and review venue before combining findings.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Build a sourced literature brief on a research topic using paper, citation and public-review records."
- "Find papers about my topic and show candidate identifiers; read references or public reviews only for the records I select."
- "Compare a paper's available review record with its cited research-data metadata; keep excerpts and full text distinct."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why academic-paper-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search arXiv paper metadata | Use `search_arxiv_papers` with `request` | Discover preprint candidates without assuming full-text coverage |
| Search scholarly paper metadata | Use `search_papers` with `query` | Find scholarly records for the research question |
| Read references for a known scholarly paper | Use `get_references` with `id` | Trace references to their own source identities |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Build a sourced literature brief on a research topic using paper, citation and public-review records. | A literature map separating paper claims, references, public reviews and supporting-data records. |
| Check differences between records | Compare a paper's available review record with its cited research-data metadata; keep excerpts and full text distinct. | Paper / DOI / record ID  /  Version / venue  /  Evidence type  /  Attributed claim  /  Citation / review source  /  Gaps |
| Plan the next verification | Discover preprint candidates without assuming full-text coverage; Find scholarly records for the research question; Trace references to their own source identities | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **12 tools**: 9 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_arxiv_papers` | `request` (object, required) | Search arXiv paper metadata | `abstract`, `authors`, `title`, `url`; provider-dependent. |
| `search_papers` | `query` (string, required); `page` (integer, optional); `sort` (string, optional; relevance, citations, influence, newest); `year_from` (integer, optional); `year_to` (integer, optional); `has_pdf` (boolean, optional) | Search scholarly paper metadata | `abstract`, `authors`, `doi`, `title`, `url`, `year`; provider-dependent. |
| `get_references` | `id` (string, required); `page` (integer, optional); `intent` (string, optional; all, background, methodology, result); `sort` (string, optional; relevance, influential, newest) | Read references for a known scholarly paper | `abstract`, `authors`, `title`, `url`, `year`; provider-dependent. |
| `search_research_data` | `query` (string, required); `limit` (integer, optional); `page` (integer, optional); `type` (string, optional); `all_versions` (boolean, optional) | Search research-data records | `description`, `doi`, `id`, `license`, `title`, `url`, `version`; provider-dependent. |
| `get_research_record` | `id` (string, required) | Read a research-data record | `description`, `doi`, `id`, `license`, `references`, `title`, `url`, `version`; provider-dependent. |
| `get_citation` | `id` (string, required); `format` (string, optional; bibtex, csl-json, datacite-json, datacite-xml, schema-org, dublin-core, marcxml, dcat, geojson); `style` (string, optional); `locale` (string, optional) | Read citation data for a research record | `citation`, `format`, `id`, `locale`, `style`; provider-dependent. |
| `search_peer_review_papers` | `query` (string, required); `field` (string, optional; all, title, abstract, authors, authorids, keywords, review, comment); `limit` (integer, optional); `offset` (integer, optional); `venue` (string, optional) | Search papers with public peer-review records | `abstract`, `authors`, `bibtex`, `code`, `content`, `forum`, `id`, `license`, `title`, `url`; provider-dependent. |
| `get_public_reviews` | `id` (string, required); `type` (string, optional) | Read public reviews for a known paper | `paper`, `replies`, `review_count`, `ratings`, `average_rating`; provider-dependent. |
| `get_peer_review_paper` | `id` (string, required) | Read a paper from its public review record | `abstract`, `authors`, `bibtex`, `code`, `content`, `forum`, `id`, `license`, `title`, `url`; provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Paper metadata, references, public peer reviews, research-data records and citations remain separate tools. Search abstracts may be excerpts. Use DOI/version identity for provenance; check paper conclusions and text reuse conditions separately.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**search_arxiv_papers**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.category` | Optional | string |
| `request.limit` | Optional | integer (1–100) |
| `request.query` | Required within parent | string |
| `request.sort` | Optional | "relevance", "date" |

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Built-in Workflow Guides

get_workflow returns instructions for your client; it makes no data or model call. Select language: "en" for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| research | Build a sourced literature brief on a research topic using paper, citation and public-review records. | Search the relevant paper or research-data catalogue, verify its identifiers, and select references, citation metadata or public reviews as distinct evidence. Match DOI, record version and review venue before combining findings. |
| evidence_brief | A literature map separating paper claims, references, public reviews and supporting-data records. | Paper / DOI / record ID  /  Version / venue  /  Evidence type  /  Attributed claim  /  Citation / review source  /  Gaps |

### Companion Skill (Optional)

The [companion Skill](skills/academic-paper-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find papers about my topic and show candidate identifiers; read references or public reviews only for the records I select."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_arxiv_papers`, `search_papers`, `get_references`, `search_research_data`, `get_research_record`, `get_citation`, `search_peer_review_papers`, `get_public_reviews`, `get_peer_review_paper`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search the relevant paper or research-data catalogue, verify its identifiers, and select references, citation metadata or public reviews as distinct evidence. Match DOI, record version and review venue before combining findings.
4. Retain evidence using these columns: Paper / DOI / record ID | Version / venue | Evidence type | Attributed claim | Citation / review source | Gaps. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A literature map separating paper claims, references, public reviews and supporting-data records. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Build a sourced literature brief on a research topic using paper, citation and public-review records. Search the relevant paper or research-data catalogue, verify its identifiers, and select references, citation metadata or public reviews as distinct evidence. Match DOI, record version and review venue before combining findings.

### What evidence should I retain?

Paper / DOI / record ID | Version / venue | Evidence type | Attributed claim | Citation / review source | Gaps. A literature map separating paper claims, references, public reviews and supporting-data records.

### What are the domain-specific scope limits?

Paper metadata, references, public peer reviews, research-data records and citations remain separate tools. Search abstracts may be excerpts. Use DOI/version identity for provenance; check paper conclusions and text reuse conditions separately.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 9 data tools follow current OpenAny pricing. Inspect get_tool_info before calling. Client model costs are separate.

### Do I need a platform account or browser cookies?

Data calls use OPENANY_API_KEY. The MCP configuration does not require a personal platform account or browser cookies, and does not grant access to unprovided private account data.

### Which clients work, and what can I try without a key?

Use a standard local stdio MCP client. The configuration JSON applies to hosts using mcpServers; other clients register the same command. Without a key, inspect tools, read guides and discover related capabilities.

### Can I treat missing fields as zero or infer complete coverage?

No. Preserve object identity, source, filters and sample scope. Mark missing values unknown; the returned sample does not represent uncollected records.

### Who writes the report and exports files?

Your client agent analyzes and writes; Markdown/CSV export requires its file tools. The MCP returns data and guides rather than generating a report. Discover missing capabilities with search_openany_capabilities or the general OpenAny MCP.

### What should I do after a timeout or uncertain result?

Preserve the original request ID and inspect its outcome before another call. A missing final response does not prove that it was uncharged; do not automatically replay an uncertain request.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Input or credential rejection before dispatch | No | After correcting the input |
| **Succeeded** | Returned business data | According to the selected API's billing rule | Do not resubmit the same request |
| **Uncertain / Timeout** | Final result was not received | Unknown | Check the original request first |

## Scope, Data & Billing Notes

- **Execution & Billing:** Each call is inspected and executed separately. Empty results may incur a charge when the selected rule applies.
- **Sampling & Data Boundaries:** Paper metadata, references, public peer reviews, research-data records and citations remain separate tools. Search abstracts may be excerpts. Use DOI/version identity for provenance; check paper conclusions and text reuse conditions separately.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

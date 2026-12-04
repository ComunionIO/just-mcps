# university-directory-research-mcp: University Directory Research MCP

MCP server to research university directory records and available ranking information. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/university-directory-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/university-directory-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research university directory records and available ranking information.

Designed for education researchers, it supplies evidence your agent can turn into an institution shortlist with verified references and ranking context.

**Best For / Not For**

- **Best For:** Search universities to find institutions by actual directory identity.
- **Best For:** Get rankings to compare ranking records in their own year and methodology.
- **Best For:** comparing collected records with their object, time and field-coverage context.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why university-directory-research-mcp?](#why-university-directory-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Built-in Workflow Guides](#built-in-workflow-guides)
- [End-to-End Example](#end-to-end-example)
- [FAQ](#faq)
- [Error Handling & Retries](#error-handling--retries)
- [Scope, Data & Billing Notes](#scope-data--billing-notes)
- [Related MCP Servers](#related-mcp-servers)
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
    "university-directory-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/university-directory-research-mcp"],
      "env": {"OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"}
    }
  }
}
```

Store `OPENANY_API_KEY` in private client settings or the inherited environment. Omit `env` for utility-only use. Keep real keys out of chat and repositories.

### Verify It Works

- **Without an API key:** Inspect `search_universities` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search universities:** use `search_universities` as an independent operation; inspect its inputs and available fields below.
- **Get rankings:** use `get_rankings` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Institution / country; Domain / webpage; Ranking source / year; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.

## Example Prompts

- "Compare university directory and ranking records for a supplied country or institution."
- "Find universities in the country I specify and retain their actual domains and webpages."
- "Keep ranking observations separate from admission chances or program quality claims."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why university-directory-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search universities | Use `search_universities` with | Find institutions by actual directory identity |
| Get rankings | Use `get_rankings` with | Compare ranking records in their own year and methodology |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Search universities | Choose `search_universities` with the identifiers and inputs required by its current contract. | Sourced evidence to help find institutions by actual directory identity. |
| Get rankings | Choose `get_rankings` with the identifiers and inputs required by its current contract. | Sourced evidence to help compare ranking records in their own year and methodology. |
| University Directory brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **5 tools**: 2 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_universities` | `country` (string, optional); `domain` (string, optional); `limit` (integer, optional); `output` (string, optional; json); `page` (integer, optional); `query` (string, optional); `state` (string, optional) | Search universities | `name`, `country`, `domains`, `web_pages`; fields and completeness are provider-dependent. |
| `get_rankings` | `city` (string, optional); `country` (string, optional); `order` (string, optional; asc, desc); `output` (string, optional; json); `page` (integer, optional); `per_page` (integer, optional); `query` (string, optional); `ranking` (string, optional); `region` (string, optional); `sort_by` (string, optional); `study_level` (string, optional; 2, 3, 4, 5); `subject` (string, optional); `year` (string, optional) | Get rankings | `id`, `name`, `rank`, `country`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

University directory records and ranking tables are separate data sets. Preserve ranking edition, subject, location and methodology context; a ranking is not accreditation, admission probability or a universal quality measure.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Built-in Workflow Guides

`get_workflow` returns instructions for your client without calling data tools or a model. Select `language: "en"` for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `research` | Planning university directory research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected university directory research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/university-directory-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find universities in the country I specify and retain their actual domains and webpages."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_universities`, `get_rankings`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search institutions with supported name/country criteria and inspect rankings separately. Confirm namesakes, ranking year and source methodology before comparison.
4. Retain evidence using these columns: Institution / country | Domain / webpage | Ranking source / year | Method context | Identity gap. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`search_universities` requires a deliberate choice of the supported inputs; `get_rankings` requires a deliberate choice of the supported inputs. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Institution / country; Domain / webpage; Ranking source / year before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

University directory records and ranking tables are separate data sets. Preserve ranking edition, subject, location and methodology context; a ranking is not accreditation, admission probability or a universal quality measure.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 2 data tools follow current OpenAny pricing. Inspect `get_tool_info` before calling. Client model costs are separate.

### Do I need a platform account or browser cookies?

Data calls use `OPENANY_API_KEY`. The MCP configuration does not require a personal platform account or browser cookies, and does not grant access to unprovided private account data.

### Which clients work, and what can I try without a key?

Use a standard local `stdio` MCP client. The configuration JSON applies to hosts using `mcpServers`; other clients register the same command. Without a key, inspect tools, read guides and discover related capabilities.

### Can I treat missing fields as zero or infer complete coverage?

No. Preserve object identity, source, filters and sample scope. Mark missing values unknown; the returned sample does not represent uncollected records.

### Who writes the report and exports files?

Your client agent analyzes and writes; Markdown/CSV export requires its file tools. The MCP returns data and guides rather than generating a report. Discover missing capabilities with `search_openany_capabilities` or the general OpenAny MCP.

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
- **Sampling & Data Boundaries:** University directory records and ranking tables are separate data sets. Preserve ranking edition, subject, location and methodology context; a ranking is not accreditation, admission probability or a universal quality measure.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [course-catalog-research-mcp](https://www.npmjs.com/package/@openanysi/course-catalog-research-mcp): Research public course catalogues and available course details.
- [academic-paper-research-mcp](https://www.npmjs.com/package/@openanysi/academic-paper-research-mcp): Research scholarly paper metadata, references, public peer reviews and research-data records for sourced literature briefs.
- [book-metadata-research-mcp](https://www.npmjs.com/package/@openanysi/book-metadata-research-mcp): Research book metadata, editions and available public-domain catalogues.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

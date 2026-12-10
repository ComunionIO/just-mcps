# Academic Paper MCP Server: Search arXiv, Papers, Citations & Peer Reviews

**Academic Paper MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: search arXiv and scholarly papers, read references, citations, public peer reviews and research-data records. Install with `npx -y @openanysi/academic-paper-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/academic-paper-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/academic-paper-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research scholarly papers, reference relationships, public peer reviews and research-data metadata with nine separate data tools. Choose the catalogue and record type that match the literature question, then confirm DOI, source ID, version and venue before connecting evidence.

Your agent can produce a literature map that distinguishes paper claims, references, review opinions and supporting-data records.

**Best For / Not For**

- **Best For:** Discovering papers or research-data records for a literature question.
- **Best For:** Following confirmed paper references and citation metadata.
- **Best For:** Comparing public-review observations with the corresponding paper version.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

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
- [Related MCP Servers](#related-mcp-servers)
- [Development](#development)
- [About OpenAny](#about-openany)
- [Contact Us](#contact-us)
- [License](#license)

## Quick Start

### Prerequisites

- Node.js 22+ and a client supporting local `stdio` MCP servers.
- An OpenAny API key for data tools: [API Keys](https://openany.si/dashboard/?page=api-keys), [setup guide](https://openany.si/setup.md), [usage and costs](https://openany.si/dashboard/?page=usage).
- Utility tools work without a key.

### Configure Your Client

[<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Desktop](https://modelcontextprotocol.io/docs/develop/connect-local-servers) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cursor.svg" width="20" height="20" alt=""> Cursor](https://cursor.com/docs/context/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/windsurf.svg" width="20" height="20" alt=""> Windsurf](https://docs.windsurf.com/windsurf/cascade/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cline.svg" width="20" height="20" alt=""> Cline](https://docs.cline.bot/mcp/mcp-overview) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" width="20" height="20" alt=""> Claude Code](https://code.claude.com/docs/en/mcp) · [<img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openai.svg" width="20" height="20" alt=""> Codex](https://developers.openai.com/codex/mcp/)

**Run with npx (no global installation required):**

```bash
npx -y @openanysi/academic-paper-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "academic-paper-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/academic-paper-research-mcp"],
      "env": {"OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"}
    }
  }
}
```

**API key:** Data tools require `OPENANY_API_KEY`; omit `env` for keyless utilities. Keep real keys in private client settings or environment variables, never in chat or public repositories.

**Client-specific setup**

- **Claude Desktop:** Open **Settings → Developer → Edit Config**, merge the JSON above, then restart Claude Desktop.
- **Cursor:** Merge the JSON into your private `~/.cursor/mcp.json`, then refresh the MCP server list.
- **Windsurf:** Open MCP settings and add a local `stdio` server using the `command`, `args` and private `env` above.
- **Cline:** Open **MCP Servers → Configure → Configure MCP Servers** and merge the JSON above.

**Claude Code**

```bash
claude mcp add --transport stdio academic-paper-research-mcp -- npx -y @openanysi/academic-paper-research-mcp
```

**Codex**

```bash
codex mcp add academic-paper-research-mcp -- npx -y @openanysi/academic-paper-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_arxiv_papers` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search arXiv paper metadata:** use `search_arxiv_papers` as an independent operation; inspect its inputs and available fields below.
- **Search scholarly paper metadata:** use `search_papers` as an independent operation; inspect its inputs and available fields below.
- **Read references for a known scholarly paper:** use `get_references` as an independent operation; inspect its inputs and available fields below.
- **Additional record checks:** select the other 6 data tools from Tools Reference when the question needs them.
- **Comparable evidence:** retain Paper / DOI / record ID; Version / venue; Evidence type; mark missing fields unknown.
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
| Literature map | Search the relevant catalogue and confirm paper/DOI identities | A source-indexed list of research directions and record gaps |
| Reference trail | Read references for a selected paper and retain source-specific IDs | A traceable citation/reference table |
| Review-evidence brief | Inspect public reviews for the confirmed venue and version | Attributed review observations and unresolved research questions |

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

**`search_arxiv_papers`**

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

`get_workflow` returns instructions for your client without calling data tools or a model. Select `language: "en"` for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `research` | Planning academic paper research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected academic paper research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/academic-paper-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find papers about my topic and show candidate identifiers; read references or public reviews only for the records I select."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_arxiv_papers`, `search_papers`, `get_references`, `search_research_data`, `get_research_record`, `get_citation`, `search_peer_review_papers`, `get_public_reviews`, `get_peer_review_paper`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search the relevant paper or research-data catalogue, verify its identifiers, and select references, citation metadata or public reviews as distinct evidence. Match DOI, record version and review venue before combining findings.
4. Retain evidence using these columns: Paper / DOI / record ID | Version / venue | Evidence type | Attributed claim | Citation / review source | Gaps. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`search_arxiv_papers` requires `request`; `search_papers` requires `query`; `get_references` requires `id`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Paper / DOI / record ID; Version / venue; Evidence type before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Paper metadata, references, public peer reviews, research-data records and citations remain separate tools. Search abstracts may be excerpts. Use DOI/version identity for provenance; check paper conclusions and text reuse conditions separately.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 9 data tools follow current OpenAny pricing. Inspect `get_tool_info` before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** Paper metadata, references, public peer reviews, research-data records and citations remain separate tools. Search abstracts may be excerpts. Use DOI/version identity for provenance; check paper conclusions and text reuse conditions separately.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [kaggle-dataset-research-mcp](https://www.npmjs.com/package/@openanysi/kaggle-dataset-research-mcp): Research Kaggle dataset metadata and available dataset descriptions.
- [wikipedia-source-research-mcp](https://www.npmjs.com/package/@openanysi/wikipedia-source-research-mcp): Research Wikipedia articles and available reference links for background briefs.
- [news-source-research-mcp](https://www.npmjs.com/package/@openanysi/news-source-research-mcp): Research news search results and RSS sources for evidence-based briefs.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is the B2A (Business-to-Agent) Gateway that connects AI agents to models, data APIs, and tools—with one key and one shared balance. Connect via MCP or REST. Pay per use, no subscriptions.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## Contact Us

- Community discussions and usage questions: [Telegram community](https://t.me/openanylabs)
- Integration support and business inquiries: [team@openany.si](mailto:team@openany.si)

## License

[Apache-2.0](LICENSE)

# GitHub Trending MCP Server: Repository Research, Trending Lists & User Repos

**GitHub Trending MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: read public GitHub repositories, trending lists and a known user's repositories. Install with `npx -y @openanysi/github-repository-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/github-repository-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/github-repository-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research public GitHub repositories, trending lists and known-user repositories.

Designed for developer-tool researchers, it supplies evidence your agent can turn into a repository shortlist with source metadata and evaluation gaps.

**Best For / Not For**

- **Best For:** Get repository to confirm the exact repository.
- **Best For:** List trending repositories to discover a dated trend sample.
- **Best For:** List user repositories to inspect a known author's public repository set.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why github-repository-research-mcp?](#why-github-repository-research-mcp)
- [What You Can Build & Deliver](#what-you-can-build--deliver)
- [Tools Reference](#tools-reference)
- [Compatible Fallbacks](#compatible-fallbacks)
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
npx -y @openanysi/github-repository-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "github-repository-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/github-repository-research-mcp"],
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
claude mcp add --transport stdio github-repository-research-mcp -- npx -y @openanysi/github-repository-research-mcp
```

**Codex**

```bash
codex mcp add github-repository-research-mcp -- npx -y @openanysi/github-repository-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `get_repository` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Get repository:** use `get_repository` as an independent operation; inspect its inputs and available fields below.
- **List trending repositories:** use `list_trending_repositories` as an independent operation; inspect its inputs and available fields below.
- **List user repositories:** use `list_user_repositories` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Repository URL; Owner; Observation date; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Compare public GitHub repositories and their available activity metadata."
- "Compare the repository URLs I supply before consulting a separate trending sample."
- "Do not equate stars or activity with code quality, security or adoption."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why github-repository-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Get repository | Use `get_repository` with `url` | Confirm the exact repository |
| List trending repositories | Use `list_trending_repositories` with | Discover a dated trend sample |
| List user repositories | Use `list_user_repositories` with `handle` | Inspect a known author's public repository set |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Get repository | Choose `get_repository` with the identifiers and inputs required by its current contract. | Sourced evidence to help confirm the exact repository. |
| List trending repositories | Choose `list_trending_repositories` with the identifiers and inputs required by its current contract. | Sourced evidence to help discover a dated trend sample. |
| Github Repository brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool makes one primary request; listed tools can make one compatible backup request after a safe uncharged failure. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_repository` | `max_cost_usd` (string, optional); `max_items` (integer, optional); `url` (string, required) | Get repository | `fullName`, `owner`, `name`, `url`, `stars`; fields and completeness are provider-dependent. |
| `list_trending_repositories` | `language` (string, optional); `max_cost_usd` (string, optional); `max_items` (integer, optional); `since` (string, optional; daily, weekly, monthly) | List trending repositories | `fullName`, `owner`, `name`, `url`, `rank`; fields and completeness are provider-dependent. |
| `list_user_repositories` | `cursor` (string, optional); `direction` (string, optional; asc, desc); `handle` (string, required); `max_cost_usd` (string, optional); `max_items` (integer, optional); `sort` (string, optional; created, updated, pushed, `full_name`); `type` (string, optional; owner, all, member) | List user repositories | `fullName`, `owner`, `name`, `url`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Read a known public repository, a dated trending sample or a user's repository page. Repository URLs, owners and pagination remain distinct. Stars and trending rank are not downloads, quality, security or adoption proof.

### Utility Tools (Free, No API Key Required)

| Tool | Parameters | Behavior |
| --- | --- | --- |
| `get_tool_info` | Required `tool_name` from the data-tool names above | Read current parameters, pricing and limits |
| `get_workflow` | Required `workflow`; optional `language` (`zh` or `en`, default `zh`) | Return a guide; use `language: "en"` for English |
| `search_openany_capabilities` | Required `query` (1-256 characters); optional `limit` (1-10, default 5) | Search related capabilities without executing them |

## Compatible Fallbacks

The following tools have a compatible backup enabled by default. Inspect `get_tool_info` for both current quotes. A request uses at most two physical attempts; a backup requires a confirmed safe, uncharged failure. Unknown execution or billing, timeouts, authentication/input errors, and successful empty or partial results do not switch routes.

| Tool | Backup scope |
| --- | --- |
| `get_repository` | Canonical repository URL, trending language/range, or first-page user repositories with matching filters. Explicit result caps and cross-route cursors are not supported. |
| `list_trending_repositories` | Canonical repository URL, trending language/range, or first-page user repositories with matching filters. Explicit result caps and cross-route cursors are not supported. |
| `list_user_repositories` | Canonical repository URL, trending language/range, or first-page user repositories with matching filters. Explicit result caps and cross-route cursors are not supported. |

Only these tools accept `allow_fallback` (optional boolean, default `true`) and `max_total_cost_usd` (optional positive decimal USD string, up to six decimal places). The default total ceiling is the larger inspected route quote. Existing `max_cost_usd` remains a stricter cap. Set `allow_fallback: false` for the primary route only. Backup layouts and coverage may differ; preserve the returned source payload and sample labels, and keep cursors within their original route.

## Built-in Workflow Guides

`get_workflow` returns instructions for your client without calling data tools or a model. Select `language: "en"` for English.

| Guide ID | Best For | What It Provides |
| --- | --- | --- |
| `research` | Planning github repository research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected github repository research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/github-repository-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Compare the repository URLs I supply before consulting a separate trending sample."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `get_repository`, `list_trending_repositories`, `list_user_repositories`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Read exact repository URLs, inspect trending samples or a known user's repositories as separate operations. Preserve collection time and identity when interpreting activity.
4. Retain evidence using these columns: Repository URL | Owner | Observation date | Activity metadata | Source | Open evaluation. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`get_repository` requires `url`; `list_trending_repositories` requires a deliberate choice of the supported inputs; `list_user_repositories` requires `handle`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Repository URL; Owner; Observation date before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Read a known public repository, a dated trending sample or a user's repository page. Repository URLs, owners and pagination remain distinct. Stars and trending rank are not downloads, quality, security or adoption proof.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 3 data tools follow current OpenAny pricing. Inspect `get_tool_info` before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** Read a known public repository, a dated trending sample or a user's repository page. Repository URLs, owners and pagination remain distinct. Stars and trending rank are not downloads, quality, security or adoption proof.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [dependency-risk-research-mcp](https://www.npmjs.com/package/@openanysi/dependency-risk-research-mcp): Research package metadata, releases and known vulnerability records for dependency risk reviews.
- [stackoverflow-question-research-mcp](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp): Search Stack Overflow questions by tag for sourced technical problem research.
- [huggingface-model-research-mcp](https://www.npmjs.com/package/@openanysi/huggingface-model-research-mcp): Research Hugging Face model and dataset metadata for model selection briefs.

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

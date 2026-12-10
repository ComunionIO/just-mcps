# Stack Overflow MCP Server: Search Questions by Tag

**Stack Overflow MCP Server** for Claude, Claude Code, Cursor, Codex and other MCP clients: search Stack Overflow questions by tag for technical problem research. Install with `npx -y @openanysi/stackoverflow-question-research-mcp`. Powered by [OpenAny, The B2A Gateway](https://openany.si).

[![npm version](https://img.shields.io/npm/v/@openanysi/stackoverflow-question-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/stackoverflow-question-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research public Stack Overflow questions for a supplied tag, using supported sorting and a deliberate limit. Compare question scores, answer counts, answered flags and available text as separate observations.

The output supports a technical-question shortlist; the tool does not retrieve complete answer threads or execute suggested code.

**Best For / Not For**

- **Best For:** Finding public questions for an explicit request.tag.
- **Best For:** Comparing question signals under the same sort and collection context.
- **Best For:** Preparing a source-linked reading list before checking actual answers.
- **Best For:** analyzing supplied records without extra collection.
- **Not For:** operations and filters absent from Tools Reference; coverage limits are stated below.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why stackoverflow-question-research-mcp?](#why-stackoverflow-question-research-mcp)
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
npx -y @openanysi/stackoverflow-question-research-mcp
```

Use this command when adding a local `stdio` server to your agent.

Add this entry to your client's private `mcpServers` settings and replace `YOUR_OPENANY_API_KEY` locally (don't have a key yet? [Create an OpenAny API key](https://openany.si/dashboard/?page=api-keys)):

```json
{
  "mcpServers": {
    "stackoverflow-question-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/stackoverflow-question-research-mcp"],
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
claude mcp add --transport stdio stackoverflow-question-research-mcp -- npx -y @openanysi/stackoverflow-question-research-mcp
```

**Codex**

```bash
codex mcp add stackoverflow-question-research-mcp -- npx -y @openanysi/stackoverflow-question-research-mcp
```

For CLI clients, set `OPENANY_API_KEY` in the agent's launch environment or private server settings before using data tools.

### Verify It Works

- **Without an API key:** Inspect `search_questions` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search questions:** use `search_questions` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Question URL; Query / tags; Version context; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.
- **Client-owned evidence exports:** organize returned records into the domain-specific evidence columns below; CSV/Markdown export uses your client file tools.

## Example Prompts

- "Research Stack Overflow discussions for a supplied technical error."
- "Search the exact error and technology I provide, retaining links and relevant version context."
- "Separate reported workarounds from fixes actually tested in my environment."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why stackoverflow-question-research-mcp?

| Approach | Best Fit | Setup & Boundary |
| --- | --- | --- |
| This MCP | Tag-based question research in an MCP client | OpenAny key; one question-search tool with exposed sort and limit. |
| [Stack Exchange API](https://api.stackexchange.com/docs/questions) | A custom integration across question/answer endpoints | Implement its current authentication, quotas and backoff rules; choose fields and endpoints explicitly. |
| [Custom browser workflow](https://playwright.dev/docs/locators) | Reading the visible context of selected threads | Maintain page extraction and separately verify answer content before using code. |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Question reading list | Search a tag using one chosen sort | Question references with score, answer count and answered flag. |
| Technical problem brief | Review the returned text and its gaps | Recurring problem themes and answer-verification questions. |

## Tools Reference

The server exposes **4 tools**: 1 data tool and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_questions` | `request` (object, required) | Search questions | `id`, `title`, `url`, `tags`, `score`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Search public Stack Overflow questions by tag with the declared sort and limit. Returned text may be excerpts; there is no answer/thread-detail tool or automatic code execution.

#### Nested Request Shapes

Paths show actual nesting; do not send nested fields at the tool top level. `[]` denotes an array item. Required markers apply within the containing object; inspect `get_tool_info` for conditional alternatives.

**`search_questions`**

| Nested field | Requirement | Type / constraints |
| --- | --- | --- |
| `request.limit` | Optional | integer (1–100) |
| `request.sort` | Optional | "activity", "votes", "creation", "hot", "week", "month" |
| `request.tag` | Required within parent | string |

### Observed Output Example

Selected business fields from a recorded `search_questions` result captured on **2026-12-03**. Identity/text/URL fields and wrappers are omitted; this excerpt is not a fixed output schema.

```json
{
  "tags": [
    "python",
    "iterator",
    "generator",
    "yield"
  ],
  "score": 13138,
  "answers": 51,
  "answered": true
}
```

**Observed boundary:** `score` is a question `score`, `answers` is a count, and `answered` is a separate flag. None supplies an accepted answer body. Available text may be an excerpt; validate a solution in the linked thread before using it.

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
| `research` | Planning stackoverflow question research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected stackoverflow question research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/stackoverflow-question-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Search the exact error and technology I provide, retaining links and relevant version context."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_questions`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Build the supported request object, preserve search and tag context, and inspect the returned question references. Match versions before treating an answer as applicable.
4. Retain evidence using these columns: Question URL | Query / tags | Version context | Suggested workaround | Evidence | Untested step. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Does an answered flag include a verified solution?

No. This tool lists questions and available excerpts. A flag or answer count does not retrieve, validate or execute an answer.

### Which query controls are exposed?

Use `request.tag` and the declared `request.sort` and `request.limit`. Do not pass a free-text search or an answer-detail operation that the schema does not expose.

### Do I need a platform account or cookies?

This MCP uses `OPENANY_API_KEY` for data requests and does not take your personal platform login or browser cookies. Its exposed read-only scope still applies.

### What is charged, and how can I start without a key?

The Apache-2.0 package has no MCP subscription fee. The 3 utilities are free and keyless; 1 data tool follows current OpenAny pricing via `get_tool_info`. Client model costs are separate.

### Which client and export setup should I use?

Use a local `stdio` MCP client; the JSON example is for `mcpServers` hosts. Load `get_workflow` with `language: "en"` for English. Your client handles analysis and available Markdown/CSV export; keep missing fields unknown.

### What if a request times out?

Preserve the original request ID and inspect its execution/charge outcome before another attempt. A missing final response leaves the charge outcome unknown; uncertain calls are not replayed automatically.

## Error Handling & Retries

| Execution State | Typical Indicators | Billed? | Safe to Retry? |
| --- | --- | --- | --- |
| **Failed** | Input or credential rejection before dispatch | No | After correcting the input |
| **Succeeded** | Returned business data | According to the selected API's billing rule | Do not resubmit the same request |
| **Uncertain / Timeout** | Final result was not received | Unknown | Check the original request first |

## Scope, Data & Billing Notes

- **Execution & Billing:** Each call is inspected and executed separately. Empty results may incur a charge when the selected rule applies.
- **Sampling & Data Boundaries:** Search public Stack Overflow questions by tag with the declared sort and limit. Returned text may be excerpts; there is no answer/thread-detail tool or automatic code execution.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [github-repository-research-mcp](https://www.npmjs.com/package/@openanysi/github-repository-research-mcp): Research public GitHub repositories, trending lists and known-user repositories.
- [dependency-risk-research-mcp](https://www.npmjs.com/package/@openanysi/dependency-risk-research-mcp): Research package metadata, releases and known vulnerability records for dependency risk reviews.
- [app-review-research-mcp](https://www.npmjs.com/package/@openanysi/app-review-research-mcp): Discover Apple App Store apps and read separate App Store and Google Play review samples.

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

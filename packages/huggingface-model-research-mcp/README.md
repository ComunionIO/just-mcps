# huggingface-model-research-mcp: Huggingface Model Research MCP

MCP server to research Hugging Face model and dataset metadata for model selection briefs. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/huggingface-model-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/huggingface-model-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Use this MCP to research Hugging Face model and dataset metadata for model selection briefs.

Designed for ML engineers and model researchers, it supplies evidence your agent can turn into a model/data shortlist with metadata and suitability questions.

**Best For / Not For**

- **Best For:** Search models to find relevant model candidates.
- **Best For:** Get model to check a selected model's metadata.
- **Best For:** Get dataset to keep dataset records separate from model claims.
- **Best For:** analyzing supplied material without collecting again merely to write a report.
- **Not For:** operations or filters absent from Tools Reference, or treating samples as complete coverage; see the scope FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why huggingface-model-research-mcp?](#why-huggingface-model-research-mcp)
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
    "huggingface-model-research-mcp": {
      "command": "npx", "args": ["-y", "@openanysi/huggingface-model-research-mcp"],
      "env": {"OPENANY_API_KEY": "YOUR_OPENANY_API_KEY"}
    }
  }
}
```

Store `OPENANY_API_KEY` in private client settings or the inherited environment. Omit `env` for utility-only use. Keep real keys out of chat and repositories.

### Verify It Works

- **Without an API key:** Inspect `search_models` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search models:** use `search_models` as an independent operation; inspect its inputs and available fields below.
- **Get model:** use `get_model` as an independent operation; inspect its inputs and available fields below.
- **Get dataset:** use `get_dataset` as an independent operation; inspect its inputs and available fields below.
- **Comparable evidence:** retain Model / dataset ID; Task; License; mark missing fields unknown.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research model and dataset metadata for an ML shortlist."
- "Find models for my task and inspect only the exact IDs I select."
- "Compare metadata without claiming tested inference quality or license clearance."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why huggingface-model-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search models | Use `search_models` with | Find relevant model candidates |
| Get model | Use `get_model` with `id` | Check a selected model's metadata |
| Get dataset | Use `get_dataset` with `id` | Keep dataset records separate from model claims |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Search models | Choose `search_models` with the identifiers and inputs required by its current contract. | Sourced evidence to help find relevant model candidates. |
| Get model | Choose `get_model` with the identifiers and inputs required by its current contract. | Sourced evidence to help check a selected model's metadata. |
| Huggingface Model brief | Align object identity, dates and units before interpreting collected records. | Sourced observations, unresolved differences and follow-up checks. |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_models` | `author` (string, optional); `base_model` (string, optional); `cursor` (string, optional); `dataset` (string, optional); `gated` (string, optional; true, false); `inference` (string, optional; warm); `language` (string, optional); `library` (string, optional); `license` (string, optional); `limit` (integer, optional); `max_params` (string, optional); `min_params` (string, optional); `output` (string, optional; json); `provider` (string, optional); `query` (string, optional); `sort` (string, optional; trending, downloads, likes, created, modified); `tags` (string, optional); `task` (string, optional) | Search models | `id`, `author`, `tags`, `licenses`; fields and completeness are provider-dependent. |
| `get_model` | `id` (string, required); `output` (string, optional; json) | Get model | `id`, `author`, `files`, `tags`, `licenses`; fields and completeness are provider-dependent. |
| `get_dataset` | `id` (string, required); `include` (string, optional; splits); `output` (string, optional; json) | Get dataset | `id`, `author`, `files`, `licenses`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Model and dataset metadata use separate repository IDs. Preserve revision, license, gating and card context; metadata does not grant download access, establish commercial rights or benchmark performance.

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
| `research` | Planning huggingface model research | A tool/identifier checklist and a scoped collection method. |
| `evidence_brief` | Reporting from collected huggingface model research records | Source attribution, comparison context, missing information and follow-up questions. |

### Companion Skill (Optional)

The [companion Skill](skills/huggingface-model-research/SKILL.md) contains the same bilingual guides. Install it only if your client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Find models for my task and inspect only the exact IDs I select."

**How the Agent Executes:**

1. Load `research`, establish identifiers, scope and budget, and select the needed tools: `search_models`, `get_model`, `get_dataset`.
2. Inspect `get_tool_info` for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search models, confirm namespace-qualified IDs and inspect selected model or dataset records. Preserve licenses, versions and task context without assuming benchmark execution.
4. Retain evidence using these columns: Model / dataset ID | Task | License | Available version / date | Metadata | Gaps. Mark absent fields unknown.
5. Load `evidence_brief`, write evidence-linked findings and open questions, and export Markdown/CSV only when client file tools are available.

## FAQ

### Which inputs should I confirm before starting?

`search_models` requires a deliberate choice of the supported inputs; `get_model` requires `id`; `get_dataset` requires `id`. Choose the operation that matches the supplied query or known record; ask for missing identifiers rather than guessing from names.

### How should I compare the returned records?

Align Model / dataset ID; Task; License before comparing. Keep supported observations separate from unavailable fields and list the specific follow-up evidence needed.

### What are the domain-specific scope limits?

Model and dataset metadata use separate repository IDs. Preserve revision, license, gating and card context; metadata does not grant download access, establish commercial rights or benchmark performance.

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
- **Sampling & Data Boundaries:** Model and dataset metadata use separate repository IDs. Preserve revision, license, gating and card context; metadata does not grant download access, establish commercial rights or benchmark performance.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Related MCP Servers

[Browse the server catalog](https://github.com/siopenany/just-mcps#mcp-server-catalog) for adjacent tasks. Each server has separate inputs and coverage.

- [gpu-rental-price-research-mcp](https://www.npmjs.com/package/@openanysi/gpu-rental-price-research-mcp): Read GPU rental-price snapshots and historical series for compute-budget research.
- [github-repository-research-mcp](https://www.npmjs.com/package/@openanysi/github-repository-research-mcp): Research public GitHub repositories, trending lists and known-user repositories.
- [academic-paper-research-mcp](https://www.npmjs.com/package/@openanysi/academic-paper-research-mcp): Research scholarly paper metadata, references, public peer reviews and research-data records for sourced literature briefs.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

# dex-liquidity-research-mcp: Dex Liquidity Research MCP

MCP server to research DEX pairs, pools and available liquidity or volume data. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/dex-liquidity-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/dex-liquidity-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research DEX pairs, pools and available liquidity or volume data. The server provides 3 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Match chain_id and pair_id, inspect new-pool samples or search pairs, and preserve token addresses and observation times. Token symbols alone do not establish pool identity.

A chain-specific pair/pool comparison with liquidity context and missing values.

**Best For / Not For**
- **Best For:** on-chain market-data researchers.
- **Best For:** Research DEX pair and pool observations on a specified chain.
- **Best For:** Separate token identity, pair identity and observed liquidity from trading safety claims.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why dex-liquidity-research-mcp?](#why-dex-liquidity-research-mcp)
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
    "dex-liquidity-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/dex-liquidity-research-mcp"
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

- **Without an API key:** Inspect `get_pairs` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Get pairs:** use `get_pairs` as an independent operation; inspect its inputs and available fields below.
- **List new pools:** use `list_new_pools` as an independent operation; inspect its inputs and available fields below.
- **Search pairs:** use `search_pairs` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Match chain_id and pair_id, inspect new-pool samples or search pairs, and preserve token addresses and observation times. Token symbols alone do not establish pool identity.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.

## Example Prompts

- "Research DEX pair and pool observations on a specified chain."
- "Inspect the chain and pair identifiers I supply before comparing the returned pool observations."
- "Separate token identity, pair identity and observed liquidity from trading safety claims."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why dex-liquidity-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Get pairs | Use `get_pairs` with `chain_id`, `pair_id` | Verify a pair on the intended chain |
| List new pools | Use `list_new_pools` with  | Observe new pools without assuming complete coverage |
| Search pairs | Use `search_pairs` with `query` | Disambiguate pairs using source addresses |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Research DEX pair and pool observations on a specified chain. | A chain-specific pair/pool comparison with liquidity context and missing values. |
| Check differences between records | Separate token identity, pair identity and observed liquidity from trading safety claims. | Chain  /  Pair / pool address  /  Token addresses  /  Observation time  /  Liquidity context  /  Gaps |
| Plan the next verification | Verify a pair on the intended chain; Observe new pools without assuming complete coverage; Disambiguate pairs using source addresses | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **6 tools**: 3 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `get_pairs` | `chain_id` (string, required); `pair_id` (string, required) | Get pairs | `chainId`, `pairAddress`, `baseToken`, `quoteToken`; fields and completeness are provider-dependent. |
| `list_new_pools` | `include` (string, optional); `include_gt_community_data` (boolean, optional); `page` (integer, optional) | List new pools | `id`, `type`, `attributes`, `relationships`; fields and completeness are provider-dependent. |
| `search_pairs` | `query` (string, required) | Search pairs | `chainId`, `pairAddress`, `baseToken`, `quoteToken`, `priceUsd`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

Exact chain/pair lookups, new-pool samples and pair search are separate operations. Preserve chain, pool address, quote token, currency, observation time and liquidity units. No swaps, trading recommendations or safety guarantees.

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
| research | Research DEX pair and pool observations on a specified chain. | Match chain_id and pair_id, inspect new-pool samples or search pairs, and preserve token addresses and observation times. Token symbols alone do not establish pool identity. |
| evidence_brief | A chain-specific pair/pool comparison with liquidity context and missing values. | Chain  /  Pair / pool address  /  Token addresses  /  Observation time  /  Liquidity context  /  Gaps |

### Companion Skill (Optional)

The [companion Skill](skills/dex-liquidity-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Inspect the chain and pair identifiers I supply before comparing the returned pool observations."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `get_pairs`, `list_new_pools`, `search_pairs`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Match chain_id and pair_id, inspect new-pool samples or search pairs, and preserve token addresses and observation times. Token symbols alone do not establish pool identity.
4. Retain evidence using these columns: Chain | Pair / pool address | Token addresses | Observation time | Liquidity context | Gaps. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A chain-specific pair/pool comparison with liquidity context and missing values. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Research DEX pair and pool observations on a specified chain. Match chain_id and pair_id, inspect new-pool samples or search pairs, and preserve token addresses and observation times. Token symbols alone do not establish pool identity.

### What evidence should I retain?

Chain | Pair / pool address | Token addresses | Observation time | Liquidity context | Gaps. A chain-specific pair/pool comparison with liquidity context and missing values.

### What are the domain-specific scope limits?

Exact chain/pair lookups, new-pool samples and pair search are separate operations. Preserve chain, pool address, quote token, currency, observation time and liquidity units. No swaps, trading recommendations or safety guarantees.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 3 data tools follow current OpenAny pricing. Inspect get_tool_info before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** Exact chain/pair lookups, new-pool samples and pair search are separate operations. Preserve chain, pool address, quote token, currency, observation time and liquidity units. No swaps, trading recommendations or safety guarantees.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

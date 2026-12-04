# hiring-signal-research-mcp: Hiring Signal Research MCP

MCP server to research company hiring signals and available public business changes. Built for Claude, Cursor and other AI agents. Powered by [OpenAny](https://openany.si/).

[![npm version](https://img.shields.io/npm/v/@openanysi/hiring-signal-research-mcp.svg)](https://www.npmjs.com/package/@openanysi/hiring-signal-research-mcp)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)

English | [简体中文](docs/README.zh-CN.md)

## Overview

Research company hiring signals and available public business changes. The server provides 2 read-only data tools and three free utility tools over local `stdio`. Your client agent selects calls, interprets evidence and writes reports using its own model. Supply the identifiers and filters listed in Tools Reference; each data call remains independent.

Search supported job criteria and confirm company_id_or_domain before reading company events. Retain posting and event dates; hiring activity is an observed signal rather than proof of growth or purchasing intent.

A company-signal brief with job evidence, dated events and hypotheses to verify.

**Best For / Not For**
- **Best For:** company researchers and B2B analysts.
- **Best For:** Compare job-listing observations with a supplied company's public events.
- **Best For:** Separate new postings, duplicates and company events before suggesting follow-up research.
- **Best For:** analyzing supplied records with sources and missing fields retained.
- **Not For:** operations or filters absent from Tools Reference, or treating a returned sample as complete coverage; see the domain FAQ.

## Table of Contents

- [Quick Start](#quick-start)
- [Key Features](#key-features)
- [Example Prompts](#example-prompts)
- [Why hiring-signal-research-mcp?](#why-hiring-signal-research-mcp)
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
    "hiring-signal-research-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "@openanysi/hiring-signal-research-mcp"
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

- **Without an API key:** Inspect `search_jobs` with `get_tool_info`, then load `get_workflow` with `workflow: "research", language: "en"`. Explain inputs and pricing without fetching data.
- **With an API key:** Ask the agent to inspect the relevant tool, request one scoped sample for your question, and preserve sources and missing fields in a research table.

## Key Features

- **Search jobs:** use `search_jobs` as an independent operation; inspect its inputs and available fields below.
- **Get company events:** use `get_company_events` as an independent operation; inspect its inputs and available fields below.
- **Research method:** Search supported job criteria and confirm company_id_or_domain before reading company events. Retain posting and event dates; hiring activity is an observed signal rather than proof of growth or purchasing intent.
- **Inspect before collection:** read current parameters and pricing before each request; uncertain outcomes are not automatically replayed.
- **Bilingual task guidance:** collection and reporting guides support analysis and available local exports with your own client model.
- **Related capability discovery:** inspect the OpenAny catalog when this domain needs another operation; discovery does not execute or install it.

## Example Prompts

- "Compare job-listing observations with a supplied company's public events."
- "Use the domain I provide to inspect company events and compare them with a relevant job-listing sample."
- "Separate new postings, duplicates and company events before suggesting follow-up research."
- "Use only the records I provide. Make no new data calls. Organize the evidence columns below, mark missing fields and list follow-up questions."

## Why hiring-signal-research-mcp?

| What You Care About | How We Handle It | Value to You |
| --- | --- | --- |
| Search jobs | Use `search_jobs` with  | Locate relevant observed hiring records |
| Get company events | Use `get_company_events` with `company_id_or_domain` | Check a confirmed company's dated public events |

## What You Can Build & Deliver

| Use Case | How the Agent Runs It | Typical Deliverables |
| --- | --- | --- |
| Answer the research question | Compare job-listing observations with a supplied company's public events. | A company-signal brief with job evidence, dated events and hypotheses to verify. |
| Check differences between records | Separate new postings, duplicates and company events before suggesting follow-up research. | Company ID / domain  /  Job or event source  /  Date  /  Observed signal  /  Alternative explanation  /  Gaps |
| Plan the next verification | Locate relevant observed hiring records; Check a confirmed company's dated public events | Sourced observations, counterexamples and open checks |

## Tools Reference

The server exposes **5 tools**: 2 data tools and 3 free keyless utilities. Each data tool maps to one request. The client decides subsequent calls and pages.

### Data Tools

| Tool | Parameters | Behavior | Typical Returned Fields |
| --- | --- | --- | --- |
| `search_jobs` | `company_id` (string, optional); `easy_apply` (string, optional); `employment_type` (string, optional); `experience_level` (string, optional); `function_id` (string, optional); `geo_id` (string, optional); `industry_id` (string, optional); `location` (string, optional); `page` (integer, optional); `posted_limit` (string, optional); `salary` (string, optional); `search` (string, optional); `sort_by` (string, optional); `under10_applicants` (string, optional); `workplace_type` (string, optional) | Search jobs | `id`, `title`, `url`, `company`, `location`; fields and completeness are provider-dependent. |
| `get_company_events` | `categories` (string, optional); `company_id_or_domain` (string, required); `found_at_from` (string, optional); `found_at_until` (string, optional); `limit` (integer, optional); `location` (string, optional); `page` (integer, optional) | Get company events | `id`, `attributes`, `relationships`; fields and completeness are provider-dependent. |

Responses are passed through rather than normalized into an invented common business schema. Inspect the returned payload before extracting fields or chaining identifiers. Optional fields may be missing. An input cursor is available only where listed above.

LinkedIn job postings and classified company news are separate signals; LinkedIn company IDs and company-event domains are different namespaces and are never resolved implicitly; a posting describes an advertised role; growth, headcount and actual hiring intent remain unverified. Match the supplied company domain, date window and job location. Contact discovery and outreach are excluded.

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
| research | Compare job-listing observations with a supplied company's public events. | Search supported job criteria and confirm company_id_or_domain before reading company events. Retain posting and event dates; hiring activity is an observed signal rather than proof of growth or purchasing intent. |
| evidence_brief | A company-signal brief with job evidence, dated events and hypotheses to verify. | Company ID / domain  /  Job or event source  /  Date  /  Observed signal  /  Alternative explanation  /  Gaps |

### Companion Skill (Optional)

The [companion Skill](skills/hiring-signal-research/SKILL.md) contains the same bilingual guides. Install it only if the client supports Skills; MCP guides work independently.

## End-to-End Example

**Prompt:** "Use the domain I provide to inspect company events and compare them with a relevant job-listing sample."

**How the Agent Executes:**

1. Load research, establish identifiers, scope and budget, and select the needed tools: `search_jobs`, `get_company_events`.
2. Inspect get_tool_info for current schemas and pricing. Make authorized calls only with confirmed identifiers and required inputs; do not fabricate IDs or append pages automatically.
3. Search supported job criteria and confirm company_id_or_domain before reading company events. Retain posting and event dates; hiring activity is an observed signal rather than proof of growth or purchasing intent.
4. Retain evidence using these columns: Company ID / domain | Job or event source | Date | Observed signal | Alternative explanation | Gaps. Mark absent fields unknown.
5. Load evidence_brief and produce the deliverable: A company-signal brief with job evidence, dated events and hypotheses to verify. Export Markdown/CSV only when the client has file tools.

## FAQ

### What research question does this package support?

Compare job-listing observations with a supplied company's public events. Search supported job criteria and confirm company_id_or_domain before reading company events. Retain posting and event dates; hiring activity is an observed signal rather than proof of growth or purchasing intent.

### What evidence should I retain?

Company ID / domain | Job or event source | Date | Observed signal | Alternative explanation | Gaps. A company-signal brief with job evidence, dated events and hypotheses to verify.

### What are the domain-specific scope limits?

LinkedIn job postings and classified company news are separate signals; LinkedIn company IDs and company-event domains are different namespaces and are never resolved implicitly; a posting describes an advertised role; growth, headcount and actual hiring intent remain unverified. Match the supplied company domain, date window and job location. Contact discovery and outreach are excluded.

### How much does this MCP cost?

The Apache-2.0 package has no MCP subscription fee. Three utilities are free and keyless; 2 data tools follow current OpenAny pricing. Inspect get_tool_info before calling. Client model costs are separate.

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
- **Sampling & Data Boundaries:** LinkedIn job postings and classified company news are separate signals; LinkedIn company IDs and company-event domains are different namespaces and are never resolved implicitly; a posting describes an advertised role; growth, headcount and actual hiring intent remain unverified. Match the supplied company domain, date window and job location. Contact discovery and outreach are excluded.
- **Reporting Standards:** Separate source data, observations, hypotheses and drafts. Mark unavailable facts as unknown.
- **Network & Privacy:** The server runs locally; catalog queries and business inputs are sent to OpenAny.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and guide maintenance.

## About OpenAny

[OpenAny](https://openany.si/) is a **B2A (Business-to-Agent) marketplace** for AI models, data and business APIs, tools/MCP servers and ready-to-call Runs. One OpenAny key provides pay-per-call access without a required monthly subscription.

Discover additional capabilities with `search_openany_capabilities` or connect the general [OpenAny MCP](https://mcp.openany.si/).

## License

[Apache-2.0](LICENSE)

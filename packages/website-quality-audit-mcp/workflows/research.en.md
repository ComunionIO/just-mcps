# Website Quality Audit: research guide

## Task

Discover sitemap URLs and inspect individual pages with technical and Lighthouse audit data. Select the tools and scope needed for the user's actual question.

## Method

Discover URLs, select a same-host HTML page, then submit exactly one page in each audit tasks array. Preserve device/run context and inspect task-level success before interpreting findings.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `list_sitemap_urls`, `inspect_page`, `run_lighthouse`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Page URL | Audit / task status | Device / run time | Observed issue | Evidence | Priority hypothesis

## Deliverable

Your agent can prepare a prioritized page-fix brief with audit evidence and scope notes.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Discover URLs, then audit selected pages individually. Each tasks array contains exactly one page. Check task-level success and retain run/device context. Lighthouse is a laboratory measurement, not field Core Web Vitals or an automatic whole-site audit.

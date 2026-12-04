# website-quality-audit-mcp: domain research

## Task

Inspect selected website pages and compare technical checks with Lighthouse observations.

## Method

Discover URLs, select a same-host HTML page, then submit exactly one page in each audit tasks array. Preserve device/run context and inspect task-level success before interpreting findings.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `list_sitemap_urls`, `inspect_page`, `run_lighthouse`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Page URL | Audit / task status | Device / run time | Observed issue | Evidence | Priority hypothesis

## Deliverable

A prioritized page-fix brief with audit evidence and scope notes.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Discover URLs, then audit selected pages individually. Each tasks array contains exactly one page. Check task-level success and retain run/device context. Lighthouse is a laboratory measurement, not field Core Web Vitals or an automatic whole-site audit.

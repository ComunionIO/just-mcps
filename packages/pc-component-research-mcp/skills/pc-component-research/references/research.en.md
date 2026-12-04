# pc-component-research-mcp: domain research

## Task

Research PC component records within a supplied category and country.

## Method

Select a supported component category and country, then inspect exact component IDs. Preserve sockets, units and source dates; report absent specification, seller-price or history sections as unavailable.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_components`, `get_component`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Component ID | Country / category | Socket / units | Available price / date | Missing sections

## Deliverable

A component shortlist with source-backed specifications and compatibility questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Read component listings and a supplied component ID with country context. A compatibility filter is not a full build validation; preserve sockets, units, prices and dates. No purchase or guaranteed system compatibility.

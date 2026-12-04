# airbnb-listing-research-mcp: domain research

## Task

Research Airbnb stay-listing samples for a supplied destination and trip context.

## Method

Set destination, dates, guest counts and needed filters in the request object. Compare only matching trip contexts, retaining currency and disclosed backup-filter limitations.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_stays`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Listing URL | Dates / guests | Filters | Currency / displayed rate | Source date | Price gaps

## Deliverable

A stay-listing comparison with trip assumptions, source links and unresolved price components.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 This package searches stays only. Provide a destination or explicit map bounds; dates, guests, fees and currency affect comparisons. It does not retrieve complete reviews or forecast occupancy or income.

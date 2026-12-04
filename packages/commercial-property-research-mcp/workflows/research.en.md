# commercial-property-research-mcp: domain research

## Task

Research commercial-property listings in a supplied market.

## Method

Search listings with supported criteria and inspect an exact listing reference. Preserve listing type, area units, asking terms and observation date.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_listings`, `get_listing`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Listing ID / URL | Market / type | Area / units | Asking terms | Date | Gaps

## Deliverable

A dated listing shortlist with missing commercial terms.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Research commercial property listing samples. A known listing ID/URL and an explicitly requested latest matching listing are different selectors; retain geography, listing time and quoted units. Listing facts are not an appraisal or investment advice.

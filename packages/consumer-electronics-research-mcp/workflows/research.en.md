# consumer-electronics-research-mcp: domain research

## Task

Compare phone model specifications and regional variants.

## Method

Search models, confirm exact IDs/URLs or supported queries, and inspect the selected phone records. Preserve variant, dimensions, units and source date.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_phones`, `get_phone`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Model ID / URL | Regional variant | Specification / units | Source date | Missing fields

## Deliverable

A model comparison with specification gaps and variant notes.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search phone models and read a supplied model ID/URL or explicit model query. Marketing names can cover regional variants; preserve version, dimensions, units and source date. Specifications are not lab measurements or purchase availability.

# macro-economic-research-mcp: domain research

## Task

Research an economic series and distinguish its observations from later revisions.

## Method

Discover the actual series ID, pass format=json, then inspect observations and vintage dates independently. Align units, frequency and seasonal adjustment before comparing values or discussing revisions.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_series`, `get_observations`, `get_vintage_dates`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Series ID | Units / frequency / adjustment | Observation date | Vintage date | Value | Revision context

## Deliverable

A series evidence table with observation, release/vintage context and revision questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Pass format="json" explicitly. Distinguish observation dates, publication dates and vintage dates; compare units and frequencies before interpreting changes. No automatic forecasting is included.

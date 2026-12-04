# energy-data-research-mcp: domain research

## Task

Compare electricity-price, demand and carbon-intensity observations in their own regions.

## Method

Select the bidding zone, country or regional context accepted by each tool. Preserve units, settlement interval, timezone and forecast/actual status rather than combining unlike series.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_electricity_prices`, `get_demand`, `get_carbon_intensity`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Series / region | Forecast or actual | Timezone / interval | Unit | Value | Source date

## Deliverable

A region- and unit-aware energy brief.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Electricity prices, demand and Great Britain carbon intensity are different series. Preserve bidding zone/country/region, units, settlement interval, forecast/actual status and timezone; do not compare unlike units or imply full-grid live coverage.

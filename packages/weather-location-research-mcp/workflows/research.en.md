# weather-location-research-mcp: domain research

## Task

Research forecasts for a supplied location with explicit units and time context.

## Method

Use supplied latitude/longitude for the forecast tool; use supplied US office/grid identifiers for the separate hourly tool. Align timezone and forecast issue time.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_forecast`, `get_us_hourly_forecast`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Coordinates or office/grid | Issue time | Forecast period | Timezone / units | Value | Gaps

## Deliverable

A location forecast table with units and freshness notes.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Coordinate forecasts and US office/grid hourly forecasts are independent inputs. Preserve coordinates, timezone, units, forecast issue time and lead time. The coordinate endpoint is catalogued as a public-test service, not a production uptime guarantee.

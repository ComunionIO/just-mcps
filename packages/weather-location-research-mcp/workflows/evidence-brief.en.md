# weather-location-research-mcp: evidence brief

Write from collected outputs of `get_forecast`, `get_us_hourly_forecast` or supplied records. Do not fetch again merely to write.

## Deliverable

A location forecast table with units and freshness notes.

## Contents

1. Research question: Research forecasts for a supplied location with explicit units and time context.
2. Method and coverage: Use supplied latitude/longitude for the forecast tool; use supplied US office/grid identifiers for the separate hourly tool. Align timezone and forecast issue time. State which checks ran and which were skipped.
3. Evidence table: Coordinates or office/grid | Issue time | Forecast period | Timezone / units | Value | Gaps.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Coordinate forecasts and US office/grid hourly forecasts are independent inputs. Preserve coordinates, timezone, units, forecast issue time and lead time. The coordinate endpoint is catalogued as a public-test service, not a production uptime guarantee.

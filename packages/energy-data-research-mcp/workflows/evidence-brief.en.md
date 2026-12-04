# energy-data-research-mcp: evidence brief

Write from collected outputs of `get_electricity_prices`, `get_demand`, `get_carbon_intensity` or supplied records. Do not fetch again merely to write.

## Deliverable

A region- and unit-aware energy brief.

## Contents

1. Research question: Compare electricity-price, demand and carbon-intensity observations in their own regions.
2. Method and coverage: Select the bidding zone, country or regional context accepted by each tool. Preserve units, settlement interval, timezone and forecast/actual status rather than combining unlike series. State which checks ran and which were skipped.
3. Evidence table: Series / region | Forecast or actual | Timezone / interval | Unit | Value | Source date.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Electricity prices, demand and Great Britain carbon intensity are different series. Preserve bidding zone/country/region, units, settlement interval, forecast/actual status and timezone; do not compare unlike units or imply full-grid live coverage.

# Energy Data Research: research guide

## Task

Research regional electricity demand, day-ahead prices and carbon-intensity data. Select the tools and scope needed for the user's actual question.

## Method

Select the bidding zone, country or regional context accepted by each tool. Preserve units, settlement interval, timezone and forecast/actual status rather than combining unlike series.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_electricity_prices`, `get_demand`, `get_carbon_intensity`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Series / region | Forecast or actual | Timezone / interval | Unit | Value | Source date

## Deliverable

Your agent can prepare a region- and unit-aware energy brief.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Electricity prices, demand and Great Britain carbon intensity are different series. Preserve bidding zone/country/region, units, settlement interval, forecast/actual status and timezone; do not compare unlike units or imply full-grid live coverage.

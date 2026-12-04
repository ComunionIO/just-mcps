# Weather Location Research: research guide

## Task

Retrieve location-based weather forecasts and available public weather data. Select the tools and scope needed for the user's actual question.

## Method

Use supplied latitude/longitude for the forecast tool; use supplied US office/grid identifiers for the separate hourly tool. Align timezone and forecast issue time.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_forecast`, `get_us_hourly_forecast`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Coordinates or office/grid | Issue time | Forecast period | Timezone / units | Value | Gaps

## Deliverable

Your agent can prepare a location forecast table with units and freshness notes.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Coordinate forecasts and US office/grid hourly forecasts are independent inputs. Preserve coordinates, timezone, units, forecast issue time and lead time. The coordinate endpoint is catalogued as a public-test service, not a production uptime guarantee.

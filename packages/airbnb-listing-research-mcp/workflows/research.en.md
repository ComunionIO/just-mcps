# Airbnb Listing Research: research guide

## Task

Research available Airbnb search results for supplied travel criteria. Select the tools and scope needed for the user's actual question.

## Method

Set destination, dates, guest counts and needed filters in the request object. Compare only matching trip contexts, retaining currency and disclosed backup-filter limitations.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_stays`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Listing URL | Dates / guests | Filters | Currency / displayed rate | Source date | Price gaps

## Deliverable

Your agent can prepare a stay-listing comparison with trip assumptions, source links and unresolved price components.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

This package searches stays only. Provide a destination or explicit map bounds; dates, guests, fees and currency affect comparisons. It does not retrieve complete reviews or forecast occupancy or income.

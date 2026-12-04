# Google Maps Business Research: research guide

## Task

Research Google Maps business listings and available place details for local-market briefs. Select the tools and scope needed for the user's actual question.

## Method

Choose a city, query and language, inspect listing identifiers, and keep the simple listing search separate from the two advanced one-task requests. Advanced requests use a one-element array with keyword, `language_code` and `location_name`.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_businesses`, `get_business_info`, `search_map_results`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Place ID / source | Location | Public website / contact when returned | Rating context | Coverage

## Deliverable

Your agent can prepare a local-business shortlist with public contact fields, source links and coverage notes.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

The two advanced tools accept one-element request arrays with keyword, `language_code` and `location_name`. Listings are samples, not a complete local-business database; no private operating data is returned.

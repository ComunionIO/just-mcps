# Commercial Property Research: research guide

## Task

Research commercial property listings and available details for supplied criteria. Select the tools and scope needed for the user's actual question.

## Method

Search listings with supported criteria and inspect an exact listing reference. Preserve listing type, area units, asking terms and observation date.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_listings`, `get_listing`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Listing ID / URL | Market / type | Area / units | Asking terms | Date | Gaps

## Deliverable

Your agent can prepare a dated listing shortlist with missing commercial terms.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Research commercial property listing samples. A known listing ID/URL and an explicitly requested latest matching listing are different selectors; retain geography, listing time and quoted units. Listing facts are not an appraisal or investment advice.

# Macroeconomic Research: research guide

## Task

Research economic series, observations and vintage metadata with date and unit context. Select the tools and scope needed for the user's actual question.

## Method

Discover the actual series ID, pass `format=json`, then inspect observations and vintage dates independently. Align units, frequency and seasonal adjustment before comparing values or discussing revisions.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_series`, `get_observations`, `get_vintage_dates`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Series ID | Units / frequency / adjustment | Observation date | Vintage date | Value | Revision context

## Deliverable

Your agent can prepare a series evidence table with observation, release/vintage context and revision questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Pass format="json" explicitly. Distinguish observation dates, publication dates and vintage dates; compare units and frequencies before interpreting changes. No automatic forecasting is included.

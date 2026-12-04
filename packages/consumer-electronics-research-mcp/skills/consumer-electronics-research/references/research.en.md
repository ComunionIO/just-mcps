# Consumer Electronics Research: research guide

## Task

Research phone specifications and available device comparison data. Select the tools and scope needed for the user's actual question.

## Method

Search models, confirm exact IDs/URLs or supported queries, and inspect the selected phone records. Preserve variant, dimensions, units and source date.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_phones`, `get_phone`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Model ID / URL | Regional variant | Specification / units | Source date | Missing fields

## Deliverable

Your agent can prepare a model comparison with specification gaps and variant notes.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search phone models and read a supplied model ID/URL or explicit model query. Marketing names can cover regional variants; preserve version, dimensions, units and source date. Specifications are not lab measurements or purchase availability.

# PC Component Research: research guide

## Task

Research PC component listings and available specification information. Select the tools and scope needed for the user's actual question.

## Method

Select a supported component category and country, then inspect exact component IDs. Preserve sockets, units and source dates; report absent specification, seller-price or history sections as unavailable.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_components`, `get_component`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Component ID | Country / category | Socket / units | Available price / date | Missing sections

## Deliverable

Your agent can prepare a component shortlist with source-backed specifications and compatibility questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Read component listings and a supplied component ID with country context. A compatibility filter is not a full build validation; preserve sockets, units, prices and dates. No purchase or guaranteed system compatibility.

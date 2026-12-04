# Home Improvement Product Research: research guide

## Task

Research home-improvement and furniture product listings for specification comparisons. Select the tools and scope needed for the user's actual question.

## Method

Search Home Depot and inspect a supplied IKEA product using their distinct request structures. Verify specifications and regional context before comparing.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_home_depot`, `get_ikea_product`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Product source | Identifier | Dimensions / units | Price context | Missing specifications

## Deliverable

Your agent can prepare a source-separated specification comparison.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Home Depot discovery and a supplied IKEA product URL are separate operations. Match store, market, variant and units. No purchase, inventory guarantee or inferred installation compatibility.

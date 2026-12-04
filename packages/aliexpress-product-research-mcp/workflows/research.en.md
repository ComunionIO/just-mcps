# AliExpress Product Research: research guide

## Task

Research AliExpress product search results and available product information. Select the tools and scope needed for the user's actual question.

## Method

Search products, select exact returned product references, and inspect details. Retain marketplace, variant, currency and collection time; compatible search backup coverage is disclosed separately.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_products`, `get_product`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Product reference | Market / variant | Price / currency | Collection time | Specification gaps

## Deliverable

Your agent can prepare a variant-aware product shortlist with price context and missing specifications.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Product search and known-product details only. Keep market, currency, variants and collection time separate; no reviews, verified sales or profit projections are included.

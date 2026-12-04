# 1688 Sourcing Research: research guide

## Task

Research 1688 products, factory search results and product details for sourcing briefs. Select the tools and scope needed for the user's actual question.

## Method

Search products with supported MOQ and price controls, search factories separately with their own sort options, and inspect details using confirmed item IDs. Keep quantity tiers, variants and currency with the observed offer.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_products`, `search_factories`, `get_product`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Item ID / factory source | Variant | Quantity / MOQ | Price / currency | Collection date | Verification question

## Deliverable

Your agent can prepare a sourcing shortlist with product references, factory leads and questions for supplier verification.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Factory search results are sourcing leads, not certified suppliers. Compare quantities, variants, currency and shipping terms; no inventory, profit or procurement outcome is guaranteed.

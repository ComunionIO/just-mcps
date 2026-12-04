# Walmart Product Research: research guide

## Task

Research Walmart product search results and available product information. Select the tools and scope needed for the user's actual question.

## Method

Search a retail keyword, confirm product references and inspect selected details. Keep variants, displayed price and collection date together, including any disclosed detail-backup differences.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_products`, `get_product`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Product ID / URL | Variant | Displayed price | Source date | Availability context

## Deliverable

Your agent can prepare a retail comparison table with product sources, variants and availability caveats.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search products and read a known product URL. Compare seller, shipping destination, variants and observation time; no review tool or checkout is included.

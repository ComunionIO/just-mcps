# Shopify Store Research: research guide

## Task

Read a known Shopify store's public products for catalogue and positioning research. Select the tools and scope needed for the user's actual question.

## Method

Use the verified store address in the catalogue request, inspect one bounded page, and compare returned product and variant records. Keep catalogue observations distinct from private orders, revenue and inventory guarantees.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `list_store_products`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Store URL | Product / variant | Available price | Collection date | Catalogue coverage | Missing metrics

## Deliverable

Your agent can prepare a store-catalogue brief with product structure, variants and missing business metrics.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Read a known store's public product catalogue one page at a time. A disabled public catalogue may return no data. Prices may lack currency and are not orders, sales, revenue or customer information.

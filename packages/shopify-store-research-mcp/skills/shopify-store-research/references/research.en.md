# shopify-store-research-mcp: domain research

## Task

Research the public product catalogue of a supplied Shopify store.

## Method

Use the verified store address in the catalogue request, inspect one bounded page, and compare returned product and variant records. Keep catalogue observations distinct from private orders, revenue and inventory guarantees.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `list_store_products`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Store URL | Product / variant | Available price | Collection date | Catalogue coverage | Missing metrics

## Deliverable

A store-catalogue brief with product structure, variants and missing business metrics.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Read a known store's public product catalogue one page at a time. A disabled public catalogue may return no data. Prices may lack currency and are not orders, sales, revenue or customer information.

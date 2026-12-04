# walmart-product-research-mcp: domain research

## Task

Compare Walmart product listings and available detail records.

## Method

Search a retail keyword, confirm product references and inspect selected details. Keep variants, displayed price and collection date together, including any disclosed detail-backup differences.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_products`, `get_product`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Product ID / URL | Variant | Displayed price | Source date | Availability context

## Deliverable

A retail comparison table with product sources, variants and availability caveats.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search products and read a known product URL. Compare seller, shipping destination, variants and observation time; no review tool or checkout is included.

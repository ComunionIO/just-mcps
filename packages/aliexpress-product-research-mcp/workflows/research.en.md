# aliexpress-product-research-mcp: domain research

## Task

Compare AliExpress product candidates for a specified sourcing need.

## Method

Search products, select exact returned product references, and inspect details. Retain marketplace, variant, currency and collection time; compatible search backup coverage is disclosed separately.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_products`, `get_product`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Product reference | Market / variant | Price / currency | Collection time | Specification gaps

## Deliverable

A variant-aware product shortlist with price context and missing specifications.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Product search and known-product details only. Keep market, currency, variants and collection time separate; no reviews, verified sales or profit projections are included.

# taobao-product-research-mcp: domain research

## Task

Compare Taobao and Tmall product records with available customer feedback.

## Method

Search by keyword and page, confirm item IDs, then choose detail or review reads for those items. Keep variants, price dates and review ordering explicit; do not add unsupported search filters.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_products`, `get_product`, `get_product_reviews`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Item ID / URL | Variant | Observed price / date | Review ordering | Feedback evidence | Missing fields

## Deliverable

A product-and-feedback comparison with source links and missing specification notes.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search accepts keyword and page only. Compare prices and variants within the returned sample; sorting, price-range and Tmall-only search filters are unavailable. Keep product variants, price dates and marketplace context explicit. Review samples do not establish actual sales, return rates or product quality.

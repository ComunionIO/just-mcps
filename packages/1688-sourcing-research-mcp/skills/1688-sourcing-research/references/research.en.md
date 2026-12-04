# 1688-sourcing-research-mcp: domain research

## Task

Build a 1688 shortlist for wholesale coffee accessories and factory leads.

## Method

Search products with supported MOQ and price controls, search factories separately with their own sort options, and inspect details using confirmed item IDs. Keep quantity tiers, variants and currency with the observed offer.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_products`, `search_factories`, `get_product`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Item ID / factory source | Variant | Quantity / MOQ | Price / currency | Collection date | Verification question

## Deliverable

A sourcing shortlist with product references, factory leads and questions for supplier verification.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Factory search results are sourcing leads, not certified suppliers. Compare quantities, variants, currency and shipping terms; no inventory, profit or procurement outcome is guaranteed.

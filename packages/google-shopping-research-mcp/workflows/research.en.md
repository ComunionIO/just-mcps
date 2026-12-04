# google-shopping-research-mcp: domain research

## Task

Compare Google Shopping result samples for a supplied product query and market.

## Method

Set query, country and language deliberately, then compare the returned shopping records. Preserve seller, variant, currency and observation time; later pages cannot reuse a different route's cursor.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_shopping`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Product query / market | Offer source | Variant / seller | Price / currency | Collection time | Missing conditions

## Deliverable

A market-specific offer comparison with source links and price-condition gaps.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Read Google Shopping result samples with explicit country and language where supported. Advertised price, shipping, tax, stock and seller identity are separate fields; results are not checkout offers or guaranteed lowest prices.

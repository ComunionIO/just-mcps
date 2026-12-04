# startup-acquisition-research-mcp: domain research

## Task

Build a research shortlist from business-acquisition listings.

## Method

Search available business listings, confirm listing identity, and inspect chosen detail records. Attribute financial and operating claims to their sources.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_businesses`, `get_acquisition_listing`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Listing ID / URL | Business context | Seller claim | Available date | Evidence gap | Follow-up

## Deliverable

A listing comparison with seller claims and due-diligence questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Research website and company-for-sale listings. Separate asking price, reported revenue, profit, period and seller claims. Discovery and exact/explicitly latest acquisition listings are separate tools; no valuation certification, negotiation or purchase.

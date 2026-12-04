# zillow-property-research-mcp: domain research

## Task

Compare property listing samples in a supplied housing market.

## Method

Choose location and buy/rent/sold operation, apply supported filters, and inspect a confirmed property reference. Keep listing status, units, prices and source dates aligned.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_properties`, `get_property`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Property reference | Location / operation | Listing status | Price / units | Source date | Missing facts

## Deliverable

A housing-listing comparison with status, price context and missing property facts.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Property search uses a region such as city or ZIP; detail reads use a specific listing URL. Asking price, sale history and estimated value have different meanings. No valuation guarantee, financing or transaction is included.

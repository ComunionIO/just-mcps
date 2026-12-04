# home-improvement-product-research-mcp: domain research

## Task

Compare supplied home-improvement product references.

## Method

Search Home Depot and inspect a supplied IKEA product using their distinct request structures. Verify specifications and regional context before comparing.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_home_depot`, `get_ikea_product`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Product source | Identifier | Dimensions / units | Price context | Missing specifications

## Deliverable

A source-separated specification comparison.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Home Depot discovery and a supplied IKEA product URL are separate operations. Match store, market, variant and units. No purchase, inventory guarantee or inferred installation compatibility.

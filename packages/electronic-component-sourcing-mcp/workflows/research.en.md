# electronic-component-sourcing-mcp: domain research

## Task

Research electronic-component candidates and distributor part records.

## Method

Search part numbers, inspect both exact_matches and products, and confirm manufacturer/MPN before selecting details. Preserve packaging, MOQ, quantity tiers and currency.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_components`, `get_component`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Manufacturer / MPN | Distributor part / URL | Packaging / MOQ | Quantity tier / currency | Source date | Gaps

## Deliverable

A part shortlist with identity, price-tier context and engineering questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Research components within the available distributor catalogue. Match manufacturer, MPN, distributor part number and packaging. Keep MOQ, currency and quantity tiers when returned. No cross-distributor price guarantee, ordering or engineering substitution certification is included.

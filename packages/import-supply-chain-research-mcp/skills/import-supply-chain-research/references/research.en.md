# import-supply-chain-research-mcp: domain research

## Task

Find import-company or supplier leads for a specified product category.

## Method

Search companies or suppliers by the exposed name/address mode, confirm the returned identity, and inspect supplier details only with a real supplier slug. Treat customs-derived relationships as dated observations.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_trade_entities`, `get_supplier`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Entity / supplier slug | Address | Source | Relationship date | Observation | Verification question

## Deliverable

A trade-entity shortlist with relationship evidence and verification questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search companies or suppliers; supplier details require a supplier slug. Customs-derived relationships can lag and do not prove a current commercial relationship.

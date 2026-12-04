# collectibles-price-research-mcp: domain research

## Task

Compare collectible price observations and trading-card metadata.

## Method

Search the intended category and region, verify exact item or card identities, and preserve edition, condition and transaction type. Card metadata is distinct from realized-sale evidence.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_collectibles`, `get_collectible`, `search_cards`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Item / card ID | Edition / region | Condition | Asking or sale | Currency / date | Source

## Deliverable

An edition-aware reference table with price-evidence limits.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Collectible price listings and trading-card metadata are different records. Match edition, set, region, condition and transaction type; asking prices are not realized sale prices or guaranteed resale value. No purchase or valuation certification.

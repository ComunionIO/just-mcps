# prediction-market-research-mcp: domain research

## Task

Research a prediction market and its available order-book observations.

## Method

Confirm market identity and outcomes, then use actual clobTokenIds for order-book requests. Preserve outcome mapping, observation time and settlement context.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_market`, `list_markets`, `get_order_books`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Market ID | Outcome / token ID | Observation time | Order-book scope | Settlement context | Gaps

## Deliverable

An outcome-specific market brief with source identity and liquidity caveats.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Market discovery, a known market ID and public order-book token IDs are distinct. Preserve outcomes, market state, bid/ask direction and timestamps; market prices are not calibrated probabilities or investment advice. No orders or bets.

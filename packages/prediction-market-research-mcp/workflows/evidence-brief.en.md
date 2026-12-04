# prediction-market-research-mcp: evidence brief

Write from collected outputs of `get_market`, `list_markets`, `get_order_books` or supplied records. Do not fetch again merely to write.

## Deliverable

An outcome-specific market brief with source identity and liquidity caveats.

## Contents

1. Research question: Research a prediction market and its available order-book observations.
2. Method and coverage: Confirm market identity and outcomes, then use actual clobTokenIds for order-book requests. Preserve outcome mapping, observation time and settlement context. State which checks ran and which were skipped.
3. Evidence table: Market ID | Outcome / token ID | Observation time | Order-book scope | Settlement context | Gaps.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Market discovery, a known market ID and public order-book token IDs are distinct. Preserve outcomes, market state, bid/ask direction and timestamps; market prices are not calibrated probabilities or investment advice. No orders or bets.

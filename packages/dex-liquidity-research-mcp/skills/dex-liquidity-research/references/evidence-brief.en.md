# dex-liquidity-research-mcp: evidence brief

Write from collected outputs of `get_pairs`, `list_new_pools`, `search_pairs` or supplied records. Do not fetch again merely to write.

## Deliverable

A chain-specific pair/pool comparison with liquidity context and missing values.

## Contents

1. Research question: Research DEX pair and pool observations on a specified chain.
2. Method and coverage: Match chain_id and pair_id, inspect new-pool samples or search pairs, and preserve token addresses and observation times. Token symbols alone do not establish pool identity. State which checks ran and which were skipped.
3. Evidence table: Chain | Pair / pool address | Token addresses | Observation time | Liquidity context | Gaps.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Exact chain/pair lookups, new-pool samples and pair search are separate operations. Preserve chain, pool address, quote token, currency, observation time and liquidity units. No swaps, trading recommendations or safety guarantees.

# dex-liquidity-research-mcp: domain research

## Task

Research DEX pair and pool observations on a specified chain.

## Method

Match chain_id and pair_id, inspect new-pool samples or search pairs, and preserve token addresses and observation times. Token symbols alone do not establish pool identity.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_pairs`, `list_new_pools`, `search_pairs`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Chain | Pair / pool address | Token addresses | Observation time | Liquidity context | Gaps

## Deliverable

A chain-specific pair/pool comparison with liquidity context and missing values.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Exact chain/pair lookups, new-pool samples and pair search are separate operations. Preserve chain, pool address, quote token, currency, observation time and liquidity units. No swaps, trading recommendations or safety guarantees.

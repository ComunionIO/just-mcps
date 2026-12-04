# Dex Liquidity Research: research guide

## Task

Research DEX pairs, pools and available liquidity or volume data. Select the tools and scope needed for the user's actual question.

## Method

Match `chain_id` and `pair_id`, inspect new-pool samples or search pairs, and preserve token addresses and observation times. Token symbols alone do not establish pool identity.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_pairs`, `list_new_pools`, `search_pairs`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Chain | Pair / pool address | Token addresses | Observation time | Liquidity context | Gaps

## Deliverable

Your agent can prepare a chain-specific pair/pool comparison with liquidity context and missing values.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Exact chain/pair lookups, new-pool samples and pair search are separate operations. Preserve chain, pool address, quote token, currency, observation time and liquidity units. No swaps, trading recommendations or safety guarantees.

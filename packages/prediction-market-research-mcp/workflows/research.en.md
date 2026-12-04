# Prediction Market Research: research guide

## Task

Research prediction-market events, prices and available order-book data. Select the tools and scope needed for the user's actual question.

## Method

Confirm market identity and outcomes, then use actual clobTokenIds for order-book requests. Preserve outcome mapping, observation time and settlement context.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_market`, `list_markets`, `get_order_books`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Market ID | Outcome / token ID | Observation time | Order-book scope | Settlement context | Gaps

## Deliverable

Your agent can prepare an outcome-specific market brief with source identity and liquidity caveats.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Market discovery, a known market ID and public order-book token IDs are distinct. Preserve outcomes, market state, bid/ask direction and timestamps; market prices are not calibrated probabilities or investment advice. No orders or bets.

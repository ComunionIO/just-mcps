# Crypto Market Research: research guide

## Task

Research cryptocurrency market metadata and available historical observations. Select the tools and scope needed for the user's actual question.

## Method

Confirm coin IDs, select `vs_currency` and the requested chart period, then keep market lists, asset metadata and chart observations separate. Retain collection time and quote-currency units.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `list_coin_markets`, `get_coin`, `get_coin_chart`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Coin ID | Quote currency | Observation / collection time | Market or chart scope | Values | Missing fields

## Deliverable

Your agent can prepare an asset comparison with identifiers, quote currency, historical scope and missing values.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Market lists, coin metadata and chart observations are separate operations. Match asset IDs, quote currency, time and exchange coverage. No trading, investment recommendation or return guarantee is included.

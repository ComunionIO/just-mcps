# Hyperliquid Perps Research: research guide

## Task

Research Hyperliquid perpetual-market metadata, candles and historical funding rates. Select the tools and scope needed for the user's actual question.

## Method

Choose the exact `request.type` for each tool. Candles use nested req with coin, interval and epoch-millisecond start/end times; funding history uses its own coin and startTime fields.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_perpetual_metadata`, `get_candles`, `get_funding_history`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Coin / dex | Request type | Interval | Epoch-ms range | Observation | Source context

## Deliverable

Your agent can prepare a symbol-aligned market table with interval and time-unit context.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Read perpetual-market metadata, candle snapshots and historical funding through their distinct read-only request types. Use epoch milliseconds and verified asset symbols; OHLCV and funding observations are not positions, orders or forecasts.

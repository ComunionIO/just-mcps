# hyperliquid-perps-research-mcp: domain research

## Task

Compare Hyperliquid perpetual metadata, candles and funding observations.

## Method

Choose the exact request.type for each tool. Candles use nested req with coin, interval and epoch-millisecond start/end times; funding history uses its own coin and startTime fields.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_perpetual_metadata`, `get_candles`, `get_funding_history`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Coin / dex | Request type | Interval | Epoch-ms range | Observation | Source context

## Deliverable

A symbol-aligned market table with interval and time-unit context.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Read perpetual-market metadata, candle snapshots and historical funding through their distinct read-only request types. Use epoch milliseconds and verified asset symbols; OHLCV and funding observations are not positions, orders or forecasts.

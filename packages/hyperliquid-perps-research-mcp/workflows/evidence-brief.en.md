# hyperliquid-perps-research-mcp: evidence brief

Write from collected outputs of `get_perpetual_metadata`, `get_candles`, `get_funding_history` or supplied records. Do not fetch again merely to write.

## Deliverable

A symbol-aligned market table with interval and time-unit context.

## Contents

1. Research question: Compare Hyperliquid perpetual metadata, candles and funding observations.
2. Method and coverage: Choose the exact request.type for each tool. Candles use nested req with coin, interval and epoch-millisecond start/end times; funding history uses its own coin and startTime fields. State which checks ran and which were skipped.
3. Evidence table: Coin / dex | Request type | Interval | Epoch-ms range | Observation | Source context.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Read perpetual-market metadata, candle snapshots and historical funding through their distinct read-only request types. Use epoch milliseconds and verified asset symbols; OHLCV and funding observations are not positions, orders or forecasts.

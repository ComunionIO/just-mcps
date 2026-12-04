# crypto-market-research-mcp: domain research

## Task

Compare market observations for identified crypto assets in one quote currency.

## Method

Confirm coin IDs, select vs_currency and the requested chart period, then keep market lists, asset metadata and chart observations separate. Retain collection time and quote-currency units.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `list_coin_markets`, `get_coin`, `get_coin_chart`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Coin ID | Quote currency | Observation / collection time | Market or chart scope | Values | Missing fields

## Deliverable

An asset comparison with identifiers, quote currency, historical scope and missing values.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Market lists, coin metadata and chart observations are separate operations. Match asset IDs, quote currency, time and exchange coverage. No trading, investment recommendation or return guarantee is included.

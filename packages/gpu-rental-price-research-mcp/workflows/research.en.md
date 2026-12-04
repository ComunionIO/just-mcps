# gpu-rental-price-research-mcp: domain research

## Task

Compare GPU rental-price index snapshots and history for a supplied series.

## Method

Choose h100, h200, b200 or b300, compare snapshot/history for the same series, and retain USD per GPU-hour, as_of and attribution. A history cursor stays with its original series.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_gpu_price_snapshot`, `get_gpu_price_history`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Series | Observation date | USD/GPU-hour | as_of | Price dispersion | Attribution

## Deliverable

An index-based compute-budget reference with dates and price-dispersion context.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Reference index series are h100, h200, b200 and b300, in USD per GPU-hour. Keep observation date, as_of and attribution. stability_band is the standard deviation of provider prices, not a min/max range. No stock, booking or supplier quote is offered.

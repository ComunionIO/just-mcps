# GPU Rental Price Index Research: research guide

## Task

Read GPU rental-price snapshots and historical series for reference compute-budget research. Select the tools and scope needed for the user's actual question.

## Method

Choose h100, h200, b200 or b300, compare snapshot/history for the same series, and retain USD per GPU-hour, `as_of` and attribution. A history cursor stays with its original series.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_gpu_price_snapshot`, `get_gpu_price_history`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Series | Observation date | USD/GPU-hour | `as_of` | Price dispersion | Attribution

## Deliverable

Your agent can prepare an index-based compute-budget reference with dates and price-dispersion context.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Reference index series are h100, h200, b200 and b300, in USD per GPU-hour. Keep observation date, `as_of` and attribution. `stability_band` is the standard deviation of provider prices, not a min/max range. No stock, booking or supplier quote is offered.

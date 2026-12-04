# gpu-rental-price-research-mcp: evidence brief

Write from collected outputs of `get_gpu_price_snapshot`, `get_gpu_price_history` or supplied records. Do not fetch again merely to write.

## Deliverable

An index-based compute-budget reference with dates and price-dispersion context.

## Contents

1. Research question: Compare GPU rental-price index snapshots and history for a supplied series.
2. Method and coverage: Choose h100, h200, b200 or b300, compare snapshot/history for the same series, and retain USD per GPU-hour, as_of and attribution. A history cursor stays with its original series. State which checks ran and which were skipped.
3. Evidence table: Series | Observation date | USD/GPU-hour | as_of | Price dispersion | Attribution.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Reference index series are h100, h200, b200 and b300, in USD per GPU-hour. Keep observation date, as_of and attribution. stability_band is the standard deviation of provider prices, not a min/max range. No stock, booking or supplier quote is offered.

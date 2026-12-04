# GPU Rental Price Index Research: research

1. Clarify the question, supplied identifiers, marketplace or jurisdiction, dates, sample limits and spending cap.
2. Inspect the relevant tools: `get_gpu_price_snapshot`, `get_gpu_price_history`. Select only the calls needed for this question.
3. Run the discovery tool when available, or ask for the exact identifier required by a lookup. Inspect actual records before reusing an ID or URL. Never substitute account, content and product identifiers for one another.
4. Request one page or record at a time. Carry a cursor only into the same tool and query context. Do not infer additional input parameters from response metadata.
5. Compare like-for-like records. Keep source links, dates, sample counts and unavailable fields. Use supplied materials without new calls when the user requests it.
6. Produce a sourced comparison table and an observation-led brief. The client model performs all analysis and writes local CSV/Markdown only when it has file tools.

## Evidence table

| Record / source link | Identifier | Collected / source date | Observed facts | Missing fields | Research implication |
| --- | --- | --- | --- | --- | --- |

## Stop conditions

Stop on missing required input, an unaffordable quote, an uncertain execution or a mismatched identifier. Do not retry to conceal an empty or partial sample. Request missing inputs or use the general OpenAny catalog for capabilities outside this package.

## Package scope

Read GPU rental-price snapshots and historical series for reference compute-budget research.

Reference index series are h100, h200, b200 and b300, in USD per GPU-hour. Keep observation date, as_of and attribution. stability_band is the standard deviation of provider prices, not a min/max range. No stock, booking or supplier quote is offered.

## Task-specific method

Select the requested GPU series and period. Compare snapshot and history only for the same series and units. Preserve series when sending a cursor copied from that history query; never construct a cursor. Use as_of for freshness and preserve attribution. Report cost scenarios as index-based estimates.

series | observation date | USD/GPU-hour | as_of | price dispersion | attribution

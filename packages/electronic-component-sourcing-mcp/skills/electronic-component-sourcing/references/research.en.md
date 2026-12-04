# Electronic Component Sourcing Research: research

1. Clarify the question, supplied identifiers, marketplace or jurisdiction, dates, sample limits and spending cap.
2. Inspect the relevant tools: `search_components`, `get_component`. Select only the calls needed for this question.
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

Search electronic component catalogues and inspect distributor part details for BOM sourcing research.

Research components within the available distributor catalogue. Match manufacturer, MPN, distributor part number and packaging. Keep MOQ, currency and quantity tiers when returned. No cross-distributor price guarantee, ordering or engineering substitution certification is included.

## Task-specific method

Search the desired MPN or function, inspect exact matches, and use a returned product URL or distributor part number for details. If supplying an MPN directly, include manufacturer. Compare only matching packaging, quantities and currency, and flag unverified engineering equivalence.

manufacturer | MPN | distributor part number | packaging/MOQ | quantity/currency/price | source URL

`get_component` requires `url`, `distributor_part_number`, or both `manufacturer_part_number` and `manufacturer`. Search can return `exact_matches` even when `products` is empty; inspect both before concluding there are no results. Match the selected manufacturer and part URL, and compare price tiers with their packaging and minimum quantities.

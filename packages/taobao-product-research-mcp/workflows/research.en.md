# Taobao Product Research: research

1. Clarify the question, supplied identifiers, marketplace or jurisdiction, dates, sample limits and spending cap.
2. Inspect the relevant tools: `search_products`, `get_product`, `get_product_reviews`. Select only the calls needed for this question.
3. Run the discovery tool when available, or ask for the exact identifier required by a lookup. Inspect actual records before reusing an ID or URL. Never substitute account, content and product identifiers for one another.
4. For `search_products`, provide `query` and optional `page` starting at 1. Use exact returned `item_id` strings for `get_product` and `get_product_reviews`; check product/review identifiers before combining records. Review pagination uses `page`, with optional `order` of `feedbackdate` or `general`. Never pass a search page as a review continuation.
5. Compare like-for-like records. Keep source links, dates, sample counts and unavailable fields. Use supplied materials without new calls when the user requests it.
6. Produce a sourced comparison table and an observation-led brief. The client model performs all analysis and writes local CSV/Markdown only when it has file tools.

## Evidence table

| Record / source link | Identifier | Collected / source date | Observed facts | Missing fields | Research implication |
| --- | --- | --- | --- | --- | --- |

## Stop conditions

Stop on missing required input, an unaffordable quote, an uncertain execution or a mismatched identifier. Do not retry to conceal an empty or partial sample. Request missing inputs or use the general OpenAny catalog for capabilities outside this package.

## Package scope

Research Taobao and Tmall products and available review samples.

Keep product variants, price dates and marketplace context explicit. Review samples do not establish actual sales, return rates or product quality.

## Search and identifier boundaries

Search supports `query` and `page` only. Sorting, price-range and Tmall-only search filters are unavailable; reject those arguments rather than ignoring them. Your client may filter the collected sample, labeling it as sample analysis. Preserve string `item_id` values and source links. Do not substitute a fixture or another product ID when an identifier is missing.

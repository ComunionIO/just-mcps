# Product research playbook

## Frame the comparison

Extract the user's decision: discover candidates, compare supplied products, or assess a proposed positioning. Retain the target market, buyer/use case, price constraints, non-negotiable attributes and desired output. Do not add a profitability or recent-sales forecast to a product-comparison task. Use the shared research rules alongside this playbook.

## Choose the appropriate branch

- Supplied URLs: start with those references; skip search unless the user needs alternatives.
- Keyword discovery: inspect search_shop_products and search the approved keyword with an explicit country. For US research, a modest limit can control the requested sample within 1–30. Other countries may return a different count.
- Supplied evidence sufficient: compare it directly and identify its age/coverage; do not collect again simply to follow a fixed workflow.
- Category-wide ranking or historical sales required: explain the unavailable function and offer catalog discovery. A category phrase in query is keyword research, not a category-ID filter.

Build a small shortlist from actual returned references. Keep a candidate if it is relevant to the requested use case and has enough evidence to investigate. Separate obvious mismatches from unknown attributes: unknown material or market is not evidence of poor quality. Deduplicate stable product URLs/IDs and explain unresolved near-duplicates. Do not generate a product URL from a guessed ID when no reliable source URL is available.

## Enrich only material gaps

Inspect get_shop_product before each selected product's detail request. Add reviews only if buyer feedback will change the comparison. Align requested region and report each response's available market/currency evidence. Never auto-fetch every result or read every review page.

Record returned title, price/currency, seller, rating, review count, sales display and distinguishing attributes only when present. Retain definitions, variants and timestamps. Do not compare a range with a point estimate as if they were the same measure. A sales display with no explicit window stays an unspecified-window counter.

## Make the decision traceable

Compare by the user's stated criteria. If no weights were provided, use a qualitative criterion table; do not invent a calibrated numerical score. If provisional weights are useful, label them as assumptions and retain the underlying evidence. Evaluate product fit separately from evidence completeness. No returned field should become a claim of margin, conversion, defect rate or future sales.

For each shortlisted option, state one supported advantage, one material uncertainty and which user criterion it affects. A reasonable conclusion may be that the current sample does not support choosing a winner.

## Deliverable template

### Research brief and coverage

Market and currency groups; buyer/use case; supplied criteria; search terms or supplied URLs; collection time; number of unique products examined; details/review pages actually read; missing sources.

| Candidate / actual URL or ID | Market / currency | Returned facts and evidence keys | Fit to stated criteria | Missing or conflicting facts | Suggested next check |
| --- | --- | --- | --- | --- | --- |

### Criterion comparison

| User criterion | Comparable observation | Candidate differences | Evidence keys | What remains unknown |
| --- | --- | --- | --- | --- |

Finish with a supported shortlist or an explicit insufficient-evidence conclusion. If requested and client file tools exist, export the candidate table and coverage note; otherwise return saveable text.

## Stop and review

Stop when the requested comparison can be made, the authorized sample is exhausted, or remaining gaps cannot be filled by these tools. Do not keep searching until a preferred answer appears. Before delivery, verify each source reference, currency/window comparability, unknown field and conclusion. If only prices were returned, report a price comparison and the missing quality evidence rather than inventing a quality ranking.

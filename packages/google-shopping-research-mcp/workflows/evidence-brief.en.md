# google-shopping-research-mcp: evidence brief

Write from collected outputs of `search_shopping` or supplied records. Do not fetch again merely to write.

## Deliverable

A market-specific offer comparison with source links and price-condition gaps.

## Contents

1. Research question: Compare Google Shopping result samples for a supplied product query and market.
2. Method and coverage: Set query, country and language deliberately, then compare the returned shopping records. Preserve seller, variant, currency and observation time; later pages cannot reuse a different route's cursor. State which checks ran and which were skipped.
3. Evidence table: Product query / market | Offer source | Variant / seller | Price / currency | Collection time | Missing conditions.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Read Google Shopping result samples with explicit country and language where supported. Advertised price, shipping, tax, stock and seller identity are separate fields; results are not checkout offers or guaranteed lowest prices.

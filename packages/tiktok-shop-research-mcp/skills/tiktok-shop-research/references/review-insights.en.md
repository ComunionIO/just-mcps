# Review insights playbook

## Define the sample

Use an actual product URL supplied by the user or returned by a source. Identify the intended shop region, whether products/variants need separate treatment, and the question to answer: buying objections, usage problems, positive scenarios or messaging gaps. If supplied reviews already answer it, work from those and state their coverage.

Inspect get_shop_product_reviews. Start explicitly at page 1 and preserve the requested region. Review pagination is 1-based page, not cursor. Request a later page only when the returned information supports continuation and it will add material evidence within scope. Do not infer a date window or all-review access from a total count.

## Establish what is actually readable

Inspect the returned payload before counting. A US sample verified on 2026-12-01 used `payload.data.output.data.reviews` in the MCP result; it contained five records, including two with blank text. This is an observed example, not a guarantee that every response has the same shape. Identify actual records and available IDs, text, ratings, dates and variants. Record extraction decisions when the shape is ambiguous. Missing or image-only text is not a readable opinion unless the client separately supports and is authorized to analyze it.

Deduplicate primarily by stable IDs. If IDs are missing, disclose a conservative fallback such as identical text plus available date/variant fields, and retain uncertainty. Keep products and variants distinguishable. Record raw records, unique records, readable-text records, non-text records, pages attempted/read and continuation limitations without pretending these are unique-user counts.

## Group themes with evidence

Assign a record to zero or more explicit themes: a question, objection, reported problem, favorable scenario or expectation mismatch. Separate what the reviewer said from an analyst's proposed cause. Keep contradictory examples and conditions instead of forcing a single narrative.

Count the collected records that mention each theme, not the number of sentences or repeated phrases. A record can belong to multiple themes, so theme counts need not sum to the sample size. If reporting a proportion, state the exact denominator and sample limitations; do not extrapolate to the whole product. Preserve short representative excerpts with actual source references when available.

## Translate findings into useful next steps

For each material theme, identify a question the seller/product owner should confirm and a possible messaging or product-investigation response. Treat a reported experience as a report, not proof of a universal defect. Positive feedback from a competitor is research evidence, not a testimonial for the user's product.

## Deliverable template

### Coverage

Product/source references; market; actual pages; raw/unique/readable/non-text record counts where determinable; deduplication method; collection time; date/variant coverage; continuation and missing-field limits.

| Theme | Records mentioning it / stated denominator | Representative evidence key or excerpt | Relevant product / variant | Interpretation and uncertainty | Question or action to consider |
| --- | --- | --- | --- | --- | --- |

List unresolved buyer questions and supported messaging opportunities separately from observed feedback. If there are no usable reviews, return a coverage/gap note and a request for material or broader discovery rather than a fabricated theme table.

## Stop and review

Stop when the requested question is answered, the sample/page scope is exhausted, no reliable continuation information exists, or request outcome is unknown. Check that every count has a unit, every quoted claim has a source where available, and no image-only or duplicate record is presented as an independent written opinion.

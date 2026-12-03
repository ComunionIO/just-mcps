# Content opportunities and briefs

## Goal and inputs

Turn supplied SEO evidence, keyword samples, or a declared keyword list into explainable content priorities and original briefs, grounded in the real product, audience, and business goal. Declare market language, location, brand exclusions, existing content, product facts, and task budget. Sufficient supplied evidence requires no new collection.

## Steps

1. List sources and coverage gaps. If using a keyword_gap result, inherit its sample limitations; do not promote a sample difference into a whole-site fact.
2. Select candidate terms locally using audience tasks, business relevance, and existing content. Normalize only for deduplication while preserving original wording. Do not automatically expand seed terms or collect metrics for every gap.
3. If metrics are needed, inspect get_keyword_metrics and current pricing and quantity limits. Choose one small batch with explicit language and location, then make one request within the existing authorization and budget. Let the client decide any additional batch.
4. Match returned terms to inputs and preserve missing, unmatched, and duplicate records. Use only available fields. Empty results, missing fields, and errors are not zero search volume.
5. Distinguish search volume, CPC, advertising competition, organic difficulty, intent, and dataset date. If deriving a priority score, explain inputs, weights, and unknown-value handling; qualitative groups are also valid.
6. For each opportunity, state the audience question, product relevance, evidence, proposed page type, and hypothesis. Cite returned intent only when present; label your own intent interpretation as an inference.
7. Create an original brief with title directions, core questions, an outline, missing product facts, an appropriate action, and validation metrics. Do not claim to have read unavailable competitor pages, copy their content, or promise rankings, traffic, conversions, or revenue.
8. Separate proposed validation from execution. Publishing, site changes, page reading, and ongoing monitoring need their own tools and task scope. This package does not perform them. Save Markdown/CSV through client tools when available.

## Output template

| Keyword/topic | Business relevance | Observed metrics and dates | Evidence and unknowns | Priority rationale | Brief direction | Hypothesis to validate |
| --- | --- | --- | --- | --- | --- | --- |

Include location, language, sampling scope, sources, request IDs, collection times, and available cost records. Separate established facts from creative suggestions in each brief. With insufficient data, return questions and useful local analysis rather than making paid requests to fill a table.

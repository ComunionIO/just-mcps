# website-quality-audit-mcp: evidence brief

Write from collected outputs of `list_sitemap_urls`, `inspect_page`, `run_lighthouse` or supplied records. Do not fetch again merely to write.

## Deliverable

A prioritized page-fix brief with audit evidence and scope notes.

## Contents

1. Research question: Inspect selected website pages and compare technical checks with Lighthouse observations.
2. Method and coverage: Discover URLs, select a same-host HTML page, then submit exactly one page in each audit tasks array. Preserve device/run context and inspect task-level success before interpreting findings. State which checks ran and which were skipped.
3. Evidence table: Page URL | Audit / task status | Device / run time | Observed issue | Evidence | Priority hypothesis.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Discover URLs, then audit selected pages individually. Each tasks array contains exactly one page. Check task-level success and retain run/device context. Lighthouse is a laboratory measurement, not field Core Web Vitals or an automatic whole-site audit.

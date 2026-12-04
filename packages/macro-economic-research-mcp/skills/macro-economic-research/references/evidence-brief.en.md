# macro-economic-research-mcp: evidence brief

Write from collected outputs of `search_series`, `get_observations`, `get_vintage_dates` or supplied records. Do not fetch again merely to write.

## Deliverable

A series evidence table with observation, release/vintage context and revision questions.

## Contents

1. Research question: Research an economic series and distinguish its observations from later revisions.
2. Method and coverage: Discover the actual series ID, pass format=json, then inspect observations and vintage dates independently. Align units, frequency and seasonal adjustment before comparing values or discussing revisions. State which checks ran and which were skipped.
3. Evidence table: Series ID | Units / frequency / adjustment | Observation date | Vintage date | Value | Revision context.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Pass format="json" explicitly. Distinguish observation dates, publication dates and vintage dates; compare units and frequencies before interpreting changes. No automatic forecasting is included.

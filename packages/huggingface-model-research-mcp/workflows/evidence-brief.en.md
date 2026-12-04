# huggingface-model-research-mcp: evidence brief

Write from collected outputs of `search_models`, `get_model`, `get_dataset` or supplied records. Do not fetch again merely to write.

## Deliverable

A model/data shortlist with metadata and suitability questions.

## Contents

1. Research question: Research model and dataset metadata for an ML shortlist.
2. Method and coverage: Search models, confirm namespace-qualified IDs and inspect selected model or dataset records. Preserve licenses, versions and task context without assuming benchmark execution. State which checks ran and which were skipped.
3. Evidence table: Model / dataset ID | Task | License | Available version / date | Metadata | Gaps.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Model and dataset metadata use separate repository IDs. Preserve revision, license, gating and card context; metadata does not grant download access, establish commercial rights or benchmark performance.

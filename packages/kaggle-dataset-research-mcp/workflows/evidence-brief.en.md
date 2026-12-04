# kaggle-dataset-research-mcp: evidence brief

Write from collected outputs of `search_datasets`, `get_dataset` or supplied records. Do not fetch again merely to write.

## Deliverable

A dataset shortlist with metadata, license questions and suitability gaps.

## Contents

1. Research question: Find dataset candidates for a supplied research topic and inspect their metadata.
2. Method and coverage: Search relevant Kaggle records, confirm the returned dataset identity, and read details for selected IDs. Preserve license, update and size context when available rather than assuming a downloaded dataset. State which checks ran and which were skipped.
3. Evidence table: Dataset ID / source | Topic / description | Update date | License | Available size | Suitability gaps.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Search dataset metadata and read a known owner/slug record. Verify version, license and download access independently. No automatic download or data-quality guarantee is included.

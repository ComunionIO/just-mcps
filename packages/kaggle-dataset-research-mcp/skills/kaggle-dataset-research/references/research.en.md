# kaggle-dataset-research-mcp: domain research

## Task

Find dataset candidates for a supplied research topic and inspect their metadata.

## Method

Search relevant Kaggle records, confirm the returned dataset identity, and read details for selected IDs. Preserve license, update and size context when available rather than assuming a downloaded dataset.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_datasets`, `get_dataset`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Dataset ID / source | Topic / description | Update date | License | Available size | Suitability gaps

## Deliverable

A dataset shortlist with metadata, license questions and suitability gaps.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search dataset metadata and read a known owner/slug record. Verify version, license and download access independently. No automatic download or data-quality guarantee is included.

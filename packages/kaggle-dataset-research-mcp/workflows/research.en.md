# Kaggle Dataset Research: research guide

## Task

Research Kaggle dataset metadata and available dataset descriptions. Select the tools and scope needed for the user's actual question.

## Method

Search relevant Kaggle records, confirm the returned dataset identity, and read details for selected IDs. Preserve license, update and size context when available rather than assuming a downloaded dataset.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_datasets`, `get_dataset`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Dataset ID / source | Topic / description | Update date | License | Available size | Suitability gaps

## Deliverable

Your agent can prepare a dataset shortlist with metadata, license questions and suitability gaps.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search dataset metadata and read a known owner/slug record. Verify version, license and download access independently. No automatic download or data-quality guarantee is included.

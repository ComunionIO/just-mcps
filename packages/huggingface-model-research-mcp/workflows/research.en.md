# Huggingface Model Research: research guide

## Task

Research Hugging Face model and dataset metadata for model selection briefs. Select the tools and scope needed for the user's actual question.

## Method

Search models, confirm namespace-qualified IDs and inspect selected model or dataset records. Preserve licenses, versions and task context without assuming benchmark execution.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_models`, `get_model`, `get_dataset`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Model / dataset ID | Task | License | Available version / date | Metadata | Gaps

## Deliverable

Your agent can prepare a model/data shortlist with metadata and suitability questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Model and dataset metadata use separate repository IDs. Preserve revision, license, gating and card context; metadata does not grant download access, establish commercial rights or benchmark performance.

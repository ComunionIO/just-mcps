# huggingface-model-research-mcp: domain research

## Task

Research model and dataset metadata for an ML shortlist.

## Method

Search models, confirm namespace-qualified IDs and inspect selected model or dataset records. Preserve licenses, versions and task context without assuming benchmark execution.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_models`, `get_model`, `get_dataset`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Model / dataset ID | Task | License | Available version / date | Metadata | Gaps

## Deliverable

A model/data shortlist with metadata and suitability questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Model and dataset metadata use separate repository IDs. Preserve revision, license, gating and card context; metadata does not grant download access, establish commercial rights or benchmark performance.

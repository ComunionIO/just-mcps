# 3d-print-model-research-mcp: domain research

## Task

Research printed examples and supplied 3D-model records.

## Method

Search Thingiverse makes as user-shared print examples, then inspect known MakerWorld or Thingiverse model IDs in their own namespaces. Preserve creator, license and print context.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_print_makes`, `get_makerworld_model`, `get_thingiverse_model`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Make / model ID | Platform | Creator | License | Print context | Source

## Deliverable

A print-reference board with model provenance and license questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Thingiverse makes are user-shared printed examples, not a model catalogue. Known Thingiverse and MakerWorld model IDs are separate namespaces. Preserve authors, licenses, model links and print context; no file download, slicing or license assumption.

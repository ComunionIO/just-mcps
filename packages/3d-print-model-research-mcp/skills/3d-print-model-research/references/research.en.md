# 3D Print Model Research: research guide

## Task

Research physical-print examples and available metadata for known 3D-print models. Select the tools and scope needed for the user's actual question.

## Method

Search Thingiverse makes as user-shared print examples, then inspect known MakerWorld or Thingiverse model IDs in their own namespaces. Preserve creator, license and print context.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_print_makes`, `get_makerworld_model`, `get_thingiverse_model`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Make / model ID | Platform | Creator | License | Print context | Source

## Deliverable

Your agent can prepare a print-reference board with model provenance and license questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Thingiverse makes are user-shared printed examples, not a model catalogue. Known Thingiverse and MakerWorld model IDs are separate namespaces. Preserve authors, licenses, model links and print context; no file download, slicing or license assumption.

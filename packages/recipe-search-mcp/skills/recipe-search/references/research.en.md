# recipe-search-mcp: domain research

## Task

Research recipe candidates for a supplied ingredient or cooking goal.

## Method

Search recipes with supported filters and inspect only confirmed IDs for the separate detail catalogue. Preserve servings, measurement units and ingredient sources.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_recipes`, `get_recipe`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Recipe source / ID | Servings | Ingredients / units | Available time | Missing nutrition | Notes

## Deliverable

A recipe comparison with source links and missing ingredient/nutrition context.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Recipe discovery and a supplied recipe ID use different catalogues. Preserve servings, measurement units, ingredients and source links; nutrition/allergen completeness is not guaranteed and no dietary or medical recommendation is made.

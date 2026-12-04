# Recipe Search: research guide

## Task

Research recipe listings, ingredients and available cooking instructions. Select the tools and scope needed for the user's actual question.

## Method

Search recipes with supported filters and inspect only confirmed IDs for the separate detail catalogue. Preserve servings, measurement units and ingredient sources.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_recipes`, `get_recipe`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Recipe source / ID | Servings | Ingredients / units | Available time | Missing nutrition | Notes

## Deliverable

Your agent can prepare a recipe comparison with source links and missing ingredient/nutrition context.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Recipe discovery and a supplied recipe ID use different catalogues. Preserve servings, measurement units, ingredients and source links; nutrition/allergen completeness is not guaranteed and no dietary or medical recommendation is made.

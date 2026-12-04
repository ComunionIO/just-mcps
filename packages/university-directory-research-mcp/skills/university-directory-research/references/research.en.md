# University Directory Research: research guide

## Task

Research university directory records and available ranking information. Select the tools and scope needed for the user's actual question.

## Method

Search institutions with supported name/country criteria and inspect rankings separately. Confirm namesakes, ranking year and source methodology before comparison.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_universities`, `get_rankings`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Institution / country | Domain / webpage | Ranking source / year | Method context | Identity gap

## Deliverable

Your agent can prepare an institution shortlist with verified references and ranking context.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

University directory records and ranking tables are separate data sets. Preserve ranking edition, subject, location and methodology context; a ranking is not accreditation, admission probability or a universal quality measure.

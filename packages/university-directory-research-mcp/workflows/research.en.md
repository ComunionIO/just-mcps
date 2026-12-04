# university-directory-research-mcp: domain research

## Task

Compare university directory and ranking records for a supplied country or institution.

## Method

Search institutions with supported name/country criteria and inspect rankings separately. Confirm namesakes, ranking year and source methodology before comparison.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_universities`, `get_rankings`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Institution / country | Domain / webpage | Ranking source / year | Method context | Identity gap

## Deliverable

An institution shortlist with verified references and ranking context.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 University directory records and ranking tables are separate data sets. Preserve ranking edition, subject, location and methodology context; a ranking is not accreditation, admission probability or a universal quality measure.

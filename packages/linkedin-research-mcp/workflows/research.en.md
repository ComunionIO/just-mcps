# linkedin-research-mcp: domain research

## Task

Research public LinkedIn company profiles and posts for a B2B account brief.

## Method

Search companies when a query is available, confirm the exact company URL, and inspect its public profile and selected post pages. Keep company statements separate from inferred commercial signals.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `list_company_posts`, `get_company`, `search_companies`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Company URL | Profile fact | Post source / date | Observed company statement | Hypothesis | Gaps

## Deliverable

A company brief with public profile facts, dated post evidence and follow-up questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 The first version covers company discovery, known company profiles and public company posts. No personal-profile database, job search, private contact details or automated outreach is included.

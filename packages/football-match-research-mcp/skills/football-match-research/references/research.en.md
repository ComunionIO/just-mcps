# football-match-research-mcp: domain research

## Task

Research league fixtures and a known team's match records.

## Method

Confirm source-specific league and team IDs, select season/status context and preserve timezone. Do not assume IDs match across the two operations.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_league_fixtures`, `get_team_matches`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

League / team ID | Season | Match reference | Timezone / time | Status | Source

## Deliverable

A fixture/match brief with competition, status and source context.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 League fixtures and a known team's matches use separate source IDs. Preserve competition, season, team, status and timezone; no odds, betting or inferred match results.

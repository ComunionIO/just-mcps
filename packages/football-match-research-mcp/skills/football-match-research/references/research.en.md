# Football Match Research: research guide

## Task

Research football fixtures and available team or match statistics. Select the tools and scope needed for the user's actual question.

## Method

Confirm source-specific league and team IDs, select season/status context and preserve timezone. Do not assume IDs match across the two operations.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_league_fixtures`, `get_team_matches`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

League / team ID | Season | Match reference | Timezone / time | Status | Source

## Deliverable

Your agent can prepare a fixture/match brief with competition, status and source context.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

League fixtures and a known team's matches use separate source IDs. Preserve competition, season, team, status and timezone; no odds, betting or inferred match results.

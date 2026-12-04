# Chess Game Research: research guide

## Task

Research chess player records and available games with PGN data. Select the tools and scope needed for the user's actual question.

## Method

Use site plus username for player identity and the accepted time controls/date fields for game samples. Treat tournament IDs as source-specific and preserve PGN availability.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_player`, `get_player_games`, `get_tournament`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Site / username | Game / tournament ID | Date | Time control / rating pool | PGN available | Source

## Deliverable

Your agent can prepare a sourced game-study table with time-control and rating-pool context.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Known player profiles, supplied-player game samples and tournament details use source-specific IDs. Preserve site, time control, rating pool, dates and PGN availability; no engine analysis, live play or account actions.

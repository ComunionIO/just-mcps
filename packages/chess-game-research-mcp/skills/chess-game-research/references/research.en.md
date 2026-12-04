# chess-game-research-mcp: domain research

## Task

Research a known player's game records and available PGN data.

## Method

Use site plus username for player identity and the accepted time controls/date fields for game samples. Treat tournament IDs as source-specific and preserve PGN availability.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_player`, `get_player_games`, `get_tournament`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Site / username | Game / tournament ID | Date | Time control / rating pool | PGN available | Source

## Deliverable

A sourced game-study table with time-control and rating-pool context.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Known player profiles, supplied-player game samples and tournament details use source-specific IDs. Preserve site, time control, rating pool, dates and PGN availability; no engine analysis, live play or account actions.

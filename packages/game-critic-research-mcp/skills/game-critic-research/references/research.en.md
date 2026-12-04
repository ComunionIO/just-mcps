# game-critic-research-mcp: domain research

## Task

Compare a game's store metadata with professional review records.

## Method

Confirm Steam and OpenCritic identifiers separately, match title/release/platform, and retain critic dates. Professional reviews are not interchangeable with player comments.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_steam_app`, `get_critic_scores`, `get_professional_reviews`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Game / platform ID | Release | Review source / date | Score context | Attributed view | Gaps

## Deliverable

A release-specific review brief with attributed sources and score context.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Steam application details, OpenCritic scores and professional reviews use separate platform IDs. Match title, release, platform and critic date before comparisons. Critic reviews are not player comments, full review text or permission to reproduce copyrighted content.

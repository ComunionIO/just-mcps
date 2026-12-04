# Game Critic Research: research guide

## Task

Research game metadata, regional prices and professional critic reviews. Select the tools and scope needed for the user's actual question.

## Method

Confirm Steam and OpenCritic identifiers separately, match title/release/platform, and retain critic dates. Professional reviews are not interchangeable with player comments.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_steam_app`, `get_critic_scores`, `get_professional_reviews`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Game / platform ID | Release | Review source / date | Score context | Attributed view | Gaps

## Deliverable

Your agent can prepare a release-specific review brief with attributed sources and score context.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Steam application details, OpenCritic scores and professional reviews use separate platform IDs. Match title, release, platform and critic date before comparisons. Critic reviews are not player comments, full review text or permission to reproduce copyrighted content.

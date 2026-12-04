# Bluesky Community Research: research guide

## Task

Research known Bluesky profiles and their public posts for community analysis. Select the tools and scope needed for the user's actual question.

## Method

Start from a supplied handle, inspect its public profile and post sample, then read exact post URLs. Keep DID, handle and post URI distinct; this package does not provide platform-wide topic discovery.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_profile`, `list_user_posts`, `get_post`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Handle / DID | Post URI / URL | Available date | Statement | Source identity | Coverage

## Deliverable

Your agent can prepare an account/community brief with attributed posts and coverage limits.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Known Bluesky handles and exact post URLs only; there is no platform-wide discovery tool. Keep author DID, handle and post URI distinct. No posting, private feeds or account automation.

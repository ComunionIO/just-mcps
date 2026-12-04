# bluesky-community-research-mcp: domain research

## Task

Research a known Bluesky account's posts and selected public discussions.

## Method

Start from a supplied handle, inspect its public profile and post sample, then read exact post URLs. Keep DID, handle and post URI distinct; this package does not provide platform-wide topic discovery.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_profile`, `list_user_posts`, `get_post`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Handle / DID | Post URI / URL | Available date | Statement | Source identity | Coverage

## Deliverable

An account/community brief with attributed posts and coverage limits.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Known Bluesky handles and exact post URLs only; there is no platform-wide discovery tool. Keep author DID, handle and post URI distinct. No posting, private feeds or account automation.

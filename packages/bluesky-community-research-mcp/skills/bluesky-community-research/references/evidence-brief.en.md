# bluesky-community-research-mcp: evidence brief

Write from collected outputs of `get_profile`, `list_user_posts`, `get_post` or supplied records. Do not fetch again merely to write.

## Deliverable

An account/community brief with attributed posts and coverage limits.

## Contents

1. Research question: Research a known Bluesky account's posts and selected public discussions.
2. Method and coverage: Start from a supplied handle, inspect its public profile and post sample, then read exact post URLs. Keep DID, handle and post URI distinct; this package does not provide platform-wide topic discovery. State which checks ran and which were skipped.
3. Evidence table: Handle / DID | Post URI / URL | Available date | Statement | Source identity | Coverage.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Known Bluesky handles and exact post URLs only; there is no platform-wide discovery tool. Keep author DID, handle and post URI distinct. No posting, private feeds or account automation.

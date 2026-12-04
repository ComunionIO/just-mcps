# instagram-content-research-mcp: domain research

## Task

Review a known Instagram account's public Reels and audience questions.

## Method

Use the supplied user ID for profile reads and the handle for Reels. Read comments from an exact public URL or shortcode; keep long identifiers as strings and verify that records belong to the intended account.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_profile`, `list_reels`, `get_post_comments`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Account ID / handle | Reel URL | Collection date | Content observation | Comment evidence | Missing fields

## Deliverable

An account content brief with sourced Reel references and comment themes.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Profiles require a user ID; Reels use a supplied handle; comments accept a public post/Reel URL or exact shortcode. Keep long identifiers as strings; do not reconstruct them from rounded numbers. No keyword-wide account discovery, private content or audience demographic inference is included.

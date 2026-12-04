# Instagram Content Research: research guide

## Task

Research public Instagram profiles, posts and Reels for content comparisons. Select the tools and scope needed for the user's actual question.

## Method

Use the supplied user ID for profile reads and the handle for Reels. Read comments from an exact public URL or shortcode; keep long identifiers as strings and verify that records belong to the intended account.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_profile`, `list_reels`, `get_post_comments`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Account ID / handle | Reel URL | Collection date | Content observation | Comment evidence | Missing fields

## Deliverable

Your agent can prepare an account content brief with sourced Reel references and comment themes.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Profiles require a user ID; Reels use a supplied handle; comments accept a public post/Reel URL or exact shortcode. Keep long identifiers as strings; do not reconstruct them from rounded numbers. No keyword-wide account discovery, private content or audience demographic inference is included.

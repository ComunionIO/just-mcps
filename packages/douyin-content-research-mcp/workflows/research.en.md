# Douyin Content Research: research guide

## Task

Research Douyin video search results, details and available audience feedback. Select the tools and scope needed for the user's actual question.

## Method

Search relevant videos, verify each video ID, then select detail or comment reads for those exact records. Keep interaction snapshots separate from interpretations of creative effectiveness.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_videos`, `get_video`, `get_video_comments`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Video ID / source | Video context | Observed interactions | Comment evidence | Creative hypothesis

## Deliverable

Your agent can prepare a video-reference table and audience-question brief for original creative planning.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search, details and comments use video IDs. Search coverage and comment coverage can differ; no publishing, account automation or popularity forecasts are included.

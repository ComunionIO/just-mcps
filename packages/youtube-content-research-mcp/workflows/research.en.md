# YouTube Content Research: research guide

## Task

Research YouTube videos, channel uploads and available comments for sourced content briefs. Select the tools and scope needed for the user's actual question.

## Method

Search a topic, inspect uploads for a supplied channel handle, and read comments from confirmed video URLs. Keep search rankings, channel uploads and comment samples as separate evidence.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_videos`, `list_channel_videos`, `get_video_comments`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Video URL / channel | Selection context | Published date when available | Viewer question | Evidence | Coverage

## Deliverable

Your agent can prepare a content-angle brief with video references, viewer questions and gaps to investigate.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Video search, known-channel uploads and comment samples are separate operations. This package does not retrieve transcripts or predict video performance.

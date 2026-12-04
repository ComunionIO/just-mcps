# TikTok Content Research: research guide

## Task

Search international TikTok videos and read available video-comment samples for content research. Select the tools and scope needed for the user's actual question.

## Method

Search the topic with the supported region and ordering, verify returned video IDs, and read comments only for selected videos. Keep search and comment samples distinct from TikTok Shop data.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_video_comments`, `search_videos`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Video ID / source | Region / ordering | Sample date | Viewer question | Content hypothesis | Coverage

## Deliverable

Your agent can prepare a topic reference board with sourced video examples, viewer questions and original-content hypotheses.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

These tools target international TikTok, with keyword search and video-comment samples only. Video IDs must be verified from actual results. No Shop sales data, transcripts, creator demographics or publishing are included.

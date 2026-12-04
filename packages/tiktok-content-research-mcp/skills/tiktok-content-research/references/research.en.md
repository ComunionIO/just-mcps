# tiktok-content-research-mcp: domain research

## Task

Research international TikTok video angles and audience questions for a topic.

## Method

Search the topic with the supported region and ordering, verify returned video IDs, and read comments only for selected videos. Keep search and comment samples distinct from TikTok Shop data.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_video_comments`, `search_videos`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Video ID / source | Region / ordering | Sample date | Viewer question | Content hypothesis | Coverage

## Deliverable

A topic reference board with sourced video examples, viewer questions and original-content hypotheses.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 These tools target international TikTok, with keyword search and video-comment samples only. Video IDs must be verified from actual results. No Shop sales data, transcripts, creator demographics or publishing are included.

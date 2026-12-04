# youtube-content-research-mcp: domain research

## Task

Research how videos about home coffee brewing address viewer questions.

## Method

Search a topic, inspect uploads for a supplied channel handle, and read comments from confirmed video URLs. Keep search rankings, channel uploads and comment samples as separate evidence.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_videos`, `list_channel_videos`, `get_video_comments`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Video URL / channel | Selection context | Published date when available | Viewer question | Evidence | Coverage

## Deliverable

A content-angle brief with video references, viewer questions and gaps to investigate.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Video search, known-channel uploads and comment samples are separate operations. This package does not retrieve transcripts or predict video performance.

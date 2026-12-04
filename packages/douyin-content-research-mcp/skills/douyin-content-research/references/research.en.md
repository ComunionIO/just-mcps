# douyin-content-research-mcp: domain research

## Task

Compare how Douyin videos present portable-coffee products and what viewers ask.

## Method

Search relevant videos, verify each video ID, then select detail or comment reads for those exact records. Keep interaction snapshots separate from interpretations of creative effectiveness.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_videos`, `get_video`, `get_video_comments`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Video ID / source | Video context | Observed interactions | Comment evidence | Creative hypothesis

## Deliverable

A video-reference table and audience-question brief for original creative planning.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search, details and comments use video IDs. Search coverage and comment coverage can differ; no publishing, account automation or popularity forecasts are included.

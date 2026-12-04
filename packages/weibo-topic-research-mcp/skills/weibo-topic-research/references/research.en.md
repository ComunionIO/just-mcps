# weibo-topic-research-mcp: domain research

## Task

Research how a launch topic was discussed on Weibo during an explicit time window.

## Method

Set start/end dates and hours before searching. Reuse actual post IDs for detail and comment reads, preserve the chosen sorting, and report only the collected window and sample.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_posts`, `get_post`, `get_post_comments`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Post ID / source | Search window / ordering | Source date | Reaction or question | Evidence | Gaps

## Deliverable

A dated topic-evidence table and a brief of questions, reactions and coverage gaps.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search requires explicit start/end dates and hours. Post IDs must come from actual results or supplied links; keyword samples are not platform-wide trending statistics.

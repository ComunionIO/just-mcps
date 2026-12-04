# zhihu-answer-research-mcp: domain research

## Task

Compare Zhihu answers about a user problem and the follow-up questions in their comments.

## Method

Search the answer vertical with an explicit sort, verify the chosen answer IDs, then read available answer details and comments. Preserve author attribution and distinguish excerpts from complete text.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_answers`, `get_answer`, `get_answer_comments`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Answer ID / URL | Author | Sort / selection | Attributed viewpoint | Comment question | Text coverage

## Deliverable

An attributed viewpoint comparison with user questions and evidence limitations.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search is restricted to answers. An answer ID is required for detail and comment reads; preserve author attribution and distinguish excerpts from complete text.

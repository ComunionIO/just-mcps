# stackoverflow-question-research-mcp: domain research

## Task

Research Stack Overflow discussions for a supplied technical error.

## Method

Build the supported request object, preserve search and tag context, and inspect the returned question references. Match versions before treating an answer as applicable.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_questions`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Question URL | Query / tags | Version context | Suggested workaround | Evidence | Untested step

## Deliverable

A troubleshooting evidence brief with source links and untested suggestions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search public Stack Overflow questions by tag with the declared sort and limit. Returned text may be excerpts; there is no answer/thread-detail tool or automatic code execution.

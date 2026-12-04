# threads-conversation-research-mcp: domain research

## Task

Research public Threads conversations about a supplied product problem.

## Method

Search a query, inspect selected post URLs and confirm known profile handles. Keep original post context, profile identity and any backup sample differences visible.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_posts`, `get_post`, `get_profile`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Post URL | Handle | Query / source | Attributed statement | Problem hypothesis | Coverage

## Deliverable

A conversation-evidence brief with attributed problems and follow-up questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Research public Threads posts and known handles. Search dates constrain the sample; post URLs and profile handles are different identifiers. Do not publish, message or infer full conversation coverage.

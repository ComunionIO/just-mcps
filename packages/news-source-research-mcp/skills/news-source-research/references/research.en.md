# news-source-research-mcp: domain research

## Task

Compare news-search samples and RSS entries about a supplied industry event.

## Method

Submit one news-search task with keyword, language_code and location_name, or read a supplied feed URL. Separate publication dates, event dates, original reporting and syndicated copies.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_news`, `read_feed`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Source URL | Publication / event date | Original or syndicated | Claim | Corroboration | Missing context

## Deliverable

A source comparison with event chronology, duplicate coverage and unresolved claims.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 News search returns search-result samples; feed reads return available feed entries. Publication date, event date, original reporting and syndicated copies must be distinguished. No complete article or copyright license is implied.

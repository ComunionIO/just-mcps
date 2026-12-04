# wikipedia-source-research-mcp: domain research

## Task

Research a topic's Wikipedia pages and available external-source links.

## Method

Search articles, confirm exact titles and language, then inspect article or external-link records. Preserve page identity and source attribution instead of assuming linked claims were verified.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_articles`, `get_article`, `get_external_links`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Language / title | Page source | Available date | External link | Attributed claim | Verification gap

## Deliverable

A reference map separating article context and external-source candidates.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search English Wikipedia pages, read a title and list external links. Page IDs, titles and external-link continuations are distinct. An external link is not necessarily a citation supporting a claim; preserve page context and source dates.

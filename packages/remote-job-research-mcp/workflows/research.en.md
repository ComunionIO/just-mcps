# remote-job-research-mcp: domain research

## Task

Compare remote-job listing samples for a supplied role or skill.

## Method

Query Remote OK and We Work Remotely through their separate request structures. Preserve source, listing links, location eligibility and available dates; deduplicate only confirmed matching records.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_remoteok_jobs`, `search_weworkremotely_jobs`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Job source / URL | Role | Eligibility / location | Available date | Requirements | Duplicate status

## Deliverable

A source-separated job shortlist with requirements and application questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Two independent public job sources provide bounded listing samples. Keep source and application links, geography and publication date. Listings may have closed; no application or employer outreach is performed.

# web-archive-research-mcp: domain research

## Task

Research how a supplied public webpage appeared in archived snapshots.

## Method

List snapshots for the exact URL, find a snapshot near a supplied date, and read the selected archived page. Preserve original URL, snapshot time and missing archived assets.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `list_snapshots`, `get_archived_page`, `find_nearest_snapshot`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Original URL | Snapshot timestamp | Archived source | Observed content | Missing assets | Coverage

## Deliverable

A webpage timeline distinguishing observed archived content from coverage gaps.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 List captures, find a nearby dated capture or read archived content. Keep original and archived URLs, requested and actual snapshot dates distinct; gaps do not prove that a page never existed.

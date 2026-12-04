# music-credit-research-mcp: domain research

## Task

Research recording credits and master-release versions.

## Method

Keep MusicBrainz recording IDs and Discogs master/version IDs separate. Preserve artist credits, dates and territories when comparing records.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_recording`, `list_master_versions`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Recording / master ID | Artist credit | Version / territory | Date | Source | Identity gap

## Deliverable

A source-attributed recording/version reference table.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 MusicBrainz recordings and Discogs master-release versions are separate identities. Preserve artist credits, recording/release dates and territories; metadata does not provide audio or playback/redistribution rights.

# vessel-tracking-research-mcp: domain research

## Task

Research a supplied vessel and related port records.

## Method

Search vessel candidates, confirm source-specific identifiers, and inspect the chosen vessel or port. Keep vessel names, IMO/MMSI and port IDs distinct.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_vessels`, `get_port`, `get_vessel`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Vessel identifier | Port ID | Source | Position / observation time | Status | Gaps

## Deliverable

A vessel/port brief with position-time and identity context.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Vessel discovery, port traffic and known-vessel particulars are separate snapshots. Preserve IMO/MMSI and port identifiers, source time and coverage; a sampled position is not continuous live tracking or navigational advice.

# movie-streaming-research-mcp: domain research

## Task

Research streaming availability for specified titles and countries.

## Method

Use exact title IDs or URLs, choose regions explicitly, and keep streaming offers and IMDb records in separate namespaces. Retain subscription/rental type and observation time.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_streaming_title`, `list_new_offers`, `get_imdb_title`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Title / source ID | Country | Provider / offer type | Observation date | Availability gaps

## Deliverable

A region-specific viewing-source table with availability caveats.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Read title availability for explicit regions, recent streaming offers and known IMDb title IDs. Availability, subscription/rental type and observation time may vary; no playback, downloads, subscription purchase or assumption that IDs match across sources.

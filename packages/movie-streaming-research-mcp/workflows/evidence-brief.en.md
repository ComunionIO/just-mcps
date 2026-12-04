# movie-streaming-research-mcp: evidence brief

Write from collected outputs of `get_streaming_title`, `list_new_offers`, `get_imdb_title` or supplied records. Do not fetch again merely to write.

## Deliverable

A region-specific viewing-source table with availability caveats.

## Contents

1. Research question: Research streaming availability for specified titles and countries.
2. Method and coverage: Use exact title IDs or URLs, choose regions explicitly, and keep streaming offers and IMDb records in separate namespaces. Retain subscription/rental type and observation time. State which checks ran and which were skipped.
3. Evidence table: Title / source ID | Country | Provider / offer type | Observation date | Availability gaps.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Read title availability for explicit regions, recent streaming offers and known IMDb title IDs. Availability, subscription/rental type and observation time may vary; no playback, downloads, subscription purchase or assumption that IDs match across sources.

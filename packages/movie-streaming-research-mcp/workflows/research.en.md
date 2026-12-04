# Movie Streaming Research: research guide

## Task

Research film metadata and available regional streaming listings. Select the tools and scope needed for the user's actual question.

## Method

Use exact title IDs or URLs, choose regions explicitly, and keep streaming offers and IMDb records in separate namespaces. Retain subscription/rental type and observation time.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_streaming_title`, `list_new_offers`, `get_imdb_title`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Title / source ID | Country | Provider / offer type | Observation date | Availability gaps

## Deliverable

Your agent can prepare a region-specific viewing-source table with availability caveats.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Read title availability for explicit regions, recent streaming offers and known IMDb title IDs. Availability, subscription/rental type and observation time may vary; no playback, downloads, subscription purchase or assumption that IDs match across sources.

# Music Credit Research: research guide

## Task

Research music recordings, releases and available artist credits. Select the tools and scope needed for the user's actual question.

## Method

Keep MusicBrainz recording IDs and Discogs master/version IDs separate. Preserve artist credits, dates and territories when comparing records.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_recording`, `list_master_versions`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Recording / master ID | Artist credit | Version / territory | Date | Source | Identity gap

## Deliverable

Your agent can prepare a source-attributed recording/version reference table.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

MusicBrainz recordings and Discogs master-release versions are separate identities. Preserve artist credits, recording/release dates and territories; metadata does not provide audio or playback/redistribution rights.

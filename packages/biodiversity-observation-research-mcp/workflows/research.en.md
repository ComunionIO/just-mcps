# Biodiversity Observation Research: research guide

## Task

Research biodiversity records and available species observations. Select the tools and scope needed for the user's actual question.

## Method

Inspect occurrence samples, species-media keys and observation IDs as separate source identities. Retain taxonomic context, dates and location precision.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_occurrences`, `get_species_media`, `get_observation`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Taxon / source ID | Observation date | Location precision | Record type | Evidence | Sampling gap

## Deliverable

Your agent can prepare an observation evidence table with taxonomy and sampling limitations.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Occurrence samples, species media and an individual observation are separate records. Preserve taxon, coordinates, date, license and geographic uncertainty. Coverage is limited to observed records; verify absence elsewhere and media reuse conditions separately.

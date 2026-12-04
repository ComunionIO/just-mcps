# biodiversity-observation-research-mcp: domain research

## Task

Research occurrence and observation records for a supplied biodiversity question.

## Method

Inspect occurrence samples, species-media keys and observation IDs as separate source identities. Retain taxonomic context, dates and location precision.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_occurrences`, `get_species_media`, `get_observation`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Taxon / source ID | Observation date | Location precision | Record type | Evidence | Sampling gap

## Deliverable

An observation evidence table with taxonomy and sampling limitations.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Occurrence samples, species media and an individual observation are separate records. Preserve taxon, coordinates, date, license and geographic uncertainty. An observation is not proof of absence elsewhere or unrestricted media reuse.

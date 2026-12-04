# vehicle-research-mcp: domain research

## Task

Compare vehicle listings and supplied VIN or parts references.

## Method

Inspect listings, VIN metadata, model directories and parts searches as distinct tasks. Preserve model year, trim, market and units; VIN decoding is not accident/ownership verification.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_vehicles`, `get_vehicle`, `decode_vin`, `list_vehicle_models`, `search_parts`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Listing / VIN | Market / model year / trim | Units | Source date | Observed fact | Verification gap

## Deliverable

A vehicle evidence shortlist with specification and fitment questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Vehicle listing searches, an exact or explicitly latest vehicle listing, VIN decoding, model directories and parts searches are separate operations. Preserve market, model year, trim and units. VIN metadata is not ownership/accident verification, and a parts search does not establish vehicle fitment.

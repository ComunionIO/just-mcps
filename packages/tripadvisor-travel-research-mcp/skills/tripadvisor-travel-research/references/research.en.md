# tripadvisor-travel-research-mcp: domain research

## Task

Compare places and review samples for a destination research brief.

## Method

Search the destination and chosen place types, confirm the returned place identity, then inspect details or review samples. Preserve language, currency and sampling differences between supported routes.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_places`, `get_place`, `get_place_reviews`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Place reference | Type / destination | Language / currency | Review evidence | Source date | Planning question

## Deliverable

A sourced place shortlist with traveler feedback and questions to verify before planning.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Place discovery, known-place details and review samples use matching place identities. Travel prices, hours and availability require current confirmation; no booking is performed.

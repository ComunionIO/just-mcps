# google-maps-business-research-mcp: domain research

## Task

Research public coffee-shop listings in a specified city.

## Method

Choose a city, query and language, inspect listing identifiers, and keep the simple listing search separate from the two advanced one-task requests. Advanced requests use a one-element array with keyword, language_code and location_name.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_businesses`, `get_business_info`, `search_map_results`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Place ID / source | Location | Public website / contact when returned | Rating context | Coverage

## Deliverable

A local-business shortlist with public contact fields, source links and coverage notes.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 The two advanced tools accept one-element request arrays with keyword, language_code and location_name. Listings are samples, not a complete local-business database; no private operating data is returned.

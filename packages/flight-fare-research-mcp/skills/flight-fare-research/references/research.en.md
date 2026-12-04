# flight-fare-research-mcp: domain research

## Task

Compare flight-search observations for a supplied route and departure date.

## Method

Supply origin, destination and depart, then set currency, cabin and passenger context explicitly when needed. Compare returned itineraries under the same conditions and timestamp.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_flights`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Route / dates | Passenger / cabin assumptions | Departure / arrival | Stops | Observed fare / currency | Collection time

## Deliverable

An itinerary table showing route, timing, stops and observed fare context.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search a supplied route and travel dates. Compare passenger counts, cabin, currency and taxes; displayed fares are observations and may not be bookable. No purchase or reservation is performed.

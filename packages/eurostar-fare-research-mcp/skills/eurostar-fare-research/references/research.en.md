# eurostar-fare-research-mcp: domain research

## Task

Compare Eurostar fare observations for a supplied route.

## Method

Supply from/to and the supported trip conditions. Retain dates, passengers and currency when comparing returned train options.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_trains`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Route | Trip date | Passenger context | Train / time | Fare / currency | Observation date

## Deliverable

A route-specific train comparison with price assumptions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Research Eurostar passenger services for supplied origins, destinations and travel dates. Stations, passenger ages, travel class, currency and availability are distinct. No booking or price lock is performed.

# airport-flight-status-research-mcp: domain research

## Task

Inspect an airline's airborne-flight sample and a selected airport board.

## Method

Verify the exact airline or airport code accepted by the selected tool. Keep airline airborne records and airport-board entries separate, preserving timestamps, direction and source scope.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `list_airline_airborne_flights`, `get_airport_board`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Flight / code | Airline or airport context | Direction | Observed status / time | Source scope

## Deliverable

A flight-status evidence table with code context, timestamps and coverage limits.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 List airborne flights for an airline ICAO code or read an airport board by IATA/ICAO code. Coverage and delay vary; these tools do not provide every flight trajectory or operational flight-safety guidance.

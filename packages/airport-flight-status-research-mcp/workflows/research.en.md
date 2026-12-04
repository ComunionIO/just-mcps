# Airport Flight Status Research: research guide

## Task

Research airline airborne-flight lists and available airport flight-board information. Select the tools and scope needed for the user's actual question.

## Method

Verify the exact airline or airport code accepted by the selected tool. Keep airline airborne records and airport-board entries separate, preserving timestamps, direction and source scope.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `list_airline_airborne_flights`, `get_airport_board`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Flight / code | Airline or airport context | Direction | Observed status / time | Source scope

## Deliverable

Your agent can prepare a flight-status evidence table with code context, timestamps and coverage limits.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

List airborne flights for an airline ICAO code or read an airport board by IATA/ICAO code. Coverage and delay vary; these tools do not provide every flight trajectory or operational flight-safety guidance.

# airport-flight-status-research-mcp: evidence brief

Write from collected outputs of `list_airline_airborne_flights`, `get_airport_board` or supplied records. Do not fetch again merely to write.

## Deliverable

A flight-status evidence table with code context, timestamps and coverage limits.

## Contents

1. Research question: Inspect an airline's airborne-flight sample and a selected airport board.
2. Method and coverage: Verify the exact airline or airport code accepted by the selected tool. Keep airline airborne records and airport-board entries separate, preserving timestamps, direction and source scope. State which checks ran and which were skipped.
3. Evidence table: Flight / code | Airline or airport context | Direction | Observed status / time | Source scope.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 List airborne flights for an airline ICAO code or read an airport board by IATA/ICAO code. Coverage and delay vary; these tools do not provide every flight trajectory or operational flight-safety guidance.

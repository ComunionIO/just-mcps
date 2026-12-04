# ev-charging-location-mcp: domain research

## Task

Find charging-station candidates around a supplied location.

## Method

Use the selected search tool's location and supported connector/availability filters, verify station references, and inspect a chosen station. Separate location metadata from live operational certainty.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_nearby_stations`, `get_station`, `search_stations`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Station ID / source | Location | Connector / access | Observed availability | Source date | Questions

## Deliverable

A station shortlist with connector context, source dates and availability questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search nearby or by text, then read a known charging location. Preserve coordinates, connector and power details; a reported status is not a guarantee that a charger will be available on arrival.

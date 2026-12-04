# ev-charging-location-mcp: evidence brief

Write from collected outputs of `search_nearby_stations`, `get_station`, `search_stations` or supplied records. Do not fetch again merely to write.

## Deliverable

A station shortlist with connector context, source dates and availability questions.

## Contents

1. Research question: Find charging-station candidates around a supplied location.
2. Method and coverage: Use the selected search tool's location and supported connector/availability filters, verify station references, and inspect a chosen station. Separate location metadata from live operational certainty. State which checks ran and which were skipped.
3. Evidence table: Station ID / source | Location | Connector / access | Observed availability | Source date | Questions.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Search nearby or by text, then read a known charging location. Preserve coordinates, connector and power details; a reported status is not a guarantee that a charger will be available on arrival.

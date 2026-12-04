# Ev Charging Location: research guide

## Task

Research EV charging locations and available station information. Select the tools and scope needed for the user's actual question.

## Method

Use the selected search tool's location and supported connector/availability filters, verify station references, and inspect a chosen station. Separate location metadata from live operational certainty.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_nearby_stations`, `get_station`, `search_stations`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Station ID / source | Location | Connector / access | Observed availability | Source date | Questions

## Deliverable

Your agent can prepare a station shortlist with connector context, source dates and availability questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search nearby or by text, then read a known charging location. Preserve coordinates, connector and power details; a reported status is not a guarantee that a charger will be available on arrival.

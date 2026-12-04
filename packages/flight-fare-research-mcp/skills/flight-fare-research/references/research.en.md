# Flight Fare Research: research guide

## Task

Research available Google Flights itineraries and fare quotes for supplied routes and dates. Select the tools and scope needed for the user's actual question.

## Method

Supply origin, destination and depart, then set currency, cabin and passenger context explicitly when needed. Compare returned itineraries under the same conditions and timestamp.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_flights`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Route / dates | Passenger / cabin assumptions | Departure / arrival | Stops | Observed fare / currency | Collection time

## Deliverable

Your agent can prepare an itinerary table showing route, timing, stops and observed fare context.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search a supplied route and travel dates. Compare passenger counts, cabin, currency and taxes; displayed fares are observations and may not be bookable. No purchase or reservation is performed.

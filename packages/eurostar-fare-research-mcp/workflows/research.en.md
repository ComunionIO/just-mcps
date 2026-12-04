# Eurostar Fare Research: research guide

## Task

Research Eurostar journeys and available fare quotes for supplied travel criteria. Select the tools and scope needed for the user's actual question.

## Method

Supply from/to and the supported trip conditions. Retain dates, passengers and currency when comparing returned train options.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_trains`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Route | Trip date | Passenger context | Train / time | Fare / currency | Observation date

## Deliverable

Your agent can prepare a route-specific train comparison with price assumptions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Research Eurostar passenger services for supplied origins, destinations and travel dates. Stations, passenger ages, travel class, currency and availability are distinct. No booking or price lock is performed.

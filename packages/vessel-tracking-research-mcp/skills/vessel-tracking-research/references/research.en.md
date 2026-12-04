# Vessel Tracking Research: research guide

## Task

Research vessel profiles, positions and available port information. Select the tools and scope needed for the user's actual question.

## Method

Search vessel candidates, confirm source-specific identifiers, and inspect the chosen vessel or port. Keep vessel names, IMO/MMSI and port IDs distinct.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_vessels`, `get_port`, `get_vessel`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Vessel identifier | Port ID | Source | Position / observation time | Status | Gaps

## Deliverable

Your agent can prepare a vessel/port brief with position-time and identity context.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Vessel discovery, port traffic and known-vessel particulars are separate snapshots. Preserve IMO/MMSI and port identifiers, source time and coverage; a sampled position is not continuous live tracking or navigational advice.

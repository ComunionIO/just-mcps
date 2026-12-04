# Vehicle Research: research guide

## Task

Research used-car listings, decode VIN data and search auto-parts catalogues with separate evidence for each task. Select the tools and scope needed for the user's actual question.

## Method

Inspect listings, VIN metadata, model directories and parts searches as distinct tasks. Preserve model year, trim, market and units; VIN decoding is not accident/ownership verification.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_vehicles`, `get_vehicle`, `decode_vin`, `list_vehicle_models`, `search_parts`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Listing / VIN | Market / model year / trim | Units | Source date | Observed fact | Verification gap

## Deliverable

Your agent can prepare a vehicle evidence shortlist with specification and fitment questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Vehicle listing searches, an exact or explicitly latest vehicle listing, VIN decoding, model directories and parts searches are separate operations. Preserve market, model year, trim and units. VIN metadata is not ownership/accident verification, and confirm vehicle fitment independently of a parts search.

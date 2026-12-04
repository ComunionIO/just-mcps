# Tripadvisor Travel Research: research guide

## Task

Research Tripadvisor travel listings and available reviews for destination briefs. Select the tools and scope needed for the user's actual question.

## Method

Search the destination and chosen place types, confirm the returned place identity, then inspect details or review samples. Preserve language, currency and sampling differences between supported routes.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_places`, `get_place`, `get_place_reviews`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Place reference | Type / destination | Language / currency | Review evidence | Source date | Planning question

## Deliverable

Your agent can prepare a sourced place shortlist with traveler feedback and questions to verify before planning.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Place discovery, known-place details and review samples use matching place identities. Travel prices, hours and availability require current confirmation; no booking is performed.

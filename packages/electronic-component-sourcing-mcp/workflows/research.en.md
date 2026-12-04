# Electronic Component Sourcing Research: research guide

## Task

Search electronic component catalogues and inspect distributor part details for BOM sourcing research. Select the tools and scope needed for the user's actual question.

## Method

Search part numbers, inspect both `exact_matches` and products, and confirm manufacturer/MPN before selecting details. Preserve packaging, MOQ, quantity tiers and currency.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_components`, `get_component`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Manufacturer / MPN | Distributor part / URL | Packaging / MOQ | Quantity tier / currency | Source date | Gaps

## Deliverable

Your agent can prepare a part shortlist with identity, price-tier context and engineering questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Research components within the available distributor catalogue. Match manufacturer, MPN, distributor part number and packaging. Keep MOQ, currency and quantity tiers when returned. No cross-distributor price guarantee, ordering or engineering substitution certification is included.

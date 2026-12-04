# Import Supply Chain Research: research guide

## Task

Research ImportYeti company and shipment-related data for sourcing briefs. Select the tools and scope needed for the user's actual question.

## Method

Search companies or suppliers by the exposed name/address mode, confirm the returned identity, and inspect supplier details only with a real supplier slug. Treat customs-derived relationships as dated observations.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_trade_entities`, `get_supplier`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Entity / supplier slug | Address | Source | Relationship date | Observation | Verification question

## Deliverable

Your agent can prepare a trade-entity shortlist with relationship evidence and verification questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search companies or suppliers; supplier details require a supplier slug. Customs-derived relationships can lag and do not prove a current commercial relationship.

# Zillow Property Research: research guide

## Task

Research Zillow property listings and available property details. Select the tools and scope needed for the user's actual question.

## Method

Choose location and buy/rent/sold operation, apply supported filters, and inspect a confirmed property reference. Keep listing status, units, prices and source dates aligned.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_properties`, `get_property`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Property reference | Location / operation | Listing status | Price / units | Source date | Missing facts

## Deliverable

Your agent can prepare a housing-listing comparison with status, price context and missing property facts.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Property search uses a region such as city or ZIP; detail reads use a specific listing URL. Asking price, sale history and estimated value have different meanings. No valuation guarantee, financing or transaction is included.

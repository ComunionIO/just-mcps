# Startup Acquisition Research: research guide

## Task

Research business-for-sale listings and available marketplace details. Select the tools and scope needed for the user's actual question.

## Method

Search available business listings, confirm listing identity, and inspect chosen detail records. Attribute financial and operating claims to their sources.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_businesses`, `get_acquisition_listing`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Listing ID / URL | Business context | Seller claim | Available date | Evidence gap | Follow-up

## Deliverable

Your agent can prepare a listing comparison with seller claims and due-diligence questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Research website and company-for-sale listings. Separate asking price, reported revenue, profit, period and seller claims. Discovery and exact/explicitly latest acquisition listings are separate tools; no valuation certification, negotiation or purchase.

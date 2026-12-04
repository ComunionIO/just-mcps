# Google Shopping Research: research guide

## Task

Research Google Shopping product offers for sourced shopping comparisons. Select the tools and scope needed for the user's actual question.

## Method

Set query, country and language deliberately, then compare the returned shopping records. Preserve seller, variant, currency and observation time; later pages cannot reuse a different route's cursor.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_shopping`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Product query / market | Offer source | Variant / seller | Price / currency | Collection time | Missing conditions

## Deliverable

Your agent can prepare a market-specific offer comparison with source links and price-condition gaps.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Read Google Shopping result samples with explicit country and language where supported. Advertised price, shipping, tax, stock and seller identity are separate fields; results are not checkout offers or guaranteed lowest prices.

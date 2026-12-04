# Taobao Product Research: research guide

## Task

Research Taobao and Tmall products and available review samples. Select the tools and scope needed for the user's actual question.

## Method

Search by keyword and page, confirm item IDs, then choose detail or review reads for those items. Keep variants, price dates and review ordering explicit; do not add unsupported search filters.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_products`, `get_product`, `get_product_reviews`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Item ID / URL | Variant | Observed price / date | Review ordering | Feedback evidence | Missing fields

## Deliverable

Your agent can prepare a product-and-feedback comparison with source links and missing specification notes.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search accepts keyword and page only. Compare prices and variants within the returned sample; sorting, price-range and Tmall-only search filters are unavailable. Keep product variants, price dates and marketplace context explicit. Review samples do not establish actual sales, return rates or product quality.

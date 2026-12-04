# Collectibles Price Research: research guide

## Task

Research collectible and trading-card metadata with available price observations. Select the tools and scope needed for the user's actual question.

## Method

Search the intended category and region, verify exact item or card identities, and preserve edition, condition and transaction type. Card metadata is distinct from realized-sale evidence.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_collectibles`, `get_collectible`, `search_cards`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Item / card ID | Edition / region | Condition | Asking or sale | Currency / date | Source

## Deliverable

Your agent can prepare an edition-aware reference table with price-evidence limits.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Collectible price listings and trading-card metadata are different records. Match edition, set, region, condition and transaction type; asking prices are not realized sale prices or guaranteed resale value. No purchase or valuation certification.

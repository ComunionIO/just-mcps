# Stock Fundamentals Research: research guide

## Task

Research company facts, financial statements and disclosed institutional holdings for sourced stock research. Select the tools and scope needed for the user's actual question.

## Method

Confirm the ticker and market, align statement periods and currencies, and inspect ownership disclosures separately using filing dates. Keep company facts, financial statements and lagged disclosures in distinct evidence groups.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_company_facts`, `get_income_statements`, `get_balance_sheets`, `get_institutional_holdings`, `get_beneficial_ownership`, `get_insider_ownership`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Ticker / market | Statement or disclosure | Period / filing date | Currency / units | Observed value | Missing context

## Deliverable

Your agent can prepare a period-aligned company-data brief with disclosure dates, units and missing values.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Keep statement periods, currencies, markets, filing dates and disclosed holdings distinct. Ownership records are lagged disclosures, not live positions. These read-only tools do not provide investment recommendations or place trades.

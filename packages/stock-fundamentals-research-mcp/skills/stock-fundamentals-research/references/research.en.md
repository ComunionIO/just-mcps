# stock-fundamentals-research-mcp: domain research

## Task

Compare a supplied company's financial statements and disclosed ownership records.

## Method

Confirm the ticker and market, align statement periods and currencies, and inspect ownership disclosures separately using filing dates. Keep company facts, financial statements and lagged disclosures in distinct evidence groups.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_company_facts`, `get_income_statements`, `get_balance_sheets`, `get_institutional_holdings`, `get_beneficial_ownership`, `get_insider_ownership`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Ticker / market | Statement or disclosure | Period / filing date | Currency / units | Observed value | Missing context

## Deliverable

A period-aligned company-data brief with disclosure dates, units and missing values.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Keep statement periods, currencies, markets, filing dates and disclosed holdings distinct. Ownership records are lagged disclosures, not live positions. These read-only tools do not provide investment recommendations or place trades.

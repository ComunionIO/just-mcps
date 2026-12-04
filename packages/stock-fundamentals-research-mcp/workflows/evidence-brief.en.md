# stock-fundamentals-research-mcp: evidence brief

Write from collected outputs of `get_company_facts`, `get_income_statements`, `get_balance_sheets`, `get_institutional_holdings`, `get_beneficial_ownership`, `get_insider_ownership` or supplied records. Do not fetch again merely to write.

## Deliverable

A period-aligned company-data brief with disclosure dates, units and missing values.

## Contents

1. Research question: Compare a supplied company's financial statements and disclosed ownership records.
2. Method and coverage: Confirm the ticker and market, align statement periods and currencies, and inspect ownership disclosures separately using filing dates. Keep company facts, financial statements and lagged disclosures in distinct evidence groups. State which checks ran and which were skipped.
3. Evidence table: Ticker / market | Statement or disclosure | Period / filing date | Currency / units | Observed value | Missing context.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Keep statement periods, currencies, markets, filing dates and disclosed holdings distinct. Ownership records are lagged disclosures, not live positions. These read-only tools do not provide investment recommendations or place trades.

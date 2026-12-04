# company-registry-filings-mcp: evidence brief

Write from collected outputs of `search_registered_companies`, `get_registered_company`, `list_company_filings`, `get_filing` or supplied records. Do not fetch again merely to write.

## Deliverable

A registered-entity brief with filing provenance and date gaps.

## Contents

1. Research question: Research registered-company identity and available filing metadata.
2. Method and coverage: Resolve jurisdiction and a string company_number or exact source URL. Preserve leading zeros; use actual filing-list IDs for filing reads and distinguish namesakes. State which checks ran and which were skipped.
3. Evidence table: Jurisdiction / company number | Registered name | Filing ID / source | Filing date | Record scope | Gaps.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Resolve a registered entity by jurisdiction and a string company number, or its exact source URL. Preserve leading zeros and distinguish namesakes. Filing metadata is distinct from a complete original document; incorporation does not prove current trading activity.

# company-registry-filings-mcp: domain research

## Task

Research registered-company identity and available filing metadata.

## Method

Resolve jurisdiction and a string company_number or exact source URL. Preserve leading zeros; use actual filing-list IDs for filing reads and distinguish namesakes.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_registered_companies`, `get_registered_company`, `list_company_filings`, `get_filing`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Jurisdiction / company number | Registered name | Filing ID / source | Filing date | Record scope | Gaps

## Deliverable

A registered-entity brief with filing provenance and date gaps.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Resolve a registered entity by jurisdiction and a string company number, or its exact source URL. Preserve leading zeros and distinguish namesakes. Filing metadata is distinct from a complete original document; incorporation does not prove current trading activity.

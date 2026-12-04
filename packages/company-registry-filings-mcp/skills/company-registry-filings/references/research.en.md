# Company Registry and Filings Research: research guide

## Task

Resolve registered company identities and research available company records and filing metadata. Select the tools and scope needed for the user's actual question.

## Method

Resolve jurisdiction and a string `company_number` or exact source URL. Preserve leading zeros; use actual filing-list IDs for filing reads and distinguish namesakes.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_registered_companies`, `get_registered_company`, `list_company_filings`, `get_filing`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Jurisdiction / company number | Registered name | Filing ID / source | Filing date | Record scope | Gaps

## Deliverable

Your agent can prepare a registered-entity brief with filing provenance and date gaps.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Resolve a registered entity by jurisdiction and a string company number, or its exact source URL. Preserve leading zeros and distinguish namesakes. Filing metadata is distinct from a complete original document; incorporation does not prove current trading activity.

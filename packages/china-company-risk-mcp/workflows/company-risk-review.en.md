# Review one company's risk signals

## When to use

Use this guide for a supplied Chinese company in supplier screening, partnership research, or company research. Choose relevant steps rather than running every tool for every task.

## Steps

1. Confirm the full registered name or Unified Social Credit Code, research purpose, requested dimensions, and time scope. Resolve ambiguous identities first.
2. Inspect each relevant tool with get_tool_info, including current pricing, inputs, and limits. Continue within the user's query and cost scope.
3. When an overview is useful, call scan_company_risk with request.searchKey. Treat company-own risk counts as leads for investigation, not detailed records.
4. Select get_business_exceptions, get_administrative_penalties, and get_case_filings as needed. A precise question may go directly to a detail tool. Supply date_from only for a requested penalty-date lower bound; supply year and role only as requested for filings. Use the current contract's exact Chinese role values.
5. Read the business content and available source references. Preserve text within response wrappers and interpret its actual structure. Mark unrecognized material as unconfirmed rather than inventing records or a zero result.
6. Organize available dates, statuses, descriptions, party roles, and sources by dimension. Distinguish historical and current information, plaintiff and defendant roles, or removed and active entries only when the returned content supports it. Mark missing statuses as unknown.
7. If the scan mentions another dimension, record it as unchecked. Discover supplemental candidates through the free catalog if useful and let the user choose further work; do not execute automatically.
8. Return facts, evidence, gaps, and follow-up questions. Let the client save Markdown or CSV when requested. Do not invent a score or provide a legal conclusion.

## Output template

- Company identity: supplied name or code, returned identifiers, and unresolved identity differences.
- Scope: purpose, time filters, selected dimensions, retrieval time, available request IDs, and costs.
- Dimension overview: scan counts, detail checks completed, and unchecked, failed, or unknown dimensions.
- Evidence table: dimension | date | record summary | party role | returned status | source reference.
- Observations: distinguish supported facts from questions requiring confirmation.
- Coverage gaps: unavailable fields, uncertain text interpretation, and unqueried dimensions.
- Follow-up: questions for a person or a separately inspected capability; no automatic additional queries.

## Special cases

- Explicit no-record content: say that this query returned no records within its scope; do not claim the company has no risk.
- Timeout or unknown outcome: retain the request ID and recovery information, then check the original request without replaying it.
- Interaction requests, login problems, or errors: report an incomplete check rather than an empty result.
- Cases with different party roles: retain each role rather than ranking companies by raw case count.

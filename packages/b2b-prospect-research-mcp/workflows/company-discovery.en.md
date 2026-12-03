# Company discovery

Turn an ideal customer profile into a small company shortlist with evidence for each inclusion.

## Inputs

Use the user's target industry, geography, company characteristics, exclusions, maximum companies, and budget. Resolve contradictions such as a requested market that conflicts with the supplied company list. Avoid inventing qualification criteria.

## Steps

1. Inspect `discover_companies` with `get_tool_info`. Confirm the price and constraints before a data request.
2. Write a precise natural-language `query` describing the requested companies. The tool exposes query, limit, and offset; do not invent separate country, revenue, or date arguments. Conditions mentioned in a query still need to be checked against returned evidence.
3. Request the first page explicitly, normally `limit: 10` and `offset: 0`, or a smaller limit to honor the user's cap. One page is one request.
4. Review the response before taking another step. Preserve returned company names, domains, available criteria evidence, and any available paging or resolved-filter information. Do not count email addresses as employees or infer an exact headcount from a size range.
5. Deduplicate by company domain while retaining distinct company identities and alternate domains where the evidence supports them. Do not merge companies merely because their names resemble each other.
6. Classify each candidate as supported fit, possible fit, excluded, or insufficient evidence. Explain each judgment using the user's stated criteria and available facts; do not fabricate an intent score or buying signal.
7. Additional pages require a new client decision. The schema accepts limit 1–100 and offset 0–10000, but offsets above zero depend on upstream paging entitlement. Continue only if access, paging evidence, total records, and budget allow it. Do not promise complete coverage or silently change a relative-date query between pages.
8. If the brief needs more detail, inspect `get_company` and enrich only the shortlisted domains. Record each additional request separately. Load `company_enrichment` for that task.

## Output

Use this table, omitting fields with no relevance to the task:

| Company | Domain | Returned matching evidence | Missing criteria | Fit assessment | Available source / observed time |
| --- | --- | --- | --- | --- | --- |

Explain the query, retrieval time, pages requested, deduplication decisions, and why the shortlist is a sample. Leave missing facts unknown. Distinguish a failed or unclear request from a successful response with no usable candidates. Follow shared recovery rules before deciding on further calls.

## Example task

"Find up to 10 software development companies in Europe, explain which requested criteria are supported, and stop after the first page."

If the user supplies all the records needed, analyze those records directly and do not fetch fresh data without a task-related reason. File output is produced by the client's own tools.

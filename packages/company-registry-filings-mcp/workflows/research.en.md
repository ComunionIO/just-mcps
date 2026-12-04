# Company Registry and Filings Research: research

1. Clarify the question, supplied identifiers, marketplace or jurisdiction, dates, sample limits and spending cap.
2. Inspect the relevant tools: `search_registered_companies`, `get_registered_company`, `list_company_filings`, `get_filing`. Select only the calls needed for this question.
3. Run the discovery tool when available, or ask for the exact identifier required by a lookup. Inspect actual records before reusing an ID or URL. Never substitute account, content and product identifiers for one another.
4. Request one page or record at a time. Carry a cursor only into the same tool and query context. Do not infer additional input parameters from response metadata.
5. Compare like-for-like records. Keep source links, dates, sample counts and unavailable fields. Use supplied materials without new calls when the user requests it.
6. Produce a sourced comparison table and an observation-led brief. The client model performs all analysis and writes local CSV/Markdown only when it has file tools.

## Evidence table

| Record / source link | Identifier | Collected / source date | Observed facts | Missing fields | Research implication |
| --- | --- | --- | --- | --- | --- |

## Stop conditions

Stop on missing required input, an unaffordable quote, an uncertain execution or a mismatched identifier. Do not retry to conceal an empty or partial sample. Request missing inputs or use the general OpenAny catalog for capabilities outside this package.

## Package scope

Resolve registered company identities and research available company records and filing metadata.

Resolve a registered entity by jurisdiction and a string company number, or its exact source URL. Preserve leading zeros and distinguish namesakes. Filing metadata is distinct from a complete original document; incorporation does not prove current trading activity.

## Task-specific method

Search within a jurisdiction, resolve one exact company, and keep its company_number as a string. Use the matched identity for get_registered_company and list_company_filings. Read get_filing only with an ID or URL from that entity's actual filings. Note source dates and missing documents.

legal name | jurisdiction | company number | filing ID/date | observed record | source URL

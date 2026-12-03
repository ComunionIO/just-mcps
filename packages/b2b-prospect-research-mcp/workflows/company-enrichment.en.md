# Company enrichment

Research a supplied list of domains and produce a comparison with explicit unknowns.

## Inputs

Use company domains, the requested comparison fields, any supplied evidence, and the allowed number of enrichments. A company name alone may be ambiguous; obtain a confirmed domain from the user or returned discovery evidence before using `get_company`.

## Steps

1. Preserve the input list. Normalize domains for comparison in the client while retaining the original input. Do not treat a URL path or an email address as a new company; avoid merging distinct company entities solely on a guessed parent domain.
2. Deduplicate confirmed domains before calling tools so repeated rows do not cause duplicate paid requests. Reuse already collected records where suitable for the requested freshness.
3. Inspect `get_company` using `get_tool_info`. Its business input is `domain`; pass a confirmed hostname. There is no batch array, free-text company-name field, or guaranteed field list in this tool.
4. Query one shortlisted domain at a time within the record and spending budget. A new company requires a separate request; the agent chooses whether each request is necessary.
5. Record the company facts actually returned. Preserve original units, ranges, source links, and evidence dates when supplied. Never turn a missing revenue, employee count, location, or technology field into a zero or a negative assertion.
6. Check identity: distinguish a legal entity, brand, subsidiary, and parent company when the evidence permits. Mark inconsistent names or locations for review rather than silently combining them.
7. Build a comparison using only the requested criteria. Label client-generated summaries and fit judgments separately from source facts. An inferred fit score requires an explicit user-defined method and sufficient evidence; this package provides no native scoring tool.
8. If contacts are required, load `contact_research` and inspect the relevant email tool before any separate request. Company enrichment does not imply that contact data was fetched or verified.

## Output

| Input domain | Returned company name | Requested facts | Missing fields | Identity questions | Available source / observed time |
| --- | --- | --- | --- | --- | --- |

Include a concise explanation of deduplication, domains not queried due to scope or budget, and conflicting evidence. Keep no-data, request failure, and unclear execution as separate outcomes. A profile is research input, not a qualification or due-diligence conclusion.

For CSV output, use the client's file tools, quote cells correctly, and protect formula-like text. Export only requested fields; keep request and billing records private.

# Compare supplied companies consistently

## When to use

Use this guide to compare a company list supplied by the user. It neither discovers companies nor runs a background batch job.

## Steps

1. Confirm each full registered name or Unified Social Credit Code. Resolve similarly named entities and identity mismatches. Use the supplied list without guessing additional companies.
2. Establish the purpose, company count, dimensions, time conditions, and authorized cost scope. Only filings support year and role; only penalties support date_from. Do not apply these filters to other tools.
3. Inspect the selected contracts and prices with get_tool_info. Count planned calls from the chosen companies and dimensions within the authorized scope. A preliminary scan is optional for each company.
4. Have the client run the same selected checks for each company. Each call remains one separate request. Retain request IDs, retrieval times, and original business content. Check an uncertain original request before another attempt.
5. Build an evidence matrix by company and dimension. Distinguish records returned, explicitly no records returned, unchecked, failed, and unknown. Never fill unchecked or failed cells with zero.
6. Compare available dates, statuses, roles, and sources. Keep scan counts, detail records, and case roles separate. Do not rank incompatible time scopes or interpret filing counts as probabilities of wrongdoing or adverse judgments.
7. Describe observed differences, missing information, and follow-up questions. Do not create an aggregate risk score, credit rating, or conclusion that a company is safe.
8. Let the client export Markdown or CSV as requested. Include query scope, time, status explanations, and sources. Preserve Chinese role values without translating them into unsupported upstream parameters.

## Output template

- Comparison scope: company list, dimensions, per-tool time conditions, retrieval time, and costs.
- Evidence matrix: company | dimension | query status | scan count or record summary | date/status | party role | source.
- Observations: compare only items with consistent scope and supporting data.
- Incomplete checks: identity problems, unchecked dimensions, failed requests, unknown outcomes, and coverage limits.
- Follow-up: facts for the user or a separately inspected capability to confirm; no automatic extra requests.

CSV may use one row per returned record. Also retain rows for dimensions without confirmed detail records so unknown checks do not silently disappear. Do not turn unrecognized business text into unsupported structured conclusions.

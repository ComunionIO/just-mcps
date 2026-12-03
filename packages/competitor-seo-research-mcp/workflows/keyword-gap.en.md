# Keyword sample gap

## Goal and inputs

Compare a supplied own domain and one competitor domain to find evidence for content research. Declare location code, language, sort, sample size per domain, brand exclusions and matching rules, collection-time requirements, and the task budget. There is no date-filter input; do not promise arbitrary historical dates.

## Steps

1. If comparable exports are supplied, inspect their metadata and analyze them locally. Missing market, date, or sort information limits comparability.
2. For fresh data, inspect get_ranked_keywords with get_tool_info and review costs within the existing authorization. The smallest comparison is one page per domain; do not fetch every page by default.
3. Use identical language, location, limit, offset, and order_by for both domains. Record values actually sent. Label an omitted value as an unspecified server default, rather than inventing a value.
4. Check that each response corresponds to its requested domain and contains identifiable keyword records. Preserve raw responses. If either side fails or cannot be interpreted, report an incomplete comparison instead of a gap list derived from one side.
5. Compare trimmed, case-normalized keys locally while preserving original spelling. Keep meaningful punctuation; do not automatically translate and merge keywords. Apply declared brand rules and flag ambiguous exclusions.
6. Report record counts, unique normalized terms, deduplication rules, and the intersection. Label competitor-only terms as absent from the own-domain returned sample. Separate them from terms present for both domains with different positions.
7. Explain candidates only with returned position, volume, difficulty, intent, CPC, estimated traffic, or other available fields. Distinguish CPC, advertising competition, and organic difficulty. Estimated traffic is not measured site traffic.
8. If more evidence is needed, let the client decide each extra page within budget. Advance offset by the previous limit and preserve other settings. Flag source or dataset-date changes as continuity risks; never promise full coverage.
9. Ground topic suggestions in the actual business and samples. For additional keyword metrics, use content_opportunities after inspecting its tool and costs; do not automatically read SERPs or page bodies.

## Output template

- Question and scope: domains, location, language, sort, sample parameters, brand exclusions, collection times, source-update times or unknown.
- Coverage: records, unique terms, intersection, failures, and missing fields for each side.
- Candidate table: original keyword, own-sample presence, competitor position, observed metrics, evidence reference, proposed topic, and limitations.
- Separate observations from recommendations: research rationale, missing evidence, and suggested next action.
- Costs and sources: actual request IDs, available settlement records, and unknowns; save Markdown/CSV through client tools when available.

This is a bounded sample comparison. Without comparable data, deliver the evidence and limits already available. Discover extra capabilities through the public catalog without executing them automatically.

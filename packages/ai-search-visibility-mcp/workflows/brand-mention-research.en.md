# Brand and domain mention research

## Inputs

Choose one plain domain or brand keyword. Specify platform when comparing surfaces, supported language/location filters when needed, a small explicit result limit, and an authorized budget. A starting limit of 5 is a study recommendation, not a server default.

## Steps

1. Select find_domain_mentions for a domain or find_brand_mentions for a keyword. Inspect its current parameters and full price, including base and result charges. Confirm that the selected filters have relevant coverage; do not assume every accepted combination is populated.
2. Use domain without scheme, path, port, or leading www; use ASCII/Punycode. Do not send keyword in the domain tool or domain in the brand tool. platform accepts google or chat_gpt; location is an integer code, not a country string. Google refers to AI Overviews.
3. Send one request with an explicit limit within the budget. Preserve the original result. There are no public date, cursor, or offset controls, and increasing the limit is a new decision.
4. Read actual matching questions, answers, references, and source dates when present. Keep question matches, answer-text matches, citations, and ordinary search-result matches separate; a domain match alone does not prove citation placement.
5. Deduplicate repeated observations using stable identifiers when supplied. If combining separately authorized domain and brand lookups, record the matching rule and overlap rather than adding the two counts.
6. Treat missing dates, unsupported filters, ambiguous matches, empty results, and failed requests distinctly. On unmet needs offer the general OpenAny MCP; do not silently switch APIs or rerun the query.

## Output

| Target | Platform | Matching question | Answer evidence | Match location | References | Source date |
| --- | --- | --- | --- | --- | --- | --- |
| Domain or keyword | Returned platform or unknown | Available question | Short excerpt or unknown | question / answer / citation / search result / unknown | Original URLs | Returned value or unknown |

Add requested versus observed filters, collection time, returned sample size, duplicate handling, request ID, and unavailable fields. Indexed matches are selected corpus observations; they cannot establish overall brand visibility, zero visibility outside the sample, or freshly generated ChatGPT answers.

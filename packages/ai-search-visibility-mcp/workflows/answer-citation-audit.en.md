# Answer and citation audit

## Inputs

One buyer question, a brand spelling or approved aliases, a plain domain, selected Google answer surface, subdomain policy, and authorized budget. If a surface is unspecified, ask the client to choose one; do not silently request both.

## Steps

1. Read get_tool_info for get_ai_overview or get_ai_mode. Confirm the question and the full price conditions. If they are unclear, deliver the plan without a data call.
2. Send exactly that question as query to the chosen tool. An optional max_cost_usd is a decimal string for one request, not the cumulative study budget. Do not invent locale, language, date, or device inputs.
3. Preserve the original response and request ID. If the execution or charge is unclear, stop further requests and inspect the original request using the client's available authorized recovery path.
4. Locate the returned answer and references from their actual structure. Missing references are unknown, not an empty list inferred from absent fields. A valid response without an answer is a separate outcome.
5. Compare brand text using the declared spellings. Copy a short necessary excerpt. Parse reference URLs and compare the real hostname to the target domain under the chosen subdomain rule. Keep search-result links separate.
6. Save one observation. A second surface or re-run is a separate request requiring its own scope and budget decision. Do not make it automatically.

## Output

| Question | Surface | Answer present | Brand named | Domain cited | Evidence / reference |
| --- | --- | --- | --- | --- | --- |
| Exact question | Selected surface | yes / no / unknown | yes / no / unknown | yes / no / unknown | Short text and original URLs |

Include collection time, returned source time or unknown, input context, request ID if present, domain-matching rule, and gaps. Report the cost only when supported by independent request or billing evidence. One observation does not establish a visibility percentage.

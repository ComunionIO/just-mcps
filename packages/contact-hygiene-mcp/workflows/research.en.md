# Email and Phone Validation: research

1. Clarify the question, supplied identifiers, marketplace or jurisdiction, dates, sample limits and spending cap.
2. Inspect the relevant tools: `verify_email`, `check_disposable_email`, `validate_phone_format`. Select only the calls needed for this question.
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

Check supplied email addresses, disposable-email flags and phone-number formatting for contact data quality.

Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.

## Task-specific method

Ask for a supplied contact and the check needed. verify_email and check_disposable_email answer different questions. For a phone, use request.telephone_number with explicit international context. Keep valid, invalid, unknown and catch-all distinctions from the actual response. Do not perform outreach.

contact reference | requested check | returned status | uncertainty | recommended correction

## Email fallback and phone input

For `validate_phone_format`, `request.telephone_number` must contain digits without a leading `+`. A national number needs `request.input_format` as an ISO3 country code; `request.output_format` can request `E164`, `PLUS_E164`, `NATIONAL` or an ISO3 country format. `verify_email` accepts optional `max_cost_usd`. Its runtime controls are `allow_fallback` (boolean, default `true`) and `max_total_cost_usd` (positive USD decimal string, at most six fractional digits). `get_tool_info` inspects both route quotes. At most one backup runs after a confirmed safe, uncharged failure; timeout, unknown state and successful empty results do not trigger it. Fields and status vocabulary may differ between routes.

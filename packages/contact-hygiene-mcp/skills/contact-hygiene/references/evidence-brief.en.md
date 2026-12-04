# Email and Phone Validation: evidence brief

Use the available outputs of `verify_email`, `check_disposable_email`, `validate_phone_format`. Start from collected evidence and ask before spending beyond the agreed scope. No additional request is required to write this brief.

## Deliverable

1. Research question, platform/region, collection date and sample coverage.
2. A table of sources and observed values, retaining identifiers and missing fields.
3. Three to five observations, each linked to evidence. Separate hypotheses from observed facts.
4. Limitations and unresolved questions. Avoid population estimates from small samples.
5. Suggested next steps and the precise additional data needed, if any.

If drafting content, use confirmed product facts and write original material; sampled opinions are not verified product claims. The client controls writing and local exports.

## Domain limits

Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.

## Domain report columns

contact reference | requested check | returned status | uncertainty | recommended correction

Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.

## Email fallback and phone input

For `validate_phone_format`, `request.telephone_number` must contain digits without a leading `+`. A national number needs `request.input_format` as an ISO3 country code; `request.output_format` can request `E164`, `PLUS_E164`, `NATIONAL` or an ISO3 country format. `verify_email` accepts optional `max_cost_usd`. Its runtime controls are `allow_fallback` (boolean, default `true`) and `max_total_cost_usd` (positive USD decimal string, at most six fractional digits). `get_tool_info` inspects both route quotes. At most one backup runs after a confirmed safe, uncharged failure; timeout, unknown state and successful empty results do not trigger it. Fields and status vocabulary may differ between routes.

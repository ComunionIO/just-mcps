# Business contact research

Find role-relevant domain contacts or look up an already identified person's work email.

## Inputs

Confirm the company domain, business purpose, target roles, maximum contacts, and spending limit. For known-person lookup, require a supplied or evidenced full name. Do not invent a person's name, infer one from an address, or search unrelated people to fill a quota.

## Domain contact path

1. Inspect `find_domain_emails` with `get_tool_info`, including its returned-email group pricing. The advertised per-group amount is not a flat price for any page size.
2. Set `domain` and an explicit initial `limit` no greater than 10 or the user's remaining record cap. Use `offset: 0` for a first page. Larger limits up to 100 and later offsets require a separate budget and pagination decision.
3. Add only relevant filters. `type` is `personal` or `generic`. `provenance` is `found` or `inferred`. Use actual booleans for `decision_maker`, not strings such as `"true"`.
4. `department`, `seniority`, `job_titles`, and `verification_status` are comma-separated strings. Verification values are `valid`, `accept_all`, and `unknown`. Department and seniority vocabulary can change; do not invent a frozen list. Invalid filter values can fail or be ignored upstream. Check returned records against the requested criteria, and diagnose an invalid-filter response before deciding on another request.
5. Keep returned names, roles, email values, source references, provenance, confidence, and verification details when present. Missing details remain unknown. Personal means a person-associated business address, not proof of personal ownership or outreach permission.
6. Review each page before deciding on the next one. Deduplicate addresses and preserve conflicting evidence. Do not request a larger page or loosen role filters automatically because a result is sparse.

## Known-person path

1. Inspect `find_person_email`. Supply the confirmed `domain` and the person's `full_name`; both are required by this package.
2. Perform one lookup for the requested identity. This tool does not accept a LinkedIn handle, a batch of people, or a separate verification operation.
3. Check whether the returned identity matches the requested person and company. Record uncertainty, source evidence, and any returned validation details without fabricating them.
4. An empty match means this lookup produced no email; it does not establish that the person lacks an address. An unclear or failed request follows the shared recovery process before any further call.

## Interpretation and output

Separate observed and inferred addresses. A `valid` label is a returned verification state, `accept_all` is not equivalent to individually confirmed delivery, and `unknown` remains unverified. None establishes current employment or guarantees deliverability. Preserve the exact returned state and evidence time when supplied.

| Company domain | Person / generic mailbox | Returned role | Email | Provenance | Verification state | Available source / evidence time | Identity uncertainty |
| --- | --- | --- | --- | --- | --- | --- | --- |

Explain the filters, page/sample boundaries, missing fields, and role relevance. Use no invented confidence scores or contact details. Save a minimal CSV only when requested, using the client's file tools and spreadsheet-safe text handling. This workflow does not send emails, enroll contacts in a campaign, update a CRM, or independently verify delivery.

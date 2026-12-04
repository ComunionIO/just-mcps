# contact-hygiene-mcp: evidence brief

Write from collected outputs of `verify_email`, `check_disposable_email`, `validate_phone_format` or supplied records. Do not fetch again merely to write.

## Deliverable

A contact-quality table separating verification, disposable flags and number formatting.

## Contents

1. Research question: Check supplied email and phone records for contact-data quality.
2. Method and coverage: Verify supplied email addresses and disposable flags separately. Phone formatting uses digits without a leading plus; a national number needs the documented country format. Preserve unknown and catch-all outcomes. State which checks ran and which were skipped.
3. Evidence table: Supplied contact | Check type | Returned status | Unknown / catch-all | Source time | Follow-up.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.

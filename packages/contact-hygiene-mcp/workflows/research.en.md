# contact-hygiene-mcp: domain research

## Task

Check supplied email and phone records for contact-data quality.

## Method

Verify supplied email addresses and disposable flags separately. Phone formatting uses digits without a leading plus; a national number needs the documented country format. Preserve unknown and catch-all outcomes.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `verify_email`, `check_disposable_email`, `validate_phone_format`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Supplied contact | Check type | Returned status | Unknown / catch-all | Source time | Follow-up

## Deliverable

A contact-quality table separating verification, disposable flags and number formatting.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.

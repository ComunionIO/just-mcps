# Email and Phone Validation: research guide

## Task

Check supplied email addresses, disposable-email flags and phone-number formatting for contact data quality. Select the tools and scope needed for the user's actual question.

## Method

Verify supplied email addresses and disposable flags separately. Phone formatting uses digits without a leading plus; a national number needs the documented country format. Preserve unknown and catch-all outcomes.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `verify_email`, `check_disposable_email`, `validate_phone_format`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Supplied contact | Check type | Returned status | Unknown / catch-all | Source time | Follow-up

## Deliverable

Your agent can prepare a contact-quality table separating verification, disposable flags and number formatting.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Check contacts supplied by the user; this package does not discover contacts or send messages. Keep disposable flags separate from deliverability, and phone formatting separate from live reachability. Unknown and catch-all results remain unresolved.

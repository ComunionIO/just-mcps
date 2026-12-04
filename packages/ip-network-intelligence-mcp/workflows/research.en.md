# IP and Network Intelligence: research guide

## Task

Look up supplied public IP and ASN records and parse User-Agent strings for network research. Select the tools and scope needed for the user's actual question.

## Method

Look up the supplied public IP, inspect a confirmed AS-prefixed ASN, and parse the full supplied User-Agent string independently. Separate approximate network location from personal identity.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `lookup_ip`, `lookup_asn`, `parse_user_agent`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Public IP / ASN | Query time | Network signal | Approximate location | User-Agent claim | Limitations

## Deliverable

Your agent can prepare a network-context brief with source signals and identity limitations.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Supplied public IP, ASN and User-Agent queries are separate operations. Approximate network location is not a personal address. A parsed User-Agent describes a string, not a verified device. No scanning or account access is included.

# ip-network-intelligence-mcp: domain research

## Task

Research a supplied public IP, ASN and User-Agent context.

## Method

Look up the supplied public IP, inspect a confirmed AS-prefixed ASN, and parse the full supplied User-Agent string independently. Separate approximate network location from personal identity.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `lookup_ip`, `lookup_asn`, `parse_user_agent`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Public IP / ASN | Query time | Network signal | Approximate location | User-Agent claim | Limitations

## Deliverable

A network-context brief with source signals and identity limitations.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Supplied public IP, ASN and User-Agent queries are separate operations. Approximate network location is not a personal address. A parsed User-Agent describes a string, not a verified device. No scanning or account access is included.

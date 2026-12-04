# ip-network-intelligence-mcp: evidence brief

Write from collected outputs of `lookup_ip`, `lookup_asn`, `parse_user_agent` or supplied records. Do not fetch again merely to write.

## Deliverable

A network-context brief with source signals and identity limitations.

## Contents

1. Research question: Research a supplied public IP, ASN and User-Agent context.
2. Method and coverage: Look up the supplied public IP, inspect a confirmed AS-prefixed ASN, and parse the full supplied User-Agent string independently. Separate approximate network location from personal identity. State which checks ran and which were skipped.
3. Evidence table: Public IP / ASN | Query time | Network signal | Approximate location | User-Agent claim | Limitations.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Supplied public IP, ASN and User-Agent queries are separate operations. Approximate network location is not a personal address. A parsed User-Agent describes a string, not a verified device. No scanning or account access is included.

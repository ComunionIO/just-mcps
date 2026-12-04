# solana-token-risk-research-mcp: domain research

## Task

Compare available risk observations for a supplied Solana mint.

## Method

Use the exact mint in both tools and preserve each report's methodology and time. Keep flags, missing values and differing conclusions separate.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_token_security`, `get_token_report`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Mint | Report source / time | Method | Flag | Missing value | Unresolved issue

## Deliverable

A two-source risk-evidence brief without a safety verdict.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Solana token-address reports from two distinct methodologies remain separate tools. Absence of a flagged risk is not proof of safety; match the exact mint and report time. No wallet interaction or token transaction.

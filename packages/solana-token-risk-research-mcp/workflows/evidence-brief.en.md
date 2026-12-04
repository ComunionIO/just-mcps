# solana-token-risk-research-mcp: evidence brief

Write from collected outputs of `get_token_security`, `get_token_report` or supplied records. Do not fetch again merely to write.

## Deliverable

A two-source risk-evidence brief without a safety verdict.

## Contents

1. Research question: Compare available risk observations for a supplied Solana mint.
2. Method and coverage: Use the exact mint in both tools and preserve each report's methodology and time. Keep flags, missing values and differing conclusions separate. State which checks ran and which were skipped.
3. Evidence table: Mint | Report source / time | Method | Flag | Missing value | Unresolved issue.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Solana token-address reports from two distinct methodologies remain separate tools. Absence of a flagged risk is not proof of safety; match the exact mint and report time. No wallet interaction or token transaction.

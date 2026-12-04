# Solana Token Risk Research: research guide

## Task

Research Solana token-security flags and available token risk reports. Select the tools and scope needed for the user's actual question.

## Method

Use the exact mint in both tools and preserve each report's methodology and time. Keep flags, missing values and differing conclusions separate.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_token_security`, `get_token_report`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Mint | Report source / time | Method | Flag | Missing value | Unresolved issue

## Deliverable

Your agent can prepare a two-source risk-evidence brief without a safety verdict.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Solana token-address reports from two distinct methodologies remain separate tools. Report unflagged fields as unflagged, leaving safety unresolved; match the exact mint and report time. No wallet interaction or token transaction.

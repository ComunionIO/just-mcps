# Threads Conversation Research: research guide

## Task

Research Threads posts and public profiles for conversation briefs. Select the tools and scope needed for the user's actual question.

## Method

Search a query, inspect selected post URLs and confirm known profile handles. Keep original post context, profile identity and any backup sample differences visible.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_posts`, `get_post`, `get_profile`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Post URL | Handle | Query / source | Attributed statement | Problem hypothesis | Coverage

## Deliverable

Your agent can prepare a conversation-evidence brief with attributed problems and follow-up questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Research public Threads posts and known handles. Search dates constrain the sample; post URLs and profile handles are different identifiers. Do not publish, message or infer full conversation coverage.

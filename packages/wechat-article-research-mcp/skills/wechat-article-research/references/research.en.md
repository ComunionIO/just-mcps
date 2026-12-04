# WeChat Article Research: research guide

## Task

Research WeChat public-account articles and available account information. Select the tools and scope needed for the user's actual question.

## Method

Choose article or account search scope. Read article details from complete public URLs and list account articles only with a verified username; an article business ID is not an account username.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_public_content`, `get_article`, `list_account_articles`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Article URL | Account username | Available date | Claim / source | Repetition | Missing context

## Deliverable

Your agent can prepare a source-attributed article comparison and an original editorial brief.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search scope is article or account. Detail reads require a complete public article URL; account listings need a known account username, which is not interchangeable with an article business ID.

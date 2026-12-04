# wechat-article-research-mcp: domain research

## Task

Compare public WeChat articles covering an industry topic and their account sources.

## Method

Choose article or account search scope. Read article details from complete public URLs and list account articles only with a verified username; an article business ID is not an account username.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_public_content`, `get_article`, `list_account_articles`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Article URL | Account username | Available date | Claim / source | Repetition | Missing context

## Deliverable

A source-attributed article comparison and an original editorial brief.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search scope is article or account. Detail reads require a complete public article URL; account listings need a known account username, which is not interchangeable with an article business ID.

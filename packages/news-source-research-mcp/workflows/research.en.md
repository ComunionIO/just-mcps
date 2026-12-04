# News Source Research: research guide

## Task

Research news search results and RSS sources for evidence-based briefs. Select the tools and scope needed for the user's actual question.

## Method

Submit one news-search task with keyword, `language_code` and `location_name`, or read a supplied feed URL. Separate publication dates, event dates, original reporting and syndicated copies.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_news`, `read_feed`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Source URL | Publication / event date | Original or syndicated | Claim | Corroboration | Missing context

## Deliverable

Your agent can prepare a source comparison with event chronology, duplicate coverage and unresolved claims.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

News search returns search-result samples; feed reads return available feed entries. Publication date, event date, original reporting and syndicated copies must be distinguished. No complete article or copyright license is implied.

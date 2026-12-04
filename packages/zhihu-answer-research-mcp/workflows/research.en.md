# Zhihu Answer Research: research guide

## Task

Research Zhihu questions, answers and available comments for sourced insight briefs. Select the tools and scope needed for the user's actual question.

## Method

Search the answer vertical with an explicit sort, verify the chosen answer IDs, then read available answer details and comments. Preserve author attribution and distinguish excerpts from complete text.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_answers`, `get_answer`, `get_answer_comments`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Answer ID / URL | Author | Sort / selection | Attributed viewpoint | Comment question | Text coverage

## Deliverable

Your agent can prepare an attributed viewpoint comparison with user questions and evidence limitations.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search is restricted to answers. An answer ID is required for detail and comment reads; preserve author attribution and distinguish excerpts from complete text.

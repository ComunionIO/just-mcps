# Stackoverflow Question Research: research guide

## Task

Search Stack Overflow questions by tag for sourced technical problem research. Select the tools and scope needed for the user's actual question.

## Method

Build the supported request object, preserve search and tag context, and inspect the returned question references. Match versions before treating an answer as applicable.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_questions`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Question URL | Query / tags | Version context | Suggested workaround | Evidence | Untested step

## Deliverable

Your agent can prepare a troubleshooting evidence brief with source links and untested suggestions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search public Stack Overflow questions by tag with the declared sort and limit. Returned text may be excerpts; there is no answer/thread-detail tool or automatic code execution.

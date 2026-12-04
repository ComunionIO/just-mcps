# Weibo Topic Research: research guide

## Task

Research Weibo posts, topics and comment samples with preserved sources. Select the tools and scope needed for the user's actual question.

## Method

Set start/end dates and hours before searching. Reuse actual post IDs for detail and comment reads, preserve the chosen sorting, and report only the collected window and sample.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_posts`, `get_post`, `get_post_comments`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Post ID / source | Search window / ordering | Source date | Reaction or question | Evidence | Gaps

## Deliverable

Your agent can prepare a dated topic-evidence table and a brief of questions, reactions and coverage gaps.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search requires explicit start/end dates and hours. Post IDs must come from actual results or supplied links; keyword samples are not platform-wide trending statistics.

# LinkedIn Company Research: research guide

## Task

Search LinkedIn companies and research public company profiles and posts for sourced business briefs. Select the tools and scope needed for the user's actual question.

## Method

Search companies when a query is available, confirm the exact company URL, and inspect its public profile and selected post pages. Keep company statements separate from inferred commercial signals.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `list_company_posts`, `get_company`, `search_companies`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Company URL | Profile fact | Post source / date | Observed company statement | Hypothesis | Gaps

## Deliverable

Your agent can prepare a company brief with public profile facts, dated post evidence and follow-up questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

The first version covers company discovery, known company profiles and public company posts. No personal-profile database, job search, private contact details or automated outreach is included.

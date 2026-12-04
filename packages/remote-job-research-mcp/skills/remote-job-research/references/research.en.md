# Remote Job Research: research guide

## Task

Research public remote-job listings for supplied role and location criteria. Select the tools and scope needed for the user's actual question.

## Method

Query Remote OK and We Work Remotely through their separate request structures. Preserve source, listing links, location eligibility and available dates; deduplicate only confirmed matching records.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_remoteok_jobs`, `search_weworkremotely_jobs`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Job source / URL | Role | Eligibility / location | Available date | Requirements | Duplicate status

## Deliverable

Your agent can prepare a source-separated job shortlist with requirements and application questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Two independent public job sources provide bounded listing samples. Keep source and application links, geography and publication date. Listings may have closed; no application or employer outreach is performed.

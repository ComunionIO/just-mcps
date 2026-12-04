# Hiring Signal Research: research guide

## Task

Research company hiring signals and available public business changes. Select the tools and scope needed for the user's actual question.

## Method

Search supported job criteria and confirm `company_id_or_domain` before reading company events. Retain posting and event dates; hiring activity is an observed signal rather than proof of growth or purchasing intent.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_jobs`, `get_company_events`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Company ID / domain | Job or event source | Date | Observed signal | Alternative explanation | Gaps

## Deliverable

Your agent can prepare a company-signal brief with job evidence, dated events and hypotheses to verify.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

LinkedIn job postings and classified company news are separate signals; LinkedIn company IDs and company-event domains are different namespaces and are never resolved implicitly; a posting describes an advertised role; growth, headcount and actual hiring intent remain unverified. Match the supplied company domain, date window and job location. Contact discovery and outreach are excluded.

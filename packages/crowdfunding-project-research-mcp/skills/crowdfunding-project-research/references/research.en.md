# Crowdfunding Project Research: research guide

## Task

Research crowdfunding projects and available campaign information. Select the tools and scope needed for the user's actual question.

## Method

Search projects, confirm actual project IDs, then inspect their update lists. Separate campaign claims, funding observations and evidence of delivery.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_projects`, `list_project_updates`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Project ID / source | Campaign claim | Funding observation | Update date | Delivery evidence | Questions

## Deliverable

Your agent can prepare a campaign brief with dated updates and unresolved delivery questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Research crowdfunding discovery and public project updates. Project slug, funding target, pledged amount, campaign state and update date remain distinct; sample pledges do not establish future delivery or investment returns.

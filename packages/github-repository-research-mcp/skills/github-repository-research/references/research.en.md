# Github Repository Research: research guide

## Task

Research public GitHub repositories, trending lists and known-user repositories. Select the tools and scope needed for the user's actual question.

## Method

Read exact repository URLs, inspect trending samples or a known user's repositories as separate operations. Preserve collection time and identity when interpreting activity.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_repository`, `list_trending_repositories`, `list_user_repositories`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Repository URL | Owner | Observation date | Activity metadata | Source | Open evaluation

## Deliverable

Your agent can prepare a repository shortlist with source metadata and evaluation gaps.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Read a known public repository, a dated trending sample or a user's repository page. Repository URLs, owners and pagination remain distinct. Stars and trending rank are not downloads, quality, security or adoption proof.

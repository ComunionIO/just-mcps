# Wikipedia Source Research: research guide

## Task

Research Wikipedia articles and available reference links for background briefs. Select the tools and scope needed for the user's actual question.

## Method

Search articles, confirm exact titles and language, then inspect article or external-link records. Preserve page identity and source attribution instead of assuming linked claims were verified.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_articles`, `get_article`, `get_external_links`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Language / title | Page source | Available date | External link | Attributed claim | Verification gap

## Deliverable

Your agent can prepare a reference map separating article context and external-source candidates.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search English Wikipedia pages, read a title and list external links. Page IDs, titles and external-link continuations are distinct. An external link is not necessarily a citation supporting a claim; preserve page context and source dates.

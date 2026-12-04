# Dependency Risk Research: research guide

## Task

Research package metadata, releases and known vulnerability records for dependency risk reviews. Select the tools and scope needed for the user's actual question.

## Method

Confirm ecosystem, package and version or commit before querying advisories. Keep registry metadata, Maven identity and advisory details separate; batch only the supplied queries within the local 20-query bound.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_package`, `get_maven_artifact`, `query_vulnerabilities`, `get_vulnerability`, `batch_query_vulnerabilities`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Ecosystem / package | Version / commit | Advisory ID | Affected range | Source date | Applicability gap

## Deliverable

Your agent can prepare a version-matched dependency evidence table with advisories, applicability gaps and follow-up checks.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Package metadata, Maven artifacts and vulnerability advisories are separate evidence groups. Match ecosystem, package and version. Use commit or version as documented; absence of an advisory is not a security guarantee. Batches are limited locally to 20 queries.

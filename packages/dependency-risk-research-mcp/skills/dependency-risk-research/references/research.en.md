# dependency-risk-research-mcp: domain research

## Task

Review metadata and known vulnerability evidence for the package versions I supply.

## Method

Confirm ecosystem, package and version or commit before querying advisories. Keep registry metadata, Maven identity and advisory details separate; batch only the supplied queries within the local 20-query bound.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_package`, `get_maven_artifact`, `query_vulnerabilities`, `get_vulnerability`, `batch_query_vulnerabilities`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Ecosystem / package | Version / commit | Advisory ID | Affected range | Source date | Applicability gap

## Deliverable

A version-matched dependency evidence table with advisories, applicability gaps and follow-up checks.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Package metadata, Maven artifacts and vulnerability advisories are separate evidence groups. Match ecosystem, package and version. Use commit or version as documented; absence of an advisory is not a security guarantee. Batches are limited locally to 20 queries.

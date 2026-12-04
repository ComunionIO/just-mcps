# dependency-risk-research-mcp: evidence brief

Write from collected outputs of `get_package`, `get_maven_artifact`, `query_vulnerabilities`, `get_vulnerability`, `batch_query_vulnerabilities` or supplied records. Do not fetch again merely to write.

## Deliverable

A version-matched dependency evidence table with advisories, applicability gaps and follow-up checks.

## Contents

1. Research question: Review metadata and known vulnerability evidence for the package versions I supply.
2. Method and coverage: Confirm ecosystem, package and version or commit before querying advisories. Keep registry metadata, Maven identity and advisory details separate; batch only the supplied queries within the local 20-query bound. State which checks ran and which were skipped.
3. Evidence table: Ecosystem / package | Version / commit | Advisory ID | Affected range | Source date | Applicability gap.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Package metadata, Maven artifacts and vulnerability advisories are separate evidence groups. Match ecosystem, package and version. Use commit or version as documented; absence of an advisory is not a security guarantee. Batches are limited locally to 20 queries.

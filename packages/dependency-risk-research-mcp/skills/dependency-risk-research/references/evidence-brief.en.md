# Dependency Risk Research: evidence brief

Write from existing outputs of `get_package`, `get_maven_artifact`, `query_vulnerabilities`, `get_vulnerability`, `batch_query_vulnerabilities` or supplied material. Do not collect again merely to write.

## Research scope

Research package metadata, releases and known vulnerability records for dependency risk reviews. State the user's question, the checks actually performed and the remaining coverage gaps.

## Contents

1. Identify the question, objects, sources and collection dates.
2. Organize records using these evidence columns: Ecosystem / package | Version / commit | Advisory ID | Affected range | Source date | Applicability gap.
3. Align identities and comparison context before linking observations to sources.
4. Separate hypotheses, counterexamples, missing fields and the specific follow-up evidence needed.
5. Use the client's model for original writing; export Markdown/CSV only with its file tools.

## Domain scope

Package metadata, Maven artifacts and vulnerability advisories are separate evidence groups. Match ecosystem, package and version. Use commit or version as documented; absence of an advisory is not a security guarantee. Batches are limited locally to 20 queries.

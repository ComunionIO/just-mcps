# github-repository-research-mcp: domain research

## Task

Compare public GitHub repositories and their available activity metadata.

## Method

Read exact repository URLs, inspect trending samples or a known user's repositories as separate operations. Preserve collection time and identity when interpreting activity.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_repository`, `list_trending_repositories`, `list_user_repositories`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Repository URL | Owner | Observation date | Activity metadata | Source | Open evaluation

## Deliverable

A repository shortlist with source metadata and evaluation gaps.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Read a known public repository, a dated trending sample or a user's repository page. Repository URLs, owners and pagination remain distinct. Stars and trending rank are not downloads, quality, security or adoption proof.

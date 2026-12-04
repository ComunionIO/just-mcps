# docker-image-research-mcp: evidence brief

Write from collected outputs of `search_images`, `list_image_tags`, `get_repository` or supplied records. Do not fetch again merely to write.

## Deliverable

An image-reference shortlist with tag evidence, source dates and unresolved checks.

## Contents

1. Research question: Research container-image repositories and available tags before choosing a reference.
2. Method and coverage: Search image repositories, confirm namespace/repository identity, and inspect tags and repository metadata separately. Keep tag freshness and source metadata distinct from vulnerability or runtime guarantees. State which checks ran and which were skipped.
3. Evidence table: Namespace / repository | Tag | Available update date | Source metadata | Missing checks.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Search image metadata, inspect repository details and list tags. No image is pulled, run or scanned; tags and download counts do not establish security or immutable reproducibility.

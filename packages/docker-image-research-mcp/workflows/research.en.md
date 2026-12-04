# docker-image-research-mcp: domain research

## Task

Research container-image repositories and available tags before choosing a reference.

## Method

Search image repositories, confirm namespace/repository identity, and inspect tags and repository metadata separately. Keep tag freshness and source metadata distinct from vulnerability or runtime guarantees.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_images`, `list_image_tags`, `get_repository`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Namespace / repository | Tag | Available update date | Source metadata | Missing checks

## Deliverable

An image-reference shortlist with tag evidence, source dates and unresolved checks.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search image metadata, inspect repository details and list tags. No image is pulled, run or scanned; tags and download counts do not establish security or immutable reproducibility.

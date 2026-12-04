# Docker Image Research: research guide

## Task

Research Docker Hub images, tags and available repository metadata. Select the tools and scope needed for the user's actual question.

## Method

Search image repositories, confirm namespace/repository identity, and inspect tags and repository metadata separately. Keep tag freshness and source metadata distinct from vulnerability or runtime guarantees.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_images`, `list_image_tags`, `get_repository`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Namespace / repository | Tag | Available update date | Source metadata | Missing checks

## Deliverable

Your agent can prepare an image-reference shortlist with tag evidence, source dates and unresolved checks.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search image metadata, inspect repository details and list tags. No image is pulled, run or scanned; tags and download counts do not establish security or immutable reproducibility.

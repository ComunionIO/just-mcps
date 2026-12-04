# x-social-research-mcp: domain research

## Task

Investigate public X discussions about an API product's onboarding experience.

## Method

Search a specific query and ordering, inspect known public profiles when relevant, and read selected post threads by URL. Keep search samples and thread context separate rather than treating them as a complete listening archive.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_posts`, `get_profile`, `get_thread`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Post / thread URL | Query / ordering | Account context | Reported friction | Counterexample | Coverage

## Deliverable

A sourced discussion brief with reported friction, context and counterexamples.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Search results, known public profiles and a supplied post thread are separate samples. Results do not represent complete social listening or historical archives.

# X Social Research: research guide

## Task

Research X posts and public profiles for sourced conversation analysis. Select the tools and scope needed for the user's actual question.

## Method

Search a specific query and ordering, inspect known public profiles when relevant, and read selected post threads by URL. Keep search samples and thread context separate rather than treating them as a complete listening archive.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_posts`, `get_profile`, `get_thread`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Post / thread URL | Query / ordering | Account context | Reported friction | Counterexample | Coverage

## Deliverable

Your agent can prepare a sourced discussion brief with reported friction, context and counterexamples.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Search results, known public profiles and a supplied post thread are separate samples. Results do not represent complete social listening or historical archives.

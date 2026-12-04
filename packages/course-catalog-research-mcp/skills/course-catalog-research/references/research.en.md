# Course Catalog Research: research guide

## Task

Research public course catalogues and available course details. Select the tools and scope needed for the user's actual question.

## Method

Search supported course criteria and inspect exact Coursera or Udemy references using their separate IDs. Preserve language, level and available price context.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_courses`, `get_coursera_course`, `get_udemy_course`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Course / platform ID | Skill / level | Language | Available duration / price | Source date | Questions

## Deliverable

Your agent can prepare a learning shortlist with course sources and enrollment questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Course discovery, a Coursera slug/URL and an independently supplied Udemy identifier are separate operations. Preserve provider, language, update date and price context; metadata is not enrollment, certificate access or redistribution permission.

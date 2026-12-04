# course-catalog-research-mcp: domain research

## Task

Compare course catalogue records for a supplied learning goal.

## Method

Search supported course criteria and inspect exact Coursera or Udemy references using their separate IDs. Preserve language, level and available price context.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_courses`, `get_coursera_course`, `get_udemy_course`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Course / platform ID | Skill / level | Language | Available duration / price | Source date | Questions

## Deliverable

A learning shortlist with course sources and enrollment questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Course discovery, a Coursera slug/URL and an independently supplied Udemy identifier are separate operations. Preserve provider, language, update date and price context; metadata is not enrollment, certificate access or redistribution permission.

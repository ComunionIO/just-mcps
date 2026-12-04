# crowdfunding-project-research-mcp: domain research

## Task

Research crowdfunding project records and their published updates.

## Method

Search projects, confirm actual project IDs, then inspect their update lists. Separate campaign claims, funding observations and evidence of delivery.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_projects`, `list_project_updates`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Project ID / source | Campaign claim | Funding observation | Update date | Delivery evidence | Questions

## Deliverable

A campaign brief with dated updates and unresolved delivery questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Research crowdfunding discovery and public project updates. Project slug, funding target, pledged amount, campaign state and update date remain distinct; sample pledges do not establish future delivery or investment returns.

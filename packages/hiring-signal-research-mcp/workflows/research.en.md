# hiring-signal-research-mcp: domain research

## Task

Compare job-listing observations with a supplied company's public events.

## Method

Search supported job criteria and confirm company_id_or_domain before reading company events. Retain posting and event dates; hiring activity is an observed signal rather than proof of growth or purchasing intent.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_jobs`, `get_company_events`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Company ID / domain | Job or event source | Date | Observed signal | Alternative explanation | Gaps

## Deliverable

A company-signal brief with job evidence, dated events and hypotheses to verify.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 LinkedIn job postings and classified company news are separate signals; LinkedIn company IDs and company-event domains are different namespaces and are never resolved implicitly; a posting is not proof of growth, headcount or hiring intent. Match the supplied company domain, date window and job location. Contact discovery and outreach are excluded.

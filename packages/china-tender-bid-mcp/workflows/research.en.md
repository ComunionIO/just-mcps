# china-tender-bid-mcp: domain research

## Task

Research a known Chinese company's tender participation and related company leads.

## Method

Use an exact registered name or credit code for company records, and use the distinct company-discovery request for leads. Preserve notice roles and dates; some responses contain JSON text inside content blocks.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_company_tender_records`, `search_tender_companies`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Registered entity | Notice / source | Participation role | Date | Record text | Identity gap

## Deliverable

A company participation brief with dated roles, evidence sources and identity questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Some business records arrive as JSON text inside content blocks; the client reads those original field names. Find tender-participating companies and read records for a known registered company name or credit code. Keep participation roles distinct; this is not a global notice-fulltext search or a procurement action.

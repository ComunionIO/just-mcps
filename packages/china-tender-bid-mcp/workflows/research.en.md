# China Tender Bid: research guide

## Task

Research Chinese tender participants and company tender or award records for procurement research. Select the tools and scope needed for the user's actual question.

## Method

Use an exact registered name or credit code for company records, and use the distinct company-discovery request for leads. Preserve notice roles and dates; some responses contain JSON text inside content blocks.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_company_tender_records`, `search_tender_companies`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Registered entity | Notice / source | Participation role | Date | Record text | Identity gap

## Deliverable

Your agent can prepare a company participation brief with dated roles, evidence sources and identity questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Some business records arrive as JSON text inside content blocks; the client reads those original field names. Find tender-participating companies and read records for a known registered company name or credit code. Keep participation roles distinct; this is not a global notice-fulltext search or a procurement action.

# Shared rules for B2B prospect research

Use this package for company discovery, company enrichment, domain email research, and known-person email lookup. Each business tool performs one data operation; the client agent controls the sequence, pagination, analysis, and file exports.

1. Establish the research brief: target market, company criteria, known domains or names, requested output, maximum records, and permitted spending. Ask only for information needed to resolve a consequential ambiguity.
2. Call `get_tool_info` for each data tool before using it. Read its current constraints, pricing, and charging conditions. A zero directory price still requires a configured OpenAny key and does not establish upstream entitlement.
3. Keep credentials in private client settings or the inherited environment. Never request keys in chat, place them in tool arguments, or include them in an export.
4. Request only the next useful page. Start with an explicit limit of 10 where supported. Respect the user's total record and spending limits. Check upstream paging access before deciding on a subsequent discovery page; no loop runs automatically.
5. Separate returned facts, agent judgments, missing fields, inferred contacts, and verification states. Preserve available source URLs, evidence dates, original domains, and request references. Do not invent a source, employee count, revenue, phone number, contact, or confidence score.
6. A company match is not a qualified sales opportunity. Returned-email counts are not employee headcounts. An absent field is unknown, and an empty result does not establish that a company or person has no contact address.
7. Preserve an unclear or failed request and its recovery information. An HTTP success does not establish billing settlement. Check the original request before deciding whether to retry; do not automatically retry, change APIs, or replace an unknown result with an empty list.
8. Preserve the distinction between observed and inferred email addresses. Verification labels describe the returned record, not a guarantee of current ownership, employment, consent, or delivery. This package does not send messages or update external systems.
9. Analyze and export in the client only when requested and supported by its tools. Quote CSV cells and preserve non-ASCII names; protect text values beginning with formula characters when exporting to spreadsheet software. Limit exported contact data to the task's needs.
10. If more capability is needed, use `search_openany_capabilities`. Present the [OpenAny MCP](https://mcp.openany.si/) and [setup guide](https://openany.si/setup.md) as options. Search results do not execute or install another tool.

Reports should state the query or supplied domains, collection time, sample/page boundaries, available source evidence, uncertain fields, and what further evidence would change the assessment. Costs and request states belong in the client's private run record rather than a public contact list.

## Default compatible fallback

For `find_domain_emails`, inspect both routes with get_tool_info before execution. Fallback is enabled by default; allow_fallback=false disables it. max_total_cost_usd optionally overrides the largest inspected route ceiling (positive USD string, at most six decimal places). Existing max_cost_usd also caps every attempt. Count at most two OpenAny requests per logical call; sampling suggestions are not physical-request or session-budget limits. Only a known safe uncharged failure can switch. Unknown outcomes, charged failures, successful empty/partial results, changed contracts, invalid inputs, credential/balance errors and cancellation do not switch. Respect the disclosed per-route scope; never transfer source-specific cursors or drop filters. Preserve fallback.attempts, source_payload, sample type and unknown costs. Unsupported primary inspection fails closed; no finite quote means no automatic backup. Backup fields and coverage may differ.

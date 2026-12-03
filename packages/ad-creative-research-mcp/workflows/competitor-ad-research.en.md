# Competitor ad research

## When to use

Collect public references from Meta Ad Library and Google Ads Transparency, verify advertiser identity, and compare messaging in a small sample. This workflow does not audit an advertising account or rank ad performance.

## Establish scope

1. Extract the category, competitor brands, domains or advertiser IDs, target market, period, research purpose and budget from existing context. Ask only for missing information that affects the next step.
2. Define the deliverable, such as one page of ad references for two brands in a specified market. Describe the sample and gaps rather than promising a complete inventory.
3. Reuse supplied ad IDs, links and existing data where possible. Select relevant tools instead of calling every tool by default.

## Collect a sample

1. Read get_tool_info for each selected data tool. Review its inputs, current price and known limits. Use max_cost_usd when useful, while separately controlling the session budget in the client.
2. For Meta, use search_meta_ads with required query and optional country, status, media_type, search_type, sort_by, start_date, end_date and ad_type. Use the current contract for allowed enum values.
3. For Google, use list_google_ads with at least one of domain or advertiser_id; optionally supply region, format, platform, start_date, end_date and topic. A political topic requires region. This tool is not arbitrary keyword search.
4. Request one relevant page first. Read it before deciding on another page; pass that tool's returned cursor unchanged with the original context. Do not invent a continuation when no cursor is available.
5. Inspect advertiser identity, ad IDs, source links and content. Mark attribution as confirmed, pending or irrelevant. A brand keyword in ad copy does not identify the advertiser.
6. Deduplicate records only when the client can identify the same ad ID or source URL. Do not merge different platforms or treat a count across sampled pages as a platform total.
7. Call get_meta_ad only for selected Meta references that merit inspection. Request video speech transcription only when needed; do not add two calls to every search result by default.

## Compare observations

- Group by advertiser and platform. Inspect audience context, problem, benefit claim, evidence, offer, CTA and format only when available.
- Attach an ad ID or source link to each observation. Mark unobserved visual content explicitly rather than inferring shots from a transcript.
- Keep Meta impression-date filtering separate from Google first-shown filtering. Do not fill missing dates, markets or text with guesses.
- Write “not observed in this sample” rather than claiming an advertiser has no ads. An impressions sort option does not supply comparable impression metrics.
- If a request outcome is unknown, stop dependent work, preserve its request ID and check the original request. Do not switch APIs to fill the gap.

## Output template

State scope and retrieval time, then provide:

| Advertiser and attribution status | Platform | Ad ID / source | Search context and date interpretation | Visible content | Angle / benefit / evidence / CTA | Gaps and limits |
| --- | --- | --- | --- | --- | --- | --- |

Follow the table with:

1. Sample observations supported by citations.
2. Interpretations to validate, including counterexamples.
3. References worth taking into creative_brief.
4. Uncovered markets, pages, periods, fields and cost-reconciliation status.

Explain the purpose and spending scope of additional pages or platforms. Use search_openany_capabilities to find unmet capabilities without executing them. Let the client export Markdown or CSV to the user's requested location when file tools are available.

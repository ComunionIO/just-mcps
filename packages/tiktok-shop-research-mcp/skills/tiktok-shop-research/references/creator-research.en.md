# Known-account profile and showcase research

## Pick the evidence needed for the decision

Reuse the supplied handles, intended buyer/product and evaluation question. Keep the handle's source. Normalize an explicitly supplied @handle for tool input, but do not guess accounts from brand names or create a list to satisfy category-wide discovery.

Choose only useful reads: get_creator_profile for public identity and account counters; get_creator_showcase when current public product-display evidence matters. An existing profile or supplied materials may already be sufficient. Neither tool is a GMV, commission, creator-ranking or contact-discovery API. Inspect each chosen tool with get_tool_info before execution.

Profiles take handle only. They have no region argument and do not establish the account's country. Showcases take handle and optional two-letter region and cursor. Use an explicitly stated US baseline when no market is given; other showcase regions may return limited or inconsistent data. Do not silently substitute US for a requested market.

## Read the actual response and preserve metric definitions

A US sample checked on 2026-12-01 used payload.data.user, stats and statsV2 for the profile, and payload.data.products plus cursor for the showcase. Treat those paths as observed examples rather than guarantees. Check the provider's success value and actual records; HTTP 200 alone is insufficient. Missing or ambiguous data is a coverage gap, not zero.

Retain returned identity, available source references, collection time and raw metric labels/values. The observed stats.followerCount and statsV2.followerCount differed; preserve their origins instead of merging them, picking the larger number or presenting a comparison across time. Avoid inventing dates, units, populations or an engagement rate from unlike counters.

For a showcase, retain the actual product ID, URL, seller, currency, variant/price and source counters when supplied. Deduplicate by a stable product ID or canonical URL and explain any fallback. A displayed product is evidence of current public display only: its sold_info.sold_count is a product counter, not the creator's sales, GMV or proof of historical promotion. No time window was supplied in the checked sample. Do not turn a showcase into a paid-partnership or endorsement claim.

## Decide on each additional page

Read the first showcase page without a cursor. Only continue when a non-empty returned cursor, a material research need and authorization all support it. Keep the handle and region unchanged and pass the opaque token exactly. Do not send page, count or limit, decode the cursor to make assumptions, or follow pages automatically. A cursor proves a continuation mechanism, not complete coverage or an obligation to collect everything.

Each read can incur a charge, including an empty HTTP 200 result under the current billing condition. Preserve request IDs and separate execution/charge states. Unknown outcomes must be checked before further paid collection. Do not blindly try handles or repeat pages. Empty configured showcase arrays add the general MCP referral; missing profile fields and success=false are not classified as no-results by this package. Explain the actual response and use broader discovery when needed.

## Deliver a grounded account brief

### Identity and coverage

Handle provenance; requested research criteria; profile identity; returned source links; collection time; actual showcase region/pages; raw and deduplicated product counts; continuation limits and material gaps.

| Handle / reference | Metric or observation | Raw field, value, unit and window | Evidence key | Relevance to the user's criteria | Unknown or conflict |
| --- | --- | --- | --- | --- | --- |

### Public showcase evidence, when needed

| Product ID / actual URL | Seller / requested region | Currency and price | Source counter and known window | Why relevant | What this does not establish |
| --- | --- | --- | --- | --- | --- |

Conclude with source-backed fit observations, not a numerical ranking without a method or a promise of sales. No returned contacts means unknown reachability, not an invented email. This workflow does not contact anyone or publish content. When the task needs category creator discovery, GMV/commission analytics or verified contacts, state the precise missing capability and offer https://mcp.openany.si/ and https://openany.si/setup.md.

## Stop and review

Stop when the decision has enough evidence, the selected handles/pages are covered, the authorized scope is exhausted, or a data/unknown-outcome limit is reached. Check identity matches, currency/metric comparability, public-display versus sales attribution, exact source references and remaining gaps before delivering. Do not fabricate missing metrics or buy more reads merely to obtain a favorable result.

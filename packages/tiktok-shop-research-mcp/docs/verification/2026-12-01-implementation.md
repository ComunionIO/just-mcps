# TikTok Shop Research MCP — API fit and implementation verification

Historical pre-authentication record. See the subsequent [full real-key verification](2026-12-01-full-validation.md): product/review data passed, while creator positive data remains unverified. Later local tests and guide versions supersede the counts below.

Date: 2026-12-01. Package: `@openanysi/tiktok-shop-research-mcp@0.1.0`. Runtime: Node.js 22+, ESM, stdio. Shared SDK: the published `@openanysi/openany-core@0.1.0` with matching MCP client 2.4.0.

## API fit

The four public OpenAny contracts were read anonymously on this date. They support the narrowed research scope at the contract level: keyword product discovery, available product details, review-page reads and known US creator data. Original promotional scripts are a client-model workflow using product facts and collected evidence.

| Data tool | API ID | Exposed inputs |
| --- | --- | --- |
| search_shop_products | anyapi_post_v1_run_tiktok_shop_search | required query; optional country and limit (1–30) |
| get_shop_product | anyapi_post_v1_run_tiktok_shop_product | required url; optional region |
| get_shop_product_reviews | anyapi_post_v1_run_tiktok_shop_product_reviews | required url; optional page (integer >=1) and region |
| get_shop_creator | anyapi_post_v1_run_tiktok_shop_creator | required known handle; optional region (US/us only) |

All four required upstream input sets are mapped directly. Public `api_version`, credentials, date ranges, category IDs and unsupported pagination inputs are not added. Search limits up to 30 are only documented as honored in the US. Review pagination uses a 1-based page, not a cursor. Search exposes the contract's 15 market codes; this is not evidence of equivalent detail/review/creator coverage.

The current search/detail/review contracts expose available rules-based pricing, while creator pricing is fixed per call. Current prices are read at execution planning time; this document makes no permanent price quote.

Historical 7/30-day sales estimates, category-based creator search, product-linked creator relationships, verified contact details and existing-video transcript extraction are outside the implemented scope. Source-reported sales counters and unknown-window creator metrics cannot establish those capabilities.

## Executed checks

| Check | Result |
| --- | --- |
| Registry dependency installation and lockfile | Passed; SDK 0.1.0 downloaded from npm with integrity and no local link |
| Clean npm ci | Passed |
| npm test | 8 tests passed; real MCP protocol with saved public contracts and explicitly synthetic business payloads |
| npm run check | Passed; JavaScript/configuration/assets and unversioned scoped README installation checked |
| npm run smoke:package | Passed; local tarball executed through offline npm exec outside the repository; 7 tools and 8 bilingual guide reads |
| npm run verify:mcp | Passed; 18 real local-stdio calls with live public catalog operations and an explicitly empty key |
| Existing repository and license | Original Git HEAD and LICENSE preserved |

The local tests cover exact field mapping, one business dispatch per accepted execution, US search-limit bounds, unsupported search controls, one-based review pages, no cursor substitution, US-only creator input, keyless utility responses, pre-inspection and no-key rejection, candidate/empty-catalog referrals, and unknown execution without replay.

The anonymous live run made 8 workflow reads, 4 actual public contract inspections, 4 expected business-tool rejections and 2 catalog searches. A TikTok Shop query returned 3 candidates; a single opaque no-match token returned 0. All utility result types contained the general OpenAny MCP link and `automatic_execution: false`. The server instructions also contained the general MCP link. See the [live tool-call evidence](2026-12-01-live-utilities.json).

Local stdio initialization took 209 ms in this one run. This is not an npm download/cold-start, percentile, throughput or provider-latency benchmark.

## Validation limits

No API key or paid business request was used. Expected `openany_core_credentials_missing`, `not_started` and `not_charged` results validate credential boundaries, not successful data retrieval. Supplier examples are marked `supplier_verified: false`; actual business payload fields, review continuation, complete data coverage and settlement were not verified.

No provider-specific `resultHints` were configured because trustworthy payload paths were not available. The SDK still returns referrals from all three utility tool types, and the guides/instructions direct the Agent to offer the general MCP for unmet needs. Semantic empty-result detection and autonomous client recommendation require separate evidence.

This task did not publish to npm or push Git changes. Package execution was verified through a local tarball and the public SDK, not through a public installation of this MCP. At the preflight query, the intended npm package returned E404. Publication and post-release verification remain distinct from the completed local implementation.

## Companion Skill follow-up

The guide content was subsequently expanded to revision 0.1.1 with a portable consumer Skill and canonical source synchronization. See the [companion Skill verification](2026-12-01-companion-skill.md) for current local packaging evidence. The live utility run above belongs to the earlier guide content.

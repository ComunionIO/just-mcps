# Full verification — 2026-12-01

The authenticated US product and review workflow passed. **Creator positive-data verification did not pass:** both known-handle requests returned `found: false`, `reason: not_found`, `data: null`. Do not describe all business data capabilities as verified.

## Actual business calls

The real source CLI ran outside its checkout and used the public `@openanysi/openany-core@0.1.0`, its default timeout and actual stdio MCP calls. Credentials came from private environment configuration; they are excluded from these records. Current `get_tool_info` contracts and pricing were inspected first. Requests were sequential, with original-request billing checks before the next paid call. No request was replayed. The second creator input was a distinct, sourced positive-case attempt, not a retry of the first handle.

| Tool | Input summary | Elapsed ms | Provider found | Charged microUSD | Request ID |
| --- | --- | ---: | --- | ---: | --- |
| `search_shop_products` | phone case | 4297 | true | 950 | `e1c7ad14-aee7-4019-8932-aeb45e517089` |
| `get_shop_product` | Selected product URL | 3992 | true | 950 | `51bcfe6f-9a09-439c-8f7e-d723509e1861` |
| `get_shop_product_reviews` | Selected product URL | 3236 | true | 950 | `060242c3-dbdc-4525-94d2-75a7c14d3a8e` |
| `get_shop_creator` | golinutrition | 3930 | false / not_found | 5500 | `4ef77acc-178c-430d-90f1-576ff3152497` |
| `get_shop_creator` | simplymandys | 4892 | false / not_found | 5500 | `234e1867-d1bc-409e-96b9-7cbc8f07c442` |

The search returned three actual product URLs. The selected product was `1732818225990570750`; details and reviews used that exact returned URL, and all five review product IDs matched. Details returned a USD price range of `$3.77 - 7.19`, rating `4.4`, `reviewCount: 5`, `soldCount: 45`, nine image URLs and sixteen specification entries. The sales counter has no supplied date window. Search prices did not carry explicit currencies and are not silently labelled USD. Duplicate material specification names with differing values were retained as a data-quality question.

Reviews used `page: 1`, `region: US`: five raw records, five unique IDs, three readable-text records, two blank-text records and `hasMore: false`. No second page was requested. This is the observed sample, not a guarantee of complete review coverage.

`golinutrition` came from the public API example. [TikTok's official article](https://newsroom.tiktok.com/black-friday-and-cyber-monday-on-tiktok-shop?lang=en) links the second handle, `simplymandys`. The article supports the handle's provenance, not a promise that this provider can return it. Neither miss proves that an account does not exist, and neither record establishes an association with the researched phone case.

## All seven tools

| Tool | Evidence and outcome |
| --- | --- |
| `search_shop_products` | Real authenticated search returned 3 products |
| `get_shop_product` | Real authenticated read returned the selected product |
| `get_shop_product_reviews` | Real authenticated page returned 5 records, 3 readable |
| `get_shop_creator` | Two real authenticated misses; positive data remains unverified |
| `get_tool_info` | All 4 current contracts and prices read; internal version absent from public tool parameters |
| `get_workflow` | All 4 workflows read in both languages anonymously; task guidance was followed by the client |
| `search_openany_capabilities` | Real candidate discovery and opaque zero-match search returned the appropriate OpenAny referrals; authenticated session also queried creator discovery |

## Billing and performance

The five request-ID usage records total **13,850 microUSD ($0.01385)**. The available-balance decrease and monthly-key-usage increase independently match that amount. This includes both empty creator reads at 5,500 microUSD each: HTTP 200 with `found: false` was charged under the inspected condition.

The SDK's `execution_state` / `charge_state` remained `unknown`, and the usage endpoint's `chargeStatus` / `pgSyncStatus` also remained `unknown`. They were preserved. Matching request log amounts plus balance and allowance deltas support the cost conclusion; they do not certify a PG synchronization state. Creator payload `costUsd: 0.006` differs from the exact 5,500 microUSD record, so the floating value was not used as the precise bill.

Business calls took 3236–4892 ms. Latest local startup was 221 ms. These are individual observations, not a load test, P95, QPS or availability commitment.

## Installation, boundaries and corrections

- Clean registry install completed: 20 packages, audit reported zero vulnerabilities at the check time.
- 13 local tests passed: schemas/market bounds, mappings, one-request behavior, hidden API version, utility tools without a key, contract/session isolation, price unavailable, failed refresh, contract drift, credential redaction, unknown outcomes, no replay, unavailable API/catalog referrals, explicit empty results and CLI startup/shutdown.
- 18 anonymous live checks passed: 8 bilingual guide reads, 4 contract reads, 4 expected credential rejections and 2 catalog searches. These sent zero business requests.
- Isolated local tarball installation/startup passed with 7 tools, 8 guide reads and 12 companion Skill files. No private environment file is packaged.
- The npm registry returned 404 for this MCP during the run. Public `npx -y @openanysi/tiktok-shop-research-mcp` installation and npm-page README rendering remain unverified. Nothing was published.
- Fixed missing empty-result configuration using observed response locations. The second **real** creator miss returned `openany_referral.reason: no_results` with the main MCP and setup links. Payload and charge states remained intact. Missing fields or unrelated empty arrays do not trigger a miss; local regressions cover these distinctions.
- Updated the review and creator guides with the observed sample shape, blank-text handling, paid-miss behavior and remaining creator gap. Source guides, installed companion Skill and portable ZIP are synchronized. Bundling a Skill does not establish automatic host activation.

## Client workflow exercise and remaining limits

The client exported product, review and creator-check CSVs, a source-linked research brief and an original video draft from the observed evidence, without adding backend orchestration or a writing-model API. Raw responses, billing snapshots and client outputs are retained privately outside the npm package; public records omit account identifiers and credentials.

The US product/review path and original drafting from it are usable in this sample. Useful creator metrics remain unverified and should be checked with a supplier-confirmed retrievable sample or investigated upstream before being advertised as validated. Other countries, multiple review pages, large datasets, load, future availability and cross-host native Skill activation were not tested.

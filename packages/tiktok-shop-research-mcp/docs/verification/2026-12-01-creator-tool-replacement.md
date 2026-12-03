# Creator-tool replacement verification

Date: 2026-12-01. Package remains `@openanysi/tiktok-shop-research-mcp@0.1.0` before initial npm publication. Shared SDK remains `@openanysi/openany-core@0.1.0`.

## Result and implementation

The old `get_shop_creator` tool has been removed. Two atomic tools now map to verified existing APIs:

| Public tool | OpenAny API | Exposed inputs |
| --- | --- | --- |
| get_creator_profile | scrapecreators_get_v1_tiktok_profile | required known handle |
| get_creator_showcase | scrapecreators_get_v1_tiktok_user_showcase | required known handle; optional two-letter region and opaque non-empty cursor |

The server now exposes five business tools plus three keyless utilities, eight tools in total. Each business tool performs one API request. Profile reads do not automatically read showcases; showcase reads do not automatically follow cursors. The existing SDK handles credentials, current contracts, API version, execution, errors and configured referrals. No SDK code, runtime dependency or remote orchestration service was added.

The existing product search/detail/review tools remain. Their real business-data evidence is preserved in the [earlier full verification](2026-12-01-full-validation.md); this replacement did not repeat those paid reads. Current fixtures, protocol checks and anonymous live contract reads cover all five bindings.

## Real calls through the updated MCP

An official MCP client launched the actual source CLI outside its checkout, checked the eight tool names and absence of the removed tool, read the new creator guide and both current contracts/prices, then called each new tool once. The SDK's default timeout was unchanged. Credentials came from private configuration, not arguments or artifacts.

| Tool | Request ID | Elapsed ms | Charged microUSD |
| --- | --- | ---: | ---: |
| `get_creator_profile` | `d656e126-b27c-4461-a4bb-5e9a5de22314` | 2647 | 1880 |
| `get_creator_showcase` | `14b5ba7b-319b-41e8-981d-5f1fda44272b` | 5250 | 1880 |

`get_creator_profile({"handle":"simplymandys"})` returned HTTP 200, provider `success:true` and matching `uniqueId` / user ID `7014603102829593606`. The profile contains `stats` and `statsV2`; their counter values are retained separately rather than merged or treated as two time observations.

`get_creator_showcase({"handle":"simplymandys","region":"US"})` returned HTTP 200, provider `success:true` and **17 first-page products**, with a continuation cursor. No later page was requested. The earlier candidate-API diagnosis returned 18 products; those are separate live observations, not fixed counts or evidence that the MCP trims results. The raw updated-MCP payload contains 17.

The two request-ID usage records total **3,760 microUSD ($0.00376)**. Each exact amount also matched its available-balance decrease and monthly-key-usage increase before the next paid call. SDK execution/charge states and usage chargeStatus/pgSyncStatus remain unknown and were preserved; the cost conclusion does not certify a PG synchronization state.

## Local, anonymous and package checks

- 14 local tests passed: all binding mappings and single requests, schema bounds, profile-only inputs, opaque showcase cursor passthrough, no implicit extra calls, keyless utilities, contract/session isolation, unavailable pricing, contract drift, credential redaction, unknown outcomes and referrals.
- 20 anonymous live checks passed: 8 bilingual workflow reads, 5 contract reads, 5 expected keyless business rejections and 2 catalog searches. They dispatched zero business requests.
- Isolated local tarball installation/startup passed: eight tools, eight guide reads and twelve companion Skill files. Public SDK dependency remains the fixed registry version, without a local link.
- Skill format validation passed. The canonical playbooks, generated guides, installed Skill and portable ZIP are synchronized. Guide versions are 0.2.0.
- npm registry returned 404 for this MCP during the replacement check. No publish, push or commit was performed; public unversioned npx installation and npm-page rendering are not claimed.

## Data and compatibility boundaries

The public profile tool has no region argument and does not establish account country. US showcase input is verified; other regions may be unreliable. The new showcase empty-result hint is `/data/products`, relative to the SDK payload. Profiles have no configured empty-result hint, so missing fields or provider `success:false` are not relabelled as no-results. Product/review hints remain unchanged. Errors and unknown states keep their own recovery path.

A showcase supports current public display only. Its product sold_count is not creator-attributed sales, GMV, commission, a recent-sales window, historical promotion or proof of a paid partnership. The updated README and optional Skill preserve those distinctions. They do not add category-wide creator search, contacts or GMV analytics.

The removed tool name is not retained as an alias for a different output contract. Clients using it must refresh tools and choose the profile/showcase tools as needed. Only one known account and one US page were real-tested; other accounts, regions, later pages, load and automatic native Skill activation remain outside this check. Private responses, billing snapshots and a 17-row CSV are kept outside the npm package.

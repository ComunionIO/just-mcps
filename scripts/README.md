# Verification inputs

These repository-only tools validate inputs without making data calls:

```sh
npm run test:verification
node scripts/check-verification-inputs.mjs packages/taobao-product-research-mcp /private/path/cases.json /private/path/responses.json
```

`cases.json` contains a nonempty array of `{ "tool": "get_product", "input": { "item_id": "PLACEHOLDER" }, "derive": true }`. `responses.json` maps source tool names to their previously recorded structured results. Real cases, responses and reports stay outside the repository; never commit keys, private inputs or raw responses.

Use `deriveFollowupInput` from `verification-inputs.mjs` in a live verification harness. It derives App Store IDs from actual search records, WeChat usernames from article details, exact Google entity IDs in a one-task array, Taobao product IDs from search results, and Instagram comment URLs from exact shortcodes. If a required source identifier is missing, skip the dependent call instead of retaining a fixture value. Keep long IDs as strings and preserve source context.

Before reserving budget or calling a data tool, run `assertValidToolInput` against its actual `tools/list` schema (or the inspected candidate binding schema). A preflight rejection is `not_started` / `not_charged` and must be recorded separately from a transport failure. Validate explicit cases as well as automatically derived inputs; do not silently wrap a malformed object or discard unsupported filters.

`classifyBusinessResult` distinguishes a received envelope from configured nonempty/empty collections, explicit not-found responses and documented business errors. `nonempty_sample` still requires the harness to verify the object identity, market and requested scope. Preserve the original request, payload, execution state and charge state; this helper does not establish settlement or authorize retries.

These scripts do not call APIs, read credentials, publish packages or change release status. A live harness must inspect current prices, enforce its separately authorized per-call and total budget, persist reservations before dispatch, and retain unknown outcomes without replay.

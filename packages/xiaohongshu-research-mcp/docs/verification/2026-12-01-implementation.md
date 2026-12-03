# Implementation verification

Checked on 2026-12-01 using macOS arm64, Node.js v22.22.0 and npm 10.9.4.

## Implemented scope

The local stdio server exposes six tools: three atomic data bindings, current tool inspection, related catalog discovery and on-demand workflow guides. Authentication, contract versions, validation, requests, status handling and tool registration are delegated to the shared OpenAny SDK. There is no server-side research orchestration, automatic pagination, model invocation or file-export pipeline.

Public documentation and task fixtures use English. The runtime keeps its existing `zh` / `en` guide contract. Personal Chinese documentation is stored outside this repository.

## Verification layers

| Layer | Result | What it establishes |
| --- | --- | --- |
| Clean local installation | Passed | The lockfile installs on the tested machine with the sibling SDK and its dependencies available |
| Automated tests | 14 passed | Asset loading, actual MCP protocol integration, controlled business responses and process lifecycle |
| Syntax/configuration checks | Passed | JavaScript, JSON, bundled guide assets and SDK binding compatibility |
| Temporary tarball/npx installation | Passed | The actual packaged CLI starts outside the repository and serves all six guide/language combinations |
| Live SDK catalog reads | Passed | Three current API contracts match the selected inputs, and catalog discovery returns candidates |
| Live stdio MCP utility calls | Passed | Real guide, live contract and catalog calls; see [live-mcp.json](2026-12-01-live-mcp.json) |
| Successful real business execution | Passed for one sample | Actual search, matched note details and comments; see [authenticated smoke](2026-12-01-authenticated-smoke.md) |
| Actual billing | Matched for three calls | Gateway cost, credential usage increase and balance decrease all match USD 0.036 |
| Continuation pagination | Not tested | The tested response has no next page or usable continuation cursor |
| Agent task-selection quality | Not tested | All nine task cases remain explicitly unrun |

The SDK-level live-read result is preserved in [implementation-catalog.json](2026-12-01-implementation-catalog.json). These checks use anonymous access and do not execute billable business operations.

## Reproducible commands

```sh
npm ci --ignore-scripts
npm test
npm run check
npm run smoke:package
npm run verify:catalog
npm run verify:mcp
```

Install the sibling `openany-core` dependencies first. Offline smoke testing needs its runtime dependencies in the same npm cache; set `npm_config_cache` when using a custom cache.

`verify:mcp` starts the actual CLI over stdio, lists six tools, reads a bundled guide, inspects all three live contracts through `get_tool_info`, and runs `search_openany_capabilities` against the live catalog. It also calls all three business tool entrypoints with an explicitly empty key and verifies `openany_core_credentials_missing`, `not_started` and `not_charged`. Those rejected calls do not prove successful provider execution.

## Important tested behavior

- Bundled assets load independently of the caller's working directory. Missing language files fail rather than silently falling back; unexpected guide paths are rejected.
- Controlled protocol tests show one mapped upstream business request per data-tool call. Opaque comment cursors remain unchanged, and missing source or timestamp fields are not invented.
- Missing credentials, uninspected contracts, additional `limit`, ID lists and unrelated API identifiers do not dispatch business requests.
- Separate servers have independent inspected contracts. Version changes invalidate the old snapshot without refresh-and-replay.
- Synthetic upstream errors preserve request IDs, settlement fields and recovery information. Dropped responses remain unknown, configured test credentials are redacted, and business requests are not retried automatically.
- EOF and SIGTERM lifecycle checks exit cleanly on the tested platform. Shutdown remains idempotent and still closes the client if server shutdown fails.

Synthetic response fixtures are clearly marked as controlled data. The real MCP SDK client verifies protocol behavior; it is not a model-driven Agent task evaluation.

## Remaining validation

The [nine task cases](../../test/fixtures/task-cases.json) cover direct requests, indirect needs and negative examples. Evaluate them using an actual Agent client, recording client/model versions, guide/package versions, tool traces, business-call counts, evidence retention and final deliverables before claiming trigger rates or task quality.

Public npm installation and Linux/Windows execution remain unverified. The current SDK dependency is `file:../openany-core`; a public release needs an available fixed SDK version, a regenerated lockfile, clean installation and repeated package validation. One authenticated business chain and its total settlement have now been verified; broader response coverage, genuine continuation pages, provider stability and formal Agent task quality remain separate validation items.

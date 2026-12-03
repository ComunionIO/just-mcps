# Contributing

Use Node.js 22 or later. Install the checkout's locked dependencies, then run:

```sh
npm ci --ignore-scripts
npm test
npm run check
npm run smoke:package
```

## Runtime and tool changes

The package maps atomic tools to current OpenAny API contracts through the shared SDK. Keep credentials, contract versions, transport, error handling and referrals in that SDK. Read the installed SDK's exports and types before changing integration code; inspect its installed version with `npm ls @openanysi/openany-core`.

Update the tool configuration, contract fixtures, relevant guides and public tool table together. Preserve required inputs and input mappings. The client controls combinations, sampling, each page, analysis and export. A replacement API with a different output scope needs an explicit tool/guide change.

## Guides and optional companion Skills

Maintain both English and Chinese task guides. When a companion Skill is included, keep its references and generated MCP guides synchronized using the package's declared commands; otherwise edit the bundled guides directly. Do not document a command that the package does not provide. A bundled Skill is optional and does not automatically connect an MCP.

Check the current runtime's actual workflow-language default. English examples should explicitly select `language: "en"`. Updating prose does not change a runtime default.

## Public documentation

Keep the README focused on tasks, setup, tool parameters and one short Limitations & Billing section. Use supplier-neutral copy. Put implementation instructions here and private test results outside public-facing documentation. Keep genuine source and billing evidence available for maintainers without presenting it as marketing copy.

Use unversioned scoped npx examples and credential placeholders. Link to OpenAny key setup and current pricing. Separate utility-only no-key trials from paid data prompts. README relative links must exist in the npm tarball; use absolute public URLs for repository-only material.

## Verification and packaging

Local tests use captured contracts and clearly synthetic business responses. They verify protocol behavior and mapping; they do not establish supplier availability. Real calls require the task's existing authorization and private credentials. Preserve unknown outcomes and check original request IDs before another paid request. Do not replay calls for timing samples.

Package smoke installs a temporary tarball outside the checkout. It checks assets, documentation links, startup and guides without making paid business calls. If offline dependency metadata is missing, prepare an isolated npm cache rather than changing the user's default cache or bypassing checks.

Run anonymous live or public-release checks only when the package provides the relevant command or the authoring toolkit is available. Record exact versions and results privately. A local tarball test, registry check, npm-page render and real provider read are separate evidence.

This package provides `npm run verify:catalog -- --report /path/to/private-report.json` for anonymous verification of its real stdio tool list, all bilingual guides, four live contracts, no-key business rejection, and catalog referrals. The command forces an empty key in the server process; it never executes an authenticated business request. This development script is excluded from the npm tarball.

Keep the B2B boundary tests when changing identity requirements, page limits, role filters, or provenance values. Their business envelopes are synthetic. No business-result hints are configured until real response evidence establishes the relevant fields and types. Keep the existing Apache-2.0 license and the npm keyword list when regenerating files.

## Release

Review package name, bin, dependency source, license, tarball contents and README. Preserve fixed dependency versions in package metadata without repeating them in public copy. npm README content changes with a new published version; a Git push alone does not refresh it. Publish only within the user's authorized scope.

## Compatible fallbacks

The packaged vertical router and adapters own domain-specific backup selection, input scope, output adaptation and the per-call ceiling. The shared SDK still owns each physical request, authentication, contract versions, errors and referrals. Fallback is enabled by default on the listed tools, may be disabled with allow_fallback=false, and never switches on unknown or charged outcomes. Run `npm run verify:fallbacks` for free anonymous contract/protocol checks; fault tests do not prove live supplier success.

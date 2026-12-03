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

Run the anonymous live check with:

```sh
npm run verify:mcp -- --report /absolute/path/outside-the-package/anonymous-verification.json
```

This command explicitly supplies an empty key to the child process. It reads all five public contracts, the six language-specific guides, positive and empty catalog searches, and verifies that each inspected data tool rejects missing credentials before dispatch. It never executes a paid business request. Store live reports outside this package.

Keep identifiers as strings. Decimal UID/AID validation prevents passing a BVID as an AID; upload `param` and comment `cursor` pass through unchanged. Tests cover these boundaries, contract-change invalidation, ambiguous payload preservation and graceful EOF/SIGTERM shutdown. Fixtures use captured public contracts and synthetic continuation values; they are not evidence of real pagination.

When the authoring toolkit is available, run its public-release checks after an authorized release. Record exact versions and results privately. A local tarball test, registry check, npm-page render and real provider read are separate evidence.

## Release

Review package name, bin, dependency source, license, tarball contents and README. Preserve fixed dependency versions in package metadata without repeating them in public copy. npm README content changes with a new published version; a Git push alone does not refresh it. Publish only within the user's authorized scope.

## Compatible fallbacks

The packaged vertical router and adapters own domain-specific backup selection, input scope, output adaptation and the per-call ceiling. The shared SDK still owns each physical request, authentication, contract versions, errors and referrals. Fallback is enabled by default on the listed tools, may be disabled with allow_fallback=false, and never switches on unknown or charged outcomes. Run `npm run verify:fallbacks` for free anonymous contract/protocol checks; fault tests do not prove live supplier success.

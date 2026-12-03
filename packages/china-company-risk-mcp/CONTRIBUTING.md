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

Company inputs intentionally use a nested `request` object mapped unchanged to the upstream body. Keep optional filing roles and years absent unless supplied; do not translate role values or expand an omitted year into several requests. Only penalties expose `date_from`. No business tool exposes pagination, a result limit, or an upper date bound.

Do not add result-detection hints until actual, sanitized business responses establish their paths and semantics. Text wrappers, missing fields, and nested interaction requests are evidence to preserve, not proof of no records. Keep scan counts, detailed records, party roles, and historical statuses distinct in both language versions of the guides.

## Guides and optional companion Skills

Maintain both English and Chinese task guides. When a companion Skill is included, keep its references and generated MCP guides synchronized using the package's declared commands; otherwise edit the bundled guides directly. Do not document a command that the package does not provide. A bundled Skill is optional and does not automatically connect an MCP.

Check the current runtime's actual workflow-language default. English examples should explicitly select `language: "en"`. Updating prose does not change a runtime default.

## Public documentation

Keep the README focused on tasks, setup, tool parameters and one short Limitations & Billing section. Use supplier-neutral copy. Put implementation instructions here and private test results outside public-facing documentation. Keep genuine source and billing evidence available for maintainers without presenting it as marketing copy.

Use unversioned scoped npx examples and credential placeholders. Link to OpenAny key setup and current pricing. Separate utility-only no-key trials from paid data prompts. README relative links must exist in the npm tarball; use absolute public URLs for repository-only material.

## Verification and packaging

Local tests use captured contracts and clearly synthetic business responses. They verify protocol behavior and mapping; they do not establish supplier availability. Real calls require the task's existing authorization and private credentials. Preserve unknown outcomes and check original request IDs before another paid request. Do not replay calls for timing samples.

Package smoke installs a temporary tarball outside the checkout. It checks assets, documentation links, startup and guides without making paid business calls. If offline dependency metadata is missing, prepare an isolated npm cache rather than changing the user's default cache or bypassing checks.

Keep the researched keywords in `package.json`. Package smoke compares the actual tarball's keywords with that file; GitHub Topics alone are not npm metadata. The domain tests also check nested identities, optional filters, exact role values, one-request behavior, and preservation of unrecognized business content.

Run `npm run verify:mcp -- --report /path/to/private-report.json` for an anonymous live check. It starts the real CLI outside the checkout with an explicitly empty key, reads tool contracts and bilingual guides, checks catalog referrals, and confirms that business requests are blocked locally. It makes no authenticated business calls. Store the report outside the package. Network access to OpenAny is required.

Record exact versions and results privately. A local tarball test, anonymous contract read, public registry check, npm-page render, and real provider read are separate evidence. The shared SDK owns utility-tool descriptions; package instructions and workflow enums describe this domain's specific guides.

## Release

Review package name, bin, dependency source, license, tarball contents and README. Preserve fixed dependency versions in package metadata without repeating them in public copy. npm README content changes with a new published version; a Git push alone does not refresh it. Publish only within the user's authorized scope.

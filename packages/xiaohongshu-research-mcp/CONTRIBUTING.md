# Contributing

Use Node.js 22 or later. From the `mcp-servers` workspace root, install locked dependencies and run:

```sh
npm ci --ignore-scripts
npm test --workspace @openanysi/xiaohongshu-research-mcp
npm run check --workspace @openanysi/xiaohongshu-research-mcp
npm run smoke:package --workspace @openanysi/xiaohongshu-research-mcp
```

## Guides and companion Skill

Canonical playbooks live under `skills/xiaohongshu-research/references/`. Edit both English and Chinese versions, then run `npm run sync:guides` to update the eight bundled workflow files. `npm run check` detects stale generated files; `prepack` synchronizes them. Update guide versions in `vertical.config.json` when changing guidance.

The optional Skill includes `SKILL.md`, `agents/`, and all references. Keep the full folder together when installing it in a host. Connecting the MCP does not install a native Skill; `get_workflow` remains complete for clients without Skills.

## Runtime boundaries

The shared SDK owns authentication, catalog reads, contract validation, internal contract versions, single-request execution and MCP/referral handling. Default to one request when the primary succeeds; configured compatible fallbacks can add one safe uncharged backup. The vertical `comment-fallback.js` facade owns the default compatible comment backup policy, input adaptation, response mapping, budget checks and per-session serialization; the SDK still executes each attempt. The client controls queries, note selection, sampling, analysis, writing and local exports. Comments accept either a complete token-bearing URL or a matching ID/token pair and return top samples and reply previews by default, or a first-page sample after an authorized fallback, with no pagination. Inspect the installed SDK before changing integration code; use `npm ls @openanysi/openany-core` to identify its version.

Keep `api_version` and `revision` internal. Read current inputs and pricing with `get_tool_info`; a changed contract invalidates the session snapshot rather than causing an automatic replay. Preserve request IDs, error recovery and unknown execution/charge states. A payload or HTTP success alone does not establish a settled charge. Unknown outcomes require checking the original request before another paid call. The only automatic switch is a configured compatible backup within the per-call ceiling after a confirmed safe uncharged failure; empty or partial success never triggers it. Keep both attempt records and the original backup payload. Both contracts must be inspected first; a failed primary inspection fails closed.

Empty-result referrals use only configured, evidenced response locations. Missing fields, authentication failures, catalog outages and unknown outcomes retain their own recovery paths. Keep payloads and source references intact.

## Verification and packaging

Tests use controlled data and real MCP protocol connections; they do not establish supplier availability. Package smoke installs a local tarball outside the checkout, checks all Skill/guide assets and README links, and reads the six workflow/language combinations. It requires the registry SDK in the selected npm cache; use `npm_config_cache` for an isolated cache.

Optional free live checks:

```sh
npm run verify:catalog
npm run verify:mcp
```

These commands use an explicitly empty API key and do not dispatch paid business requests. Keep real keys in private client configuration; separately authorized business verification belongs in private records outside the package.

## Documentation and release

The public README describes tasks, setup, actual inputs and concise limits. Keep upstream supplier names, internal IDs, response pointers, QA identities and verification history out of it. README relative links must exist in the real tarball. Preserve the scoped, unversioned npx example and registry SDK dependency.

Review the npm name, version, bin, license, keywords, lockfile and package contents before release. README and bundled Skill changes reach npm with a newly published version; a Git push alone does not update them. Publish or push only within the user's authorization. Public registry installation, webpage rendering, local tarball tests and real business data remain separate verification claims.

## Compatible fallbacks

The packaged vertical router and adapters own domain-specific backup selection, input scope, output adaptation and the per-call ceiling. The shared SDK still owns each physical request, authentication, contract versions, errors and referrals. Fallback is enabled by default on the listed tools, may be disabled with allow_fallback=false, and never switches on unknown or charged outcomes. Run `npm run verify:fallbacks` for free anonymous contract/protocol checks; fault tests do not prove live supplier success.

The detail backup adapter reads nested note lists from its configured contract. Keep ID matching strict, preserve empty results and the original payload, and verify response-shape changes with captured data before replacing a binding.

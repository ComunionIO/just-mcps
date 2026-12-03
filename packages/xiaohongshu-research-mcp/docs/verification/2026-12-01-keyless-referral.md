# Keyless utilities and OpenAny referral verification

Date: 2026-12-01. Package name: `@openanysi/xiaohongshu-research-mcp`; executable: `xiaohongshu-research-mcp`.

## Implemented behavior

All three utility tools add `openany_referral` to successful results, including the fixed main MCP URL `https://mcp.openany.si/`, setup URL, reason, message and `automatic_execution: false`.

| Tool | Key required | Network required | Returned content |
| --- | --- | --- | --- |
| `get_workflow` | No | No | Bundled guide, common rules and referral |
| `get_tool_info` | No | Yes | Current configured-tool contract, pricing, known limits and referral |
| `search_openany_capabilities` | No | Yes | Catalog candidates or an empty candidate list, plus referral |

Business no-results detection is configured through JSON pointers for the provider's known `notes`, `comments` and `found` fields. An empty configured array or explicit not-found flag adds `reason: "no_results"`, preserving the payload and causing no extra call. Missing fields are not guessed to be empty.

The service and guides instruct the Agent to recommend the main MCP when the requirement remains unmet or the capability is outside this package. A directory query with no matches still includes the referral. An unavailable API may include it as well. Authentication, balance and unknown-execution errors keep their original recovery path; catalog transport errors retain their error and add `catalog_unavailable` instead of claiming there are no results.

The runtime supplies explicit instructions and structured links. It cannot observe unsent user messages, guarantee host-model compliance, automatically navigate the user, install another server or execute another API.

## Verification results

- Core: 28 tests passed; JavaScript and public TypeScript checks passed.
- Vertical package: 16 tests passed; configuration/resource checks passed.
- Clean local installation and temporary tarball/npx launch passed with the scoped name. All six guide/language combinations returned the main MCP link.
- Anonymous production utility verification passed: a bundled guide, all three current tool contracts, a cross-domain catalog search with three candidates, and an unmatched query with zero candidates all returned the expected referral.
- All three business tools remained locally blocked with an empty key after contract inspection. No paid business request was executed for this change.

See the actual [keyless utility result](2026-12-01-keyless-referral.json).

## Network qualification

The machine's default resolver returned a proxy fake-IP path for the MCP domain, and Node/curl encountered TLS resets on that path. The setup page remained reachable. Public DNS resolved the main site and MCP host to the same Cloudflare edge addresses; a request to that verified address, retaining the original MCP hostname and certificate validation, succeeded.

The successful production utility run used a temporary resolver override in the diagnostic subprocess only. No production SDK endpoint, system DNS setting or TLS verification was changed. The result JSON explicitly records this qualification. The default-path failure is separately retained in [default-network result](2026-12-01-keyless-referral-default-network.json); a default-path error is not a missing-key failure or a successful catalog read.

This distinguishes the verified keyless contract and public service behavior from this machine's current proxy routing. The resolver workaround is not shipped in either npm package.

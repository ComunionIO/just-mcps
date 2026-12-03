# Public npm release verification — December 1, 2026

The published `@openanysi/xiaohongshu-research-mcp@0.1.0` passed public installation, npx startup and anonymous MCP verification. This run used Node.js 22.22.0 and npm 10.9.4, a fresh directory outside the repository and an independent initially empty npm cache. No API key was supplied and no business data request was executed.

## Published artifacts

- Registry: `https://registry.npmjs.org/`; `latest` resolved to `0.1.0`.
- Runtime SDK dependency: exactly `@openanysi/openany-core@0.1.0`, downloaded from npm without a local link.
- MCP archive: 20,028 bytes, 51,125 unpacked bytes and 15 files, including all eight bilingual workflow assets and the executable CLI.
- The downloaded archive matched the registry's SHA-512 integrity. All 15 installed package files matched the checkout before the post-release documentation update.
- The npx run used the package name from the public registry, not a local entrypoint or tarball.

MCP archive integrity:

```text
sha512-FHuS23/NdeR0KPMEp9SzWrAOy4fuzwX3urmMHdKPrBHkXf5ft89f8k+p1AXdzY5rIyehlFmMS4YE4oSulfJqbA==
```

## MCP results

The real stdio connection returned the expected server name/version and exactly six tools. All 14 tool-call checks passed on the default network path; no DNS override or SDK modification was used.

| Tool | Calls | Result | Observed latency |
| --- | ---: | --- | --- |
| `get_workflow` | 6 | All three workflows in both English and Chinese returned full instructions, common rules and OpenAny referrals | 1–3 ms |
| `get_tool_info` | 3 | Live contracts for search, detail and comments returned schemas and pricing; no public `api_version` field | 945 / 147 / 159 ms |
| `search_openany_capabilities` | 2 | Image-generation query returned 3 candidates; the unique no-match query returned 0 | 234 / 358 ms |
| `search_notes` | 1 | Expected anonymous rejection: `openany_core_credentials_missing` | 1 ms |
| `get_note` | 1 | Expected anonymous rejection: `openany_core_credentials_missing` | 1 ms |
| `get_comments` | 1 | Expected anonymous rejection: `openany_core_credentials_missing` | <1 ms, rounded to 0 ms |

Each business rejection followed contract inspection and reported `execution_state: "not_started"` and `charge_state: "not_charged"`. It is a successful credential-boundary check, not successful business data retrieval.

Each of the three keyless utility tool types returned `openany_referral.mcp_url: "https://mcp.openany.si/"`, the setup link and `automatic_execution: false`. Catalog results used `capability_discovery` for the matching query and `no_catalog_matches` for the empty query. The server instructions also contained the main MCP link.

Observed npx startup and initialization took 2,783 ms. Rounded tool-call durations summed to 1,853 ms. These are single sequential observations, not a concurrency, throughput or percentile benchmark.

## Client configuration

```json
{
  "mcpServers": {
    "xiaohongshu-research": {
      "command": "npx",
      "args": ["-y", "@openanysi/xiaohongshu-research-mcp@0.1.0"]
    }
  }
}
```

Configure an OpenAny API key through the client's private secret settings or inherited environment when business data execution is needed. The three utility tools work without a key.

## Evidence and limits

- [Tool-call evidence](2026-12-01-public-npm-release.json)
- [Archive and file audit](2026-12-01-public-npm-artifact-audit.json)

This run did not repeat authenticated note search, detail retrieval, comment retrieval or settlement checks. The earlier [authenticated production check](2026-12-01-authenticated-smoke.md) is separate evidence. Referral fields and server instructions were verified; autonomous recommendation by individual Agent clients was not evaluated.

The published 0.1.0 README still described the release as pending. The checkout README was corrected after artifact verification. Updating the repository does not replace the README embedded in the already-published archive.

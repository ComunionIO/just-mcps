# Authenticated production smoke and latency check

Date: 2026-12-01. Environment: macOS arm64, Node.js v22.22.0. The actual local CLI was connected through stdio to production OpenAny using a user-authorized credential. The key and account balances are not included in this repository.

## Outcome

All six tool types completed successfully across ten tool calls. Three sequential business requests returned real provider data; none was automatically retried or replaced with another API.

| Tool | Calls | Observed result |
| --- | --- | --- |
| `search_notes` | 1 | 20 notes, HTTP 200 and `found=true` |
| `get_note` | 1 | The selected search-result ID matched; note text and metadata returned |
| `get_comments` | 1 | Five top-level records, `total=9`, `hasMore=false`, `nextCursor=null` |
| `get_tool_info` | 3 | Current contracts and prices read for all three business tools |
| `get_workflow` | 3 | Research, comment-insights and creation guides read |
| `search_openany_capabilities` | 1 | Three catalog candidates returned without execution |

The comment response does not establish complete coverage of all nine comments or replies. Four returned records contained text; one contained an image with empty text. No OCR was performed. With no continuation cursor, no next-page request was sent.

## Latency and cost

| Business tool | End-to-end latency | Confirmed gateway cost | Gateway request ID |
| --- | --- | --- | --- |
| `search_notes` | 12,847 ms | USD 0.012 | `604d1b57-5549-415c-b9ab-32b57dd65f6a` |
| `get_note` | 9,908 ms | USD 0.012 | `5c2a5450-41ed-40ef-9155-5bc3ab5a55e1` |
| `get_comments` | 4,410 ms | USD 0.012 | `bde7eff0-607f-4264-86e9-94b2654eb47e` |

Confirmed `openany_cost` totaled 36,000 micro-USD. The same credential's usage increase and the account's available-balance decrease independently matched USD 0.036. Passthrough `costUsd` was not used as the settled-charge measure.

Local initialization took 238 ms and tool listing 4 ms. The ten measured tool calls totaled 31,243 ms, including 27,165 ms for business requests. These are summed active call times, excluding manual review, Agent reasoning, account checks and report generation. Each business tool has one timing sample; no percentile, throughput or long-term reliability conclusion is supported.

The public SDK envelope retained `execution_state=unknown` and `charge_state=unknown` because the remote successful envelope did not supply explicit state fields. Successful data retrieval was established separately through HTTP status, `found`, matched IDs and returned records; settlement was established by gateway cost and balance/usage observations.

## Scope limits

The current Agent drove the actual MCP client, reviewed real data and exported local research/performance artifacts. This does not substitute for the nine formal natural-language task-selection cases, host-by-host compatibility tests or independent source-page verification. Genuine continuation-page behavior, broader response coverage and provider stability still require additional samples. Public npm installation is not established by this test.

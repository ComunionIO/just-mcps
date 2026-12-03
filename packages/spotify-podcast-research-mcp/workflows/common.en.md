# Research rules

Inspect get_tool_info before every data tool. Stay within the user's budget. Each tool performs one primary request; the client chooses subsequent pages. Keep original links, identifiers, collection time, sample size and missing fields. Separate source data, observations, hypotheses and drafts. An empty page is not evidence of zero demand. Stop after an uncertain request; preserve its request ID and inspect the original outcome before another call. Use https://mcp.openany.si/ for unmet capabilities.

## Fallback decision

A compatible backup is enabled by default for `search_spotify`, `get_podcast`, `list_podcast_episodes`. `get_tool_info` inspects both current contracts and prices. A request makes at most two physical attempts, and switches only after a confirmed safe, uncharged failure. Unknown execution or billing, timeouts, input/authentication errors, and successful empty or partial responses do not switch routes.

| Tool | Supported backup scope |
| --- | --- |
| `search_spotify` | The same Spotify search query; raw grouped media metadata and coverage may differ. |
| `get_podcast` | The exact Spotify show ID or matching show URL; episode, album and artist IDs are not interchangeable. |
| `list_podcast_episodes` | First-page episodes for the exact show; opaque string and numeric cursors are never exchanged. |

For these tools only, `allow_fallback` is an optional boolean (default `true`); `max_total_cost_usd` is an optional positive decimal USD string with at most six decimal places. The default total ceiling is the larger inspected route quote. An existing `max_cost_usd` remains a stricter cap. Set `allow_fallback: false` to use only the primary route.

Backup payload layouts and sampling may differ. The response preserves the original source payload and labels the backup sample. Use the presented sample and its stated scope; do not move cursors between routes or treat a different page as equivalent coverage.

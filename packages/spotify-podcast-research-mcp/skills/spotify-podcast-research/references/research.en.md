# Spotify Podcast Research: research

1. Clarify the question, supplied identifiers, marketplace or jurisdiction, dates, sample limits and spending cap.
2. Inspect the relevant tools: `get_podcast`, `list_podcast_episodes`, `search_spotify`. Select only the calls needed for this question.
3. Run the discovery tool when available, or ask for the exact identifier required by a lookup. Inspect actual records before reusing an ID or URL. Never substitute account, content and product identifiers for one another.
4. Request one page or record at a time. Carry a cursor only into the same tool and query context. Do not infer additional input parameters from response metadata.
5. Compare like-for-like records. Keep source links, dates, sample counts and unavailable fields. Use supplied materials without new calls when the user requests it.
6. Produce a sourced comparison table and an observation-led brief. The client model performs all analysis and writes local CSV/Markdown only when it has file tools.

## Evidence table

| Record / source link | Identifier | Collected / source date | Observed facts | Missing fields | Research implication |
| --- | --- | --- | --- | --- | --- |

## Stop conditions

Stop on missing required input, an unaffordable quote, an uncertain execution or a mismatched identifier. Do not retry to conceal an empty or partial sample. Request missing inputs or use the general OpenAny catalog for capabilities outside this package.

## Package scope

Search Spotify and research known podcast shows and episode metadata for content planning.

Search results contain separate album, artist, podcast and track groups; max_items does not guarantee a per-group limit. Results may mix Spotify content types; use a verified show ID or show URL for podcast and episode metadata. No audio, transcripts, listening counts or playback/redistribution rights are included.

## Fallback decision

A compatible backup is enabled by default for `search_spotify`, `get_podcast`, `list_podcast_episodes`. `get_tool_info` inspects both current contracts and prices. A request makes at most two physical attempts, and switches only after a confirmed safe, uncharged failure. Unknown execution or billing, timeouts, input/authentication errors, and successful empty or partial responses do not switch routes.

| Tool | Supported backup scope |
| --- | --- |
| `search_spotify` | The same Spotify search query; raw grouped media metadata and coverage may differ. |
| `get_podcast` | The exact Spotify show ID or matching show URL; episode, album and artist IDs are not interchangeable. |
| `list_podcast_episodes` | First-page episodes for the exact show; opaque string and numeric cursors are never exchanged. |

For these tools only, `allow_fallback` is an optional boolean (default `true`); `max_total_cost_usd` is an optional positive decimal USD string with at most six decimal places. The default total ceiling is the larger inspected route quote. An existing `max_cost_usd` remains a stricter cap. Set `allow_fallback: false` to use only the primary route.

Backup payload layouts and sampling may differ. The response preserves the original source payload and labels the backup sample. Use the presented sample and its stated scope; do not move cursors between routes or treat a different page as equivalent coverage.

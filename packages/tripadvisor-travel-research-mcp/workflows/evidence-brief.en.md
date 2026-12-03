# Tripadvisor Travel Research: evidence brief

Use the available outputs of `search_places`, `get_place`, `get_place_reviews`. Start from collected evidence and ask before spending beyond the agreed scope. No additional request is required to write this brief.

## Deliverable

1. Research question, platform/region, collection date and sample coverage.
2. A table of sources and observed values, retaining identifiers and missing fields.
3. Three to five observations, each linked to evidence. Separate hypotheses from observed facts.
4. Limitations and unresolved questions. Avoid population estimates from small samples.
5. Suggested next steps and the precise additional data needed, if any.

If drafting content, use confirmed product facts and write original material; sampled opinions are not verified product claims. The client controls writing and local exports.

## Domain limits

Place discovery, known-place details and review samples use matching place identities. Travel prices, hours and availability require current confirmation; no booking is performed.

## Fallback decision

A compatible backup is enabled by default for `search_places`, `get_place_reviews`. `get_tool_info` inspects both current contracts and prices. A request makes at most two physical attempts, and switches only after a confirmed safe, uncharged failure. Unknown execution or billing, timeouts, input/authentication errors, and successful empty or partial responses do not switch routes.

| Tool | Supported backup scope |
| --- | --- |
| `search_places` | First-page place search; only a single explicit place category or all categories, without currency-specific fields. |
| `get_place_reviews` | First review sample for the same place URL; date/rating/language filters and cross-route cursors are not dropped. |

For these tools only, `allow_fallback` is an optional boolean (default `true`); `max_total_cost_usd` is an optional positive decimal USD string with at most six decimal places. The default total ceiling is the larger inspected route quote. An existing `max_cost_usd` remains a stricter cap. Set `allow_fallback: false` to use only the primary route.

Backup payload layouts and sampling may differ. The response preserves the original source payload and labels the backup sample. Use the presented sample and its stated scope; do not move cursors between routes or treat a different page as equivalent coverage.

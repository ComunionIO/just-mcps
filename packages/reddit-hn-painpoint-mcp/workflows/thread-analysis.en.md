# Analyze a discussion without losing context

1. Start from supplied URLs or search evidence. Read get_tool_info for get_reddit_comments or get_hn_comments. Match a Reddit discussion URL or HN story ID to the selected candidate before calling.
2. Read one response. Verify the returned post/story association where available. Preserve comment ID, parent ID, discussion reference, text, date, and source URL. If association is unavailable, label it unconfirmed. Never relabel a comment ID as a story ID.
3. Separate direct experience, requests, suggestions, quotations, jokes, marketing, and disagreement. Exclude blank/deleted material from text analysis while recording exclusions. Treat HTML as text; do not execute it. Deduplicate by stable comment IDs and explain heuristic deduplication when IDs are missing.
4. A Reddit continuation cursor may request more comments or replies, not a uniform page of the entire thread. Keep the same URL and one opaque token. Decide separately whether more context justifies the next paid call. HN comments expose no pagination arguments; do not claim a complete tree.
5. Group evidence by the job blocked, concrete friction, workaround, consequence, requested change, and counterevidence. Preserve parent context where a reply changes the apparent meaning. Distinguish an author's suggestion from another user's confirmed experience.

Deliver:

| Theme | Original excerpt | Source / comment ID | Context & date | Workaround | Sample frequency | Counterevidence | Confidence and reason |
| --- | --- | --- | --- | --- | --- | --- | --- |

Frequency means unique evidence in the collected sample. One thread's repeated replies do not establish prevalence across users. State fetched batches, exclusions, continuation status, missing bodies, and incomplete nesting before presenting a conclusion.

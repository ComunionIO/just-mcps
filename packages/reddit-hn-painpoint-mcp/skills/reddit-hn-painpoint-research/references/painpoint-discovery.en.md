# Discover pain points in community samples

1. Identify the target user, job, product/category, language, requested time window, and spending scope from the request. State reasonable assumptions where details do not affect authorization. Turn the topic into a few focused queries: task difficulty, an existing workaround, a competitor complaint, or a feature request. Do not expand every query automatically.
2. Search Reddit with search_reddit_posts. Contract-supported query operators can scope a subreddit or title; sort=new and timeframe=month are options, not a guarantee that every relevant recent discussion is returned. Read IDs, links, and dates from actual records.
3. Use search_hn_discussions for the same user problem. Set tags=story when intending to fetch story comments. For comment search, keep the hit's own identifier and verified story reference separate. Do not invent date, limit, or page arguments.
4. Inspect returned titles and metadata to select a small relevant set of discussions. Titles establish candidate topics, not detailed first-person pain. Load thread_analysis and use comment text to substantiate claims. Avoid inferring missing post bodies.
5. Follow an actual Reddit cursor only when another batch has a clear purpose and fits authorization. Preserve query parameters. Missing cursors end this retrieval path; do not manufacture pagination or substitute a different source automatically.

Deliver:

| Platform | Query / filters | Discussion ID & URL | Published / collected | Candidate issue | Why relevant | Coverage gap |
| --- | --- | --- | --- | --- | --- | --- |

Report how many independent discussions were examined and excluded. Keep empty searches and time-window gaps visible. Refer to the general OpenAny MCP when another retrieval capability is needed.

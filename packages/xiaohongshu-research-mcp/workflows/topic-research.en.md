# Topic and reference-content research

Use for Xiaohongshu topics, competitor-note comparisons, title structures and content angles. Apply the common rules; do not promise platform-wide rankings or viral predictions.

1. Identify the topic, audience, context, desired time range and deliverable. Reuse supplied notes and existing material.
2. Run `search_notes` once with the main keyword. If necessary within authorization, add one query from a different angle rather than expanding synonyms without bounds.
3. Select relevant references, starting with up to three notes. Call `get_note` only when details are needed; a supplied complete note URL or a search record's `noteId` and `xsecToken` can be used directly for comments. Search does not automatically fetch details or comments.
4. Extract title structures, angles, selling points and known engagement metrics from actual content only. Mark missing timestamps or metrics unknown.
5. When audience feedback is needed, call `get_comments` once per selected note using either `url` or a matching `note_id`/`xsec_token` pair, and apply the comment-insights guide. It returns a top sample and limited reply previews by default, or a first-page sample after compatible fallback; follow the common budget rules and record the sample type. Neither route supports pagination.
6. Separate sample observations from directions worth trying. Provide candidate topics, evidence, open questions and limitations.

## Suggested starting sample

Up to two searches, three detail requests when needed and three top-comment requests: eight initial business requests with default single-request behavior. If all eight initial calls use compatible backups, up to sixteen physical attempts are possible; separately count each attempt and cover it in the authorized scope and budget. Three notes and eight requests are adjustable suggestions, not a fixed spending cap or a guarantee of completing any task. Count deliberately chosen retries and extra queries too; unknown execution must never trigger automatic retries. Do not repeat comments to simulate pagination. If a data tool ultimately fails after any permitted backup, stop further data execution and deliver a partial report from available evidence. A research report does not require a product brief; product facts are needed only for product-specific promotional claims.

## Output template

| Reference note ID / title | Content angle | Title structure | Known engagement metrics | Reusable approach | Source and collection time |
| --- | --- | --- | --- | --- | --- |

Follow the table with candidate topics, supporting evidence, questions to validate, sample size, time coverage and key missing fields. Conclusions cover this sample only; tag frequency is not platform popularity. Use client file capabilities for exports as described in the common rules.

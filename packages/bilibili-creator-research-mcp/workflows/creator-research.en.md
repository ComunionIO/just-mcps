# Known Creator Research

## Goal and Inputs

Research a known creator UID using account snapshots and an upload sample. Obtain the UID, research question and allowed sample scope. If only a nickname is supplied, request the UID; capability search is not account discovery.

## Steps

1. Clarify whether the task concerns account context, content positioning or comparison. Review the budget and needed fields. Inspect get_creator_profile, get_creator_stats and list_creator_videos with get_tool_info, selecting only needed operations.
2. Use the same UID for the chosen profile, relation-statistics and single upload-page requests. The public parameter is uid throughout; the MCP handles the statistics field mapping internally. Do not send wmid as a public argument.
3. Save raw responses and check account association. Use names, biographies, follower or following counts only when actually returned. Explain differing collection times and uncertain associations before combining observations.
4. Select relevant uploads for the question. Record each BVID, title, available publication date and selection reason. Do not assume the returned order means newest or most popular. Label title- or metadata-based theme inferences.
5. When details are needed, inspect get_video and call it once per selected BVID. Enter audience_feedback only when comments are relevant and a correct AID is available.
6. For another page, require explicit returned param evidence and decide against the task budget. Preserve the cursor chain and stop repeated values. Do not promise all uploads or complete date coverage from local filtering.
7. For multiple creators, use comparable collection scopes and record time, video age, sample sizes and missing values. A single statistics snapshot does not establish growth rate, commercial value or earnings.

## Output Template

- Research question, UID and available profile source.
- Profile and relation-statistics snapshot: actual values, sources, collection time and unknowns.
- Upload sample: BVID, title, available date, selection reason and observed themes.
- Answer to the question: source-linked observations, then separate inferences and suggestions.
- Coverage: creators, list pages, sampled videos, continuation evidence and unfinished work.

Export Markdown/CSV from saved evidence only when needed and supported by the client. Return verified partial findings if a response is missing.

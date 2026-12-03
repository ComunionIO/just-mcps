# Comment Samples and Audience Questions

## Goal and Inputs

Use comment samples from known videos to identify questions, objections, learning difficulties and topic ideas. Require AIDs associated with the selected videos, the research question and a page or budget scope.

## Steps

1. Check each AID and its video association against supplied information or saved real responses. BVID, UID and CID cannot substitute for AID. Request the missing identifier or return partial findings rather than silently adding conversion calls.
2. Inspect get_video_comments with get_tool_info, review pricing and read one comment page per selected AID. Omit cursor on the first request.
3. Save raw responses and inspect the business result. Preserve actual comment text, available comment identifiers, source video, time and engagement signals. Mark missing fields and invent no comment deep links.
4. Deduplicate copied text, repeated records and independent questions carefully. Quote only short necessary excerpts and minimize unrelated names, avatars and personal information.
5. Group explicit questions, objections, usage or learning barriers, praise and unrelated items. Give representative evidence and within-sample support counts. Those counts do not establish audience-wide prevalence or willingness to pay.
6. For another page, use only a cursor returned for that response and decide each page against need and budget. Record pages, repeated cursors, unknown ordering and missing coverage. Do not claim all comments, complete reply threads or random sampling.
7. Separate comment observations from client-generated original topic suggestions. Suggestions should address real questions, but factual explanations still require verification. Do not copy comments into a script or claim the video contains unseen material.
8. Preserve empty data, errors or uncertain outcomes as returned and follow the shared recovery rules. Do not automatically change videos or APIs to obtain a successful-looking result.

## Output Template

- Research question, video AID, available BVID/source and collection time.
- Coverage: pages read, usable sample size, deduplication, visible ordering and omitted scope.
- Theme table: question or objection, short evidence excerpt, source identifier, sample support count and unknowns.
- Original topic suggestions: supporting evidence, question to answer and facts needing further verification.
- Limits: selection bias, missing context and the boundary of audience conclusions.

The client may export reviewed evidence to Markdown/CSV without new data requests.

# Creative brief

## When to use

Turn selected ad references and supplied product facts into original creative angles and script outlines. The client agent follows this guide; it does not run a server-side generation model, download assets or publish ads.

## Inputs

- The user's product, audience, market, desired action, supported benefits, tone, prohibited claims and intended format.
- An existing research table, ad IDs or source links, available copy or transcripts, and remaining data budget.
- Skip data requests when supplied material is sufficient. Leave placeholders for missing product facts instead of transferring competitor claims to the user's product.

## Add evidence only when needed

1. Use competitor_ad_research when references are missing and relevant to the task. Do not run every research step by default.
2. For a selected Meta ad, inspect get_tool_info before get_meta_ad(ad_id). The details tool does not accept URLs or parse share links on the server.
3. When video speech evidence is useful and within spending authorization, inspect the transcript contract and call get_meta_ad_transcript with at least one of ad_id or ad_url. Direct URL forwarding does not establish support for every shortened share link.
4. Use only actual list_google_ads results and supplied material for Google references. This package has no Google single-ad details or Google video transcription tool.
5. Record unavailable transcription, missing fields, failed calls and unknown outcomes separately. Continue with existing evidence when appropriate, without inventing speech or marking a missing transcript as verified.

## Analyze references

Fill the following from each reference's actual evidence:

| Source | Direct observation | Hook | Audience problem / context | Benefit claim | Evidence form | Offer / CTA | Client interpretation | Missing information |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

- Cite speech from transcripts and copy from text. Visual observations require the client to have actually seen the frames; speech is not a shot description.
- Label uncertain audience, motives, performance and strategy as hypotheses. Do not claim an ad is a winner or high-converting without relevant evidence.
- Learn from structure without copying wording, logos, voices or protected creative assets.

## Develop an original brief

Choose a small number of distinct angles according to the user's request. For each angle include:

1. **Audience and desired action:** Use the user's confirmed market, problem and CTA.
2. **Concept and hook:** Write an original expression and connect it to supplied product facts.
3. **Message sequence:** Problem, benefit, demonstration or supported proof, then CTA; adapt the order to the task.
4. **Script outline:** Mark proposed shots as creative suggestions and distinguish them from reference observations. Do not claim an optimal duration without evidence.
5. **Evidence and constraints:** Identify the user's support for each product claim. Mark unsupported claims for confirmation; do not invent discounts, reviews, performance numbers or guarantees.
6. **Test hypothesis:** Suggest variables and observation metrics for future tests without presenting a hypothesis as an experiment already performed.
7. **References:** Link the ad IDs or sources that informed the structure and explain the relationship between observations and new concepts.

## Deliver

Return the brief, a claim-check list, open questions and citations. Save Markdown or CSV only when requested and supported by client file tools. For production or analysis beyond this package, find OpenAny candidates and offer the connection path without automatically installing or executing them.

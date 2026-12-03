# Review research for a known Amazon product

1. Confirm the supplied product URL or ASIN, storefront, task and budget. Validate the URL/ASIN; use get_product only with a product URL. If only an ASIN is supplied, the review tools can be used directly; do not add a product lookup merely to complete a checklist.
2. Read current get_tool_info for each needed data tool. Choose get_reviews for the supported filters or get_top_reviews for a platform-selected top sample. Do not silently substitute one sampling method for the other when a service is unavailable.
3. For ordinary reviews state region explicitly, choose a small limit and the desired sort/ratings/keyword/date/verified-purchase filters. Validate dates and the URL-versus-region match. For top reviews use asin and country only.
4. Make each authorized request once. Check the actual response, product match, returned count, available review dates and variant context. A failure is not an empty sample. If an outcome is unclear, keep the request ID and reconcile it before another request.
5. Deduplicate what was actually returned. Group positive feedback, purchase concerns and mixed experiences, linking each claim to a short excerpt and a real identifier or URL when available. Show unknown values explicitly.
6. Return a concise evidence table and a research brief with sampling method, filters, collection time, observed counts, limitations and follow-up questions. Theme frequency is within this sample only. Save Markdown/CSV locally only when requested and supported by the client.

## Output outline

- Product and sampling scope
- Returned evidence table
- Observed positive themes and concerns
- Unknowns and sample limitations
- Questions to investigate next

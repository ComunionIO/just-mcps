# google-maps-business-research-mcp: evidence brief

Write from collected outputs of `search_businesses`, `get_business_info`, `search_map_results` or supplied records. Do not fetch again merely to write.

## Deliverable

A local-business shortlist with public contact fields, source links and coverage notes.

## Contents

1. Research question: Research public coffee-shop listings in a specified city.
2. Method and coverage: Choose a city, query and language, inspect listing identifiers, and keep the simple listing search separate from the two advanced one-task requests. Advanced requests use a one-element array with keyword, language_code and location_name. State which checks ran and which were skipped.
3. Evidence table: Place ID / source | Location | Public website / contact when returned | Rating context | Coverage.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 The two advanced tools accept one-element request arrays with keyword, language_code and location_name. Listings are samples, not a complete local-business database; no private operating data is returned.

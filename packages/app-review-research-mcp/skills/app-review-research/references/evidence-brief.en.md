# app-review-research-mcp: evidence brief

Write from collected outputs of `search_apps`, `get_app_store_reviews`, `get_google_play_reviews` or supplied records. Do not fetch again merely to write.

## Deliverable

A store-separated feedback brief linking reported issues to available reviews, missing context and product hypotheses.

## Contents

1. Research question: Investigate onboarding complaints and feature requests for the iOS and Android apps I identify.
2. Method and coverage: Search Apple apps by keyword or developer, confirm the numeric app ID, and request one review sample for the chosen storefront. For Google Play, start from a supplied Android package name or supported store URL. Compare themes with separate store identities and sample counts. State which checks ran and which were skipped.
3. Evidence table: Store / app identifier | Storefront / filters | Review evidence | Available date / version | Issue or request | Missing context.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

Apple-only app discovery; Apple reviews accept a cursor, while Google Play reviews do not. Neither review tool exposes date, app-version or device filtering. Similar titles do not establish that an iOS and Android app are the same product; samples do not establish total demand or defect rates.

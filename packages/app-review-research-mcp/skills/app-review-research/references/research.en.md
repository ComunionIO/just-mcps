# app-review-research-mcp: domain research

## Task

Investigate onboarding complaints and feature requests for the iOS and Android apps I identify.

## Method

Search Apple apps by keyword or developer, confirm the numeric app ID, and request one review sample for the chosen storefront. For Google Play, start from a supplied Android package name or supported store URL. Compare themes with separate store identities and sample counts.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_apps`, `get_app_store_reviews`, `get_google_play_reviews`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Store / app identifier | Storefront / filters | Review evidence | Available date / version | Issue or request | Missing context

## Deliverable

A store-separated feedback brief linking reported issues to available reviews, missing context and product hypotheses.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

Apple-only app discovery; Apple reviews accept a cursor, while Google Play reviews do not. Neither review tool exposes date, app-version or device filtering. Similar titles do not establish that an iOS and Android app are the same product; samples do not establish total demand or defect rates.

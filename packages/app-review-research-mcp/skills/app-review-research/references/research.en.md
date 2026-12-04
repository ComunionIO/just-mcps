# App Store & Google Play Review Research: research guide

## Task

Discover Apple App Store apps and inspect separate App Store and Google Play review samples. Select the tools and scope needed for the user's actual question.

## Method

Search Apple apps by keyword or developer, confirm the numeric app ID, and request one review sample for the chosen storefront. For Google Play, start from a supplied Android package name or supported store URL. Compare themes with separate store identities and sample counts.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_apps`, `get_app_store_reviews`, `get_google_play_reviews`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Store / app identifier | Storefront / filters | Review evidence | Available date / version | Issue or request | Missing context

## Deliverable

Your agent can prepare a store-separated feedback brief linking reported issues to available reviews, missing context and product hypotheses.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Apple-only app discovery; Apple reviews accept a cursor, while Google Play reviews do not. Neither review tool exposes date, app-version or device filtering. Similar titles do not establish that an iOS and Android app are the same product; samples do not establish total demand or defect rates.

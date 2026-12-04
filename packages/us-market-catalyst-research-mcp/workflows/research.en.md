# Us Market Catalyst Research: research guide

## Task

Research US stock analyst rating changes, M&A and FDA calendars, and unusual options activity. Select the tools and scope needed for the user's actual question.

## Method

Choose the relevant FDA-event, merger, options-activity or rating-change operation. Preserve event type, ticker, source and dates, distinguishing planned events from reported outcomes.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `list_fda_events`, `list_merger_events`, `list_options_activity`, `list_rating_changes`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Event category | Ticker / entity | Scheduled / reported date | Source | Status | Open question

## Deliverable

Your agent can prepare a categorized event brief with source dates and unresolved outcome questions.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

FDA events, merger records, unusual options observations and analyst-rating changes are separate data sets. Preserve ticker, event type, dates and update time. Report activity as an observation, leaving its causes and future returns unresolved.

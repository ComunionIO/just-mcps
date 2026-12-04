# us-market-catalyst-research-mcp: domain research

## Task

Review separate US market-event samples for a supplied research watchlist.

## Method

Choose the relevant FDA-event, merger, options-activity or rating-change operation. Preserve event type, ticker, source and dates, distinguishing planned events from reported outcomes.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `list_fda_events`, `list_merger_events`, `list_options_activity`, `list_rating_changes`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Event category | Ticker / entity | Scheduled / reported date | Source | Status | Open question

## Deliverable

A categorized event brief with source dates and unresolved outcome questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 FDA events, merger records, unusual options observations and analyst-rating changes are separate data sets. Preserve ticker, event type, dates and update time. Activity is not proof of inside information or a return forecast.

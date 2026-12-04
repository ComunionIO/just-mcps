# Web Archive Research: research guide

## Task

Research historical web captures and available archived page content. Select the tools and scope needed for the user's actual question.

## Method

List snapshots for the exact URL, find a snapshot near a supplied date, and read the selected archived page. Preserve original URL, snapshot time and missing archived assets.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `list_snapshots`, `get_archived_page`, `find_nearest_snapshot`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Original URL | Snapshot timestamp | Archived source | Observed content | Missing assets | Coverage

## Deliverable

Your agent can prepare a webpage timeline distinguishing observed archived content from coverage gaps.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

List captures, find a nearby dated capture or read archived content. Keep original and archived URLs, requested and actual snapshot dates distinct; gaps do not prove that a page never existed.

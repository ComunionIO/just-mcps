# Book Metadata Research: research guide

## Task

Research book metadata, editions and available public-domain catalogues. Select the tools and scope needed for the user's actual question.

## Method

Search bibliographic candidates, confirm whether an identifier denotes a work or edition, and inspect ISBN/edition records separately. Preserve language, publisher and publication dates.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_books`, `get_book_by_isbn`, `get_edition`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Work / edition / ISBN | Author | Language | Publisher / date | Source | Match confidence

## Deliverable

Your agent can prepare an edition-aware bibliography with source links and unresolved matches.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Bibliographic discovery, ISBN lookup and edition IDs identify different levels of a work. Distinguish work, edition, author and publication date; this package does not download or reproduce full books.

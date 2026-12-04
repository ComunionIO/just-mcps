# book-metadata-research-mcp: domain research

## Task

Research a book's works, editions and ISBN-specific metadata.

## Method

Search bibliographic candidates, confirm whether an identifier denotes a work or edition, and inspect ISBN/edition records separately. Preserve language, publisher and publication dates.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_books`, `get_book_by_isbn`, `get_edition`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Work / edition / ISBN | Author | Language | Publisher / date | Source | Match confidence

## Deliverable

An edition-aware bibliography with source links and unresolved matches.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Bibliographic discovery, ISBN lookup and edition IDs identify different levels of a work. Distinguish work, edition, author and publication date; this package does not download or reproduce full books.

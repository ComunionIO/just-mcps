# book-metadata-research-mcp: evidence brief

Write from collected outputs of `search_books`, `get_book_by_isbn`, `get_edition` or supplied records. Do not fetch again merely to write.

## Deliverable

An edition-aware bibliography with source links and unresolved matches.

## Contents

1. Research question: Research a book's works, editions and ISBN-specific metadata.
2. Method and coverage: Search bibliographic candidates, confirm whether an identifier denotes a work or edition, and inspect ISBN/edition records separately. Preserve language, publisher and publication dates. State which checks ran and which were skipped.
3. Evidence table: Work / edition / ISBN | Author | Language | Publisher / date | Source | Match confidence.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Bibliographic discovery, ISBN lookup and edition IDs identify different levels of a work. Distinguish work, edition, author and publication date; this package does not download or reproduce full books.

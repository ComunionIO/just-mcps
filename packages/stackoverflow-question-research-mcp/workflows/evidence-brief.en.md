# stackoverflow-question-research-mcp: evidence brief

Write from collected outputs of `search_questions` or supplied records. Do not fetch again merely to write.

## Deliverable

A troubleshooting evidence brief with source links and untested suggestions.

## Contents

1. Research question: Research Stack Overflow discussions for a supplied technical error.
2. Method and coverage: Build the supported request object, preserve search and tag context, and inspect the returned question references. Match versions before treating an answer as applicable. State which checks ran and which were skipped.
3. Evidence table: Question URL | Query / tags | Version context | Suggested workaround | Evidence | Untested step.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Search public Stack Overflow questions by tag with the declared sort and limit. Returned text may be excerpts; there is no answer/thread-detail tool or automatic code execution.

# academic-paper-research-mcp: domain research

## Task

Build a sourced literature brief on a research topic using paper, citation and public-review records.

## Method

Search the relevant paper or research-data catalogue, verify its identifiers, and select references, citation metadata or public reviews as distinct evidence. Match DOI, record version and review venue before combining findings.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `search_arxiv_papers`, `search_papers`, `get_references`, `search_research_data`, `get_research_record`, `get_citation`, `search_peer_review_papers`, `get_public_reviews`, `get_peer_review_paper`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Paper / DOI / record ID | Version / venue | Evidence type | Attributed claim | Citation / review source | Gaps

## Deliverable

A literature map separating paper claims, references, public reviews and supporting-data records.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Paper metadata, references, public peer reviews, research-data records and citations remain separate tools. Search abstracts may be excerpts. Data DOI/version identity does not establish a paper conclusion or full-text redistribution rights.

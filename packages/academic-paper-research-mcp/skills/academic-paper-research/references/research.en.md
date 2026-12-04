# Academic Paper Research: research guide

## Task

Research scholarly paper metadata, references, public peer reviews and research-data records for sourced literature briefs. Select the tools and scope needed for the user's actual question.

## Method

Search the relevant paper or research-data catalogue, verify its identifiers, and select references, citation metadata or public reviews as distinct evidence. Match DOI, record version and review venue before combining findings.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `search_arxiv_papers`, `search_papers`, `get_references`, `search_research_data`, `get_research_record`, `get_citation`, `search_peer_review_papers`, `get_public_reviews`, `get_peer_review_paper`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Paper / DOI / record ID | Version / venue | Evidence type | Attributed claim | Citation / review source | Gaps

## Deliverable

Your agent can prepare a literature map separating paper claims, references, public reviews and supporting-data records.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Paper metadata, references, public peer reviews, research-data records and citations remain separate tools. Search abstracts may be excerpts. Use DOI/version identity for provenance; check paper conclusions and text reuse conditions separately.

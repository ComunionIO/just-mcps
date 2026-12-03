# Backlink summary comparison

## Goal and inputs

Compare available backlink summaries for two known domains and explain the difference between links and referring websites. Declare domains, subdomain inclusion, time requirements, and budget. Use identical scope for both domains. A summary is not a row-level link report.

## Steps

1. Compare supplied summaries locally after checking domain, source, date, and definitions. Before fresh collection, inspect get_backlink_summary and its current billing conditions.
2. Read each domain once within the task's authorization. Explicitly use the same boolean include_subdomains value to avoid ambiguous default scope. Do not automatically collect more domains or link details.
3. Preserve raw results and check domain attribution. Determine whether totals describe live, historical, cumulative, or other data. Keep unclear fields unknown.
4. Present backlinks and referring domains separately: links are not independent websites. If follow/nofollow counts, discovery dates, or scores are supplied, retain their definitions, units, and dates rather than inventing a combined quality score.
5. Compute average links per referring domain locally only when both counts exist and the denominator is positive; label it as derived. It does not establish a concentration distribution, independent ownership, or ranking effects.
6. Flag differences in source, dataset date, or metric definitions. If either side fails, deliver a partial report without substituting zero or declaring the other side superior.
7. A row-level investigation needs additional capabilities, task scope, and costs. Discover and explain options before any extension. This package does not contact websites, buy links, remove links, or submit disavows.

## Output template

| Domain | Subdomain scope | Dataset date | Backlinks | Referring domains | Other observed metrics | Sources and limits |
| --- | --- | --- | --- | --- | --- | --- |

Then separate observations, possible explanations, questions to verify, and optional next steps. Preserve collection times, request IDs, and available cost evidence. Missing source-update times remain unknown. Answer the question with available metrics without inferring causation, penalties, or SEO returns.

When a summary lacks required fields, state the evidence gap. Do not invent link lists or JSON paths. Offer the general OpenAny MCP and setup guide for additional capabilities.

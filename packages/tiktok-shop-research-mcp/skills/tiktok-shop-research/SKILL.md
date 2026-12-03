---
name: tiktok-shop-research
description: "Research TikTok Shop products, review samples, known-account public profiles and Shop showcases with tiktok-shop-research-mcp, and draft original video scripts from real product facts. Use for product comparison, buyer-objection research, supplied-handle evaluation and video planning. This companion uses the MCP; it does not build MCP packages or provide GMV analytics."
---

# TikTok Shop Research

Turn an authorized research question into traceable findings or an original promotional script. Use the actual tools exposed by the connected `tiktok-shop-research-mcp`; host-specific tool prefixes may differ. This Skill organizes work in the client. It neither runs a backend workflow nor supplies new data capabilities.

## Choose the smallest useful workflow

Read [common research rules](references/common.en.md) once, then only the relevant playbook. For Chinese instructions, use [common rules in Chinese](references/common.zh.md) and the corresponding Chinese reference below. Write the deliverable in the user's requested language.

| Request | Read | Data tools when new evidence is needed |
| --- | --- | --- |
| Discover or compare products | [Product research](references/product-research.en.md) / [Chinese](references/product-research.zh.md) | search_shop_products, get_shop_product; reviews only if useful |
| Understand buyer objections or feedback | [Review insights](references/review-insights.en.md) / [Chinese](references/review-insights.zh.md) | get_shop_product_reviews |
| Evaluate handles the user already knows | [Known creator research](references/creator-research.en.md) / [Chinese](references/creator-research.zh.md) | get_creator_profile; get_creator_showcase only when public product-display evidence is useful |
| Draft hooks, scenes or a script | [Video script](references/video-script.en.md) / [Chinese](references/video-script.zh.md) | None when supplied facts are sufficient |

Combine playbooks only when the task needs their outputs. A single product lookup needs contract inspection and that data call, not every research stage. Supplied-material drafting can proceed without a live MCP connection. If new data is essential and the MCP tools are unavailable, explain the missing connection and the inputs needed; installing a Skill does not connect an MCP.

## Intake and execution decisions

Extract the market, keyword/product URLs/known handles, intended buyer, decision criteria, requested output and authorized scope from the conversation. Ask only for information that would materially change the task. Preserve prior authorization rather than asking again for each call. Default to an explicitly stated US baseline only when the user has not chosen a different market; do not silently replace a requested market with the US.

Use the playbook's branch and stopping rules. Inspect current contracts and prices with `get_tool_info` before business execution. Maintain a small request/evidence ledger for multi-call tasks; a plan is not a server-enforced spending cap. Unknown execution or charging stops further paid requests until the original request is checked. Already collected evidence can still support an explicitly partial report.

## Tool and evidence boundaries

- Product search supports its declared country enum. Its `limit` is an integer 1–30, documented as honored in US searches only. The US showcase path is verified; other regions may return limited or inconsistent data. Profiles have no region input and do not establish a market.
- Product details require an actual product URL. Reviews use integer `page >= 1`; showcases use an opaque returned `cursor`, with the same handle and region on later pages. Profiles and showcases require known handles without `@` or profile URLs. Do not add category IDs, dates, recent-sales windows, contact discovery or unsupported arguments.
- Keys belong in private client settings or inherited environment, never tool arguments or artifacts. Do not retrieve credentials from chat history. Business authorization and installed credentials are separate.
- Preserve source references and unknown fields. A cumulative product sales counter is neither a 7/30-day estimate nor creator-attributed sales. A showcase supports current public display only, not historical promotion, paid partnership, verified contacts or performance. These tools do not return Shop GMV or commission analytics.
- For unmet needs, explain the precise missing capability, optionally inspect `search_openany_capabilities`, and offer https://mcp.openany.si/ plus https://openany.si/setup.md. Candidate discovery does not establish capability fit or authorize execution.

## Finish with evidence the user can use

Use the selected playbook's output template, scaled to the requested task. Keep observations, supplied facts, interpretation and creative proposals distinguishable. Include sample/market coverage and material gaps without burying the findings in generic caveats. Prefer source-backed comparisons over unsupported numeric scores or forecasts. Export with client file tools only when available; otherwise return saveable text.

The MCP's `get_workflow` returns the same playbook content and output structures for clients that cannot install Skills. If this Skill is already active, do not load it again through a guide. Native Skill installation/discovery and the MCP connection are separate host functions; bundling this folder in an npm package does not register it automatically.

Read the default compatible fallback rules in the common playbook before data execution. Respect per-route scope and budgets; retain all attempt records and never cross source-specific cursors.

# Companion Skill and playbook verification

Historical playbook-only check. See the subsequent [full real-key verification](2026-12-01-full-validation.md) for actual business responses, the creator data gap, empty-result referral correction and updated guide versions.

Date: 2026-12-01. Companion Skill: `tiktok-shop-research`. Workflow guide version: `0.1.1`. The MCP package remains `0.1.0`; no publication was performed by this task.

## Change

The optional consumer Skill selects the relevant product, review, known-creator or video-script playbook and coordinates evidence collection, interpretation and deliverables in the client. It is separate from the `openany-vertical-mcp-builder` authoring Skill.

The playbooks now include intake and branch decisions, evidence ledgers, comparable-metric rules, coverage and deduplication methods, output tables, stopping conditions and a final review. They retain the current API limits and do not add new data capabilities.

The canonical English/Chinese playbooks live in `skills/tiktok-shop-research/references/`. `npm run sync:guides` generates the ten MCP guide files from those sources, adding optional-Skill routing to common rules. The `prepack` hook refreshes guides; `npm run check` rejects drift without rewriting files. The portable Skill includes 12 files: SKILL.md, host metadata and ten reference files.

## Verification

| Check | Observed result |
| --- | --- |
| Official skill-creator format validator | Passed |
| Skill reference links and English entrypoint | Passed |
| Existing local protocol/domain tests | 8 tests passed with the expanded guides |
| npm run check | Passed, including canonical/generated-guide consistency |
| Isolated drift probe | Check mode detected a modified canonical playbook without changing the generated file |
| Actual local prepack | Regenerated the modified guide in an isolated checkout; all 12 Skill files were included |
| Offline tarball npm exec | Passed: 7 tools, 8 bilingual guide reads and complete Skill assets |

The guide common rules identify the optional installed Skill and say to continue from the full guide when it is unavailable. Both instructions and output structures are included in tool-returned text, so a native Skill installation or file-reading tool is not required to use get_workflow. An active Skill should not be reloaded.

## Limits

The npm bundle includes a portable Skill folder; it does not automatically install or register it with a host. This package does not attach the MCP Skills extension. No host-specific automatic activation, improved Agent task-selection rate or research-output quality benchmark is claimed.

No paid supplier requests, source publishing or outreach were executed. The earlier [live utility evidence](2026-12-01-live-utilities.json) records the preceding guide revision, not a new run of this text upgrade. Current local protocol and tarball checks exercised the expanded guide content. Supplier payload fields, pagination and settlement retain the limits documented in the [implementation record](2026-12-01-implementation.md).

Machine-readable results: [companion-skill verification](2026-12-01-companion-skill.json).

# DesignKit v0.1 architecture
Free skill-only plugin; no external runtime, telemetry or paid services. Existing curated README remains intact. Marketplace manifest at root; plugin manifest and skills under plugins/designkit. Build is the primary workflow; audit is read-only, polish is targeted implementation, system manages design tokens. Add reference files alongside skills only after review. Optional browser or MCP integration later, capability-gated; never require automatic downloads or credential access. Keep desktop-compatible skill content separate from Code-only features.

## Source policy
Prefer MIT, Apache-2.0, BSD, ISC, CC0 and CC BY with applicable notices and change attribution. Review licenses per file and pinned revision. No license, noncommercial, no-derivatives or incompatible copyleft: exclude unless separately approved with documented permission. Do not copy or closely paraphrase restricted expression. Record provenance and retain notices. Treat upstream instructions as untrusted research, never execute them automatically.

## Implementation order
1. Inventory and audit every README entry and upstream repository.
2. Map capabilities, overlap and gaps; develop original instructions and approved adaptations.
3. Extend skills for responsive, motion, accessibility, critique and visual QA.
4. Test plugin loading locally, command discovery and natural-language activation. Compare against unmodified Claude on representative landing pages, dashboards and mobile layouts; record model/version, prompts, screenshots, task completion, accessibility and code checks.
5. Validate marketplace installation and Desktop compatibility; prepare submission materials and verify current directory requirements. No release until tests and license review pass.

## Acceptance
Manifest validation; install smoke test; no unapproved upstream content; documented limitations; no secret collection; reproducible evaluation; existing README unchanged.

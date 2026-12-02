# Changelog

Project changes. Rubric changes are logged separately in `evaluation/CHANGELOG.md`.

## 2.0.0 - 2026-12-03

### Added
- **Batch 05 (67 new concepts, `vixen-ui-047` to `vixen-ui-113`)** curated from Pinterest across 7 domains (SaaS dashboards, mobile fintech, navigation, AI interfaces, pricing & e-commerce, onboarding/auth/settings, and bento grids/widgets), bringing the dataset to **113 total records (104 pixel-measured at schema v2.1)**.
- **Automated Node.js (`sharp`) dataset pipeline** in `tools/`: `fetch_manifest.mjs`, `measure.mjs`, `write_batch.mjs`, `evaluate.mjs`, `validate_records.mjs`, and `build_index.mjs` (exact mathematical parity with rubric v1.1 Python tools) plus machine-generated `dataset/dataset-stats.json`.
- **7 new component family syntheses** in `dataset/families/`: `dashboard-saas.md`, `mobile-fintech.md`, `navigation.md`, `ai-interface.md`, `pricing-ecommerce.md`, `onboarding-settings.md`, and `bento-widgets.md` (9 families total alongside `profile-card.md` and `landing-hero.md`).
- **Core design engine (`core/`)**: `philosophy.md` (7 Structural Laws of Peak UI), `reasoning.md`, and `adaptation.md`.
- **Empirical craft knowledge base (`knowledge/`)**: `color-and-contrast.md`, `composition-and-layout.md`, `typography-and-hierarchy.md`, `surfaces-and-states.md`, and `anti-patterns.md` (top 12 measured failure modes).
- **Execution workflows (`workflows/`)**: `design-and-build.md` and `dataset-automation.md`.

### Changed
- **Upgraded Batch 02 (`vixen-ui-010` to `vixen-ui-019`)** from schema v2.0 to schema v2.1 (adding evidence-grounded `components`, `system`, `build`, and `related` fields while preserving all measured contrast & rubric v1.1 scores).
- **Rewrote `SKILL.md`** from `core/`, `knowledge/`, `workflows/`, and the 9 families with an on-demand router and Non-Negotiable Pre-Ship Gate.
- **Updated `README.md` and `tools/README.md`** with full 113-record empirical findings, architecture docs, verified Antigravity install status for `npx skills add LONERXONE-ops/vixen`, and automated pipeline usage.
- Regenerated `dataset/records/INDEX.md` automatically from all 113 records.

### Pending
- Decision & rollout of rubric v1.2 proposals (`evaluation/PROPOSALS.md`).
- Upgrade of legacy Batch 01 (`001`–`009`) once original source images are supplied.
- Live end-to-end UI build benchmarks using the rewritten `SKILL.md` and learning loop.

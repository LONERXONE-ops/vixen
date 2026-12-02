<div align="center">

# VIXEN

**Universal design intelligence for AI agents**

Pick patterns by need. Adapt, don't copy. Measure the result.

![status](https://img.shields.io/badge/status-active%20development-blue)
![records](https://img.shields.io/badge/dataset-113%20records-brightgreen)
![schema](https://img.shields.io/badge/schema%202.1-104%20scored-informational)
![families](https://img.shields.io/badge/families-9%20synthesized-purple)
![rubric](https://img.shields.io/badge/rubric-v1.1-informational)
![license](https://img.shields.io/badge/license-MIT-green)

[What it is](#what-it-is) · [Empirical findings](#what-104-measured-concepts-reveal) · [Install](#install) · [How it works](#how-it-works) · [The dataset](#the-dataset) · [Automated pipeline](#automated-dataset-pipeline) · [Layout](#repository-layout) · [Roadmap](#roadmap)

</div>

---

## What it is

VIXEN gives AI agents an **evidence-backed design brain**: why great interfaces look the way they look structurally, how their components connect into one token system, what fails under real pixel contrast measurement, and how to adapt patterns to a new product without generating generic AI slop.

It is **not** a UI kit, a prompt pack, or a screenshot gallery. It has five integrated layers:

| Layer | Location | What it does |
|---|---|---|
| **Dataset** | `dataset/records/`, `dataset/families/` | **113 analyzed UI concepts** (104 pixel-measured at schema v2.1) organized into **9 component families** with measured contrast, rubric scores, component graphs, shared tokens, build effort, and failure modes |
| **Core** | `core/` | Tightened design philosophy (`philosophy.md`), need-first reasoning protocol (`reasoning.md`), and surface-vs-skeleton adaptation engine (`adaptation.md`) |
| **Knowledge** | `knowledge/` | Empirical craft specs synthesized directly from the 104 scored records: color & contrast, composition & layout, typography & data integrity, surfaces & state matrices, and the top 12 anti-patterns |
| **Workflows & Tools** | `workflows/`, `tools/` | End-to-end UI design/build protocol plus a zero-Python **Node.js (`sharp`) automated Pinterest-to-VIXEN pipeline** (manifest download, pixel profiling, contact sheets, box contrast measurement, schema v2.1 compilation, validation, and auto-index generation) |
| **Skill** | `SKILL.md` | Token-efficient agent entry point that routes an AI agent to the exact family, knowledge spec, and pre-ship gate it needs on demand |

---

## What 104 Measured Concepts Reveal

Copying pretty concept designs produces broken interfaces. Measuring **104 curated UI concepts** (`vixen-ui-010` to `vixen-ui-113`) under rubric v1.1 exposes the exact gap between visual polish and production readiness:

| Rubric Category | Weight | Basis | Dataset Mean (0–5) |
|---|---:|---|---:|
| Visual quality & composition | 20 | judged | **3.91** |
| Consistency & coherence | 10 | judged | **3.82** |
| Purpose & requirements | 15 | judged | **3.79** |
| Originality & creative direction | 10 | judged | **3.29** |
| Usability & functionality | 15 | judged | **3.23** |
| Discipline-specific correctness | 20 | judged | **3.08** |
| **Accessibility & inclusivity** | 10 | **pixel-measured** | **2.83** |

* **Mean final score:** **68.8 / 100** (**Readiness A:** 11 [10.6%] · **B:** 78 [75.0%] · **C:** 15 [14.4%]).
* **59 of 104 records (56.7%)** contain primary or secondary text measuring below `3.0:1` conservatively.
* **28 of 104 records (26.9%)** trigger critical failures (`CF1` contrast `< 3:1`, `CF2` missing/indistinguishable primary CTA, `CF3` contradictory/misleading data, `CF4` unidentifiable navigation state).
* **Build effort distribution (104 schema v2.1 records):** **Low 41 (39.4%)** · **Medium 49 (47.1%)** · **High 14 (13.5%)**.

Every rule in `core/`, `knowledge/`, and `SKILL.md` is derived directly from this evidence—preserving the structural craft of the **11 Readiness A benchmarks** (`016`, `028`, `059`, `069`, `087`, `089`, `093`, `101`, `105`, `106`, `112`) while mechanically blocking the recurring failure modes that sink the other 89%.

---

## Install

```bash
npx skills add LONERXONE-ops/vixen
```

| Step | Result |
|---|---|
| Source is found and cloned | **Verified** |
| The skill `vixen` is detected and its description is read | **Verified** |
| Installing into an agent (Antigravity) | **Verified** |
| End-to-end benchmark across multiple real agent UI builds | In progress |

Manual installation:

```bash
git clone https://github.com/LONERXONE-ops/vixen.git
```

Point your agent at `SKILL.md` (which routes on demand into `core/`, `knowledge/`, `workflows/`, and `dataset/families/`).

---

## How it works

```mermaid
flowchart LR
    A[Classify user job & constraints] --> B[Route to family & knowledge]
    B --> C[Compare A-grade anchors vs flawed peers]
    C --> D[Adapt skeleton, never copy surface]
    D --> E[Build one token set + full state matrix]
    E --> F[Run Pre-Ship Gate & rubric audit]
    F --> G[Log adaptation lessons]
    F -. critical failure .-> D
```

1. **Classify** what is being built, for whom, and under which viewport/brand constraints—before picking any visual style.
2. **Retrieve by need, not by look.** Open only the matching family in `dataset/families/` and relevant specs in `knowledge/`.
3. **Compare** Readiness A anchors against flawed peers to lock in `must_preserve` invariants and patch known `failure_modes` upfront.
4. **Adapt, never copy.** Rebuild `free_to_vary` surfaces from one semantic token set with verified contrast (`dark ink on bright accents`; `white only on deep grounds`; `deep tonal inks on pastels`; `scrims on photos`).
5. **Wire `system.links` and full state matrices** (active, hover, keyboard focus, collapsed/expanded parity, loading/streaming, empty, error, decline/exit).
6. **Audit against the Pre-Ship Gate** (`evaluation/concept-rubric.md`, `knowledge/anti-patterns.md`). Fix every `CF1`–`CF4` before shipping.
7. **Log** real adaptations in `dataset/learning/adaptation-log.jsonl` so verified lessons can be promoted into the dataset.

---

## The dataset

**113 records** (`vixen-ui-001` to `vixen-ui-113`) across five batches, **0 validation errors**:

| Records | Batch | Schema | State |
|---|---|---|---|
| `001` to `009` | Batch 01 | v1.0 | Legacy visual analyses (pending original images for pixel measurement) |
| `010` to `019` | Batch 02 | **v2.1** | Upgraded to full schema v2.1 (components, system, build, related) |
| `020` to `030` | Batch 03 | **v2.1** | Pixel-measured & scored under rubric v1.1 |
| `031` to `046` | Batch 04 | **v2.1** | Pixel-measured & scored under rubric v1.1 |
| `047` to `113` | Batch 05 | **v2.1** | **67 concepts** via automated Pinterest ingestion + pixel-measured box contrast |

Full table and live empirical statistics: [`dataset/records/INDEX.md`](dataset/records/INDEX.md) and [`dataset/dataset-stats.json`](dataset/dataset-stats.json).

### Component Families (`dataset/families/`)

| Family | File | Records | Readiness A Benchmarks |
|---|---|---:|---|
| SaaS Dashboards & Workspaces | `dashboard-saas.md` | 13 | — (top: `053` at 78, `051` at 74) |
| Navigation (Sidebars, Rails, Tab Bars) | `navigation.md` | 12 (+1 v1) | `vixen-ui-069` (80) |
| Pricing & E-commerce | `pricing-ecommerce.md` | 12 | `vixen-ui-087` (81), `089` (84), `093` (84) |
| Bento Grids & Modular Widgets | `bento-widgets.md` | 12 | `vixen-ui-105` (85), `106` (85), `112` (82) |
| AI Interfaces & Conversational Workspaces | `ai-interface.md` | 11 | — (top: `080` at 72, `081` at 68) |
| Onboarding, Auth & Settings | `onboarding-settings.md` | 11 | `vixen-ui-101` (80) |
| Mobile Fintech & Banking | `mobile-fintech.md` | 10 | `vixen-ui-059` (88) |
| Profile & Talent Cards | `profile-card.md` | 9 | `vixen-ui-028` (80) |
| Landing & Hero Pages | `landing-hero.md` | 9 | — (top: `032` at 77, `020` at 75) |

### What a schema v2.1 record holds

```text
measured          image_dimensions, polarity, quantized palette, pixel-sampled contrast_samples
observed          visible facts only (layout, hierarchy, typography, iconography, materials, background)
interpretation    inferences & implementation notes, strictly separated from facts
concept_work      essence, what_makes_it_work[], gaps_to_make_it_work[]
components[]      parts, roles, states_shown[], connects_to[]
system            shared_tokens[] and links[] between components
build             effort (Low / Medium / High), approach[], risks[]
pattern           use_when[], avoid_when[], must_preserve[], free_to_vary[], adaptation_examples[], failure_modes[]
evaluation        rubric v1.1 scores, critical failures (CF1-CF4), cf1_watchlist, 69-pt cap, readiness (A/B/C)
related[]         cross-record links across families
```

### Integrity rules

- Observed facts stay strictly separate from interpretation. Design intent is never invented.
- `creator` and `publication_date` remain `null` and `license` remains `"unknown"` until verified with evidence. Pinterest pin URLs are stored in `source`; visible marks are recorded in `attribution_visible_in_image`.
- Third-party content (logos, characters, photos, brands) is documented per record.
- Accessibility is **measured from actual pixels**, never estimated. Values within `0.4` of `3.0` or `4.5` are flagged `near_threshold`.
- Raw concept images are **never** committed to git (`raw-designs/` is gitignored).

---

## Automated Dataset Pipeline

VIXEN ships a complete **Node.js (`sharp`) automation toolchain** in [`tools/`](tools/README.md) (with exact rubric v1.1 mathematical parity to the Python scripts in `tools/*.py`):

```bash
# 1. Install image measurement dependencies once
cd tools && npm install

# 2. Download curated Pinterest manifest images into gitignored raw-designs/
node fetch_manifest.mjs ../raw-designs/pinterest-manifest.json ../raw-designs/batch-06

# 3. Profile palettes, polarity, dimensions & generate visual contact sheets
node measure.mjs profile ../raw-designs/batch-06/download-report.json \
  --out ../raw-designs/batch-06/profile.json \
  --sheets ../raw-designs/batch-06/sheet

# 4. Compile full-res pixel-measured schema v2.1 records from batch spec JSON
node write_batch.mjs <spec.json> ../dataset/records

# 5. Validate all records & regenerate INDEX.md + empirical stats
npm run validate
npm run index
```

Full step-by-step ingestion protocol: [`workflows/dataset-automation.md`](workflows/dataset-automation.md).

---

## Evaluation

Every record is scored with [`evaluation/concept-rubric.md`](evaluation/concept-rubric.md) (v1.1). Readiness **A** is `>= 80` with no critical failure, **B** is `60–79`, **C** is `< 60`. Any critical failure (`CF1`–`CF4`) caps the final total at `69.0`. Pending rubric v1.2 discipline-check proposals are tracked in [`evaluation/PROPOSALS.md`](evaluation/PROPOSALS.md).

---

## Repository layout

```text
SKILL.md                     agent skill entry point (routed to core, knowledge & families)
README.md                    project overview, empirical findings & pipeline guide
CHANGELOG.md                 project release history
core/
  philosophy.md              7 Structural Laws of Peak UI & empirical thesis
  reasoning.md               need-first classification & skeleton selection
  adaptation.md              adapt-without-copying rules & token system transform
knowledge/
  color-and-contrast.md      4 proven color systems & hard-measured contrast laws
  composition-and-layout.md  visual gravity, spatial topologies & concentric geometry
  typography-and-hierarchy.md type scale, numerals & zero-slop copy reconciliation
  surfaces-and-states.md     elevation ladder, 45° hatching & mandatory state matrix
  anti-patterns.md           top 12 empirically measured failure modes & fixes
workflows/
  design-and-build.md        7-step UI build protocol & Pre-Ship Gate
  dataset-automation.md      automated Pinterest-to-VIXEN ingestion pipeline
dataset/
  dataset-guidelines.md      schema v2.1 spec, agent protocol & learning loop
  dataset-stats.json         machine-generated empirical metrics across all records
  records/                   113 concept JSONs (vixen-ui-001..113) + auto-built INDEX.md
  families/                  9 component family syntheses
  learning/                  adaptation log template (adaptation-log.jsonl)
evaluation/
  concept-rubric.md          rubric v1.1 scoring & measurement specification
  CHANGELOG.md               rubric version history
  PROPOSALS.md               pending v1.2 discipline-check proposals
tools/                       Node.js (sharp) automated pipeline + Python parity scripts
```

---

## Roadmap

- [x] Repository, rubric v1.1, and schema v2.1
- [x] Dataset batches 1 to 4 (46 records)
- [x] Automated Node.js (`sharp`) Pinterest-to-VIXEN measurement, validation & index toolchain
- [x] Upgrade Batch 02 records (`010` to `019`) to schema v2.1
- [x] Grow dataset past 100 concepts (**113 total records; 104 pixel-measured at schema v2.1**)
- [x] Synthesize 9 component families in `dataset/families/`
- [x] Derive `core/` (philosophy, reasoning, adaptation), `knowledge/` (5 craft specs), and `workflows/`
- [x] Rewrite `SKILL.md` from `core/`, `knowledge/`, and `dataset/families/`
- [x] Verify `npx skills add LONERXONE-ops/vixen` install in Antigravity
- [ ] Review & apply rubric v1.2 proposals (`evaluation/PROPOSALS.md`) across all records
- [ ] Upgrade legacy Batch 01 (`001`–`009`) once original source images are supplied
- [ ] Benchmark VIXEN skill on real end-to-end UI builds and log adaptations in `dataset/learning/`
- [ ] Public v1.0 release

---

## Contributing

New concepts enter through the automated pipeline in `workflows/dataset-automation.md` and are visually audited before merging. Strong candidates show a clear structural idea beyond a stock template, show multiple states or themes, and belong to a component family. Flawed concepts are equally welcome because VIXEN teaches both peak craft and measured failure modes.

---

## License

Released under the MIT License (see [`LICENSE`](LICENSE)). Analyzed concept designs remain the property of their creators and are not redistributed here.

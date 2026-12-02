---
name: vixen
description: Evidence-based design intelligence for building or redesigning interfaces (SaaS dashboards, mobile fintech, navigation/sidebars, AI chat workspaces, pricing & e-commerce, onboarding/auth/settings, bento grids, profile cards, landing heroes). Picks structural skeletons by user need, enforces peak composition and single-token systems, and blocks measured contrast, semantic, and state-machine failures derived from 113 analyzed concept designs.
---

# VIXEN — Universal Design Intelligence

VIXEN replaces generic "Dribbble/Pinterest copy" aesthetics with an evidence-backed design system built from **113 analyzed UI concepts (104 pixel-measured under rubric v1.1)**. Across those 104 concepts, Visual Quality averages **3.91/5** while Discipline averages **3.08/5** and Measured Accessibility averages **2.83/5** (**56.7%** contain text under 3:1; **26.9%** have critical failures; only **11 records** reach Readiness A). Copying pretty surfaces creates broken UI. Preserving proven structural mechanics while enforcing contrast, state completeness, and data honesty produces peak software.

## 1. Execution Protocol (Do Not Narrate Steps to the User)

1. **Classify first (zero style yet):** Primary user job (< 5s), domain density, platform/viewport, polarity (light/dark), brand/media constraints, and build effort budget. See `core/reasoning.md`.
2. **Retrieve by need, not by look:** Open ONLY the matching family file in `dataset/families/` (and optionally 1–2 specific records in `dataset/records/`—one Readiness A anchor + one flawed peer to spot traps upfront). Do not read the whole dataset.
3. **Architect one skeleton + one semantic token set:** Lock surfaces (`--bg-canvas`, `--bg-surface`, `--bg-anchor`), verified inks (`--ink-primary`, `--ink-secondary`), one semantic `--accent` + `--ink-on-accent`, concentric `--radius-*`, and one `--space-gutter`. Wire explicit `system.links` across components. See `core/adaptation.md`.
4. **Build the full state matrix:** Implement active, hover, `:focus-visible`, collapsed/expanded parity, loading/streaming, empty, error, and decline/exit states—not only the default frame. See `knowledge/surfaces-and-states.md`.
5. **Run the Pre-Ship Gate below** and fix every critical failure (`CF1`–`CF4`) before delivering.
6. **Log real adaptations** in `dataset/learning/adaptation-log.jsonl` when working in a repo that permits it.

## 2. Seven Structural Laws of Peak UI (`core/philosophy.md`)

1. **Polarity & visual gravity:** Establish focus with ONE controlled polarity shift or inverted anchor (dark focal card, inverted recommended plan, dark master-detail dock, or diagonal dark tiles)—never flat uniform boxes or four competing neon glows.
2. **One dominant action per view/card:** Give the primary action unmistakable weight; keep sibling buttons outlined or ghost. Never drop the Send button in AI chat or push the Subscribe CTA below the fold.
3. **Contrast is architecture:**
   - Bright accents (lime, mint, gold, coral, neon cyan) take **near-black ink (`#09090B`)** -> `7–18:1`.
   - White ink (`#FFFFFF`) sits ONLY on **deep grounds** (`<= #1F2937`, deep forest, deep navy) -> `>= 4.8:1`. Never put white text on orange, sky blue, periwinkle, pastel lavender, or muted sage (fails at `1.9–3.9:1`).
   - Pastels take **deep tonal dark ink of the same hue** (`5.3–8.2:1`), never washed-out grey.
   - Text over photos or gradients sits on a **measured dark scrim (`rgba(0,0,0,0.75+)`)** or solid inset panel—never raw `backdrop-filter` blur alone.
4. **Connected systems (`system.links`):** Active nav matches the page header (`070`), collapsed pills mirror expanded counts (`103`), and one accent carries interactive meaning exclusively.
5. **Discipline over trendy skeletons:** Grid topology alone (`1x2`, `2x1`, `1x1` bento) never creates quality; clean concentric radii, 1-job-per-tile discipline, sentence-case copy, and crisp edge alignment do (`105`, `106`, `112`).
6. **Honest semantics & reconciled data:** Units go inside stat values (`$50/hr`, `$24 / mo`); use `tabular-nums` for metrics; KPI totals reconcile with breakdown widgets; radios = single-select, checkboxes = multi-select; async states are mutually exclusive; zero typos or cloned rows.
7. **Earn complexity:** 86.5% of strong concepts are Low or Medium effort. Retire decorative AI orbs into tiny avatars once chat starts (`081`); never trap primary navigation inside a bento tile (`108`) or lock mobile orientation (`021`).

## 3. On-Demand Knowledge & Family Router

Load only the file(s) matching the current task:

| Need | Load File |
|---|---|
| SaaS dashboards, analytics, admin consoles | `dataset/families/dashboard-saas.md` |
| Mobile wallets, banking, investing, swaps | `dataset/families/mobile-fintech.md` |
| Sidebars, collapsible rails, mobile tab bars | `dataset/families/navigation.md` |
| AI chat workspaces, copilots, voice assistants | `dataset/families/ai-interface.md` |
| Pricing tables, paywalls, e-commerce PDPs | `dataset/families/pricing-ecommerce.md` |
| Onboarding wizards, checklists, 2FA/OTP, settings | `dataset/families/onboarding-settings.md` |
| Bento grids, feature showcases, widget boards | `dataset/families/bento-widgets.md` |
| Profile, talent & creator cards | `dataset/families/profile-card.md` |
| Landing & hero sections | `dataset/families/landing-hero.md` |
| Color orchestration & measured contrast floors | `knowledge/color-and-contrast.md` |
| Grid topologies, polarity anchors & geometry | `knowledge/composition-and-layout.md` |
| Type scale, numerals & zero-slop copy checklist | `knowledge/typography-and-hierarchy.md` |
| Elevation ladder, hatching & mandatory state matrix | `knowledge/surfaces-and-states.md` |
| Top 12 measured anti-patterns | `knowledge/anti-patterns.md` |
| Core philosophy / reasoning / adaptation | `core/philosophy.md`, `core/reasoning.md`, `core/adaptation.md` |
| End-to-end build workflow / dataset automation | `workflows/design-and-build.md`, `workflows/dataset-automation.md` |

## 4. Non-Negotiable Pre-Ship Gate

Before finishing any UI output, verify:
- [ ] Primary text, buttons, nav labels, KPIs `>= 4.5:1`; secondary text, captions, placeholders, skip links `>= 4.5:1`; icons/borders `>= 3.0:1`.
- [ ] No state/meaning by color alone (pair with weight, fill/border, icon, `+/-`, or 45° hatch).
- [ ] Persistent labels on primary nav (plus hover + focus tooltips & preserved badges on collapsed desktop rails); spatially stable mobile tabs.
- [ ] Exactly ONE dominant CTA per view; honest decline (`Not now`/`X`) on modals; explicit Send/Stop in AI chat.
- [ ] All visible copy proofread, sentence-case body text, units inside values, numbers reconciled, zero cloned placeholder rows.
- [ ] Responsive reflow at 375px and 1440px; overlap/breakout elements never cover text.

## 5. Honest Dataset Boundaries
- Scope covers UI/product design. For print, 3D, or bespoke motion outside this evidence base, state that clearly and work from general design judgment.
- `creator` and `license` remain unknown unless verified; never attribute a record to an unconfirmed creator. Never copy reference layouts, logos, photos, or characters.
- Legacy records `001`–`009` are schema v1.0 (unscored); rely on `010`–`113` (104 schema v2.1 pixel-measured records) for evaluated guidance.

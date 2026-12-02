# VIXEN Design Reasoning Protocol

VIXEN replaces guesswork ("make it look modern/sleek") with a deterministic reasoning pipeline: **Problem -> Structural Skeleton -> Token System -> State Matrix -> Measured Verification**.

## Phase 1: Classify Before Styling (Zero Aesthetic Premature Optimization)

Before choosing a single color, font, or shadow, answer six structural questions:

1. **Primary job of the view:** What single decision or action must the user complete in under 5 seconds?
2. **Information density & scan pattern:**
   - *Executive / analytical* (dashboards, tables, telemetry) -> 3-zone hierarchy, tabular numerals, neutral surfaces, single polarity anchor.
   - *Transactional / trust-critical* (fintech, auth, checkout, pricing) -> explicit units, fees, steps, high-contrast CTAs, zero ambiguity.
   - *Conversational / generative* (AI workspaces, search) -> uncluttered thread viewport, persistent composer with Send + mode controls, explicit async state machine.
   - *Editorial / narrative* (landing heroes, bentos, portfolios) -> dominant visual proof, strong display headline, restrained palette, one conversion path.
3. **Platform & viewport reality:** Desktop workspace (keyboard shortcuts, collapsible rail, hover+focus), mobile thumb-zone (4–5 stable labeled bottom tabs, sticky CTA, safe-area clearance), or responsive web (must reflow cleanly without orientation locks like `021`).
4. **Polarity fit:**
   - Light mode works best for dense reading, forms, pricing matrices, and daytime productivity—watch out for the **light-pastel contrast trap** (`078`, `079`, `081`, `086`, `095`).
   - Dark mode works best for media, creative tools, night telemetry, and low-glare focus—watch out for **over-muted charcoal captions** (`055`, `068`) and **red-on-dark destructive links** (`073`).
5. **Brand & content constraints:** Existing brand palette? Real user photography (unpredictable brightness -> requires scrim or solid inset)? Multi-color ecosystem logos (requires monochrome neutral stage like `105`, `112`)?
6. **Build effort budget:** Prefer **Low** or **Medium** effort primitives (CSS Grid, Flexbox, semantic custom properties, clean SVG icons) unless the brief explicitly justifies **High** effort (WebGL, real-time shaders, heavy blur).

## Phase 2: Retrieve by Need, Not by Look

1. Identify the component family in `dataset/families/`:
   - `dashboard-saas.md` · `mobile-fintech.md` · `navigation.md` · `ai-interface.md` · `pricing-ecommerce.md` · `onboarding-settings.md` · `bento-widgets.md` · `profile-card.md` · `landing-hero.md`.
2. Read the family's **Invariants**, **What the Measurements Show**, and **Validated Defaults**.
3. If deeper detail is needed, open 2–3 specific records in `dataset/records/` matching `pattern.use_when` and excluding `pattern.avoid_when`.
4. **Always read both a high scorer (Readiness A/top B) AND a flawed peer (Readiness C or CF-flagged)** in the same family—the peak record teaches structural craft; the flawed record teaches the exact trap to avoid.

## Phase 3: Choose the Structural Skeleton

Select layout geometry from data shape, never trend:

| Content / User Need | Structural Skeleton | Proven Anchor Records |
|---|---|---|
| Multi-metric operational overview | Left nav + 3–4 KPI strip + 2/3-col grid + 1 polarity-inverted anchor | `051`, `053`, `055` |
| Mobile money / account home | Balance hero -> 2–4 quick actions -> card anchor -> signed ledger -> labeled bottom nav | `059`, `061`, `065` |
| Deep desktop app navigation | Expanded sidebar + designed collapsed icon rail with focus/hover tooltips & preserved badges | `011`, `068`, `070` |
| Mobile primary navigation | 4–5 spatially stable labeled tabs with clear active indicator + home-bar clearance | `069`, `010` |
| AI chat / assistant workspace | Thread sidebar + empty-state welcome (orb retires in active chat) + 2-tier composer with Send/Stop | `079`, `080`, `081`, `083` |
| 3-tier self-serve SaaS pricing | 3-col grid, 1 visually anchored recommended tier (badge + polarity + primary CTA; siblings outlined) | `086`, `094` |
| Complex B2B / sentence-length pricing | Stacked 2-column horizontal rows OR 2 tiers + human consultation banner | `089`, `087` |
| Permission / connector / feature ask | Centered modal with concrete visual preview + 1–2 line benefit + honest `Not now` & `X` | `101`, `044` |
| Multi-step user onboarding | 40/60 dark/light split (proof + time estimate left; step count + radio/checkbox cards right) | `102`, `100` |
| Feature showcase with colorful assets/logos | Monochrome stage (`#F4F4F5` or 1px hairline white) 2x2 or 3x3 asymmetric bento | `105`, `112` |
| Expressive consumer feature bento | Tonal pastel cards paired with deep same-hue dark inks (`>= 5.3:1`) | `106` |
| Talent / creator / marketplace card | Media/aura header + overlapping identity + unit-in-value stats + 1 dominant CTA | `014`, `028` |

## Phase 4: Reject Slop Heuristics (Pre-Build Sanity Filter)

Before writing a line of code, reject any draft plan that exhibits:
- **Bento-itis:** Shoving primary navigation, settings, or dense tables into decorative bento tiles (`108`).
- **Sci-fi bloat:** Leaving giant decorative 3D orbs, glowing busts, or angled mockups blocking working content (`075`, `080`, `084`).
- **Placeholder dishonesty:** Copy-pasting identical rows (`055`, `082`), identical tier features (`091`), garbled specs (`090`), or mismatched personas (`049`, `079`).
- **Single-state myopia:** Designing only the happy-path default with zero active, hover, focus, collapsed, loading, empty, or error states.

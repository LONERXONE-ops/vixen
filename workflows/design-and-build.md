# Workflow: Design & Build Peak UI with VIXEN

Follow this 7-step workflow when creating or redesigning any user interface. Do not narrate internal steps to the user—deliver the work and explain only the design decisions that matter.

## Step 1: Classify the Request (No Style Yet)
Define:
- **Primary user job** (one dominant action or decision in < 5 seconds).
- **Domain & density** (analytical dashboard, transactional fintech, conversational AI, pricing/e-commerce, onboarding/settings, editorial hero/bento, profile/card).
- **Platform & polarity** (desktop workspace, mobile thumb-zone, responsive web; light or dark).
- **Hard constraints** (brand colors, existing design system, variable user photography, multi-color third-party logos, performance limits).

## Step 2: Retrieve by Need, Not by Look
1. Open the matching family page in `dataset/families/`:
   - `dashboard-saas.md` · `mobile-fintech.md` · `navigation.md` · `ai-interface.md` · `pricing-ecommerce.md` · `onboarding-settings.md` · `bento-widgets.md` · `profile-card.md` · `landing-hero.md`.
2. When deeper mechanics help, open 2–3 records in `dataset/records/` matching `pattern.use_when` and excluding `pattern.avoid_when`—ideally one **Readiness A** anchor (`016`, `028`, `059`, `069`, `087`, `089`, `093`, `101`, `105`, `106`, `112`) and one flawed peer to spot traps upfront.

## Step 3: Architect Skeleton & One Semantic Token Set
Before styling individual elements:
- Pick the **layout topology** from `core/reasoning.md` and `knowledge/composition-and-layout.md`.
- Pick **one color orchestration model** from `knowledge/color-and-contrast.md` (Monochrome Stage, Tonal Pastel Inks, Polarity-Inverted Anchor, or Single-Role Semantic Accent).
- Define one shared CSS/token set (`--bg-canvas`, `--bg-surface`, `--bg-anchor`, `--ink-primary`, `--ink-secondary`, `--accent`, `--ink-on-accent`, `--border-subtle`, concentric `--radius-*`, locked `--space-gutter`).
- Decide how components connect (`system.links`): active nav <-> page title, shared metric reconciliation, primary action polarity, collapsed <-> expanded parity.

## Step 4: Build Every Required State (Not Just Default)
Consult the **Mandatory State Matrix** in `knowledge/surfaces-and-states.md` and implement:
- Active, hover, and keyboard `:focus-visible` states on every interactive control.
- Collapsed/expanded parity with tooltips and preserved badges for desktop sidebars.
- Loading, empty, error/retry, and disabled states for async views.
- Honest decline/skip (`Not now`, `X`) and step progress for modals/onboarding.
- Explicit Send/Stop controls and mutually exclusive async states for AI chat (retire zero-state orbs once messages appear).

## Step 5: Self-Audit Against the Pre-Ship Gate
Run every single check below before delivering—fix any failure immediately:

### Contrast & Accessibility Gate (`knowledge/color-and-contrast.md`)
- [ ] All primary text, buttons, nav labels, and KPIs `>= 4.5:1` (target `>= 7:1`).
- [ ] All secondary text, captions, placeholders, skip links, deltas, and table headers `>= 4.5:1` (never washed-out light grey or pastel on white).
- [ ] Bright accents (lime, mint, gold, coral, cyan) use near-black ink (`#09090B`); white text sits only on deep grounds (`<= #1F2937`, deep forest, deep navy).
- [ ] Text over photos/gradients sits on a measured dark scrim (`rgba(0,0,0,0.75+)`) or solid inset panel.
- [ ] No state or meaning is carried by color alone (`+/-`, icons, weight/fill, border, or 45° hatch).
- [ ] Primary navigation has persistent labels (or tooltips on collapsed desktop rails).

### Structure, Semantics & Anti-Slop Gate (`knowledge/anti-patterns.md`)
- [ ] Exactly ONE dominant primary action per view/card; secondary actions are visibly quieter.
- [ ] Units are inside stat values (`$50/hr`, `12 yrs`, `$24 / mo`) and numbers use `tabular-nums`.
- [ ] All visible KPI totals, percentages, chart legends, and pricing tiers reconcile mathematically.
- [ ] Control semantics match behavior (circular radios = single select; square checkboxes = multi-select; read-only fields marked clearly).
- [ ] Zero typos, zero cloned placeholder rows, zero mismatched persona names, sentence case for body copy.
- [ ] Responsive reflow works cleanly at 375px and 1440px without orientation locks or text occlusion.

## Step 6: Fix Critical Failures
Under `evaluation/concept-rubric.md`, any `CF1` (primary contrast `< 3:1`), `CF2` (indistinguishable/missing primary action), `CF3` (contradictory/misleading content), or `CF4` (unidentifiable navigation location) is a release blocker. Resolve all critical failures before finishing.

## Step 7: Log Real Adaptations
When working in a repository with write access to `dataset/learning/adaptation-log.jsonl`, append one factual JSON line (schema in `dataset/learning/README.md`) recording what pattern was adapted, what changed, and one actionable lesson.

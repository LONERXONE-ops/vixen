# Knowledge: Composition & Layout

Why peak interfaces *look* structurally effortless—and why crowded or flat interfaces fall apart. Synthesized from **104 schema v2.1 records** across 9 component families.

## 1. Visual Gravity & Focal Hierarchy

Human eyes need an unambiguous landing zone in under 500 milliseconds. Across all 11 Readiness A records, every viewport establishes a **3-step focal cascade**:
1. **Primary Anchor (1 element):** Largest type, inverted polarity, or dominant visual object (e.g., headline + artwork fan `020`, balance + dark card `059`, pitch-black Pro card `094`, lime Enterprise row `089`, modal hero preview `101`).
2. **Supporting Structure (2–4 quiet groups):** Neutral cards, uniform rows, or calm metadata spaced with generous breathing room.
3. **Single Conversion / Next Action:** One dominant button or input clearly separated in visual weight from every secondary control.

**When gravity breaks:**
- *Zero anchor (flat uniformity):* Every card shares identical white fill, identical height, and identical button weight (`088`, `097`) -> eye bounces aimlessly.
- *Competing anchors:* Two equal primary pills (`023`, `035`, `045`), four equally glowing neon borders (`093` minor flaw), or giant decorative orbs fighting chat bubbles (`075`, `080`, `084`) -> visual fatigue.

## 2. Proven Spatial Topologies by Domain

### Analytical Workspaces (Dashboards)
- **3-zone shell:** Fixed or collapsible left nav (`220–260px` expanded / `64–72px` collapsed) + top header/KPI strip (3–4 compact metrics) + 12-column modular body.
- **Polarity anchoring:** Place ONE dark or accent-filled anchor module (hero banner `049`, master-detail dock `051`, primary KPI + live timer on opposite diagonals `053`) to stabilize 6–10 light analytical panels.
- **Never waste KPI slots on stock art** (`051` desk photo, `054` data-free gold banner).

### Asymmetric Bento Grids
- **The Canonical 3x3 Topology (`1x2`, `2x1`, `1x1`, `1x1`, `2x1`, `1x1`):** Proven across `105` (85/A) and `106` (85/A). Pairs one tall anchor tile on the left with a wide horizontal story tile at top-right, balanced by compact 1x1 proof tiles and a wide bottom anchor.
- **Architectural 2x2 Grid:** Proven in `112` (82/A) for technical/developer capabilities where equal peer concepts need 1px hairline clarity and zero decorative fluff.
- **One idea per tile:** 1 concise headline + <= 2 lines of sentence-case body + 1 visual proof. Never put primary app navigation inside a bento cell (`108`).

### Pricing & Comparison Layouts
- **3-column self-serve grid** (`086`, `094`): Best when features are short scannable phrases (`3–5 words`). Elevate/invert the recommended center tier and soften sibling CTAs.
- **Stacked 2-column horizontal rows** (`089`, 84/A): Dramatically cleaner than cramped columns whenever feature descriptions are full sentences or B2B deliverables.
- **2-tier + consultation banner** (`087`, 81/A): Ideal for high-ACV agency/enterprise offers where buyers need a human escape hatch.
- **Symmetric A/B explainers** (`016` 83/A, `028` 80/A): Hold frame, scale, background, and copy identical; change **one variable at a time** so the viewer immediately grasps the thesis.

### Split-Screen Onboarding & Modals
- **40/60 Split Onboarding** (`102`, `100`): Left `~38–42%` dark/tinted brand panel holds value proposition, time estimate (`~2 minutes`), and social proof; right `~58–62%` clean white panel holds step progress (`1 of 3`), single-focus choice cards, and forward/skip controls.
- **Focused Soft-Ask Modal** (`101`, 80/A): Centered `400–480px` card over dimmed backdrop (`rgba(0,0,0,0.45)`), top visual proof strip (`45%` height), tight headline + 2-line benefit + 2-button footer (`Not now` ghost + solid primary CTA) + top-right `X`.

### Mobile Vertical Cadence
- **Fintech / Account Home** (`059`, `061`, `065`): Compact top bar -> Hero Balance -> 2–4 Primary Actions -> Card/Chart Module -> Scannable Ledger -> Fixed 4–5 Tab Bottom Nav with safe-area bottom padding.
- **Conversational AI** (`081`): Centered welcome greeting + visual orb in empty state -> **retire the orb into a 28–32px speaker avatar** once messages begin -> scrollable full-height thread -> sticky bottom composer with Send/Stop button.

## 3. Geometry Lockstep (Why Precision Feels "Expensive")

High-scoring concepts obey three quiet geometric disciplines:
1. **Concentric corner radii:** `outer_radius = inner_radius + padding` (e.g., `24px` outer card with `8px` padding wraps a `16px` inner image/panel). Mismatched radii make cards look subtly off even when users can't name why.
2. **One strict gutter scale:** Lock grid gap to a single 4px/8px step (e.g., `16px` across all bento tiles and dashboard modules). Never mix `10px`, `14px`, and `22px` gaps on the same screen.
3. **Intentional breakout vs. accidental clipping:** Overlap and breakout effects (avatars crossing card edges `014`, `028`; 3D objects breaking tile bounds `105`, `106`; merged concave active tabs `011`) add physical depth **only when they never touch or occlude text** (`036` and `043` fail when overlaps cover wordmarks/titles).

## 4. Responsive & Ergonomic Guardrails
- **Never lock device orientation** (`021` asking mobile users to rotate is a usability failure).
- **Keep mobile tab target positions fixed** across active states (`069` vs `074`'s shifting capsule width).
- **Never crop working UI at 35° showcase angles** in production (`050`, `052`, `054` hide crucial columns).
- **Keep primary buy/submit CTAs inside the visible viewport** or anchored to a sticky footer (`038`, `065`; never pushed off-screen like `092`).

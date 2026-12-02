# VIXEN Adaptation Discipline (Adapt, Never Copy)

Every VIXEN record splits its pattern into two strict buckets:
- **`must_preserve`**: The structural mechanics that make the design actually work (hierarchy, contrast polarity, state clarity, component links).
- **`free_to_vary`**: The surface styling that belongs to a specific brand (hue, typeface family, corner radius scale, icon set, photography/illustration style, copy voice).

**Copying a surface is plagiarism and usually breaks the user's brand. Preserving the mechanics while rebuilding the surface from one coherent token set is adaptation.**

## The 5-Step Adaptation Transform

### 1. Strip the Reference Surface
Never carry over a source concept's brand colors, third-party logos, mascot characters, photographic subjects, or marketing copy. Extract only:
- The layout topology (columns, spans, reading order).
- The `must_preserve` invariants.
- The `system.links` (how state in Component A drives visual feedback in Component B).

### 2. Patch Known `failure_modes` Upfront
Every VIXEN record documents its measured failures. **Fix them before building**:
- Adapting `vixen-ui-053` (Donezo forest dashboard)? Preserve its diagonal dark anchor and reconciling KPI math, **fix** its `1.81:1` yellow `In Progress` pill and add a chart legend.
- Adapting `vixen-ui-079` (Cortex light AI workspace)? Preserve its chronological sidebar and 2-tier composer, **fix** its `2.65:1` pastel lavender heading/toggles and add a visible Send button.
- Adapting `vixen-ui-103` (floating onboarding checklist + collapsed launcher pill)? Preserve the synced expanded/collapsed count state, **fix** its `2.44:1` sage badge by darkening the fill (`#2E6F58` or darker) or switching to dark ink.
- Adapting `vixen-ui-011` (merged-tab sidebar)? Preserve the active-tab-to-content fusion and collapsed parity, **fix** the `3.5:1` inactive labels on mid-green by deepening the sidebar surface and adding collapsed tooltips.

### 3. Rebuild From One Semantic Token Set (`system.shared_tokens`)
Define a single compact set of tokens for the target project—never ad-hoc hex codes per component:

```css
:root {
  /* 1. Surfaces (2-3 tonal steps max) */
  --bg-canvas: ...;
  --bg-surface: ...;
  --bg-elevated: ...;
  --bg-anchor: ...;        /* Optional polarity-inverted focal module */

  /* 2. Ink (contrast-verified >= 4.5:1 against every paired surface) */
  --ink-primary: ...;
  --ink-secondary: ...;
  --ink-on-anchor: ...;

  /* 3. Single Semantic Accent + Paired Ink */
  --accent: ...;
  --ink-on-accent: ...;    /* Near-black for bright accents; pure white ONLY for deep accents */

  /* 4. Structure (locked across the entire product) */
  --border-subtle: ...;
  --radius-sm: ...;
  --radius-md: ...;
  --radius-lg: ...;
  --space-gutter: ...;
}
```

### 4. Wire `system.links` Across Components
Verify that parts behave like one product, not pasted widgets:
- Active navigation route matches page header and breadcrumb (`070`).
- Primary action color/shape is consistent across modals, headers, and drawers—and never reused for passive decoration (`012`, `037`).
- Shared metrics reconcile across KPI cards, charts, gauges, and tables (`051`, `053`, `059`).
- Collapsed/compact states preserve exact item order and badge counts from expanded states (`068`, `103`).

### 5. Stress-Test Against Real Content
Replace short ideal strings with realistic product data:
- Long German/multi-word nav labels (does a variable-width pill shift siblings like `074`?).
- Zero items / 100+ items (empty state & scroll/pagination).
- Bright white photos under text overlays (does the gradient scrim still hold `>= 4.5:1` like `028` B?).
- Narrow mobile viewport (375px) and wide desktop (1440px) — zero horizontal overflow, zero orientation lock (`021`).

## Worked Adaptation Examples

| Target Product | Reference Records | Preserved Mechanics (`must_preserve`) | Adapted Surface (`free_to_vary`) | Patched Failures |
|---|---|---|---|---|
| **Developer API Billing Page** | `089` (horizontal rows) + `093` (quota ladder) | Stacked 2-column horizontal tier rows for dense API quotas; 1:1 scaling limits; 1 inverted highlighted tier | Neutral slate canvas + crisp 1px borders + electric amber highlight with `#09090B` ink | Added explicit `Monthly / Annually` dual labels (`089` gap) and `$` currency symbols (`093` gap) |
| **B2B Support Copilot** | `079` (2-tier composer) + `081` (orb retirement) + `084` (follow-up chips) | Chronological sidebar; welcome screen retires visual motif into tiny avatar once chat begins; explicit `Thinking...` + follow-up chips | Warm stone light mode + deep teal `#0F766E` primary accent with white ink (`5.4:1`) | Replaced `2.65:1` pastel lavender (`079`), added explicit Send/Stop button, removed conflicting voice state (`084`) |
| **Creator Coaching Marketplace Card** | `028` (scrim + unit-in-value stats) + `014` (aura + 1 dominant CTA) | Unit-in-value stats (`$120/session`, `4.9 ★`, `8 yrs`); single dominant `Book session` CTA; measured dark bottom scrim on photo skin | Serif display name + muted warm cream card surface + bookmark icon in CTA row | Verified bio contrast `>= 6:1`, added hover/focus/saved states |

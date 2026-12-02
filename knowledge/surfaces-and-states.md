# Knowledge: Surfaces, Materials & Interaction States

Synthesized from **104 scored VIXEN records**. Surface treatment sets mood; state completeness determines whether the interface actually works in production.

## 1. The Surface & Elevation Ladder

Choose the lightest material technique that creates crisp figure-ground separation:

| Tier | Technique | Effort | Best For | Proven Records |
|---|---|---|---:|---|
| **1. Tonal Step + 1px Hairline** | Subtle surface step (`#F8FAFC` canvas -> `#FFFFFF` card) + crisp `1px solid` hairline border (`rgba(0,0,0,0.08)` light / `rgba(255,255,255,0.10)` dark) | Low | Dashboards, tables, developer bentos, pricing, forms | `053`, `089`, `101`, `112` |
| **2. Soft Diffuse Elevation** | Layered multi-stop soft shadow (`0 1px 2px`, `0 8px 24px`) on clean neutral cards or nested white-in-grey trays | Low | Modals, floating nav bars, B2B pricing cards, cards | `012`, `020`, `087`, `088`, `102` |
| **3. Tinted / Polarity Surface** | Saturated brand or inverted dark surface paired with verified high-contrast ink | Low | Focal KPI anchor, recommended tier, hero cards | `050`, `059`, `089`, `094`, `106` |
| **4. Frosted Glass & Progressive Blur** | `backdrop-filter: blur(16–32px)` + translucent tint + 1px light edge highlight + **fallback opaque scrim** | Medium–High | Overlays on controlled wallpapers, floating desktop rails, full-bleed photo cards | `001`, `010`, `011`, `019`, `028`, `068` |

### Rules for Glass, Blur & Glow
- **Never apply `backdrop-filter` over unpredictable bright photography without a dark gradient scrim** (`019` B drops to `2.7:1`; `028` B clears `11:1` with a scrim).
- **Always define a visible container boundary:** A strip matching the page background (`013`) or a white floating bottom bar on a white screen without border/shadow (`069` minor note) dissolves visually.
- **Confine glows to ONE semantic role** (active indicator or primary action, `010`, `012`); competing multi-color glows turn dark UIs into visual noise (`075`, `080`).

## 2. Non-Color Semantic Cues

Because ~8% of male users have color-vision deficiency and rubric v1.1 penalizes color-only signaling (`cue: false`), pair color with structural cues:
- **Diagonal 45° hatching** for pending, projected, inactive, or comparison chart bars (`048`, `049`, `053`) — always include a chart legend explaining the hatch!
- **Filled vs. outlined icon swap + dot/pill/edge-bar** for active navigation (`012`, `068`, `069`, `070`).
- **Solid filled CTA vs. ghost/outlined CTA** for primary vs. secondary hierarchy (`086`, `089`, `094`, `101`).
- **Explicit prefix/icon cues:** `+/-` signs on currency (`059`), checkmark vs. ringed number vs. muted number on onboarding checklists (`103`), distinct badge weights for urgency tiers (never identical neutral pills for `Urgent` vs `Routine` as in `050`).

## 3. The Mandatory State Matrix

**Missing states are the #1 usability deduction across the entire 104-record dataset (mean Usability 3.23/5).** Static concepts almost always show only the default state. Every production component built with VIXEN must explicitly design and implement its required state matrix:

| Component Type | Required States Before Shipping | Reference Lessons |
|---|---|---|
| **Navigation (Sidebar / Rail)** | Active route (2+ cues), Inactive (`>= 4.5:1`), Hover, Keyboard `:focus-visible`, **Collapsed rail with preserved badges & focus/hover tooltips** | `011`, `068`, `070`, avoid `071` (CF4) & `073` (no collapsed view) |
| **Mobile Tab Bar** | Active (all N tabs including outer edges), Inactive (labeled), Press feedback, Safe-area bottom clearance | `069` (5-state matrix, A), avoid `074` (width shift) |
| **Buttons & CTAs** | Default, Hover, Active/Pressed, Keyboard `:focus-visible`, Loading/Pending, Disabled (clearly visually distinct from clickable—avoid `099`) | `099`, `012` |
| **Forms, Auth & Settings** | Default (external label), Focus ring + caret (`099`), Filled, Read-only/Locked (`096`), Validation error (inline message + icon, not red border alone), Saving/Saved | `018`, `095`, `096`, `099` |
| **Dashboards & Async Data** | Loaded, **In-grid loading skeleton** (`010`, `017`), Empty state with action, Error/Retry state, Hover chart tooltip (`049`), Open row action popover (`056`) | `017`, `049`, `056` |
| **AI Chat Interfaces** | Zero-state welcome (orb visible), **Active thread (orb retired to small avatar, `081`)**, Idle composer (explicit **Send** button), Thinking/Streaming (`Stop` + status, `080`), Voice listening (mutually exclusive from idle—avoid `075`, `084`), Error/Retry | `079`, `080`, `081`, `084` |
| **Modals & Onboarding** | Open (focus-trapped over dimmed backdrop), Step progress (`1 of 3`), Honest decline/skip (`Not now`, `X`), **Collapsed launcher pill with synced count** (`103`), Completed state | `101`, `102`, `103` |
| **Cards & E-commerce** | Default, Hover/Focus, Favorited/Bookmarked (distinct active icon), Out-of-stock/Unavailable, Sticky buy bar on scroll (`038`) | `028`, `038`, `092` |

## 4. Motion & Reduced-Motion Discipline
- Motion should clarify **spatial continuity**: expanding/collapsing a sidebar width (`011`, `068`), retiring an empty-state orb into a compact avatar (`081`), sliding a bottom-bar notch (`069`), or collapsing an onboarding card into its launcher pill (`103`).
- Always respect `@media (prefers-reduced-motion: reduce)` by replacing travel/magnification transforms (`013`) with clean opacity/crossfade transitions.

# Knowledge: Color & Contrast

Derived from **104 pixel-measured concept records** (`vixen-ui-010`–`113`, rubric v1.1).

## Empirical Baseline
- **Accessibility is the lowest-scoring dimension in UI design (mean 2.83/5 vs Visual 3.91/5).**
- **59 of 104 records (56.7%)** contain at least one primary or secondary text element measuring below `3.0:1` conservatively.
- **28 of 104 records (26.9%)** trigger critical failures—mostly **CF1** (primary label `< 3.0:1` best estimate).

## The Four Proven Color Orchestration Systems

Every Readiness A record in VIXEN uses one of these four disciplined palettes—never arbitrary multi-hue gradients:

### 1. The Monochrome Stage (for colorful assets & logos)
- **Records:** `vixen-ui-105` (85/A), `vixen-ui-112` (82/A), `vixen-ui-020` (75/B), `vixen-ui-056` (71/B).
- **Mechanics:** Use neutral off-white/light-grey surfaces (`#FFFFFF`, `#F4F4F5`, `#FAFAFA`) with hairline borders (`#E4E4E7`) and near-black ink (`#09090B` / `#18181B`, **15–19:1**). Let product photography, 3D renders, or multi-color third-party logos supply 100% of the chroma.
- **When to use:** Marketplaces, developer platforms with ecosystem logos, editorial showcases, high-density productivity tools.

### 2. Tonal Pastel Inks (for warm, expressive, playful UI)
- **Records:** `vixen-ui-106` (85/A), `vixen-ui-014` (78/B), `vixen-ui-070` (76/B).
- **Mechanics:** Pair low-saturation pastel surface tints (soft lavender, mint, peach, butter) with **deep same-hue dark ink** (deep plum, forest green, espresso) rather than white text or washed-out grey.
- **Measured result:** `vixen-ui-106` achieves **5.30–8.19:1** across six pastel cards while keeping a warm, cohesive emotional tone.

### 3. Polarity-Inverted Anchors (for analytical depth & conversion)
- **Records:** `vixen-ui-059` (88/A), `vixen-ui-089` (84/A), `vixen-ui-093` (84/A), `vixen-ui-053` (78/B), `vixen-ui-051` (74/B), `vixen-ui-055` (69/B).
- **Mechanics:** Pair a calm neutral ground with 1–2 polarity-inverted focal modules (e.g., deep forest `#032C23` + acid lime `#BEF264` in `089`; warm cream + deep forest in `059`; near-black Pro card inside light pricing in `094`; pure white focal revenue card inside dark admin in `055`).
- **Rule:** Restrict inversion to the **primary focal element** (recommended plan, top KPI, active detail dock). Inverting more than ~20% of the viewport destroys the anchor effect.

### 4. Single-Role Semantic Accent
- **Records:** `vixen-ui-011` (78/B), `vixen-ui-012` (70/B), `vixen-ui-037` (69/B), `vixen-ui-069` (80/A).
- **Mechanics:** Reserve ONE chromatic accent exclusively for interactive intent (primary action + active selection). Keep everything else neutral. If an element is not clickable or active, it does not receive the accent.

## Hard-Measured Contrast Laws (What Passes vs. What Fails)

### Law 1: Dark Ink on Bright Accents Crushes White on Mid-Tones
The dataset exposes a stark split between ink pairings on saturated surfaces:

| Pairing | Measured Examples | Contrast Range | Verdict |
|---|---|---:|---|
| **Near-black ink (`#09090B`) on lime / mint / gold / neon / coral** | `050`, `052`, `057`, `058`, `059`, `065`, `089`, `093` | **7.2:1 – 18.0:1** | **Reliable PASS** |
| **Pure white (`#FFFFFF`) on deep forest / navy / charcoal** | `053`, `069`, `089`, `101`, `105` | **8.0:1 – 20.7:1** | **Reliable PASS** |
| **White on mid-orange / coral / amber** | `017` (2.8:1), `021`, `036`, `048` (3.07:1), `082` (2.81:1), `090` (2.69:1) | **2.2:1 – 3.1:1** | **FAILS / CF1** |
| **White on sky-blue / periwinkle / bright violet / lavender** | `049` (3.08:1), `062` (2.14:1), `079` (2.65:1), `081` (2.84:1), `086` (3.63:1), `091` (3.33:1), `098` (3.63:1) | **2.1:1 – 3.9:1** | **FAILS AA / CF1** |
| **White on muted teal / sage / emerald** | `060` (1.88:1), `066` (4.33:1), `103` (2.44:1), `110` (2.07:1) | **1.9:1 – 4.3:1** | **FAILS / Near-threshold** |
| **Yellow / bright gold / green / salmon text on light/pastel** | `053` (1.81:1), `104` (2.00:1), `107` (3.01:1), `109` (1.92:1) | **1.8:1 – 3.0:1** | **FAILS / CF1** |

**Rule:** Never put white text on orange, cyan, periwinkle, pastel lavender, sage, or bright green. Either flip the ink to `#09090B` (near-black) OR darken the fill until contrast clears `>= 4.8:1` (giving a 0.3 safety margin above WCAG AA 4.5:1).

### Law 2: Beware the Light-Pastel vs. Dark-Glow Inversion
Across AI interfaces (`075`–`084`) and onboarding/pricing (`086`, `095`, `098`, `102`), minimalist light-mode UIs actually fail contrast **more frequently** than dark-mode UIs because designers pick washed-out light greys (`#A1A1AA` on `#FFFFFF` = 2.5:1) and pastel lavender links/greetings (`2.5–2.8:1`) to feel "airy".
- **Light-mode secondary ink floor:** `#52525B` or darker on `#FFFFFF` (`>= 7.5:1`), never lighter than `#6B7280` (`4.8:1`).
- **Dark-mode secondary ink floor:** `#A1A1AA` or lighter on `#18181B` (`>= 6.8:1`), never dark charcoal-on-charcoal (`055`: 1.86:1).
- **Dark-mode destructive red floor:** `#F87171` on `#0F172A` (`>= 6.2:1`), never saturated mid-red `#DC2626` on dark slate (`073`: 2.47–2.81:1).

### Law 3: Text Over Photos & Gradients Requires a Scrim or Solid Panel
Five of six full-bleed gradient/photo profile cards (`015`, `019`, `023`, `027`, `030`) dropped below `3.5:1` on secondary lines. The sole Readiness A full-bleed photo card (`028` B) applies a bottom dark linear scrim (`transparent` -> `rgba(0,0,0,0.82)`), holding every text line at **>= 11:1**.
- Always place a `>= 65%` dark gradient scrim directly behind text over variable photography, OR isolate text inside a solid elevated card (`014`).
- Never rely on `backdrop-filter: blur()` alone—blurring a bright or mid-grey photo (`019` B) still drops white text to `2.7:1`.

## Token Contrast Floors (Pre-Ship Gate)
- **Primary text (headings, nav labels, buttons, KPIs, form labels):** `>= 4.5:1` (target `>= 7.0:1`).
- **Secondary text (captions, timestamps, muted nav, placeholders, skip links, deltas):** `>= 4.5:1` for small text (`< 18px`), minimum `>= 3.0:1` only for large/decorative elements.
- **Non-text UI icons, borders of inputs, checkmarks, active dots:** `>= 3.0:1`.
- **Non-color state cue:** Every state (active, error, positive/negative delta, selected) must use at least one channel besides hue (weight, fill/border, icon, `+/-` sign, or diagonal hatch).

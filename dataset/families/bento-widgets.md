# Family: Bento Grid & Modular Widgets

Status: **synthesized from 12 scored records** (`vixen-ui-039`, `040`, `104`–`113`). Covers marketing feature bentos, SaaS product showcases, dark OS widget boards, fitness/expense telemetry grids, and editorial storytelling grids.

## Records in the family

| ID | Polarity | Core Strategy | Final | Access. | Ready | Critical |
|---|---|---|---|---|---|---|
| `vixen-ui-039` | dark | Anime/manga art-led bento panels with inverse corners | 63.0 | 2 | B | - |
| `vixen-ui-040` | light | Second Mac dock with live micro-widgets on landscape (`CoolDock`) | 71.0 | 4 | B | - |
| `vixen-ui-104` | dark | Dark-indigo SaaS KPI/feature bento with diagonal violet anchors (`Nue`) | 69.0 | 3 | B | - |
| `vixen-ui-105` | light | Monochrome grey + orange 3D streetwear storytelling 3x3 bento | 85.0 | 5 | **A** | - |
| `vixen-ui-106` | light | Six-pastel tonal-ink gifting app 3x3 bento with intentional breakout (`Givingli`) | 85.0 | 5 | **A** | - |
| `vixen-ui-107` | light | Mixed agency portfolio pink/black bento (`Cubo`) | 56.0 | 4 | C | - |
| `vixen-ui-108` | light | Lime-accent expense dashboard bento with bottom-left nav tile | 65.0 | 4 | B | - |
| `vixen-ui-109` | light | Retro-tech editorial white bento cards with tilted hardware photos | 65.0 | 1 | B | CF1 |
| `vixen-ui-110` | dark | Dark iOS-style multi-widget telemetry board | 61.0 | 3 | B | CF3 |
| `vixen-ui-111` | light | Sage/pine-teal & tennis-lime fitness analytics bento (`Highpo`) | 74.0 | 3 | B | - |
| `vixen-ui-112` | light | Hairline 2x2 developer feature bento with ecosystem logos (`WebContainers`) | 82.0 | 5 | **A** | - |
| `vixen-ui-113` | mixed | Purple 3D-illustration e-commerce 3x3 bento template | 66.0 | 4 | B | - |

## Structural Invariants
- **Uniform outer rhythm + asymmetric inner spans:** Peak bentos lock a single strict gutter (12–20px) and outer corner radius across all tiles, then create visual interest through controlled span ratios—most famously the **canonical 3x3 asymmetric topology (`1x2`, `2x1`, `1x1`, `1x1`, `2x1`, `1x1`)** seen verbatim in `105`, `106`, and `113`, or a disciplined 2x2 architectural grid (`112`).
- **One idea per tile:** Every high-scoring tile communicates a single headline + 1–2 line explanation + one concrete visual proof (mini UI crop, KPI, hardware object, or logo cluster).
- **Three proven color-orchestration models:**
  1. *Monochrome neutral stage* (`105` **85/A**, `112` **82/A**): soft grey `#F4F4F5` or 1px hairline white cards let colorful 3D product renders or 18+ multi-color ecosystem logos provide all chroma with zero visual noise.
  2. *Tonal pastel inks* (`106` **85/A**): pastel tile backgrounds paired with **deep tonal dark ink of the same hue** (e.g., deep plum on soft lavender, deep forest on soft mint) achieve **5.30–8.19:1** contrast while looking joyful and unified.
  3. *Diagonal two-polarity / art-derived blocking* (`104`, `111`, `039`): placing dark or saturated anchor tiles on opposite diagonals stabilizes dense grids and lifts accent chroma directly from hero photography (tennis-ball lime in `111`).

## What the Measurements Show
1. **The grid skeleton alone never makes a design peak.** `105` (85/A), `106` (85/A), and `113` (66/B) share the exact same 3x3 span layout. What elevates `105` and `106` to Readiness A is disciplined art direction, sentence-case editorial copy, clean cropped overflow, and zero stray template chrome—whereas `113` drops to B due to Title-Case body sentences, literal `Bento Grid Layout` title, and sloppy corner artifacts.
2. **Bento contrast traps are surgical and predictable:**
   - Bright yellow/gold links on white (`109` `Know more` `#EAB308` on `#FFFFFF` = **1.92:1**, CF1).
   - Bright green or salmon growth deltas on tinted pastel cards (`104` `+10%` on lavender = **2.00:1**; `107` `+40%` = **3.01:1**).
   - White text on mint pills (`110` `-4H` = **2.07:1**) and pale grey stats on white/lime (`111` **1.72–2.04:1**).
3. **"Bento-itis" breaks information architecture and data sanity:**
   - Never trap primary app navigation inside a bottom-left bento tile (`108`).
   - Never mash unrelated genres (agency KPIs + font specimen + portfolio + brand mark) into one incoherent showcase (`107`, Readiness C).
   - Never clone widget templates without auditing units and dates (`110`, CF3: `Time left: 18.4 km/h`, `Duree: 134kcal`, `LHR -> LHR`; `111` repeats `12` across every chart tick; `040` repeats `Thu / 30°` three times).

## Validated Defaults for Bento Grids & Widgets
- **Lock one gutter, one corner-radius token, and one padding scale** across every tile; let tile spans (`1x2`, `2x1`) and content density create rhythm.
- **Choose ONE of the three proven color strategies** (monochrome stage for colorful assets; tonal dark inks on pastels; diagonal polarity anchoring)—never combine random gradients with white text.
- **Keep every tile to one job:** 1 headline, <= 2 lines of sentence-case copy, 1 visual proof. Never hide primary app navigation in a bento cell.
- **Verify small badges, deltas, and inline links (`>= 4.5:1`)**: replace bright gold/lime/mint text on light surfaces with deep tonal shades.
- **Audit responsive collapse:** Asymmetric 3x3 desktop grids must restack gracefully into 2-column tablet and 1-column mobile cards without clipping breakout illustrations.

## Build Notes
- Effort is **Low to Medium**: CSS Grid (`grid-template-columns: repeat(3, 1fr)`, explicit `grid-column`/`grid-row` spans with responsive `@media` overrides), `overflow: hidden` (or deliberate negative-margin breakouts with safe text padding), and lightweight CSS custom properties for tonal pastel pairs.

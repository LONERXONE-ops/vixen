# Family: Pricing & E-commerce

Status: **synthesized from 12 scored records** (`vixen-ui-038`, `043`, `085`–`094`). Covers SaaS tier grids, horizontal B2B pricing rows, mobile subscription paywalls, agency retainers, and full-length e-commerce product detail pages (PDPs) and category grids.

## Records in the family

| ID | Polarity | Archetype | Final | Access. | Ready | Critical |
|---|---|---|---|---|---|---|
| `vixen-ui-038` | light | Swimwear mobile shopping home & category grid with sticky cart bar | 65.0 | 1 | B | CF1 |
| `vixen-ui-043` | mixed | Character-colored card fan game store (low res) | 59.0 | 1 | C | CF1 |
| `vixen-ui-085` | light | A/B single-variable pricing header test (flat grey vs coral-violet mesh) | 69.0 | 5 | B | - |
| `vixen-ui-086` | light | 3-tier SaaS pricing with lavender-framed center Pro card | 63.0 | 2 | B | - |
| `vixen-ui-087` | light | 2-tier AI agency pricing + iridescent human consultation banner | 81.0 | 3 | **A** | - |
| `vixen-ui-088` | light | 3-tier AI recruiting pricing cards in dual-layer white trays (`@mubixdesign`) | 67.0 | 3 | B | - |
| `vixen-ui-089` | light* | Horizontal stacked renewable-energy rows on forest canvas + lime Enterprise | 84.0 | 5 | **A** | - |
| `vixen-ui-090` | light | Full-length wireless headphones Shopify PDP (`AEROFLOW`) | 57.0 | 1 | C | CF1?, CF3 |
| `vixen-ui-091` | light | 3-tier SaaS pricing with elevated periwinkle Pro breakout card | 56.0 | 2 | C | CF3 |
| `vixen-ui-092` | light | Mobile subscription paywall (3 cards + Free/Basic matrix) | 55.0 | 2 | C | CF2, CF3 |
| `vixen-ui-093` | dark | 4-tier dark pricing grid with neon borders & bleeding price tabs | 84.0 | 5 | **A** | - |
| `vixen-ui-094` | light | Monochrome 3-tier SaaS pricing with elevated pitch-black Pro card | 64.0 | 5 | B | - |

## Structural Invariants
- **Clear visual anchor for the recommended tier:** Peak pricing layouts highlight one target tier via **multi-channel elevation**—polarity inversion (`094` black card, `089` lime Enterprise card), tinted outer frame + badge + solid CTA (`086`), or taller elevated card (`091`).
- **Billing cadence control paired with savings signal:** Monthly/Annual segmented toggle with an explicit discount badge (`Save 20%` in `093`, `SAVE 10%` in `087`), kept legible in both active and inactive states.
- **Scannable feature ladder:** Cumulative feature progression ("Everything in Starter, plus...") or parallel 1:1 quantitative quotas across tiers (`087`, `093`) rather than random bullets.

## What the Measurements Show
1. **Visual craft routinely outpaces pricing logic & copy hygiene.** Six of ten Batch 05 concepts scored 4 on Visual Quality yet dropped to B/C because of placeholder/broken logic: identical features across `$80`/`$120`/`$260` tiers (`091`, CF3), Enterprise omitting Pro features (`086`), `$0` Free tier including `Custom infrastructure` (`094`), paywall matrix comparing `Free | Basic` while `Plus` is selected and omitting the Subscribe CTA (`092`, CF2+CF3), or garbled PDP copy + `$299` wall chargers (`090`, CF3).
2. **Dark ink on bright/luminous fills dominates accessibility.** Both top-scoring pricing designs (`089` at 84, `093` at 84) pair near-black or deep-forest ink with luminous lime/neon fills (**4.7–20.69:1**), whereas white text on mid-periwinkle (`086`, `091` at 3.33–3.95:1) or bright orange (`090` `ADD TO CART` at 2.69:1, CF1?) repeatedly misses WCAG AA.
3. **CTA polarity drives conversion focus:** Recommended cards work best when flanking tiers use quieter outlined or tinted CTAs (`086`, `089`, `094`). Giving every tier identical heavy black pills (`087`, `088`) or four competing neon outlines (`093`) dilutes buyer guidance.
4. **Alternative structures beat forced 3-column grids for complex offers:**
   - *Stacked 2-column horizontal rows* (`089`, **Readiness A**) prevent narrow-column wrapping on sentence-length deliverables.
   - *Two-tier + human consultation banner* (`087`, **Readiness A**) addresses high-ACV B2B purchase hesitation cleanly.

## Validated Defaults for Pricing & E-commerce
- **Anchor ONE recommended tier** using at least two cues (badge + fill/inversion + CTA weight); keep non-recommended CTAs secondary (outline or subtle tint).
- **Make tiers mathematically cumulative and comparable:** Every tier should escalate along consistent quota axes (seats, storage, API limits, support SLA), with explicit currency symbols and billing periods (`$24 / mo`).
- **Keep primary buy/subscribe CTAs permanently visible** above the fold or in a sticky mobile bar (`038`), never pushed off-screen (`092`).
- **Use dark ink on bright lime/gold/cyan accents**; darken orange/blue/periwinkle fills before placing white CTA labels on them.
- **Proofread every price, SKU, unit, and CTA label** (`Monthly`/`Annually`, `Get Started`, never `Anually` or `Started Now`).

## Build Notes
- Effort is **Low to Medium**: responsive CSS Grid (3-col desktop -> stacked mobile, or horizontal flex rows `089`), accessible segmented toggle (`role="radiogroup"` or switch with both labels visible), and clean sticky bottom CTA bar for mobile PDPs/paywalls.

# Family: Mobile Fintech & Banking App

Status: **synthesized from 10 scored records** (`vixen-ui-057`–`066`). Covers neo-bank wallets, crypto swaps, personal budgeting, stock/retail investing, and multi-screen personal finance suites.

## Records in the family

| ID | Polarity | Core Structure | Final | Access. | Ready | Critical |
|---|---|---|---|---|---|---|
| `vixen-ui-057` | mixed | Split-polarity crypto home + notched two-leg swap cards (coral/black) | 75.0 | 5 | B | - |
| `vixen-ui-058` | mixed | Dark neo-bank home & analytics + lime/lavender cards + white activity sheet | 72.0 | 4 | B | - |
| `vixen-ui-059` | light | Warm cream & forest-green 5-screen banking suite (Finora / Cedar) | 88.0 | 3 | **A** | - |
| `vixen-ui-060` | light | Pastel bento balance, activity tiles, and mixed BTC sales cards | 44.0 | 1 | C | CF1 |
| `vixen-ui-061` | light | Minimal lavender balance + 3-stat strip + clean transaction list (Vela) | 71.0 | 4 | B | - |
| `vixen-ui-062` | light | 12-screen cobalt wallet kit + dark-mode parity footer | 53.0 | 1 | C | CF1, CF3 |
| `vixen-ui-063` | light | Forest-green wallet header + long-term investment deals pair | 51.0 | 3 | C | CF3? |
| `vixen-ui-064` | dark | Monochrome obsidian balance card + circular quick actions + floating pill nav | 69.0 | 3 | B | - |
| `vixen-ui-065` | light | Mint & obsidian stock investing suite with inline InveAI + sticky Trade bar | 76.0 | 4 | B | - |
| `vixen-ui-066` | light | 8-screen emerald personal finance suite (onboarding, budget, goals, invest) | 77.0 | 2 | B | - |

## Structural Invariants
- **Balance-first vertical cadence:** Greeting/profile header -> prominent total balance (`$24,806.20`, `$367,289.00`) -> 2–4 primary money actions (`Send`, `Request`, `Transfer`, `Add Fund`, `Swap`) -> card or analytics module -> scannable transaction ledger with merchant icon, timestamp, and signed amount (`-$86.40`, `+$4,200`).
- **Tactile card anchor:** Nearly every wallet grounds trust with a stylized physical/virtual card surface (forest green `059`, obsidian `064`, neon-lime `058`, coral/black `057`) carrying masked digits (`•••• 4921`).
- **Contextual money-movement controls:** High-scoring apps anchor immediate financial context next to the action—e.g., `$25.11` Buying Power inside the sticky `Trade >` bar (`065`), or `Network fee FREE $0.00` + `Step 1 of 2` + 3-step settlement timeline (`059`).

## What the Measurements Show
1. **Cross-screen numeric & domain discipline separates Grade A (`059`, 88) from Grade C (`060`, `062`, `063`).** `059` keeps exact numbers, merchants (`Verde Market -$64.20`), and card digits (`•••• 4921`) coherent across 5 screens. Conversely, Grade C records fail on financial trust bugs: mismatched cardholders (`Arya Wijaya` vs `Bianca Cooper`) and contradictory confirmation copy (`Transfer Success` -> `top up the wallet`) in `062` (CF3); conflicting terms (`10 months` vs `20 Month`) and broken comma formatting (`$5,00`) in `063`; mixed personal wallet + merchant sales + BTC cards in `060`; inconsistent decimal/thousands punctuation (`2.04` vs `8.134`) in `057`.
2. **Dark ink on bright fintech accents crushes white-on-mid-tone fills:**
   - **Fails / borderline:** white on sky-cyan `#40BCFC` (`062`, 2.14:1, CF1), white on muted teal `#94C3C1` (`060`, 1.88:1, CF1), white on emerald `#028B61` (`066`, 4.33:1, `near_threshold`).
   - **Passes comfortably:** dark ink on coral (`057`, 7.21:1), lime (`058`, 12.5:1), warm gold (`059`, 11.22:1), and mint (`065`, 13.21:1).
3. **Icon-only bottom navigation drags accessibility down:** 4 of 10 apps (`060`, `062`, `063`, `064`) omit bottom-nav labels (capping accessibility at 3), and `063` even changes tab count from 5 icons to 4 across screens. Labeled tab bars (`058`, `059`, `061`, `066`) or an active labeled capsule (`065`) preserve orientation.
4. **High-craft scannability details:** Dimming `.00` fractional cents (`058`), providing a balance privacy eye-toggle (`066`), using tabular numerals for right-aligned ledger amounts, and notched two-leg Pay/Receive swap cards (`057`) materially improve readability and confidence.

## Validated Defaults for Mobile Fintech
- **Lead with tabular, unambiguous currency:** Right-align ledger amounts with explicit `+/-` signs and color + sign cues (never color alone); dim cents only while keeping them `>= 4.5:1`; include a balance privacy toggle.
- **Make money movement transparent:** Show fees (`FREE $0.00`), step progress (`Step 1 of 2`), buying power/available balance inside or adjacent to the CTA, and exact settlement states.
- **Use dark ink on bright brand accents** (lime, mint, gold, coral) or darken primary emerald/blue fills (`#047857` / `#1D4ED8` or darker) so white button text clears `>= 4.5:1` with margin.
- **Keep bottom navigation consistent and labeled** (4–5 fixed tabs across all top-level screens; never drop tabs between sibling views).
- **Avoid generic cold-blue SaaS templates when trust + warmth matter:** Warm cream + deep forest (`059`) or crisp monochrome + single semantic accent (`061`, `064`, `065`) outperform loud multi-pastel gradients.

## Build Notes
- Effort is **Low to Medium**: standard mobile flexbox/sheet architecture, `font-variant-numeric: tabular-nums`, masked balance state, and lightweight SVG sparklines/donut charts.
- Only notched swap cutouts (`057`) or layered glass sheets (`058`) require custom SVG paths or backdrop blur.

# Family: Navigation (Sidebars, Rails & Mobile Tab Bars)

Status: **synthesized from 12 scored records** (`vixen-ui-010`–`013`, `067`–`074`) plus 1 legacy reference (`vixen-ui-001`, schema v1.0). Covers desktop collapsible sidebars, hierarchical tree menus, vertical icon rails, macOS-style docks, and mobile bottom tab bars.

## Records in the family

| ID | Polarity | Variant | Final | Access. | Ready | Critical |
|---|---|---|---|---|---|---|
| `vixen-ui-010` | dark | Dark glass bottom tab bar + raised glowing center action + green active bar | 69.0 | 2 | B | - |
| `vixen-ui-011` | dark | Green glass sidebar where active item merges into content panel (expanded + collapsed) | 78.0 | 2 | B | - |
| `vixen-ui-012` | light/dark | Floating pill bottom bar with center `+` in smooth wave bump (icon-only) | 70.0 | 3 | B | - |
| `vixen-ui-013` | light | Magnifying hover dock website navigation (hover-only labels) | 64.0 | 3 | B | - |
| `vixen-ui-067` | light | Minimalist e-commerce sidebar with dark active pill (`StoreUI`) | 67.0 | 3 | B | - |
| `vixen-ui-068` | mixed | Dark frosted collapsible sidebar with green edge bar & folding settings dock | 72.0 | 1 | B | - |
| `vixen-ui-069` | dark | Mobile bottom bar with traveling floating-medallion notch (all 5 states) | 80.0 | 5 | **A** | - |
| `vixen-ui-070` | light | Hierarchical tree sidebar with curved elbow connectors & pastel badges | 76.0 | 2 | B | - |
| `vixen-ui-071` | dark | Dark collapsible sidebar with cobalt hover flyout (`Aceagency.Design`) | 60.0 | 3 | B | CF4 |
| `vixen-ui-072` | dark | Icon-only floating vertical pill rails (frosted lavender vs dark plum) | 63.0 | 2 | B | - |
| `vixen-ui-073` | dark/light | 12-variant SaaS sidebar kit (`Gridlines UI`) | 69.0 | 1 | B | CF1? |
| `vixen-ui-074` | light | Monochrome floating pill bottom bar with expanding dark active capsule (4 states) | 73.0 | 3 | B | - |

## Structural Invariants
- **Unambiguous active-location signaling:** Strong navigation pairs at least **two** cues for the active route—filled background + inverted text (`011`, `067`, `074`), edge bar + brightness shift (`068`), parent bolding + elevated child pill + matching page title (`070`), or notch geometry + filled icon (`010`, `069`).
- **Channel separation between action and location:** In tab bars with a central creation/transaction CTA (`010`, `012`), shape/elevation denotes the primary action while color/dot/underline denotes current location.
- **Logical grouping with hairline dividers or section labels:** Top workspace identity -> core routes -> secondary tools/plugins -> bottom utility/account footer (`001`, `067`, `068`, `073`).

## What the Measurements Show
1. **Collapsed-state parity separates real systems from static concepts.** `011` and `068` design the collapsed rail alongside the expanded panel (`068` even folds a 6-icon horizontal settings strip into a 3-icon vertical drawer + chevron). Conversely, `071` loses unread badges when collapsed, and `073` draws `Collapse menu` buttons across 4 templates without designing the collapsed state.
2. **Never mistake hover tooltips for persistent active-page state.** `071` triggers **CF4** because all 6 expanded menu labels look identical; only the hovered collapsed rail shows a blue `Case Study` flyout, leaving users unoriented when nothing is hovered.
3. **Full state-matrix design catches geometry & thumb-target flaws:**
   - `069` (**Readiness A, 80**) proves all 5 active tab states including left/right outer edges (where traveling-notch bezier curves commonly clip), maintains `>= 6.0:1` contrast, keeps persistent labels, and clears the iOS home bar.
   - `074` exposes a real ergonomic trade-off: horizontally expanding active capsules (`Home` vs `Notification`) shift neighbor icon positions on every tap, disrupting muscle memory.
4. **Five recurring navigation contrast traps:**
   - Pale uppercase section headers (`MENU`/`APPS` in `067` at **1.9:1**).
   - Dim inactive labels on dark frosted glass (`068` at **2.95–3.12:1**, `cf1_watchlist`) or mid-green glass (`011` at **3.5–3.7:1**).
   - Over-faded nested tree children (`070`, `Drafts` at **3.66–3.84:1** vs top-level 5.6:1).
   - Red destructive links on dark slate (`Delete account` in `073` at **2.47–2.81:1**, CF1?).
   - White icons over light frosted lavender glass (`072` at **2.83:1**).
5. **Icon-only & hover-only navigation is systematically penalized:** `012`, `013`, `072`, and `074` are capped at accessibility `<= 3` because discoverability relies on icon guessing or desktop hover.

## Validated Defaults for Navigation
- **Always show persistent labels on primary navigation** (or pair a collapsed desktop rail with both keyboard-focus and hover tooltips + preserved badge counts).
- **Show active state with >= 2 channels** (fill/surface inversion + weight/border/edge bar), never color alone and never hover-only.
- **Keep inactive nav labels `>= 4.5:1`** (including nested tree children and dark-glass items) and uppercase section headers `>= 3.5–4.5:1`.
- **Keep tab positions spatially stable** on mobile bottom bars (avoid variable-width active pills that shift sibling targets).
- **Use dark ink on pastel count badges** (`070`, black-on-peach/mint) and brighten destructive red inks on dark surfaces (`>= 4.5:1`, e.g., `#F87171` on `#0F172A`).
- **Always reserve safe-area clearance** above the mobile home indicator so bottom active bars (`010`) never collide with OS chrome.

## Build Notes
- Effort is **Low** for standard pill/tree sidebars (`067`, `070`, `073`), **Medium** for concave merged tabs (`011`), traveling SVG bezier notches (`069`), frosted-glass collapsible rails (`068`), or pointer-distance dock magnification (`013` — requires `prefers-reduced-motion` fallback).

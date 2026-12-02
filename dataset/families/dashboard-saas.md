# Family: SaaS Dashboard & Analytical Workspace

Status: **synthesized from 13 scored records** (`vixen-ui-017`, `037`, `042`, `047`–`056`). Covers analytics workspaces, fintech/invoice consoles, project management hubs, clinical triage queues, and creative/e-commerce admin panels.

## Records in the family

| ID | Polarity | Core Structure | Final | Access. | Ready | Critical |
|---|---|---|---|---|---|---|
| `vixen-ui-017` | dark | Left icon rail + workflow control pane + hero output + async result grid | 69.0 | 1 | B | CF1? |
| `vixen-ui-037` | light | Three-column social feed dashboard with single interactive blue | 69.0 | 1 | B | CF1 |
| `vixen-ui-042` | dark | Dark game-store dashboard with breakout featured card | 67.0 | 1 | B | CF1? |
| `vixen-ui-047` | light | Left sidebar + 3 pastel KPI cards + dual-series chart + right rail (Niond) | 56.0 | 3 | C | - |
| `vixen-ui-048` | light | Top pill nav + icon rail + bento KPI/FX wallets + recent activities (Finexy) | 63.0 | 2 | B | CF3 |
| `vixen-ui-049` | light | Dark hero banner + glass task stack + diverging productivity chart + AI card (Taski) | 66.0 | 2 | B | CF3 |
| `vixen-ui-050` | dark | Dark clinical triage queue + neon-lime focal patient snapshot (Saasify) | 64.0 | 4 | B | - |
| `vixen-ui-051` | light | Light KPI strip + notched dark master-detail invoice dock (FINNOVA) | 74.0 | 4 | B | - |
| `vixen-ui-052` | light | Dark card carousel + acid-lime & white financial bento (lumin) | 71.0 | 3 | B | - |
| `vixen-ui-053` | light | Forest-green sidebar + diagonal dark KPI/timer anchors + project bento (Donezo) | 78.0 | 3 | B | - |
| `vixen-ui-054` | mixed | Warm frosted-glass sidebar + editorial serif hero + product table (RevenueX) | 68.0 | 3 | B | - |
| `vixen-ui-055` | dark | Two-screen dark e-commerce admin (Overview + Orders) with pure-white focal inversion | 69.0 | 3 | B | - |
| `vixen-ui-056` | light | Monochrome frosted-glass productivity workspace with zero chroma (iDraft) | 71.0 | 3 | B | - |

## Structural Invariants
- **Three-zone spatial hierarchy:** Persistent navigation chrome (left rail/sidebar or top pill bar), a 3–4 unit KPI summary row at the top of the workspace, and a modular 2- or 3-column analytical body (charts, lists, tables, or master-detail inspectors).
- **Focal polarity anchoring:** High-scoring dashboards never rely on uniform flat white or flat dark boxes. They establish immediate visual gravity using a single polarity-inverted anchor: a dark hero header (`049`), dark notched master-detail dock (`051`), dark card strip (`052`), diagonal dark-emerald KPI + live timer (`053`), pure-white revenue card inside dark mode (`055`), or a single neon-lime focal tile (`050`).
- **One primary action per workspace header:** `+ Add Project` (`053`), `+ Create an Invoice` (`051`), `+ Add order` (`055`), or `Generate` (`017`).

## What the Measurements Show
1. **Cross-widget math & copy coherence is the #1 quality divider.** 7 of 10 Batch 05 dashboards failed basic data integrity: mismatched chart legends vs bar fills (`048`, CF3), greeting `"David Smith"` in the header vs `"Omar"` in the AI widget (`049`, CF3), conflicting order counts across Overview and Orders (`055`), duplicate invoice/SKU rows (`048`, `054`), and typos (`"Conversation Rate"` in `047`, `"Tus, Jun 16"` in `049`, `"Bitherday"` in `056`). `Donezo` (`053`, 78) and `FINNOVA`'s invoice line items (`051`, 74) scored highest because their numbers actually summed (`10 + 12 + 2 = 24`; `10 / 24 = 41%`).
2. **Contrast fails at two exact places:**
   - *White text on mid-saturated warm/sky accents*: orange `Generate` (`017`, ~2.8:1), orange KPI card (`048`, 2.44–3.07:1), sky-blue CTA (`049`, 3.08:1). By contrast, **dark ink on neon-lime** (`047`, `050`, `052`) consistently measures **16–18:1**.
   - *Over-muted secondary labels & status pills*: yellow `"In Progress"` pill (`053`, 1.81:1), dark-on-dark table captions (`055`, 1.86–1.93:1), unchecked monochrome goals (`056`, 2.37:1), muted table headers (`047`, 2.80:1).
3. **Diagonal 45° hatching as a non-color semantic cue:** Three dashboards (`048`, `049`, `053`) use striped hatching to distinguish pending, inactive, or comparison series without relying on hue alone—but `049` and `053` omit chart legends explaining the hatch.
4. **Status badge semantic drift:** In `050`, `Urgent`, `Routine`, and `Watch` pills share identical dark styling, stripping clinical priority of visual hierarchy.
5. **Wasted KPI real estate:** Placing stock desk photos (`051`) or empty "Explore your performance" art banners (`054`) inside top-row analytical slots lowers information utility without aiding decision-making.

## Validated Defaults for Dashboards
- **Anchor with polarity, not clutter:** Pick one primary focal module (primary KPI, active inspector, or live timer) to carry inverted contrast or the sole saturated fill; keep surrounding cards neutral with consistent 1px borders or subtle tonal steps.
- **Enforce numeric & entity reconciliation:** Every KPI total must equal the sum of its breakdown widgets; every chart series color/hatch must match its legend; every user name and table row ID must be consistent and unique.
- **Pair saturated light/bright accents with near-black ink (`>= 7:1`);** reserve white text for deep darks (`<= #1F2937` or deep forest/navy `#0F4C3A`, `#1E3A8A`).
- **Keep secondary table headers, captions, and muted status pills `>= 4.5:1`** (never light yellow on cream or dark grey on charcoal).
- **Differentiate urgency tiers by shape + weight + contrast** (e.g., solid filled critical pill vs outlined routine pill), never identical neutral chips.
- **Show workflow states in-context:** Include hover tooltips (`049`), open action popovers (`056`), async loading skeletons (`017`), and keyboard shortcuts (`⌘ F` in `053`—avoiding OS collisions like `⌘ + Space` in `054`).

## Build Notes
- Effort is **Medium**: CSS Grid 12-column responsive layout, shared surface/border/radius tokens, charting library (SVG/Canvas) with accessible pattern fills (`<pattern>` for 45° hatches), and master-detail drawer/split state management.
- Avoid 35° showcase tilts or cropped containers in production apps; ensure left sidebars collapse cleanly with tooltips on narrow viewports.

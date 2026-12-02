# Knowledge: Typography, Hierarchy & Data Integrity

Synthesized from **104 scored VIXEN records**. Typography isn't just font selection—in the dataset, **type contrast, numeral discipline, unit clarity, and copy integrity** account for more lost points than visual styling.

## 1. Hierarchy Through Scale & Weight—Not Low Opacity

A pervasive mistake across concept UIs (`047`, `055`, `056`, `067`, `070`, `079`, `102`) is attempting to create secondary hierarchy by dropping text opacity to `30–45%` (`#A1A1AA` on white or `#52525B` on charcoal). That creates `1.8:1–2.8:1` contrast failures.

**Use size, weight, tracking, and whitespace first; keep ink legible:**
- **Display / Hero Headline:** `32–56px`, semibold/bold (`600–700`), tight tracking (`-0.02em` to `-0.03em`), line-height `1.05–1.15`.
- **Section / Card Title:** `16–20px`, semibold (`600`), tight-normal tracking (`-0.01em`), line-height `1.25–1.35`.
- **Primary Body / Controls:** `14–16px`, regular/medium (`400–500`), line-height `1.45–1.55`, contrast `>= 7:1`.
- **Secondary Metadata / Captions / Table Headers:** `12–13px`, medium (`500`), contrast `>= 4.5:1` (never below `4.5:1` for small text!).
- **Uppercase Micro-Labels (`MENU`, `APPS`, `ANNUALLY`):** `11–12px`, semibold (`600`), tracking `+0.06em` to `+0.08em`, contrast `>= 4.5:1` (`067` failed at `1.9:1`; `087` failed at `1.84:1`).

## 2. Type Pairing Discipline
- **Default pairing:** One crisp geometric/neo-grotesk sans (`Inter`, `Plus Jakarta Sans`, `Geist`, `DM Sans`) across all UI chrome + tabular numerals for data (`053`, `059`, `101`, `112`).
- **Editorial pairing (when warmth or craft identity matters):** High-contrast serif display for 1–2 hero/narrative moments paired with neutral sans for all data, tables, buttons, and labels (`028`, `054`, `059`).
- **Never use handwriting or pixel display fonts for multi-line body copy** (`041` risk: pixel headings work as identity anchors; body copy must stay clean sans).
- **Sentence case everywhere in product UI:** Title-Casing full sentences (`113`) slows scanning and reads like an unedited template. Reserve Title Case only for short 1–3 word nav labels or brand names.

## 3. Numerical & Financial Formatting Laws

Measured across fintech (`057`–`066`), dashboards (`047`–`056`), pricing (`085`–`094`), and profile cards (`014`–`030`):

1. **Always put the unit inside the value:**
   - **Pass:** `$50/hr`, `$45k+ Earned`, `12 yrs`, `24 mo`, `$24 / mo` (`025`, `028`, `089`).
   - **Fail:** `$160` above `hours`, `24` above `Month` (`015`, `027`, `030`), or currency-less `24 / mo` (`093`).
2. **Use `font-variant-numeric: tabular-nums`** on every KPI, ledger column, timer, and pricing figure so digits align vertically and never jitter when live values update (`053`, `058`, `059`).
3. **Explicit signs + consistent locale punctuation:**
   - Ledger transactions carry explicit `+$4,200.00` / `-$86.40` (never relying on green/red color alone).
   - Never mix decimal dots and thousands dots (`2.04` vs `8.134` in `057`) or malformed commas (`$5,00` in `063`) or prefix/suffix currency drift (`₹3450` vs `800 ₹` in `108`).
4. **Dimming fractional cents (`$367,289.00`):** Effective for instant magnitude scanning (`058`) **only** when `.00` remains `>= 4.5:1`.

## 4. The Zero-Slop Copy & Data Integrity Checklist

Over **30% of analyzed concepts** lost points—or triggered **CF3 (misleading/contradictory content)**—on avoidable copy and data bugs (`017`, `018`, `025`, `037`, `040`, `044`, `045`, `047`, `048`, `049`, `051`, `054`, `055`, `056`, `062`, `063`, `073`, `075`, `078`, `079`, `081`, `082`, `083`, `085`, `086`, `090`, `091`, `092`, `094`, `097`, `098`, `107`, `110`, `111`).

**Before shipping ANY UI or mockup, verify all 7 checks:**
- [ ] **Math reconciles:** Sub-counts sum to KPI totals (`10 + 12 + 2 = 24` in `053`); percentages match ratios; invoice line items sum to grand total (`051`); chart y-axis matches KPI magnitude (`048` failed: `$1,050` next to a `$50k` chart).
- [ ] **Cross-widget persona & brand coherence:** User greeting, avatar profile, account sidebar, cardholder name, and AI assistant greeting refer to the SAME person and product (`049`, `062`, `079`).
- [ ] **Zero cloned rows or repeated ticks:** Every table row, notification item, chat thread, and calendar/chart axis tick has realistic unique values (no `Thu / 30°` ×3 `040`, `12` ×7 `111`, `John Smith Bruno` ×3 `082`, or 7 identical order rows `055`).
- [ ] **Pricing tiers are cumulative and logical:** Higher tiers strictly include or expand lower tiers (`086`, `091`, `094`), and Free tiers never promise enterprise infrastructure.
- [ ] **Form labels match placeholders:** `Name` input never says `Username or email` (`018`, `098`); auth copy matches auth protocol (`099`).
- [ ] **Units match their labels:** Never `Time left: 18.4 km/h` or `LHR -> LHR` (`110`), never `Client Meeting` linked to `Project Sync.pdf` (`075`).
- [ ] **Zero typos in visible UI:** Proofread every headline, button, tab, and bucket (`Rating` not `raiting`, `Annually` not `Anually`, `Get Started` not `Started Now`, `Tomorrow` not `Tommorow`, `Conversion Rate` not `Conversation Rate`, `Adobe` not `Adove`).

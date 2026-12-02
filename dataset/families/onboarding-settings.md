# Family: Onboarding, Auth & Settings

Status: **synthesized from 11 scored records** (`vixen-ui-018`, `044`, `095`–`103`). Covers split-screen onboarding wizards, activation checklists, permission/connector soft-ask modals, 2FA/OTP authentication dialogs, and account settings panels.

## Records in the family

| ID | Polarity | Archetype | Final | Access. | Ready | Critical |
|---|---|---|---|---|---|---|
| `vixen-ui-018` | dark | Dark glass settings modal (menu column + profile form) | 65.0 | 1 | B | - |
| `vixen-ui-044` | light | Onboarding pair: social proof ring + notification permission with live preview | 74.0 | 3 | B | - |
| `vixen-ui-095` | light | 2FA QR setup modal + manual key copy + 2-dot footer | 74.0 | 2 | B | - |
| `vixen-ui-096` | mixed | Tabbed `My Profile` modal on blurred dark backdrop | 67.0 | 5 | B | - |
| `vixen-ui-097` | light | 3-phase community SaaS onboarding checklist dashboard | 69.0 | 3 | B | - |
| `vixen-ui-098` | light | 6-panel light settings modal suite (Brainwave / UI8) | 68.0 | 2 | B | - |
| `vixen-ui-099` | light | Mobile 6-slot OTP verification modal + authenticator deep-link chip | 66.0 | 2 | B | - |
| `vixen-ui-100` | light | Split-screen agency intake step with copyable support sidebar (`Untitled UI`) | 74.0 | 4 | B | - |
| `vixen-ui-101` | mixed | ChatGPT Connectors in-app soft-ask modal (`Your apps, smarter chats`) | 80.0 | 5 | **A** | - |
| `vixen-ui-102` | light | Split-screen workspace onboarding with testimonial + goal cards (`Quillstone`) | 76.0 | 3 | B | - |
| `vixen-ui-103` | light | Compact floating onboarding checklist + synchronized collapsed launcher pill | 69.0 | 1 | B | CF1 |

## Structural Invariants
- **Low-friction framing:** Strong onboarding reduces cognitive anxiety upfront via a time estimate (`about 2 minutes`), explicit step progress (`1 of 3` in `102`, `25%` in `103`), reversibility copy (`You can always change this later`), and concrete visual previews of the benefit (`044`, `101`).
- **Clear escape / decline autonomy:** Trustworthy modals always pair the primary commitment action with an honest, legible exit (`Not now` + `X` in `101`, `Skip for now` + `Just exploring` in `102`, collapsed `Let's Start [3]` pill in `103`).
- **External labels on every settings field:** Both light and dark settings forms (`018`, `096`, `098`) place persistent labels above inputs rather than relying on placeholders.

## What the Measurements Show
1. **Single-token contrast slips are what hold strong B-band concepts below Readiness A.** Four otherwise well-structured designs (`095` violet CTA 4.31:1; `098` electric-blue CTA 3.63:1 + placeholders 2.02:1; `102` faint `Skip for now` 2.55:1; `103` white `'3'` on sage `#74B29B` 2.44:1 CF1) lose 4–8 points purely to pale accent/muted-grey tokens. Meanwhile `101` (**Readiness A, 80**) achieves `>= 6.76:1` across every label, body line, and close icon.
2. **Semantic control & auth accuracy breaks even in flagship UI kits:**
   - `100` uses circular radio indicators on two simultaneously checked multi-select cards (contrast with `102`'s proper single-select radio cards).
   - `099` mixes TOTP authenticator branding (`Google Authenticator` deep-link) with server-generated OTP copy (`We generated a code in your authenticator app` + `Regenerate code`).
   - `098` (light) and `018` (dark) repeat the exact same `Name` field -> `"Username or email"` placeholder mismatch and omit `X` close controls.
   - `096` places `Reset password` in the Cancel slot and gives active vs inactive tabs nearly identical ink (`16.0:1` vs `16.02:1`).
3. **Checklist action hierarchy & collapse ergonomics:** Stacking 4 identical solid primary buttons in `097` flattens priority; spotlighting only the single next uncompleted step (`103` ringed `'2'` + bold text) and pairing the expanded card with a persistent collapsed launcher pill (`Let's Start [3]`) respects user flow.
4. **2FA & OTP ergonomic wins worth preserving:** Always provide a manual copyable secret key + `Copy` button + `Need help?` link alongside QR codes (`095`), and show active digit-slot focus rings + caret + authenticator deep-link chips (`099`) without letting decorative scan glows obscure QR modules.

## Validated Defaults for Onboarding, Auth & Settings
- **Always pair a soft-ask or onboarding modal with a concrete benefit preview + honest decline (`Not now` / `Skip for now` / `X`)**, keeping secondary exit links `>= 4.5:1`.
- **Match control shape to selection semantics:** Circular radios for single-select (`102`); square checkboxes for multi-select (`100`). Never mix them.
- **Spotlight ONE active step in onboarding checklists** (solid primary CTA for the next recommended step; subtle/ghost actions for later steps) and offer a dismissible/collapsible launcher state (`103`).
- **Keep settings forms truthful:** Labels outside fields, matching placeholders, explicit read-only states for locked fields (`096`), clear `Discard`/`Cancel` vs `Save` separation, and destructive red reserved for true deletion (never `Sign Out`).
- **Verify auth mental models:** TOTP authenticators use rotating 30s codes (no `Regenerate code` button); email/SMS OTPs use `Resend code` with a cooldown timer.

## Build Notes
- Effort is **Low**: centered modal or 2-column split grid (`40/60` brand-proof vs form), accessible `aria-modal="true"` focus trap, native `<fieldset>`/`<input type="radio|checkbox">`, and OTP paste-handling across 6 inputs.

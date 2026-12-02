# Family: AI Interface & Conversational Workspace

Status: **synthesized from 11 scored records** (`vixen-ui-017`, `075`–`084`). Covers desktop AI chat workspaces, mobile AI companions/tutors, voice-first assistants, and generative tool dashboards.

## Records in the family

| ID | Polarity | Archetype | Final | Access. | Ready | Critical |
|---|---|---|---|---|---|---|
| `vixen-ui-017` | dark | Creative AI image generator workspace with content-derived orange accent | 69.0 | 1 | B | CF1? |
| `vixen-ui-075` | dark | Holographic 3-column AI OS dashboard with portrait bust & widgets | 57.0 | 5 | C | - |
| `vixen-ui-076` | light | Minimal pastel-aura text assistant card (`Verba AI`) | 67.0 | 2 | B | - |
| `vixen-ui-077` | dark | OLED mobile AI chat pair with purple/blue top glow (`Proxima A*`) | 47.0 | 2 | C | - |
| `vixen-ui-078` | light | Minimal white prompt card with warm glowing orb (`Neo AI`) | 47.0 | 1 | C | CF1, CF3 |
| `vixen-ui-079` | light | Desktop AI workspace with chronological sidebar & 2-tier composer (`Cortex`) | 66.0 | 1 | B | CF1? |
| `vixen-ui-080` | dark | Dark holographic mobile chat with rich response table & `Thinking...` (`AETHER`) | 72.0 | 5 | B | - |
| `vixen-ui-081` | light | 3-screen AI tutor flow with orb retirement, TTS audio & credit meter (`Kane AI`) | 68.0 | 1 | B | CF1? |
| `vixen-ui-082` | dark | Obsidian & amber 3-screen AI mentor directory + eclipse voice orb | 56.0 | 1 | C | CF1?, CF3 |
| `vixen-ui-083` | light | Minimalist desktop AI chat with model switcher & mode pills (`BeeBot`) | 67.0 | 2 | B | - |
| `vixen-ui-084` | dark | Monochrome-cyan dark mobile assistant with contextual follow-up chips (`Nebula`) | 64.0 | 4 | B | - |

## Structural Invariants
- **Zero-state vs. active-thread split:** Almost every AI interface begins with a centered greeting + glowing/ambient identity orb + starter prompt chips/cards, transitioning into a vertical turn-by-turn message stream anchored by a bottom prompt composer.
- **Mode-augmented composer:** Modern AI composers combine text input with tool/capability toggles (`Deep Research`, `Reasoning`, `Create Image`, `Attach file`, `Saved prompts`) plus voice/mic input (`079`, `080`, `083`).
- **Post-response utility bar:** Functional AI replies expose action controls (copy, regenerate, feedback, audio playback) and contextual next-step chips (`080`, `081`, `084`).

## What the Measurements Show
1. **The Light-Pastel vs. Dark-Glow Contrast Inversion:** Counterintuitively, dark sci-fi concepts (`075`, `080`, `084`) consistently achieved **4–5 on measured accessibility** (white/ice text on deep navy glass easily clears 6:1–19:1), whereas clean light-mode minimalist AI workspaces (`076`, `078`, `079`, `081`, `083`) repeatedly dropped to **1–2** and triggered CF1/CF1? via pastel lavender greetings (`079`, 2.54–2.65:1), white-on-lavender user bubbles (`081`, 2.84:1), pale grey `Search` pills (`078`, 1.82–1.88:1), and warm-grey headings (`076`, 3.37:1).
2. **Orb persistence chokes real conversation:** Dark-mode concepts (`075`, `080`, `084`) pin massive 30–45%-height glowing spheres or holographic heads above active chats, squeezing message readability. `Kane AI Tutor` (`081`) proves the right transition: display the orb in the empty state, then retire it to a compact speaker avatar once the thread begins.
3. **Half of AI concepts forget the Send button:** 5 of 10 Batch 05 concepts (`075`, `076`, `077`, `079`, `083`) omit a visible text submit button—showing only a microphone icon or no composer at all. `077` also breaks muscle memory by moving media icons into a bento tile on home before moving them back into the composer during chat.
4. **Impossible simultaneous state machines:** Concepts frequently display contradictory async states at the same time—`Listening...` alongside `Tap to speak` (`075`), or `NEBULA IS LISTENING` alongside 3-dot `Ready to assist` with no mic button (`084`).
5. **High-utility patterns that elevate AI workspaces:**
   - Explicit `Thinking...` streaming indicator + structured Markdown/table response rendering + copy/feedback row (`080`).
   - Two-tier desktop composer separating capability modes (`Deeper Research`) from utility actions (`Saved prompts`, `Attach file`) (`079`).
   - Inline TTS audio waveform playback + visible composer credit metering (`081`).
   - Contextual chevron follow-up chips anchored directly beneath AI answers (`084`).
   - Model selector (`iBeeBot 4o`) + grouped chronological thread history (`079`, `083`).

## Validated Defaults for AI Interfaces
- **Retire decorative orbs once a conversation starts:** Use ambient visual identity for the empty/welcome screen and voice-active overlay only; give active threads full vertical real estate.
- **Always include an explicit Send/Stop button in the composer** alongside voice/attach/mode controls, keeping composer control positions identical between zero-state and active chat.
- **Model mutually exclusive async states honestly:** Idle (`Send` / `Mic`), Thinking/Streaming (`Stop` + status), Listening (live waveform + `Cancel`), Error (retry action). Never show two conflicting states simultaneously.
- **Avoid pastel lavender/grey text on white:** Keep AI greetings, user chat bubbles, mode toggles, and history timestamps `>= 4.5:1` (use deep indigo/violet `#4F46E5` or dark ink on tinted lavender surfaces instead of white-on-pastel).
- **Design rich response blocks, not raw text walls:** Plan for tables, code blocks, structured cards, copy/regenerate actions, and contextual follow-up chips.
- **Audit persona & history coherence:** Greeting name, account avatar, brand title, model name, and chronological sidebar headers (`Today`, `Yesterday`, `Previous 7 Days`—never `Tommorow`) must agree.

## Build Notes
- Effort is **Medium**: streaming Markdown/table renderer, auto-growing multiline composer with mode toggles, responsive collapsible thread sidebar, and lightweight CSS/Canvas ambient orb (avoid heavy WebGL shaders in chat headers that drain battery).

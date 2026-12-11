# Project Handover Guide (`psych-dossier-lab`)

This handover document summarizes the current implementation of **Psych Dossier Lab** (`機密心理檔案室`) for manual testing and follow-up collaboration (e.g., with OpenCode).

---

## 0. Submission Snapshot — 2026-12-11

- **Project status**: Ready to submit. The live GitHub Pages build and the 9-slide presentation deck have both passed final checks.
- **Live URL**: https://onliinen.github.io/psych-dossier-lab/
- **Repo state**: `main` at `2f11544` (`Polish presentation and record final pre-presentation QA`); working tree clean.
- **Project QA**: Full 6-trial live pass, consent gate, bilingual switching, 6 comparison bars, PNG download, restart reset, 0 console errors, Lighthouse Accessibility / Best Practices / SEO = 100.
- **PPT**: `psych-dossier-lab-presentation.pptx` — 9 slides, 16:9, visually checked and fact-checked; references and live-demo link corrected.
- **Remaining external deliverable**: Separate final written report (Word/PDF). It is not stored in this repo.
- **Privacy**: No personal names or student IDs in the web app or repo files; presenter name `黎兆` appears only on the PPT cover.

---

## 1. Project Overview & Constraints
- **Purpose**: Final semester psychology project — an interactive, shareable "Classified Lab Dossier" simulating 6 classic cognitive & social psychology experiments.
- **Presentation Date**: **December 15, 2026 (12/15)** *(corrected from the older 11/03 / Nov 2 reference in the prompt)*.
- **Zero-API Static Architecture**: Pure vanilla **HTML + CSS + JavaScript**. No backend, no build step, no external API keys, and 100% playable by a single user.
- **Bilingual**: Full `zh-TW` (Traditional Chinese) and `en` (English) support via live switching (`#lang-toggle`).
- **Privacy Rule**: Repo name (`psych-dossier-lab`) and all project files intentionally exclude personal names and student IDs.
- **Submission Status**: Website and PPT are submission-ready as of 2026-12-11.
- **Pending External Work**:
  - Final written report (Word/PDF) — separate deliverable, not included in this repo.
  - Optional: export a backup PDF of the PPT and rehearse the live demo before 2026-12-15.

---

## 2. File Map

| File | Responsibility |
| :--- | :--- |
| `index.html` | Page shell, Google Fonts, folder tab header, language toggle, `#app-view` mount point, hidden `#card-canvas` (`1080x1350`) for PNG export. |
| `styles.css` | Retro manila dossier styling, dark lab grid desk, `CONFIDENTIAL` / `DECLASSIFIED` stamps, SVG line board, peer feed, responsive layout (`<= 680px`). |
| `i18n.js` | `window.I18N` dictionary (`zh-TW` and `en`) for UI labels, intake briefing, behavioral archetypes, and PNG card text. |
| `experiments.js` | `window.EXPERIMENTS` — session randomizer (`createSessionConditions()`) and all 6 trial prompts, scoring rules, debriefing text, and academic citations. |
| `app.js` | State machine (`intro` → `trial` → `report`), timer cleanup (`clearActiveTimers()`), UI renderers for each trial, behavioral score computation, and HTML5 Canvas PNG export. |
| `README.md` | Public GitHub overview and local run instructions. |
| `preview.png` | 1200×630 social-share preview used by `og:image` / `twitter:image`. |
| `psych-dossier-lab-presentation.pptx` | 9-slide bilingual (`zh-TW` / `en`) 16:9 presentation deck styled after the classified dossier UI. |

---

## 3. State Machine & Hidden Experimental Variables (`app.js` + `experiments.js`)

### Random Conditions per Session
Initialized in `EXPERIMENTS.createSessionConditions()`:
- `framingVariant`: `'gain'` | `'loss'` (Trial 01)
- `anchorVariant`: `'low'` | `'high'` (Trial 02 — `NT$ 450 / $15` vs `NT$ 6,500 / $210`)
- `bystanderVariant`: `'alone'` | `'crowd'` (Trial 05 — `1` vs `14` active sector participants)

### Trial Flow & Key DOM IDs
1. **Intro (`screen: 'intro'`)**: `#start-btn`
2. **Trial 01 — Framing**: `.choice-btn[data-choice="sure"|"risky"]`
3. **Trial 02 — Anchoring**:
   - Step 1: `[data-dir="higher"|"lower"]`
   - Step 2: `#anchor-range` slider + `#lock-estimate`
   - Note: `responses.anchoring.langAtAnswer` records which currency scale (`zh-TW` NT$ vs `en` USD) was used at submission so debriefing normalization remains accurate even if the user toggles languages afterward.
4. **Trial 03 — Sunk Cost**: `.choice-btn[data-choice="expensive"|"enjoyable"]`
5. **Trial 04 — Asch Conformity**:
   - Staggered confederate messages (`750/1550/2350/3150ms` via `addTimeout`, roughly 800ms apart) render into `#peer-list`.
   - `.asch-opt` buttons (`A`, `B`, `C`) unlock after all 4 simulated peers post; `B` (`132px`) matches Target (`132px`), while confederates pick `C` (`168px`).
6. **Trial 05 — Bystander Effect**:
   - `12s` countdown (`addInterval`) updating `#countdown-pill`.
   - `#bystander-help` vs `#bystander-wait` (auto-logs `wait` at `12s` if timer expires).
7. **Trial 06 — Iterated Prisoner's Dilemma**:
   - 3 rounds against local `Tit-for-Tat` opponent (`SUBJECT-X`: cooperates R1, then mirrors player's prior round).
   - `.pd-move[data-move="C"|"D"]` with `450ms` simulated delay, followed by `#pd-finish`.
8. **Report (`screen: 'report'`)**:
   - Stamp flips to `DECLASSIFIED` / `已解密`.
   - Displays 2 meters (`cogScore`, `socScore`), archetype, `#download-card-btn` (Canvas PNG download), `#restart-btn`, and 6 debriefing cards.

---

## 4. Verification Already Completed
Verified locally via `python -m http.server` and on the deployed GitHub Pages site:
- Zero JS console errors or uncaught page errors across the full flow.
- Tested bilingual switching (`zh-TW` ↔ `en`) on intro, every trial, and the final report screen.
- Tested all 6 trials end-to-end, including the 12-second bystander auto-timeout path, Tit-for-Tat retaliation, debriefing rendering, and PNG card generation (`subj-2026-xxx-dossier.png`).
- Lighthouse (desktop) on the final build: **Accessibility 100 / Best Practices 100 / SEO 100**.

---

## 4b. Live Deployment (GitHub Pages)

| Item | Value |
| :--- | :--- |
| Public URL | **https://onliinen.github.io/psych-dossier-lab/** |
| GitHub repo | `https://github.com/Onliinen/psych-dossier-lab` |
| Pages source | `main` branch, `/` (root) |
| Build type | Legacy static build — no Actions workflow needed |
| Link preview image | `preview.png` (1200×630, referenced by Open Graph / Twitter tags) |

**To publish an update:** commit and push to `main`; GitHub Pages rebuilds automatically (usually under a minute). No build step, no secrets, no external API.

```bash
git add .
git commit -m "Describe your change"
git push origin main
```

`preview.png` is only used for link unfurls (LINE / Facebook / X / Slack). If the repo or custom domain changes, update the absolute URLs in the `<meta property="og:*">` and `canonical` tags in `index.html`.

---

## 4c. QA Pass — 2026-12-04

Fixes and polish applied during the pre-presentation check:

1. **Language toggle bug (fixed)** — clicking the already-active `繁中` or `EN` pill used to flip to the other language. The handler now switches to the exact pill clicked and ignores clicks on the active language (`app.js`, bottom).
2. **Prisoner's Dilemma move loss (fixed)** — switching language during the 450 ms "SUBJECT-X is thinking" window cancelled the pending move. The chosen move is now stored in `state.trialTemp.pendingMove`, re-scheduled after re-render, and guarded against double resolution.
3. **Accessibility** — corrected heading order (`h1 → h2` on intro and report), fixed the language button's accessible name, raised inactive language-pill opacity for contrast, and added an `aria-label` to the anchoring slider.
4. **SEO / sharing** — added `meta description`, canonical URL, theme color, inline SVG favicon, Open Graph + Twitter Card tags, and a 1200×630 `preview.png`.
5. **PNG download** — the temporary `<a>` element is now appended to the DOM before `click()` (better Safari/iOS compatibility) and removed afterwards.

---

## 4d. Reference Audit — 2026-12-06

All six citations in `experiments.js` were checked against the original papers and Crossref metadata:

1. **Asch (1951) corrected** — the original chapter reports **~32%** conformity across critical trials (not 37%). The commonly cited **37%** comes from Asch's larger **1956** monograph. The debrief now states both, adds the full chapter details (pp. 177–190, Carnegie Press), and notes that the original basic experiment used an 8-person group (7 confederates) while this simulation uses 4 confederates.
2. **Missing English titles added** — the English citations for Tversky & Kahneman (1974, 1981), Arkes & Blumer (1985), Darley & Latané (1968), and Asch (1951) were missing article/chapter titles; all now include them.
3. **Darley & Latané issue number** — corrected to `8(4, Pt. 1), 377–383` to match the journal's actual issue numbering.
4. **Arkes & Blumer statistic sharpened** — replaced the vague "over half" with the Experiment 1 result: **54% (33/61)** chose the less enjoyable $100 Michigan trip over the more fun $50 Wisconsin trip.
5. **Anchoring wording** — changed "average estimate" to **"median estimate"** to match Tversky & Kahneman's (1974) reported statistic (25% vs. 45%).
6. **APA reference list** — added a full reference list to `README.md`.

Verified bibliographic details:
- Tversky & Kahneman (1981), *Science*, 211(4481), 453–458 — DOI `10.1126/science.7455683`
- Tversky & Kahneman (1974), *Science*, 185(4157), 1124–1131 — DOI `10.1126/science.185.4157.1124`
- Arkes & Blumer (1985), *OBHDP*, 35(1), 124–140 — DOI `10.1016/0749-5978(85)90049-4`
- Darley & Latané (1968), *JPSP*, 8(4, Pt. 1), 377–383 — DOI `10.1037/h0025589`
- Asch (1951), in H. Guetzkow (Ed.), *Groups, leadership and men; research in human relations* (pp. 177–190), Carnegie Press
- Axelrod (1984), *The evolution of cooperation*, Basic Books

---

## 4e. Informed Consent Gate — 2026-12-06

- Added a required consent checkbox (`#consent-check`) to the intro screen.
- `#start-btn` is disabled until the box is checked; the click handler also guards against bypassing the disabled state.
- Consent state lives in `state.consentGiven`, so it survives a language switch on the intro screen.
- `restart-btn` resets consent to unchecked; no consent value is stored or transmitted.
- Added bilingual copy (`consentLabel`, `consentNote`) and `.consent-box` styling.
- Checkbox is a native input with a visible focus ring and is described by the privacy note for screen readers.

---

## 4f. Comparison Bars — 2026-12-06

- Each `debrief()` return now includes a localized `comparison` object: `caption`, `userTag`, two `bars`, and an optional `note`.
- `renderComparison()` in `app.js` draws the bars inside each debrief card and marks the user’s choice/condition/outcome with a red tag.
- The bars are conceptual comparisons, not replications. A global disclaimer under the debrief heading says the scenarios, samples, and procedures differ from the originals.
- Trial-specific safeguards:
  - Anchoring uses the original 25% vs. 45% median estimates and explicitly notes that the original figures are UN-share estimates, not stopwatch prices.
  - Asch uses the 32% critical-trial conformity rate and notes that ~75% conformed at least once; the 32% is trial-level, not participant-level.
  - Bystander splits help/no-help within the user’s assigned condition (85%/15% alone; 31%/69% crowd).
  - Prisoner’s Dilemma compares the user’s cooperation rate with Tit-for-Tat’s actual cooperation rate in that session.
- JSON/CSV response export was removed on 2026-12-06; only the PNG dossier card download remains.

### QA
- Full 6-trial flow: 6 comparison boxes rendered; PNG download button present.
- English report copy checked.
- Lighthouse on the report: Accessibility 100, Best Practices 100, SEO 100.

---

## 4g. UI Polish & Mobile QA — 2026-12-06

- **Trial 03 briefing heading (`d3fa80e`)** — extended `.briefing-box h2` in `styles.css` to `.briefing-box h2, .briefing-box h3` so Trial 03's `<h3>` backstory heading (`renderSunkCost` in `app.js`) matches the red monospace uppercase dossier heading style.
- **Mobile language toggle (`6512015`)** — added `flex-shrink: 0` to `.topbar-controls` and `white-space: nowrap` to `.lang-btn` in `styles.css` so `#lang-toggle` (`繁中 / EN`) stays on one line on narrow viewports (`390×844`) instead of wrapping `繁中` vertically.

### QA
- Full 6-trial browser run on `http://localhost:8080`: 0 console errors, 0 uncaught page errors; consent gate, language toggle, all 6 trials, 6 comparison boxes, and PNG card download (`subj-2026-842-dossier.png`) verified.
- Mobile viewport (`390×844`) re-verified after the `.lang-btn` fix: `#lang-toggle` stays single-line with no horizontal overflow.

---

## 4h. Bilingual Presentation Deck — 2026-12-06

- Created `psych-dossier-lab-presentation.pptx` (trimmed from 10 to 9 slides, 16:9 widescreen) using `python-pptx` in the project's classified manila dossier palette (`#1e1d1a` desk, `#f2e9d5` paper, `#9e2a2b` stamp red, `#2d6a4f` declassified green) with `KaiTi` typography for Chinese text.
- Full bilingual (`zh-TW` + `en`) coverage across: Cover (with `preview.png`, presenter name `黎兆`, and clickable link to `https://onliinen.github.io/psych-dossier-lab/`), Project Motivation & Design Goals, System Architecture & Research Ethics, Trials 01–06, Declassification Report & PNG Export, Reference Audit & QA, and Conclusion + Core References (full APA 7th list with DOIs remains in `README.md`; removed the live demo slide to fit presentation time; updated `FILE // REF-09` and `SLIDE 02 / 09`–`SLIDE 09 / 09`).
- Web app and repo files continue to exclude personal names and student IDs; presenter name `黎兆` appears only on the presentation cover slide as requested.

---

## 4i. Final Pre-Presentation Check — 2026-12-11

### Website
- Live URL HTTP 200; live `app.js` / `i18n.js` confirmed comparison bars and PNG export, with no JSON/CSV UI remaining.
- Full live 6-trial pass: consent gate disabled/enabled correctly; language switch mid-trial; Asch peer counter `4/4` and choices unlocked; bystander `12s` auto-timeout; PD pending move survived a language switch; 6 comparison boxes; PNG download status; restart reset consent and disabled the start button.
- 0 console errors; Lighthouse Accessibility 100 / Best Practices 100 / SEO 100.
- Mobile iframe test at `390×844` (375px effective content width): `scrollWidth === clientWidth`, no horizontal overflow, no element crossing the right edge.

### Presentation
- Corrected Asch pacing from `700ms` to `800ms` intervals to match the actual `750/1550/2350/3150ms` staggered peers.
- Corrected slide 7 metric labels to match the report: 直覺捷思牽引度 (`cogScore`) / 社會場域與群體回應度 (`socScore`); replaced the "quadrant" wording with threshold/behavioral-signal wording.
- Replaced "All 6 citations verified against Crossref DOIs" with "checked against original sources; full APA list with DOIs in README.md".
- Changed slide 9 title to 核心參考文獻 and added APA-style italics for journal/book titles; the full APA list remains in `README.md`.
- Removed the `?v=deploy` query from the cover's live-demo hyperlink.
- Re-exported all 9 slides to PNG for visual verification; no overflow or overlap.

---

## 5. Suggested Manual Checks & Possible OpenCode Tweaks
When you test the site yourself (or ask OpenCode to refine it), here are high-value things to check/customize:
1. **Scenario Tone & Relatability**: Review the wording in `experiments.js` (e.g., Trial 01 flu numbers, Trial 02 vintage stopwatch prices, Trial 03 camping vs board-game prices) to match your preferred campus vibe.
2. **Timer Pacing**:
   - Asch peer messages are staggered at `750/1550/2350/3150ms` (`renderAsch` in `app.js`), i.e., roughly 800ms apart.
   - Bystander countdown is `12s` (`app.js` line ~365).
   - Adjust if you want faster/slower pacing during live class demos.
3. **PNG Card Visual Polish**: Test `#download-card-btn` on both desktop and mobile browsers (especially Chinese font rendering inside `<canvas>` on different OSes).
4. **Mobile QR Code Demo Check**: Open the GitHub Pages URL on your phone to confirm comfortable reading and button tapping on narrow screens.

---

## 6. Local Testing Command
```bash
python -m http.server 8080
# Open http://localhost:8080
```

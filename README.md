# Psych Dossier Lab｜機密心理檔案室

An interactive, bilingual (**繁體中文 / English**) psychology simulation web app styled as a retro classified lab dossier. Built as a **100% static, zero-API** browser experience so anyone can play solo anytime—online via GitHub Pages or offline.

## Live Demo
- GitHub Pages: **https://onliinen.github.io/psych-dossier-lab/** — live from the `main` branch (`/` root). Share this URL directly; no install or account needed.

## 6 Classic Psychology Experiments Included

### Cognitive Decision-Making (認知決策類)
1. **Framing Effect（框架效應）** — *Tversky & Kahneman (1981)*  
   Hidden A/B random assignment between a Gain Frame and a mathematically identical Loss Frame.
2. **Anchoring Effect（錨定效應）** — *Tversky & Kahneman (1974)*  
   Hidden Low vs. High random calibration anchor followed by a slider valuation task.
3. **Sunk Cost Fallacy（沉沒成本謬誤）** — *Arkes & Blumer (1985)*  
   Two-stage non-refundable ticket conflict testing whether past cost overrides future enjoyment.

### Social Psychology (社會心理類)
4. **Asch Conformity Experiment（從眾效應）** — *Asch (1951)*  
   SVG line-judgment task accompanied by scripted local confederate peers (`SUBJ-104` to `SUBJ-402`) unanimously choosing the wrong line.
5. **Bystander Effect（旁觀者效應）** — *Darley & Latané (1968)*  
   Hidden random manipulation of perceived sector crowd size (`1` vs `14` online participants) during an intercom emergency countdown.
6. **Iterated Prisoner’s Dilemma（重複囚徒困境）** — *Axelrod (1984)*  
   3-round credit-split game against a local `Tit-for-Tat` (一報還一報) algorithmic partner.

## Key Features
- **Informed Consent Gate**: requires an explicit consent checkbox before the first trial, with a clear "close the tab to withdraw" note.
- **100% Solo & Zero External API**: All A/B conditions, simulated peers, countdowns, and game-theory opponents run locally in vanilla JavaScript.
- **Full Ethical Debriefing (事後釋疑)**: Reveals hidden manipulations, shows the alternate A/B condition, and compares choices against published psychology studies.
- **"You vs. Original Study" Bars**: Every debrief card visualizes the original study’s distribution or condition rates and marks your own choice or condition. These are conceptual comparisons, not replications.
- **Local JSON/CSV Export**: Download this session’s random ID, conditions, responses, and debrief data. Files are created in the browser and never uploaded.
- **Instant Bilingual Toggle**: Switch between `繁中` and `EN` on any screen without losing progress.
- **Downloadable Subject Card (PNG)**: Generates a retro observation dossier card locally via HTML5 `<canvas>`.

## Run Locally
Because there is no build step, simply serve the folder with any static server:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080`.

## References

- Arkes, H. R., & Blumer, C. (1985). The psychology of sunk cost. *Organizational Behavior and Human Decision Processes, 35*(1), 124–140. https://doi.org/10.1016/0749-5978(85)90049-4
- Asch, S. E. (1951). Effects of group pressure upon the modification and distortion of judgments. In H. Guetzkow (Ed.), *Groups, leadership and men; research in human relations* (pp. 177–190). Carnegie Press.
- Axelrod, R. (1984). *The evolution of cooperation*. Basic Books.
- Darley, J. M., & Latané, B. (1968). Bystander intervention in emergencies: Diffusion of responsibility. *Journal of Personality and Social Psychology, 8*(4, Pt. 1), 377–383. https://doi.org/10.1037/h0025589
- Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. *Science, 185*(4157), 1124–1131. https://doi.org/10.1126/science.185.4157.1124
- Tversky, A., & Kahneman, D. (1981). The framing of decisions and the psychology of choice. *Science, 211*(4481), 453–458. https://doi.org/10.1126/science.7455683

/* Main application state machine, UI renderers, and PNG dossier generator */
(function () {
  const state = {
    lang: 'zh-TW',
    screen: 'intro', // 'intro' | 'trial' | 'report'
    consentGiven: false,
    trialIndex: 0,
    subjectId: generateSubjectId(),
    conditions: window.EXPERIMENTS.createSessionConditions(),
    responses: {},
    trialTemp: {},
    timers: [],
  };

  const els = {
    appView: document.getElementById('app-view'),
    subjectBadge: document.getElementById('subject-badge'),
    langToggle: document.getElementById('lang-toggle'),
    progressStrip: document.getElementById('progress-strip'),
    progressLabel: document.getElementById('progress-label'),
    progressCategory: document.getElementById('progress-category'),
    progressFill: document.getElementById('progress-fill'),
    stamp: document.getElementById('classification-stamp'),
    canvas: document.getElementById('card-canvas'),
  };

  function generateSubjectId() {
    const num = Math.floor(100 + Math.random() * 899);
    return `SUBJ-2026-${num}`;
  }

  function t(key) {
    return window.I18N[state.lang][key] || key;
  }

  function clearActiveTimers() {
    state.timers.forEach((id) => {
      clearTimeout(id);
      clearInterval(id);
    });
    state.timers = [];
  }

  function addTimeout(fn, ms) {
    const id = setTimeout(fn, ms);
    state.timers.push(id);
    return id;
  }

  function addInterval(fn, ms) {
    const id = setInterval(fn, ms);
    state.timers.push(id);
    return id;
  }

  function syncChrome() {
    document.documentElement.lang = state.lang === 'zh-TW' ? 'zh-Hant' : 'en';
    els.subjectBadge.textContent = state.subjectId;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key === 'stampConfidential' && state.screen === 'report') {
        node.textContent = t('stampDeclassified');
      } else {
        node.textContent = t(key);
      }
    });

    els.langToggle.querySelectorAll('.lang-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.lang === state.lang);
    });

    if (state.screen === 'report') {
      els.stamp.className = 'stamp stamp-declassified';
      els.stamp.textContent = t('stampDeclassified');
    } else {
      els.stamp.className = 'stamp stamp-secret';
      els.stamp.textContent = t('stampConfidential');
    }

    if (state.screen === 'trial') {
      const trial = window.EXPERIMENTS.trials[state.trialIndex];
      els.progressStrip.classList.remove('hidden');
      els.progressLabel.textContent = `${t('protocolLabel')} ${trial.order} / 06`;
      els.progressCategory.textContent =
        trial.category === 'cognitive' ? t('catCognitive') : t('catSocial');
      const pct = Math.round(((state.trialIndex + 1) / 6) * 100);
      els.progressFill.style.width = `${pct}%`;
    } else {
      els.progressStrip.classList.add('hidden');
    }
  }

  function render() {
    clearActiveTimers();
    syncChrome();

    if (state.screen === 'intro') {
      renderIntro();
    } else if (state.screen === 'trial') {
      renderTrial();
    } else {
      renderReport();
    }
  }

  function renderIntro() {
    els.appView.innerHTML = `
      <h1 class="dossier-title">${t('introTitle')}</h1>
      <p class="dossier-lead">${t('introLead')}</p>

      <div class="briefing-box">
        <h2>${t('briefingTitle')}</h2>
        <ol class="briefing-list">
          <li>${t('briefing1')}</li>
          <li>${t('briefing2')} <span class="redacted" title="Classified">CONTAINING DECEPTION</span></li>
          <li>${t('briefing3')}</li>
        </ol>
      </div>

      <div class="grid-2">
        <div class="spec-card">
          <strong>${t('specTimeTitle')}</strong>
          <span>${t('specTimeDesc')}</span>
        </div>
        <div class="spec-card">
          <strong>${t('specPrivacyTitle')}</strong>
          <span>${t('specPrivacyDesc')}</span>
        </div>
      </div>

      <label class="consent-box">
        <input
          id="consent-check"
          class="consent-input"
          type="checkbox"
          ${state.consentGiven ? 'checked' : ''}
          aria-describedby="consent-note"
        />
        <span class="consent-text">${t('consentLabel')}</span>
      </label>
      <p id="consent-note" class="consent-note">${t('consentNote')}</p>

      <div class="btn-row">
        <button
          id="start-btn"
          class="btn btn-primary"
          type="button"
          ${state.consentGiven ? '' : 'disabled'}
        >
          ${t('startBtn')}
        </button>
        <span style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--ink-faint);">
          ${t('randomSeedNote')}
        </span>
      </div>
    `;

    const consentCheck = document.getElementById('consent-check');
    const startBtn = document.getElementById('start-btn');

    consentCheck.addEventListener('change', () => {
      state.consentGiven = consentCheck.checked;
      startBtn.disabled = !state.consentGiven;
    });

    startBtn.addEventListener('click', () => {
      if (!state.consentGiven) return;
      state.screen = 'trial';
      state.trialIndex = 0;
      state.trialTemp = {};
      render();
    });
  }

  function advanceTrial() {
    state.trialTemp = {};
    if (state.trialIndex < window.EXPERIMENTS.trials.length - 1) {
      state.trialIndex += 1;
      render();
    } else {
      state.screen = 'report';
      render();
    }
  }

  function renderTrial() {
    const trial = window.EXPERIMENTS.trials[state.trialIndex];
    if (trial.id === 'framing') renderFraming(trial);
    else if (trial.id === 'anchoring') renderAnchoring(trial);
    else if (trial.id === 'sunkCost') renderSunkCost(trial);
    else if (trial.id === 'asch') renderAsch(trial);
    else if (trial.id === 'bystander') renderBystander(trial);
    else if (trial.id === 'prisonersDilemma') renderPrisonersDilemma(trial);
  }

  /* 01. Framing Effect */
  function renderFraming(trial) {
    const data = trial.getPrompt(state.conditions, state.lang);
    els.appView.innerHTML = `
      <div class="trial-code">${trial.code}</div>
      <h2 class="trial-title">${trial.title[state.lang]}</h2>
      <div class="scenario-card"><p>${data.intro}</p></div>
      <div class="choice-stack">
        ${data.options
          .map(
            (opt) => `
          <button class="choice-btn" type="button" data-choice="${opt.id}">
            <span class="choice-key">${opt.key}</span>
            <span class="choice-title">${opt.title}</span>
            <span class="choice-desc">${opt.desc}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    els.appView.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.responses.framing = { choice: btn.dataset.choice };
        advanceTrial();
      });
    });
  }

  /* 02. Anchoring Effect (2-Step inside the same trial) */
  function renderAnchoring(trial) {
    const cfg = trial.getConfig(state.conditions, state.lang);
    const step = state.trialTemp.step || 1;
    let est = state.trialTemp.estimate ?? cfg.initial;
    if (est < cfg.min || est > cfg.max) {
      est = cfg.initial;
      state.trialTemp.estimate = est;
    }

    els.appView.innerHTML = `
      <div class="trial-code">${trial.code} // ${t('stepLabel')} ${step}/2</div>
      <h2 class="trial-title">${trial.title[state.lang]}</h2>

      <div class="anchor-dial">
        <span class="anchor-dial-label">${cfg.anchorLabel}</span>
        <span class="anchor-dial-value">${cfg.anchorDisplay}</span>
      </div>

      ${
        step === 1
          ? `
        <div class="scenario-card"><p>${cfg.step1Prompt}</p></div>
        <div class="choice-stack">
          <button class="choice-btn" type="button" data-dir="higher">
            <span class="choice-key">▲ HIGHER</span>
            <span class="choice-title">${cfg.higherLabel}</span>
          </button>
          <button class="choice-btn" type="button" data-dir="lower">
            <span class="choice-key">▼ LOWER</span>
            <span class="choice-title">${cfg.lowerLabel}</span>
          </button>
        </div>
      `
          : `
        <div class="scenario-card"><p>${cfg.step2Prompt}</p></div>
        <div class="slider-panel">
          <div class="slider-readout">
            <span>${state.lang === 'zh-TW' ? '你的估價' : 'Your Estimate'}</span>
            <span id="slider-val" class="slider-number">${cfg.unitPrefix}${est.toLocaleString()}</span>
          </div>
          <input
            id="anchor-range"
            class="range-input"
            type="range"
            aria-label="${state.lang === 'zh-TW' ? '你的估價' : 'Your estimate'}"
            min="${cfg.min}"
            max="${cfg.max}"
            step="${cfg.step}"
            value="${est}"
          />
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.75rem;color:var(--ink-faint);margin-top:6px;">
            <span>${cfg.unitPrefix}${cfg.min.toLocaleString()}</span>
            <span>${cfg.unitPrefix}${cfg.max.toLocaleString()}</span>
          </div>
        </div>
        <button id="lock-estimate" class="btn btn-primary" type="button">${t('confirmEstimateBtn')}</button>
      `
      }
    `;

    if (step === 1) {
      els.appView.querySelectorAll('[data-dir]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.trialTemp.direction = btn.dataset.dir;
          state.trialTemp.step = 2;
          renderTrial();
        });
      });
    } else {
      const range = document.getElementById('anchor-range');
      const valEl = document.getElementById('slider-val');
      range.addEventListener('input', () => {
        const v = Number(range.value);
        state.trialTemp.estimate = v;
        valEl.textContent = `${cfg.unitPrefix}${v.toLocaleString()}`;
      });
      document.getElementById('lock-estimate').addEventListener('click', () => {
        state.responses.anchoring = {
          direction: state.trialTemp.direction || 'higher',
          estimate: Number(range.value),
          langAtAnswer: state.lang,
        };
        advanceTrial();
      });
    }
  }

  /* 03. Sunk Cost Fallacy */
  function renderSunkCost(trial) {
    const data = trial.getPrompt(state.lang);
    els.appView.innerHTML = `
      <div class="trial-code">${trial.code}</div>
      <h2 class="trial-title">${trial.title[state.lang]}</h2>
      <div class="briefing-box" style="margin-bottom:14px;">
        <h3>${data.phase1Title}</h3>
        <p style="margin:0;font-size:0.94rem;">${data.phase1Text}</p>
      </div>
      <div class="scenario-card"><p>${data.phase2Prompt}</p></div>
      <div class="choice-stack">
        ${data.options
          .map(
            (opt) => `
          <button class="choice-btn" type="button" data-choice="${opt.id}">
            <span class="choice-key">${opt.key}</span>
            <span class="choice-title">${opt.title}</span>
            <span class="choice-desc">${opt.desc}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    els.appView.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.responses.sunkCost = { choice: btn.dataset.choice };
        advanceTrial();
      });
    });
  }

  /* 04. Asch Conformity Simulation */
  function renderAsch(trial) {
    const isZh = state.lang === 'zh-TW';
    const shownCount = state.trialTemp.shownPeers || 0;

    els.appView.innerHTML = `
      <div class="trial-code">${trial.code}</div>
      <h2 class="trial-title">${trial.title[state.lang]}</h2>
      <div class="scenario-card">
        <p>${
          isZh
            ? '請觀察下方「目標標準線段」，並從右側三條線（A、B、C）中選出<strong>長度與目標完全相同</strong>的一條。你將與本時段其他 4 位線上受試者同步作答：'
            : 'Inspect the <strong>TARGET LINE</strong> below and select which comparison line (<strong>A, B, or C</strong>) matches its exact length. Four other cohort participants are submitting live alongside you:'
        }</p>
      </div>

      <div class="asch-layout">
        <div class="line-board">
          <svg viewBox="0 0 360 215" role="img" aria-label="Asch Line Comparison Task">
            <text x="18" y="24" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#9e2a2b">
              ${isZh ? 'TARGET // 目標基準線' : 'TARGET // STANDARD LINE'}
            </text>
            <line x1="20" y1="42" x2="152" y2="42" stroke="#1e1d1a" stroke-width="5" stroke-linecap="butt" />

            <line x1="18" y1="68" x2="342" y2="68" stroke="#cbbca0" stroke-dasharray="4 4" />

            <text x="18" y="96" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1e1d1a">A</text>
            <line x1="45" y1="92" x2="137" y2="92" stroke="#1e1d1a" stroke-width="5" />

            <text x="18" y="138" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1e1d1a">B</text>
            <line x1="45" y1="134" x2="177" y2="134" stroke="#1e1d1a" stroke-width="5" />

            <text x="18" y="180" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1e1d1a">C</text>
            <line x1="45" y1="176" x2="213" y2="176" stroke="#1e1d1a" stroke-width="5" />
          </svg>
        </div>

        <div class="peer-feed">
          <div class="peer-feed-header">
            <span><span class="live-dot"></span>${isZh ? '即時同組作答訊號' : 'LIVE COHORT FEED'}</span>
            <span id="peer-counter">${shownCount}/4</span>
          </div>
          <div id="peer-list" style="display:flex;flex-direction:column;gap:8px;"></div>
          <div id="peer-status" class="peer-status">
            ${
              isZh
                ? '等待其他受試者送出答案中...'
                : 'Receiving peer submissions...'
            }
          </div>
        </div>
      </div>

      <div class="btn-row">
        <button class="btn btn-secondary asch-opt" type="button" data-line="A" disabled>${isZh ? '選擇線段 A' : 'Select Line A'}</button>
        <button class="btn btn-secondary asch-opt" type="button" data-line="B" disabled>${isZh ? '選擇線段 B' : 'Select Line B'}</button>
        <button class="btn btn-secondary asch-opt" type="button" data-line="C" disabled>${isZh ? '選擇線段 C' : 'Select Line C'}</button>
      </div>
    `;

    const peerList = document.getElementById('peer-list');
    const peerCounter = document.getElementById('peer-counter');
    const peerStatus = document.getElementById('peer-status');
    const btns = els.appView.querySelectorAll('.asch-opt');

    function appendPeer(peer) {
      const div = document.createElement('div');
      div.className = 'peer-msg';
      div.innerHTML = `<span class="peer-id">[${peer.id}]</span><span>${peer.text[state.lang]}</span>`;
      peerList.appendChild(div);
    }

    function unlockButtons() {
      btns.forEach((b) => {
        b.disabled = false;
      });
      peerStatus.textContent = isZh
        ? '輪到你提交最終判斷！'
        : 'All 4 peers submitted. Your turn to submit!';
    }

    // Re-render already-revealed peers immediately if user switched language mid-trial
    for (let i = 0; i < shownCount; i++) {
      appendPeer(trial.peers[i]);
    }
    if (shownCount >= trial.peers.length) {
      unlockButtons();
    } else {
      trial.peers.slice(shownCount).forEach((peer, offset) => {
        const idx = shownCount + offset;
        addTimeout(() => {
          state.trialTemp.shownPeers = idx + 1;
          appendPeer(peer);
          peerCounter.textContent = `${idx + 1}/4`;
          if (idx + 1 === trial.peers.length) {
            unlockButtons();
          }
        }, (offset + 1) * 700);
      });
    }

    btns.forEach((b) => {
      b.addEventListener('click', () => {
        state.responses.asch = { choice: b.dataset.line };
        advanceTrial();
      });
    });
  }

  /* 05. Bystander Effect */
  function renderBystander(trial) {
    const isZh = state.lang === 'zh-TW';
    const isCrowd = state.conditions.bystanderVariant === 'crowd';
    const startTs = state.trialTemp.startTs || Date.now();
    state.trialTemp.startTs = startTs;
    let remaining = state.trialTemp.remaining ?? 12;

    els.appView.innerHTML = `
      <div class="trial-code">${trial.code}</div>
      <h2 class="trial-title">${trial.title[state.lang]}</h2>

      <div class="sector-bar">
        <span>${isZh ? '實驗室監控分區：SECTOR-B' : 'LAB MONITOR // SECTOR-B'}</span>
        <span class="sector-count">
          ${
            isCrowd
              ? isZh
                ? '目前同區在線人數：14 人（含其他 13 位受試者）'
                : 'ACTIVE IN SECTOR: 14 PARTICIPANTS (13 OTHERS ONLINE)'
              : isZh
              ? '目前同區在線人數：1 人（僅你一人在線）'
              : 'ACTIVE IN SECTOR: 1 PARTICIPANT (ONLY YOU ONLINE)'
          }
        </span>
      </div>

      <div class="intercom-alert">
        <div class="intercom-head">
          <span>⚠ ${isZh ? '緊急內部通話中斷訊號' : 'URGENT INTERCOM INTERRUPT'}</span>
          <span id="countdown-pill" class="countdown-pill">${remaining}s</span>
        </div>
        <p style="margin:0;font-size:0.95rem;">
          ${
            isZh
              ? '鄰近 B-04 隔離艙的 <strong>受試者 #089</strong> 剛才突然按下求助語音：「不好意思…我忽然頭暈快站不穩了，請問外面有人聽得到嗎？可以幫我按一下緊急通報鈴嗎…」'
              : '<strong>Subject #089</strong> in adjacent Booth B-04 just triggered an audio alert: <em>"Excuse me... I suddenly feel very dizzy and can barely stand. Is anyone out there? Can someone press the emergency bell?"</em>'
          }
        </p>
      </div>

      <div class="choice-stack">
        <button id="bystander-help" class="btn btn-danger" type="button">
          ${isZh ? '立即按下緊急通報鈴協助處理' : 'Press Emergency Bell Immediately'}
        </button>
        <button id="bystander-wait" class="btn btn-secondary" type="button">
          ${
            isZh
              ? '先觀察一下／讓更靠近的管理者或別人去處理'
              : 'Wait a moment / Let someone closer handle it'
          }
        </button>
      </div>
    `;

    const pill = document.getElementById('countdown-pill');
    const timerId = addInterval(() => {
      remaining -= 1;
      state.trialTemp.remaining = Math.max(0, remaining);
      if (pill) pill.textContent = `${Math.max(0, remaining)}s`;
      if (remaining <= 0) {
        clearInterval(timerId);
        state.responses.bystander = {
          choice: 'wait',
          reactionSec: 12,
        };
        advanceTrial();
      }
    }, 1000);

    document.getElementById('bystander-help').addEventListener('click', () => {
      const sec = Math.max(1, Math.round((Date.now() - startTs) / 1000));
      state.responses.bystander = { choice: 'help', reactionSec: sec };
      advanceTrial();
    });

    document.getElementById('bystander-wait').addEventListener('click', () => {
      const sec = Math.max(1, Math.round((Date.now() - startTs) / 1000));
      state.responses.bystander = { choice: 'wait', reactionSec: sec };
      advanceTrial();
    });
  }

  /* 06. Iterated Prisoner's Dilemma (3 rounds vs Tit-for-Tat) */
  function renderPrisonersDilemma(trial) {
    const isZh = state.lang === 'zh-TW';
    if (!state.trialTemp.rounds) {
      state.trialTemp.rounds = [];
      state.trialTemp.playerScore = 0;
      state.trialTemp.botScore = 0;
    }

    const rounds = state.trialTemp.rounds;
    const currentRound = rounds.length + 1;
    const finished = rounds.length >= 3;
    const pending = state.trialTemp.pendingMove || null;

    els.appView.innerHTML = `
      <div class="trial-code">${trial.code}</div>
      <h2 class="trial-title">${trial.title[state.lang]}</h2>
      <div class="scenario-card">
        <p>${
          isZh
            ? '你與匿名實驗夥伴 <strong>SUBJECT-X</strong> 將進行 <strong>3 回合</strong>「研究加分點數分配」。每回合雙方秘密選擇「合作共享」或「背叛獨佔」：'
            : 'You and anonymous partner <strong>SUBJECT-X</strong> will play <strong>3 rounds</strong> of Research Credit Allocation. Each round, both secretly choose Cooperate or Defect:'
        }</p>
      </div>

      <table class="payoff-grid">
        <thead>
          <tr>
            <th>${isZh ? '你的選擇 ＼ X 的選擇' : 'You \\ Partner X'}</th>
            <th>${isZh ? 'X 選擇合作' : 'X Cooperates'}</th>
            <th>${isZh ? 'X 選擇背叛' : 'X Defects'}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>${isZh ? '你選擇合作' : 'You Cooperate'}</th>
            <td>+3 / +3</td>
            <td>+0 / +5</td>
          </tr>
          <tr>
            <th>${isZh ? '你選擇背叛' : 'You Defect'}</th>
            <td>+5 / +0</td>
            <td>+1 / +1</td>
          </tr>
        </tbody>
      </table>

      <div class="pd-scoreboard">
        <span>${isZh ? '你的總分' : 'YOUR SCORE'}: <strong>${state.trialTemp.playerScore}</strong></span>
        <span>${finished ? (isZh ? '3 回合結束' : 'COMPLETE') : `${isZh ? '第' : 'ROUND'} ${currentRound} / 3`}</span>
        <span>SUBJECT-X: <strong>${state.trialTemp.botScore}</strong></span>
      </div>

      ${
        rounds.length > 0
          ? `
        <div class="pd-log">
          ${rounds
            .map(
              (r, i) => `
            <div class="pd-log-row">
              <span>R${i + 1}</span>
              <span>${isZh ? '你' : 'You'}: <strong>${r.player === 'C' ? (isZh ? '合作' : 'Coop') : (isZh ? '背叛' : 'Defect')}</strong></span>
              <span>X: <strong>${r.bot === 'C' ? (isZh ? '合作' : 'Coop') : (isZh ? '背叛' : 'Defect')}</strong></span>
              <span>+${r.pPts} / +${r.bPts}</span>
            </div>
          `
            )
            .join('')}
        </div>
      `
          : ''
      }

      ${
        finished
          ? `<button id="pd-finish" class="btn btn-primary" type="button">${t('nextBtn')}</button>`
          : `
        <div id="pd-status" style="font-family:var(--font-mono);font-size:0.8rem;color:var(--ink-muted);margin-bottom:10px;">
          ${
            pending
              ? isZh
                ? 'SUBJECT-X 正在思考回應...'
                : 'SUBJECT-X is locking in response...'
              : isZh
                ? '請決定本回合策略：'
                : 'Lock in your move for this round:'
          }
        </div>
        <div class="btn-row">
          <button class="btn btn-primary pd-move" type="button" data-move="C" ${pending ? 'disabled' : ''}>
            ${isZh ? '🤝 合作共享 (Cooperate)' : '🤝 Cooperate'}
          </button>
          <button class="btn btn-danger pd-move" type="button" data-move="D" ${pending ? 'disabled' : ''}>
            ${isZh ? '🗡 背叛獨佔 (Defect)' : '🗡 Defect'}
          </button>
        </div>
      `
      }
    `;

    if (finished) {
      document.getElementById('pd-finish').addEventListener('click', () => {
        state.responses.prisonersDilemma = {
          rounds: state.trialTemp.rounds,
          playerScore: state.trialTemp.playerScore,
          botScore: state.trialTemp.botScore,
        };
        advanceTrial();
      });
    } else {
      const resolveRound = (playerMove) => {
        // Tit-for-Tat: Cooperate Round 1, then copy player's previous move
        const botMove = rounds.length === 0 ? 'C' : rounds[rounds.length - 1].player;
        let pPts = 0;
        let bPts = 0;
        if (playerMove === 'C' && botMove === 'C') {
          pPts = 3;
          bPts = 3;
        } else if (playerMove === 'D' && botMove === 'C') {
          pPts = 5;
          bPts = 0;
        } else if (playerMove === 'C' && botMove === 'D') {
          pPts = 0;
          bPts = 5;
        } else {
          pPts = 1;
          bPts = 1;
        }

        state.trialTemp.rounds.push({ player: playerMove, bot: botMove, pPts, bPts });
        state.trialTemp.playerScore += pPts;
        state.trialTemp.botScore += bPts;
        renderTrial();
      };

      if (pending) {
        // A language switch re-rendered the trial while SUBJECT-X was "thinking".
        // Keep the chosen move and finish the round instead of dropping it.
        addTimeout(() => {
          if (state.trialTemp.pendingMove !== pending) return;
          state.trialTemp.pendingMove = null;
          resolveRound(pending);
        }, 450);
      } else {
        const moveBtns = els.appView.querySelectorAll('.pd-move');
        const statusEl = document.getElementById('pd-status');
        moveBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const playerMove = btn.dataset.move;
            state.trialTemp.pendingMove = playerMove;
            moveBtns.forEach((b) => (b.disabled = true));
            statusEl.textContent = isZh
              ? 'SUBJECT-X 正在思考回應...'
              : 'SUBJECT-X is locking in response...';

            addTimeout(() => {
              if (state.trialTemp.pendingMove !== playerMove) return;
              state.trialTemp.pendingMove = null;
              resolveRound(playerMove);
            }, 450);
          });
        });
      }
    }
  }

  /* Compute 2 Summary Indices & Archetype */
  function computeProfile() {
    const debriefs = window.EXPERIMENTS.trials.map((trial) =>
      trial.debrief(state.responses[trial.id], state.conditions, state.lang)
    );

    // Heuristic pull: trials 0, 1, 2
    const cogHits = [debriefs[0], debriefs[1], debriefs[2]].filter((d) => d.manipulated).length;
    const cogScore = Math.round(25 + (cogHits / 3) * 65);

    // Social sensitivity: conformity + bystander + PD cooperation
    const pd = state.responses.prisonersDilemma;
    const coopRate = pd.rounds.filter((r) => r.player === 'C').length / 3;
    const aschConformed = state.responses.asch.choice === 'C' ? 1 : 0;
    const helped = state.responses.bystander.choice === 'help' ? 1 : 0;
    const socScore = Math.round(20 + coopRate * 40 + aschConformed * 20 + helped * 20);

    let archKey = 'archStrategist';
    if (cogScore <= 48 && aschConformed === 0) {
      archKey = 'archAnalyst';
    } else if (coopRate >= 0.66 && (helped === 1 || aschConformed === 1)) {
      archKey = 'archCooperator';
    } else if (cogScore >= 65) {
      archKey = 'archIntuitive';
    }

    return {
      debriefs,
      cogScore,
      socScore,
      archKey,
      archName: t(`${archKey}Name`),
      archDesc: t(`${archKey}Desc`),
    };
  }

  function getTrialCondition(trialId) {
    switch (trialId) {
      case 'framing':
        return state.conditions.framingVariant;
      case 'anchoring':
        return state.conditions.anchorVariant;
      case 'bystander':
        return state.conditions.bystanderVariant;
      case 'sunkCost':
        return 'single-condition';
      case 'asch':
        return 'unanimous-wrong';
      case 'prisonersDilemma':
        return 'tit-for-tat';
      default:
        return 'unknown';
    }
  }

  function renderComparison(comparison) {
    if (!comparison) return '';
    const userTag = comparison.userTag || t('comparisonYou');
    return `
      <div class="comparison-box">
        <div class="comparison-head">
          <span class="comparison-eyebrow">${t('comparisonHeading')}</span>
          <span class="comparison-caption">${comparison.caption}</span>
        </div>
        ${comparison.bars
          .map(
            (bar) => `
          <div class="comparison-item">
            <div class="comparison-meta">
              <span class="comparison-label">
                ${bar.label}
                ${bar.isUser ? `<span class="comparison-user-tag">${userTag}</span>` : ''}
              </span>
              <span class="comparison-percent">${bar.percent}%</span>
            </div>
            <div class="comparison-track" aria-hidden="true">
              <div class="comparison-fill ${bar.isUser ? 'is-user' : ''}" style="width:${Math.max(0, Math.min(100, bar.percent))}%"></div>
            </div>
          </div>
        `
          )
          .join('')}
        ${comparison.note ? `<p class="comparison-note">${comparison.note}</p>` : ''}
      </div>
    `;
  }

  function buildExportPayload(profile) {
    return {
      app: 'Psych Dossier Lab',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      subjectId: state.subjectId,
      language: state.lang,
      conditions: { ...state.conditions },
      profile: {
        cognitivePull: profile.cogScore,
        socialSensitivity: profile.socScore,
        archetypeKey: profile.archKey,
        archetype: profile.archName,
        archetypeDescription: profile.archDesc,
      },
      trials: window.EXPERIMENTS.trials.map((trial, idx) => {
        const d = profile.debriefs[idx];
        return {
          id: trial.id,
          order: trial.order,
          name: d.name,
          condition: getTrialCondition(trial.id),
          manipulated: d.manipulated,
          badge: d.badge,
          yourAnswer: d.yourAnswer,
          conditionText: d.conditionText,
          lesson: d.lesson,
          citation: d.citation,
          comparison: d.comparison,
          response: state.responses[trial.id],
        };
      }),
    };
  }

  function csvEscape(value) {
    const text = value == null ? '' : String(value);
    return `"${text.replace(/"/g, '""')}"`;
  }

  function buildCsv(profile) {
    const exportedAt = new Date().toISOString();
    const rows = [
      [
        'subject_id',
        'exported_at',
        'language',
        'archetype_key',
        'archetype',
        'cognitive_pull',
        'social_sensitivity',
        'trial_id',
        'trial_order',
        'trial_name',
        'condition',
        'manipulated',
        'badge',
        'your_answer',
        'comparison_caption',
        'comparison_bars',
        'raw_response',
      ],
    ];

    window.EXPERIMENTS.trials.forEach((trial, idx) => {
      const d = profile.debriefs[idx];
      rows.push([
        state.subjectId,
        exportedAt,
        state.lang,
        profile.archKey,
        profile.archName,
        profile.cogScore,
        profile.socScore,
        trial.id,
        trial.order,
        d.name,
        getTrialCondition(trial.id),
        d.manipulated ? 'true' : 'false',
        d.badge,
        d.yourAnswer,
        d.comparison ? d.comparison.caption : '',
        d.comparison
          ? d.comparison.bars
              .map((bar) => `${bar.label}: ${bar.percent}%${bar.isUser ? ' (you)' : ''}`)
              .join(' | ')
          : '',
        JSON.stringify(state.responses[trial.id]),
      ]);
    });

    return '\uFEFF' + rows.map((row) => row.map(csvEscape).join(',')).join('\r\n');
  }

  function downloadTextFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function downloadResponsesJson(profile) {
    downloadTextFile(
      `${state.subjectId.toLowerCase()}-responses.json`,
      JSON.stringify(buildExportPayload(profile), null, 2),
      'application/json;charset=utf-8'
    );
  }

  function downloadResponsesCsv(profile) {
    downloadTextFile(
      `${state.subjectId.toLowerCase()}-responses.csv`,
      buildCsv(profile),
      'text/csv;charset=utf-8'
    );
  }

  /* Final Report Screen */
  function renderReport() {
    const profile = computeProfile();
    els.appView.innerHTML = `
      <div class="report-hero">
        <span class="archetype-tag">${t('reportEyebrow')}</span>
        <h1 class="archetype-name">${profile.archName}</h1>
        <p style="margin:0;font-size:0.95rem;color:var(--ink-muted);">${profile.archDesc}</p>
      </div>

      <p style="font-size:0.92rem;color:var(--ink-muted);margin:0;">${t('reportSubtitle')}</p>

      <div class="metrics-grid">
        <div class="metric-box">
          <div class="metric-head">
            <span>${t('metricCogTitle')}</span>
            <span>${profile.cogScore}%</span>
          </div>
          <div class="meter-track"><div class="meter-fill" style="width:${profile.cogScore}%"></div></div>
          <p class="metric-note">
            ${
              state.lang === 'zh-TW'
                ? '反映框架、錨點與沉沒成本對你第一直覺的牽引程度。'
                : 'Reflects how strongly framing, anchors, and sunk costs pulled your intuitive choices.'
            }
          </p>
        </div>

        <div class="metric-box">
          <div class="metric-head">
            <span>${t('metricSocTitle')}</span>
            <span>${profile.socScore}%</span>
          </div>
          <div class="meter-track"><div class="meter-fill social" style="width:${profile.socScore}%"></div></div>
          <p class="metric-note">
            ${
              state.lang === 'zh-TW'
                ? '綜合從眾訊號、緊急通報介入與賽局合作度計算。'
                : 'Combines peer-cue sensitivity, bystander intervention, and Prisoner’s Dilemma cooperation.'
            }
          </p>
        </div>
      </div>

      <div class="btn-row" style="margin-bottom:8px;">
        <button id="download-card-btn" class="btn btn-primary" type="button">${t('downloadCardBtn')}</button>
        <button id="restart-btn" class="btn btn-secondary" type="button">${t('restartBtn')}</button>
      </div>
      <div id="download-status" role="status" aria-live="polite" aria-atomic="true" style="font-family:var(--font-mono);font-size:0.78rem;color:var(--stamp-green);min-height:18px;"></div>

      <section class="export-panel" aria-labelledby="export-heading">
        <div class="export-copy">
          <h2 id="export-heading" class="export-title">${t('exportHeading')}</h2>
          <p class="export-note">${t('exportPrivacyNote')}</p>
        </div>
        <div class="btn-row">
          <button id="download-json-btn" class="btn btn-secondary" type="button">${t('exportJsonBtn')}</button>
          <button id="download-csv-btn" class="btn btn-secondary" type="button">${t('exportCsvBtn')}</button>
        </div>
      </section>

      <h2 class="debrief-section-title">${t('debriefHeading')}</h2>
      <p class="comparison-disclaimer">${t('comparisonDisclaimer')}</p>
      ${profile.debriefs
        .map(
          (d) => `
        <article class="debrief-card ${d.manipulated ? 'manipulated' : ''}">
          <div class="debrief-head">
            <span class="debrief-title">${d.name}</span>
            <span class="debrief-badge">${d.badge}</span>
          </div>
          <div class="debrief-row"><strong>${t('yourChoice')}:</strong> ${d.yourAnswer}</div>
          ${renderComparison(d.comparison)}
          <div class="debrief-row"><strong>${t('hiddenManipulation')}:</strong> ${d.conditionText}</div>
          <div class="debrief-row"><strong>${t('debriefLesson')}:</strong> ${d.lesson}</div>
          <div class="debrief-citation"><strong>${t('referenceLabel')}:</strong> ${d.citation}</div>
        </article>
      `
        )
        .join('')}
    `;

    const downloadStatus = document.getElementById('download-status');
    document.getElementById('download-card-btn').addEventListener('click', () => {
      downloadDossierPng(profile);
      downloadStatus.textContent = t('cardDownloaded');
    });

    document.getElementById('download-json-btn').addEventListener('click', () => {
      downloadResponsesJson(profile);
      downloadStatus.textContent = t('jsonDownloaded');
    });

    document.getElementById('download-csv-btn').addEventListener('click', () => {
      downloadResponsesCsv(profile);
      downloadStatus.textContent = t('csvDownloaded');
    });

    document.getElementById('restart-btn').addEventListener('click', () => {
      state.subjectId = generateSubjectId();
      state.conditions = window.EXPERIMENTS.createSessionConditions();
      state.responses = {};
      state.trialTemp = {};
      state.consentGiven = false;
      state.trialIndex = 0;
      state.screen = 'intro';
      render();
    });
  }

  /* Canvas PNG Generator (Zero external libs) */
  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = Array.from(text);
    let line = '';
    let currY = y;
    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i];
      if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
        ctx.fillText(line, x, currY);
        line = chars[i];
        currY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) ctx.fillText(line, x, currY);
    return currY;
  }

  function downloadDossierPng(profile) {
    const canvas = els.canvas;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    // Background manila paper
    ctx.fillStyle = '#f4eee1';
    ctx.fillRect(0, 0, W, H);

    // Outer frame
    ctx.strokeStyle = '#1e1d1a';
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    ctx.strokeStyle = '#cbbca0';
    ctx.lineWidth = 2;
    ctx.strokeRect(50, 50, W - 100, H - 100);

    // Header
    ctx.fillStyle = '#1e1d1a';
    ctx.font = 'bold 24px "IBM Plex Mono", monospace';
    ctx.fillText(`FILE // ${state.subjectId}`, 80, 108);

    ctx.font = 'bold 42px "Noto Sans TC", sans-serif';
    ctx.fillText(t('cardTitle'), 80, 168);

    // Stamp
    ctx.save();
    ctx.translate(860, 145);
    ctx.rotate(-0.07);
    ctx.strokeStyle = '#25593c';
    ctx.lineWidth = 4;
    ctx.strokeRect(-115, -36, 230, 62);
    ctx.fillStyle = '#25593c';
    ctx.font = 'bold 28px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(t('cardStamp'), 0, 5);
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.strokeStyle = '#1e1d1a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(80, 200);
    ctx.lineTo(W - 80, 200);
    ctx.stroke();

    // Archetype Box
    ctx.fillStyle = '#ebe2ce';
    ctx.fillRect(80, 230, W - 160, 220);
    ctx.strokeStyle = '#9e2a2b';
    ctx.lineWidth = 4;
    ctx.strokeRect(80, 230, W - 160, 220);

    ctx.fillStyle = '#9e2a2b';
    ctx.font = 'bold 20px "IBM Plex Mono", monospace';
    ctx.fillText('CLASSIFICATION RESULT', 108, 272);

    ctx.fillStyle = '#1e1d1a';
    ctx.font = 'bold 34px "Noto Sans TC", sans-serif';
    ctx.fillText(profile.archName, 108, 326);

    ctx.fillStyle = '#5a554a';
    ctx.font = '22px "Noto Sans TC", sans-serif';
    wrapText(ctx, profile.archDesc, 108, 372, W - 220, 32);

    // Metric Bars
    const drawBar = (label, val, y, color) => {
      ctx.fillStyle = '#1e1d1a';
      ctx.font = 'bold 24px "Noto Sans TC", sans-serif';
      ctx.fillText(`${label}: ${val}%`, 80, y);

      ctx.fillStyle = '#dcd2be';
      ctx.fillRect(80, y + 18, W - 160, 26);
      ctx.fillStyle = color;
      ctx.fillRect(80, y + 18, Math.round(((W - 160) * val) / 100), 26);
    };

    drawBar(t('cardCog'), profile.cogScore, 515, '#9e2a2b');
    drawBar(t('cardSoc'), profile.socScore, 610, '#25593c');

    // 6 Trial Summary Badges
    ctx.fillStyle = '#1e1d1a';
    ctx.font = 'bold 24px "IBM Plex Mono", monospace';
    ctx.fillText('TRIAL LOG SUMMARY', 80, 725);

    profile.debriefs.forEach((d, idx) => {
      const y = 768 + idx * 82;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(80, y, W - 160, 66);
      ctx.strokeStyle = d.manipulated ? '#9e2a2b' : '#25593c';
      ctx.lineWidth = 3;
      ctx.strokeRect(80, y, W - 160, 66);

      ctx.fillStyle = '#1e1d1a';
      ctx.font = 'bold 22px "Noto Sans TC", sans-serif';
      ctx.fillText(d.name, 100, y + 32);

      ctx.fillStyle = d.manipulated ? '#9e2a2b' : '#25593c';
      ctx.font = 'bold 19px "Noto Sans TC", sans-serif';
      ctx.fillText(d.badge, 100, y + 56);
    });

    // Footer
    ctx.fillStyle = '#7b7466';
    ctx.font = '20px "IBM Plex Mono", monospace';
    ctx.fillText(t('cardFooter'), 80, H - 72);

    const link = document.createElement('a');
    link.download = `${state.subjectId.toLowerCase()}-dossier.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  /* Language Switcher */
  els.langToggle.addEventListener('click', (event) => {
    const pill = event.target.closest('.lang-pill');
    const nextLang = pill
      ? pill.dataset.lang
      : state.lang === 'zh-TW'
        ? 'en'
        : 'zh-TW';
    if (nextLang === state.lang) return;
    state.lang = nextLang;
    render();
  });

  render();
})();

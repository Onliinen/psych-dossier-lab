/* Bilingual dictionary (繁體中文 / English) for Project Dossier */
window.I18N = {
  'zh-TW': {
    labTitle: '行為觀察與決策檔案室',
    labSub: '應用認知與社會動態實驗分部 // 單機模擬終端',
    stampConfidential: '機密檔案',
    stampDeclassified: '已解密',
    footerEthics: '教學用途心理模擬系統 // 無外部 API 傳輸 // 本地瀏覽器運算',
    protocolLabel: '實驗協議',
    catCognitive: '認知決策類',
    catSocial: '社會心理類',

    // Intro Screen
    introTitle: '受試者入檔須知：決策與從眾秘密觀察',
    introLead:
      '歡迎進入本實驗室。你即將接受 6 項簡短的日常判斷與情境測驗（約 3 分鐘）。請依第一直覺誠實作答——系統將在結束後解密本檔案真正測試的心理學機制。',
    briefingTitle: '機密實驗協議（摘要）',
    briefing1: '全程採單人本地模擬，無須等待他人連線，也不會收集任何個人姓名或學號。',
    briefing2: '部分關卡可能包含受控實驗操弄（如隨機分組或模擬同儕訊號），屬正常研究設計。',
    briefing3: '完成全部 6 個關卡後，將依據《心理學研究倫理》進行完整事後釋疑（Debriefing），並生成你的專屬「受試者觀察報告」。',
    consentLabel:
      '我已閱讀上述簡介，了解本模擬包含受控實驗操弄與完整事後釋疑，並同意以匿名方式參與。',
    consentNote: '勾選後即可開始。你可以隨時關閉分頁退出，系統不會保存任何個人資料。',
    specTimeTitle: '預估時間',
    specTimeDesc: '約 2–3 分鐘（共 6 項經典實驗模擬）',
    specPrivacyTitle: '隱私與倫理',
    specPrivacyDesc: '純瀏覽器本地運算，不上傳作答紀錄；只有你主動下載時才會存成檔案。',
    startBtn: '簽署入檔並開始實驗 →',
    randomSeedNote: '已指派隨機檔案編號，所有分組變數已封存。',

    // Trial UI helpers
    nextBtn: '提交紀錄並進入下一關 →',
    confirmEstimateBtn: '鎖定估價並提交 →',
    stepLabel: '階段',
    yourChoice: '你的選擇',
    hiddenManipulation: '隱藏實驗變數',
    debriefLesson: '心理學解密',
    referenceLabel: '原典文獻',

    // Report Screen
    reportEyebrow: '受試者機密觀察報告 // 事後釋疑 (DEBRIEFING)',
    reportSubtitle:
      '所有掩護情境與實驗變因已解除封存。以下為你的決策傾向分析，以及 6 項經典心理學實驗的幕後機制對照。',
    metricCogTitle: '直覺捷思牽引度 (System 1 Pull)',
    metricSocTitle: '社會場域與群體回應度',
    debriefHeading: '逐關實驗手腳大解密（6 項原典對照）',
    downloadCardBtn: '下載機密觀察圖卡 (PNG)',
    restartBtn: '重新抽籤並再測一次（體驗不同 A/B 分組）',
    cardDownloaded: '圖卡已生成並開始下載！',
    comparisonHeading: '你 vs. 原研究',
    comparisonYou: '你',
    comparisonDisclaimer:
      '原研究數字僅供概念對照；本模擬的情境、樣本與程序與原研究不同。',
    exportHeading: '下載本次作答資料',
    exportPrivacyNote:
      'JSON 適合完整備份；CSV 適合匯入 Excel 或試算表。檔案只包含本次隨機編號與作答，不會上傳。',
    exportJsonBtn: '下載 JSON',
    exportCsvBtn: '下載 CSV',
    jsonDownloaded: 'JSON 作答資料已開始下載。',
    csvDownloaded: 'CSV 作答資料已開始下載。',

    // Archetypes
    archAnalystName: '冷靜拆解的獨立觀察者',
    archAnalystDesc:
      '你在多數情境中能跳脫字面陷阱、沉沒成本與群體壓力，傾向用「系統二」慢思考來核對現實資訊。',
    archCooperatorName: '高敏銳度的群體共情者',
    archCooperatorDesc:
      '你對人際脈絡、他人訊號與長期互惠高度敏感，在互動情境中願意釋出善意，同時也較容易被環境線索牽動。',
    archIntuitiveName: '順應直覺的捷思探索者',
    archIntuitiveDesc:
      '大腦為了省力演化出的「系統一」直覺在你身上非常明顯——你會自然受框架、錨點或投入成本影響，這正是絕大多數人類的真實反應。',
    archStrategistName: '務實權衡的情境策略家',
    archStrategistDesc:
      '你在認知判斷上保有一定彈性，但在社會互動與賽局裡懂得保護自己與試探底線，會隨局勢動態調整策略。',

    // Canvas card text
    cardTitle: '受試者觀察報告',
    cardStamp: '已解密',
    cardCog: '直覺捷思牽引度',
    cardSoc: '群體合作/回應度',
    cardFooter: 'Psych Dossier Lab // 6 Classic Psychology Simulations',
  },

  en: {
    labTitle: 'BEHAVIORAL OBSERVATION ARCHIVE',
    labSub: 'DEPT. OF APPLIED COGNITION & SOCIAL DYNAMICS // OFFLINE TERMINAL',
    stampConfidential: 'CONFIDENTIAL',
    stampDeclassified: 'DECLASSIFIED',
    footerEthics: 'EDUCATIONAL PSYCHOLOGY SIMULATION // ZERO EXTERNAL API // LOCAL EXECUTION',
    protocolLabel: 'PROTOCOL',
    catCognitive: 'COGNITIVE DECISION',
    catSocial: 'SOCIAL PSYCHOLOGY',

    // Intro Screen
    introTitle: 'Subject Intake Briefing: Decision & Conformity Observation',
    introLead:
      'Welcome to the observation terminal. You will complete 6 brief everyday judgment and social scenarios (~3 minutes). Answer on instinct—the true psychological variables will be declassified at the end.',
    briefingTitle: 'CLASSIFIED PROTOCOL SUMMARY',
    briefing1: 'Runs 100% solo in your browser. No live matchmaking required, and zero personal names or student IDs are collected.',
    briefing2: 'Some trials contain controlled experimental manipulations (random A/B assignment or simulated peer cues), consistent with lab methodology.',
    briefing3: 'Upon completion, a full ethical Debriefing will reveal hidden variables and generate your personal Subject Observation Report.',
    consentLabel:
      'I have read the briefing, understand that this simulation includes controlled manipulations and a full debriefing, and agree to participate anonymously.',
    consentNote:
      'Check the box to begin. You may close this tab at any time to withdraw; no personal data is stored.',
    specTimeTitle: 'ESTIMATED TIME',
    specTimeDesc: '2–3 minutes across 6 classic experiment simulations',
    specPrivacyTitle: 'ETHICS & PRIVACY',
    specPrivacyDesc:
      'Runs locally in your browser; responses are never uploaded. Files are created only when you choose to download them.',
    startBtn: 'Sign Intake & Begin Protocol →',
    randomSeedNote: 'Random subject dossier ID assigned. Hidden conditions sealed.',

    // Trial UI helpers
    nextBtn: 'Log Response & Continue →',
    confirmEstimateBtn: 'Lock Estimate & Continue →',
    stepLabel: 'PHASE',
    yourChoice: 'Your Response',
    hiddenManipulation: 'Hidden Condition Revealed',
    debriefLesson: 'Psychological Debrief',
    referenceLabel: 'Classic Citation',

    // Report Screen
    reportEyebrow: 'SUBJECT OBSERVATION REPORT // FULL DEBRIEFING',
    reportSubtitle:
      'All cover stories and experimental variables are now unsealed. Review your behavioral profile and compare your choices with the original psychology studies.',
    metricCogTitle: 'Heuristic Intuition Pull (System 1)',
    metricSocTitle: 'Social Field & Cooperation Sensitivity',
    debriefHeading: 'Trial-by-Trial Declassification (6 Classic Studies)',
    downloadCardBtn: 'Download Dossier Card (PNG)',
    restartBtn: 'Re-Roll Random Conditions & Retry',
    cardDownloaded: 'Dossier PNG card generated and downloading!',
    comparisonHeading: 'YOU VS. ORIGINAL STUDY',
    comparisonYou: 'YOU',
    comparisonDisclaimer:
      'Original-study figures are for conceptual comparison only; this simulation differs in scenario, sample, and procedure.',
    exportHeading: 'EXPORT THIS SESSION',
    exportPrivacyNote:
      'JSON is a full backup; CSV is ready for Excel or a spreadsheet. Files contain only this session’s random ID and responses; nothing is uploaded.',
    exportJsonBtn: 'Download JSON',
    exportCsvBtn: 'Download CSV',
    jsonDownloaded: 'JSON response data is downloading.',
    csvDownloaded: 'CSV response data is downloading.',

    // Archetypes
    archAnalystName: 'The Independent Systems Analyst',
    archAnalystDesc:
      'Across most trials, you resisted surface framing, sunk costs, and peer pressure—relying strongly on deliberate System 2 verification.',
    archCooperatorName: 'The Attuned Social Cooperator',
    archCooperatorDesc:
      'You read social context sharply, favor mutual trust in repeated interactions, and naturally tune in to group cues around you.',
    archIntuitiveName: 'The Heuristic Mind Explorer',
    archIntuitiveDesc:
      'Your fast System 1 heuristics showed classic human patterns—responding strongly to anchors, loss frames, or prior investments just like most lab participants.',
    archStrategistName: 'The Adaptive Field Strategist',
    archStrategistDesc:
      'You balance intuitive shortcuts with pragmatic self-protection, dynamically shifting between independence and strategic reciprocity.',

    // Canvas card text
    cardTitle: 'SUBJECT OBSERVATION REPORT',
    cardStamp: 'DECLASSIFIED',
    cardCog: 'Heuristic Pull',
    cardSoc: 'Social Sensitivity',
    cardFooter: 'Psych Dossier Lab // 6 Classic Psychology Simulations',
  },
};

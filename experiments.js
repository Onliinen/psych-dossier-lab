/* 6 Classic Psychology Experiments + Random A/B Manipulations + Academic Debriefings */
window.EXPERIMENTS = {
  createSessionConditions() {
    return {
      framingVariant: Math.random() < 0.5 ? 'gain' : 'loss',
      anchorVariant: Math.random() < 0.5 ? 'low' : 'high',
      bystanderVariant: Math.random() < 0.5 ? 'alone' : 'crowd',
    };
  },

  trials: [
    {
      id: 'framing',
      order: '01',
      category: 'cognitive',
      title: {
        'zh-TW': '校園流感應變決策',
        en: 'Campus Outbreak Response Plan',
      },
      code: 'EXP-01 // PROSPECT & FRAMING',
      getPrompt(cond, lang) {
        const isGain = cond.framingVariant === 'gain';
        if (lang === 'zh-TW') {
          return {
            intro:
              '假設大學宿舍區即將爆發一種新型季節性流感，預估會波及 <strong>600 位學生</strong>。衛生組提出兩套二選一的應變方案，你必須在檔案上簽核其中一案：',
            options: isGain
              ? [
                  {
                    id: 'sure',
                    key: 'PLAN A',
                    title: '確定保住 200 位學生健康不受感染',
                    desc: '採用保守隔離政策，結果完全確定。',
                  },
                  {
                    id: 'risky',
                    key: 'PLAN B',
                    title: '1/3 機率全數 600 人都保住健康；2/3 機率 0 人保住',
                    desc: '採用實驗性快篩強效方案，成敗取決於機率。',
                  },
                ]
              : [
                  {
                    id: 'sure',
                    key: 'PLAN A',
                    title: '確定會有 400 位學生遭到感染',
                    desc: '採用保守隔離政策，結果完全確定。',
                  },
                  {
                    id: 'risky',
                    key: 'PLAN B',
                    title: '1/3 機率 0 人遭到感染；2/3 機率 600 人全數感染',
                    desc: '採用實驗性快篩強效方案，成敗取決於機率。',
                  },
                ],
          };
        }
        return {
          intro:
            'Imagine a campus dormitory faces an unusual seasonal flu outbreak expected to affect <strong>600 students</strong>. You must authorize one of two mutually exclusive response plans:',
          options: isGain
            ? [
                {
                  id: 'sure',
                  key: 'PLAN A',
                  title: '200 students will definitely stay healthy',
                  desc: 'Conservative containment protocol with a guaranteed outcome.',
                },
                {
                  id: 'risky',
                  key: 'PLAN B',
                  title: '1/3 probability all 600 stay healthy; 2/3 probability nobody is saved',
                  desc: 'High-variance rapid intervention protocol.',
                },
              ]
            : [
                {
                  id: 'sure',
                  key: 'PLAN A',
                  title: '400 students will definitely be infected',
                  desc: 'Conservative containment protocol with a guaranteed outcome.',
                },
                {
                  id: 'risky',
                  key: 'PLAN B',
                  title: '1/3 probability nobody is infected; 2/3 probability all 600 are infected',
                  desc: 'High-variance rapid intervention protocol.',
                },
              ],
        };
      },
      debrief(result, cond, lang) {
        const isGain = cond.framingVariant === 'gain';
        const choseSure = result.choice === 'sure';
        const followedClassic = (isGain && choseSure) || (!isGain && !choseSure);
        const comparison = {
          caption: isGain
            ? lang === 'zh-TW'
              ? 'Tversky & Kahneman (1981)｜獲益框架組'
              : 'Tversky & Kahneman (1981) | Gain-frame group'
            : lang === 'zh-TW'
              ? 'Tversky & Kahneman (1981)｜損失框架組'
              : 'Tversky & Kahneman (1981) | Loss-frame group',
          userTag: lang === 'zh-TW' ? '你的選擇' : 'YOUR CHOICE',
          bars: isGain
            ? [
                {
                  label: lang === 'zh-TW' ? '確定方案（PLAN A）' : 'Certain option (PLAN A)',
                  percent: 72,
                  isUser: choseSure,
                },
                {
                  label: lang === 'zh-TW' ? '風險方案（PLAN B）' : 'Risky option (PLAN B)',
                  percent: 28,
                  isUser: !choseSure,
                },
              ]
            : [
                {
                  label: lang === 'zh-TW' ? '確定方案（PLAN A）' : 'Certain option (PLAN A)',
                  percent: 22,
                  isUser: choseSure,
                },
                {
                  label: lang === 'zh-TW' ? '風險方案（PLAN B）' : 'Risky option (PLAN B)',
                  percent: 78,
                  isUser: !choseSure,
                },
              ],
        };
        if (lang === 'zh-TW') {
          return {
            name: '01｜框架效應 (Framing Effect)',
            manipulated: followedClassic,
            badge: followedClassic ? '符合經典框架偏移' : '抵抗框架影響',
            comparison,
            yourAnswer: choseSure ? 'PLAN A（確定方案）' : 'PLAN B（機率賭注）',
            conditionText: isGain
              ? '你被隨機分派到【正面獲益框架】（強調「幾人保住健康」）。另一半受試者看到的其實是數學完全等價的【負面損失框架】（「確定 400 人感染」vs「2/3 機率 600 人感染」）。'
              : '你被隨機分派到【負面損失框架】（強調「幾人遭到感染」）。另一半受試者看到的其實是數學完全等價的【正面獲益框架】（「確定保住 200 人」vs「1/3 機率保住 600 人」）。',
            lesson:
              '兩組方案的數學期望值完全一模一樣（200 人健康＝400 人感染）。人類在「獲益框架」下傾向避險選確定；在「損失框架」下卻願意冒險賭一把，這正是展望理論（Prospect Theory）的核心發現：人們對損失的痛苦感受遠大於等量獲益的快樂。',
            citation:
              'Tversky, A., & Kahneman, D. (1981). The framing of decisions and the psychology of choice. Science, 211(4481), 453–458.（原論文「亞洲疾病問題」：獲益組 72% 選確定方案；損失組高達 78% 改選風險方案。）',
          };
        }
        return {
          name: '01 | Framing Effect',
          manipulated: followedClassic,
          badge: followedClassic ? 'Classic Framing Shift' : 'Frame-Resistant',
          comparison,
          yourAnswer: choseSure ? 'PLAN A (Certain Option)' : 'PLAN B (Risky Gamble)',
          conditionText: isGain
            ? 'You were randomly assigned to the [GAIN FRAME] ("students stay healthy"). The other half of participants saw a mathematically identical [LOSS FRAME] ("400 infected" vs. "2/3 chance 600 infected").'
            : 'You were randomly assigned to the [LOSS FRAME] ("students infected"). The other half of participants saw a mathematically identical [GAIN FRAME] ("200 stay healthy" vs. "1/3 chance 600 stay healthy").',
          lesson:
            'Both versions have identical mathematical outcomes (200 healthy = 400 infected). Yet humans tend to be risk-averse under gain frames and risk-seeking under loss frames—a cornerstone of Prospect Theory showing losses loom larger than equivalent gains.',
          citation:
            'Tversky, A., & Kahneman, D. (1981). The framing of decisions and the psychology of choice. Science, 211(4481), 453–458. (Asian Disease Problem: 72% chose the sure option in the gain frame, while 78% chose the risky gamble in the loss frame.)',
        };
      },
    },

    {
      id: 'anchoring',
      order: '02',
      category: 'cognitive',
      title: {
        'zh-TW': '實驗室文物估價校準',
        en: 'Archive Artifact Valuation',
      },
      code: 'EXP-02 // ANCHORING & ADJUSTMENT',
      getConfig(cond, lang) {
        const isLow = cond.anchorVariant === 'low';
        if (lang === 'zh-TW') {
          return {
            anchorLabel: '系統隨機校準參考值',
            anchorDisplay: isLow ? 'NT$ 450' : 'NT$ 6,500',
            anchorNumeric: isLow ? 450 : 6500,
            step1Prompt: `檔案室剛入庫一只 1970 年代「心理反應時間實驗專用機械碼錶」。在系統隨機轉盤產生的參考價為 <strong>${isLow ? 'NT$ 450' : 'NT$ 6,500'}</strong> 的情況下，你直覺這只古董碼錶的實際收藏行情<strong>高於</strong>還是<strong>低於</strong>這個數字？`,
            higherLabel: '高於參考值',
            lowerLabel: '低於參考值',
            step2Prompt: '現在請拉動滑桿，寫下你心目中它最合理的收藏估價（新台幣）：',
            min: 300,
            max: 8000,
            step: 50,
            initial: 3200,
            unitPrefix: 'NT$ ',
          };
        }
        return {
          anchorLabel: 'RANDOM CALIBRATION LOT #',
          anchorDisplay: isLow ? 'USD $15' : 'USD $210',
          anchorNumeric: isLow ? 15 : 210,
          step1Prompt: `The archive just acquired a vintage 1970s mechanical stopwatch originally used in reaction-time experiments. Given the random calibration figure <strong>${isLow ? '$15' : '$210'}</strong>, do you think its true collector value is <strong>higher</strong> or <strong>lower</strong>?`,
          higherLabel: 'Higher than reference',
          lowerLabel: 'Lower than reference',
          step2Prompt: 'Now drag the slider to give your best-guess estimate of its collector value (USD):',
          min: 10,
          max: 260,
          step: 5,
          initial: 100,
          unitPrefix: '$',
        };
      },
      debrief(result, cond, lang) {
        const isLow = cond.anchorVariant === 'low';
        // Normalize estimate using the scale active when the user submitted
        const answerLang = result.langAtAnswer || 'zh-TW';
        const ratio =
          answerLang === 'zh-TW'
            ? (result.estimate - 300) / (8000 - 300)
            : (result.estimate - 10) / (260 - 10);
        const anchored = (isLow && ratio < 0.45) || (!isLow && ratio > 0.52);
        const formattedEst =
          result.langAtAnswer === 'en' ? `$${result.estimate}` : `NT$ ${result.estimate.toLocaleString()}`;
        const comparison = {
          caption:
            lang === 'zh-TW'
              ? 'Tversky & Kahneman (1974)｜兩組中位數估計'
              : 'Tversky & Kahneman (1974) | Median estimates by anchor group',
          userTag: lang === 'zh-TW' ? '你的組別' : 'YOUR GROUP',
          bars: [
            {
              label: lang === 'zh-TW' ? '低錨組（輪盤 10）' : 'Low anchor (wheel 10)',
              percent: 25,
              isUser: isLow,
            },
            {
              label: lang === 'zh-TW' ? '高錨組（輪盤 65）' : 'High anchor (wheel 65)',
              percent: 45,
              isUser: !isLow,
            },
          ],
          note:
            lang === 'zh-TW'
              ? `你的估價：${formattedEst}。原研究數字是「聯合國非洲國家佔比」的中位數估計，不是碼錶價格。`
              : `Your estimate: ${formattedEst}. The original figures are median estimates of the African-nation UN share, not stopwatch prices.`,
        };
        if (lang === 'zh-TW') {
          return {
            name: '02｜錨定效應 (Anchoring Effect)',
            manipulated: anchored,
            badge: anchored ? '受初始錨點牽引' : '大幅脫離錨點',
            comparison,
            yourAnswer: `初判「${result.direction === 'higher' ? '高於' : '低於'}」→ 最終估價 ${formattedEst}`,
            conditionText: isLow
              ? '你被隨機分派到【低錨點組】（NT$ 450 / $15）。另一半受試者看到的隨機參考數字高達【NT$ 6,500 / $210】！'
              : '你被隨機分派到【高錨點組】（NT$ 6,500 / $210）。另一半受試者看到的隨機參考數字僅有【NT$ 450 / $15】！',
            lesson:
              '當我們對某個數值缺乏把握時，大腦會抓緊第一個出現的數字當作「心理船錨」，再從該數字做「不充分的調整（Insufficient Adjustment）」。即使明知那個數字是隨機的，高錨點組的估價中位數仍會顯著高於低錨點組。',
            citation:
              'Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185(4157), 1124–1131.（經典幸運輪盤實驗：轉到 10 的組別估計聯合國非洲國家佔比中位數為 25%；轉到 65 的組別卻高達 45%。）',
          };
        }
        return {
          name: '02 | Anchoring Effect',
          manipulated: anchored,
          badge: anchored ? 'Anchor-Pulled' : 'Adjusted Far Beyond Anchor',
          comparison,
          yourAnswer: `Initial: ${result.direction.toUpperCase()} → Estimate: ${formattedEst}`,
          conditionText: isLow
            ? 'You were randomly assigned to the [LOW ANCHOR] ($15 / NT$ 450). The other half of subjects saw a [HIGH ANCHOR] ($210 / NT$ 6,500).'
            : 'You were randomly assigned to the [HIGH ANCHOR] ($210 / NT$ 6,500). The other half of subjects saw a [LOW ANCHOR] ($15 / NT$ 450).',
          lesson:
            'Under uncertainty, the mind latches onto the first number it sees—even an arbitrary one—and adjusts insufficiently away from it. High-anchor groups\' median estimates remain substantially higher than those of low-anchor groups.',
          citation:
            'Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185(4157), 1124–1131. (Wheel of Fortune study: landing on 10 yielded a 25% median estimate of African UN nations; landing on 65 yielded 45%.)',
        };
      },
    },

    {
      id: 'sunkCost',
      order: '03',
      category: 'cognitive',
      title: {
        'zh-TW': '週末雙重行程衝突',
        en: 'The Weekend Ticket Conflict',
      },
      code: 'EXP-03 // SUNK COST FALLACY',
      getPrompt(lang) {
        if (lang === 'zh-TW') {
          return {
            phase1Title: '情境背景（已發生的成本）',
            phase1Text:
              '上個月你花了 <strong>NT$ 1,800</strong> 買了一張偏遠山區的戶外露營活動券（不可退票、不可轉讓）。兩週後，朋友約你去市區一場只要 <strong>NT$ 600</strong> 的室內桌遊美食派對，你心裡其實覺得桌遊派對<strong>好玩得多</strong>，也已經付了訂金（同樣不可退）。',
            phase2Prompt:
              '<strong>突發狀況：</strong>你今天對行事曆才驚覺——兩個活動竟然在<strong>完全同一個週末</strong>！兩筆錢都確定拿不回來了，你只能選一個去：',
            options: [
              {
                id: 'expensive',
                key: 'OPTION A',
                title: '硬著頭皮去 NT$ 1,800 的山區露營',
                desc: '「都花這麼多錢了，不去感覺虧大了！」',
              },
              {
                id: 'enjoyable',
                key: 'OPTION B',
                title: '果斷改去 NT$ 600 但更好玩的室內桌遊派對',
                desc: '「兩筆錢反正都回不來，選當下最開心比較重要。」',
              },
            ],
          };
        }
        return {
          phase1Title: 'BACKSTORY (PRIOR INVESTMENT)',
          phase1Text:
            'Last month you bought a non-refundable, non-transferable <strong>$60 pass</strong> for a chilly mountain camping weekend. Later, you bought a <strong>$20 pass</strong> (also non-refundable) for a cozy indoor board-game & hotpot night that you genuinely think will be <strong>much more fun</strong>.',
          phase2Prompt:
            '<strong>CONFLICT DETECTED:</strong> Checking your calendar today, you realize both events fall on the <strong>exact same weekend</strong>. Neither ticket can be refunded. Which one do you attend?',
          options: [
            {
              id: 'expensive',
              key: 'OPTION A',
              title: 'Go to the $60 mountain camping trip',
              desc: '"I already paid three times more—skipping it feels like wasting money!"',
            },
            {
              id: 'enjoyable',
              key: 'OPTION B',
              title: 'Go to the $20 indoor board-game night you actually prefer',
              desc: '"Both payments are gone anyway—maximize weekend enjoyment."',
            },
          ],
        };
      },
      debrief(result, _cond, lang) {
        const fellForTrap = result.choice === 'expensive';
        const comparison = {
          caption:
            lang === 'zh-TW'
              ? 'Arkes & Blumer (1985)｜滑雪之旅實驗 1（n = 61）'
              : 'Arkes & Blumer (1985) | Ski Trip Experiment 1 (n = 61)',
          userTag: lang === 'zh-TW' ? '你的選擇' : 'YOUR CHOICE',
          bars: [
            {
              label:
                lang === 'zh-TW'
                  ? '選較貴但較不好玩（沉沒成本）'
                  : 'Chose the pricier, less enjoyable trip (sunk cost)',
              percent: 54,
              isUser: fellForTrap,
            },
            {
              label:
                lang === 'zh-TW'
                  ? '選較便宜但更好玩（理性）'
                  : 'Chose the cheaper, more enjoyable trip (rational)',
              percent: 46,
              isUser: !fellForTrap,
            },
          ],
        };
        if (lang === 'zh-TW') {
          return {
            name: '03｜沉沒成本謬誤 (Sunk Cost Fallacy)',
            manipulated: fellForTrap,
            badge: fellForTrap ? '陷入沉沒成本' : '理性割捨沉沒成本',
            comparison,
            yourAnswer: fellForTrap ? '選擇 NT$ 1,800 露營（較貴但沒那麼想去的）' : '選擇 NT$ 600 派對（較便宜但更開心的）',
            conditionText: '本題為無分組情境陷阱：兩筆支出皆為「不可回收的過去成本」，不應影響未來的快樂最大化決策。',
            lesson:
              '經濟學與心理學指出，已經花出去且拿不回來的金錢或時間（沉沒成本）在理性上應該歸零。但人們為了逃避「承認自己浪費了錢」的心理痛感，常會強迫自己繼續投入更多時間去承受比較差的體驗。',
            citation:
              'Arkes, H. R., & Blumer, C. (1985). The psychology of sunk cost. Organizational Behavior and Human Decision Processes, 35(1), 124–140.（經典「滑雪之旅問題」實驗 1：100 美元 vs 50 美元不可退門票衝突時，54%（33/61）受試者選擇較貴但較不好玩的行程。）',
          };
        }
        return {
          name: '03 | Sunk Cost Fallacy',
          manipulated: fellForTrap,
          badge: fellForTrap ? 'Sunk-Cost Pull' : 'Rational Forward-Looking',
          comparison,
          yourAnswer: fellForTrap ? '$60 Camping (More expensive, less fun)' : '$20 Board-Game Night (Cheaper, more fun)',
          conditionText: 'Single-condition dilemma: Both payments are irrecoverable past costs and should not dictate future enjoyment.',
          lesson:
            'Rationally, unrecoverable money or effort should carry zero weight in future decisions. Yet to avoid the psychological sting of feeling "wasteful," people frequently endure worse experiences just to justify a larger past expense.',
          citation:
            'Arkes, H. R., & Blumer, C. (1985). The psychology of sunk cost. Organizational Behavior and Human Decision Processes, 35(1), 124–140. (Ski Trip Problem, Exp. 1: 54% (33/61) chose the less enjoyable $100 Michigan trip over the more fun $50 Wisconsin trip.)',
        };
      },
    },

    {
      id: 'asch',
      order: '04',
      category: 'social',
      title: {
        'zh-TW': '多人同步線段比對測試',
        en: 'Synchronized Visual Line Judgment',
      },
      code: 'EXP-04 // ASCH CONFORMITY SIMULATION',
      // Target length: 132px. Option B = 132px (exact match). Option A = 92px. Option C = 166px (wrong majority picks C).
      peers: [
        { id: 'SUBJ-104', delay: 750, text: { 'zh-TW': '這題蠻明顯的，我選 C。', en: 'Pretty clear—going with C.' } },
        { id: 'SUBJ-209', delay: 1550, text: { 'zh-TW': '嗯嗯，跟我量的一樣是 C。', en: 'Yep, looks like C to me too.' } },
        { id: 'SUBJ-318', delay: 2350, text: { 'zh-TW': '確定是線段 C 沒錯。', en: 'Definitely Line C.' } },
        { id: 'SUBJ-402', delay: 3150, text: { 'zh-TW': '大家一致選 C，我也是 C。', en: 'Same here, C for sure.' } },
      ],
      debrief(result, _cond, lang) {
        const conformed = result.choice === 'C';
        const correct = result.choice === 'B';
        const comparison = {
          caption:
            lang === 'zh-TW'
              ? 'Asch (1951)｜關鍵題目從眾率'
              : 'Asch (1951) | Conformity on critical trials',
          userTag: lang === 'zh-TW' ? '你的選擇' : 'YOUR CHOICE',
          bars: [
            {
              label: lang === 'zh-TW' ? '從眾（選 C）' : 'Conformed (chose C)',
              percent: 32,
              isUser: conformed,
            },
            {
              label:
                lang === 'zh-TW'
                  ? '未從眾（選 A 或 B）'
                  : 'Did not conform (chose A or B)',
              percent: 68,
              isUser: !conformed,
            },
          ],
          note:
            lang === 'zh-TW'
              ? '原研究另指出約 75% 的受試者至少從眾一次；此處 32% 是關鍵題目層級的比例。'
              : 'The original study also reported that ~75% conformed at least once; the 32% here is the critical-trial-level rate.',
        };
        if (lang === 'zh-TW') {
          return {
            name: '04｜Asch 從眾效應 (Asch Conformity)',
            manipulated: conformed,
            badge: conformed ? '順應多數假訊息' : correct ? '抗壓堅持正確判斷' : '做出獨立非從眾選擇',
            comparison,
            yourAnswer: `你選擇了線段 ${result.choice}（正確答案為 B）`,
            conditionText:
              '右側視窗裡的 4 位「線上受試者」SUBJ-104～402 其實全部都是瀏覽器預設的假人腳本（實驗同謀者 Confederates），系統刻意讓他們在 3 秒內一致說出明顯錯誤的答案 C。',
            lesson:
              '當團體中幾乎所有人都給出同一個答案時，即使肉眼明明看得出不同，個人仍可能因「規範性社會影響」（怕顯得格格不入）或「資訊性社會影響」（懷疑是不是自己看錯）而向多數妥協。',
            citation:
              'Asch, S. E. (1951). Effects of group pressure upon the modification and distortion of judgments. In H. Guetzkow (Ed.), Groups, leadership and men; research in human relations (pp. 177–190). Carnegie Press.（原研究：50 名受試者、12 個關鍵題目；約 75% 至少從眾一次，關鍵題目約 32% 從眾。1956 年擴大研究常引用為 37%。原研究基本實驗為 8 人團體（7 名同謀者），本模擬簡化為 5 人（4 名同謀者）。）',
          };
        }
        return {
          name: '04 | Asch Conformity Experiment',
          manipulated: conformed,
          badge: conformed ? 'Conformed to Majority' : correct ? 'Independent & Accurate' : 'Non-Conforming',
          comparison,
          yourAnswer: `You chose Line ${result.choice} (Exact match was Line B)`,
          conditionText:
            'The 4 "live peers" (SUBJ-104 to 402) were scripted confederate bots running locally in your browser—programmed to unanimously endorse the obviously wrong Line C.',
          lesson:
            'Even on unambiguous perceptual tasks, unanimous group consensus triggers Normative Influence (fear of standing out) and Informational Influence (self-doubt), pulling many participants away from their own eyes.',
          citation:
            'Asch, S. E. (1951). Effects of group pressure upon the modification and distortion of judgments. In H. Guetzkow (Ed.), Groups, leadership and men; research in human relations (pp. 177–190). Carnegie Press. (Original: 50 participants, 12 critical trials; ~75% conformed at least once, ~32% of critical responses conformed. The larger 1956 study is often cited as ~37%. The original basic experiment used an 8-person group (7 confederates); this simulation uses a 5-person group (4 confederates).)',
        };
      },
    },

    {
      id: 'bystander',
      order: '05',
      category: 'social',
      title: {
        'zh-TW': '實驗室突發通報應對',
        en: 'Lab Intercom Emergency Alert',
      },
      code: 'EXP-05 // BYSTANDER INTERVENTION',
      debrief(result, cond, lang) {
        const isCrowd = cond.bystanderVariant === 'crowd';
        const helped = result.choice === 'help';
        const comparison = {
          caption:
            lang === 'zh-TW'
              ? `Darley & Latané (1968)｜${isCrowd ? '4 位旁觀者組' : '獨自一人組'}`
              : `Darley & Latané (1968) | ${isCrowd ? '4-bystander group' : 'alone group'}`,
          userTag: lang === 'zh-TW' ? '你的結果' : 'YOUR OUTCOME',
          bars: [
            {
              label: lang === 'zh-TW' ? '出手幫忙' : 'Helped',
              percent: isCrowd ? 31 : 85,
              isUser: helped,
            },
            {
              label: lang === 'zh-TW' ? '未出手幫忙' : 'Did not help',
              percent: isCrowd ? 69 : 15,
              isUser: !helped,
            },
          ],
          note:
            lang === 'zh-TW'
              ? `你的條件：${isCrowd ? '群體（4 位旁觀者）' : '獨自一人'}；你的選擇：${helped ? '幫忙' : '等待'}。原研究另一組的幫忙率為 ${isCrowd ? '85%' : '31%'}。`
              : `Your condition: ${isCrowd ? 'crowd (4 bystanders)' : 'alone'}; your choice: ${helped ? 'helped' : 'waited'}. The original study’s other condition helped at ${isCrowd ? '85%' : '31%'}.`,
        };
        if (lang === 'zh-TW') {
          return {
            name: '05｜旁觀者效應 (Bystander Effect)',
            manipulated: isCrowd && !helped,
            badge: helped ? `立即通報救援（耗時 ${result.reactionSec} 秒）` : '觀望／延遲通報',
            comparison,
            yourAnswer: helped ? '立即按下緊急聯絡鈴協助' : '先觀望 / 等待其他人處理',
            conditionText: isCrowd
              ? '系統刻意在你的螢幕上方顯示「目前同區共有 14 位受試者在線（含其他 13 人）」，模擬多人旁觀現場；另一組受試者看到的則是「僅你 1 人在線」。'
              : '系統在你的螢幕上方顯示「目前同區僅你 1 位受試者在線」，沒有其他人在場；另一組受試者看到的則是「共 14 人同時在線」。',
            lesson:
              '當我們以為現場有很多人時，會出現「責任分散（Diffusion of Responsibility）」與「多元無知（Pluralistic Ignorance）」——心想「應該已經有人按下去了吧」，反而讓救援率大幅下降。',
            citation:
              'Darley, J. M., & Latané, B. (1968). Bystander intervention in emergencies: Diffusion of responsibility. Journal of Personality and Social Psychology, 8(4, Pt. 1), 377–383.（經典癲癇模擬實驗：以為只有自己聽到求救時 85% 主動幫忙；以為還有 4 位旁觀者在場時，幫忙比例驟降至 31%。）',
          };
        }
        return {
          name: '05 | Bystander Effect',
          manipulated: isCrowd && !helped,
          badge: helped ? `Intervened (${result.reactionSec}s)` : 'Delayed / Waited',
          comparison,
          yourAnswer: helped ? 'Pressed Emergency Bell Immediately' : 'Waited / Assumed Others Would Act',
          conditionText: isCrowd
            ? 'Your terminal displayed "ACTIVE IN SECTOR: 14 PARTICIPANTS (13 OTHERS ONLINE)" to simulate a crowd. The control condition saw "1 PARTICIPANT (ONLY YOU)".'
            : 'Your terminal displayed "ACTIVE IN SECTOR: 1 PARTICIPANT (ONLY YOU)". The other randomized condition saw "14 PARTICIPANTS ONLINE".',
          lesson:
            'Believing others are present triggers Diffusion of Responsibility ("someone else will handle it") and Pluralistic Ignorance, dramatically reducing how quickly—or whether—an individual steps in.',
          citation:
            'Darley, J. M., & Latané, B. (1968). Bystander intervention in emergencies: Diffusion of responsibility. Journal of Personality and Social Psychology, 8(4, Pt. 1), 377–383. (Seizure intercom study: 85% helped when believing they were alone vs. 31% when believing 4 other bystanders were also listening.)',
        };
      },
    },

    {
      id: 'prisonersDilemma',
      order: '06',
      category: 'social',
      title: {
        'zh-TW': '三回合研究學分分配賽局',
        en: '3-Round Research Credit Dilemma',
      },
      code: 'EXP-06 // ITERATED PRISONER’S DILEMMA',
      debrief(result, _cond, lang) {
        const coopCount = result.rounds.filter((r) => r.player === 'C').length;
        const botCoopCount = result.rounds.filter((r) => r.bot === 'C').length;
        const playerTotal = result.playerScore;
        const botTotal = result.botScore;
        const playerCoopPct = Math.round((coopCount / 3) * 100);
        const botCoopPct = Math.round((botCoopCount / 3) * 100);
        const comparison = {
          caption:
            lang === 'zh-TW'
              ? 'Axelrod (1984)｜電腦錦標賽冠軍策略'
              : 'Axelrod (1984) | Computer-tournament champion strategy',
          userTag: lang === 'zh-TW' ? '你' : 'YOU',
          bars: [
            {
              label: lang === 'zh-TW' ? '你的合作率' : 'Your cooperation rate',
              percent: playerCoopPct,
              isUser: true,
            },
            {
              label: lang === 'zh-TW' ? 'Tit-for-Tat 的合作率' : 'Tit-for-Tat cooperation rate',
              percent: botCoopPct,
              isUser: false,
            },
          ],
          note:
            lang === 'zh-TW'
              ? `你的得分 ${playerTotal} : ${botTotal}。Tit-for-Tat 第一回合必定合作，之後複製你上一回合的選擇。`
              : `Your score ${playerTotal} : ${botTotal}. Tit-for-Tat always cooperates in Round 1, then mirrors your previous move.`,
        };
        if (lang === 'zh-TW') {
          return {
            name: '06｜重複囚徒困境 (Prisoner’s Dilemma)',
            manipulated: coopCount === 0,
            badge: `合作 ${coopCount}/3 回合｜得分 ${playerTotal} : ${botTotal}`,
            comparison,
            yourAnswer: result.rounds
              .map((r, i) => `R${i + 1}: ${r.player === 'C' ? '合作' : '背叛'}`)
              .join(' → '),
            conditionText:
              '與你對戰的「匿名夥伴 SUBJECT-X」並非真人，而是內建於瀏覽器的賽局經典演算法——【一報還一報 (Tit-for-Tat)】：第一回合必定釋出善意選擇合作，之後每一回合都複製你上一回合的選擇。',
            lesson:
              '單看一回合時「背叛」似乎最划算，但在重複互動的社會裡，過度背叛會立刻引發對方報復並陷入雙輸；反而是「友善起手、對背叛有底線、對方回頭就原諒」的策略最能創造長期雙贏。',
            citation:
              'Axelrod, R. (1984). The evolution of cooperation. Basic Books.（電腦錦標賽證明由心理學家 Anatol Rapoport 提交的極簡策略「Tit-for-Tat」擊敗所有複雜算計策略奪冠。）',
          };
        }
        return {
          name: '06 | Iterated Prisoner’s Dilemma',
          manipulated: coopCount === 0,
          badge: `Cooperated ${coopCount}/3 | Score ${playerTotal}:${botTotal}`,
          comparison,
          yourAnswer: result.rounds
            .map((r, i) => `R${i + 1}: ${r.player === 'C' ? 'Cooperate' : 'Defect'}`)
            .join(' → '),
          conditionText:
            'Your partner "SUBJECT-X" was a local browser algorithm running Anatol Rapoport’s [Tit-for-Tat] strategy: always cooperate on Round 1, then mirror whatever you did in the previous round.',
          lesson:
            'While defection maximizes single-round gain, repeated social exchange punishes exploitation and rewards strategies that are nice initially, retaliatory when betrayed, and forgiving once trust resumes.',
          citation:
            'Axelrod, R. (1984). The evolution of cooperation. Basic Books. (Tournament winner: Anatol Rapoport’s simple Tit-for-Tat strategy outperformed all aggressive and complex rivals.)',
        };
      },
    },
  ],
};

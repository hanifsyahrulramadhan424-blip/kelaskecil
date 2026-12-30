/* ==========================================================================
   Kelas Kecil — Main Application Controller
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'kelas_kecil_progress_v1';
  const SESSION_LENGTH = 10;

  const KOKO_TIPS = [
    '"Halo teman! Yuk pilih salah satu kartu belajar di atas. Kalau bingung, Raka siap bantu!"',
    '"Tahukah kamu? Sekarang setiap sesi berisi 10 soal dan ada riwayat jawaban benar/salah di akhir!"',
    '"Coba juga tema Plus & Minus, Bahasa Indonesia, Inggris, Sunda, dan Jawa ya!"',
    '"Di tema Membaca Kalimat, kamu bisa klik kata satu per satu untuk mendengar cara bacanya!"',
    '"Kumpulkan bintang dari setiap tema untuk membuka semua 15 lencana kerenmu!"',
  ];

  const state = {
    difficulty: 'mudah',
    activeTopicId: null,
    readingMode: 'kuis', // 'kuis' | 'latih'
    showSyllables: true,
    questions: [],
    sessionHistory: [],
    historyFilter: 'all',
    currentIndex: 0,
    sessionCorrect: 0,
    answered: false,
    visualHintOpen: false,
    isListening: false,
    activeRecognizer: null,
    progress: loadProgress(),
  };

  function defaultProgress() {
    return {
      stars: 0,
      solved: 0,
      perfectSessions: 0,
      soundEnabled: true,
      starsByTopic: {},
      completedByTopic: {},
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultProgress(), parsed, {
        starsByTopic: Object.assign({}, parsed.starsByTopic || {}),
        completedByTopic: Object.assign({}, parsed.completedByTopic || {}),
      });
    } catch {
      return defaultProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {
      // ignore storage quota errors
    }
  }

  // ==================== DOM REFERENCES ====================
  const el = {
    dashboardView: document.getElementById('dashboard-view'),
    practiceView: document.getElementById('practice-view'),
    confettiLayer: document.getElementById('confetti-layer'),

    totalStarsLabel: document.getElementById('total-stars-label'),
    totalSolvedLabel: document.getElementById('total-solved-label'),
    soundToggleHome: document.getElementById('sound-toggle-home'),
    soundTogglePractice: document.getElementById('sound-toggle-practice'),

    heroMascotSlot: document.getElementById('hero-mascot-slot'),
    kokoCardMascot: document.getElementById('raka-card-mascot'),
    kokoDailyTip: document.getElementById('raka-daily-tip'),
    kokoGreetBtn: document.getElementById('raka-greet-btn'),
    learningCardsGrid: document.getElementById('learning-cards-grid'),
    badgesGrid: document.getElementById('badges-grid'),
    badgeCounterLabel: document.getElementById('badge-counter-label'),
    resetProgressBtn: document.getElementById('reset-progress-btn'),

    // Practice elements
    practiceBrandHome: document.getElementById('practice-brand-home'),
    backToDashboardBtn: document.getElementById('back-to-dashboard-btn'),
    practiceTopicIcon: document.getElementById('practice-topic-icon'),
    practiceTopicEyebrow: document.getElementById('practice-topic-eyebrow'),
    practiceTopicTitle: document.getElementById('practice-topic-title'),
    practiceTopicDesc: document.getElementById('practice-topic-desc'),
    practiceProgressPill: document.getElementById('practice-progress-pill'),
    practiceFooterMode: document.getElementById('practice-footer-mode'),

    readingModeTabs: document.getElementById('reading-mode-tabs'),
    practiceWorkspace: document.getElementById('practice-workspace'),
    cardSoalBadge: document.getElementById('card-soal-badge'),
    cardSoalInstruction: document.getElementById('card-soal-instruction'),
    practiceProgressFill: document.getElementById('practice-progress-fill'),
    questionStage: document.getElementById('question-stage'),
    readingControls: document.getElementById('reading-controls'),
    btnReadNormal: document.getElementById('btn-read-normal'),
    btnReadSlow: document.getElementById('btn-read-slow'),
    btnToggleSyllable: document.getElementById('btn-toggle-syllable'),
    answersArea: document.getElementById('answers-area'),

    feedbackBar: document.getElementById('feedback-bar'),
    feedbackEmoji: document.getElementById('feedback-emoji'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackDetail: document.getElementById('feedback-detail'),
    nextQuestionBtn: document.getElementById('next-question-btn'),

    practiceMascotSlot: document.getElementById('practice-mascot-slot'),
    companionTitle: document.getElementById('companion-title'),
    companionHintText: document.getElementById('companion-hint-text'),
    visualHintWrap: document.getElementById('visual-hint-wrap'),
    visualHintContent: document.getElementById('visual-hint-content'),
    toggleVisualHintBtn: document.getElementById('toggle-visual-hint-btn'),
    speakHintBtn: document.getElementById('speak-hint-btn'),

    summaryCard: document.getElementById('summary-card'),
    summaryMascotSlot: document.getElementById('summary-mascot-slot'),
    summaryTitle: document.getElementById('summary-title'),
    summarySubtitle: document.getElementById('summary-subtitle'),
    summaryScore: document.getElementById('summary-score'),
    summaryStars: document.getElementById('summary-stars'),
    summaryAccuracy: document.getElementById('summary-accuracy'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    btnSummaryHome: document.getElementById('btn-summary-home'),
    summaryHistoryList: document.getElementById('summary-history-list'),
    hfilterAll: document.getElementById('hfilter-all'),
    hfilterCorrect: document.getElementById('hfilter-correct'),
    hfilterWrong: document.getElementById('hfilter-wrong'),
  };

  // ==================== DASHBOARD RENDERING ====================
  function syncSoundUI() {
    const on = state.progress.soundEnabled;
    window.KelasAudio.setEnabled(on);
    [el.soundToggleHome, el.soundTogglePractice].forEach((btn) => {
      if (!btn) return;
      btn.classList.toggle('is-muted', !on);
      btn.querySelector('.sound-icon').textContent = on ? '🔊' : '🔇';
    });
  }

  function renderDashboardStats() {
    el.totalStarsLabel.textContent = `${state.progress.stars} Bintang`;
    el.totalSolvedLabel.textContent = `${state.progress.solved} Soal`;
  }

  function renderLearningCards() {
    const topics = window.KelasData.TOPICS;
    el.learningCardsGrid.innerHTML = topics
      .map((topic) => {
        const earned = state.progress.starsByTopic[topic.id] || 0;
        const previewClass = topic.isSentencePreview
          ? 'topic-preview-expr topic-preview-expr--sentence'
          : 'topic-preview-expr';

        return `
          <article class="topic-card" style="--card-accent:${topic.accent};--card-dark:${topic.dark};--card-soft:${topic.soft};--card-border:${topic.border};">
            <div class="topic-preview">
              <div class="topic-op-badge">${topic.symbolHTML}</div>
              <div class="${previewClass}">${topic.previewHTML}</div>
            </div>
            <div class="topic-card-body">
              <div class="topic-card-meta">
                <span class="topic-card-tag">${topic.tag}</span>
                <span class="topic-card-stars">⭐ ${earned}</span>
              </div>
              <h3 class="topic-card-title">${topic.title}</h3>
              <p class="topic-card-desc">${topic.desc}</p>
            </div>
            <button type="button" class="topic-start-btn" data-start-topic="${topic.id}">
              <span>Mulai latihan</span>
              <span aria-hidden="true">→</span>
            </button>
          </article>
        `;
      })
      .join('');
  }

  function renderBadges() {
    const badges = window.KelasData.BADGES;
    let unlockedCount = 0;

    el.badgesGrid.innerHTML = badges
      .map((b) => {
        const unlocked = b.check(state.progress);
        if (unlocked) unlockedCount += 1;
        return `
          <div class="badge-item ${unlocked ? 'is-unlocked' : 'is-locked'}"
               style="--badge-bg:${b.bg};--badge-border:${b.border};"
               title="${unlocked ? 'Lencana terbuka!' : 'Selesaikan latihan untuk membuka lencana ini'}">
            <div class="badge-icon-tile">${b.icon}</div>
            <span class="badge-name">${b.name}</span>
          </div>
        `;
      })
      .join('');

    el.badgeCounterLabel.textContent = `${unlockedCount} / ${badges.length}`;
  }

  function renderDashboardMascots() {
    el.heroMascotSlot.innerHTML = window.KokoMascot.render('waving', 168);
    el.kokoCardMascot.innerHTML = window.KokoMascot.render('happy', 110);
  }

  function refreshDashboard() {
    renderDashboardStats();
    renderLearningCards();
    renderBadges();
    syncDifficultyButtons();
  }

  function syncDifficultyButtons() {
    document.querySelectorAll('.diff-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.difficulty === state.difficulty);
    });
    document.querySelectorAll('.pdiff-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.pdiff === state.difficulty);
    });
  }

  // ==================== NAVIGATION ====================
  function showDashboard() {
    stopVoiceRecognition();
    window.KelasAudio.stopSpeaking();
    el.practiceView.classList.add('is-hidden');
    el.dashboardView.classList.remove('is-hidden');
    refreshDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startTopic(topicId) {
    window.KelasAudio.playClick();
    window.KelasAudio.stopSpeaking();
    stopVoiceRecognition();

    const topic = window.KelasData.getTopicById(topicId);
    state.activeTopicId = topic.id;
    state.currentIndex = 0;
    state.sessionCorrect = 0;
    state.sessionHistory = [];
    state.historyFilter = 'all';
    state.answered = false;
    state.visualHintOpen = false;

    if (topic.type === 'reading') {
      state.questions = window.KelasData.generateReadingSession(state.difficulty, SESSION_LENGTH);
    } else if (topic.type === 'fraction') {
      state.questions = window.KelasData.generateFractionSession(state.difficulty, SESSION_LENGTH);
    } else if (topic.type === 'character') {
      state.questions = window.KelasData.generateCharacterSession(state.difficulty, SESSION_LENGTH);
    } else if (topic.type === 'language') {
      state.questions = window.KelasData.generateLanguageSession(topic.id, state.difficulty, SESSION_LENGTH);
    } else {
      state.questions = window.KelasData.generateMathSession(topic.id, state.difficulty, SESSION_LENGTH);
    }

    // Apply theme class
    el.practiceView.className = `page-shell theme-${topic.id}`;

    // Populate header
    el.practiceTopicIcon.innerHTML = topic.symbolHTML;
    el.practiceTopicEyebrow.textContent = topic.eyebrow;
    el.practiceTopicTitle.textContent = topic.title;
    el.practiceTopicDesc.textContent = topic.desc;
    el.practiceFooterMode.textContent = topic.footerMode;

    // Show/hide reading-only tabs
    const isReading = topic.type === 'reading';
    el.readingModeTabs.classList.toggle('is-hidden', !isReading);
    if (isReading) {
      syncReadingModeTabs();
    }

    // Show workspace, hide summary
    el.practiceWorkspace.classList.remove('is-hidden');
    el.summaryCard.classList.add('is-hidden');

    el.dashboardView.classList.add('is-hidden');
    el.practiceView.classList.remove('is-hidden');
    syncDifficultyButtons();
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncReadingModeTabs() {
    document.querySelectorAll('.rmode-tab').forEach((tab) => {
      const active = tab.dataset.rmode === state.readingMode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  // ==================== QUESTION RENDERING ====================
  function renderCurrentQuestion() {
    stopVoiceRecognition();
    window.KelasAudio.stopSpeaking();

    const q = state.questions[state.currentIndex];
    const total = state.questions.length;
    const num = state.currentIndex + 1;

    state.answered = false;
    state.visualHintOpen = false;

    // Badges & Progress bar
    const progressText = `SOAL ${num} DARI ${total}`;
    el.practiceProgressPill.textContent = progressText;
    el.cardSoalBadge.textContent = progressText;
    el.practiceProgressFill.style.width = `${Math.round((num / total) * 100)}%`;

    // Hide feedback bar & visual hint
    el.feedbackBar.classList.add('is-hidden');
    el.feedbackBar.classList.remove('is-wrong');
    el.visualHintWrap.classList.add('is-hidden');
    el.toggleVisualHintBtn.textContent = '💡 Lihat bantuan visual';

    // Reset companion mascot & hint
    el.companionTitle.textContent = 'Butuh bantuan?';
    el.companionHintText.textContent = q.hintText;

    if (q.kind === 'math') {
      el.readingControls.classList.add('is-hidden');
      el.cardSoalInstruction.textContent = 'Pilih satu jawaban';
      el.practiceMascotSlot.innerHTML = window.KokoMascot.render('waving', 124);
      renderMathStage(q);
      renderChoices(q, { mode: 'math' });
      renderMathVisualHint(q);
    } else if (q.kind === 'fraction') {
      el.readingControls.classList.add('is-hidden');
      el.cardSoalInstruction.textContent = 'Pilih pecahan yang tepat';
      el.practiceMascotSlot.innerHTML = window.KokoMascot.render('waving', 124);
      renderFractionStage(q);
      renderChoices(q, { mode: 'fraction' });
      renderFractionVisualHint(q);
    } else if (q.kind === 'character') {
      el.readingControls.classList.add('is-hidden');
      el.cardSoalInstruction.textContent = 'Pilih sikap terbaik';
      el.practiceMascotSlot.innerHTML = window.KokoMascot.render('happy', 124);
      renderCharacterStage(q);
      renderChoices(q, { mode: 'stacked' });
      renderCharacterVisualHint(q);
    } else if (q.kind === 'language') {
      el.readingControls.classList.add('is-hidden');
      el.cardSoalInstruction.textContent = 'Pilih jawaban yang paling tepat';
      el.practiceMascotSlot.innerHTML = window.KokoMascot.render('reading', 124);
      renderLanguageStage(q);
      const hasLongChoice = q.choices.some((c) => String(c).length > 22);
      renderChoices(q, { mode: hasLongChoice ? 'stacked' : 'text' });
      renderLanguageVisualHint(q);
    } else {
      el.readingControls.classList.remove('is-hidden');
      el.practiceMascotSlot.innerHTML = window.KokoMascot.render('reading', 124);
      updateSyllableButtonUI();
      renderReadingStage(q);
      renderReadingVisualHint(q);

      if (state.readingMode === 'kuis') {
        el.cardSoalInstruction.textContent = 'Baca kalimat, lalu pilih jawaban';
        renderChoices(q, { mode: 'text' });
      } else {
        el.cardSoalInstruction.textContent = 'Eja & baca kalimat dengan suara lantang';
        renderVoiceReadingControls(q);
      }
    }
  }

  function renderMathStage(q) {
    el.questionStage.innerHTML = `
      <div class="math-equation">
        ${q.exprHTML}
        <span class="answer-slot" id="math-answer-slot">?</span>
      </div>
    `;
  }

  function renderFractionStage(q) {
    if (q.subtype === 'visual') {
      const diagram =
        q.shape === 'bar'
          ? window.KelasData.renderFractionBarHTML(q.num, q.den)
          : window.KelasData.renderFractionPieSVG(q.num, q.den, 118);

      el.questionStage.innerHTML = `
        <div class="fraction-stage-wrap">
          <div class="fraction-diagram-box">${diagram}</div>
          <p class="fraction-prompt-text">${q.prompt}</p>
        </div>
      `;
    } else if (q.subtype === 'op') {
      el.questionStage.innerHTML = `
        <div class="math-equation">
          ${q.exprHTML}
          <span class="answer-slot" id="math-answer-slot">?</span>
        </div>
      `;
    } else {
      el.questionStage.innerHTML = `
        <div class="fraction-stage-wrap">
          <p class="fraction-prompt-text">${q.promptHTML}</p>
        </div>
      `;
    }
  }

  function renderCharacterStage(q) {
    el.questionStage.innerHTML = `
      <div class="character-stage-wrap">
        <div class="character-top-meta">
          <span class="character-value-pill">💛 ${q.valueTag}</span>
          <button type="button" class="character-audio-btn" id="btn-speak-story">🔊 Dengarkan Cerita</button>
        </div>
        <div class="character-scene-emoji" aria-hidden="true">${q.emoji}</div>
        <p class="character-story-text">${q.story}</p>
        <div class="character-question-pill">❓ ${q.question}</div>
      </div>
    `;
  }

  function renderLanguageStage(q) {
    const audioLabel = q.audioLang === 'en-US' ? '🔊 Dengarkan (EN)' : '🔊 Dengarkan';
    el.questionStage.innerHTML = `
      <div class="lang-stage-wrap">
        <div class="lang-top-meta">
          <span class="lang-cat-pill">✨ ${q.category}</span>
          <button type="button" class="lang-audio-btn" id="btn-speak-lang">${audioLabel}</button>
        </div>
        <div class="lang-emoji-tile" aria-hidden="true">${q.emoji}</div>
        <p class="lang-prompt-main">${q.prompt}</p>
        ${q.sub ? `<div class="lang-sub-prompt">${q.sub}</div>` : ''}
      </div>
    `;
  }

  function formatWordSyllables(syls, isLast, punctuation) {
    if (!state.showSyllables || syls.length <= 1) {
      return `${syls.join('')}${isLast ? punctuation : ''}`;
    }
    const html = syls
      .map((s, idx) => {
        const cls = idx % 2 === 0 ? 'syl-a' : 'syl-b';
        const dot = idx < syls.length - 1 ? '<span class="syl-dot">·</span>' : '';
        return `<span class="${cls}">${s}</span>${dot}`;
      })
      .join('');
    return `${html}${isLast ? punctuation : ''}`;
  }

  function renderReadingStage(q) {
    const wordsHTML = q.words
      .map((syls, idx) => {
        const isLast = idx === q.words.length - 1;
        const plain = q.plainWords[idx];
        return `
          <button type="button" class="word-chip" data-word-idx="${idx}" data-word-plain="${plain}" title="Klik untuk mendengar kata '${plain}'">
            ${formatWordSyllables(syls, isLast, q.punctuation)}
          </button>
        `;
      })
      .join('');

    const promptHTML =
      state.readingMode === 'kuis'
        ? `<div class="reading-question-prompt">❓ ${q.question}</div>`
        : `<div class="reading-question-prompt">👆 Klik kata mana saja untuk mendengar cara bacanya</div>`;

    el.questionStage.innerHTML = `
      <div class="reading-scene-emoji" aria-hidden="true">${q.emoji}</div>
      <div class="reading-sentence-display" id="reading-sentence-display">
        ${wordsHTML}
      </div>
      ${promptHTML}
    `;
  }

  function renderChoices(q, options = {}) {
    const mode = typeof options === 'string' ? options : options.mode || 'math';
    const isTextChoice = mode === 'text' || mode === 'stacked';
    const isFraction = mode === 'fraction';
    const gridClass = mode === 'stacked' ? 'choices-grid choices-grid--stacked' : 'choices-grid';
    const letters = ['A', 'B', 'C'];

    el.answersArea.innerHTML = `
      <div class="${gridClass}">
        ${q.choices
          .map((choice, idx) => {
            const renderedVal = isFraction ? window.KelasData.formatFracChoice(String(choice)) : choice;
            return `
              <button type="button" class="choice-btn" data-choice-idx="${idx}" data-choice-val="${String(choice)}">
                <span class="choice-letter">${letters[idx]}</span>
                <span class="choice-value ${isTextChoice ? 'choice-value--text' : ''}">${renderedVal}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderVoiceReadingControls(q) {
    const micSupported = window.KelasAudio.isSpeechRecognitionSupported();
    el.answersArea.innerHTML = `
      <div class="voice-practice-box">
        <div class="voice-action-row">
          ${
            micSupported
              ? `<button type="button" class="mic-btn" id="btn-mic-read">🎤 Mulai Baca (Mikrofon)</button>`
              : `<button type="button" class="mic-btn" id="btn-listen-repeat">🔊 Dengarkan &amp; Ikuti Koko</button>`
          }
          <button type="button" class="done-read-btn" id="btn-mark-read-done">✓ Aku Sudah Bisa Baca!</button>
        </div>
        <div class="voice-transcript" id="voice-transcript">
          ${
            micSupported
              ? 'Tekan tombol mikrofon lalu bacakan kalimat di atas dengan jelas.'
              : 'Tekan "Dengarkan" lalu tirukan membaca kalimatnya, setelah lancar klik "Aku Sudah Bisa Baca!".'
          }
        </div>
      </div>
    `;
  }

  // ==================== VISUAL HINTS BUILDER ====================
  function renderMathVisualHint(q) {
    const v = q.visual;
    if (!v) return;

    if (v.type === 'addition') {
      if (v.a + v.b <= 24) {
        const dotsA = Array(v.a).fill('<span class="v-dot"></span>').join('');
        const dotsB = Array(v.b).fill('<span class="v-dot v-dot--second"></span>').join('');
        el.visualHintContent.innerHTML = `
          <div>Hitung gabungan titik biru (${v.a}) dan kuning (${v.b}):</div>
          <div class="dot-row">${dotsA} <span style="margin:0 4px;">+</span> ${dotsB}</div>
        `;
      } else {
        const tensA = Math.floor(v.a / 10) * 10;
        const onesA = v.a % 10;
        const tensB = Math.floor(v.b / 10) * 10;
        const onesB = v.b % 10;
        el.visualHintContent.innerHTML = `
          <div>Pecah jadi puluhan dan satuan:</div>
          <div class="v-power-step">${tensA} + ${tensB} = ${tensA + tensB}</div>
          <div class="v-power-step">${onesA} + ${onesB} = ${onesA + onesB}</div>
          <div>Lalu gabungkan: ${tensA + tensB} + ${onesA + onesB}</div>
        `;
      }
    } else if (v.type === 'subtraction') {
      if (v.a <= 20) {
        const remain = v.a - v.b;
        const dotsRemain = Array(remain).fill('<span class="v-dot"></span>').join('');
        const dotsCrossed = Array(v.b).fill('<span class="v-dot v-dot--crossed"></span>').join('');
        el.visualHintContent.innerHTML = `
          <div>Dari ${v.a} titik, coret ${v.b} titik. Hitung sisanya:</div>
          <div class="dot-row">${dotsRemain}${dotsCrossed}</div>
        `;
      } else {
        const stepTen = Math.floor(v.b / 10) * 10;
        const stepOne = v.b % 10;
        el.visualHintContent.innerHTML = `
          <div>Kurangi pelan-pelan dalam 2 langkah:</div>
          <div class="v-power-step">${v.a} − ${stepTen} = ${v.a - stepTen}</div>
          <div class="v-power-step">${v.a - stepTen} − ${stepOne} = ?</div>
        `;
      }
    } else if (v.type === 'multiplication') {
      if (v.a <= 6 && v.b <= 6) {
        const groups = Array(v.a)
          .fill(0)
          .map(() => `<div class="v-group-box">${Array(v.b).fill('<span class="v-dot"></span>').join('')}</div>`)
          .join('');
        el.visualHintContent.innerHTML = `
          <div>${v.a} kotak, masing-masing berisi ${v.b} titik:</div>
          <div class="v-groups-wrap">${groups}</div>
        `;
      } else {
        const repeated = Array(Math.min(v.a, 8)).fill(v.b).join(' + ') + (v.a > 8 ? ' + ...' : '');
        el.visualHintContent.innerHTML = `
          <div>Perkalian adalah penjumlahan berulang:</div>
          <div class="v-power-step">${v.a} × ${v.b} = ${repeated}</div>
        `;
      }
    } else if (v.type === 'division') {
      if (v.divisor <= 6 && v.quotient <= 6) {
        const plates = Array(v.divisor)
          .fill(0)
          .map(
            (_, i) =>
              `<div class="v-group-box" title="Piring ${i + 1}">${Array(v.quotient)
                .fill('<span class="v-dot"></span>')
                .join('')}</div>`
          )
          .join('');
        el.visualHintContent.innerHTML = `
          <div>${v.dividend} benda dibagi rata ke ${v.divisor} piring:</div>
          <div class="v-groups-wrap">${plates}</div>
        `;
      } else {
        el.visualHintContent.innerHTML = `
          <div>Gunakan kebalikan perkalian:</div>
          <div class="v-power-step">${v.divisor} × [ ? ] = ${v.dividend}</div>
        `;
      }
    } else if (v.type === 'power') {
      let stepHTML = '';
      if (v.exp === 3) {
        stepHTML = `<div class="v-power-step">(${v.base} × ${v.base}) × ${v.base} = ${v.base * v.base} × ${v.base}</div>`;
      } else if (v.exp === 4) {
        const sq = v.base * v.base;
        stepHTML = `<div class="v-power-step">(${v.base} × ${v.base}) × (${v.base} × ${v.base}) = ${sq} × ${sq}</div>`;
      }
      el.visualHintContent.innerHTML = `
        <div>Uraikan pangkat menjadi perkalian berulang:</div>
        <div class="v-power-step">${v.base}<sup>${v.exp}</sup> = ${v.expanded}</div>
        ${stepHTML}
      `;
    } else if (v.type === 'numberline') {
      const minTick = Math.min(v.start, v.end, 0) - 1;
      const maxTick = Math.max(v.start, v.end, 0) + 1;
      let ticks = '';
      for (let n = minTick; n <= maxTick; n++) {
        let cls = 'nl-tick';
        if (n === v.start) cls += ' is-start';
        else if (n === 0) cls += ' is-zero';
        ticks += `<span class="${cls}">${n}</span>`;
      }
      const dir = v.end > v.start ? 'ke kanan (+)' : 'ke kiri (−)';
      el.visualHintContent.innerHTML = `
        <div class="numline-box">
          <div>Garis bilangan — mulai dari angka ungu (<strong>${v.start}</strong>), lalu melangkah <strong>${Math.abs(v.end - v.start)}</strong> langkah ${dir}:</div>
          <div class="numline-strip">${ticks}</div>
        </div>
      `;
    } else if (v.type === 'numberline_steps') {
      el.visualHintContent.innerHTML = `
        <div><strong>Langkah hitung berurutan:</strong></div>
        <div class="v-power-step" style="color:#4f46e5;border-color:#c7d2fe;">${v.stepText}</div>
      `;
    }
  }

  function renderReadingVisualHint(q) {
    const breakdown = q.words.map((syls) => syls.join('-')).join('  •  ');
    el.visualHintContent.innerHTML = `
      <div><strong>Panduan ejaan suku kata:</strong></div>
      <div class="v-power-step" style="color:#be185d;border-color:#ffd2e6;">${breakdown}</div>
      <div>Jumlah kata: <strong>${q.words.length} kata</strong>. Klik tombol <strong>Baca Pelan</strong> agar dibacakan perlahan.</div>
    `;
  }

  function renderFractionVisualHint(q) {
    const v = q.visual;
    if (!v) return;

    if (v.type === 'fraction_visual') {
      el.visualHintContent.innerHTML = `
        <div><strong>Ingat rumus pecahan:</strong></div>
        <div class="v-power-step" style="color:#0284c7;border-color:#c4e7ff;">Bagian berwarna (atas) / Total bagian (bawah)</div>
        <div>Pada gambar ada <strong>${v.num}</strong> bagian berwarna dari total <strong>${v.den}</strong> potongan sama besar.</div>
      `;
    } else if (v.type === 'fraction_op') {
      let barHTML = '';
      if (v.d1 === v.d2 && v.op === '+') {
        barHTML = `<div>Visual batang pecahan:</div>${window.KelasData.renderFractionBarHTML(v.n1 + v.n2, v.d1, v.n1)}`;
      }
      el.visualHintContent.innerHTML = `
        <div><strong>Langkah hitung:</strong></div>
        <div class="v-power-step" style="color:#0284c7;border-color:#c4e7ff;">${v.stepText}</div>
        ${barHTML}
      `;
    } else if (v.type === 'fraction_equiv') {
      const [an, ad] = v.ans.split('/').map(Number);
      el.visualHintContent.innerHTML = `
        <div>Bandingkan panjang bagian yang berwarna:</div>
        <div>${v.n1}/${v.d1}:</div>
        ${window.KelasData.renderFractionBarHTML(v.n1, v.d1)}
        <div>Pecahan senilai (${an}/${ad}):</div>
        ${window.KelasData.renderFractionBarHTML(an, ad)}
      `;
    } else {
      el.visualHintContent.innerHTML = `
        <div><strong>Langkah penyederhanaan:</strong></div>
        <div class="v-power-step" style="color:#0284c7;border-color:#c4e7ff;">${v.stepText}</div>
      `;
    }
  }

  function renderCharacterVisualHint(q) {
    el.visualHintContent.innerHTML = `
      <div><strong>Nilai karakter: ${q.valueTag}</strong></div>
      <div class="v-power-step" style="color:#c2410c;border-color:#ffd8ba;font-family:var(--font-body);font-size:0.86rem;">
        Bayangkan jika kamu berada di posisi teman atau keluargamu. Sikap mana yang membuat semua orang merasa dihargai dan senang?
      </div>
    `;
  }

  function renderLanguageVisualHint(q) {
    el.visualHintContent.innerHTML = `
      <div><strong>Kategori: ${q.category}</strong></div>
      <div class="v-power-step" style="color:var(--theme-accent-dark);border-color:var(--theme-soft-border);font-family:var(--font-body);font-size:0.86rem;">
        ${q.hintText}
      </div>
    `;
  }

  // ==================== HISTORY HELPERS ====================
  function stripTags(html) {
    return String(html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function getQuestionSummaryText(q) {
    if (q.promptSummary) return q.promptSummary;
    if (q.kind === 'math') return `${stripTags(q.exprHTML)} ?`;
    if (q.kind === 'fraction') {
      if (q.subtype === 'visual') return `Gambar pecahan (${q.num} dari ${q.den} bagian)`;
      if (q.subtype === 'op') return `${q.visual.n1}/${q.visual.d1} ${q.visual.op} ${q.visual.n2}/${q.visual.d2} = ?`;
      return stripTags(q.promptHTML);
    }
    if (q.kind === 'reading') {
      return state.readingMode === 'kuis' ? `"${q.fullSentence}" — ${q.question}` : `Membaca: "${q.fullSentence}"`;
    }
    if (q.kind === 'character') return `${q.valueTag}: ${q.question}`;
    if (q.kind === 'language') return q.prompt;
    return 'Soal Latihan';
  }

  function recordHistoryEntry(q, userAnswer, isCorrect) {
    state.sessionHistory.push({
      num: state.currentIndex + 1,
      promptText: getQuestionSummaryText(q),
      userAnswer: String(userAnswer),
      correctAnswer: String(q.answer),
      isCorrect: Boolean(isCorrect),
      explanation: q.explanation || '',
    });
  }

  function renderSummaryHistory() {
    const all = state.sessionHistory;
    const totalCount = all.length;
    const okCount = all.filter((h) => h.isCorrect).length;
    const badCount = totalCount - okCount;

    if (el.hfilterAll) el.hfilterAll.textContent = `Semua (${totalCount})`;
    if (el.hfilterCorrect) el.hfilterCorrect.textContent = `Benar (${okCount})`;
    if (el.hfilterWrong) el.hfilterWrong.textContent = `Salah (${badCount})`;

    document.querySelectorAll('.hfilter-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.hfilter === state.historyFilter);
    });

    const filtered = all.filter((item) => {
      if (state.historyFilter === 'correct') return item.isCorrect;
      if (state.historyFilter === 'wrong') return !item.isCorrect;
      return true;
    });

    if (!el.summaryHistoryList) return;

    if (filtered.length === 0) {
      const emptyMsg =
        state.historyFilter === 'wrong'
          ? 'Hebat! Tidak ada jawaban yang salah pada sesi ini 🎉'
          : 'Belum ada data pada filter ini.';
      el.summaryHistoryList.innerHTML = `<div class="history-empty">${emptyMsg}</div>`;
      return;
    }

    el.summaryHistoryList.innerHTML = filtered
      .map((item) => {
        const statusCls = item.isCorrect ? 'is-correct' : 'is-wrong';
        const pillCls = item.isCorrect ? 'history-status-pill--ok' : 'history-status-pill--bad';
        const pillLabel = item.isCorrect ? '✓ Benar' : '✗ Salah';
        const keyHTML = item.isCorrect
          ? ''
          : `<span class="history-ans-key">Kunci: <strong>${item.correctAnswer}</strong></span>`;

        return `
          <div class="history-item ${statusCls}">
            <div class="history-item-left">
              <span class="history-num">${item.num}</span>
              <div class="history-item-body">
                <div class="history-prompt">${item.promptText}</div>
                <div class="history-answers">
                  <span class="history-ans-user ${item.isCorrect ? 'is-ok' : 'is-bad'}">
                    Jawabanmu: <strong>${item.userAnswer}</strong>
                  </span>
                  ${keyHTML}
                </div>
              </div>
            </div>
            <span class="history-status-pill ${pillCls}">${pillLabel}</span>
          </div>
        `;
      })
      .join('');
  }

  // ==================== ANSWER HANDLING ====================
  function handleChoiceClick(btn) {
    if (state.answered) return;
    state.answered = true;

    const q = state.questions[state.currentIndex];
    const chosenVal = btn.dataset.choiceVal;
    const isCorrect = String(q.answer) === String(chosenVal);

    // Disable all buttons and mark styles
    const allBtns = Array.from(el.answersArea.querySelectorAll('.choice-btn'));
    allBtns.forEach((b) => {
      b.disabled = true;
      const val = b.dataset.choiceVal;
      if (String(val) === String(q.answer)) {
        b.classList.add('is-correct');
      } else if (b === btn && !isCorrect) {
        b.classList.add('is-wrong');
      } else {
        b.classList.add('is-dimmed');
      }
    });

    // Update math answer slot if present
    const slot = document.getElementById('math-answer-slot');
    if (slot) {
      const displayVal = isCorrect ? String(q.answer) : chosenVal;
      if (q.kind === 'fraction') {
        slot.innerHTML = window.KelasData.formatFracChoice(displayVal);
      } else {
        slot.textContent = displayVal;
      }
      slot.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    }

    recordHistoryEntry(q, chosenVal, isCorrect);
    finishQuestionStep(isCorrect, q.explanation);
  }

  function finishQuestionStep(isCorrect, explanationText) {
    state.answered = true;
    state.progress.solved += 1;

    if (isCorrect) {
      state.sessionCorrect += 1;
      state.progress.stars += 1;
      state.progress.starsByTopic[state.activeTopicId] =
        (state.progress.starsByTopic[state.activeTopicId] || 0) + 1;

      window.KelasAudio.playCorrect();
      el.practiceMascotSlot.innerHTML = window.KokoMascot.render('celebrate', 124);
      el.companionTitle.textContent = 'Yeay! Hebat sekali!';
      el.feedbackBar.classList.remove('is-wrong');
      el.feedbackEmoji.textContent = '🎉';
      el.feedbackTitle.textContent = 'Benar! +1 Bintang ⭐';
      el.feedbackDetail.textContent = explanationText;
      launchMiniConfetti(16);
    } else {
      window.KelasAudio.playWrong();
      el.practiceMascotSlot.innerHTML = window.KokoMascot.render('encourage', 124);
      el.companionTitle.textContent = 'Tetap semangat ya!';
      el.feedbackBar.classList.add('is-wrong');
      el.feedbackEmoji.textContent = '💡';
      el.feedbackTitle.textContent = 'Hampir tepat! Yuk lihat jawabannya:';
      el.feedbackDetail.textContent = explanationText;
    }

    saveProgress();

    const isLast = state.currentIndex >= state.questions.length - 1;
    el.nextQuestionBtn.textContent = isLast ? 'Lihat Hasil Latihan 🏆' : 'Soal Berikutnya →';
    el.feedbackBar.classList.remove('is-hidden');
  }

  function goToNextQuestion() {
    window.KelasAudio.playClick();
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      showSessionSummary();
    }
  }

  function showSessionSummary() {
    stopVoiceRecognition();
    window.KelasAudio.stopSpeaking();
    window.KelasAudio.playCelebration();

    const total = state.questions.length;
    const correct = state.sessionCorrect;
    const accuracy = Math.round((correct / total) * 100);

    // Record session completion
    state.progress.completedByTopic[state.activeTopicId] =
      (state.progress.completedByTopic[state.activeTopicId] || 0) + 1;
    if (correct === total) {
      state.progress.perfectSessions += 1;
    }
    saveProgress();

    el.practiceWorkspace.classList.add('is-hidden');
    el.readingModeTabs.classList.add('is-hidden');
    el.summaryCard.classList.remove('is-hidden');

    el.summaryMascotSlot.innerHTML = window.KokoMascot.render('celebrate', 136);
    el.summaryScore.textContent = `${correct} / ${total}`;
    el.summaryStars.textContent = `+${correct} ⭐`;
    el.summaryAccuracy.textContent = `${accuracy}%`;

    if (accuracy === 100) {
      el.summaryTitle.textContent = 'Sempurna! Juara Kelas Kecil! 🏆';
      el.summarySubtitle.textContent = 'Semua 10 jawabanmu benar tanpa salah. Keren sekali!';
    } else if (accuracy >= 60) {
      el.summaryTitle.textContent = 'Keren banget! Terus berlatih ya! 🌟';
      el.summarySubtitle.textContent = 'Lihat riwayat jawaban di bawah untuk meninjau hasilmu!';
    } else {
      el.summaryTitle.textContent = 'Bagus sudah mencoba! 💪';
      el.summarySubtitle.textContent = 'Cek riwayat jawaban di bawah supaya latihan berikutnya makin jago!';
    }

    state.historyFilter = 'all';
    renderSummaryHistory();
    launchMiniConfetti(42);
  }

  // ==================== READING AUDIO & VOICE RECOGNITION ====================
  function updateSyllableButtonUI() {
    el.btnToggleSyllable.classList.toggle('is-toggled', state.showSyllables);
    el.btnToggleSyllable.textContent = state.showSyllables ? '✂️ Suku Kata: ON' : '✂️ Suku Kata: OFF';
  }

  function highlightReadingWord(idx) {
    const chips = el.questionStage.querySelectorAll('.word-chip');
    chips.forEach((chip, i) => {
      chip.classList.toggle('is-speaking', i === idx);
    });
  }

  function clearReadingHighlights() {
    el.questionStage.querySelectorAll('.word-chip').forEach((chip) => {
      chip.classList.remove('is-speaking');
    });
  }

  function playCurrentSentence(rate = 0.92) {
    const q = state.questions[state.currentIndex];
    if (!q || q.kind !== 'reading') return;

    window.KelasAudio.speakText(q.fullSentence, {
      rate,
      wordsCount: q.plainWords.length,
      onWordIndex: (idx) => highlightReadingWord(idx),
      onEnd: () => clearReadingHighlights(),
    });
  }

  function normalizeIndoWord(w) {
    return String(w || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  }

  function stopVoiceRecognition() {
    if (state.activeRecognizer) {
      try {
        state.activeRecognizer.abort();
      } catch {
        // ignore
      }
      state.activeRecognizer = null;
    }
    state.isListening = false;
    const micBtn = document.getElementById('btn-mic-read');
    if (micBtn) {
      micBtn.classList.remove('is-listening');
      micBtn.textContent = '🎤 Mulai Baca (Mikrofon)';
    }
  }

  function toggleVoiceRecognition() {
    if (state.answered) return;
    if (state.isListening) {
      stopVoiceRecognition();
      return;
    }

    const q = state.questions[state.currentIndex];
    const micBtn = document.getElementById('btn-mic-read');
    const transcriptEl = document.getElementById('voice-transcript');

    const rec = window.KelasAudio.createRecognizer({
      onResult: (transcript, isFinal) => {
        if (transcriptEl) {
          transcriptEl.textContent = `Terdengar: "${transcript}"`;
        }
        const spokenTokens = transcript.split(/\s+/).map(normalizeIndoWord).filter(Boolean);
        let matchedCount = 0;

        const chips = el.questionStage.querySelectorAll('.word-chip');
        chips.forEach((chip, idx) => {
          const target = normalizeIndoWord(q.plainWords[idx]);
          if (spokenTokens.includes(target)) {
            chip.classList.add('is-matched');
            matchedCount += 1;
          }
        });

        const ratio = matchedCount / q.plainWords.length;
        if (ratio >= 0.7 || (isFinal && ratio >= 0.6)) {
          stopVoiceRecognition();
          if (!state.answered) {
            recordHistoryEntry(q, 'Dibaca lancar (Suara)', true);
            finishQuestionStep(true, `Hebat! Kamu membaca kalimat "${q.fullSentence}" dengan lancar!`);
          }
        }
      },
      onError: () => {
        stopVoiceRecognition();
        if (transcriptEl) {
          transcriptEl.textContent = 'Mikrofon tidak aktif. Kamu bisa klik "Aku Sudah Bisa Baca!" setelah berlatih.';
        }
      },
      onEnd: () => {
        stopVoiceRecognition();
      },
    });

    if (!rec) return;
    state.activeRecognizer = rec;
    state.isListening = true;
    if (micBtn) {
      micBtn.classList.add('is-listening');
      micBtn.textContent = '🔴 Mendengarkan... (Klik untuk stop)';
    }
    if (transcriptEl) {
      transcriptEl.textContent = 'Silakan baca kalimat di atas dengan jelas ya...';
    }
    try {
      rec.start();
    } catch {
      stopVoiceRecognition();
    }
  }

  // ==================== CONFETTI EFFECT ====================
  function launchMiniConfetti(count = 20) {
    const colors = ['#4c7cf3', '#ef5b5b', '#f0a828', '#8e5ef0', '#18b581', '#ec5b99', '#fde047'];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      piece.style.transform = `scale(${0.7 + Math.random() * 0.7})`;
      el.confettiLayer.appendChild(piece);
      setTimeout(() => piece.remove(), 2100);
    }
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Difficulty selection on Dashboard
    document.querySelectorAll('.diff-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.KelasAudio.playClick();
        state.difficulty = btn.dataset.difficulty;
        syncDifficultyButtons();
      });
    });

    // Difficulty switch inside Practice
    document.querySelectorAll('.pdiff-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextDiff = btn.dataset.pdiff;
        if (nextDiff === state.difficulty) return;
        state.difficulty = nextDiff;
        startTopic(state.activeTopicId);
      });
    });

    // Start topic card click (delegated)
    el.learningCardsGrid.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-start-topic]');
      if (!btn) return;
      startTopic(btn.dataset.startTopic);
    });

    // Reading mode tabs
    document.querySelectorAll('.rmode-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextMode = tab.dataset.rmode;
        if (nextMode === state.readingMode) return;
        window.KelasAudio.playClick();
        state.readingMode = nextMode;
        syncReadingModeTabs();
        renderCurrentQuestion();
      });
    });

    // Reading controls (normal, slow, syllable toggle)
    el.btnReadNormal.addEventListener('click', () => playCurrentSentence(0.92));
    el.btnReadSlow.addEventListener('click', () => playCurrentSentence(0.62));
    el.btnToggleSyllable.addEventListener('click', () => {
      window.KelasAudio.playClick();
      state.showSyllables = !state.showSyllables;
      updateSyllableButtonUI();
      const q = state.questions[state.currentIndex];
      if (q && q.kind === 'reading') {
        renderReadingStage(q);
      }
    });

    // Tap individual word in reading stage, Budi Pekerti story, OR Language audio
    el.questionStage.addEventListener('click', (ev) => {
      if (ev.target.closest('#btn-speak-story')) {
        const q = state.questions[state.currentIndex];
        if (q && q.kind === 'character') {
          window.KelasAudio.speakText(`${q.story} ${q.question}`, { rate: 0.92 });
        }
        return;
      }
      if (ev.target.closest('#btn-speak-lang')) {
        const q = state.questions[state.currentIndex];
        if (q && q.kind === 'language') {
          window.KelasAudio.speakText(q.speak || q.prompt, {
            lang: q.audioLang || 'id-ID',
            rate: q.audioLang === 'en-US' ? 0.88 : 0.92,
          });
        }
        return;
      }
      const chip = ev.target.closest('.word-chip');
      if (!chip) return;
      const idx = Number(chip.dataset.wordIdx);
      const word = chip.dataset.wordPlain;
      highlightReadingWord(idx);
      window.KelasAudio.speakText(word, {
        rate: 0.78,
        onEnd: () => clearReadingHighlights(),
      });
    });

    // Answers area delegation (choices OR voice buttons)
    el.answersArea.addEventListener('click', (ev) => {
      const choiceBtn = ev.target.closest('.choice-btn');
      if (choiceBtn) {
        handleChoiceClick(choiceBtn);
        return;
      }
      if (ev.target.closest('#btn-mic-read')) {
        toggleVoiceRecognition();
        return;
      }
      if (ev.target.closest('#btn-listen-repeat')) {
        playCurrentSentence(0.75);
        return;
      }
      if (ev.target.closest('#btn-mark-read-done')) {
        if (state.answered) return;
        const q = state.questions[state.currentIndex];
        el.questionStage.querySelectorAll('.word-chip').forEach((c) => c.classList.add('is-matched'));
        recordHistoryEntry(q, 'Sudah bisa membaca', true);
        finishQuestionStep(true, `Mantap! Kamu berhasil membaca: "${q.fullSentence}"`);
      }
    });

    // History filter buttons on Summary screen
    document.querySelectorAll('.hfilter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.KelasAudio.playClick();
        state.historyFilter = btn.dataset.hfilter;
        renderSummaryHistory();
      });
    });

    // Next question button
    el.nextQuestionBtn.addEventListener('click', goToNextQuestion);

    // Visual hint toggle
    el.toggleVisualHintBtn.addEventListener('click', () => {
      window.KelasAudio.playClick();
      state.visualHintOpen = !state.visualHintOpen;
      el.visualHintWrap.classList.toggle('is-hidden', !state.visualHintOpen);
      el.toggleVisualHintBtn.textContent = state.visualHintOpen
        ? '🙈 Sembunyikan bantuan visual'
        : '💡 Lihat bantuan visual';
      if (state.visualHintOpen && !state.answered) {
        el.practiceMascotSlot.innerHTML = window.KokoMascot.render('thinking', 124);
      }
    });

    // Speak hint button
    el.speakHintBtn.addEventListener('click', () => {
      const q = state.questions[state.currentIndex];
      if (q) {
        window.KelasAudio.speakText(q.hintText, { rate: 0.92 });
      }
    });

    // Navigation back to dashboard
    el.backToDashboardBtn.addEventListener('click', () => {
      window.KelasAudio.playClick();
      showDashboard();
    });
    el.practiceBrandHome.addEventListener('click', () => {
      window.KelasAudio.playClick();
      showDashboard();
    });
    document.getElementById('brand-home-btn').addEventListener('click', (ev) => {
      ev.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Summary actions
    el.btnPlayAgain.addEventListener('click', () => startTopic(state.activeTopicId));
    el.btnSummaryHome.addEventListener('click', () => {
      window.KelasAudio.playClick();
      showDashboard();
    });

    // Sound toggles
    [el.soundToggleHome, el.soundTogglePractice].forEach((btn) => {
      btn.addEventListener('click', () => {
        state.progress.soundEnabled = !state.progress.soundEnabled;
        saveProgress();
        syncSoundUI();
        if (state.progress.soundEnabled) window.KelasAudio.playClick();
      });
    });

    // Koko home greeting button
    let tipIdx = 0;
    el.kokoGreetBtn.addEventListener('click', () => {
      window.KelasAudio.playClick();
      tipIdx = (tipIdx + 1) % KOKO_TIPS.length;
      const tip = KOKO_TIPS[tipIdx];
      el.kokoDailyTip.textContent = tip;
      el.kokoCardMascot.innerHTML = window.KokoMascot.render(tipIdx % 2 === 0 ? 'waving' : 'celebrate', 110);
      window.KelasAudio.speakText(tip.replace(/"/g, ''), { rate: 0.95 });
    });

    // Reset progress
    el.resetProgressBtn.addEventListener('click', () => {
      const ok = window.confirm('Ingin mengatur ulang semua bintang dan lencana dari awal?');
      if (!ok) return;
      state.progress = defaultProgress();
      saveProgress();
      syncSoundUI();
      refreshDashboard();
    });

    // Keyboard shortcuts inside practice view
    window.addEventListener('keydown', (ev) => {
      if (el.practiceView.classList.contains('is-hidden')) return;
      if (el.summaryCard && !el.summaryCard.classList.contains('is-hidden')) return;

      if (ev.key === 'Escape') {
        showDashboard();
        return;
      }

      if (!state.answered) {
        const keyMap = { a: 0, A: 0, '1': 0, b: 1, B: 1, '2': 1, c: 2, C: 2, '3': 2 };
        if (ev.key in keyMap) {
          const btn = el.answersArea.querySelector(`.choice-btn[data-choice-idx="${keyMap[ev.key]}"]`);
          if (btn && !btn.disabled) btn.click();
        }
      } else if (ev.key === 'Enter' || ev.key === ' ') {
        if (!el.feedbackBar.classList.contains('is-hidden')) {
          ev.preventDefault();
          goToNextQuestion();
        }
      }
    });
  }

  // ==================== INIT ====================
  function init() {
    syncSoundUI();
    renderDashboardMascots();
    refreshDashboard();
    bindEvents();
  }

  init();
})();

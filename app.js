/* ==========================================================================
   Архитектура ИС — Тренажёр билетов (режим ГАИ: Выучил / Не выучил) + Экзамен
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "ais_anki_state_v1";
  const THEME_KEY = "ais_anki_theme_v1";

  // Map id -> card for O(1) lookup
  const CARD_MAP = new Map(CARDS.map((c) => [c.id, c]));
  const BLOCK_MAP = new Map(BLOCKS.map((b) => [b.id, b]));

  /* ==================== PERSISTENT STATE ==================== */
  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function defaultCardState() {
    return {
      status: "new", // "new" | "wrong" | "learned"
      wrongCount: 0
    };
  }

  function normalizeCardState(raw) {
    if (!raw || typeof raw !== "object") return defaultCardState();
    let status = raw.status;
    if (status === "review" || status === "learned") status = "learned";
    else if (status === "learning" || status === "wrong") status = "wrong";
    else status = "new";
    return {
      status,
      wrongCount: Number(raw.wrongCount) || 0
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && parsed.cards) {
          const migratedCards = {};
          for (const [id, st] of Object.entries(parsed.cards)) {
            migratedCards[id] = normalizeCardState(st);
          }
          parsed.cards = migratedCards;
          if (!parsed.daily || parsed.daily.date !== todayStr()) {
            parsed.daily = { date: todayStr(), count: 0 };
          }
          return parsed;
        }
      }
    } catch (_) {
      // Fallback to fresh state
    }
    return {
      cards: {},
      daily: { date: todayStr(), count: 0 }
    };
  }

  let appState = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function getCardState(id) {
    if (!appState.cards[id]) {
      appState.cards[id] = defaultCardState();
    } else {
      const s = appState.cards[id];
      if (s.status !== "new" && s.status !== "wrong" && s.status !== "learned") {
        appState.cards[id] = normalizeCardState(s);
      }
    }
    return appState.cards[id];
  }

  function incrementToday() {
    const t = todayStr();
    if (!appState.daily || appState.daily.date !== t) {
      appState.daily = { date: t, count: 0 };
    }
    appState.daily.count += 1;
  }

  /* ==================== HELPERS ==================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function isCardUnlearned(state) {
    return state.status !== "learned";
  }

  function getDeckCards(deckId) {
    if (deckId === "all") return CARDS.slice();
    if (deckId === "calc") return CARDS.filter((c) => c.tags.includes("calc"));
    if (deckId === "labfix") return CARDS.filter((c) => c.tags.includes("lab") || c.tags.includes("fixed"));
    if (deckId === "hard") {
      return CARDS.filter((c) => getCardState(c.id).status === "wrong");
    }
    if (deckId.startsWith("block-")) {
      const bId = Number(deckId.replace("block-", ""));
      return CARDS.filter((c) => c.block === bId);
    }
    return CARDS.slice();
  }

  function getDeckTitle(deckId) {
    if (deckId === "all") return "Все 140 вопросов";
    if (deckId === "calc") return "Расчёты и формулы";
    if (deckId === "labfix") return "Лабы и важные правки";
    if (deckId === "hard") return "Мои ошибки («Не выучил»)";
    if (deckId.startsWith("block-")) {
      const b = BLOCK_MAP.get(Number(deckId.replace("block-", "")));
      return b ? `${b.title} · ${b.topic}` : "Билет";
    }
    return "Билет";
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  /* ==================== THEME & NAVIGATION ==================== */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("themeIcon").textContent = theme === "dark" ? "☀️" : "🌙";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  let currentView = "decks";

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${viewName}`).classList.add("active");
    document.querySelectorAll(".nav-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.view === viewName);
    });

    if (viewName === "decks") {
      renderDashboard();
    } else if (viewName === "study") {
      if (!studySession.deckId) {
        startStudyDeck("all", false);
      } else {
        renderStudyCard();
      }
    } else if (viewName === "browse") {
      renderBrowse();
    }
  }

  /* ==================== DASHBOARD RENDERING ==================== */
  function renderDashboard() {
    let countNew = 0;
    let countWrong = 0;
    let countLearned = 0;

    for (const card of CARDS) {
      const s = getCardState(card.id);
      if (s.status === "new") countNew++;
      else if (s.status === "wrong") countWrong++;
      else countLearned++;
    }

    const countRemaining = countNew + countWrong;
    const pct = Math.round((countLearned / CARDS.length) * 100);
    const circ = 2 * Math.PI * 50; // 314.16
    document.getElementById("masteryRing").style.strokeDashoffset = String(circ * (1 - pct / 100));
    document.getElementById("masteryPct").textContent = `${pct}%`;

    document.getElementById("statNew").textContent = countNew;
    document.getElementById("statLearning").textContent = countWrong;
    document.getElementById("statMastered").textContent = countLearned;
    document.getElementById("statToday").textContent = appState.daily.date === todayStr() ? appState.daily.count : 0;
    document.getElementById("navDueBadge").textContent = countRemaining;

    // Special decks
    const specialDefs = [
      {
        id: "calc",
        title: "Только расчёты (15)",
        sub: "MTBF, связи, M/M/1, Амдал, USL, Литтл, кворум, DREAD, Burn Rate",
        color: "#38bdf8"
      },
      {
        id: "labfix",
        title: "Лабы и правки",
        sub: "№111 realm-export.json, №37 RFC 7807, MADR, tflint, Token Relay, ZAP",
        color: "#f59e0b"
      },
      {
        id: "hard",
        title: "Мои ошибки («Не выучил»)",
        sub: "Вопросы с отметкой «Не выучил» — добивай до нуля",
        color: "#f43f5e"
      }
    ];

    const specialGrid = document.getElementById("specialDecksGrid");
    specialGrid.innerHTML = specialDefs
      .map((def) => {
        const list = getDeckCards(def.id);
        const remaining = list.filter((c) => isCardUnlearned(getCardState(c.id))).length;
        const learned = list.length - remaining;
        const p = list.length ? Math.round((learned / list.length) * 100) : 100;
        let pillText = "";
        let pillClass = "";
        if (def.id === "hard") {
          pillText = list.length === 0 ? "Ошибок нет ✓" : `Исправить: ${list.length}`;
          pillClass = list.length === 0 ? "done" : "";
        } else {
          pillText = remaining > 0 ? `Осталось: ${remaining}` : "Сдано ✓";
          pillClass = remaining === 0 ? "done" : "";
        }
        return `
          <div class="deck-card" data-open-deck="${def.id}" role="button" tabindex="0">
            <div class="deck-accent-bar" style="background:${def.color}"></div>
            <div class="deck-top">
              <div>
                <div class="deck-title">${escapeHtml(def.title)}</div>
                <div class="deck-sub">${escapeHtml(def.sub)}</div>
              </div>
              <span class="deck-due-pill ${pillClass}">${pillText}</span>
            </div>
            <div class="deck-progress"><div class="deck-progress-fill" style="width:${p}%;background:${def.color}"></div></div>
            <div class="deck-bottom">
              <span>Всего: ${list.length}</span>
              <span>Выучено: ${learned}/${list.length}</span>
            </div>
          </div>
        `;
      })
      .join("");

    // 7 Lecture Blocks
    const lectureGrid = document.getElementById("lectureDecksGrid");
    lectureGrid.innerHTML = BLOCKS.map((b) => {
      const deckId = `block-${b.id}`;
      const list = getDeckCards(deckId);
      const remaining = list.filter((c) => isCardUnlearned(getCardState(c.id))).length;
      const learned = list.length - remaining;
      const p = Math.round((learned / list.length) * 100);
      const pillText = remaining > 0 ? `Осталось: ${remaining}` : "Сдано ✓";
      const pillClass = remaining === 0 ? "done" : "";
      return `
        <div class="deck-card" data-open-deck="${deckId}" role="button" tabindex="0">
          <div class="deck-accent-bar" style="background:${b.color}"></div>
          <div class="deck-top">
            <div>
              <div class="deck-title">${escapeHtml(b.title)} · ${escapeHtml(b.topic)}</div>
              <div class="deck-sub">Вопросы ${b.range}</div>
            </div>
            <span class="deck-due-pill ${pillClass}">${pillText}</span>
          </div>
          <div class="deck-progress"><div class="deck-progress-fill" style="width:${p}%;background:${b.color}"></div></div>
          <div class="deck-bottom">
            <span>Прогресс: ${p}%</span>
            <span>Выучено: ${learned}/${list.length}</span>
          </div>
        </div>
      `;
    }).join("");

    document.querySelectorAll("[data-open-deck]").forEach((el) => {
      el.addEventListener("click", () => {
        const dId = el.getAttribute("data-open-deck");
        const list = getDeckCards(dId);
        if (list.length === 0) {
          showToast("В «Ошибках» сейчас 0 вопросов — всё чисто!");
          return;
        }
        const remaining = list.filter((c) => isCardUnlearned(getCardState(c.id))).length;
        startStudyDeck(dId, remaining === 0);
        switchView("study");
      });
    });
  }

  /* ==================== STUDY ENGINE (ГАИ 2-BUTTON MODE) ==================== */
  const studySession = {
    deckId: null,
    includeLearned: false,
    queue: [],
    currentCardId: null,
    flipped: false,
    hintOpen: false,
    doneInSession: 0,
    undoStack: []
  };

  function startStudyDeck(deckId, forceAll) {
    const deckCards = getDeckCards(deckId);
    const chkAll = document.getElementById("chkIncludeLearned");
    if (typeof forceAll === "boolean") {
      chkAll.checked = forceAll;
    }
    const includeLearned = chkAll.checked;
    const shouldShuffle = document.getElementById("chkShuffle").checked;

    let selected;
    if (includeLearned) {
      selected = deckCards.map((c) => c.id);
    } else {
      selected = deckCards
        .filter((c) => isCardUnlearned(getCardState(c.id)))
        .map((c) => c.id);
    }

    if (shouldShuffle) {
      selected = shuffle(selected);
    }

    studySession.deckId = deckId;
    studySession.includeLearned = includeLearned;
    studySession.queue = selected;
    studySession.currentCardId = selected.length ? selected.shift() : null;
    studySession.flipped = false;
    studySession.hintOpen = false;
    studySession.doneInSession = 0;
    studySession.undoStack = [];

    document.getElementById("studyDeckTitle").textContent = getDeckTitle(deckId);
    document.getElementById("studyDeckMeta").textContent = includeLearned
      ? "Все вопросы блока подряд"
      : "Режим ГАИ: учим до 100% без лишних повторов";

    renderStudyCard();
  }

  function updateQueueCounters() {
    const remainingIds = studySession.currentCardId
      ? [studySession.currentCardId, ...studySession.queue]
      : [];
    let qNew = 0;
    let qWrong = 0;
    for (const id of remainingIds) {
      const s = getCardState(id);
      if (s.status === "new") qNew++;
      else if (s.status === "wrong") qWrong++;
    }
    document.getElementById("qNew").textContent = qNew;
    document.getElementById("qLearn").textContent = qWrong;
    document.getElementById("qDue").textContent = remainingIds.length;

    const total = Math.max(1, studySession.doneInSession + remainingIds.length);
    const pct = Math.round((studySession.doneInSession / total) * 100);
    document.getElementById("sessionProgressFill").style.width = `${pct}%`;
    document.getElementById("sessionDoneText").textContent = `Выучено в сессии: ${studySession.doneInSession}`;
    document.getElementById("btnUndoRating").disabled = studySession.undoStack.length === 0;
  }

  function renderStudyCard() {
    updateQueueCounters();

    const stage = document.getElementById("studyCardContainer");
    const finished = document.getElementById("studyFinished");

    if (!studySession.currentCardId) {
      stage.classList.add("hidden");
      finished.classList.remove("hidden");
      document.getElementById("finishedSummary").textContent =
        studySession.doneInSession > 0
          ? `Все вопросы в этом билете отмечены как «Выучил» (выучено за проход: ${studySession.doneInSession}).`
          : "Все вопросы в этом билете уже выучены! Можно пройти блок заново целиком или перейти к экзамену 40/140.";
      return;
    }

    stage.classList.remove("hidden");
    finished.classList.add("hidden");

    const card = CARD_MAP.get(studySession.currentCardId);
    const state = getCardState(card.id);
    const block = BLOCK_MAP.get(card.block);

    // Badges
    const badges = [`<span class="tag">${escapeHtml(block.title)} · ${escapeHtml(block.topic)}</span>`];
    if (card.tags.includes("calc")) badges.push(`<span class="tag tag-calc">Расчёт</span>`);
    if (card.tags.includes("lab")) badges.push(`<span class="tag tag-lab">Из лабы</span>`);
    if (card.tags.includes("fixed")) badges.push(`<span class="tag tag-fixed">Важная правка</span>`);
    if (state.status === "wrong") badges.push(`<span class="tag tag-hard">Повтор ошибки</span>`);
    else if (state.wrongCount > 0) badges.push(`<span class="tag tag-hard">Ошибок: ${state.wrongCount}</span>`);

    document.getElementById("cardBadges").innerHTML = badges.join("");
    document.getElementById("cardNumber").textContent = `№${card.id}`;
    document.getElementById("cardQuestion").textContent = card.question;

    // Hint
    const hintArea = document.getElementById("hintArea");
    const hintBox = document.getElementById("hintBox");
    const btnToggleHint = document.getElementById("btnToggleHint");
    hintBox.textContent = card.hint;
    if (studySession.flipped) {
      hintArea.classList.add("hidden");
    } else {
      hintArea.classList.remove("hidden");
      hintBox.classList.toggle("hidden", !studySession.hintOpen);
      btnToggleHint.innerHTML = studySession.hintOpen
        ? `Скрыть подсказку <kbd>H</kbd>`
        : `Показать подсказку <kbd>H</kbd>`;
    }

    // Answer section
    const ansSec = document.getElementById("cardAnswerSection");
    const revealBar = document.getElementById("revealBar");
    const ratingBar = document.getElementById("ratingBar");

    if (studySession.flipped) {
      ansSec.classList.remove("hidden");
      revealBar.classList.add("hidden");
      ratingBar.classList.remove("hidden");

      document.getElementById("cardAnswer").textContent = card.answer;

      const formulaEl = document.getElementById("cardFormula");
      if (card.formula) {
        formulaEl.textContent = card.formula;
        formulaEl.classList.remove("hidden");
      } else {
        formulaEl.classList.add("hidden");
      }

      const noteEl = document.getElementById("cardNote");
      if (card.note) {
        noteEl.textContent = `⚠️ ${card.note}`;
        noteEl.classList.remove("hidden");
      } else {
        noteEl.classList.add("hidden");
      }

      document.getElementById("cardMnemonic").innerHTML = `<strong>Как запомнить:</strong> ${escapeHtml(card.hint)}`;
      document.getElementById("cardSource").textContent = `Источник: ${card.source}`;

      const qLen = studySession.queue.length;
      document.getElementById("intNo").textContent = qLen === 0 ? "повторить сразу" : `в конец круга (через ${qLen})`;
      document.getElementById("intYes").textContent = "засчитать ✓";
    } else {
      ansSec.classList.add("hidden");
      revealBar.classList.remove("hidden");
      ratingBar.classList.add("hidden");
    }
  }

  function revealCurrentCard() {
    if (!studySession.currentCardId || studySession.flipped) return;
    studySession.flipped = true;
    renderStudyCard();
  }

  function rateCurrentCard(choice) {
    if (!studySession.currentCardId || !studySession.flipped) return;
    const cardId = studySession.currentCardId;
    const prevState = { ...getCardState(cardId) };

    // Push undo snapshot
    studySession.undoStack.push({
      cardId,
      prevState,
      prevQueue: studySession.queue.slice(),
      prevDone: studySession.doneInSession,
      prevDaily: { ...appState.daily }
    });
    if (studySession.undoStack.length > 30) studySession.undoStack.shift();

    if (choice === "no") {
      appState.cards[cardId] = {
        status: "wrong",
        wrongCount: (prevState.wrongCount || 0) + 1
      };
      // Strictly append to the very end of the current pass
      if (!studySession.queue.includes(cardId)) {
        studySession.queue.push(cardId);
      }
    } else {
      appState.cards[cardId] = {
        status: "learned",
        wrongCount: prevState.wrongCount || 0
      };
      studySession.doneInSession += 1;
    }

    incrementToday();
    saveState();

    studySession.currentCardId = studySession.queue.length ? studySession.queue.shift() : null;
    studySession.flipped = false;
    studySession.hintOpen = false;

    renderStudyCard();
    updateNavDueBadge();
  }

  function undoLastRating() {
    if (!studySession.undoStack.length) return;
    const snap = studySession.undoStack.pop();
    appState.cards[snap.cardId] = snap.prevState;
    appState.daily = snap.prevDaily;
    saveState();

    studySession.queue = snap.prevQueue;
    studySession.currentCardId = snap.cardId;
    studySession.doneInSession = snap.prevDone;
    studySession.flipped = false;
    studySession.hintOpen = false;

    renderStudyCard();
    updateNavDueBadge();
    showToast("Последний ответ отменён");
  }

  function updateNavDueBadge() {
    let remaining = 0;
    for (const c of CARDS) {
      if (isCardUnlearned(getCardState(c.id))) remaining++;
    }
    document.getElementById("navDueBadge").textContent = remaining;
  }

  /* ==================== QUIZ SIMULATOR (40 / 140) ==================== */
  const quizState = {
    active: false,
    items: [], // { card, options: [string], chosen: null|string, correct: bool }
    index: 0,
    mode: "instant", // "instant" | "exam"
    timerSec: 0,
    timerId: null
  };

  function pickQuizCards(deckVal, count) {
    if (deckVal === "proportional") {
      // Evenly spread across 7 blocks
      const target = Math.min(count, CARDS.length);
      const perBlock = Math.floor(target / BLOCKS.length);
      let extra = target - perBlock * BLOCKS.length;
      const picked = [];
      for (const b of BLOCKS) {
        const pool = shuffle(CARDS.filter((c) => c.block === b.id));
        const take = perBlock + (extra > 0 ? 1 : 0);
        if (extra > 0) extra--;
        picked.push(...pool.slice(0, take));
      }
      return shuffle(picked);
    }

    let pool;
    if (deckVal === "all") pool = CARDS.slice();
    else if (deckVal === "calc") pool = getDeckCards("calc");
    else if (deckVal === "lab") pool = getDeckCards("labfix");
    else if (deckVal === "hard") pool = getDeckCards("hard");
    else pool = getDeckCards(deckVal);

    return shuffle(pool).slice(0, Math.min(count, pool.length));
  }

  function startQuiz(overrideDeck, overrideCount) {
    const deckVal = overrideDeck || document.getElementById("quizDeckSelect").value;
    const countVal = overrideCount || Number(document.getElementById("quizCountSelect").value);
    const modeVal = document.getElementById("quizInstantFeedback").value;

    const picked = pickQuizCards(deckVal, countVal);
    if (!picked.length) {
      showToast("В выбранной колоде нет вопросов (например, пока нет ошибок).");
      return;
    }

    quizState.active = true;
    quizState.mode = modeVal;
    quizState.index = 0;
    quizState.timerSec = 0;
    quizState.items = picked.map((card) => {
      // Ensure unique options
      const opts = [card.answer];
      for (const d of card.distractors) {
        if (!opts.includes(d)) opts.push(d);
      }
      return {
        card,
        options: shuffle(opts),
        chosen: null,
        correct: false
      };
    });

    clearInterval(quizState.timerId);
    quizState.timerId = setInterval(() => {
      quizState.timerSec += 1;
      document.getElementById("quizTimer").textContent = formatTime(quizState.timerSec);
    }, 1000);

    document.getElementById("quizSetup").classList.add("hidden");
    document.getElementById("quizResults").classList.add("hidden");
    document.getElementById("quizActive").classList.remove("hidden");
    document.getElementById("quizTimer").textContent = "00:00";

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const total = quizState.items.length;
    const item = quizState.items[quizState.index];
    const card = item.card;
    const block = BLOCK_MAP.get(card.block);

    document.getElementById("quizCounter").textContent = `Вопрос ${quizState.index + 1} из ${total}`;
    const correctSoFar = quizState.items.filter((x) => x.chosen !== null && x.correct).length;
    document.getElementById("quizLiveScore").textContent =
      quizState.mode === "instant" ? `Верно: ${correctSoFar}` : "Боевой режим";
    document.getElementById("quizProgressFill").style.width = `${Math.round(((quizState.index) / total) * 100)}%`;

    const badges = [`<span class="tag">${escapeHtml(block.title)} · ${escapeHtml(block.topic)}</span>`];
    if (card.tags.includes("calc")) badges.push(`<span class="tag tag-calc">Расчёт</span>`);
    if (card.tags.includes("lab")) badges.push(`<span class="tag tag-lab">Из лабы</span>`);
    document.getElementById("quizBadges").innerHTML = badges.join("");
    document.getElementById("quizCardNum").textContent = `№${card.id}`;
    document.getElementById("quizQuestionText").textContent = card.question;

    const letters = ["A", "B", "C", "D"];
    const optionsEl = document.getElementById("quizOptions");
    optionsEl.innerHTML = item.options
      .map((opt, idx) => {
        let cls = "quiz-option";
        if (item.chosen !== null) {
          if (quizState.mode === "instant") {
            if (opt === card.answer) cls += " correct";
            else if (opt === item.chosen) cls += " wrong";
          } else if (opt === item.chosen) {
            cls += " selected";
          }
        }
        return `
          <button class="${cls}" data-opt-idx="${idx}" ${item.chosen !== null ? "disabled" : ""}>
            <span class="opt-letter">${letters[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join("");

    optionsEl.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        chooseQuizOption(Number(btn.dataset.optIdx));
      });
    });

    const fb = document.getElementById("quizFeedback");
    const nextWrap = document.getElementById("quizNextWrap");
    const nextBtn = document.getElementById("btnQuizNext");

    if (item.chosen !== null && quizState.mode === "instant") {
      fb.classList.remove("hidden", "ok", "err");
      fb.classList.add(item.correct ? "ok" : "err");
      const formulaHtml = card.formula ? `<div style="margin-top:6px;font-family:var(--font-mono)">${escapeHtml(card.formula)}</div>` : "";
      const noteHtml = card.note ? `<div style="margin-top:6px;color:var(--amber)">⚠️ ${escapeHtml(card.note)}</div>` : "";
      fb.innerHTML = `
        <strong>${item.correct ? "Верно!" : `Ошибка. Правильный ответ: ${escapeHtml(card.answer)}`}</strong>
        ${formulaHtml}
        ${noteHtml}
        <div style="margin-top:6px;color:var(--text-secondary)">${escapeHtml(card.hint)}</div>
        <div style="margin-top:4px;font-size:0.8rem;color:var(--text-muted)">${escapeHtml(card.source)}</div>
      `;
      nextWrap.classList.remove("hidden");
      nextBtn.innerHTML =
        quizState.index === total - 1
          ? `Показать результат <kbd>Enter</kbd>`
          : `Следующий вопрос <kbd>Enter</kbd>`;
    } else {
      fb.classList.add("hidden");
      nextWrap.classList.add("hidden");
    }
  }

  function chooseQuizOption(optIdx) {
    const item = quizState.items[quizState.index];
    if (!item || item.chosen !== null) return;
    const pickedOpt = item.options[optIdx];
    if (pickedOpt === undefined) return;

    item.chosen = pickedOpt;
    item.correct = pickedOpt === item.card.answer;

    if (quizState.mode === "exam") {
      // Auto-advance smoothly in exam mode
      if (quizState.index < quizState.items.length - 1) {
        quizState.index += 1;
        renderQuizQuestion();
      } else {
        finishQuiz();
      }
    } else {
      renderQuizQuestion();
    }
  }

  function nextQuizStep() {
    if (!quizState.active) return;
    const item = quizState.items[quizState.index];
    if (!item || item.chosen === null) return;
    if (quizState.index < quizState.items.length - 1) {
      quizState.index += 1;
      renderQuizQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    clearInterval(quizState.timerId);
    quizState.active = false;

    const total = quizState.items.length;
    const correctCount = quizState.items.filter((i) => i.correct).length;
    const pct = Math.round((correctCount / total) * 100);
    const mistakes = quizState.items.filter((i) => !i.correct);

    document.getElementById("quizActive").classList.add("hidden");
    document.getElementById("quizResults").classList.remove("hidden");

    document.getElementById("resScoreBig").textContent = `${correctCount} / ${total}`;
    document.getElementById("resPct").textContent = `${pct}% · Время: ${formatTime(quizState.timerSec)}`;

    let verdict = "Нужно ещё прогнать проблемные блоки в Anki.";
    if (pct >= 90) verdict = "Мощно! К реальному тесту готов уверенно.";
    else if (pct >= 75) verdict = "Хороший уровень — добей ошибки в Anki и будешь идеален.";
    else if (pct >= 60) verdict = "База есть, но часть тем плавает — повтори промахи ниже.";
    document.getElementById("resVerdict").textContent = verdict;

    const btnSend = document.getElementById("btnSendMistakesAnki");
    if (mistakes.length === 0) {
      btnSend.classList.add("hidden");
    } else {
      btnSend.classList.remove("hidden");
      btnSend.textContent = `Отправить ошибки (${mistakes.length}) в Anki на повтор`;
    }

    // Breakdown by block
    const byBlockHtml = BLOCKS.map((b) => {
      const bItems = quizState.items.filter((i) => i.card.block === b.id);
      if (!bItems.length) return "";
      const bOk = bItems.filter((i) => i.correct).length;
      const color = bOk === bItems.length ? "var(--emerald)" : bOk / bItems.length >= 0.7 ? "var(--amber)" : "var(--rose)";
      return `
        <div class="res-block-item">
          <span>${escapeHtml(b.title)}</span>
          <strong style="color:${color}">${bOk} / ${bItems.length}</strong>
        </div>
      `;
    }).join("");
    document.getElementById("resByBlock").innerHTML = byBlockHtml;

    // Mistakes list
    const mistakesEl = document.getElementById("resMistakesList");
    if (!mistakes.length) {
      mistakesEl.innerHTML = `<div class="conf-card" style="text-align:center"><strong>Ни одной ошибки! 🎉</strong></div>`;
    } else {
      mistakesEl.innerHTML =
        `<h3>Разбор ошибок (${mistakes.length})</h3>` +
        mistakes
          .map((m) => {
            const c = m.card;
            const formula = c.formula ? `<div style="font-family:var(--font-mono);font-size:0.86rem;margin-top:4px">${escapeHtml(c.formula)}</div>` : "";
            return `
              <div class="mistake-item">
                <div class="mistake-q">№${c.id}. ${escapeHtml(c.question)}</div>
                <div class="mistake-yours">Твой ответ: ${escapeHtml(m.chosen || "—")}</div>
                <div class="mistake-right">Правильно: ${escapeHtml(c.answer)}</div>
                ${formula}
                <div class="muted" style="margin-top:6px">${escapeHtml(c.hint)} · ${escapeHtml(c.source)}</div>
              </div>
            `;
          })
          .join("");
    }
  }

  function sendQuizMistakesToAnki() {
    const mistakes = quizState.items.filter((i) => !i.correct);
    if (!mistakes.length) return;
    for (const m of mistakes) {
      const s = getCardState(m.card.id);
      s.status = "wrong";
      s.wrongCount = (s.wrongCount || 0) + 1;
    }
    saveState();
    updateNavDueBadge();
    showToast(`Добавлено в «Мои ошибки»: ${mistakes.length} карточек`);
    startStudyDeck("hard", false);
    switchView("study");
  }

  /* ==================== BROWSE / CHEATSHEET ==================== */
  function renderBrowse() {
    const query = document.getElementById("browseSearch").value.trim().toLowerCase();
    const blockFilter = document.getElementById("browseBlockFilter").value;
    const tagFilter = document.getElementById("browseTagFilter").value;
    const hideAns = document.getElementById("chkHideAnswers").checked;

    const filtered = CARDS.filter((c) => {
      if (blockFilter !== "all" && c.block !== Number(blockFilter)) return false;
      if (tagFilter === "calc" && !c.tags.includes("calc")) return false;
      if (tagFilter === "lab" && !c.tags.includes("lab")) return false;
      if (tagFilter === "fixed" && !c.tags.includes("fixed")) return false;
      if (tagFilter === "hard") {
        const s = getCardState(c.id);
        if (!(s.status === "wrong" || s.wrongCount > 0)) return false;
      }
      if (query) {
        const hay = `${c.id} №${c.id} ${c.question} ${c.answer} ${c.formula || ""} ${c.hint} ${c.note || ""} ${c.source}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    document.getElementById("browseCount").textContent = `Показано ${filtered.length} из ${CARDS.length}`;
    const listEl = document.getElementById("browseList");
    listEl.innerHTML = filtered
      .map((c) => {
        const s = getCardState(c.id);
        const tagsHtml = [];
        if (c.tags.includes("calc")) tagsHtml.push(`<span class="tag tag-calc">Расчёт</span>`);
        if (c.tags.includes("lab")) tagsHtml.push(`<span class="tag tag-lab">Лаба</span>`);
        if (c.tags.includes("fixed")) tagsHtml.push(`<span class="tag tag-fixed">Правка</span>`);
        if (s.status === "learned") tagsHtml.push(`<span class="tag" style="color:var(--emerald)">Выучено ✓</span>`);
        else if (s.status === "wrong") tagsHtml.push(`<span class="tag tag-hard">Не выучил</span>`);
        if (s.wrongCount > 0) tagsHtml.push(`<span class="tag tag-hard">Ошибок: ${s.wrongCount}</span>`);

        const formulaHtml = c.formula ? `<div style="font-family:var(--font-mono);font-size:0.84rem;color:var(--text-secondary);margin-top:3px">${escapeHtml(c.formula)}</div>` : "";
        const noteHtml = c.note ? `<div style="font-size:0.83rem;color:var(--amber);margin-top:4px">⚠️ ${escapeHtml(c.note)}</div>` : "";

        return `
          <div class="browse-row">
            <div class="browse-num">№${c.id}</div>
            <div>
              <div class="browse-q">${escapeHtml(c.question)}</div>
              <div class="browse-a ${hideAns ? "blurred" : ""}" title="${hideAns ? "Нажми, чтобы открыть ответ" : ""}">${escapeHtml(c.answer)}</div>
              ${formulaHtml}
              ${noteHtml}
              <div class="browse-meta">
                <span>${escapeHtml(c.source)}</span>
                ${tagsHtml.join("")}
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    if (hideAns) {
      listEl.querySelectorAll(".browse-a.blurred").forEach((el) => {
        el.addEventListener("click", () => el.classList.toggle("revealed"));
      });
    }
  }

  function renderConfusablesAndFormulas() {
    document.getElementById("confusablesGrid").innerHTML = CONFUSABLES.map(
      (item) => `
        <div class="conf-card">
          <div class="conf-pair">${escapeHtml(item.pair)}</div>
          <div class="conf-diff">${escapeHtml(item.diff)}</div>
        </div>
      `
    ).join("");

    const calcCards = CARDS.filter((c) => c.tags.includes("calc"));
    document.getElementById("formulasList").innerHTML = calcCards
      .map(
        (c) => `
          <div class="formula-row">
            <div class="formula-head">
              <span>№${c.id}. ${escapeHtml(c.question)}</span>
              <span style="color:var(--accent)">${escapeHtml(c.answer)}</span>
            </div>
            <div class="formula-expr">${escapeHtml(c.formula || c.answer)}</div>
            <div class="muted" style="margin-top:6px">${escapeHtml(c.hint)} · ${escapeHtml(c.source)}</div>
          </div>
        `
      )
      .join("");
  }

  /* ==================== EXPORT / IMPORT / RESET ==================== */
  function exportProgress() {
    const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ais-anki-progress-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Прогресс сохранён в JSON");
  }

  function importProgress(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || typeof data.cards !== "object") throw new Error("bad format");
        appState = data;
        saveState();
        renderDashboard();
        showToast("Прогресс успешно импортирован!");
      } catch (_) {
        showToast("Ошибка: некорректный JSON-файл прогресса");
      }
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    if (!confirm("Сбросить весь прогресс по всем 140 карточкам? Это действие нельзя отменить.")) return;
    appState = { cards: {}, daily: { date: todayStr(), count: 0 } };
    saveState();
    studySession.deckId = null;
    renderDashboard();
    showToast("Прогресс сброшен");
  }

  /* ==================== EVENT BINDING ==================== */
  function bindEvents() {
    // Top navigation
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    document.getElementById("brandHome").addEventListener("click", () => switchView("decks"));

    // Theme
    document.getElementById("themeToggle").addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(curr === "dark" ? "light" : "dark");
    });

    // Dashboard CTAs
    document.getElementById("btnStudyAll").addEventListener("click", () => {
      startStudyDeck("all", false);
      switchView("study");
    });
    document.getElementById("btnQuickExam").addEventListener("click", () => {
      switchView("quiz");
      document.getElementById("quizDeckSelect").value = "all";
      document.getElementById("quizCountSelect").value = "40";
    });

    // Export / Import / Reset
    document.getElementById("btnExportProgress").addEventListener("click", exportProgress);
    document.getElementById("inputImportProgress").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) importProgress(f);
      e.target.value = "";
    });
    document.getElementById("btnResetProgress").addEventListener("click", resetProgress);

    // Study controls
    document.getElementById("btnBackDecks").addEventListener("click", () => switchView("decks"));
    document.getElementById("btnGoDecksFromFinish").addEventListener("click", () => switchView("decks"));
    document.getElementById("btnCramDeck").addEventListener("click", () => {
      startStudyDeck(studySession.deckId || "all", true);
    });
    document.getElementById("chkIncludeLearned").addEventListener("change", () => {
      if (studySession.deckId) {
        startStudyDeck(studySession.deckId);
      }
    });
    document.getElementById("chkShuffle").addEventListener("change", () => {
      if (studySession.deckId) {
        startStudyDeck(studySession.deckId);
      }
    });
    document.getElementById("btnToggleHint").addEventListener("click", () => {
      studySession.hintOpen = !studySession.hintOpen;
      renderStudyCard();
    });
    document.getElementById("btnShowAnswer").addEventListener("click", revealCurrentCard);
    document.querySelectorAll(".rate-btn").forEach((btn) => {
      btn.addEventListener("click", () => rateCurrentCard(btn.dataset.rating));
    });
    document.getElementById("btnUndoRating").addEventListener("click", undoLastRating);

    // Quiz controls
    document.getElementById("btnStartQuiz").addEventListener("click", () => startQuiz());
    document.getElementById("btnQuizNext").addEventListener("click", nextQuizStep);
    document.getElementById("btnQuitQuiz").addEventListener("click", () => {
      clearInterval(quizState.timerId);
      quizState.active = false;
      document.getElementById("quizActive").classList.add("hidden");
      document.getElementById("quizResults").classList.add("hidden");
      document.getElementById("quizSetup").classList.remove("hidden");
    });
    document.getElementById("btnRestartQuiz").addEventListener("click", () => {
      document.getElementById("quizResults").classList.add("hidden");
      document.getElementById("quizSetup").classList.remove("hidden");
    });
    document.getElementById("btnSendMistakesAnki").addEventListener("click", sendQuizMistakesToAnki);

    // Browse controls
    document.querySelectorAll(".subtab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".subtab").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".subtab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`subtab-${btn.dataset.subtab}`).classList.add("active");
      });
    });
    document.getElementById("browseSearch").addEventListener("input", renderBrowse);
    document.getElementById("browseBlockFilter").addEventListener("change", renderBrowse);
    document.getElementById("browseTagFilter").addEventListener("change", renderBrowse);
    document.getElementById("chkHideAnswers").addEventListener("change", renderBrowse);

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (currentView === "study" && studySession.currentCardId) {
        if (!studySession.flipped) {
          if (e.code === "Space" || e.code === "Enter") {
            e.preventDefault();
            revealCurrentCard();
          } else if (e.key.toLowerCase() === "h" || e.key.toLowerCase() === "р") {
            e.preventDefault();
            studySession.hintOpen = !studySession.hintOpen;
            renderStudyCard();
          }
        } else {
          if (e.key === "1" || e.code === "ArrowLeft") {
            e.preventDefault();
            rateCurrentCard("no");
          } else if (e.key === "2" || e.code === "ArrowRight" || e.code === "Space" || e.code === "Enter") {
            e.preventDefault();
            rateCurrentCard("yes");
          }
        }
        if (e.key.toLowerCase() === "u" || e.key.toLowerCase() === "г" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z")) {
          if (studySession.undoStack.length) {
            e.preventDefault();
            undoLastRating();
          }
        }
      } else if (currentView === "quiz" && quizState.active) {
        const item = quizState.items[quizState.index];
        if (!item) return;
        if (item.chosen === null && ["1", "2", "3", "4"].includes(e.key)) {
          e.preventDefault();
          chooseQuizOption(Number(e.key) - 1);
        } else if (item.chosen !== null && (e.code === "Enter" || e.code === "Space")) {
          e.preventDefault();
          nextQuizStep();
        }
      }
    });
  }

  /* ==================== INIT ==================== */
  initTheme();
  bindEvents();
  renderConfusablesAndFormulas();
  renderDashboard();
})();

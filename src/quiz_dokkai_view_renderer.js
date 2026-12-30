/**
 * PRACTICE QUIZ & DOKKAI READING VIEW RENDERER
 * src/quiz_dokkai_view_renderer.js
 * --------------------------------------------------------------------------
 * Extracted & deduplicated View Renderer for:
 *  - 50 Practice Quiz arenas (50-question sets + matrix palette + auto-advance)
 *  - 50 Dokkai Reading rooms with graded passages and independent answers
 *  - Shared submission grading, answer restoration & NotebookEngine mistake recording
 */
(function(root) {
  'use strict';

  const STORAGE_PRACTICE_KEY = 'minna_practice_answers';
  const STORAGE_GRAMMAR_PRACTICE_KEY = 'minna_grammar_practice_answers';
  const STORAGE_DOKKAI_KEY = 'minna_dokkai_answers_v1';
  const STORAGE_COMPLETED_KEY = 'minna_completed_modules';

  let activeGrammarPartFilter = 'all';

  function isGrammarSetId(moduleId) {
    return /^gquiz-\d+$/.test(String(moduleId || ''));
  }

  function extractQuizNum(moduleId) {
    const m = String(moduleId || '').match(/^(?:g?quiz-)(\d+)$/);
    return m ? m[1] : String(moduleId || '').replace(/^g?quiz-/, '');
  }

  function getPracticeStorageKey(moduleId, isDokkai) {
    if (isDokkai) return STORAGE_DOKKAI_KEY;
    return isGrammarSetId(moduleId) ? STORAGE_GRAMMAR_PRACTICE_KEY : STORAGE_PRACTICE_KEY;
  }

  function escapeSimple(str) {
    if (typeof root.escapeHtml === 'function') return root.escapeHtml(String(str || ''));
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let quizAutoAdvanceTimeout = null;
  let resetModuleTimer = null;

  function cancelPendingTimers() {
    if (quizAutoAdvanceTimeout) {
      clearTimeout(quizAutoAdvanceTimeout);
      quizAutoAdvanceTimeout = null;
    }
    if (resetModuleTimer) {
      clearTimeout(resetModuleTimer);
      resetModuleTimer = null;
    }
  }

  function getDeps(deps) {
    return deps || root || {};
  }

  function isSafeKey(key) {
    if (typeof root.isSafeObjectKey === 'function') return root.isSafeObjectKey(key);
    return typeof key === 'string' && key !== '__proto__' && key !== 'constructor' && key !== 'prototype';
  }

  function getJsonStorage(key, fallback, validator) {
    if (typeof root.secureGetJsonStorage === 'function') {
      return root.secureGetJsonStorage(key, fallback, validator);
    }
    if (typeof root.safeGetJsonStorage === 'function') {
      return root.safeGetJsonStorage(key, fallback, validator);
    }
    return fallback;
  }

  function setSecureStorage(key, value) {
    if (typeof root.secureSetStorage === 'function') {
      root.secureSetStorage(key, value);
    } else if (typeof root.safeSetStorage === 'function') {
      root.safeSetStorage(key, value);
    }
  }

  function getSecureStorageRaw(key) {
    if (typeof root.secureGetStorage === 'function') return root.secureGetStorage(key);
    if (typeof root.safeGetStorage === 'function') return root.safeGetStorage(key);
    return null;
  }

  function getQuizList(quizId, deps = null) {
    if (isGrammarSetId(quizId)) {
      const gMap = (deps && deps.grammarPracticeQuizData) || root.grammarPracticeQuizData || {};
      return Array.isArray(gMap[quizId]) ? gMap[quizId] : [];
    }
    const map = (deps && deps.practiceQuizData) || root.practiceQuizData || {};
    return Array.isArray(map[quizId]) ? map[quizId] : [];
  }

  // The middle passage keeps the original lesson ID and its saved answers.
  function dokkaiLessonId(id) {
    return String(id).replace(/-(start|core|plus)$/, '');
  }

  function getDokkaiLevels(id, deps) {
    const dokkaiId = dokkaiLessonId(id);
    const list = (deps && Array.isArray(deps.dokkaiData) ? deps.dokkaiData : null)
      || (Array.isArray(root.dokkaiData) ? root.dokkaiData : []);
    const lesson = list.find(d => d && d.id === dokkaiId);
    return lesson ? [lesson.intro, lesson, lesson.challenge].filter(Boolean) : [];
  }

  function getDokkaiItem(id, deps = null) {
    return getDokkaiLevels(id, deps).find(item => item.id === id) || null;
  }

  function readingProgress(item, state = getModuleState(item.id, true)) {
    const total = item.questions.length;
    if (state.submitted && Number.isInteger(state.score?.correct)) return 'Đúng ' + state.score.correct + '/' + total;
    const chosen = Object.keys(state.selections || {}).length;
    return chosen ? chosen + '/' + total + ' câu' : total + ' câu';
  }

  function getQuestionsForModule(moduleId, isDokkai, deps = null) {
    if (isDokkai) {
      const dokkai = getDokkaiItem(moduleId, deps);
      return dokkai && Array.isArray(dokkai.questions) ? dokkai.questions : [];
    }
    return getQuizList(moduleId, deps);
  }

  function getModuleState(moduleId, isDokkai) {
    if (!isSafeKey(moduleId)) return { submitted: false, selections: {}, score: null };
    const storageKey = getPracticeStorageKey(moduleId, isDokkai);
    const all = getJsonStorage(storageKey, {}, d => typeof d === 'object' && !Array.isArray(d));
    const state = all && all[moduleId];
    // Reopen the former two-question challenges without grading unseen questions.
    // Only a subsequent answer or submission writes the expanded attempt to storage.
    if (isDokkai && /^dokkai-\d+-plus$/.test(moduleId) && state?.submitted && state.score?.total === 2) {
      return { ...state, submitted: false, score: null };
    }
    return state || { submitted: false, selections: {}, score: null };
  }

  function saveModuleState(moduleId, state, isDokkai) {
    if (!isSafeKey(moduleId)) return;
    const storageKey = getPracticeStorageKey(moduleId, isDokkai);
    const all = getJsonStorage(storageKey, {}, d => typeof d === 'object' && !Array.isArray(d));
    all[moduleId] = state;
    setSecureStorage(storageKey, JSON.stringify(all));
  }

  function renderFeedbackMarkup(fb, isCorrect, q, skipped) {
    if (!fb) return;
    const letter = String.fromCharCode(65 + (Number.isFinite(Number(q.correctIdx)) ? Number(q.correctIdx) : 0));
    if (!isCorrect) {
      fb.className = 'quiz-feedback show ' + (skipped ? 'feedback-skipped' : 'feedback-wrong');
      fb.innerHTML = `
        <strong>${skipped ? 'Chưa trả lời' : 'Chưa chính xác'} · Đáp án ${letter}</strong>
        <div class="feedback-explanation"><em>Giải thích:</em> ${q.explanation || ''}</div>
      `;
    } else {
      fb.className = 'quiz-feedback show feedback-correct';
      fb.innerHTML = `
        <strong>✓ Chính xác · Đáp án ${letter}</strong>
        <div class="feedback-explanation"><em>Giải thích:</em> ${q.explanation || ''}</div>
      `;
    }
  }

  function applySubmittedQuestionStates(moduleId, questions, selections, isDokkai, recordMistakes) {
    let correctCount = 0;
    const safeQuestions = Array.isArray(questions) ? questions : [];
    const safeSelections = selections && typeof selections === 'object' ? selections : {};

    safeQuestions.forEach(q => {
      const selectedIdx = safeSelections[q.id];
      const skipped = !Number.isInteger(selectedIdx) || selectedIdx < 0 || selectedIdx >= q.options.length;
      const isCorrect = !skipped && selectedIdx === q.correctIdx;

      if (isCorrect) {
        correctCount++;
      } else if (!skipped && recordMistakes && typeof root.NotebookEngine !== 'undefined' && typeof root.NotebookEngine.recordMistake === 'function') {
        root.NotebookEngine.recordMistake({
          id: `${moduleId}_${q.id}`,
          question: q.cue ? escapeSimple(q.cue) + '\n' + q.question : q.question,
          explanation: q.explanation || '',
          correctAnswer: Array.isArray(q.options) ? q.options[q.correctIdx] : String(q.correctIdx),
          userAnswer: (selectedIdx !== undefined && Array.isArray(q.options)) ? q.options[selectedIdx] : '',
          category: isDokkai ? 'dokkai' : 'quiz',
          lessonId: moduleId,
          options: q.options || []
        });
      }

      if (typeof document !== 'undefined') {
        const buttons = document.querySelectorAll ? document.querySelectorAll(`[id^="btn-${q.id}-"]`) : [];
        buttons.forEach((btn, idx) => {
          btn.disabled = true;
          btn.setAttribute?.('aria-pressed', String(idx === selectedIdx));
          btn.classList.remove('selected');
          if (idx === q.correctIdx) {
            btn.classList.add('correct');
          } else if (idx === selectedIdx) {
            btn.classList.add('wrong', 'incorrect');
          }
        });

        const fb = document.getElementById(`feedback-${q.id}`);
        renderFeedbackMarkup(fb, isCorrect, q, skipped);

        if (!isDokkai) {
          const palBtn = document.getElementById(`palette-btn-${q.id}`);
          if (palBtn) {
            palBtn.classList.remove('answered');
            palBtn.classList.toggle('correct', isCorrect);
            palBtn.classList.toggle('wrong', !isCorrect && !skipped);
            palBtn.classList.toggle('skipped', skipped);
            palBtn.setAttribute?.('aria-label', `Câu ${palBtn.textContent.trim()} · ${skipped ? 'bỏ trống' : isCorrect ? 'đúng' : 'sai'}`);
          }
        }
      }
    });

    return correctCount;
  }

  function updateSubmitBarProgress(moduleId, isDokkai = false, deps = null) {
    const questions = getQuestionsForModule(moduleId, isDokkai, deps);
    const total = questions.length;
    if (total === 0) return;

    const state = getModuleState(moduleId, isDokkai);
    const selections = state.selections || {};
    const answeredCount = Object.keys(selections).length;

    if (typeof document === 'undefined') return;
    if (isDokkai) {
      const progress = document.getElementById('reading-progress-' + moduleId);
      if (progress) progress.textContent = readingProgress({questions}, state);
    }
    const counter = document.getElementById('practice-count');
    if (counter && !isDokkai) {
      const visible = state.part ? questions.filter(q => q.part === state.part) : questions;
      const done = visible.filter(q => Number.isInteger(selections[q.id])).length;
      counter.textContent = state.submitted ? `${state.score?.percentage ?? state.score}%` : `${done}/${visible.length} câu`;
    }
    const countEl = document.getElementById('submit-progress-count');
    const fillEl = document.getElementById('submit-progress-fill');
    if (countEl) countEl.textContent = `Đã chọn: ${answeredCount}/${total} câu`;
    if (fillEl) {
      const pct = Math.round((answeredCount / total) * 100);
      fillEl.style.width = `${pct}%`;
    }
  }

  function renderResultBanner(moduleId, isDokkai, correctCount, totalCount, percentage, skipped = 0) {
    if (typeof document === 'undefined') return;
    const panel = document.getElementById('quiz-bottom-panel');
    if (!panel) return;

    const isPass = percentage >= 60;
    const heading = percentage >= 80 ? 'Làm tốt lắm!' : (isPass ? 'Đạt yêu cầu' : 'Cần ôn thêm');
    const redoFn = isDokkai ? `resetDokkaiProgress('${moduleId}')` : `resetPracticeProgress('${moduleId}')`;
    const wrongCount = Math.max(0, totalCount - correctCount - skipped);

    panel.innerHTML = `
      <div class="quiz-result-banner ${isPass ? 'pass' : 'fail'}" id="quiz-result-banner" role="status">
        <div class="result-left">
          <div class="result-score-circle">
            <span class="score-main">${correctCount}/${totalCount}</span>
            <span class="score-percent">${percentage}%</span>
          </div>
          <div class="result-text">
            <h3 class="result-heading">${heading}</h3>
            <p class="result-subtext">
              Đúng <strong>${correctCount}</strong> · Sai <strong>${wrongCount}</strong> · Bỏ trống <strong>${skipped}</strong>
            </p>
          </div>
        </div>
        <div class="result-actions">
          ${wrongCount ? '<button type="button" class="btn-review-mistakes">Xem câu sai</button>' : ''}
          <button class="btn-redo-result" onclick="${redoFn}">
            <span>↻ Làm lại</span>
          </button>
        </div>
      </div>
    `;
    const review = panel.querySelector?.('.btn-review-mistakes');
    if (review) review.onclick = () => {
      const first = document.querySelector('.quiz-card .option-btn.wrong')?.closest('.quiz-card');
      if (first) root.scrollToQuestion?.(first.id.slice(5));
    };
    if (!isDokkai) {
      const bar = document.getElementById('quizStickyBar');
      if (bar) {
        bar.classList.add('is-graded');
        bar.before?.(panel);
      }
    }
  }

  function finalizeModuleSubmission(moduleId, isDokkai, deps = null) {
    cancelPendingTimers();
    const d = getDeps(deps);
    const state = getModuleState(moduleId, isDokkai);
    if (state.submitted) return state.score;
    if (!isDokkai) {
      if (typeof d.stopQuizTimer === 'function') d.stopQuizTimer();
      else if (typeof root.removeQuizMiniTimerWidget === 'function') root.removeQuizMiniTimerWidget();

      if (typeof document !== 'undefined') {
        const topActions = document.getElementById('quizTopBarActions');
        if (topActions) topActions.style.display = 'none';
        const clockEl = document.getElementById('quiz-timer-clock');
        const pauseBtn = document.getElementById('btn-pause-timer');
        document.getElementById('quizStickyBar')?.classList.remove('is-paused');
        if (clockEl) {
          clockEl.textContent = 'Đã hoàn thành';
          clockEl.classList.add('timer-finished');
        }
        if (pauseBtn) pauseBtn.style.display = 'none';
      }
    }

    const questions = getQuestionsForModule(moduleId, isDokkai, d);
    if (questions.length === 0) return null;
    const selections = state.selections || {};
    const totalCount = questions.length;
    const skipped = questions.filter(q => !Number.isInteger(selections[q.id])).length;
    const correctCount = applySubmittedQuestionStates(moduleId, questions, selections, isDokkai, true);
    const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

    delete state.timer;
    state.submitted = true;
    state.score = { correct: correctCount, total: totalCount, percentage, skipped };
    delete state.part;
    saveModuleState(moduleId, state, isDokkai);

    const passed = !isDokkai || getDokkaiLevels(moduleId, d).every(item =>
      getModuleState(item.id, true).score?.percentage >= 60);
    if (percentage >= 60 && passed && typeof d.getCompletedModules === 'function') {
      const list = d.getCompletedModules();
      const completionId = isDokkai ? dokkaiLessonId(moduleId)
        : isGrammarSetId(moduleId) ? `quiz-${extractQuizNum(moduleId)}` : moduleId;
      if (Array.isArray(list) && !list.includes(completionId)) {
        list.push(completionId);
        setSecureStorage(STORAGE_COMPLETED_KEY, JSON.stringify(list));
        if (typeof d.renderSidebar === 'function') d.renderSidebar();
        if (typeof d.updateHeaderProgress === 'function') d.updateHeaderProgress();
      }
    }

    if (isGrammarSetId(moduleId)) filterGrammarQuizPart(moduleId, 'all', d);
    else updateSubmitBarProgress(moduleId, isDokkai, d);
    renderResultBanner(moduleId, isDokkai, correctCount, totalCount, percentage, skipped);
    const banner = typeof document !== 'undefined' ? document.getElementById('quiz-result-banner') : null;
    if (banner?.scrollIntoView) {
      d.cancelScrollRestoration?.();
      banner.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    if (typeof d.showToast === 'function') {
      const msg = isDokkai
        ? `Đã nộp bài đọc hiểu! Kết quả: ${correctCount}/${totalCount} câu (${percentage}%).`
        : `Đã nộp bài! Kết quả: ${correctCount}/${totalCount} câu (${percentage}%).`;
      d.showToast(msg);
    }
    return state.score;
  }

  function restoreModuleAnswers(moduleId, isDokkai, deps = null) {
    const d = getDeps(deps);
    const questions = getQuestionsForModule(moduleId, isDokkai, d);
    if (questions.length === 0 && isDokkai && !getDokkaiItem(moduleId, d)) return;

    const state = getModuleState(moduleId, isDokkai);
    const selections = state.selections || {};

    if (!state.submitted) {
      if (typeof document !== 'undefined') {
        questions.forEach(q => {
          if (selections[q.id] !== undefined) {
            const btn = document.getElementById(`btn-${q.id}-${selections[q.id]}`);
            if (btn) {
              btn.classList.add('selected');
              btn.setAttribute?.('aria-pressed', 'true');
            }
            if (!isDokkai) {
              const palBtn = document.getElementById(`palette-btn-${q.id}`);
              if (palBtn) palBtn.classList.add('answered');
            }
          }
        });
      }
      updateSubmitBarProgress(moduleId, isDokkai, d);
      return;
    }

    const correctCount = applySubmittedQuestionStates(moduleId, questions, selections, isDokkai, false);
    const totalCount = questions.length;
    const savedPercent = typeof state.score === 'number' ? state.score : state.score?.percentage;
    const percentage = Number.isFinite(savedPercent)
      ? Math.min(100, Math.max(0, savedPercent))
      : (totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0);
    const skipped = questions.filter(q => !Number.isInteger(selections[q.id])).length;
    renderResultBanner(moduleId, isDokkai, correctCount, totalCount, percentage, skipped);
  }

  function formatScorePill(scoreObj) {
    if (!scoreObj) return '';
    const pct = typeof scoreObj === 'number' ? scoreObj : scoreObj.percentage;
    if (!Number.isFinite(pct)) return '';
    const cls = pct >= 60 ? 'is-pass' : 'is-fail';
    return `<span class="quiz-set-pill ${cls}">${pct}%</span>`;
  }

  function renderQuizSetSwitcher(lessonNum, activeIsGrammar) {
    const s1 = getModuleState(`quiz-${lessonNum}`, false);
    const s2 = getModuleState(`gquiz-${lessonNum}`, false);
    const pill1 = s1 && s1.submitted ? formatScorePill(s1.score) : '';
    const pill2 = s2 && s2.submitted ? formatScorePill(s2.score) : '';
    return `
      <div class="quiz-set-switcher" role="group" aria-label="Chọn bộ đề bài tập Bài ${lessonNum}">
        <button type="button"
                aria-pressed="${!activeIsGrammar}"
                class="quiz-set-tab ${!activeIsGrammar ? 'active' : ''}"
                onclick="switchPracticeQuizSet(${lessonNum}, 'set1')">
          <span class="quiz-set-tab-title"><span class="set-number">1</span> Tổng hợp JLPT</span>
          <span class="quiz-set-tab-meta">70 câu · 30 phút ${pill1}</span>
        </button>
        <button type="button"
                aria-pressed="${activeIsGrammar}"
                class="quiz-set-tab ${activeIsGrammar ? 'active' : ''}"
                onclick="switchPracticeQuizSet(${lessonNum}, 'set2')">
          <span class="quiz-set-tab-title"><span class="set-number">2</span> Ngữ pháp</span>
          <span class="quiz-set-tab-meta">100 câu · 45 phút ${pill2}</span>
        </button>
      </div>
    `;
  }

  function renderGrammarFilterBar(quizId, quizList) {
    const counts = { all: quizList.length, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    quizList.forEach(q => {
      const p = Number(q && q.part);
      if (p >= 1 && p <= 5) counts[p]++;
    });
    const tabs = [
      { key: 'all', label: `Tất cả (${counts.all})` },
      { key: '1', label: `P1: Nền tảng (${counts[1]})` },
      { key: '2', label: `P2: Bẫy & So sánh (${counts[2]})` },
      { key: '3', label: `P3: Hội thoại (${counts[3]})` },
      { key: '4', label: `P4: Sắp xếp ★ (${counts[4]})` },
      { key: '5', label: `P5: Vận dụng (${counts[5]})` }
    ];
    return `
      <div class="quiz-grammar-filter-bar" id="quiz-grammar-filter-bar" role="group" aria-label="Lọc phần ngữ pháp">
        <select class="quiz-part-select" aria-label="Lọc phần ngữ pháp" onchange="filterGrammarQuizPart('${quizId}', this.value)">
          ${tabs.map(t => `<option value="${t.key}">${t.label}</option>`).join('')}
        </select>
        ${tabs.map(t => `
          <button type="button"
                  class="quiz-filter-pill ${String(activeGrammarPartFilter) === t.key ? 'active' : ''}"
                  aria-pressed="${String(activeGrammarPartFilter) === t.key}"
                  data-part-filter="${t.key}"
                  onclick="filterGrammarQuizPart('${quizId}', '${t.key}')">
            ${t.label}
          </button>
        `).join('')}
      </div>
    `;
  }

  function filterGrammarQuizPart(quizId, partKey = 'all', deps = null) {
    const norm = /^[1-5]$/.test(String(partKey)) ? String(partKey) : 'all';
    if (!isGrammarSetId(quizId)) return;
    const state = getModuleState(quizId, false);
    const part = norm === 'all' ? undefined : Number(norm);
    if (state.part !== part) {
      if (part) state.part = part;
      else delete state.part;
      saveModuleState(quizId, state, false);
    }
    activeGrammarPartFilter = norm;
    if (quizAutoAdvanceTimeout) clearTimeout(quizAutoAdvanceTimeout);
    quizAutoAdvanceTimeout = null;
    if (typeof document === 'undefined') return;
    const bar = document.getElementById('quiz-grammar-filter-bar');
    if (bar && bar.querySelectorAll) {
      const select = bar.querySelector?.('select');
      if (select) select.value = norm;
      bar.querySelectorAll('.quiz-filter-pill').forEach(btn => {
        const active = btn.getAttribute('data-part-filter') === norm;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    const cards = document.querySelectorAll ? document.querySelectorAll('.quiz-wrapper .quiz-card[data-part]') : [];
    cards.forEach(card => {
      const p = card.getAttribute('data-part');
      const show = (norm === 'all' || p === norm);
      card.style.display = show ? '' : 'none';
      const number = document.getElementById(card.id.replace(/^card-/, 'palette-btn-'));
      if (number) number.style.display = show ? '' : 'none';
    });
    updateSubmitBarProgress(quizId, false, deps);
  }

  function switchPracticeQuizSet(lessonNum, setKey = 'set1', deps = null) {
    const d = getDeps(deps);
    const num = Number(lessonNum);
    if (!Number.isInteger(num) || num < 1 || num > 50 || !['set1','set2'].includes(setKey)) return Promise.resolve(false);
    // Route both sets through the same loader, history and navigation token.
    const id = (setKey === 'set2' ? 'gquiz-' : 'quiz-') + num;
    if (typeof d.switchModule !== 'function') return Promise.resolve(false);
    return Promise.resolve(d.switchModule(id)).then(() => root.currentActiveId === id && !!document.getElementById('quizStickyBar'));
  }

  function renderQuizView(id, content, deps) {
    cancelPendingTimers();
    if (!content || !id) return false;
    const d = getDeps(deps);
    const isGrammarSet = isGrammarSetId(id);
    const quizMap = isGrammarSet
      ? (d.grammarPracticeQuizData || root.grammarPracticeQuizData || {})
      : (d.practiceQuizData || root.practiceQuizData || {});
    if (!Object.prototype.hasOwnProperty.call(quizMap, id) || !Array.isArray(quizMap[id])) {
      return false;
    }
    if (isGrammarSet) {
      activeGrammarPartFilter = 'all';
    }
    const quizList = quizMap[id];
    const lessonNum = extractQuizNum(id);
    const lessonTitle = `Trắc nghiệm · Bài ${lessonNum}`;
    const defaultClock = isGrammarSet ? '45:00' : '30:00';
    const isAutoAdvanceActive = typeof root.isQuizAutoAdvanceEnabled === 'function' ? root.isQuizAutoAdvanceEnabled() : true;
    const renderSyncBar = d.renderModuleSyncBar || (() => '');
    const renderFooterNav = d.renderModuleFooterNav || (() => '');
    const speakerIcon = d.SPEAKER_ICON_HTML || '';

    content.innerHTML = `
      ${renderSyncBar(lessonNum, 'quiz')}

      <section class="practice-header" aria-label="${lessonTitle}">
        <h2 class="practice-title">${lessonTitle}</h2>
        ${renderQuizSetSwitcher(lessonNum, isGrammarSet)}
        <div class="practice-details">
          ${isGrammarSet ? renderGrammarFilterBar(id, quizList) : ''}
          <span id="practice-count" aria-live="polite">0/${quizList.length} câu</span>
          <button type="button" class="btn-redo" onclick="resetPracticeProgress('${id}')" title="Làm lại bộ đề này">↻ Làm lại</button>
        </div>
      </section>

      <!-- THANH ĐIỀU HƯỚNG CÂU HỎI & CÔNG CỤ LÀM BÀI HỢP NHẤT -->
      <div class="quiz-top-bar" id="quizStickyBar">
        <div class="quiz-controls-wrap">
          <button id="btn-pause-timer" class="quiz-palette-toggle-btn btn-icon-only" onclick="toggleQuizTimer()" title="Tạm dừng hoặc tiếp tục tính giờ" aria-label="Tạm dừng tính giờ">Tạm dừng</button>
          <button id="btn-toggle-autoadvance"
                  class="quiz-palette-toggle-btn btn-autoadvance btn-icon-only ${isAutoAdvanceActive ? 'active' : ''}"
                  onclick="toggleQuizAutoAdvance()"
                  title="Tự động chuyển câu khi chọn đáp án (${isAutoAdvanceActive ? 'Đang BẬT' : 'Đang TẮT'})"
                  aria-label="Tự chuyển câu" aria-pressed="${isAutoAdvanceActive}">
            <span class="autoadvance-icon"><svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></span>
            <span class="btn-label-text">Tự chuyển</span>
            <strong class="autoadvance-status" id="autoadvance-status-label">${isAutoAdvanceActive ? 'BẬT' : 'TẮT'}</strong>
          </button>
          <button class="quiz-palette-toggle-btn btn-palette-toggle btn-icon-only" onclick="togglePaletteView()" aria-controls="quiz-palette-container" aria-expanded="false" title="Ẩn/Hiện Bảng câu hỏi (1-${quizList.length})" aria-label="Bảng câu hỏi">
            <svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            <span class="btn-label-text">Bảng câu hỏi</span>
          </button>
        </div>

        <div class="quiz-topbar-actions" id="quizTopBarActions">
          <button type="button" class="mini-timer-pill" id="quizMiniTimerPill" onclick="toggleQuizTimer()" title="Tạm dừng hoặc tiếp tục tính giờ">
            <span class="mini-timer-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </span>
            <strong class="mini-timer-val" id="quizMiniClockText">${defaultClock}</strong>
            <span class="quiz-timer-display" id="quiz-timer-clock" style="display:none;" aria-hidden="true">${defaultClock}</span>
          </button>
          <button type="button" class="mini-btn-submit btn-icon-only" onclick="submitPracticeQuiz('${id}')" title="Nộp bài và xem kết quả" aria-label="Nộp bài">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span class="btn-label-text">Nộp bài</span>
          </button>
        </div>
      </div>

      <!-- BẢNG MA TRẬN CÂU HỎI ĐỂ NHẢY NHANH -->
      <div class="quiz-palette-container collapsed" id="quiz-palette-container">
        <div class="quiz-palette-grid">
          ${quizList.map((q, idx) => `
            <button type="button" class="q-palette-btn" id="palette-btn-${q.id}" data-qid="${q.id}" onclick="scrollToQuestion('${q.id}')" title="Nhảy tới Câu ${idx + 1}">
              ${idx + 1}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="quiz-wrapper">
        ${quizList.map((q, qIdx) => {
          const shortOptions = q.options.every(opt => String(opt).replace(/<rt>.*?<\/rt>|<[^>]+>/g, '').trim().length <= 7);
          const speakBtnHtml = isGrammarSet
            ? ''
            : `<button class="speak-btn-mini" onclick="speakQuizQuestion('${id}', '${q.id}', this, event)" title="Nghe câu hỏi này">${speakerIcon}</button>`;
          return `
          <div class="quiz-card" id="card-${q.id}"${isGrammarSet && q.part ? ` data-part="${q.part}"` : ''}>
            <div class="quiz-question-title">
              <div class="quiz-q-content">
                <span class="quiz-q-badge">Câu ${qIdx + 1}</span>
                <span class="quiz-q-text" lang="ja">${q.cue ? `<span class="quiz-cue" lang="vi">${escapeSimple(q.cue)}</span>` : ''}${q.question}</span>
              </div>
              ${speakBtnHtml}
            </div>
            <div class="options-grid" lang="ja" data-short="${shortOptions}">
              ${q.options.map((opt, optIdx) => `
                <button class="option-btn" aria-pressed="false"
                        id="btn-${q.id}-${optIdx}"
                        onclick="handleSelectOption('${id}', '${q.id}', ${optIdx}, false)">
                  <span class="option-letter">${String.fromCharCode(65 + optIdx)}</span>
                  <span>${opt}</span>
                </button>
              `).join('')}
            </div>
            <div class="quiz-feedback" id="feedback-${q.id}"></div>
          </div>`;
        }).join('')}
      </div>

      <div id="quiz-bottom-panel">
        <div class="quiz-submit-section" id="quiz-submit-section">
          <div class="submit-progress-info">
            <div class="submit-progress-badge">
              <span id="submit-progress-count">Đã chọn: 0/${quizList.length} câu</span>
            </div>
            <div class="submit-progress-bar">
              <div class="submit-progress-fill" id="submit-progress-fill" style="width: 0%"></div>
            </div>
          </div>
          <button id="btn-submit-exam" class="btn-submit-exam" onclick="submitPracticeQuiz('${id}')">
            <span>Nộp cả đề và xem kết quả</span>
          </button>
        </div>
      </div>

      ${renderFooterNav(lessonNum, 'quiz')}
    `;

    const state = getModuleState(id, false);
    if (isGrammarSet && state.part) filterGrammarQuizPart(id, state.part, d);
    if (!state.submitted) {
      if (typeof root.initQuizTimer === 'function') root.initQuizTimer(id);
      // An expired deadline can synchronously grade and render the whole quiz.
      if (getModuleState(id, false).submitted) return true;
      if (typeof root.ensureQuizMiniTimerWidget === 'function') root.ensureQuizMiniTimerWidget(id);
      if (typeof root.setupQuizScrollObserver === 'function') root.setupQuizScrollObserver(id);
    } else {
      if (typeof root.removeQuizMiniTimerWidget === 'function') root.removeQuizMiniTimerWidget();
      const topActions = document.getElementById('quizTopBarActions');
      if (topActions) topActions.style.display = 'none';
      const clockEl = document.getElementById('quiz-timer-clock');
      const pauseBtn = document.getElementById('btn-pause-timer');
      if (clockEl) {
        clockEl.textContent = 'Đã hoàn thành';
        clockEl.classList.add('timer-finished');
      }
      if (pauseBtn) pauseBtn.style.display = 'none';
    }

    restoreModuleAnswers(id, false, d);
    updateSubmitBarProgress(id, false, d);
    if (typeof d.initScrollReveal === 'function') d.initScrollReveal();
    if (typeof d.restoreScrollPosition === 'function' && typeof d.getModuleScroll === 'function') {
      d.restoreScrollPosition(d.getModuleScroll(id));
    }
    return true;
  }

  function renderDokkaiRoom(dokkaiId, deps = null, selectedId = null) {
    cancelPendingTimers();
    if (typeof document === 'undefined') return false;
    const content = document.getElementById('lesson-content');
    if (!content) return false;

    const d = getDeps(deps);
    const levels = getDokkaiLevels(dokkaiId, d);
    if (!levels.length) return false;
    const prefKey = 'minna_reading_' + dokkaiId;
    const last = selectedId || root.safeGetStorage?.(prefKey);
    const original = getModuleState(dokkaiId, true);
    const started = original.submitted || Object.keys(original.selections || {}).length > 0;
    const dokkai = levels.find(p => p.id === last)
      || (started && levels.find(p => p.id === dokkaiId)) || levels[0];
    const index = levels.indexOf(dokkai);
    const names = ['Cơ bản', 'Vận dụng', 'Nâng cao'];

    const icons = d.APP_ICONS || root.APP_ICONS || {};
    const renderSyncBar = d.renderModuleSyncBar || (() => '');
    const renderFooterNav = d.renderModuleFooterNav || (() => '');
    const lessonNum = String(dokkaiId).replace('dokkai-', '');
    const isAutoAdvanceActive = typeof root.isQuizAutoAdvanceEnabled === 'function' ? root.isQuizAutoAdvanceEnabled() : true;

    content.innerHTML = `
      ${renderSyncBar(lessonNum, 'dokkai')}

      <div class="lesson-hero-card">
        <div class="hero-meta">
          <span class="badge badge-sakura">Đọc hiểu · Bài ${lessonNum}</span>
          <span class="badge badge-green">Đoạn ${index + 1}/${levels.length}</span>
          <button class="btn-redo" onclick="resetDokkaiProgress('${dokkai.id}')" title="Làm lại đoạn này">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Làm lại</span></span>
          </button>
        </div>
        <h2 class="lesson-title">${escapeSimple((dokkai.subTitle || dokkai.title).split(' (')[0])}</h2>
        ${levels.length > 1 ? `<div class="reading-levels" role="group" aria-label="Chọn đoạn đọc theo độ khó">
          ${levels.map((p, i) => {
            const length = p.passage.replace(/<rt>.*?<\/rt>|<[^>]*>|\s/g, '').length;
            return `<button type="button" class="reading-level" data-reading="${p.id}" aria-pressed="${p === dokkai}">
              <b>${i + 1}. ${names[i]}</b>
              <span>${length} ký tự</span>
              <span id="reading-progress-${p.id}">${readingProgress(p)}</span>
            </button>`;
          }).join('')}
        </div>` : ''}
      </div>

      <div class="dokkai-split-view">
        <div class="dokkai-passage-col">
          <section class="section-card dokkai-passage-sticky-card">
            <div class="section-header">
              <h3 class="section-title">Nội Dung Bài Đọc</h3>
            </div>
            <div class="dokkai-passage" lang="ja">${dokkai.passage}</div>
            <div class="dokkai-actions-bar">
              <button class="btn-dokkai-tool" onclick="toggleDokkaiTranslation('${dokkai.id}', this)" title="Xem bản dịch nghĩa Tiếng Việt đầy đủ">
                <span style="display:inline-flex;align-items:center;gap:5px;">${icons.eye} <span>Xem Dịch Nghĩa</span></span>
              </button>
            </div>
            <div id="dokkai-trans-${dokkai.id}" class="dokkai-translation-box" style="display: none;">
              <div class="dokkai-trans-header">
                <span class="dokkai-trans-title">Bản Dịch Tiếng Việt Chi Tiết</span>
              </div>
              <div class="dokkai-trans-body">${dokkai.translation || dokkai.description || ''}</div>
            </div>
          </section>
        </div>

        <div class="dokkai-questions-col">
          <section class="section-card">
            <div class="section-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
              <h3 class="section-title">Câu Hỏi Đọc Hiểu (${(dokkai.questions || []).length} Câu)</h3>
              <button id="btn-dokkai-toggle-autoadvance"
                      class="quiz-palette-toggle-btn btn-autoadvance btn-icon-only ${isAutoAdvanceActive ? 'active' : ''}"
                      onclick="toggleQuizAutoAdvance()"
                      title="Tự động chuyển câu (${isAutoAdvanceActive ? 'Đang BẬT' : 'Đang TẮT'})"
                      aria-label="Tự chuyển câu">
                <span class="autoadvance-icon"><svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></span>
                <span class="btn-label-text">Tự chuyển:</span>
                <strong class="autoadvance-status" id="dokkai-autoadvance-status-label">${isAutoAdvanceActive ? 'BẬT' : 'TẮT'}</strong>
              </button>
            </div>
            <div class="quiz-wrapper">
              ${(dokkai.questions || []).map((q, qIdx) => `
                <div class="quiz-card" id="card-${q.id}">
                  <div class="quiz-question-title">
                    <div class="quiz-q-content">
                      <span class="quiz-q-badge">Câu ${qIdx + 1}</span>
                      <span class="quiz-q-text">${q.question}</span>
                    </div>
                  </div>
                  <div class="options-grid">
                    ${q.options.map((opt, optIdx) => `
                      <button class="option-btn"
                              id="btn-${q.id}-${optIdx}"
                              onclick="handleSelectOption('${dokkai.id}', '${q.id}', ${optIdx}, true)">
                        <span class="option-letter">${String.fromCharCode(65 + optIdx)}</span>
                        <span>${opt}</span>
                      </button>
                    `).join('')}
                  </div>
                  <div class="quiz-feedback" id="feedback-${q.id}"></div>
                </div>
              `).join('')}
            </div>

            <div id="quiz-bottom-panel">
              <div class="quiz-submit-section" id="quiz-submit-section">
                <div class="submit-progress-info">
                  <div class="submit-progress-badge">
                    <span id="submit-progress-count">Đã chọn: 0/${(dokkai.questions || []).length} câu</span>
                  </div>
                  <div class="submit-progress-bar">
                    <div class="submit-progress-fill" id="submit-progress-fill" style="width: 0%"></div>
                  </div>
                </div>
                <button id="btn-submit-exam" class="btn-submit-exam" onclick="submitDokkai('${dokkai.id}')">
                  <span>Nộp Bài &amp; Xem Kết Quả</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      ${levels[index + 1] ? `<div class="reading-next"><button type="button" class="btn-dokkai-tool" data-reading="${levels[index + 1].id}">Đọc đoạn ${index + 2} · ${names[index + 1]} →</button></div>` : ''}
      ${renderFooterNav(lessonNum, 'dokkai')}
    `;

    content.querySelectorAll?.('[data-reading]').forEach(button => {
      button.onclick = () => {
        const id = button.dataset.reading;
        if (id === dokkai.id) return;
        root.safeSetStorage?.(prefKey, id);
        d.cancelScrollRestoration?.();
        d.saveModuleScroll?.(dokkaiId, 0);
        renderDokkaiRoom(dokkaiId, d, id);
        content.querySelector('.reading-level[aria-pressed="true"]')?.focus({preventScroll: true});
        content.querySelector('.lesson-hero-card')?.scrollIntoView({block: 'start'});
      };
    });
    restoreModuleAnswers(dokkai.id, true, d);
    if (typeof d.initScrollReveal === 'function') d.initScrollReveal();
    return true;
  }

  function toggleDokkaiTranslation(dokkaiId, btn, deps = null) {
    if (typeof document === 'undefined') return;
    const d = getDeps(deps);
    const icons = d.APP_ICONS || root.APP_ICONS || {};
    const box = document.getElementById(`dokkai-trans-${dokkaiId}`);
    if (box) {
      const isHidden = (box.style.display === 'none');
      box.style.display = isHidden ? 'block' : 'none';
      if (btn) {
        btn.innerHTML = isHidden
          ? `<span style="display:inline-flex;align-items:center;gap:5px;">${icons.eyeOff} <span>Ẩn Dịch Nghĩa</span></span>`
          : `<span style="display:inline-flex;align-items:center;gap:5px;">${icons.eye} <span>Xem Dịch Nghĩa</span></span>`;
      }
    }
  }

  function handleSelectOption(moduleId, questionId, optIdx, isDokkai = false, deps = null) {
    const d = getDeps(deps);
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(12);
    const state = getModuleState(moduleId, isDokkai);
    if (state.submitted) return;
    if (!isDokkai && state.timer?.pausedSeconds > 0) {
      d.showToast?.('Hãy tiếp tục tính giờ để chọn đáp án.');
      return;
    }
    if (!isDokkai && Number.isFinite(state.timer?.deadline) && state.timer.deadline <= Date.now()) {
      finalizeModuleSubmission(moduleId, false, d);
      return;
    }
    const question = getQuestionsForModule(moduleId, isDokkai, d).find(q => q.id === questionId);
    if (!question || !Number.isInteger(optIdx) || optIdx < 0 || optIdx >= question.options.length) return;
    if (isGrammarSetId(moduleId) && state.part && question.part !== state.part) return;
    state.selections = state.selections || {};
    state.selections[questionId] = optIdx;
    saveModuleState(moduleId, state, isDokkai);

    if (typeof document !== 'undefined') {
      const card = document.getElementById(`card-${questionId}`);
      if (card && card.querySelectorAll) {
        const buttons = card.querySelectorAll('.option-btn');
        buttons.forEach((btn, idx) => {
          btn.classList.toggle('selected', idx === optIdx);
          btn.setAttribute?.('aria-pressed', String(idx === optIdx));
        });
        card.classList.remove('unanswered-pulse');
        card.classList.add('card-just-answered');
        setTimeout(() => { if (card) card.classList.remove('card-just-answered'); }, 400);
      }

      if (!isDokkai) {
        const palBtn = document.getElementById(`palette-btn-${questionId}`);
        if (palBtn) palBtn.classList.add('answered');
      }
    }

    updateSubmitBarProgress(moduleId, isDokkai, d);

    if (quizAutoAdvanceTimeout) {
      clearTimeout(quizAutoAdvanceTimeout);
      quizAutoAdvanceTimeout = null;
    }

    if (typeof root.isQuizAutoAdvanceEnabled === 'function' && root.isQuizAutoAdvanceEnabled()) {
      quizAutoAdvanceTimeout = setTimeout(() => {
        quizAutoAdvanceTimeout = null;
        const activeId = root.currentActiveId || d.currentActiveId;
        if (activeId && activeId !== (isDokkai ? dokkaiLessonId(moduleId) : moduleId)) return;
        const latestState = getModuleState(moduleId, isDokkai);
        if (latestState && latestState.submitted) return;
        if (typeof root.triggerQuizAutoAdvance === 'function') {
          root.triggerQuizAutoAdvance(moduleId, questionId, isDokkai);
        }
      }, 350);
    }
  }

  function promptAndSubmit(moduleId, isDokkai, deps = null) {
    const d = getDeps(deps);
    const questions = getQuestionsForModule(moduleId, isDokkai, d);
    if (isDokkai && !getDokkaiItem(moduleId, d)) return;

    const state = getModuleState(moduleId, isDokkai);
    if (state.submitted) return;
    const selections = state.selections || {};
    const missing = questions.filter(q => selections[q.id] === undefined);

    if (missing.length > 0 && typeof d.showAppConfirm === 'function') {
      const title = isDokkai ? 'Nộp bài đọc hiểu?' : 'Nộp bài sớm?';
      const body = isDokkai
        ? `Bạn còn ${missing.length} câu chưa chọn đáp án.\nBạn có muốn nộp bài đọc hiểu ngay không? (Các câu chưa trả lời sẽ được tính 0 điểm)`
        : `Nộp cả đề ${questions.length} câu? Còn ${missing.length} câu bỏ trống${state.part ? ', kể cả các phần đang ẩn' : ''}. Các câu này nhận 0 điểm và không vào sổ lỗi sai.`;
      d.showAppConfirm(title, body, () => finalizeModuleSubmission(moduleId, isDokkai, d));
      if (typeof document !== 'undefined') {
        const firstMissing = !state.part && document.getElementById(`card-${missing[0].id}`);
        if (firstMissing && firstMissing.scrollIntoView) {
          firstMissing.scrollIntoView({ behavior: 'smooth', block: 'center' });
          firstMissing.classList.remove('unanswered-pulse');
          if (typeof d.safeRAF === 'function') {
            d.safeRAF(() => firstMissing.classList.add('unanswered-pulse'));
          }
        }
      }
      return;
    }

    finalizeModuleSubmission(moduleId, isDokkai, d);
  }

  function resetModuleProgress(moduleId, isDokkai, deps = null) {
    const d = getDeps(deps);
    const targetId = moduleId || d.currentActiveId;
    const routeId = isDokkai ? dokkaiLessonId(targetId) : targetId;
    const title = isDokkai ? 'Làm lại đoạn này?' : 'Làm lại bài trắc nghiệm?';
    const message = isDokkai
      ? 'Chỉ đáp án và điểm của đoạn đang mở sẽ được xóa. Bạn muốn tiếp tục không?'
      : 'Bạn có chắc muốn làm lại bộ câu hỏi trắc nghiệm này không?\nToàn bộ đáp án đã chọn sẽ được xóa để bạn làm lại từ đầu.';

    const executeReset = () => {
      cancelPendingTimers();
      if (!isDokkai) d.stopQuizTimer?.();
      if (typeof document !== 'undefined' && document.querySelector) {
        const wrapper = document.querySelector('.quiz-wrapper');
        if (wrapper && wrapper.classList) wrapper.classList.add('quiz-fade-reset');
      }
      if (typeof root.removeQuizMiniTimerWidget === 'function') root.removeQuizMiniTimerWidget();

      const storageKey = getPracticeStorageKey(targetId, isDokkai);
      try {
        const raw = getSecureStorageRaw(storageKey);
        const all = raw ? JSON.parse(raw) : {};
        if (all && typeof all === 'object' && isSafeKey(targetId)) {
          delete all[targetId];
          setSecureStorage(storageKey, JSON.stringify(all));
        }
      } catch (_e) {}

      if (typeof d.saveModuleScroll === 'function') d.saveModuleScroll(routeId, 0);

      resetModuleTimer = setTimeout(() => {
        resetModuleTimer = null;
        const activeId = root.currentActiveId || d.currentActiveId;
        if (activeId && activeId !== routeId) return;
        if (isDokkai) {
          renderDokkaiRoom(routeId, d, targetId);
          if (typeof d.showToast === 'function') d.showToast('Bạn có thể làm lại đoạn này từ đầu.');
        } else if (isGrammarSetId(targetId)) {
          const content = typeof document !== 'undefined' ? document.getElementById('lesson-content') : null;
          if (content) renderQuizView(targetId, content, d);
          if (typeof d.showToast === 'function') d.showToast('Đã đặt lại Bộ đề 2! Bạn có thể làm lại từ đầu.');
        } else {
          if (typeof d.renderContent === 'function') d.renderContent(targetId);
          if (typeof d.showToast === 'function') d.showToast('Đã đặt lại bài tập! Bạn có thể làm lại từ đầu.');
        }
      }, 180);
    };

    if (typeof d.showAppConfirm === 'function') {
      d.showAppConfirm(title, message, executeReset);
    } else {
      executeReset();
    }
  }

  const QuizDokkaiViewRenderer = {
    getDokkaiItem,
    cancelPendingTimers,
    isGrammarSetId,
    switchPracticeQuizSet,
    filterGrammarQuizPart,
    getPracticeQuizState: (quizId) => getModuleState(quizId, false),
    savePracticeQuizState: (quizId, state) => saveModuleState(quizId, state, false),
    getDokkaiState: (dokkaiId) => getModuleState(dokkaiId, true),
    saveDokkaiState: (dokkaiId, state) => saveModuleState(dokkaiId, state, true),
    renderQuizView,
    renderDokkaiRoom,
    toggleDokkaiTranslation,
    handleSelectOption,
    updateSubmitBarProgress,
    renderResultBanner,
    finalizePracticeQuizSubmission: (quizId, deps) => finalizeModuleSubmission(quizId, false, deps),
    finalizeDokkaiSubmission: (dokkaiId, deps) => finalizeModuleSubmission(dokkaiId, true, deps),
    submitPracticeQuiz: (quizId, deps) => promptAndSubmit(quizId, false, deps),
    submitDokkai: (dokkaiId, deps) => promptAndSubmit(dokkaiId, true, deps),
    restorePracticeAnswers: (quizId) => restoreModuleAnswers(quizId, false),
    restoreDokkaiAnswers: (dokkaiId) => restoreModuleAnswers(dokkaiId, true),
    resetPracticeProgress: (quizId, deps) => resetModuleProgress(quizId, false, deps),
    resetDokkaiProgress: (dokkaiId, deps) => resetModuleProgress(dokkaiId, true, deps)
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuizDokkaiViewRenderer;
  }
  if (root) {
    root.QuizDokkaiViewRenderer = QuizDokkaiViewRenderer;
  }
  if (typeof globalThis !== 'undefined') {
    globalThis.QuizDokkaiViewRenderer = QuizDokkaiViewRenderer;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : (typeof global !== 'undefined' ? global : this)));

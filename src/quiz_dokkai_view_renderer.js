/**
 * PRACTICE QUIZ & DOKKAI READING VIEW RENDERER
 * src/quiz_dokkai_view_renderer.js
 * --------------------------------------------------------------------------
 * Extracted & deduplicated View Renderer for:
 *  - 50 Practice Quiz arenas (50-question sets + matrix palette + auto-advance)
 *  - 50 Dokkai Reading rooms (split passage + translation + 5-question comprehension)
 *  - Shared submission grading, answer restoration & NotebookEngine mistake recording
 */
(function(root) {
  'use strict';

  const STORAGE_PRACTICE_KEY = 'minna_practice_answers';
  const STORAGE_DOKKAI_KEY = 'minna_dokkai_answers_v1';
  const STORAGE_COMPLETED_KEY = 'minna_completed_modules';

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
    const map = (deps && deps.practiceQuizData) || root.practiceQuizData || {};
    return Array.isArray(map[quizId]) ? map[quizId] : [];
  }

  function getDokkaiItem(dokkaiId, deps = null) {
    const list = (deps && Array.isArray(deps.dokkaiData) ? deps.dokkaiData : null)
      || (Array.isArray(root.dokkaiData) ? root.dokkaiData : []);
    return list.find(d => d && d.id === dokkaiId) || null;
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
    const storageKey = isDokkai ? STORAGE_DOKKAI_KEY : STORAGE_PRACTICE_KEY;
    const all = getJsonStorage(storageKey, {}, d => typeof d === 'object' && !Array.isArray(d));
    return (all && all[moduleId]) || { submitted: false, selections: {}, score: null };
  }

  function saveModuleState(moduleId, state, isDokkai) {
    if (!isSafeKey(moduleId)) return;
    const storageKey = isDokkai ? STORAGE_DOKKAI_KEY : STORAGE_PRACTICE_KEY;
    const all = getJsonStorage(storageKey, {}, d => typeof d === 'object' && !Array.isArray(d));
    all[moduleId] = state;
    setSecureStorage(storageKey, JSON.stringify(all));
  }

  function renderFeedbackMarkup(fb, isCorrect, q) {
    if (!fb) return;
    const letter = String.fromCharCode(65 + (Number.isFinite(Number(q.correctIdx)) ? Number(q.correctIdx) : 0));
    if (!isCorrect) {
      fb.className = 'quiz-feedback show feedback-wrong';
      fb.innerHTML = `
        <strong>✗ Chưa chính xác! (Đáp án đúng: ${letter})</strong>
        <div class="feedback-explanation"><em>Giải thích:</em> ${q.explanation || ''}</div>
      `;
    } else {
      fb.className = 'quiz-feedback show feedback-correct';
      fb.innerHTML = `
        <strong>✓ Chính xác! (Đáp án đúng: ${letter})</strong>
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
      const isCorrect = (selectedIdx !== undefined && selectedIdx === q.correctIdx);

      if (isCorrect) {
        correctCount++;
      } else if (recordMistakes && typeof root.NotebookEngine !== 'undefined' && typeof root.NotebookEngine.recordMistake === 'function') {
        root.NotebookEngine.recordMistake({
          id: `${moduleId}_${q.id}`,
          question: q.question,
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
          btn.classList.remove('selected');
          if (idx === q.correctIdx) {
            btn.classList.add('correct');
          } else if (idx === selectedIdx) {
            btn.classList.add('wrong', 'incorrect');
          }
        });

        const fb = document.getElementById(`feedback-${q.id}`);
        renderFeedbackMarkup(fb, isCorrect, q);

        if (!isDokkai) {
          const palBtn = document.getElementById(`palette-btn-${q.id}`);
          if (palBtn) {
            palBtn.classList.remove('answered');
            palBtn.classList.toggle('correct', isCorrect);
            palBtn.classList.toggle('wrong', !isCorrect);
          }
        }
      }
    });

    return correctCount;
  }

  function updateSubmitBarProgress(moduleId, isDokkai = false) {
    const questions = getQuestionsForModule(moduleId, isDokkai);
    const total = questions.length;
    if (total === 0) return;

    const state = getModuleState(moduleId, isDokkai);
    const selections = state.selections || {};
    const answeredCount = Object.keys(selections).length;

    if (typeof document === 'undefined') return;
    const countEl = document.getElementById('submit-progress-count');
    const fillEl = document.getElementById('submit-progress-fill');
    if (countEl) countEl.textContent = `Đã chọn: ${answeredCount}/${total} câu`;
    if (fillEl) {
      const pct = Math.round((answeredCount / total) * 100);
      fillEl.style.width = `${pct}%`;
    }
  }

  function renderResultBanner(moduleId, isDokkai, correctCount, totalCount, percentage) {
    if (typeof document === 'undefined') return;
    const panel = document.getElementById('quiz-bottom-panel');
    if (!panel) return;

    const isPass = percentage >= 60;
    const heading = percentage >= 80 ? 'Xuất Sắc!' : (isPass ? 'Đạt Yêu Cầu!' : 'Cần Ôn Tập Thêm!');
    const redoFn = isDokkai ? `resetDokkaiProgress('${moduleId}')` : `resetPracticeProgress('${moduleId}')`;
    const wrongCount = Math.max(0, totalCount - correctCount);

    panel.innerHTML = `
      <div class="quiz-result-banner ${isPass ? 'pass' : 'fail'}" id="quiz-result-banner">
        <div class="result-left">
          <div class="result-score-circle">
            <span class="score-main">${correctCount}/${totalCount}</span>
            <span class="score-percent">${percentage}%</span>
          </div>
          <div class="result-text">
            <h3 class="result-heading">${heading}</h3>
            <p class="result-subtext">
              Bạn làm đúng <strong>${correctCount}</strong> câu, sai <strong>${wrongCount}</strong> câu.
              ${wrongCount > 0 ? '(Xem giải thích chi tiết các câu sai bên dưới)' : '(Tất cả câu trả lời đều chính xác!)'}
            </p>
          </div>
        </div>
        <div class="result-actions">
          <button class="btn-redo-result" onclick="${redoFn}">
            <span>↻ Làm Lại Bài</span>
          </button>
        </div>
      </div>
    `;
  }

  function finalizeModuleSubmission(moduleId, isDokkai, deps = null) {
    cancelPendingTimers();
    const d = getDeps(deps);
    if (!isDokkai) {
      if (typeof d.stopQuizTimer === 'function') d.stopQuizTimer();
      else if (typeof root.removeQuizMiniTimerWidget === 'function') root.removeQuizMiniTimerWidget();

      if (typeof document !== 'undefined') {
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
    }

    const questions = getQuestionsForModule(moduleId, isDokkai, d);
    if (questions.length === 0) return null;

    const state = getModuleState(moduleId, isDokkai);
    if (state.submitted) return state.score;
    const selections = state.selections || {};
    const totalCount = questions.length;
    const correctCount = applySubmittedQuestionStates(moduleId, questions, selections, isDokkai, true);
    const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

    delete state.timer;
    state.submitted = true;
    state.score = { correct: correctCount, total: totalCount, percentage };
    saveModuleState(moduleId, state, isDokkai);

    if (percentage >= 60 && typeof d.getCompletedModules === 'function') {
      const list = d.getCompletedModules();
      if (Array.isArray(list) && !list.includes(moduleId)) {
        list.push(moduleId);
        setSecureStorage(STORAGE_COMPLETED_KEY, JSON.stringify(list));
        if (typeof d.renderSidebar === 'function') d.renderSidebar();
        if (typeof d.updateHeaderProgress === 'function') d.updateHeaderProgress();
      }
    }

    renderResultBanner(moduleId, isDokkai, correctCount, totalCount, percentage);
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
            if (btn) btn.classList.add('selected');
            if (!isDokkai) {
              const palBtn = document.getElementById(`palette-btn-${q.id}`);
              if (palBtn) palBtn.classList.add('answered');
            }
          }
        });
      }
      updateSubmitBarProgress(moduleId, isDokkai);
      return;
    }

    const correctCount = applySubmittedQuestionStates(moduleId, questions, selections, isDokkai, false);
    const totalCount = questions.length;
    const savedPercent = typeof state.score === 'number' ? state.score : state.score?.percentage;
    const percentage = Number.isFinite(savedPercent)
      ? Math.min(100, Math.max(0, savedPercent))
      : (totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0);
    renderResultBanner(moduleId, isDokkai, correctCount, totalCount, percentage);
  }

  function renderQuizView(id, content, deps) {
    cancelPendingTimers();
    if (!content || !id) return false;
    const d = getDeps(deps);
    const quizMap = d.practiceQuizData || root.practiceQuizData || {};
    if (!Object.prototype.hasOwnProperty.call(quizMap, id) || !Array.isArray(quizMap[id])) {
      return false;
    }
    const quizList = quizMap[id];
    const lessonNum = String(id).replace('quiz-', '');
    const lessonTitle = `Bài Tập - Bài ${lessonNum} Minna`;
    const isAutoAdvanceActive = typeof root.isQuizAutoAdvanceEnabled === 'function' ? root.isQuizAutoAdvanceEnabled() : true;
    const renderSyncBar = d.renderModuleSyncBar || (() => '');
    const renderFooterNav = d.renderModuleFooterNav || (() => '');
    const speakerIcon = d.SPEAKER_ICON_HTML || '';

    content.innerHTML = `
      ${renderSyncBar(lessonNum, 'quiz')}

      <div class="lesson-hero-card">
        <div class="hero-meta">
          <span class="badge badge-sakura">Luyện Tập JLPT</span>
          <span class="badge badge-primary">${quizList.length} Câu Hỏi</span>
          <button class="btn-redo" onclick="resetPracticeProgress('${id}')" title="Làm lại ${quizList.length} câu trắc nghiệm này">
            <span>↻ Làm lại bài</span>
          </button>
        </div>
        <h2 class="lesson-title">${lessonTitle}</h2>
      </div>

      <!-- THANH ĐIỀU HƯỚNG CÂU HỎI & CÔNG CỤ LÀM BÀI HỢP NHẤT -->
      <div class="quiz-top-bar" id="quizStickyBar">
        <div class="quiz-controls-wrap">
          <button id="btn-pause-timer" class="quiz-palette-toggle-btn btn-icon-only" onclick="toggleQuizTimer()" title="Tạm dừng hoặc tiếp tục tính giờ" aria-label="Tạm dừng tính giờ">Tạm dừng</button>
          <button id="btn-toggle-autoadvance"
                  class="quiz-palette-toggle-btn btn-autoadvance btn-icon-only ${isAutoAdvanceActive ? 'active' : ''}"
                  onclick="toggleQuizAutoAdvance()"
                  title="Tự động chuyển câu khi chọn đáp án (${isAutoAdvanceActive ? 'Đang BẬT' : 'Đang TẮT'})"
                  aria-label="Tự chuyển câu">
            <span class="autoadvance-icon"><svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></span>
            <span class="btn-label-text">Tự chuyển</span>
            <strong class="autoadvance-status" id="autoadvance-status-label">${isAutoAdvanceActive ? 'BẬT' : 'TẮT'}</strong>
          </button>
          <button class="quiz-palette-toggle-btn btn-palette-toggle btn-icon-only" onclick="togglePaletteView()" aria-controls="quiz-palette-container" aria-expanded="true" title="Ẩn/Hiện Bảng câu hỏi (1-${quizList.length})" aria-label="Bảng câu hỏi">
            <svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            <span class="btn-label-text">Bảng câu hỏi</span>
          </button>
        </div>

        <div class="quiz-topbar-actions" id="quizTopBarActions">
          <div class="mini-timer-pill" id="quizMiniTimerPill" onclick="toggleQuizTimer()" title="Đồng hồ làm bài - Bấm để tạm dừng/tiếp tục" aria-label="Đồng hồ đếm ngược">
            <span class="mini-timer-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </span>
            <strong class="mini-timer-val" id="quizMiniClockText">30:00</strong>
            <span class="quiz-timer-display" id="quiz-timer-clock" style="display:none;" aria-hidden="true">30:00</span>
          </div>
          <button type="button" class="mini-btn-submit btn-icon-only" onclick="submitPracticeQuiz('${id}')" title="Nộp bài và xem kết quả" aria-label="Nộp bài">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span class="btn-label-text">Nộp bài</span>
          </button>
        </div>
      </div>

      <!-- BẢNG MA TRẬN CÂU HỎI ĐỂ NHẢY NHANH -->
      <div class="quiz-palette-container" id="quiz-palette-container">
        <div class="quiz-palette-grid">
          ${quizList.map((q, idx) => `
            <button class="q-palette-btn" id="palette-btn-${q.id}" data-qid="${q.id}" onclick="scrollToQuestion('${q.id}')" title="Nhảy tới Câu ${idx + 1}">
              ${idx + 1}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="quiz-wrapper">
        ${quizList.map((q, qIdx) => `
          <div class="quiz-card" id="card-${q.id}">
            <div class="quiz-question-title">
              <div class="quiz-q-content">
                <span class="quiz-q-badge">Câu ${qIdx + 1}</span>
                <span class="quiz-q-text">${q.question}</span>
              </div>
              <button class="speak-btn-mini" onclick="speakQuizQuestion('${id}', '${q.id}', this, event)" title="Nghe câu hỏi này">
                ${speakerIcon}
              </button>
            </div>
            <div class="options-grid">
              ${q.options.map((opt, optIdx) => `
                <button class="option-btn"
                        id="btn-${q.id}-${optIdx}"
                        onclick="handleSelectOption('${id}', '${q.id}', ${optIdx}, false)">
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
              <span id="submit-progress-count">Đã chọn: 0/${quizList.length} câu</span>
            </div>
            <div class="submit-progress-bar">
              <div class="submit-progress-fill" id="submit-progress-fill" style="width: 0%"></div>
            </div>
          </div>
          <button id="btn-submit-exam" class="btn-submit-exam" onclick="submitPracticeQuiz('${id}')">
            <span>Nộp Bài &amp; Xem Kết Quả</span>
          </button>
        </div>
      </div>

      ${renderFooterNav(lessonNum, 'quiz')}
    `;

    const state = getModuleState(id, false);
    if (!state.submitted) {
      if (typeof root.initQuizTimer === 'function') root.initQuizTimer(id);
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
    if (typeof d.initScrollReveal === 'function') d.initScrollReveal();
    if (typeof d.restoreScrollPosition === 'function' && typeof d.getModuleScroll === 'function') {
      d.restoreScrollPosition(d.getModuleScroll(id));
    }
    return true;
  }

  function renderDokkaiRoom(dokkaiId, deps = null) {
    cancelPendingTimers();
    if (typeof document === 'undefined') return false;
    const content = document.getElementById('lesson-content');
    if (!content) return false;

    const d = getDeps(deps);
    const dokkai = getDokkaiItem(dokkaiId, d);
    if (!dokkai) return false;

    const icons = d.APP_ICONS || root.APP_ICONS || {};
    const speakerIcon = d.SPEAKER_ICON_HTML || '';
    const renderSyncBar = d.renderModuleSyncBar || (() => '');
    const renderFooterNav = d.renderModuleFooterNav || (() => '');
    const lessonNum = String(dokkaiId).replace('dokkai-', '');
    const isAutoAdvanceActive = typeof root.isQuizAutoAdvanceEnabled === 'function' ? root.isQuizAutoAdvanceEnabled() : true;

    content.innerHTML = `
      ${renderSyncBar(lessonNum, 'dokkai')}

      <div class="lesson-hero-card">
        <div class="hero-meta">
          <span class="badge badge-sakura">Luyện Đọc Hiểu</span>
          <span class="badge badge-primary">1 Bài Đọc</span>
          <span class="badge badge-green">${Array.isArray(dokkai.questions) ? dokkai.questions.length : 0} Câu Hỏi Đi Kèm</span>
          <button class="btn-redo" onclick="resetDokkaiProgress('${dokkai.id}')" title="Làm lại bài đọc hiểu này">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Làm lại bài</span></span>
          </button>
        </div>
        <h2 class="lesson-title">${dokkai.title}</h2>
      </div>

      <div class="dokkai-split-view">
        <div class="dokkai-passage-col">
          <section class="section-card dokkai-passage-sticky-card">
            <div class="section-header">
              <h3 class="section-title">Nội Dung Bài Đọc</h3>
            </div>
            <div class="dokkai-passage">${dokkai.passage}</div>
            <div class="dokkai-actions-bar">
              <button class="btn-dokkai-tool" onclick="speakDokkaiPassage('${dokkai.id}', this, event)" title="Nghe phát âm toàn bài đọc">
                ${speakerIcon} <span>Nghe Bài Đọc</span>
              </button>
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
                    <button class="speak-btn-mini" onclick="speakDokkaiQuestion('${dokkai.id}', '${q.id}', this, event)" title="Nghe câu hỏi này">
                      ${speakerIcon}
                    </button>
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

      ${renderFooterNav(lessonNum, 'dokkai')}
    `;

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

    state.selections = state.selections || {};
    state.selections[questionId] = optIdx;
    saveModuleState(moduleId, state, isDokkai);

    if (typeof document !== 'undefined') {
      const card = document.getElementById(`card-${questionId}`);
      if (card && card.querySelectorAll) {
        const buttons = card.querySelectorAll('.option-btn');
        buttons.forEach((btn, idx) => btn.classList.toggle('selected', idx === optIdx));
        card.classList.remove('unanswered-pulse');
        card.classList.add('card-just-answered');
        setTimeout(() => { if (card) card.classList.remove('card-just-answered'); }, 400);
      }

      if (!isDokkai) {
        const palBtn = document.getElementById(`palette-btn-${questionId}`);
        if (palBtn) palBtn.classList.add('answered');
      }
    }

    updateSubmitBarProgress(moduleId, isDokkai);

    if (quizAutoAdvanceTimeout) {
      clearTimeout(quizAutoAdvanceTimeout);
      quizAutoAdvanceTimeout = null;
    }

    if (typeof root.isQuizAutoAdvanceEnabled === 'function' && root.isQuizAutoAdvanceEnabled()) {
      quizAutoAdvanceTimeout = setTimeout(() => {
        quizAutoAdvanceTimeout = null;
        const activeId = root.currentActiveId || d.currentActiveId;
        if (activeId && activeId !== moduleId) return;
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
    const selections = state.selections || {};
    const missing = questions.filter(q => selections[q.id] === undefined);

    if (missing.length > 0 && typeof d.showAppConfirm === 'function') {
      const title = isDokkai ? 'Nộp bài đọc hiểu?' : 'Nộp bài sớm?';
      const body = isDokkai
        ? `Bạn còn ${missing.length} câu chưa chọn đáp án.\nBạn có muốn nộp bài đọc hiểu ngay không? (Các câu chưa trả lời sẽ được tính 0 điểm)`
        : `Bạn còn ${missing.length} câu chưa chọn đáp án.\nBạn có muốn nộp bài ngay bây giờ không? (Các câu chưa trả lời sẽ được tính 0 điểm)`;
      d.showAppConfirm(title, body, () => finalizeModuleSubmission(moduleId, isDokkai, d));
      if (typeof document !== 'undefined') {
        const firstMissing = document.getElementById(`card-${missing[0].id}`);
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
    const title = isDokkai ? 'Làm lại bài đọc hiểu?' : 'Làm lại bài trắc nghiệm?';
    const message = isDokkai
      ? 'Bạn có chắc muốn làm lại bài đọc hiểu này không?\nCác đáp án đã chọn sẽ được xóa để bạn làm lại từ đầu.'
      : 'Bạn có chắc muốn làm lại bộ câu hỏi trắc nghiệm này không?\nToàn bộ đáp án đã chọn sẽ được xóa để bạn làm lại từ đầu.';

    const executeReset = () => {
      cancelPendingTimers();
      if (!isDokkai) d.stopQuizTimer?.();
      if (typeof document !== 'undefined' && document.querySelector) {
        const wrapper = document.querySelector('.quiz-wrapper');
        if (wrapper && wrapper.classList) wrapper.classList.add('quiz-fade-reset');
      }
      if (typeof root.removeQuizMiniTimerWidget === 'function') root.removeQuizMiniTimerWidget();

      const storageKey = isDokkai ? STORAGE_DOKKAI_KEY : STORAGE_PRACTICE_KEY;
      try {
        const raw = getSecureStorageRaw(storageKey);
        const all = raw ? JSON.parse(raw) : {};
        if (all && typeof all === 'object' && isSafeKey(targetId)) {
          delete all[targetId];
          setSecureStorage(storageKey, JSON.stringify(all));
        }
      } catch (_e) {}

      if (typeof d.saveModuleScroll === 'function') d.saveModuleScroll(targetId, 0);

      resetModuleTimer = setTimeout(() => {
        resetModuleTimer = null;
        const activeId = root.currentActiveId || d.currentActiveId;
        if (activeId && activeId !== targetId) return;
        if (isDokkai) {
          renderDokkaiRoom(targetId, d);
          if (typeof d.showToast === 'function') d.showToast('Đã đặt lại bài đọc hiểu! Bạn có thể làm lại từ đầu.');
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
    cancelPendingTimers,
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

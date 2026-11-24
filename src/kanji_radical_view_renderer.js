/**
 * KANJI MNEMONIC & 191 RADICALS STUDIO VIEW RENDERER
 * src/kanji_radical_view_renderer.js
 * --------------------------------------------------------------------------
 * Extracted View Renderer for:
 *  - Zone 07: 50 Kanji Lessons (Card List, Kana-Anchor Furigana, 3D Flashcards, 25Q Quiz)
 *  - Zone 08: 191 Radicals (17 Stroke Groups, KanjiVG Stroke Animation, 3D Flashcards, 25Q Quiz)
 */
(function(root) {
  'use strict';

  let currentKanjiTab = (typeof root.currentKanjiTab === 'string') ? root.currentKanjiTab : 'list';
  let currentKfcLesson = null;
  let kfcInitializedLessonNum = null;
  let kfcDeck = [];
  let kfcFilter = 'all';
  let kfcMode = 'kanji-first';
  let kfcIndex = 0;
  let kfcLearnedSet = new Set();
  let kfcKeydownAttached = false;
  let kfcQuizDeck = [];
  let kfcQuizIndex = 0;
  let kfcQuizScore = 0;
  let kfcQuizAdvanceTimer = null;
  let kanjiModuleSwitchTimer = null;

  let currentRadicalTab = (typeof root.currentRadicalTab === 'string') ? root.currentRadicalTab : 'list';
  let currentRadicalGroup = null;
  let rfcInitializedGroupId = null;
  let rfcDeck = [];
  let rfcScope = 'group';
  let rfcFilter = 'all';
  let rfcMode = 'char-first';
  let rfcIndex = 0;
  let rfcLearnedSet = new Set();
  let rfcKeydownAttached = false;
  let rfcQuizDeck = [];
  let rfcQuizIndex = 0;
  let rfcQuizScore = 0;
  let rfcQuizAdvanceTimer = null;
  let activeRadicalSession = 0;

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function escAttr(raw) {
    return String(raw == null ? '' : raw)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(list) {
    const arr = Array.isArray(list) ? [...list] : [];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function cancelPendingTimers() {
    if (kfcQuizAdvanceTimer) {
      clearTimeout(kfcQuizAdvanceTimer);
      kfcQuizAdvanceTimer = null;
    }
    if (rfcQuizAdvanceTimer) {
      clearTimeout(rfcQuizAdvanceTimer);
      rfcQuizAdvanceTimer = null;
    }
    if (kanjiModuleSwitchTimer) {
      clearTimeout(kanjiModuleSwitchTimer);
      kanjiModuleSwitchTimer = null;
    }
    activeRadicalSession++;
  }

  function getDeps(deps) {
    return deps || root || {};
  }

  function getIcons(deps) {
    return (deps && deps.APP_ICONS) || root.APP_ICONS || {};
  }

  function getSpeakerIcon(deps) {
    return (deps && deps.SPEAKER_ICON_HTML) || root.SPEAKER_ICON_HTML || '';
  }

  function stripBracketText(raw) {
    return String(raw || '').replace(/\[.*?\]/g, '').replace(/\(.*?\)/g, '').trim();
  }

  // ============================================================================
  // SECTION A: KANJI STUDIO & 3D FLASHCARD + 25Q REFLEX QUIZ
  // ============================================================================

  function getKanjiLessons(deps = null) {
    if (deps && Array.isArray(deps.kanjiLessonsData)) return deps.kanjiLessonsData;
    return Array.isArray(root.kanjiLessonsData) ? root.kanjiLessonsData : [];
  }

  function getFilteredKfcDeck() {
    if (kfcFilter === 'learned') return kfcDeck.filter(it => kfcLearnedSet.has(it.id));
    if (kfcFilter === 'unlearned') return kfcDeck.filter(it => !kfcLearnedSet.has(it.id));
    return kfcDeck;
  }

  function renderKanjiSection(sectionId, forcedTab = null, deps = null) {
    cancelPendingTimers();
    if (typeof document === 'undefined') return false;
    const content = document.getElementById('lesson-content');
    if (!content) return false;

    const d = getDeps(deps);
    const icons = getIcons(d);
    const speakerIcon = getSpeakerIcon(d);
    const kanjiList = getKanjiLessons(d);

    if (!kanjiList.length) {
      content.innerHTML = '<div class="lesson-hero-card"><h2 class="lesson-title">Đang tải dữ liệu Từ vựng Chữ Hán...</h2></div>';
      return true;
    }

    const extractNum = d.extractLessonNumber || root.extractLessonNumber || (() => 1);
    const lessonNum = extractNum(sectionId) || 1;
    const lesson = kanjiList.find(k => k.lesson === lessonNum || k.id === `kanji-${lessonNum}`) || kanjiList[0];
    if (!lesson) return false;

    currentKfcLesson = lesson;
    const isDirectFc = String(sectionId).startsWith('kanji-flashcard-');
    if (forcedTab) currentKanjiTab = forcedTab;
    else if (isDirectFc) currentKanjiTab = 'flashcard';
    else if (!currentKanjiTab) currentKanjiTab = 'list';
    root.currentKanjiTab = currentKanjiTab;

    const isCompleted = typeof d.isModuleCompleted === 'function' ? d.isModuleCompleted(lesson.id) : false;
    const loadLearned = d.loadKanjiLearnedSet || root.loadKanjiLearnedSet || (() => new Set());
    const learnedSet = loadLearned(lessonNum);
    const learnedCount = (lesson.items || []).filter(it => learnedSet.has(it.id)).length;
    const formatMnemonic = d.formatKanjiMnemonic || root.formatKanjiMnemonic || (r => String(r || ''));
    const formatExample = d.formatKanjiExampleSentence || root.formatKanjiExampleSentence || (() => '');
    const renderSyncBar = d.renderModuleSyncBar || root.renderModuleSyncBar || (() => '');
    const renderFooterNav = d.renderModuleFooterNav || root.renderModuleFooterNav || (() => '');

    content.innerHTML = `
      ${renderSyncBar(lessonNum, 'kanji')}

      <div class="lesson-hero-card">
        <div class="hero-top-row">
          <div class="hero-meta">
            <span class="badge badge-sakura">${lesson.level}</span>
            <span class="badge badge-primary">${lesson.items.length} Kanji</span>
            ${learnedCount > 0 ? `<span class="badge badge-amber">Đã nhớ: ${learnedCount}/${lesson.items.length}</span>` : ''}
          </div>
          <button class="btn-complete-icon ${isCompleted ? 'is-completed' : ''}"
                  onclick="toggleLessonComplete('${lesson.id}')"
                  aria-label="Đánh dấu hoàn thành phần này"
                  title="${isCompleted ? 'Đã hoàn thành (Bấm để hủy)' : 'Đánh dấu hoàn thành phần này'}">
            <span class="complete-icon-mark">${isCompleted ? '✓' : '○'}</span>
          </button>
        </div>
        <h2 class="lesson-title">${lesson.title}</h2>
      </div>

      <div class="kanji-tab-nav-wrapper" style="display: none !important;" aria-hidden="true">
        <div class="kanji-tab-nav" role="tablist" aria-label="Chế độ học Chữ Hán Bài ${lessonNum}">
          <button type="button"
                  class="kanji-tab-btn ${currentKanjiTab === 'list' ? 'active' : ''}"
                  id="tab-btn-kanji-list"
                  role="tab"
                  aria-selected="${currentKanjiTab === 'list' ? 'true' : 'false'}"
                  onclick="switchKanjiTab('list')">
            <span class="kanji-tab-icon">${icons.lightbulb}</span>
            <span class="kanji-tab-title">Chiết Tự &amp; Mẹo Nhớ</span>
            <span class="kanji-tab-pill">${lesson.items.length} Chữ Hán</span>
          </button>
          <button type="button"
                  class="kanji-tab-btn ${currentKanjiTab === 'flashcard' ? 'active' : ''}"
                  id="tab-btn-kanji-flashcard"
                  role="tab"
                  aria-selected="${currentKanjiTab === 'flashcard' ? 'true' : 'false'}"
                  onclick="switchKanjiTab('flashcard')">
            <span class="kanji-tab-icon">${icons.cards}</span>
            <span class="kanji-tab-title">Kiểm Tra Flashcard</span>
            <span class="kanji-tab-pill accent-amber">Luyện Trí Nhớ</span>
          </button>
        </div>
      </div>

      <div id="kanji-tab-pane-list" style="display: ${currentKanjiTab === 'list' ? 'block' : 'none'};">
        <div class="kanji-search-toolbar">
          <div class="vocab-filter-search" style="flex: 1; max-width: 520px;">
            <input type="text"
                   id="kanji-inline-search"
                   class="vocab-search-input"
                   placeholder="Tìm nhanh từ vựng, âm Hán Việt, cách đọc, mẹo nhớ trong bài này..."
                   oninput="filterLessonKanji(this.value)">
          </div>
          <div class="kanji-view-stats" style="display:flex;align-items:center;gap:8px;">
            <span id="kanji-count-badge" class="badge badge-primary">Hiển thị: ${lesson.items.length}/${lesson.items.length}</span>
            <button type="button" class="btn-tool btn-expand-pill btn-expand-all-kanji" onclick="toggleAllKanjiCards(this)" aria-expanded="false" title="Mở hoặc thu gọn tất cả mẹo nhớ chữ Hán">
              ${icons.chevronsDown || '<svg class="icon-svg pill-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="7 13 12 18 17 13"></polyline><polyline points="7 6 12 11 17 6"></polyline></svg>'}
              <span>Mở hết mẹo nhớ</span>
            </button>
          </div>
        </div>

        <div class="kanji-cards-container" id="kanji-cards-list">
          ${lesson.items.map(item => `
            <article class="kanji-study-card is-collapsed" id="kcard-${item.id}" data-word="${item.word}" data-reading="${item.reading || ''}" data-kanji="${item.kanji || item.word}" data-hanviet="${item.hanViet}" data-meaning="${item.meaning}">
              <div class="kcard-top-section" role="button" tabindex="0" aria-expanded="false" onclick="toggleKanjiCardDetail('${item.id}', event)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleKanjiCardDetail('${item.id}', event);}">
                <div class="kcard-header-bar">
                  <div class="kcard-title-group">
                    <h3 class="kcard-word-kanji">${item.word}</h3>
                    <strong class="kcard-word-hanviet">${item.hanViet}</strong>
                  </div>
                  <div class="kcard-meta-group">
                    ${item.type ? `<span class="badge badge-subtle kcard-type-badge">${item.type}</span>` : ''}
                    <button type="button" class="kcard-audio-btn btn-icon-only" data-speak="${escAttr(stripBracketText(item.reading || item.word))}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" title="Nghe phát âm từ: ${escAttr(item.word)}" aria-label="Nghe phát âm từ: ${escAttr(item.word)}">
                      <span class="audio-btn-icon">${speakerIcon}</span>
                    </button>
                    <button type="button" class="kcard-expand-btn" title="Xem Mẹo nhớ &amp; Ví dụ" aria-label="Xem Mẹo nhớ và Ví dụ">
                      <span class="kcard-expand-icon">${icons.lightbulb}</span>
                      <span class="kcard-expand-label">Mẹo nhớ</span>
                      <span class="kcard-expand-arrow" aria-hidden="true">${icons.chevronDown || '<svg class="icon-svg accordion-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>'}</span>
                    </button>
                  </div>
                </div>
                <div class="kcard-body-bar">
                  ${item.reading ? `<span class="kcard-word-reading">${item.reading}</span>` : ''}
                  ${item.reading && item.meaning ? '<span class="kcard-reading-dot">•</span>' : ''}
                  <span class="kcard-word-meaning-text">${item.meaning}</span>
                </div>
              </div>

              <div class="kcard-bottom-section">
                <div class="kcard-mnemonic-box">
                  <div class="mnemonic-badge-header">
                    <span class="mnemonic-icon">${icons.lightbulb}</span>
                    <strong class="mnemonic-title">Mẹo Ghi Nhớ &amp; Cấu Thành</strong>
                  </div>
                  <div class="mnemonic-content-flow">
                    ${formatMnemonic(item.mnemonic)}
                  </div>
                </div>
                ${item.example ? formatExample(item.example, item) : ''}
              </div>
            </article>
          `).join('')}
        </div>

        <div class="kcard-switch-cta-box">
          <div class="switch-cta-icon">${icons.cards}</div>
          <div class="switch-cta-info">
            <h4 class="switch-cta-title">Sẵn sàng kiểm tra trí nhớ Kanji Bài ${lessonNum}?</h4>
            <p class="switch-cta-desc">Chuyển sang Thẻ Kiểm Tra Flashcard để lật thẻ 3D, kiểm tra phản xạ câu chuyện mẹo nhớ và tự đánh giá xem bạn đã thuộc bao nhiêu chữ Hán!</p>
          </div>
          <button type="button" class="btn-switch-kfc" onclick="switchKanjiTab('flashcard', true)">
            <span>Bắt đầu Kiểm tra Flashcard →</span>
          </button>
        </div>

        <div class="lesson-completion-card">
          <div class="completion-card-inner">
            <div class="completion-text-wrap">
              <h4 class="completion-heading">Hoàn thành Mẹo nhớ Kanji Bài ${lessonNum}</h4>
              <p class="completion-sub">Bạn đã ghi nhớ toàn bộ các chữ Hán và mẹo chiết tự của bài này?</p>
            </div>
            <button id="btn-complete-lesson"
                    class="btn-complete-lesson ${isCompleted ? 'is-completed' : ''}"
                    onclick="toggleLessonComplete('${lesson.id}')">
              ${isCompleted ? '✓ Đã hoàn thành (Bấm để hủy)' : '✓ Đánh dấu hoàn thành phần này'}
            </button>
          </div>
        </div>
      </div>

      <div id="kanji-tab-pane-flashcard" style="display: ${currentKanjiTab === 'flashcard' ? 'block' : 'none'};">
        <div id="kanji-flashcard-mount"></div>

        <div class="lesson-completion-card">
          <div class="completion-card-inner">
            <div class="completion-text-wrap">
              <h4 class="completion-heading">Hoàn thành Kiểm tra Flashcard Bài ${lessonNum}</h4>
              <p class="completion-sub">Bạn đã thuộc hết bộ thẻ Flashcard và trả lời đúng các câu hỏi phản xạ?</p>
            </div>
            <button class="btn-complete-lesson ${isCompleted ? 'is-completed' : ''}"
                    onclick="toggleLessonComplete('${lesson.id}')">
              ${isCompleted ? '✓ Đã hoàn thành (Bấm để hủy)' : '✓ Đánh dấu hoàn thành phần này'}
            </button>
          </div>
        </div>
      </div>

      ${renderFooterNav(lessonNum, 'kanji')}
    `;

    initKanjiFlashcardStudio(lesson, d);
    return true;
  }

  function switchKanjiTab(tabName, shouldScroll = false, deps = null) {
    const d = getDeps(deps);
    const prevTab = currentKanjiTab;
    currentKanjiTab = tabName === 'flashcard' ? 'flashcard' : 'list';
    root.currentKanjiTab = currentKanjiTab;

    if (typeof document === 'undefined') return;
    const listBtn = document.getElementById('tab-btn-kanji-list');
    const fcBtn = document.getElementById('tab-btn-kanji-flashcard');
    const listPane = document.getElementById('kanji-tab-pane-list');
    const fcPane = document.getElementById('kanji-tab-pane-flashcard');

    if (listBtn) {
      listBtn.classList.toggle('active', currentKanjiTab === 'list');
      listBtn.setAttribute('aria-selected', currentKanjiTab === 'list' ? 'true' : 'false');
    }
    if (fcBtn) {
      fcBtn.classList.toggle('active', currentKanjiTab === 'flashcard');
      fcBtn.setAttribute('aria-selected', currentKanjiTab === 'flashcard' ? 'true' : 'false');
    }

    if (listPane) listPane.style.display = currentKanjiTab === 'list' ? 'block' : 'none';
    if (fcPane) fcPane.style.display = currentKanjiTab === 'flashcard' ? 'block' : 'none';

    const activePane = currentKanjiTab === 'flashcard' ? fcPane : listPane;
    const raf = d.safeRAF || root.safeRAF || (cb => cb());
    if (activePane && prevTab !== currentKanjiTab && activePane.classList) {
      const dir = currentKanjiTab === 'flashcard' ? 'next' : 'prev';
      activePane.classList.remove('ios-pane-entering');
      if (activePane.setAttribute) activePane.setAttribute('data-nav-dir', dir);
      raf(() => {
        activePane.classList.add('ios-pane-entering');
        setTimeout(() => activePane.classList.remove('ios-pane-entering'), 260);
      });
    }

    const syncTabs = document.querySelectorAll ? document.querySelectorAll('.sync-tab-btn') : [];
    syncTabs.forEach(btn => {
      const text = btn.textContent || '';
      if (text.includes('Mẹo nhớ Kanji')) btn.classList.toggle('active', currentKanjiTab === 'list');
      else if (text.includes('Kiểm tra Flashcard')) btn.classList.toggle('active', currentKanjiTab === 'flashcard');
    });

    if (currentKanjiTab === 'flashcard') {
      if (currentKfcLesson) initKanjiFlashcardStudio(currentKfcLesson, d);
      if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
    } else if (kfcQuizAdvanceTimer) {
      clearTimeout(kfcQuizAdvanceTimer);
      kfcQuizAdvanceTimer = null;
    }

    if (shouldScroll) {
      const target = (currentKanjiTab === 'flashcard'
        ? document.getElementById('kanji-tab-pane-flashcard')
        : document.getElementById('kanji-tab-pane-list')) || document.querySelector('.lesson-hero-card');
      if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function switchKanjiModule(lessonNum, tabName = 'list', deps = null) {
    const d = getDeps(deps);
    currentKanjiTab = tabName;
    root.currentKanjiTab = currentKanjiTab;
    const targetId = `kanji-${lessonNum}`;
    const activeId = root.currentActiveId || d.currentActiveId;
    if (activeId === targetId) {
      switchKanjiTab(tabName, true, d);
    } else if (typeof d.switchModule === 'function') {
      d.switchModule(targetId);
      if (kanjiModuleSwitchTimer) {
        clearTimeout(kanjiModuleSwitchTimer);
        kanjiModuleSwitchTimer = null;
      }
      kanjiModuleSwitchTimer = setTimeout(() => {
        kanjiModuleSwitchTimer = null;
        if ((root.currentActiveId || d.currentActiveId) !== targetId) return;
        switchKanjiTab(tabName, true, d);
      }, 50);
    }
  }

  function initKanjiFlashcardStudio(lesson, deps = null) {
    if (!lesson || typeof document === 'undefined') return;
    if (kfcQuizAdvanceTimer) {
      clearTimeout(kfcQuizAdvanceTimer);
      kfcQuizAdvanceTimer = null;
    }
    const d = getDeps(deps);
    const icons = getIcons(d);
    const speakerIcon = getSpeakerIcon(d);

    if (kfcInitializedLessonNum !== lesson.lesson) {
      kfcMode = 'kanji-first';
      kfcFilter = 'all';
    }

    kfcInitializedLessonNum = lesson.lesson;
    currentKfcLesson = lesson;
    kfcDeck = Array.isArray(lesson.items) ? [...lesson.items] : [];
    root.kfcDeck = kfcDeck;
    const loadLearned = d.loadKanjiLearnedSet || root.loadKanjiLearnedSet || (() => new Set());
    kfcLearnedSet = loadLearned(lesson.lesson);
    kfcIndex = 0;

    const mount = document.getElementById('kanji-flashcard-mount');
    if (!mount) return;

    const total = kfcDeck.length;
    const learnedCount = kfcDeck.filter(it => kfcLearnedSet.has(it.id)).length;
    const unlearnedCount = total - learnedCount;

    mount.innerHTML = `
      <div class="kanji-flashcard-studio">
        <div class="kfc-header">
          <div class="kfc-header-info">
            <div class="kfc-title-row">
              <span class="kfc-badge-icon">${icons.cards}</span>
              <div>
                <h3 class="kfc-title">Kiểm Tra Flashcard Mẹo Nhớ Chữ Hán - Bài ${lesson.lesson}</h3>
              </div>
            </div>
          </div>

          <div class="kfc-filter-group" role="tablist" aria-label="Lọc thẻ kiểm tra">
            <button type="button" class="kfc-filter-chip ${kfcFilter === 'all' ? 'active' : ''}" data-filter="all" onclick="filterKfcDeck('all', this)">
              Tất cả (<span id="kfc-count-all">${total}</span>)
            </button>
            <button type="button" class="kfc-filter-chip ${kfcFilter === 'unlearned' ? 'active' : ''}" data-filter="unlearned" onclick="filterKfcDeck('unlearned', this)">
              Chưa thuộc (<span id="kfc-count-unlearned">${unlearnedCount}</span>)
            </button>
            <button type="button" class="kfc-filter-chip ${kfcFilter === 'learned' ? 'active' : ''}" data-filter="learned" onclick="filterKfcDeck('learned', this)">
              Đã thuộc (<span id="kfc-count-learned">${learnedCount}</span>)
            </button>
          </div>
        </div>

        <div class="kfc-toolbar-bar">
          <div class="kfc-progress-wrap">
            <div class="kfc-progress-labels">
              <span class="kfc-counter-label" id="kfc-index-label">Thẻ 1 / ${total}</span>
              <span class="kfc-learned-label" id="kfc-learned-label">Đã thuộc: ${learnedCount}/${total} (${Math.round((learnedCount / (total || 1)) * 100)}%)</span>
            </div>
            <div class="kfc-progress-track">
              <div class="kfc-progress-bar" id="kfc-progress-bar" style="width: ${(learnedCount / (total || 1)) * 100}%;"></div>
            </div>
          </div>

          <div class="kfc-mode-selector">
            <span class="kfc-mode-title">Chế độ kiểm tra:</span>
            <button type="button" class="kfc-mode-btn ${kfcMode === 'kanji-first' ? 'active' : ''}" id="kfc-mode-kanji" onclick="setKfcMode('kanji-first', this)" title="Mặt trước: Chữ Hán ➔ Mặt sau: Mẹo nhớ &amp; Nghĩa">
              <span>Chữ Hán ➔ Mẹo nhớ</span>
            </button>
            <button type="button" class="kfc-mode-btn ${kfcMode === 'mnemonic-first' ? 'active' : ''}" id="kfc-mode-mnemonic" onclick="setKfcMode('mnemonic-first', this)" title="Mặt trước: Mẹo nhớ ➔ Mặt sau: Chữ Hán">
              <span>Mẹo nhớ ➔ Chữ Hán</span>
            </button>
            <button type="button" class="kfc-mode-btn ${kfcMode === 'quiz-mode' ? 'active' : ''}" id="kfc-mode-quiz" onclick="setKfcMode('quiz-mode', this)" title="Trắc nghiệm phản xạ 25 câu: Trộn lẫn Chữ Hán và Nghĩa, nhận diện mặt chữ gần giống nhau">
              <span style="display:inline-flex;align-items:center;gap:6px;">${icons.bolt} <span>Trắc Nghiệm Phản Xạ (25 Câu)</span></span>
            </button>
          </div>
        </div>

        <div class="kfc-card-stage" id="kfc-card-stage" style="display: ${kfcMode === 'quiz-mode' ? 'none' : 'flex'};">
          <div class="kfc-flashcard-3d" id="kfc-card" role="button" tabindex="0" title="Chạm để lật thẻ (hoặc phím Space)" onclick="flipKfcCard()">
            <div class="kfc-face kfc-front" id="kfc-face-front"></div>
            <div class="kfc-face kfc-back" id="kfc-face-back"></div>
          </div>

          <div class="kfc-rating-actions" id="kfc-rating-actions">
            <button type="button" class="kfc-btn-rate kfc-rate-unlearned" onclick="rateKfcCurrent(false)" title="Đánh dấu Chưa Thuộc (Phím 1)">
              <span class="rate-icon">${icons.xCircle}</span>
              <span>Chưa Nhớ</span>
              <span class="key-shortcut">[1]</span>
            </button>
            <button type="button" class="kfc-btn-rate kfc-rate-flip" onclick="flipKfcCard()" title="Lật thẻ (Phím Space)">
              <span class="rate-icon">${icons.flip}</span>
              <span>Lật Thẻ</span>
              <span class="key-shortcut">[Space]</span>
            </button>
            <button type="button" class="kfc-btn-rate kfc-rate-learned" onclick="rateKfcCurrent(true)" title="Đánh dấu Đã Thuộc (Phím 2)">
              <span class="rate-icon">${icons.checkCircle}</span>
              <span>Đã Nhớ</span>
              <span class="key-shortcut">[2]</span>
            </button>
          </div>

          <div class="kfc-nav-controls" id="kfc-nav-controls">
            <button type="button" class="btn-tool" onclick="navKfcPrev()" title="Thẻ trước (Phím ←)">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.arrowLeft} <span>Trước</span></span>
            </button>
            <button type="button" class="btn-tool btn-tool-primary" id="kfc-audio-btn" onclick="speakKfcCurrent(event)" title="Phát âm tiếng Nhật chuẩn Tokyo">
              <span style="display:inline-flex;align-items:center;gap:4px;">${speakerIcon} <span>Phát Âm</span></span>
            </button>
            <button type="button" class="btn-tool" onclick="shuffleKfcDeck()" title="Trộn ngẫu nhiên bộ thẻ">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.shuffle} <span>Trộn Thẻ</span></span>
            </button>
            <button type="button" class="btn-tool" onclick="resetKfcProgress()" title="Đặt lại đánh giá nhớ của bài này">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Đặt Lại</span></span>
            </button>
            <button type="button" class="btn-tool" onclick="navKfcNext()" title="Thẻ sau (Phím →)">
              <span style="display:inline-flex;align-items:center;gap:4px;"><span>Tiếp</span> ${icons.arrowRight}</span>
            </button>
          </div>
        </div>

        <div class="kfc-quiz-stage" id="kfc-quiz-stage" style="display: ${kfcMode === 'quiz-mode' ? 'block' : 'none'};"></div>
      </div>
    `;

    if (kfcMode === 'quiz-mode') {
      startKfcQuiz(d);
    } else {
      renderKfcCard(d);
    }

    if (!kfcKeydownAttached && typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('keydown', handleKfcKeydown);
      kfcKeydownAttached = true;
    }
  }

  function renderKfcCard(deps = null) {
    if (typeof document === 'undefined') return;
    const d = getDeps(deps);
    const icons = getIcons(d);
    const speakerIcon = getSpeakerIcon(d);
    const formatMnemonic = d.formatKanjiMnemonic || root.formatKanjiMnemonic || (r => String(r || ''));
    const formatExample = d.formatKanjiExampleSentence || root.formatKanjiExampleSentence || (() => '');

    const card = document.getElementById('kfc-card');
    const front = document.getElementById('kfc-face-front');
    const back = document.getElementById('kfc-face-back');
    const stage = document.getElementById('kfc-card-stage');
    const ratingActions = document.getElementById('kfc-rating-actions');
    const navControls = document.getElementById('kfc-nav-controls');
    if (!card || !front || !back) return;

    const filtered = getFilteredKfcDeck();
    const totalInFilter = filtered.length;
    const total = kfcDeck.length;
    const learnedCount = kfcDeck.filter(it => kfcLearnedSet.has(it.id)).length;
    const unlearnedCount = total - learnedCount;

    const countAll = document.getElementById('kfc-count-all');
    const countUnlearned = document.getElementById('kfc-count-unlearned');
    const countLearned = document.getElementById('kfc-count-learned');
    const learnedLabel = document.getElementById('kfc-learned-label');
    const progressBar = document.getElementById('kfc-progress-bar');
    const indexLabel = document.getElementById('kfc-index-label');

    if (countAll) countAll.textContent = String(total);
    if (countUnlearned) countUnlearned.textContent = String(unlearnedCount);
    if (countLearned) countLearned.textContent = String(learnedCount);
    if (learnedLabel) learnedLabel.textContent = `Đã thuộc: ${learnedCount}/${total} (${Math.round((learnedCount / (total || 1)) * 100)}%)`;
    if (progressBar) progressBar.style.width = `${(learnedCount / (total || 1)) * 100}%`;

    const oldEmpty = document.getElementById('kfc-empty-container');
    if (oldEmpty && oldEmpty.remove) oldEmpty.remove();
    else if (oldEmpty && oldEmpty.parentNode) oldEmpty.parentNode.removeChild(oldEmpty);

    if (totalInFilter === 0) {
      card.style.display = 'none';
      if (ratingActions) ratingActions.style.display = 'none';
      if (navControls) navControls.style.display = 'none';
      if (indexLabel) indexLabel.textContent = '0 / 0 thẻ';

      let emptyHtml = '';
      if (kfcFilter === 'unlearned') {
        emptyHtml = `
          <div class="kfc-empty-box">
            <div class="kfc-empty-icon">${icons.checkCircle}</div>
            <h4 class="kfc-empty-title">Xuất Sắc! Bạn Đã Ghi Nhớ Toàn Bộ Chữ Hán!</h4>
            <p class="kfc-empty-desc">Không còn chữ Hán nào chưa thuộc trong Bài ${currentKfcLesson ? currentKfcLesson.lesson : ''}. Bạn đã nắm vững 100% mẹo nhớ và chiết tự!</p>
            <div style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 10px;">
              <button type="button" class="btn-tool btn-tool-primary" onclick="filterKfcDeck('all')">Xem Tất Cả ${total} Thẻ</button>
              <button type="button" class="btn-tool" onclick="resetKfcProgress()">
                <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Đặt Lại Để Luyện Lại</span></span>
              </button>
            </div>
          </div>
        `;
      } else if (kfcFilter === 'learned') {
        emptyHtml = `
          <div class="kfc-empty-box">
            <div class="kfc-empty-icon">${icons.lightbulb}</div>
            <h4 class="kfc-empty-title">Chưa Có Thẻ Nào Được Đánh Dấu "Đã Nhớ"</h4>
            <p class="kfc-empty-desc">Hãy chuyển về danh sách tất cả các thẻ, lật thẻ để kiểm tra và nhấn nút "Đã Nhớ" khi bạn đã thuộc nhé!</p>
            <button type="button" class="btn-tool btn-tool-primary" onclick="filterKfcDeck('all')">Xem Tất Cả ${total} Thẻ</button>
          </div>
        `;
      } else {
        emptyHtml = `
          <div class="kfc-empty-box">
            <div class="kfc-empty-icon">${icons.book}</div>
            <h4 class="kfc-empty-title">Chưa Có Dữ Liệu Thẻ Cho Bài Này</h4>
            <p class="kfc-empty-desc">Dữ liệu từ vựng chữ Hán đang được cập nhật.</p>
          </div>
        `;
      }

      const emptyContainer = document.createElement('div');
      emptyContainer.id = 'kfc-empty-container';
      emptyContainer.innerHTML = emptyHtml;
      if (stage && stage.appendChild) stage.appendChild(emptyContainer);
      return;
    }

    card.style.display = 'block';
    if (ratingActions) ratingActions.style.display = 'flex';
    if (navControls) navControls.style.display = 'flex';

    if (kfcIndex >= totalInFilter) kfcIndex = 0;
    if (kfcIndex < 0) kfcIndex = totalInFilter - 1;
    if (indexLabel) indexLabel.textContent = `Thẻ ${kfcIndex + 1} / ${totalInFilter}`;

    const item = filtered[kfcIndex];
    card.classList.remove('flipped');

    const isLearned = kfcLearnedSet.has(item.id);
    const statusPillHtml = `
      <span class="kfc-status-pill ${isLearned ? 'is-learned' : ''}">
        ${isLearned ? '✓ Đã thuộc' : '○ Chưa thuộc'}
      </span>
    `;
    const speechTarget = stripBracketText(item.reading || item.word);

    if (kfcMode === 'mnemonic-first') {
      front.innerHTML = `
        ${statusPillHtml}
        <span class="kfc-face-tag accent-amber">THỬ THÁCH MẸO NHỚ</span>

        <div class="kfc-mnemonic-card-box" style="margin: 12px 0;">
          <div class="kfc-mnemonic-header">
            <span style="display:inline-flex;align-items:center;gap:5px;">${icons.lightbulb} <span>Câu chuyện &amp; Chiết tự:</span></span>
          </div>
          <div class="mnemonic-content-flow">
            ${formatMnemonic(item.mnemonic)}
          </div>
        </div>

        <div class="kfc-chips-row">
          <span class="badge badge-primary">Nghĩa: <strong>${item.meaning}</strong></span>
          ${item.hanViet ? `<span class="badge badge-sakura"><strong>${item.hanViet}</strong></span>` : ''}
        </div>

        <div class="kfc-flip-hint">
          <span style="display:inline-flex;align-items:center;gap:5px;">${icons.flip} <span>Đố bạn đây là Chữ Hán nào? Chạm để lật xem đáp án</span></span>
        </div>
      `;

      back.innerHTML = `
        ${statusPillHtml}
        <span class="kfc-face-tag accent-emerald">ĐÁP ÁN CHỮ HÁN</span>
        <div class="kfc-main-kanji accent-glow">${item.word}</div>

        <div class="kfc-back-top">
          <div class="kfc-back-word-title">
            <span class="kfc-back-reading">${item.reading || ''}</span>
            <strong class="kfc-back-kanji">${item.hanViet}</strong>
            <button type="button" class="kcard-audio-btn btn-icon-only" data-speak="${escAttr(speechTarget)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" title="Nghe phát âm: ${escAttr(item.word)}" aria-label="Nghe phát âm: ${escAttr(item.word)}">
              <span class="audio-btn-icon">${speakerIcon}</span>
            </button>
          </div>
          <div class="kfc-back-meaning">
            <span>${item.meaning}</span>
          </div>
        </div>

        <div class="kfc-chips-row">
          ${item.radicals ? `<span class="badge badge-subtle">Bộ thủ: ${item.radicals}</span>` : ''}
          ${item.strokes ? `<span class="badge badge-subtle">${item.strokes} nét</span>` : ''}
          ${item.type ? `<span class="badge badge-primary">${item.type}</span>` : ''}
        </div>

        ${item.example ? `<div class="kfc-back-example">${formatExample(item.example, item)}</div>` : ''}

        <div class="kfc-flip-hint">
          <span style="display:inline-flex;align-items:center;gap:5px;">${icons.flip} <span>Chạm để quay lại mặt trước</span></span>
        </div>
      `;
    } else {
      front.innerHTML = `
        ${statusPillHtml}
        <span class="kfc-face-tag">TỪ VỰNG CHỮ HÁN</span>
        <div class="kfc-main-kanji">${item.word}</div>
        <div class="kfc-hanviet-box">
          <strong class="kfc-hanviet-main">${item.hanViet}</strong>
        </div>
        <div class="kfc-chips-row">
          ${item.strokes ? `<span class="badge badge-subtle">${item.strokes} nét</span>` : ''}
          ${item.type ? `<span class="badge badge-subtle">${item.type}</span>` : ''}
        </div>
        <div class="kfc-flip-hint">
          <span style="display:inline-flex;align-items:center;gap:5px;">${icons.flip} <span>Chạm vào thẻ hoặc bấm phím Space để lật xem Mẹo nhớ &amp; Ý nghĩa</span></span>
        </div>
      `;

      back.innerHTML = `
        ${statusPillHtml}
        <span class="kfc-face-tag accent-emerald">ĐÁP ÁN: MẸO GHI NHỚ &amp; Ý NGHĨA</span>

        <div class="kfc-back-top">
          <div class="kfc-back-word-title">
            <strong class="kfc-back-kanji">${item.word}</strong>
            ${item.reading ? `<span class="kfc-back-reading">${item.reading}</span>` : ''}
            <button type="button" class="kcard-audio-btn btn-icon-only" data-speak="${escAttr(speechTarget)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" title="Nghe phát âm: ${escAttr(item.word)}" aria-label="Nghe phát âm: ${escAttr(item.word)}">
              <span class="audio-btn-icon">${speakerIcon}</span>
            </button>
          </div>
          <div class="kfc-back-meaning">
            <span>${item.meaning}</span>
          </div>
        </div>

        <div class="kfc-mnemonic-card-box">
          <div class="kfc-mnemonic-header">
            <span style="display:inline-flex;align-items:center;gap:5px;">${icons.lightbulb} <span>Mẹo Ghi Nhớ &amp; Cấu Thành:</span></span>
          </div>
          <div class="mnemonic-content-flow">
            ${formatMnemonic(item.mnemonic)}
          </div>
        </div>

        ${item.example ? `<div class="kfc-back-example">${formatExample(item.example, item)}</div>` : ''}

        <div class="kfc-flip-hint">
          <span style="display:inline-flex;align-items:center;gap:5px;">${icons.flip} <span>Chạm để quay lại mặt trước</span></span>
        </div>
      `;
    }
  }

  function flipKfcCard(deps = null) {
    if (typeof document === 'undefined') return;
    const d = getDeps(deps);
    const card = document.getElementById('kfc-card');
    if (card) {
      if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
      card.classList.toggle('flipped');
    }
  }

  function rateKfcCurrent(isLearned, deps = null) {
    const d = getDeps(deps);
    const filtered = getFilteredKfcDeck();
    if (!filtered.length || !currentKfcLesson) return;

    const item = filtered[kfcIndex];
    if (!item) return;

    if (isLearned) {
      kfcLearnedSet.add(item.id);
      if (typeof d.triggerHaptic === 'function') d.triggerHaptic(15);
      if (typeof d.showToast === 'function') d.showToast(`Đã nhớ: ${item.word} (${item.hanViet})`);
    } else {
      kfcLearnedSet.delete(item.id);
      if (typeof d.triggerHaptic === 'function') d.triggerHaptic(25);
      if (typeof d.showToast === 'function') d.showToast(`Cần ôn lại: ${item.word} (${item.hanViet})`);
    }

    const saveLearned = d.saveKanjiLearnedSet || root.saveKanjiLearnedSet;
    if (typeof saveLearned === 'function') saveLearned(currentKfcLesson.lesson, kfcLearnedSet);

    if (kfcFilter !== 'all') {
      const nextFiltered = getFilteredKfcDeck();
      if (kfcIndex >= nextFiltered.length) kfcIndex = 0;
    } else {
      kfcIndex = (kfcIndex + 1) % filtered.length;
    }
    renderKfcCard(d);
  }

  function navKfcNext(deps = null) {
    const d = getDeps(deps);
    const filtered = getFilteredKfcDeck();
    if (!filtered.length) return;
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
    kfcIndex = (kfcIndex + 1) % filtered.length;
    renderKfcCard(d);
  }

  function navKfcPrev(deps = null) {
    const d = getDeps(deps);
    const filtered = getFilteredKfcDeck();
    if (!filtered.length) return;
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
    kfcIndex = (kfcIndex - 1 + filtered.length) % filtered.length;
    renderKfcCard(d);
  }

  function shuffleKfcDeck(deps = null) {
    const d = getDeps(deps);
    if (!kfcDeck.length) return;
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(12);
    kfcDeck = shuffleArray(kfcDeck);
    root.kfcDeck = kfcDeck;
    kfcIndex = 0;
    renderKfcCard(d);
    if (typeof d.showToast === 'function') d.showToast('Đã trộn ngẫu nhiên bộ thẻ Flashcard!');
  }

  function resetKfcProgress(deps = null) {
    const d = getDeps(deps);
    if (!currentKfcLesson) return;
    kfcLearnedSet.clear();
    const saveLearned = d.saveKanjiLearnedSet || root.saveKanjiLearnedSet;
    if (typeof saveLearned === 'function') saveLearned(currentKfcLesson.lesson, kfcLearnedSet);
    kfcIndex = 0;
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(15);
    renderKfcCard(d);
    if (typeof d.showToast === 'function') d.showToast(`Đã đặt lại tiến độ ghi nhớ Bài ${currentKfcLesson.lesson}`);
  }

  function filterKfcDeck(filterType, _btnEl = null, deps = null) {
    const d = getDeps(deps);
    kfcFilter = filterType || 'all';
    kfcIndex = 0;
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);

    if (typeof document !== 'undefined' && document.querySelectorAll) {
      document.querySelectorAll('.kfc-filter-chip').forEach(chip => {
        chip.classList.toggle('active', chip.getAttribute('data-filter') === kfcFilter);
      });
    }

    if (kfcMode === 'quiz-mode') {
      setKfcMode('kanji-first', null, d);
    } else {
      renderKfcCard(d);
    }
  }

  function setKfcMode(mode, btnEl = null, deps = null) {
    const d = getDeps(deps);
    kfcMode = mode || 'kanji-first';
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);

    if (typeof document !== 'undefined') {
      const btns = document.querySelectorAll ? document.querySelectorAll('.kfc-mode-btn') : [];
      btns.forEach(b => b.classList.remove('active'));
      if (btnEl) {
        btnEl.classList.add('active');
      } else {
        const targetId = kfcMode === 'quiz-mode' ? 'kfc-mode-quiz' :
          kfcMode === 'mnemonic-first' ? 'kfc-mode-mnemonic' : 'kfc-mode-kanji';
        const targetBtn = document.getElementById(targetId);
        if (targetBtn) targetBtn.classList.add('active');
      }

      const cardStage = document.getElementById('kfc-card-stage');
      const quizStage = document.getElementById('kfc-quiz-stage');

      if (kfcMode === 'quiz-mode') {
        if (cardStage) cardStage.style.display = 'none';
        if (quizStage) {
          quizStage.style.display = 'block';
          startKfcQuiz(d);
        }
      } else {
        if (kfcQuizAdvanceTimer) {
          clearTimeout(kfcQuizAdvanceTimer);
          kfcQuizAdvanceTimer = null;
        }
        if (quizStage) quizStage.style.display = 'none';
        if (cardStage) {
          cardStage.style.display = 'flex';
          renderKfcCard(d);
        }
      }
    }
  }

  function speakKfcCurrent(event, deps = null) {
    if (event && event.stopPropagation) event.stopPropagation();
    const d = getDeps(deps);
    const filtered = getFilteredKfcDeck();
    if (!filtered.length) return;
    const item = filtered[kfcIndex];
    if (!item) return;
    const targetText = stripBracketText(item.reading || item.word);
    const btn = typeof document !== 'undefined' ? document.getElementById('kfc-audio-btn') : null;
    if (typeof d.speakJapanese === 'function') d.speakJapanese(targetText, btn, event);
  }

  function handleKfcKeydown(e) {
    if (typeof document === 'undefined') return;
    const mount = document.getElementById('kanji-flashcard-mount');
    if (!mount) return;
    const fcPane = document.getElementById('kanji-tab-pane-flashcard');
    if (!fcPane || fcPane.style.display === 'none') return;

    const targetTag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;
    if (kfcMode === 'quiz-mode') return;

    if (e.code === 'Space' || e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      flipKfcCard();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      navKfcNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      navKfcPrev();
    } else if (e.key === '1') {
      e.preventDefault();
      rateKfcCurrent(false);
    } else if (e.key === '2') {
      e.preventDefault();
      rateKfcCurrent(true);
    }
  }

  function startKfcQuiz(deps = null) {
    if (kfcQuizAdvanceTimer) {
      clearTimeout(kfcQuizAdvanceTimer);
      kfcQuizAdvanceTimer = null;
    }
    if (typeof document === 'undefined') return;
    const quizStage = document.getElementById('kfc-quiz-stage');
    if (!quizStage) return;

    const d = getDeps(deps);
    const kanjiList = getKanjiLessons(d);
    if (!currentKfcLesson && kanjiList.length) {
      const num = d.lastLessonNumber || 1;
      currentKfcLesson = kanjiList.find(l => l.lesson === num) || kanjiList[0];
    }
    if (!currentKfcLesson) return;

    const items = currentKfcLesson.items || [];
    if (items.length < 2) {
      quizStage.innerHTML = '<p class="kq-empty">Bài này đang cập nhật câu hỏi trắc nghiệm phản xạ.</p>';
      return;
    }

    if (root.QuizEngine && typeof root.QuizEngine.generateKanjiReflexQuiz === 'function') {
      kfcQuizDeck = root.QuizEngine.generateKanjiReflexQuiz(items, 25);
    } else {
      const TARGET_QUIZ_COUNT = 25;
      const half1 = Math.ceil(TARGET_QUIZ_COUNT / 2);
      const half2 = TARGET_QUIZ_COUNT - half1;
      const getMeaningFn = d.getMeaningDistractors || root.getMeaningDistractors || (() => []);
      const getLookalikeFn = d.getLookalikeKanjiDistractors || root.getLookalikeKanjiDistractors || (() => []);

      const shuffledPool1 = shuffleArray(items);
      const shuffledPool2 = shuffleArray(items);
      const k2mItems = [];
      for (let i = 0; i < half1; i++) k2mItems.push(shuffledPool1[i % shuffledPool1.length]);

      const remaining = shuffledPool1.slice(half1);
      const m2kItems = [];
      for (const it of remaining) {
        if (m2kItems.length >= half2) break;
        m2kItems.push(it);
      }
      for (const it of shuffledPool2) {
        if (m2kItems.length >= half2) break;
        if (!m2kItems.includes(it)) m2kItems.push(it);
      }
      while (m2kItems.length < half2 && items.length > 0) {
        m2kItems.push(items[m2kItems.length % items.length]);
      }

      const q1 = k2mItems.map(item => ({
        item,
        type: 'kanji-to-meaning',
        options: shuffleArray([
          { text: (item.meaning || '').trim(), isCorrect: true },
          ...getMeaningFn(item, items).map(m => ({ text: m, isCorrect: false }))
        ])
      }));
      const q2 = m2kItems.map(item => ({
        item,
        type: 'meaning-to-kanji',
        options: shuffleArray([
          { text: (item.word || '').trim(), isCorrect: true },
          ...getLookalikeFn(item, items).map(w => ({ text: w, isCorrect: false }))
        ])
      }));
      kfcQuizDeck = shuffleArray([...q1, ...q2]).slice(0, TARGET_QUIZ_COUNT);
    }

    kfcQuizIndex = 0;
    kfcQuizScore = 0;
    root.kfcQuizDeck = kfcQuizDeck;
    renderKfcQuizQuestion(d);
  }

  function renderKfcQuizQuestion(deps = null) {
    if (kfcQuizAdvanceTimer) {
      clearTimeout(kfcQuizAdvanceTimer);
      kfcQuizAdvanceTimer = null;
    }
    if (typeof document === 'undefined') return;
    const quizStage = document.getElementById('kfc-quiz-stage');
    if (!quizStage) return;

    const d = getDeps(deps);
    const icons = getIcons(d);
    const speakerIcon = getSpeakerIcon(d);
    const formatMnemonic = d.formatKanjiMnemonic || root.formatKanjiMnemonic || (r => String(r || ''));
    const formatExample = d.formatKanjiExampleSentence || root.formatKanjiExampleSentence || (() => '');

    if (kfcQuizIndex >= kfcQuizDeck.length) {
      const percent = Math.round((kfcQuizScore / (kfcQuizDeck.length || 1)) * 100);
      quizStage.innerHTML = `
        <div class="kfc-empty-box" style="padding: 36px 20px;">
          <div class="kfc-empty-icon">${percent >= 80 ? icons.checkCircle : icons.cards}</div>
          <h4 class="kfc-empty-title">Hoàn Thành Bài Kiểm Tra 25 Câu!</h4>
          <p class="kfc-empty-desc">
            Kết quả phản xạ nhận biết: <strong>${kfcQuizScore} / ${kfcQuizDeck.length}</strong> câu chính xác (${percent}%).
          </p>
          <div style="display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; margin-top: 14px;">
            <button type="button" class="btn-tool btn-tool-primary" onclick="startKfcQuiz()" style="min-height: 44px; padding: 10px 20px;">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Làm Lại Lượt Mới (25 câu)</span></span>
            </button>
            <button type="button" class="btn-tool" onclick="setKfcMode('kanji-first')" style="min-height: 44px; padding: 10px 20px;">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.cards} <span>Quay Lại Lật Flashcard 3D</span></span>
            </button>
          </div>
        </div>
      `;
      return;
    }

    const q = kfcQuizDeck[kfcQuizIndex];
    const item = q.item;
    const isK2M = q.type === 'kanji-to-meaning';
    const typeTag = isK2M ? 'Đoán Nghĩa Chữ Hán' : 'Phân Biệt Mặt Chữ Hán';
    const modeTitle = isK2M ? 'Chữ Hán ➔ Nghĩa Tiếng Việt' : 'Nghĩa Tiếng Việt ➔ Chữ Hán';

    quizStage.innerHTML = `
      <div class="practice-box" style="padding: 22px;">
        <div class="practice-box-header">
          <div class="practice-box-title">
            <span class="practice-icon-badge ${isK2M ? 'accent-sakura' : 'accent-indigo'}">${icons.bolt}</span>
            <h4>Trắc Nghiệm Phản Xạ: ${modeTitle}</h4>
          </div>
          <span class="practice-counter-pill accent-emerald">Đúng: ${kfcQuizScore}/${kfcQuizDeck.length}</span>
        </div>

        <div class="kq-body" style="min-height: 250px; justify-content: flex-start; gap: 16px;">
          <div style="text-align: center; width: 100%;">
            <span class="kq-step-tag">Câu ${kfcQuizIndex + 1}/${kfcQuizDeck.length} • ${typeTag}</span>
            ${isK2M
              ? `<div class="kfc-quiz-main-kanji" style="font-family: var(--font-mincho); font-size: clamp(48px, 6vw, 64px); font-weight: 700; color: var(--text-primary); margin: 10px 0; letter-spacing: 2px;">${item.word}</div>`
              : `<div class="kfc-quiz-main-meaning">"${item.meaning}"</div>`}
          </div>

          <div class="kq-options">
            ${q.options.map((opt, oIdx) => `
              <button type="button"
                      class="kq-opt"
                      style="font-size: ${isK2M ? '13.5px' : '17px'}; font-weight: ${isK2M ? '600' : '700'}; ${!isK2M ? 'font-family: var(--font-mincho), serif; letter-spacing: 0.5px;' : ''}"
                      data-correct="${opt.isCorrect ? 'true' : 'false'}">
                <span style="display: flex; align-items: center; gap: 8px;">
                  <strong style="color: var(--accent-primary); font-size: 13.5px; font-family: var(--font-sans); flex-shrink: 0;">${String.fromCharCode(65 + oIdx)}.</strong>
                  <span>${opt.text}</span>
                </span>
                <span class="kq-feedback-icon" style="display: none; font-size: 15px; font-weight: 800; font-family: var(--font-sans);"></span>
              </button>
            `).join('')}
          </div>

          <div id="kfc-quiz-mnemonic-reveal" style="display: none; width: 100%; margin-top: 8px;">
            <div class="kfc-mnemonic-card-box" style="margin: 0; background: var(--bg-card-inner); border-left: 4px solid var(--accent-primary);">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                <span style="font-weight: 800; font-size: 14px; color: var(--text-primary); display: inline-flex; align-items: center; gap: 6px;">${icons.book} <span>Thông Tin Từ Vựng &amp; Cách Đọc:</span></span>
                <button type="button" class="kcard-audio-btn" data-speak="${escAttr(stripBracketText(item.reading || item.word))}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" style="margin: 0; min-height: 36px; padding: 4px 12px;">
                  ${speakerIcon} <span>Nghe Phát Âm</span>
                </button>
              </div>

              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px; flex-wrap: wrap; padding-bottom: 10px; border-bottom: 1px dashed var(--border-color);">
                <span style="font-family: var(--font-mincho); font-size: 26px; font-weight: 800; color: var(--text-primary); letter-spacing: 1px;">${item.word}</span>
                ${item.reading ? `<span style="font-family: var(--font-japanese); font-size: 17px; font-weight: 700; color: var(--accent-primary);">${item.reading}</span>` : ''}
                <span style="font-size: 13.5px; font-weight: 700; color: var(--accent-primary); background: var(--bg-tertiary); padding: 3px 10px; border-radius: 6px; border: 1px solid var(--border-color); letter-spacing: 0.5px;">
                  ${item.hanViet}
                </span>
                <span style="font-size: 14px; font-weight: 600; color: var(--text-secondary);">
                  = <strong>${item.meaning}</strong>
                </span>
              </div>

              <div class="kfc-mnemonic-header">
                <span style="display: inline-flex; align-items: center; gap: 6px;">${icons.lightbulb} <span>Mẹo Ghi Nhớ &amp; Phân Tích Bộ Thủ:</span></span>
              </div>
              <div class="mnemonic-content-flow">
                ${formatMnemonic(item.mnemonic)}
              </div>

              ${item.example ? `<div style="margin-top: 10px;">${formatExample(item.example, item)}</div>` : ''}

              <div style="margin-top: 14px; text-align: right;">
                <button type="button" class="btn-tool btn-tool-primary" id="kfc-quiz-next-btn" onclick="advanceKfcQuizQuestion()" style="min-height: 44px; padding: 8px 18px; font-size: 14.5px; font-weight: 700; width: 100%; justify-content: center; display: inline-flex; align-items: center; gap: 6px;">
                  <span>Câu Tiếp Theo</span> ${icons.arrowRight}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="kq-controls">
          <button type="button" class="btn-tool" onclick="startKfcQuiz()">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Đổi Bộ Câu Hỏi</span></span>
          </button>
          <button type="button" class="btn-tool" onclick="setKfcMode('kanji-first')">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.cards} <span>Về Thẻ Flashcard 3D</span></span>
          </button>
        </div>
      </div>
    `;

    const optBtns = quizStage.querySelectorAll('.kq-opt');
    const revealBox = quizStage.querySelector('#kfc-quiz-mnemonic-reveal');

    optBtns.forEach(btn => {
      btn.onclick = () => {
        if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
        optBtns.forEach(b => b.disabled = true);
        const isCor = btn.getAttribute('data-correct') === 'true';
        const icon = btn.querySelector('.kq-feedback-icon');

        if (isCor) {
          btn.classList.add('correct');
          if (icon) { icon.textContent = '✓'; icon.style.display = 'inline'; }
          kfcQuizScore++;
        } else {
          btn.classList.add('wrong');
          if (icon) { icon.textContent = '✗'; icon.style.display = 'inline'; }
          optBtns.forEach(b => {
            if (b.getAttribute('data-correct') === 'true') {
              b.classList.add('correct');
              const cIcon = b.querySelector('.kq-feedback-icon');
              if (cIcon) { cIcon.textContent = '✓'; cIcon.style.display = 'inline'; }
            }
          });
        }

        const scorePill = quizStage.querySelector('.practice-counter-pill');
        if (scorePill) scorePill.textContent = `Đúng: ${kfcQuizScore}/${kfcQuizDeck.length}`;
        if (revealBox) revealBox.style.display = 'block';

        if (kfcQuizAdvanceTimer) clearTimeout(kfcQuizAdvanceTimer);
        kfcQuizAdvanceTimer = setTimeout(() => {
          kfcQuizAdvanceTimer = null;
          const liveStage = typeof document !== 'undefined' ? document.getElementById('kfc-quiz-stage') : null;
          if (!liveStage || kfcMode !== 'quiz-mode') return;
          advanceKfcQuizQuestion(d);
        }, 1600);
      };
    });
  }

  function advanceKfcQuizQuestion(deps = null) {
    if (kfcQuizAdvanceTimer) {
      clearTimeout(kfcQuizAdvanceTimer);
      kfcQuizAdvanceTimer = null;
    }
    kfcQuizIndex++;
    renderKfcQuizQuestion(deps);
  }

  function toggleKanjiCardDetail(itemId, ev, deps = null) {
    if (ev && ev.target && ev.target.closest && ev.target.closest('.kcard-audio-btn')) return;
    if (typeof document === 'undefined') return;
    const card = document.getElementById(`kcard-${itemId}`);
    if (!card) return;
    const isCollapsed = card.classList.toggle('is-collapsed');
    const isOpen = !isCollapsed;
    card.classList.toggle('is-open', isOpen);
    const topSec = card.querySelector ? card.querySelector('.kcard-top-section') : null;
    if (topSec && topSec.setAttribute) topSec.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    const d = getDeps(deps);
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(8);
  }

  function toggleAllKanjiCards(btn, deps = null) {
    if (typeof document === 'undefined') return;
    const d = getDeps(deps);
    const icons = getIcons(d);
    const cards = document.querySelectorAll ? document.querySelectorAll('.kanji-study-card') : [];
    if (!cards.length) return;
    const anyCollapsed = Array.from(cards).some(c => c.classList.contains('is-collapsed'));
    cards.forEach(c => {
      c.classList.toggle('is-collapsed', !anyCollapsed);
      c.classList.toggle('is-open', anyCollapsed);
      const topSec = c.querySelector ? c.querySelector('.kcard-top-section') : null;
      if (topSec && topSec.setAttribute) topSec.setAttribute('aria-expanded', anyCollapsed ? 'true' : 'false');
    });
    if (btn) {
      btn.classList.toggle('is-open', anyCollapsed);
      btn.setAttribute('aria-expanded', anyCollapsed ? 'true' : 'false');
      const icon = anyCollapsed
        ? (icons.chevronsUp || '<svg class="icon-svg pill-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="7 11 12 6 17 11"></polyline><polyline points="7 18 12 13 17 18"></polyline></svg>')
        : (icons.chevronsDown || '<svg class="icon-svg pill-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="7 13 12 18 17 13"></polyline><polyline points="7 6 12 11 17 6"></polyline></svg>');
      btn.innerHTML = `${icon}<span>${anyCollapsed ? 'Thu gọn mẹo nhớ' : 'Mở hết mẹo nhớ'}</span>`;
    }
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
  }

  // ============================================================================
  // SECTION B: 191 RADICALS STUDY, KANJIVG STROKE LOOPS & 3D FLASHCARD + QUIZ
  // ============================================================================

  function getRadicalsListData(deps = null) {
    if (deps && Array.isArray(deps.radicalsData)) return deps.radicalsData;
    return Array.isArray(root.radicalsData) ? root.radicalsData : [];
  }

  function getAllRadicalsFlat(deps = null) {
    const d = getDeps(deps);
    if (typeof d.getAllRadicalsList === 'function') return d.getAllRadicalsList();
    const list = [];
    getRadicalsListData(d).forEach(g => {
      if (Array.isArray(g.items)) {
        g.items.forEach(item => list.push(Object.assign({}, item, { strokeCount: g.strokeCount })));
      }
    });
    return list;
  }

  function getRfcCurrentScopeDeck(deps = null) {
    if (rfcScope === 'all') return getAllRadicalsFlat(deps);
    if (currentRadicalGroup && Array.isArray(currentRadicalGroup.items)) {
      return currentRadicalGroup.items.map(item => Object.assign({}, item, { strokeCount: currentRadicalGroup.strokeCount }));
    }
    return [];
  }

  function getFilteredRfcDeck() {
    if (rfcFilter === 'learned') return rfcDeck.filter(it => rfcLearnedSet.has(it.id));
    if (rfcFilter === 'unlearned') return rfcDeck.filter(it => !rfcLearnedSet.has(it.id));
    return rfcDeck;
  }

  function renderRadicalSection(sectionId, forcedTab = null, deps = null) {
    cancelPendingTimers();
    const currentSession = activeRadicalSession;
    if (typeof document === 'undefined') return false;
    const content = document.getElementById('lesson-content');
    if (!content) return false;

    const d = getDeps(deps);
    const radicalsList = getRadicalsListData(d);
    if (!radicalsList.length) return false;

    const isDirectFc = String(sectionId).startsWith('radicals-flashcard-');
    const cleanId = isDirectFc ? String(sectionId).replace('radicals-flashcard-', 'radicals-') : sectionId;
    const group = radicalsList.find(g => g.id === cleanId) || radicalsList[0];
    if (!group) return false;

    if (forcedTab) currentRadicalTab = forcedTab;
    else if (isDirectFc) currentRadicalTab = 'flashcard';
    else if (!currentRadicalTab) currentRadicalTab = 'list';

    const icons = getIcons(d);
    const isCompleted = typeof d.isModuleCompleted === 'function' ? d.isModuleCompleted(cleanId) : false;
    currentRadicalGroup = group;
    root.currentRadicalGroup = group;
    root.currentRadicalTab = currentRadicalTab;

    content.innerHTML = `
      <div class="radical-group-tabs" aria-label="Chọn nhóm bộ thủ theo số nét">
        ${radicalsList.map(g => {
          const strokeNum = String(g.id).replace('radicals-', '');
          const isActive = g.id === group.id;
          return `
            <button type="button" class="radical-group-pill ${isActive ? 'active' : ''}" onclick="switchModule('${g.id}')">
              <span>${strokeNum} nét</span>
              <small>(${g.items.length})</small>
            </button>
          `;
        }).join('')}
      </div>

      <div class="lesson-hero-card">
        <div class="hero-top-row">
          <div class="hero-meta">
            <span class="badge badge-sakura">Bộ Thủ</span>
            <span class="badge badge-green">${group.items.length} bộ</span>
          </div>
          <button class="btn-complete-icon ${isCompleted ? 'is-completed' : ''}"
                  onclick="toggleLessonComplete('${group.id}')"
                  aria-label="Đánh dấu hoàn thành phần này"
                  title="${isCompleted ? 'Đã hoàn thành (Bấm để hủy)' : 'Đánh dấu hoàn thành phần này'}">
            <span class="complete-icon-mark">${isCompleted ? '✓' : '○'}</span>
          </button>
        </div>
        <h2 class="lesson-title">${group.title}</h2>
      </div>

      <div class="kanji-tab-nav-wrapper radical-tab-nav-wrapper">
        <div class="kanji-tab-nav" role="tablist" aria-label="Chuyển chế độ học Bộ Thủ">
          <button type="button"
                  class="kanji-tab-btn ${currentRadicalTab === 'list' ? 'active' : ''}"
                  id="tab-btn-radical-list"
                  role="tab"
                  aria-selected="${currentRadicalTab === 'list' ? 'true' : 'false'}"
                  onclick="switchRadicalTab('list')">
            <span class="kanji-tab-icon">${icons.book}</span>
            <span class="kanji-tab-title">Tra Cứu &amp; Nét Viết</span>
            <span class="kanji-tab-pill">${group.items.length} Bộ thủ</span>
          </button>
          <button type="button"
                  class="kanji-tab-btn ${currentRadicalTab === 'flashcard' ? 'active' : ''}"
                  id="tab-btn-radical-flashcard"
                  role="tab"
                  aria-selected="${currentRadicalTab === 'flashcard' ? 'true' : 'false'}"
                  onclick="switchRadicalTab('flashcard')">
            <span class="kanji-tab-icon">${icons.cards}</span>
            <span class="kanji-tab-title">Kiểm Tra Flashcard</span>
            <span class="kanji-tab-pill accent-amber">Luyện Trí Nhớ</span>
          </button>
        </div>
      </div>

      <div id="radical-tab-pane-list" style="display: ${currentRadicalTab === 'list' ? 'block' : 'none'};">
        <div class="radical-filter-bar" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <input type="text"
                 id="radical-filter-input"
                 class="vocab-search-input radical-search-input"
                 style="flex:1;min-width:220px;"
                 placeholder="Tìm nhanh bộ thủ trong nhóm này (tên, nghĩa, chữ Hán...)"
                 oninput="filterRadicalsInGroup(this.value)">
          <button type="button" class="btn-tool btn-expand-pill btn-expand-all-radicals" onclick="toggleAllRadicalCards(this)" aria-expanded="false" title="Mở hoặc thu gọn tất cả ứng dụng bộ thủ">
            ${icons.chevronsDown || '<svg class="icon-svg pill-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="7 13 12 18 17 13"></polyline><polyline points="7 6 12 11 17 6"></polyline></svg>'}
            <span>Mở hết ứng dụng</span>
          </button>
        </div>

        <div class="radicals-container">
          ${group.items.map(item => `
            <article class="radical-card is-collapsed" id="card-${item.id}" data-id="${item.id}" data-strokes="${item.strokeCount}">
              <div class="radical-writing-section">
                <div class="writing-label">
                  <span class="label-title">Cách viết (${item.strokeCount} nét)</span>
                </div>
                <div class="radical-stroke-box">
                  <div class="stroke-grid-lines" aria-hidden="true">
                    <div class="grid-line grid-line-h"></div>
                    <div class="grid-line grid-line-v"></div>
                  </div>
                  <svg class="radical-stroke-svg" viewBox="0 0 109 109" data-id="${item.id}">
                    <g class="ghost-strokes">
                      ${(item.paths || []).map(p => `<path d="${p}" />`).join('')}
                    </g>
                    <g class="animated-strokes">
                      ${(item.paths || []).map((p, idx) => `<path class="stroke-path" data-stroke="${idx}" d="${p}" />`).join('')}
                    </g>
                  </svg>
                </div>
              </div>

              <div class="radical-info-body">
                <div class="radical-field radical-name-field">
                  <div class="field-label">Tên bộ:</div>
                  <div class="field-value radical-name-value">
                    <span class="radical-main-char">${item.character}</span>
                    <span class="radical-full-name">${item.name}</span>
                  </div>
                </div>

                <div class="radical-field radical-meaning-field">
                  <div class="field-label">Ý nghĩa của bộ thủ:</div>
                  <div class="field-value radical-meaning-value">${item.meaning}</div>
                </div>

                <button type="button" class="radical-expand-toggle" aria-expanded="false" onclick="toggleRadicalCardDetail('${item.id}', this)">
                  <span class="radical-expand-icon">${icons.lightbulb}</span>
                  <span class="radical-expand-text">Xem ứng dụng &amp; Ví dụ Kanji (${(item.examples || []).length})</span>
                  <span class="radical-expand-arrow" aria-hidden="true">${icons.chevronDown || '<svg class="icon-svg accordion-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>'}</span>
                </button>

                <div class="radical-field radical-kanji-meaning-field">
                  <div class="field-label">Ý nghĩa của bộ thủ trong Kanji:</div>
                  <div class="field-value radical-kanji-meaning-value">
                    <p class="kanji-meaning-desc">${item.kanjiMeaning}</p>
                    ${item.examples && item.examples.length > 0 ? `
                      <div class="radical-examples-wrap">
                        <span class="examples-tag">Chữ Hán ví dụ (Chạm để nghe):</span>
                        <div class="kanji-example-chips">
                          ${item.examples.map(ex => `
                            <div class="kanji-chip" data-speak="${escAttr(ex.kanji)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" role="button" tabindex="0" title="Chạm để nghe phát âm chữ ${ex.kanji}">
                              <span class="chip-char">${ex.kanji}</span>
                              <span class="chip-han">${ex.amHan}</span>
                              <span class="chip-mean">${ex.nghia}</span>
                            </div>
                          `).join('')}
                        </div>
                      </div>
                    ` : ''}
                  </div>
                </div>
              </div>
            </article>
          `).join('')}
        </div>

        <div class="kcard-switch-cta-box">
          <div class="switch-cta-icon">${icons.cards}</div>
          <div class="switch-cta-info">
            <h4 class="switch-cta-title">Sẵn sàng kiểm tra trí nhớ ${group.title}?</h4>
            <p class="switch-cta-desc">Chuyển sang Thẻ Kiểm Tra Flashcard để lật thẻ 3D, kiểm tra phản xạ tên bộ, ý nghĩa gốc và làm 25 câu trắc nghiệm phản xạ bộ thủ!</p>
          </div>
          <button type="button" class="btn-switch-kfc" onclick="switchRadicalTab('flashcard', true)">
            <span style="display:inline-flex;align-items:center;gap:6px;"><span>Bắt đầu Kiểm tra Flashcard</span> ${icons.arrowRight}</span>
          </button>
        </div>

        <div class="lesson-completion-card">
          <div class="completion-card-inner">
            <div class="completion-text-wrap">
              <h4 class="completion-heading">Hoàn thành ${group.title}</h4>
              <p class="completion-sub">Bạn đã ghi nhớ toàn bộ các bộ thủ của nhóm này?</p>
            </div>
            <button id="btn-complete-lesson"
                    class="btn-complete-lesson ${isCompleted ? 'is-completed' : ''}"
                    onclick="toggleLessonComplete('${group.id}')">
              ${isCompleted ? '✓ Đã hoàn thành (Bấm để hủy)' : '✓ Đánh dấu hoàn thành phần này'}
            </button>
          </div>
        </div>
      </div>

      <div id="radical-tab-pane-flashcard" style="display: ${currentRadicalTab === 'flashcard' ? 'block' : 'none'};">
        <div id="radical-flashcard-mount"></div>

        <div class="lesson-completion-card">
          <div class="completion-card-inner">
            <div class="completion-text-wrap">
              <h4 class="completion-heading">Hoàn thành Flashcard ${group.title}</h4>
              <p class="completion-sub">Bạn đã thuộc hết bộ thẻ Flashcard và trả lời đúng các câu hỏi phản xạ?</p>
            </div>
            <button class="btn-complete-lesson ${isCompleted ? 'is-completed' : ''}"
                    onclick="toggleLessonComplete('${group.id}')">
              ${isCompleted ? '✓ Đã hoàn thành (Bấm để hủy)' : '✓ Đánh dấu hoàn thành phần này'}
            </button>
          </div>
        </div>
      </div>
    `;

    initRadicalFlashcardStudio(group, d);
    if (currentRadicalTab === 'list') {
      initRadicalStrokeLoops(currentSession);
    }
    return true;
  }

  function switchRadicalTab(tabName, shouldScroll = false, deps = null) {
    const d = getDeps(deps);
    const prevTab = currentRadicalTab;
    currentRadicalTab = tabName === 'flashcard' ? 'flashcard' : 'list';
    root.currentRadicalTab = currentRadicalTab;

    if (typeof document === 'undefined') return;
    const listBtn = document.getElementById('tab-btn-radical-list');
    const fcBtn = document.getElementById('tab-btn-radical-flashcard');
    const listPane = document.getElementById('radical-tab-pane-list');
    const fcPane = document.getElementById('radical-tab-pane-flashcard');

    if (listBtn) {
      listBtn.classList.toggle('active', currentRadicalTab === 'list');
      listBtn.setAttribute('aria-selected', currentRadicalTab === 'list' ? 'true' : 'false');
    }
    if (fcBtn) {
      fcBtn.classList.toggle('active', currentRadicalTab === 'flashcard');
      fcBtn.setAttribute('aria-selected', currentRadicalTab === 'flashcard' ? 'true' : 'false');
    }

    if (listPane) listPane.style.display = currentRadicalTab === 'list' ? 'block' : 'none';
    if (fcPane) fcPane.style.display = currentRadicalTab === 'flashcard' ? 'block' : 'none';

    const activePane = currentRadicalTab === 'flashcard' ? fcPane : listPane;
    const raf = d.safeRAF || root.safeRAF || (cb => cb());
    if (activePane && prevTab !== currentRadicalTab && activePane.classList) {
      const dir = currentRadicalTab === 'flashcard' ? 'next' : 'prev';
      activePane.classList.remove('ios-pane-entering');
      if (activePane.setAttribute) activePane.setAttribute('data-nav-dir', dir);
      raf(() => {
        activePane.classList.add('ios-pane-entering');
        setTimeout(() => activePane.classList.remove('ios-pane-entering'), 260);
      });
    }

    if (currentRadicalTab === 'flashcard') {
      if (currentRadicalGroup) initRadicalFlashcardStudio(currentRadicalGroup, d);
      if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
    } else {
      if (rfcQuizAdvanceTimer) {
        clearTimeout(rfcQuizAdvanceTimer);
        rfcQuizAdvanceTimer = null;
      }
      initRadicalStrokeLoops(activeRadicalSession);
    }

    if (shouldScroll) {
      const nav = document.querySelector('.radical-tab-nav-wrapper');
      if (nav && nav.scrollIntoView) nav.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function initRadicalFlashcardStudio(group, deps = null) {
    if (!group || typeof document === 'undefined') return;
    if (rfcQuizAdvanceTimer) {
      clearTimeout(rfcQuizAdvanceTimer);
      rfcQuizAdvanceTimer = null;
    }
    const d = getDeps(deps);
    const icons = getIcons(d);
    const speakerIcon = getSpeakerIcon(d);

    if (rfcInitializedGroupId !== group.id) {
      rfcMode = 'char-first';
      rfcFilter = 'all';
      rfcScope = 'group';
    }

    rfcInitializedGroupId = group.id;
    currentRadicalGroup = group;
    root.currentRadicalGroup = group;
    const loadRadLearned = d.loadRadicalLearnedSet || root.loadRadicalLearnedSet || (() => new Set());
    rfcLearnedSet = loadRadLearned();
    rfcDeck = getRfcCurrentScopeDeck(d);
    root.rfcDeck = rfcDeck;
    rfcIndex = 0;

    const mount = document.getElementById('radical-flashcard-mount');
    if (!mount) return;

    const total = rfcDeck.length;
    const learnedCount = rfcDeck.filter(it => rfcLearnedSet.has(it.id)).length;
    const unlearnedCount = total - learnedCount;

    mount.innerHTML = `
      <div class="kanji-flashcard-studio">
        <div class="kfc-header">
          <div class="kfc-header-info">
            <div class="kfc-title-row">
              <span class="kfc-badge-icon">${icons.cards}</span>
              <div>
                <h3 class="kfc-title">Kiểm Tra Flashcard Bộ Thủ - ${rfcScope === 'all' ? 'Toàn Bộ 191 Bộ Thủ' : group.title}</h3>
              </div>
            </div>
          </div>

          <div class="rfc-scope-selector" role="group" aria-label="Phạm vi luyện tập">
            <button type="button" class="rfc-scope-btn ${rfcScope === 'group' ? 'active' : ''}" onclick="setRfcScope('group', this)">
              Nhóm ${group.strokeCount} nét (${group.items.length})
            </button>
            <button type="button" class="rfc-scope-btn ${rfcScope === 'all' ? 'active' : ''}" onclick="setRfcScope('all', this)">
              Toàn bộ 191 Bộ Thủ
            </button>
          </div>

          <div class="kfc-filter-group" role="tablist" aria-label="Lọc thẻ kiểm tra">
            <button type="button" class="kfc-filter-chip ${rfcFilter === 'all' ? 'active' : ''}" data-filter="all" onclick="filterRfcDeck('all', this)">
              Tất cả (<span id="rfc-count-all">${total}</span>)
            </button>
            <button type="button" class="kfc-filter-chip ${rfcFilter === 'unlearned' ? 'active' : ''}" data-filter="unlearned" onclick="filterRfcDeck('unlearned', this)">
              Chưa thuộc (<span id="rfc-count-unlearned">${unlearnedCount}</span>)
            </button>
            <button type="button" class="kfc-filter-chip ${rfcFilter === 'learned' ? 'active' : ''}" data-filter="learned" onclick="filterRfcDeck('learned', this)">
              Đã thuộc (<span id="rfc-count-learned">${learnedCount}</span>)
            </button>
          </div>
        </div>

        <div class="kfc-toolbar-bar">
          <div class="kfc-progress-wrap">
            <div class="kfc-progress-labels">
              <span class="kfc-counter-label" id="rfc-index-label">Thẻ 1 / ${total}</span>
              <span class="kfc-learned-label" id="rfc-learned-label">Đã thuộc: ${learnedCount}/${total} (${Math.round((learnedCount / (total || 1)) * 100)}%)</span>
            </div>
            <div class="kfc-progress-track">
              <div class="kfc-progress-bar" id="rfc-progress-bar" style="width: ${(learnedCount / (total || 1)) * 100}%;"></div>
            </div>
          </div>

          <div class="kfc-mode-selector">
            <span class="kfc-mode-title">Chế độ kiểm tra:</span>
            <button type="button" class="kfc-mode-btn ${rfcMode === 'char-first' ? 'active' : ''}" id="rfc-mode-char" onclick="setRfcMode('char-first', this)" title="Mặt trước: Ký tự Bộ thủ ➔ Mặt sau: Tên &amp; Ý nghĩa">
              <span>Bộ thủ ➔ Tên &amp; Ý nghĩa</span>
            </button>
            <button type="button" class="kfc-mode-btn ${rfcMode === 'meaning-first' ? 'active' : ''}" id="rfc-mode-meaning" onclick="setRfcMode('meaning-first', this)" title="Mặt trước: Tên &amp; Ý nghĩa ➔ Mặt sau: Ký tự Bộ thủ">
              <span>Ý nghĩa ➔ Ký tự Bộ thủ</span>
            </button>
            <button type="button" class="kfc-mode-btn ${rfcMode === 'quiz-mode' ? 'active' : ''}" id="rfc-mode-quiz" onclick="setRfcMode('quiz-mode', this)" title="Trắc nghiệm phản xạ 25 câu: Trộn lẫn Ký tự Bộ thủ và Ý nghĩa">
              <span style="display:inline-flex;align-items:center;gap:6px;">${icons.bolt} <span>Trắc Nghiệm Phản Xạ (25 Câu)</span></span>
            </button>
          </div>
        </div>

        <div class="kfc-card-stage" id="rfc-card-stage" style="display: ${rfcMode === 'quiz-mode' ? 'none' : 'flex'};">
          <div class="kfc-flashcard-3d" id="rfc-card" role="button" tabindex="0" title="Chạm để lật thẻ (hoặc phím Space)" onclick="flipRfcCard()">
            <div class="kfc-face kfc-front" id="rfc-face-front"></div>
            <div class="kfc-face kfc-back" id="rfc-face-back"></div>
          </div>

          <div class="kfc-rating-actions" id="rfc-rating-actions">
            <button type="button" class="kfc-btn-rate kfc-rate-unlearned" onclick="rateRfcCurrent(false)" title="Đánh dấu Chưa Thuộc (Phím 1)">
              <span class="rate-icon">${icons.xCircle}</span>
              <span>Chưa Nhớ</span>
              <span class="key-shortcut">[1]</span>
            </button>
            <button type="button" class="kfc-btn-rate kfc-rate-flip" onclick="flipRfcCard()" title="Lật thẻ (Phím Space)">
              <span class="rate-icon">${icons.flip}</span>
              <span>Lật Thẻ</span>
              <span class="key-shortcut">[Space]</span>
            </button>
            <button type="button" class="kfc-btn-rate kfc-rate-learned" onclick="rateRfcCurrent(true)" title="Đánh dấu Đã Thuộc (Phím 2)">
              <span class="rate-icon">${icons.checkCircle}</span>
              <span>Đã Nhớ</span>
              <span class="key-shortcut">[2]</span>
            </button>
          </div>

          <div class="kfc-nav-controls" id="rfc-nav-controls">
            <button type="button" class="btn-tool" onclick="navRfcPrev()" title="Thẻ trước (Phím ←)">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.arrowLeft} <span>Trước</span></span>
            </button>
            <button type="button" class="btn-tool btn-tool-primary" id="rfc-audio-btn" onclick="speakRfcCurrent(event)" title="Phát âm tiếng Nhật chuẩn">
              <span style="display:inline-flex;align-items:center;gap:4px;">${speakerIcon} <span>Phát Âm</span></span>
            </button>
            <button type="button" class="btn-tool" onclick="shuffleRfcDeck()" title="Trộn ngẫu nhiên bộ thẻ">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.shuffle} <span>Trộn Thẻ</span></span>
            </button>
            <button type="button" class="btn-tool" onclick="resetRfcProgress()" title="Đặt lại đánh giá nhớ của phần này">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Đặt Lại</span></span>
            </button>
            <button type="button" class="btn-tool" onclick="navRfcNext()" title="Thẻ sau (Phím →)">
              <span style="display:inline-flex;align-items:center;gap:4px;"><span>Tiếp</span> ${icons.arrowRight}</span>
            </button>
          </div>
        </div>

        <div class="kfc-quiz-stage" id="rfc-quiz-stage" style="display: ${rfcMode === 'quiz-mode' ? 'block' : 'none'};"></div>
      </div>
    `;

    if (rfcMode === 'quiz-mode') {
      startRfcQuiz(d);
    } else {
      renderRfcCard(d);
    }

    if (!rfcKeydownAttached && typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('keydown', handleRfcKeydown);
      rfcKeydownAttached = true;
    }
  }

  function renderRfcCard(deps = null) {
    if (typeof document === 'undefined') return;
    const d = getDeps(deps);
    const icons = getIcons(d);
    const card = document.getElementById('rfc-card');
    const front = document.getElementById('rfc-face-front');
    const back = document.getElementById('rfc-face-back');
    const stage = document.getElementById('rfc-card-stage');
    const ratingActions = document.getElementById('rfc-rating-actions');
    const navControls = document.getElementById('rfc-nav-controls');
    if (!card || !front || !back) return;

    const filtered = getFilteredRfcDeck();
    const totalInFilter = filtered.length;
    const total = rfcDeck.length;
    const learnedCount = rfcDeck.filter(it => rfcLearnedSet.has(it.id)).length;
    const unlearnedCount = total - learnedCount;

    const countAll = document.getElementById('rfc-count-all');
    const countUnlearned = document.getElementById('rfc-count-unlearned');
    const countLearned = document.getElementById('rfc-count-learned');
    const learnedLabel = document.getElementById('rfc-learned-label');
    const progressBar = document.getElementById('rfc-progress-bar');
    const indexLabel = document.getElementById('rfc-index-label');

    if (countAll) countAll.textContent = String(total);
    if (countUnlearned) countUnlearned.textContent = String(unlearnedCount);
    if (countLearned) countLearned.textContent = String(learnedCount);
    if (learnedLabel) learnedLabel.textContent = `Đã thuộc: ${learnedCount}/${total} (${Math.round((learnedCount / (total || 1)) * 100)}%)`;
    if (progressBar) progressBar.style.width = `${(learnedCount / (total || 1)) * 100}%`;

    const oldEmpty = document.getElementById('rfc-empty-container');
    if (oldEmpty && oldEmpty.remove) oldEmpty.remove();
    else if (oldEmpty && oldEmpty.parentNode) oldEmpty.parentNode.removeChild(oldEmpty);

    if (totalInFilter === 0) {
      card.style.display = 'none';
      if (ratingActions) ratingActions.style.display = 'none';
      if (navControls) navControls.style.display = 'none';
      if (indexLabel) indexLabel.textContent = '0 / 0 thẻ';

      let emptyHtml = '';
      if (rfcFilter === 'unlearned') {
        emptyHtml = `
          <div class="kfc-empty-box">
            <div class="kfc-empty-icon">${icons.checkCircle}</div>
            <h4 class="kfc-empty-title">Xuất Sắc! Bạn Đã Ghi Nhớ Toàn Bộ Bộ Thủ!</h4>
            <p class="kfc-empty-desc">Không còn bộ thủ nào chưa thuộc trong phần này. Bạn đã nắm vững 100% tên và ý nghĩa bộ thủ!</p>
            <div style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 10px;">
              <button type="button" class="btn-tool btn-tool-primary" onclick="filterRfcDeck('all')">Xem Tất Cả ${total} Thẻ</button>
              <button type="button" class="btn-tool" onclick="resetRfcProgress()">
                <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Đặt Lại Để Luyện Lại</span></span>
              </button>
            </div>
          </div>
        `;
      } else if (rfcFilter === 'learned') {
        emptyHtml = `
          <div class="kfc-empty-box">
            <div class="kfc-empty-icon">${icons.lightbulb}</div>
            <h4 class="kfc-empty-title">Chưa Có Thẻ Nào Được Đánh Dấu "Đã Nhớ"</h4>
            <p class="kfc-empty-desc">Hãy chuyển về danh sách tất cả các thẻ, lật thẻ để kiểm tra và nhấn nút "Đã Nhớ" khi bạn đã thuộc nhé!</p>
            <button type="button" class="btn-tool btn-tool-primary" onclick="filterRfcDeck('all')">Xem Tất Cả ${total} Thẻ</button>
          </div>
        `;
      } else {
        emptyHtml = `
          <div class="kfc-empty-box">
            <div class="kfc-empty-icon">${icons.book}</div>
            <h4 class="kfc-empty-title">Chưa Có Dữ Liệu Bộ Thủ</h4>
            <p class="kfc-empty-desc">Dữ liệu bộ thủ đang được cập nhật.</p>
          </div>
        `;
      }

      const emptyContainer = document.createElement('div');
      emptyContainer.id = 'rfc-empty-container';
      emptyContainer.innerHTML = emptyHtml;
      if (stage && stage.appendChild) stage.appendChild(emptyContainer);
      return;
    }

    card.style.display = 'block';
    if (ratingActions) ratingActions.style.display = 'flex';
    if (navControls) navControls.style.display = 'flex';

    if (rfcIndex >= totalInFilter) rfcIndex = 0;
    if (rfcIndex < 0) rfcIndex = totalInFilter - 1;
    if (indexLabel) indexLabel.textContent = `Thẻ ${rfcIndex + 1} / ${totalInFilter}`;

    const item = filtered[rfcIndex];
    if (!item) return;

    const isLearned = rfcLearnedSet.has(item.id);
    const statusPillHtml = isLearned
      ? `<span class="badge badge-green" style="font-size: 11px; display: inline-flex; align-items: center; gap: 4px;">${icons.check} <span>Đã nhớ</span></span>`
      : '<span class="badge badge-sakura" style="font-size: 11px;">Chưa nhớ</span>';

    card.classList.remove('flipped');

    if (rfcMode === 'char-first') {
      front.innerHTML = `
        <div class="kfc-front-meta">
          <span class="badge badge-primary">Bộ thủ ${item.strokeCount} nét</span>
          ${statusPillHtml}
        </div>
        <div class="kfc-front-center">
          <div class="rfc-main-char">${item.character}</div>
          <div class="rfc-stroke-badge">${item.strokeCount} nét bút</div>
        </div>
        <div class="kfc-flip-hint">
          <span style="display:inline-flex;align-items:center;gap:5px;">${icons.flip} <span>Chạm thẻ để lật xem Tên bộ &amp; Ý nghĩa (hoặc phím Space)</span></span>
        </div>
      `;

      back.innerHTML = `
        ${statusPillHtml}
        <div class="rfc-back-header">
          <span class="rfc-back-char">${item.character}</span>
          <div class="rfc-back-name-wrap">
            <h4 class="rfc-back-name">${item.name}</h4>
            <span class="rfc-back-stroke">${item.strokeCount} nét viết</span>
          </div>
        </div>
        <div class="rfc-info-row">
          <span class="rfc-info-tag">Ý nghĩa của bộ thủ:</span>
          <span class="rfc-info-text">${item.meaning}</span>
        </div>
        <div class="rfc-info-row">
          <span class="rfc-info-tag">Ý nghĩa trong chữ Hán:</span>
          <span class="rfc-info-text">${item.kanjiMeaning}</span>
        </div>
        ${item.examples && item.examples.length > 0 ? `
          <div class="rfc-examples-section">
            <span class="rfc-examples-title">Chữ Hán ví dụ (Chạm để nghe phát âm):</span>
            <div class="kanji-example-chips">
              ${item.examples.slice(0, 5).map(ex => `
                <div class="kanji-chip" data-speak="${escAttr(ex.kanji)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" role="button" tabindex="0" title="Chạm nghe phát âm ${ex.kanji}">
                  <span class="chip-char">${ex.kanji}</span>
                  <span class="chip-han">${ex.amHan}</span>
                  <span class="chip-mean">${ex.nghia}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
        <div class="kfc-flip-hint">
          <span style="display:inline-flex;align-items:center;gap:5px;">${icons.flip} <span>Chạm để quay lại mặt trước</span></span>
        </div>
      `;
    } else {
      front.innerHTML = `
        <div class="kfc-front-meta">
          <span class="badge badge-primary">Bộ thủ ${item.strokeCount} nét</span>
          ${statusPillHtml}
        </div>
        <div class="kfc-front-center">
          <div class="rfc-main-meaning">"${item.meaning}"</div>
          <div class="rfc-sub-name">${item.name} • ${item.strokeCount} nét</div>
        </div>
        <div class="kfc-flip-hint">
          <span style="display:inline-flex;align-items:center;gap:5px;">${icons.flip} <span>Đố bạn đây là Bộ thủ nào? Chạm để lật xem đáp án</span></span>
        </div>
      `;

      back.innerHTML = `
        ${statusPillHtml}
        <div class="rfc-back-header">
          <span class="rfc-back-char">${item.character}</span>
          <div class="rfc-back-name-wrap">
            <h4 class="rfc-back-name">${item.name}</h4>
            <span class="rfc-back-stroke">${item.strokeCount} nét viết</span>
          </div>
        </div>
        <div class="rfc-info-row">
          <span class="rfc-info-tag">Ý nghĩa trong chữ Hán:</span>
          <span class="rfc-info-text">${item.kanjiMeaning}</span>
        </div>
        ${item.examples && item.examples.length > 0 ? `
          <div class="rfc-examples-section">
            <span class="rfc-examples-title">Chữ Hán ví dụ:</span>
            <div class="kanji-example-chips">
              ${item.examples.slice(0, 5).map(ex => `
                <div class="kanji-chip" data-speak="${escAttr(ex.kanji)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" role="button" tabindex="0" title="Chạm nghe phát âm ${ex.kanji}">
                  <span class="chip-char">${ex.kanji}</span>
                  <span class="chip-han">${ex.amHan}</span>
                  <span class="chip-mean">${ex.nghia}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
        <div class="kfc-flip-hint">
          <span style="display:inline-flex;align-items:center;gap:5px;">${icons.flip} <span>Chạm để quay lại mặt trước</span></span>
        </div>
      `;
    }
  }

  function flipRfcCard(deps = null) {
    if (typeof document === 'undefined') return;
    const card = document.getElementById('rfc-card');
    if (!card) return;
    const d = getDeps(deps);
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
    card.classList.toggle('flipped');
  }

  function rateRfcCurrent(isLearned, deps = null) {
    const d = getDeps(deps);
    const filtered = getFilteredRfcDeck();
    if (!filtered.length) return;
    const item = filtered[rfcIndex];
    if (!item) return;

    if (isLearned) {
      rfcLearnedSet.add(item.id);
      if (typeof d.triggerHaptic === 'function') d.triggerHaptic(15);
      if (typeof d.showToast === 'function') d.showToast(`Đã ghi nhớ: ${item.name}`);
    } else {
      rfcLearnedSet.delete(item.id);
      if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
    }

    const saveLearned = d.saveRadicalLearnedSet || root.saveRadicalLearnedSet;
    if (typeof saveLearned === 'function') saveLearned(rfcLearnedSet);

    if (rfcFilter !== 'all') {
      const nextFiltered = getFilteredRfcDeck();
      if (rfcIndex >= nextFiltered.length) rfcIndex = 0;
    } else {
      rfcIndex = (rfcIndex + 1) % filtered.length;
    }
    renderRfcCard(d);
  }

  function navRfcNext(deps = null) {
    const d = getDeps(deps);
    const filtered = getFilteredRfcDeck();
    if (!filtered.length) return;
    rfcIndex = (rfcIndex + 1) % filtered.length;
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
    renderRfcCard(d);
  }

  function navRfcPrev(deps = null) {
    const d = getDeps(deps);
    const filtered = getFilteredRfcDeck();
    if (!filtered.length) return;
    rfcIndex = (rfcIndex - 1 + filtered.length) % filtered.length;
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
    renderRfcCard(d);
  }

  function shuffleRfcDeck(deps = null) {
    const d = getDeps(deps);
    rfcDeck = shuffleArray(rfcDeck);
    root.rfcDeck = rfcDeck;
    rfcIndex = 0;
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(15);
    renderRfcCard(d);
    if (typeof d.showToast === 'function') d.showToast('Đã xáo trộn ngẫu nhiên bộ thẻ Bộ thủ!');
  }

  function resetRfcProgress(deps = null) {
    const d = getDeps(deps);
    const deck = getRfcCurrentScopeDeck(d);
    deck.forEach(it => rfcLearnedSet.delete(it.id));
    const saveLearned = d.saveRadicalLearnedSet || root.saveRadicalLearnedSet;
    if (typeof saveLearned === 'function') saveLearned(rfcLearnedSet);
    rfcIndex = 0;
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(15);
    renderRfcCard(d);
    if (typeof d.showToast === 'function') d.showToast('Đã đặt lại tiến độ ghi nhớ Bộ thủ!');
  }

  function filterRfcDeck(filterType, _btnEl = null, deps = null) {
    const d = getDeps(deps);
    rfcFilter = filterType || 'all';
    rfcIndex = 0;
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);

    if (typeof document !== 'undefined' && document.querySelectorAll) {
      document.querySelectorAll('.kfc-filter-chip').forEach(chip => {
        chip.classList.toggle('active', chip.getAttribute('data-filter') === rfcFilter);
      });
    }

    if (rfcMode === 'quiz-mode') {
      setRfcMode('char-first', null, d);
    } else {
      renderRfcCard(d);
    }
  }

  function setRfcScope(scope, btnEl = null, deps = null) {
    const d = getDeps(deps);
    rfcScope = scope || 'group';
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);

    if (typeof document !== 'undefined' && document.querySelectorAll) {
      document.querySelectorAll('.rfc-scope-btn').forEach(b => b.classList.remove('active'));
      if (btnEl) btnEl.classList.add('active');
    }

    rfcDeck = getRfcCurrentScopeDeck(d);
    root.rfcDeck = rfcDeck;
    rfcIndex = 0;

    if (rfcMode === 'quiz-mode') {
      startRfcQuiz(d);
    } else {
      renderRfcCard(d);
    }
  }

  function setRfcMode(mode, btnEl = null, deps = null) {
    const d = getDeps(deps);
    rfcMode = mode || 'char-first';
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);

    if (typeof document !== 'undefined') {
      const btns = document.querySelectorAll ? document.querySelectorAll('.kfc-mode-btn') : [];
      btns.forEach(b => b.classList.remove('active'));
      if (btnEl) {
        btnEl.classList.add('active');
      } else {
        const targetId = rfcMode === 'quiz-mode' ? 'rfc-mode-quiz' :
          rfcMode === 'meaning-first' ? 'rfc-mode-meaning' : 'rfc-mode-char';
        const targetBtn = document.getElementById(targetId);
        if (targetBtn) targetBtn.classList.add('active');
      }

      const cardStage = document.getElementById('rfc-card-stage');
      const quizStage = document.getElementById('rfc-quiz-stage');

      if (rfcMode === 'quiz-mode') {
        if (cardStage) cardStage.style.display = 'none';
        if (quizStage) {
          quizStage.style.display = 'block';
          startRfcQuiz(d);
        }
      } else {
        if (rfcQuizAdvanceTimer) {
          clearTimeout(rfcQuizAdvanceTimer);
          rfcQuizAdvanceTimer = null;
        }
        if (quizStage) quizStage.style.display = 'none';
        if (cardStage) {
          cardStage.style.display = 'flex';
          renderRfcCard(d);
        }
      }
    }
  }

  function speakRfcCurrent(event, deps = null) {
    if (event && event.stopPropagation) event.stopPropagation();
    const d = getDeps(deps);
    const filtered = getFilteredRfcDeck();
    if (!filtered.length) return;
    const item = filtered[rfcIndex];
    if (!item) return;
    const textToSpeak = (item.examples && item.examples[0] && item.examples[0].kanji) ? item.examples[0].kanji : item.character;
    if (typeof d.speakJapanese === 'function') d.speakJapanese(textToSpeak, null, event);
  }

  function startRfcQuiz(deps = null) {
    if (rfcQuizAdvanceTimer) {
      clearTimeout(rfcQuizAdvanceTimer);
      rfcQuizAdvanceTimer = null;
    }
    const d = getDeps(deps);
    const quizStage = typeof document !== 'undefined' ? document.getElementById('rfc-quiz-stage') : null;
    if (!quizStage) return;

    const allPool = getAllRadicalsFlat(d);
    const activeDeck = (Array.isArray(root.rfcDeck) && root.rfcDeck.length > 0) ? root.rfcDeck : rfcDeck;
    const pool = activeDeck.length > 0 ? activeDeck : allPool;
    if (pool.length === 0) {
      quizStage.innerHTML = '<p class="kq-empty">Đang cập nhật câu hỏi trắc nghiệm bộ thủ.</p>';
      return;
    }

    const TARGET_QUIZ_COUNT = Math.min(25, pool.length >= 5 ? 25 : pool.length * 4);
    const half1 = Math.ceil(TARGET_QUIZ_COUNT / 2);
    const half2 = TARGET_QUIZ_COUNT - half1;
    const getRadMeanDistractors = d.getRadicalMeaningDistractors || root.getRadicalMeaningDistractors
      || (root.QuizEngine && root.QuizEngine.getRadicalMeaningDistractors) || (() => []);
    const getRadCharDistractors = d.getRadicalCharDistractors || root.getRadicalCharDistractors
      || (root.QuizEngine && root.QuizEngine.getRadicalCharDistractors) || (() => []);

    const shuffledPool1 = shuffleArray(pool);
    const shuffledPool2 = shuffleArray(pool);

    const c2mItems = [];
    for (let i = 0; i < half1; i++) c2mItems.push(shuffledPool1[i % shuffledPool1.length]);

    const m2cItems = [];
    for (let i = 0; i < half2; i++) m2cItems.push(shuffledPool2[i % shuffledPool2.length]);

    const q1 = c2mItems.map(item => {
      const correctText = `${item.name}: ${item.meaning.split(';')[0].trim()}`;
      const wrongItems = getRadMeanDistractors(item, allPool);
      const options = shuffleArray([
        { text: correctText, isCorrect: true },
        ...wrongItems.map(w => {
          const matching = allPool.find(r => r.name === w);
          const desc = matching ? matching.meaning.split(';')[0].trim() : '';
          return { text: `${w}: ${desc}`, isCorrect: false };
        })
      ]);
      return { item, type: 'char-to-name', options };
    });

    const q2 = m2cItems.map(item => {
      const wrongChars = getRadCharDistractors(item, allPool);
      const options = shuffleArray([
        { text: item.character, isCorrect: true },
        ...wrongChars.map(c => ({ text: c, isCorrect: false }))
      ]);
      return { item, type: 'name-to-char', options };
    });

    rfcQuizDeck = shuffleArray([...q1, ...q2]).slice(0, TARGET_QUIZ_COUNT);
    rfcQuizIndex = 0;
    rfcQuizScore = 0;
    root.rfcQuizDeck = rfcQuizDeck;
    renderRfcQuizQuestion(d);
  }

  function renderRfcQuizQuestion(deps = null) {
    if (rfcQuizAdvanceTimer) {
      clearTimeout(rfcQuizAdvanceTimer);
      rfcQuizAdvanceTimer = null;
    }
    if (typeof document === 'undefined') return;
    const quizStage = document.getElementById('rfc-quiz-stage');
    if (!quizStage) return;

    const d = getDeps(deps);
    const icons = getIcons(d);
    const speakerIcon = getSpeakerIcon(d);

    if (rfcQuizIndex >= rfcQuizDeck.length) {
      const percent = Math.round((rfcQuizScore / (rfcQuizDeck.length || 1)) * 100);
      quizStage.innerHTML = `
        <div class="kfc-empty-box" style="padding: 36px 20px;">
          <div class="kfc-empty-icon">${percent >= 80 ? icons.checkCircle : icons.cards}</div>
          <h4 class="kfc-empty-title">Hoàn Thành Bài Kiểm Tra Bộ Thủ!</h4>
          <p class="kfc-empty-desc">
            Kết quả phản xạ nhận biết: <strong>${rfcQuizScore} / ${rfcQuizDeck.length}</strong> câu chính xác (${percent}%).
          </p>
          <div style="display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; margin-top: 14px;">
            <button type="button" class="btn-tool btn-tool-primary" onclick="startRfcQuiz()" style="min-height: 44px; padding: 10px 20px;">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Làm Lại Lượt Mới (25 câu)</span></span>
            </button>
            <button type="button" class="btn-tool" onclick="setRfcMode('char-first')" style="min-height: 44px; padding: 10px 20px;">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.cards} <span>Quay Lại Lật Flashcard 3D</span></span>
            </button>
          </div>
        </div>
      `;
      return;
    }

    const q = rfcQuizDeck[rfcQuizIndex];
    const item = q.item;
    const isC2N = q.type === 'char-to-name';
    const typeTag = isC2N ? 'Đoán Tên & Ý Nghĩa Bộ Thủ' : 'Phân Biệt Ký Tự Bộ Thủ';
    const modeTitle = isC2N ? 'Ký Tự Bộ Thủ ➔ Tên & Ý Nghĩa' : 'Ý Nghĩa & Tên ➔ Ký Tự Bộ Thủ';

    quizStage.innerHTML = `
      <div class="practice-box" style="padding: 22px;">
        <div class="practice-box-header">
          <div class="practice-box-title">
            <span class="practice-icon-badge ${isC2N ? 'accent-sakura' : 'accent-indigo'}">${icons.bolt}</span>
            <h4>Trắc Nghiệm Phản Xạ: ${modeTitle}</h4>
          </div>
          <span class="practice-counter-pill accent-emerald">Đúng: ${rfcQuizScore}/${rfcQuizDeck.length}</span>
        </div>

        <div class="kq-body" style="min-height: 250px; justify-content: flex-start; gap: 16px;">
          <div style="text-align: center; width: 100%;">
            <span class="kq-step-tag">Câu ${rfcQuizIndex + 1}/${rfcQuizDeck.length} • ${typeTag}</span>
            ${isC2N ? `
              <div class="rfc-main-char" style="font-size: clamp(56px, 8vw, 76px); margin: 8px 0;">${item.character}</div>
              <div style="font-size: 13px; color: var(--text-muted); font-weight: 600;">(${item.strokeCount} nét bút)</div>
            ` : `
              <div class="kfc-quiz-main-meaning" style="font-size: clamp(18px, 3.2vw, 24px); margin: 10px auto; max-width: 90%;">"${item.meaning}"</div>
              <div style="font-size: 14px; color: var(--accent-primary); font-weight: 700; margin-top: 4px;">${item.name} (${item.strokeCount} nét)</div>
            `}
          </div>

          <div class="kq-options">
            ${q.options.map((opt, oIdx) => `
              <button type="button"
                      class="kq-opt"
                      style="font-size: ${isC2N ? '13px' : '20px'}; font-weight: ${isC2N ? '600' : '700'}; ${!isC2N ? 'font-family: var(--font-mincho), serif;' : ''}"
                      data-correct="${opt.isCorrect ? 'true' : 'false'}">
                <span style="display: flex; align-items: center; gap: 8px;">
                  <strong style="color: var(--accent-primary); font-size: 13.5px; font-family: var(--font-sans); flex-shrink: 0;">${String.fromCharCode(65 + oIdx)}.</strong>
                  <span>${opt.text}</span>
                </span>
                <span class="kq-feedback-icon" style="display: none; font-size: 15px; font-weight: 800; font-family: var(--font-sans);"></span>
              </button>
            `).join('')}
          </div>

          <div id="rfc-quiz-explain-reveal" style="display: none; width: 100%; margin-top: 8px;">
            <div class="kfc-mnemonic-card-box" style="margin: 0; background: var(--bg-card-inner); border-left: 4px solid var(--accent-primary);">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                <span style="font-weight: 800; font-size: 14px; color: var(--text-primary); display: inline-flex; align-items: center; gap: 6px;">${icons.book} <span>Thông Tin Chi Tiết Bộ Thủ:</span></span>
                <button type="button" class="kcard-audio-btn" data-speak="${escAttr(item.character)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" style="margin: 0; min-height: 36px; padding: 4px 12px;">
                  ${speakerIcon} <span>Nghe Phát Âm</span>
                </button>
              </div>

              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px; flex-wrap: wrap; padding-bottom: 10px; border-bottom: 1px dashed var(--border-color);">
                <span style="font-family: var(--font-mincho); font-size: 32px; font-weight: 800; color: var(--accent-primary);">${item.character}</span>
                <span style="font-size: 16px; font-weight: 700; color: var(--text-primary);">${item.name}</span>
                <span style="font-size: 13px; font-weight: 600; color: var(--text-muted); background: var(--bg-tertiary); padding: 3px 10px; border-radius: 6px; border: 1px solid var(--border-color);">${item.strokeCount} nét</span>
              </div>

              <div style="margin-bottom: 8px; font-size: 14px; line-height: 1.5;">
                <strong style="color: var(--accent-primary);">Ý nghĩa gốc:</strong> ${item.meaning}
              </div>
              <div style="margin-bottom: 10px; font-size: 13.5px; line-height: 1.5; color: var(--text-secondary);">
                <strong style="color: var(--text-primary);">Ý nghĩa trong chữ Hán:</strong> ${item.kanjiMeaning}
              </div>

              ${item.examples && item.examples.length > 0 ? `
                <div style="margin-top: 10px; padding: 10px 14px; background: var(--bg-tertiary); border-radius: 8px; font-size: 13px;">
                  <strong style="color: var(--text-primary);">Chữ Hán ví dụ:</strong>
                  <div class="kanji-example-chips" style="margin-top: 6px;">
                    ${item.examples.slice(0, 5).map(ex => `
                      <div class="kanji-chip" data-speak="${escAttr(ex.kanji)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" role="button" tabindex="0">
                        <span class="chip-char">${ex.kanji}</span>
                        <span class="chip-han">${ex.amHan}</span>
                        <span class="chip-mean">${ex.nghia}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <div style="margin-top: 14px; text-align: right;">
                <button type="button" class="btn-tool btn-tool-primary" id="rfc-quiz-next-btn" onclick="advanceRfcQuizQuestion()" style="min-height: 44px; padding: 8px 18px; font-size: 14.5px; font-weight: 700; width: 100%; justify-content: center; display: inline-flex; align-items: center; gap: 6px;">
                  <span>Câu Tiếp Theo</span> ${icons.arrowRight}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="kq-controls">
          <button type="button" class="btn-tool" onclick="startRfcQuiz()">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Đổi Bộ Câu Hỏi</span></span>
          </button>
          <button type="button" class="btn-tool" onclick="setRfcMode('char-first')">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.cards} <span>Về Thẻ Flashcard 3D</span></span>
          </button>
        </div>
      </div>
    `;

    const optBtns = quizStage.querySelectorAll('.kq-opt');
    const revealBox = quizStage.querySelector('#rfc-quiz-explain-reveal');

    optBtns.forEach(btn => {
      btn.onclick = () => {
        if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
        optBtns.forEach(b => b.disabled = true);
        const isCor = btn.getAttribute('data-correct') === 'true';
        const icon = btn.querySelector('.kq-feedback-icon');

        if (isCor) {
          btn.classList.add('correct');
          if (icon) { icon.textContent = '✓'; icon.style.display = 'inline'; }
          rfcQuizScore++;
        } else {
          btn.classList.add('wrong');
          if (icon) { icon.textContent = '✗'; icon.style.display = 'inline'; }
          optBtns.forEach(b => {
            if (b.getAttribute('data-correct') === 'true') {
              b.classList.add('correct');
              const cIcon = b.querySelector('.kq-feedback-icon');
              if (cIcon) { cIcon.textContent = '✓'; cIcon.style.display = 'inline'; }
            }
          });
        }

        if (revealBox) revealBox.style.display = 'block';
        const counterPill = quizStage.querySelector('.practice-counter-pill');
        if (counterPill) counterPill.textContent = `Đúng: ${rfcQuizScore}/${rfcQuizDeck.length}`;
        const nextBtn = quizStage.querySelector('#rfc-quiz-next-btn');
        if (nextBtn) nextBtn.focus();
      };
    });
  }

  function advanceRfcQuizQuestion(deps = null) {
    if (rfcQuizAdvanceTimer) {
      clearTimeout(rfcQuizAdvanceTimer);
      rfcQuizAdvanceTimer = null;
    }
    rfcQuizIndex++;
    renderRfcQuizQuestion(deps);
  }

  function handleRfcKeydown(e) {
    if (typeof document === 'undefined') return;
    const mount = document.getElementById('radical-flashcard-mount');
    if (!mount) return;
    const fcPane = document.getElementById('radical-tab-pane-flashcard');
    if (!fcPane || fcPane.style.display === 'none') return;

    const targetTag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;
    if (rfcMode === 'quiz-mode') return;

    if (e.code === 'Space' || e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      flipRfcCard();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      navRfcNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      navRfcPrev();
    } else if (e.key === '1') {
      e.preventDefault();
      rateRfcCurrent(false);
    } else if (e.key === '2') {
      e.preventDefault();
      rateRfcCurrent(true);
    }
  }

  function filterRadicalsInGroup(query) {
    if (typeof document === 'undefined') return;
    const val = (query || '').trim().toLowerCase();
    const cards = document.querySelectorAll ? document.querySelectorAll('.radical-card') : [];
    cards.forEach(c => {
      if (!val) { c.style.display = ''; return; }
      const text = (c.textContent || '').toLowerCase();
      c.style.display = text.includes(val) ? '' : 'none';
    });
  }

  function toggleRadicalCardDetail(itemId, btn, deps = null) {
    if (typeof document === 'undefined') return;
    const card = document.getElementById(`card-${itemId}`);
    if (!card) return;
    const isCollapsed = card.classList.toggle('is-collapsed');
    const isOpen = !isCollapsed;
    card.classList.toggle('is-open', isOpen);
    if (btn && btn.setAttribute) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    const d = getDeps(deps);
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(8);
  }

  function toggleAllRadicalCards(btn, deps = null) {
    if (typeof document === 'undefined') return;
    const d = getDeps(deps);
    const icons = getIcons(d);
    const cards = document.querySelectorAll ? document.querySelectorAll('.radical-card') : [];
    if (!cards.length) return;
    const anyCollapsed = Array.from(cards).some(c => c.classList.contains('is-collapsed'));
    cards.forEach(c => {
      c.classList.toggle('is-collapsed', !anyCollapsed);
      c.classList.toggle('is-open', anyCollapsed);
      const toggleBtn = c.querySelector ? c.querySelector('.radical-expand-toggle') : null;
      if (toggleBtn && toggleBtn.setAttribute) toggleBtn.setAttribute('aria-expanded', anyCollapsed ? 'true' : 'false');
    });
    if (btn) {
      btn.classList.toggle('is-open', anyCollapsed);
      btn.setAttribute('aria-expanded', anyCollapsed ? 'true' : 'false');
      const icon = anyCollapsed
        ? (icons.chevronsUp || '<svg class="icon-svg pill-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="7 11 12 6 17 11"></polyline><polyline points="7 18 12 13 17 18"></polyline></svg>')
        : (icons.chevronsDown || '<svg class="icon-svg pill-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="7 13 12 18 17 13"></polyline><polyline points="7 6 12 11 17 6"></polyline></svg>');
      btn.innerHTML = `${icon}<span>${anyCollapsed ? 'Thu gọn ứng dụng' : 'Mở hết ứng dụng'}</span>`;
    }
    if (typeof d.triggerHaptic === 'function') d.triggerHaptic(10);
  }

  function initRadicalStrokeLoops(currentSession) {
    if (typeof document === 'undefined') return;
    const cards = document.querySelectorAll ? document.querySelectorAll('.radical-card') : [];

    cards.forEach(card => {
      const svg = card.querySelector ? card.querySelector('.radical-stroke-svg') : null;
      if (!svg) return;
      const strokePaths = svg.querySelectorAll ? svg.querySelectorAll('.animated-strokes .stroke-path') : [];
      if (!strokePaths || strokePaths.length === 0) return;

      const lengths = [];
      strokePaths.forEach(p => {
        let len = 100;
        try { len = p.getTotalLength() || 100; } catch (_e) { len = 100; }
        lengths.push(len);
        p.style.strokeDasharray = `${len} ${len}`;
        p.style.strokeDashoffset = `${len}`;
      });

      let isAnimating = false;
      let hasPlayed = false;

      async function playStrokesOnce() {
        if (isAnimating || currentSession !== activeRadicalSession || !document.body || !document.body.contains || !document.body.contains(svg)) return;
        isAnimating = true;

        strokePaths.forEach((p, i) => {
          p.style.transition = 'none';
          p.style.strokeDashoffset = `${lengths[i]}`;
          p.style.opacity = '1';
        });

        await sleep(150);
        if (currentSession !== activeRadicalSession || !document.body.contains(svg)) {
          isAnimating = false;
          return;
        }

        for (let i = 0; i < strokePaths.length; i++) {
          if (currentSession !== activeRadicalSession || !document.body.contains(svg)) break;
          const p = strokePaths[i];
          const len = lengths[i];
          const duration = Math.max(300, Math.min(650, Math.round(len * 4.8)));
          p.style.transition = `stroke-dashoffset ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
          p.style.strokeDashoffset = '0';
          await sleep(duration + 70);
        }

        isAnimating = false;
      }

      if (svg.addEventListener) {
        svg.style.cursor = 'pointer';
        svg.setAttribute('title', 'Chạm để xem hoạt họa thứ tự viết nét');
        svg.addEventListener('click', (e) => {
          if (e && e.stopPropagation) e.stopPropagation();
          playStrokesOnce();
        });
      }

      if (typeof IntersectionObserver !== 'undefined') {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !hasPlayed) {
              hasPlayed = true;
              playStrokesOnce();
              observer.unobserve(card);
            }
          });
        }, { rootMargin: '80px' });
        observer.observe(card);
      } else {
        hasPlayed = true;
        playStrokesOnce();
      }
    });
  }

  const KanjiRadicalViewRenderer = {
    cancelPendingTimers,
    getFilteredKfcDeck,
    getFilteredRfcDeck,
    renderKanjiSection,
    switchKanjiTab,
    switchKanjiModule,
    initKanjiFlashcardStudio,
    renderKfcCard,
    flipKfcCard,
    rateKfcCurrent,
    navKfcNext,
    navKfcPrev,
    shuffleKfcDeck,
    resetKfcProgress,
    filterKfcDeck,
    setKfcMode,
    speakKfcCurrent,
    startKfcQuiz,
    renderKfcQuizQuestion,
    advanceKfcQuizQuestion,
    toggleKanjiCardDetail,
    toggleAllKanjiCards,
    renderRadicalSection,
    switchRadicalTab,
    initRadicalFlashcardStudio,
    renderRfcCard,
    flipRfcCard,
    rateRfcCurrent,
    navRfcNext,
    navRfcPrev,
    shuffleRfcDeck,
    resetRfcProgress,
    filterRfcDeck,
    setRfcScope,
    setRfcMode,
    speakRfcCurrent,
    startRfcQuiz,
    renderRfcQuizQuestion,
    advanceRfcQuizQuestion,
    filterRadicalsInGroup,
    toggleRadicalCardDetail,
    toggleAllRadicalCards,
    initRadicalStrokeLoops
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = KanjiRadicalViewRenderer;
  }
  if (root) {
    root.KanjiRadicalViewRenderer = KanjiRadicalViewRenderer;
  }
  if (typeof globalThis !== 'undefined') {
    globalThis.KanjiRadicalViewRenderer = KanjiRadicalViewRenderer;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : (typeof global !== 'undefined' ? global : this)));

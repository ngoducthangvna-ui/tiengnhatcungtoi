/**
 * LESSON & IN-LESSON PRACTICE VIEW RENDERER
 * src/lesson_view_renderer.js
 * --------------------------------------------------------------------------
 * Extracted View Renderer for Minna lessons (vocabulary table, grammar cards,
 * completion card) and the In-Lesson Practice Hub (3D vocab flashcard + 25Q quiz).
 */
(function(root) {
  'use strict';

  let activeVocabCat = 'all';
  let kqAdvanceTimer = null;
  let detachLessonNav = null;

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
    detachLessonNav?.();
    detachLessonNav = null;
    if (kqAdvanceTimer) {
      clearTimeout(kqAdvanceTimer);
      kqAdvanceTimer = null;
    }
  }

  function getIcons(deps) {
    return (deps && deps.APP_ICONS) || root.APP_ICONS || {};
  }

  function getSpeakerHtml(deps) {
    return (deps && deps.SPEAKER_ICON_HTML) || root.SPEAKER_ICON_HTML || '';
  }

  function getNormalizeSearch(deps) {
    if (deps && typeof deps.normalizeSearch === 'function') return deps.normalizeSearch;
    if (typeof root.normalizeSearch === 'function') return root.normalizeSearch;
    return function(str) {
      if (!str) return '';
      return String(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
    };
  }

  function getWordCategoryKey(type) {
    const raw = String(type || '').trim();
    if (/nhóm\s*1|nhóm\s*2|nhóm\s*3|nhóm\s*i|đt|động\s*từ/i.test(raw)) return 'verb';
    if (/danh\s*từ|\bdt\b|đại\s*từ/i.test(raw)) return 'noun';
    if (/tính\s*từ|đuôi\s*i|đuôi\s*na|\btt\b/i.test(raw)) return 'adj';
    return 'other';
  }

  function formatWordTypeBadge(type) {
    if (!type) return '-';
    const raw = String(type).trim();
    let shortText = raw;
    let fullTitle = raw;
    let colorClass = 'type-default';

    if (/nhóm\s*3|nhóm\s*iii\b|đt\s*\(\s*(?:3|iii)\s*\)|đt\s*(?:3|iii)\b/i.test(raw)) {
      shortText = 'ĐT (III)';
      fullTitle = 'Động từ nhóm 3';
      colorClass = 'type-verb3';
    } else if (/nhóm\s*2|nhóm\s*ii\b|đt\s*\(\s*(?:2|ii)\s*\)|đt\s*(?:2|ii)\b/i.test(raw)) {
      shortText = 'ĐT (II)';
      fullTitle = 'Động từ nhóm 2';
      colorClass = 'type-verb2';
    } else if (/nhóm\s*1|nhóm\s*i\b|đt\s*\(\s*(?:1|i)\s*\)|đt\s*(?:1|i)\b/i.test(raw)) {
      shortText = 'ĐT (I)';
      fullTitle = 'Động từ nhóm 1';
      colorClass = 'type-verb1';
    } else if (/danh\s*từ|\bdt\b/i.test(raw)) {
      shortText = 'Danh từ';
      fullTitle = 'Danh từ';
      colorClass = 'type-noun';
    } else if (/phó\s*từ|\bpt\b/i.test(raw)) {
      shortText = 'Phó từ';
      fullTitle = 'Phó từ';
      colorClass = 'type-adverb';
    } else if (/cụm\s*từ/i.test(raw)) {
      shortText = 'Cụm từ';
      fullTitle = 'Cụm từ';
      colorClass = 'type-phrase';
    } else if (/đuôi\s*i/i.test(raw)) {
      shortText = 'Tính từ (i)';
      fullTitle = 'Tính từ đuôi i';
      colorClass = 'type-adj';
    } else if (/đuôi\s*na/i.test(raw)) {
      shortText = 'Tính từ (na)';
      fullTitle = 'Tính từ đuôi na';
      colorClass = 'type-adj';
    }

    return `<span class="type-pill ${colorClass}" title="${fullTitle}">${shortText}</span>`;
  }

  function sanitizeGrammarMarkup(raw) {
    if (raw === null || raw === undefined) return '';
    const escaped = escAttr(String(raw));
    const restored = escaped
      .replace(/&lt;span\s+class=(?:&quot;|&#39;)furigana(?:&quot;|&#39;)&gt;/gi, '<span class="furigana">')
      .replace(/&lt;\/span&gt;/gi, '</span>')
      .replace(/&lt;ruby&gt;/gi, '<ruby>')
      .replace(/&lt;\/ruby&gt;/gi, '</ruby>')
      .replace(/&lt;rt&gt;/gi, '<rt>')
      .replace(/&lt;\/rt&gt;/gi, '</rt>')
      .replace(/&lt;rp&gt;/gi, '<rp>')
      .replace(/&lt;\/rp&gt;/gi, '</rp>')
      .replace(/&lt;mark(?:\s+class=(?:&quot;|&#39;)grammar-hl(?:&quot;|&#39;))?&gt;/gi, '<mark class="grammar-hl">')
      .replace(/&lt;\/mark&gt;/gi, '</mark>')
      .replace(/&lt;strong&gt;/gi, '<strong>')
      .replace(/&lt;\/strong&gt;/gi, '</strong>')
      .replace(/&lt;br\s*\/?&gt;/gi, '<br>');

    const tags = [
      ['<span ', '</span>'],
      ['<ruby>', '</ruby>'],
      ['<rt>', '</rt>'],
      ['<rp>', '</rp>'],
      ['<mark ', '</mark>'],
      ['<strong>', '</strong>']
    ];
    for (const [openTok, closeTok] of tags) {
      const openCount = restored.split(openTok).length - 1;
      const closeCount = restored.split(closeTok).length - 1;
      if (openCount !== closeCount) return escaped;
    }
    if (/<ruby>(?:(?!<\/ruby>)[\s\S])*?<mark\b/i.test(restored)) {
      return escaped;
    }
    return restored;
  }

  function renderGrammarAcademicBlocks(g, icons) {
    const formation = Array.isArray(g.formation) ? g.formation : [];
    const usagePoints = Array.isArray(g.usagePoints) ? g.usagePoints : [];
    const commonMistakes = Array.isArray(g.commonMistakes) ? g.commonMistakes : [];
    const comparisons = Array.isArray(g.comparisons) ? g.comparisons : [];
    const isV2 = formation.length > 0 || usagePoints.length > 0;

    if (!isV2) {
      return `
        <div class="grammar-usage">
          <div class="usage-title">
            ${icons.lightbulb}
            <strong>Ý nghĩa &amp; Cách dùng:</strong>
          </div>
          <div class="usage-text">${escAttr(g.explanation || '').replace(/\n/g, '<br>')}</div>
        </div>
        ${g.caution ? `
          <div class="grammar-note">
            <div class="note-title">
              ${icons.alert}
              <strong>Lưu ý tránh bẫy trong đề thi:</strong>
            </div>
            <div class="note-text">${escAttr(g.caution || '').replace(/\n/g, '<br>')}</div>
          </div>
        ` : ''}
      `;
    }

    const formationHtml = formation.length > 0 ? `
      <div class="grammar-formation">
        <div class="formation-title">
          ${icons.book || icons.lightbulb}
          <strong>Công thức &amp; Cách kết hợp:</strong>
        </div>
        <div class="formation-grid">
          ${formation.map(f => `
            <div class="formation-row">
              <span class="formation-label">${sanitizeGrammarMarkup(f.label)}</span>
              <span class="formation-rule">${sanitizeGrammarMarkup(f.rule)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    const explText = String(g.explanation || '').trim();
    const showSummary = explText && (!usagePoints.length || usagePoints[0].trim() !== explText);
    const usageHtml = `
      <div class="grammar-usage">
        <div class="usage-title">
          ${icons.lightbulb}
          <strong>Ý nghĩa &amp; Ngữ cảnh sử dụng:</strong>
        </div>
        <div class="usage-text">
          ${showSummary ? `<p class="usage-summary">${escAttr(explText)}</p>` : ''}
          ${usagePoints.length > 0 ? `
            <ul class="grammar-usage-list">
              ${usagePoints.map(u => `<li>${sanitizeGrammarMarkup(u)}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      </div>
    `;

    const mistakesHtml = commonMistakes.length > 0 ? `
      <div class="grammar-mistakes">
        <div class="mistakes-title">
          ${icons.xCircle || icons.alert}
          <strong>Lỗi sai thường gặp:</strong>
        </div>
        <div class="mistakes-list">
          ${commonMistakes.map(m => `
            <div class="mistake-item">
              <div class="mistake-wrong"><span class="mistake-badge wrong-badge">✗ Sai</span><span>${sanitizeGrammarMarkup(m.wrong)}</span></div>
              <div class="mistake-right"><span class="mistake-badge right-badge">✓ Đúng</span><span>${sanitizeGrammarMarkup(m.right)}</span></div>
              ${m.reason ? `<div class="mistake-reason">${sanitizeGrammarMarkup(m.reason)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    const hasBlock4 = comparisons.length > 0 || Boolean(g.caution);
    const comparisonsAndTrapHtml = hasBlock4 ? `
      <div class="grammar-note">
        <div class="note-title">
          ${icons.alert}
          <strong>Phân biệt dễ nhầm &amp; Bẫy thi JLPT:</strong>
        </div>
        <div class="note-text">
          ${comparisons.length > 0 ? `
            <div class="grammar-comparisons">
              ${comparisons.map(c => `
                <div class="comparison-item">
                  <span class="comparison-vs">${sanitizeGrammarMarkup(c.vs)}</span>
                  <span class="comparison-diff">${sanitizeGrammarMarkup(c.diff)}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}
          ${g.caution ? `<div class="grammar-caution-line">${escAttr(g.caution).replace(/\n/g, '<br>')}</div>` : ''}
        </div>
      </div>
    ` : '';

    return `${formationHtml}${usageHtml}${mistakesHtml}${comparisonsAndTrapHtml}`;
  }

  function renderGrammarExamples(examples, fallbackHtml, deps) {
    const cleanSpeech = (deps && deps.cleanSpeechText) || root.cleanSpeechText || (t => String(t || '').trim());
    const speakerIcon = getSpeakerHtml(deps);

    if (examples && Array.isArray(examples) && examples.length > 0) {
      return examples.map((ex, idx) => {
        const exNum = idx + 1;
        if (ex.type === 'dialogue') {
          return `
            <div class="example-card example-card-dialogue">
              <div class="example-card-badge">
                <span class="ex-badge-num">Ví dụ ${exNum}</span>
                <span class="ex-badge-tag dialogue-tag">Hội thoại thực tế</span>
                ${ex.context ? `<span class="ex-badge-context">${escAttr(ex.context)}</span>` : ''}
              </div>
              <div class="dialogue-lines">
                ${(ex.lines || ex.dialogue || []).map(line => {
                  const targetSpeech = cleanSpeech(line.jp || line.rawJp);
                  const spk = String(line.speaker || 'A').trim();
                  const spkClass = spk.toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'a';
                  return `
                    <div class="dialogue-line dialogue-speaker-${spkClass}">
                      <div class="speaker-badge speaker-${spkClass}">${escAttr(spk)}</div>
                      <div class="dialogue-bubble">
                        <div class="dialogue-jp">
                          <button class="speak-btn" data-speak="${escAttr(targetSpeech)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" title="Nghe câu này">${speakerIcon}</button>
                          <span class="jp-sentence">${sanitizeGrammarMarkup(line.jp)}</span>
                        </div>
                        <div class="dialogue-vi">${escAttr(line.vi)}</div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }
        const targetSpeech = cleanSpeech(ex.jp || ex.rawJp);
        return `
          <div class="example-card example-card-sentence">
            <div class="example-card-badge">
              <span class="ex-badge-num">Ví dụ ${exNum}</span>
              <span class="ex-badge-tag sentence-tag">Mẫu câu</span>
              ${ex.context ? `<span class="ex-badge-context">${escAttr(ex.context)}</span>` : ''}
            </div>
            <div class="sentence-box">
              <div class="sentence-jp">
                <button class="speak-btn" data-speak="${escAttr(targetSpeech)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" title="Nghe câu này">${speakerIcon}</button>
                <span class="jp-sentence">${sanitizeGrammarMarkup(ex.jp)}</span>
              </div>
              <div class="sentence-vi">
                <span class="vi-text">${escAttr(ex.vi)}</span>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    if (fallbackHtml) {
      return `<div class="example-box"><div class="example-jp">${fallbackHtml}</div></div>`;
    }

    return '<div class="example-empty">Chưa có ví dụ</div>';
  }

  function renderLessonView(id, content, deps) {
    cancelPendingTimers();
    if (!content || !id) return false;
    const lessons = (deps && Array.isArray(deps.lessonsData) ? deps.lessonsData : null)
      || (Array.isArray(root.lessonsData) ? root.lessonsData : []);
    const extractNum = (deps && deps.extractLessonNumber) || root.extractLessonNumber;
    const parsedNum = typeof extractNum === 'function' ? extractNum(id) : null;
    const lessonNum = parsedNum != null ? String(parsedNum) : String(id).replace(/^(?:bai|lesson)-/, '');
    const lesson = lessons.find(l => l && (l.id === id || l.id === `lesson-${lessonNum}` || l.id === `bai-${lessonNum}`));
    if (!lesson) return false;

    activeVocabCat = 'all';
    const icons = getIcons(deps);
    const speakerIcon = getSpeakerHtml(deps);
    const cleanSpeech = (deps && deps.cleanSpeechText) || root.cleanSpeechText || (t => String(t || '').trim());
    const hasKanji = (deps && deps.hasKanjiCharacter) || root.hasKanjiCharacter || (t => /[\u4e00-\u9faf]/.test(String(t || '')));
    const isLong = (deps && deps.isVocabTermLong) || root.isVocabTermLong || (() => false);
    const isCompleted = Boolean(deps && deps.isCompleted);
    const renderSyncBar = (deps && deps.renderModuleSyncBar) || root.renderModuleSyncBar || (() => '');
    const renderFooterNav = (deps && deps.renderModuleFooterNav) || root.renderModuleFooterNav || (() => '');

    content.innerHTML = `
      ${renderSyncBar(lessonNum, 'lesson')}

      <!-- Hero Header -->
      <div class="lesson-hero-card">
        <div class="hero-top-row">
          <div class="hero-meta">
            <span class="badge badge-sakura">${lesson.badge || `Bài ${lessonNum}`}</span>
            <span class="badge badge-green">${lesson.vocabulary.length} từ</span>
            <span class="badge badge-primary">${lesson.grammar.length} mẫu câu</span>
          </div>
          <button class="btn-complete-icon ${isCompleted ? 'is-completed' : ''}"
                  onclick="toggleLessonComplete('${lesson.id}')"
                  aria-label="Đánh dấu hoàn thành bài này"
                  title="${isCompleted ? 'Đã hoàn thành (Bấm để hủy)' : 'Đánh dấu hoàn thành bài này'}">
            <span class="complete-icon-mark">${isCompleted ? '✓' : '○'}</span>
          </button>
        </div>
        <h2 class="lesson-title">${lesson.title}</h2>
      </div>

      <nav class="lesson-jumps" aria-label="Trong bài học">
        <button type="button" aria-controls="lesson-words" aria-current="location">Từ vựng</button>
        <button type="button" aria-controls="lesson-patterns">Ngữ pháp</button>
        <button type="button" aria-controls="lesson-practice-mount">Luyện tập</button>
      </nav>

      <section class="section-card" id="lesson-words" tabindex="-1">
        <div class="section-header vocab-section-header">
          <div class="section-title-group">
            <h3 class="section-title">Từ vựng · ${lesson.vocabulary.length} từ</h3>
          </div>
          <div class="vocab-toolbar">
            <div class="vocab-filter-search">
              <input type="text"
                     id="vocab-inline-search" aria-label="Lọc từ vựng trong bài"
                     class="vocab-search-input"
                     placeholder="Tìm từ trong bài"
                     oninput="filterLessonVocab(this.value)">
            </div>
            <div class="vocab-category-chips" role="group" aria-label="Lọc theo từ loại">
              <button type="button" class="vocab-cat-chip active" data-cat="all" aria-pressed="true" onclick="filterLessonVocabByCategory('all', this)">Tất cả</button>
              <button type="button" class="vocab-cat-chip" data-cat="noun" aria-pressed="false" onclick="filterLessonVocabByCategory('noun', this)">Danh từ</button>
              <button type="button" class="vocab-cat-chip" data-cat="verb" aria-pressed="false" onclick="filterLessonVocabByCategory('verb', this)">Động từ</button>
              <button type="button" class="vocab-cat-chip" data-cat="adj" aria-pressed="false" onclick="filterLessonVocabByCategory('adj', this)">Tính từ</button>
            </div>
          </div>
        </div>
        <div class="table-container">
          <table class="vocab-table">
            <thead>
              <tr>
                <th>Hiragana</th>
                <th>Chữ Hán &amp; Furigana</th>
                <th>Từ loại</th>
                <th>Ý Nghĩa Tiếng Việt</th>
              </tr>
            </thead>
            <tbody id="vocab-table-body">
              ${lesson.vocabulary.map(v => {
                const wordHasKanji = hasKanji(v.kanji);
                const speechTarget = cleanSpeech(v.hiragana || v.kanji);
                const showSubReading = wordHasKanji && v.hiragana && cleanSpeech(v.hiragana) !== cleanSpeech(v.kanji);
                const isLongWord = isLong(v);
                const catKey = getWordCategoryKey(v.type);
                return `
                <tr class="vocab-row" data-cat="${catKey}">
                  <td class="vocab-col-hira">
                    <button class="speak-btn speak-btn-desktop" data-speak="${escAttr(speechTarget)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" title="Phát âm từ này">${speakerIcon}</button>
                    <span class="vocab-hira-text">${v.hiragana}</span>
                  </td>
                  <td class="vocab-col-kanji ${isLongWord ? 'vocab-is-long' : ''}">
                    <button class="speak-btn speak-btn-mobile" data-speak="${escAttr(speechTarget)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" title="Phát âm từ này">${speakerIcon}</button>
                    <div class="vocab-term-group" lang="ja">
                      <strong class="vocab-term-main">${wordHasKanji ? v.kanji : `<span class="vocab-desktop-no-kanji">—</span><span class="vocab-mobile-no-kanji">${v.hiragana}</span>`}</strong>
                      ${showSubReading ? `<span class="vocab-mobile-hira">${v.hiragana}</span>` : ''}
                    </div>
                    <div class="vocab-mobile-type">
                      ${formatWordTypeBadge(v.type)}
                    </div>
                  </td>
                  <td class="vocab-col-type">${formatWordTypeBadge(v.type)}</td>
                  <td class="vocab-col-meaning">${v.meaning}</td>
                </tr>
              `;
              }).join('')}
            </tbody>
          </table>
          <p id="vocab-filter-empty" role="status" hidden>Không có từ phù hợp. Hãy thử từ khác hoặc chọn “Tất cả”.</p>
        </div>
      </section>

      <!-- PHẦN 2: CẤU TRÚC NGỮ PHÁP CHUẨN SÁCH & BẪY PHÒNG THI -->
      <section class="section-card" id="lesson-patterns" tabindex="-1">
        <div class="section-header grammar-section-header">
          <div class="section-title-group">
            <h3 class="section-title">Ngữ pháp · ${lesson.grammar.length} mẫu</h3>
          </div>
          <button type="button" class="btn-tool btn-expand-pill btn-expand-all-grammar" onclick="toggleAllGrammarCards(this)" aria-expanded="false" title="Mở hoặc thu gọn tất cả chủ điểm ngữ pháp">
            ${icons.chevronsDown || '<svg class="icon-svg pill-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="7 13 12 18 17 13"></polyline><polyline points="7 6 12 11 17 6"></polyline></svg>'}
            <span>Mở tất cả</span>
          </button>
        </div>
        <div class="grammar-list">
          ${lesson.grammar.map((g, gIdx) => `
            <div class="grammar-item-card ${gIdx === 0 ? 'is-open' : 'is-collapsed'}" id="grammar-card-${gIdx}">
              <div class="grammar-formula-bar" role="button" tabindex="0" aria-expanded="${gIdx === 0 ? 'true' : 'false'}" onclick="toggleGrammarCard(${gIdx}, this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleGrammarCard(${gIdx}, this);}">
                <span class="grammar-index-pill">Ngữ pháp ${String(gIdx + 1).padStart(2, '0')}</span>
                <div class="grammar-formula">${escAttr(String(g.structure || g.pattern || g.title || '').replace(/^\d+\.\s+/, ''))}</div>
                ${g.register ? `<span class="grammar-register-pill">${escAttr(g.register)}</span>` : ''}
                <span class="grammar-accordion-arrow" aria-hidden="true">${icons.chevronDown || '<svg class="icon-svg accordion-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>'}</span>
              </div>
              <div class="grammar-card-body">
                ${renderGrammarAcademicBlocks(g, icons)}

                <div class="grammar-examples-section">
                  <div class="examples-header">
                    <span class="examples-header-title">Ví dụ</span>
                  </div>
                  <div class="example-cards-list">
                    ${renderGrammarExamples(g.examples, g.example_html, deps)}
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section id="lesson-practice-mount" aria-label="Luyện tập từ vựng" tabindex="-1"></section>
      <div class="lesson-completion-card">
        <div class="completion-card-inner">
          <div class="completion-text-wrap">
            <h4 class="completion-heading">Hoàn thành Bài ${lessonNum}</h4>
            <p class="completion-sub">Bạn đã nắm vững các từ vựng và cấu trúc ngữ pháp của bài học này?</p>
          </div>
          <button id="btn-complete-lesson"
                  class="btn-complete-lesson ${isCompleted ? 'is-completed' : ''}"
                  onclick="toggleLessonComplete('${lesson.id}')">
            ${isCompleted ? '✓ Đã hoàn thành (Bấm để hủy)' : '✓ Đánh dấu hoàn thành bài này'}
          </button>
        </div>
      </div>

      ${renderFooterNav(lessonNum, 'lesson')}
    `;

    try {
      const mount = document.getElementById('lesson-practice-mount');
      if (mount && typeof mount.appendChild === 'function' && typeof document.createElement === 'function') {
        renderLessonPractice(lesson.vocabulary, '#lesson-practice-mount', deps);
      }
    } catch (_e) {}

    bindLessonNavigation(content, deps);
    if (deps && typeof deps.restoreScrollPosition === 'function' && typeof deps.getModuleScroll === 'function') {
      deps.restoreScrollPosition(deps.getModuleScroll(id));
    }
    return true;
  }

  function bindLessonNavigation(content, deps) {
    if (typeof document === 'undefined') return;
    const nav = content.querySelector?.('.lesson-jumps');
    const main = document.getElementById('main-content');
    if (!nav?.querySelectorAll || !main?.addEventListener) return;
    const buttons = Array.from(nav.querySelectorAll('button'));
    const sections = buttons.map(b => document.getElementById(b.getAttribute('aria-controls')));
    if (!sections.length || sections.some(el => !el?.getBoundingClientRect)) return;
    let active = -1;
    function update() {
      const marker = nav.getBoundingClientRect().bottom + 20;
      let next = 0;
      sections.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= marker) next = i;
      });
      if (active === next) return;
      active = next;
      buttons.forEach((b, i) => {
        if (i === active) b.setAttribute('aria-current', 'location');
        else b.removeAttribute('aria-current');
      });
    }
    buttons.forEach((btn, i) => btn.addEventListener('click', () => {
      deps?.cancelScrollRestoration?.();
      const target = sections[i];
      const collapsed = target.querySelector('.practice-hub-accordion-bar[aria-expanded="false"]');
      if (collapsed) toggleLessonPracticeHub(collapsed, deps);
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
      update();
    }));
    main.addEventListener('scroll', update, { passive: true });
    detachLessonNav = () => main.removeEventListener('scroll', update);
    update();
  }

  function renderLessonPractice(vocabList, containerSelector = '#lesson-practice-mount', deps = null) {
    cancelPendingTimers();
    if (!Array.isArray(vocabList) || vocabList.length === 0) return;
    if (typeof document === 'undefined' || !document.querySelector) return;

    const container = document.querySelector(containerSelector);
    if (!container || typeof container.appendChild !== 'function') return;

    const oldHub = document.getElementById('lesson-practice-hub');
    if (oldHub && oldHub.remove) oldHub.remove();

    const cleanSpeech = (deps && deps.cleanSpeechText) || root.cleanSpeechText || (t => String(t || '').trim());
    const triggerHaptic = (deps && deps.triggerHaptic) || root.triggerHaptic || (() => {});
    const showToast = (deps && deps.showToast) || root.showToast || (() => {});
    const speakJapanese = (deps && deps.speakJapanese) || root.speakJapanese || (() => {});
    const getMeaningDistractorsFn = (deps && deps.getMeaningDistractors) || root.getMeaningDistractors
      || (root.QuizEngine && root.QuizEngine.getMeaningDistractors);
    const getLookalikeFn = (deps && deps.getLookalikeKanjiDistractors) || root.getLookalikeKanjiDistractors
      || (root.QuizEngine && root.QuizEngine.getLookalikeKanjiDistractors);
    const icons = getIcons(deps);
    const speakerIcon = getSpeakerHtml(deps);

    const cleanVocab = vocabList.map(item => ({
      kanji: cleanSpeech(item.kanji || item.word || ''),
      hiragana: cleanSpeech(item.hiragana || item.kana || item.reading || ''),
      meaning: (item.meaning || item.vi || '').trim(),
      type: item.type || ''
    })).filter(v => v.hiragana && v.meaning);

    if (cleanVocab.length === 0) return;

    const kanjiRegex = /[\u4e00-\u9faf]/;
    const kanjiList = cleanVocab.filter(v => kanjiRegex.test(v.kanji));

    const hub = document.createElement('section');
    hub.id = 'lesson-practice-hub';
    hub.className = 'practice-hub is-collapsed';

    hub.innerHTML = `
      <div class="practice-hub-accordion-bar" role="button" tabindex="0" aria-expanded="false" onclick="toggleLessonPracticeHub(this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleLessonPracticeHub(this);}">
        <div class="practice-hub-bar-left">
          <span class="practice-icon-badge accent-amber">${icons.bolt}</span>
          <span class="practice-hub-bar-title">Luyện từ vựng</span>
        </div>
        <div class="practice-hub-bar-right">
          <span class="practice-hub-toggle-pill">Bấm để mở</span>
          <span class="practice-hub-arrow" aria-hidden="true">${icons.chevronDown || '<svg class="icon-svg accordion-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>'}</span>
        </div>
      </div>
      <div class="practice-hub-body">
      <div class="practice-box">
        <div class="practice-box-header">
          <div class="practice-box-title">
            <span class="practice-icon-badge accent-sky">${icons.cards}</span>
            <h4>Thẻ ghi nhớ</h4>
          </div>
          <span class="practice-counter-pill" id="fc-counter">1 / ${cleanVocab.length}</span>
        </div>
        <div class="fc-card" id="fc-card" role="button" tabindex="0" title="Chạm để lật thẻ" aria-pressed="false">
          <div class="fc-face fc-front">
            <span class="fc-mode-tag">Từ vựng Tiếng Nhật</span>
            <div class="fc-hiragana" id="fc-kana"></div>
            <div class="fc-kanji-sub" id="fc-kanji-front"></div>
            <div class="fc-hint">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.flip} <span>Chạm để lật xem nghĩa Tiếng Việt</span></span>
            </div>
          </div>
          <div class="fc-face fc-back" aria-hidden="true">
            <span class="fc-mode-tag accent-emerald">Ý nghĩa Tiếng Việt</span>
            <div class="fc-meaning" id="fc-vi"></div>
            <div class="fc-kanji-back" id="fc-kanji-back"></div>
            <div class="fc-hint">
              <span style="display:inline-flex;align-items:center;gap:4px;">${icons.flip} <span>Chạm để quay lại mặt trước</span></span>
            </div>
          </div>
        </div>
        <div class="fc-controls">
          <button type="button" class="btn-tool" id="fc-prev" title="Từ trước">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.arrowLeft} <span>Trước</span></span>
          </button>
          <button type="button" class="btn-tool btn-tool-primary" id="fc-speak" title="Nghe phát âm">
            <span style="display:inline-flex;align-items:center;gap:4px;">${speakerIcon} <span>Nghe</span></span>
          </button>
          <button type="button" class="btn-tool" id="fc-shuffle" title="Trộn ngẫu nhiên">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.shuffle} <span>Trộn</span></span>
          </button>
          <button type="button" class="btn-tool" id="fc-next" title="Từ tiếp theo">
            <span style="display:inline-flex;align-items:center;gap:4px;"><span>Tiếp</span> ${icons.arrowRight}</span>
          </button>
        </div>
      </div>

      <div class="practice-box">
        <div class="practice-box-header">
          <div class="practice-box-title">
            <span class="practice-icon-badge accent-sakura">${icons.bolt}</span>
            <h4>Phản Xạ Chữ Hán &amp; Từ Vựng</h4>
          </div>
          <span class="practice-counter-pill accent-emerald" id="kq-score">Đúng: 0/25</span>
        </div>
        <div class="kq-body" id="kq-body"></div>
        <div class="kq-controls">
          <button type="button" class="btn-tool" id="kq-reset-btn" title="Làm lại bộ câu hỏi này">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Làm Lại</span></span>
          </button>
          <button type="button" class="btn-tool btn-tool-primary" id="kq-mode-btn" title="Trộn ngẫu nhiên 25 câu hỏi mới">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.shuffle} <span>Đổi Đề Mới (25 câu)</span></span>
          </button>
        </div>
      </div>
      </div>
    `;

    container.appendChild(hub);

    let fcDeck = [...cleanVocab];
    let fcIndex = 0;
    const fcCard = hub.querySelector('#fc-card');
    const fcKana = hub.querySelector('#fc-kana');
    const fcKanjiFront = hub.querySelector('#fc-kanji-front');
    const fcKanjiBack = hub.querySelector('#fc-kanji-back');
    const fcVi = hub.querySelector('#fc-vi');
    const fcCounter = hub.querySelector('#fc-counter');

    function showMeaning(visible) {
      fcCard.classList.toggle('flipped', visible);
      fcCard.setAttribute('aria-pressed', String(visible));
      fcCard.querySelector('.fc-front')?.setAttribute('aria-hidden', String(visible));
      fcCard.querySelector('.fc-back')?.setAttribute('aria-hidden', String(!visible));
    }

    function updateFlashcard() {
      const item = fcDeck[fcIndex];
      if (!item) return;
      showMeaning(false);
      fcKana.textContent = item.hiragana;
      const hasK = item.kanji && item.kanji !== item.hiragana;
      fcKanjiFront.textContent = hasK ? `Chữ Hán: ${item.kanji}` : 'Từ thuần Hiragana / Katakana';
      fcVi.textContent = item.meaning;
      fcKanjiBack.textContent = hasK ? `${item.kanji} (${item.hiragana})` : item.hiragana;
      fcCounter.textContent = `${fcIndex + 1} / ${fcDeck.length}`;
    }

    if (fcCard) {
      fcCard.onclick = () => {
        triggerHaptic(10);
        showMeaning(!fcCard.classList.contains('flipped'));
      };
      fcCard.onkeydown = event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (!event.repeat) fcCard.click();
      };
    }
    const prevBtn = hub.querySelector('#fc-prev');
    const nextBtn = hub.querySelector('#fc-next');
    const shufBtn = hub.querySelector('#fc-shuffle');
    const spkBtn = hub.querySelector('#fc-speak');

    if (prevBtn) {
      prevBtn.onclick = () => {
        fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
        updateFlashcard();
      };
    }
    if (nextBtn) {
      nextBtn.onclick = () => {
        fcIndex = (fcIndex + 1) % fcDeck.length;
        updateFlashcard();
      };
    }
    if (shufBtn) {
      shufBtn.onclick = () => {
        fcDeck = shuffleArray(fcDeck);
        fcIndex = 0;
        updateFlashcard();
        showToast('Đã trộn ngẫu nhiên bộ thẻ Flashcard!');
      };
    }
    if (spkBtn) {
      spkBtn.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        const item = fcDeck[fcIndex];
        if (item) speakJapanese(item.hiragana, spkBtn, e);
      };
    }
    updateFlashcard();

    const kqBody = hub.querySelector('#kq-body');
    const kqScoreEl = hub.querySelector('#kq-score');
    const kqModeBtn = hub.querySelector('#kq-mode-btn');
    const kqResetBtn = hub.querySelector('#kq-reset-btn');
    let kqDeck = [];
    let kqIndex = 0;
    let kqCorrect = 0;
    const sourcePool = kanjiList.length >= 2 ? kanjiList : cleanVocab;

    function startKanjiQuiz() {
      if (kqAdvanceTimer) {
        clearTimeout(kqAdvanceTimer);
        kqAdvanceTimer = null;
      }

      if (sourcePool.length < 2) {
        kqBody.innerHTML = '<p class="kq-empty">Bài này đang cập nhật câu hỏi phản xạ nhanh.</p>';
        return;
      }

      const TARGET_QUIZ_COUNT = 25;
      const half1 = Math.ceil(TARGET_QUIZ_COUNT / 2);
      const half2 = TARGET_QUIZ_COUNT - half1;

      const shuffledPool1 = shuffleArray(sourcePool);
      const shuffledPool2 = shuffleArray(sourcePool);

      const k2mItems = [];
      for (let i = 0; i < half1; i++) {
        k2mItems.push(shuffledPool1[i % shuffledPool1.length]);
      }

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
      while (m2kItems.length < half2 && sourcePool.length > 0) {
        m2kItems.push(sourcePool[m2kItems.length % sourcePool.length]);
      }

      const qType1 = k2mItems.map(item => {
        const correctMeaning = (item.meaning || '').trim();
        const wrongMeanings = typeof getMeaningDistractorsFn === 'function'
          ? getMeaningDistractorsFn(item, cleanVocab)
          : [];
        const options = shuffleArray([
          { text: correctMeaning, isCorrect: true },
          ...wrongMeanings.map(m => ({ text: m, isCorrect: false }))
        ]);
        return { item, type: 'kanji-to-meaning', options };
      });

      const qType2 = m2kItems.map(item => {
        const correctKanji = (item.kanji || item.word || item.hiragana || '').trim();
        let wrongWords = [];
        if (kanjiRegex.test(correctKanji)) {
          wrongWords = typeof getLookalikeFn === 'function'
            ? getLookalikeFn(item, cleanVocab)
            : [];
        } else {
          const kanaCandidates = shuffleArray(cleanVocab)
            .map(v => (v.kanji || v.word || v.hiragana || '').trim())
            .filter(w => w && w !== correctKanji);
          wrongWords = Array.from(new Set(kanaCandidates)).slice(0, 3);
          if (wrongWords.length < 3 && typeof getLookalikeFn === 'function') {
            const extra = getLookalikeFn({ word: correctKanji, kanjis: [], meaning: item.meaning }, cleanVocab) || [];
            for (let k = 0; k < extra.length && wrongWords.length < 3; k++) {
              if (extra[k] && extra[k] !== correctKanji && !wrongWords.includes(extra[k])) {
                wrongWords.push(extra[k]);
              }
            }
          }
        }
        const options = shuffleArray([
          { text: correctKanji, isCorrect: true },
          ...wrongWords.slice(0, 3).map(w => ({ text: w, isCorrect: false }))
        ]);
        return { item, type: 'meaning-to-kanji', options };
      });

      kqDeck = shuffleArray([...qType1, ...qType2]).slice(0, TARGET_QUIZ_COUNT);

      kqIndex = 0;
      kqCorrect = 0;
      root.lastLessonPracticeDeck = kqDeck;
      renderKanjiQuestion();
    }

    function renderKanjiQuestion() {
      if (kqAdvanceTimer) {
        clearTimeout(kqAdvanceTimer);
        kqAdvanceTimer = null;
      }

      kqScoreEl.textContent = `Đúng: ${kqCorrect}/${kqDeck.length}`;
      if (kqIndex >= kqDeck.length) {
        const percent = Math.round((kqCorrect / kqDeck.length) * 100);
        kqBody.innerHTML = `
          <div class="kq-finish-box" style="padding: 24px 16px; text-align: center;">
            <div class="kq-finish-title" style="font-size: 20px; font-weight: 800; margin-bottom: 8px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;">
              ${percent >= 80 ? icons.checkCircle : icons.cards} <span>Hoàn thành bài kiểm tra 25 câu!</span>
            </div>
            <div class="kq-finish-sub" style="font-size: 14.5px; color: var(--text-secondary);">Kết quả phản xạ: <strong>${kqCorrect} / ${kqDeck.length}</strong> câu chính xác (${percent}%)</div>
            <div style="margin-top: 14px;">
              <button type="button" class="btn-tool btn-tool-primary" id="kq-retry-finish-btn" style="min-height: 44px; padding: 10px 20px;">
                <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Làm Lại Lượt Mới (25 câu)</span></span>
              </button>
            </div>
          </div>`;
        const retryBtn = kqBody.querySelector('#kq-retry-finish-btn');
        if (retryBtn) retryBtn.onclick = startKanjiQuiz;
        return;
      }

      const q = kqDeck[kqIndex];
      const item = q.item;
      const isK2M = q.type === 'kanji-to-meaning';
      const typeTag = isK2M ? 'Đoán Nghĩa Chữ Hán' : 'Phân Biệt Mặt Chữ Hán';

      kqBody.innerHTML = `
        <div class="kq-question-wrap">
          <span class="kq-step-tag">Câu ${kqIndex + 1}/${kqDeck.length} • ${typeTag}</span>
          ${isK2M
            ? `<div class="kq-question">${item.kanji || item.word || item.hiragana}</div>`
            : `<div class="kq-question-meaning">"${item.meaning}"</div>`}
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
      `;

      const optBtns = kqBody.querySelectorAll('.kq-opt');
      optBtns.forEach(btn => {
        btn.onclick = () => {
          triggerHaptic(10);
          optBtns.forEach(b => b.disabled = true);
          const isCor = btn.getAttribute('data-correct') === 'true';
          const icon = btn.querySelector('.kq-feedback-icon');

          if (isCor) {
            btn.classList.add('correct');
            if (icon) { icon.textContent = '✓'; icon.style.display = 'inline'; }
            kqCorrect++;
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
          kqScoreEl.textContent = `Đúng: ${kqCorrect}/${kqDeck.length}`;

          kqAdvanceTimer = setTimeout(() => {
            kqAdvanceTimer = null;
            if (typeof document !== 'undefined' && (!document.body || !document.body.contains || !document.body.contains(kqBody))) return;
            kqIndex++;
            renderKanjiQuestion();
          }, 850);
        };
      });
    }

    if (kqModeBtn) kqModeBtn.onclick = startKanjiQuiz;
    if (kqResetBtn) kqResetBtn.onclick = startKanjiQuiz;
    startKanjiQuiz();
  }

  function toggleLessonPracticeHub(barEl, deps) {
    if (typeof document === 'undefined') return;
    const hub = document.getElementById('lesson-practice-hub');
    if (!hub) return;
    const isCollapsed = hub.classList.toggle('is-collapsed');
    const isOpen = !isCollapsed;
    hub.classList.toggle('is-open', isOpen);
    if (barEl && barEl.setAttribute) {
      barEl.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      const pill = barEl.querySelector ? barEl.querySelector('.practice-hub-toggle-pill') : null;
      if (pill) pill.textContent = isOpen ? 'Thu gọn' : 'Bấm để mở';
    }
    const triggerHaptic = (deps && deps.triggerHaptic) || root.triggerHaptic || (() => {});
    triggerHaptic(8);
  }

  function toggleGrammarCard(gIdx, barEl, deps) {
    if (typeof document === 'undefined') return;
    const card = document.getElementById(`grammar-card-${gIdx}`);
    if (!card) return;
    const isCollapsed = card.classList.toggle('is-collapsed');
    const isOpen = !isCollapsed;
    card.classList.toggle('is-open', isOpen);
    if (barEl && barEl.setAttribute) {
      barEl.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
    const triggerHaptic = (deps && deps.triggerHaptic) || root.triggerHaptic || (() => {});
    triggerHaptic(8);
  }

  function toggleAllGrammarCards(btn, deps) {
    if (typeof document === 'undefined') return;
    const icons = getIcons(deps);
    const cards = document.querySelectorAll ? document.querySelectorAll('.grammar-item-card') : [];
    if (!cards.length) return;
    const anyCollapsed = Array.from(cards).some(c => c.classList.contains('is-collapsed'));
    cards.forEach(c => {
      c.classList.toggle('is-collapsed', !anyCollapsed);
      c.classList.toggle('is-open', anyCollapsed);
      const bar = c.querySelector ? c.querySelector('.grammar-formula-bar') : null;
      if (bar && bar.setAttribute) bar.setAttribute('aria-expanded', anyCollapsed ? 'true' : 'false');
    });
    if (btn) {
      btn.classList.toggle('is-open', anyCollapsed);
      btn.setAttribute('aria-expanded', anyCollapsed ? 'true' : 'false');
      const icon = anyCollapsed
        ? (icons.chevronsUp || '<svg class="icon-svg pill-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="7 11 12 6 17 11"></polyline><polyline points="7 18 12 13 17 18"></polyline></svg>')
        : (icons.chevronsDown || '<svg class="icon-svg pill-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="7 13 12 18 17 13"></polyline><polyline points="7 6 12 11 17 6"></polyline></svg>');
      btn.innerHTML = `${icon}<span>${anyCollapsed ? 'Thu gọn tất cả' : 'Mở tất cả'}</span>`;
    }
    const triggerHaptic = (deps && deps.triggerHaptic) || root.triggerHaptic || (() => {});
    triggerHaptic(10);
  }

  function filterLessonKanji(query, deps) {
    if (typeof document === 'undefined') return;
    const norm = getNormalizeSearch(deps);
    const q = norm(query || '');
    const raw = String(query || '').trim().toLowerCase();
    const cards = document.querySelectorAll ? document.querySelectorAll('.kanji-study-card') : [];
    let visibleCount = 0;
    cards.forEach(card => {
      const text = norm(card.textContent || '');
      const word = (card.getAttribute('data-word') || '').toLowerCase();
      const reading = (card.getAttribute('data-reading') || '').toLowerCase();
      const kanji = (card.getAttribute('data-kanji') || '').toLowerCase();
      const hanviet = norm(card.getAttribute('data-hanviet') || '');
      const meaning = norm(card.getAttribute('data-meaning') || '');
      const isMatch = !q || text.includes(q) || word.includes(raw) || reading.includes(raw) || kanji.includes(raw) || hanviet.includes(q) || meaning.includes(q);
      card.style.display = isMatch ? '' : 'none';
      if (isMatch) visibleCount++;
    });
    const countBadge = document.getElementById('kanji-count-badge');
    if (countBadge) {
      countBadge.textContent = `Hiển thị: ${visibleCount}/${cards.length}`;
    }
  }

  function filterLessonVocab(query, deps) {
    if (typeof document === 'undefined') return;
    const norm = getNormalizeSearch(deps);
    const q = norm(query || '');
    const raw = String(query || '').trim().toLowerCase();
    const rows = document.querySelectorAll ? document.querySelectorAll('#vocab-table-body .vocab-row') : [];
    let visible = 0;
    rows.forEach(row => {
      const catMatch = (activeVocabCat === 'all') || (row.getAttribute('data-cat') === activeVocabCat);
      const text = row.textContent || '';
      const textMatch = !q || norm(text).includes(q) || text.toLowerCase().includes(raw);
      row.style.display = (catMatch && textMatch) ? '' : 'none';
      if (catMatch && textMatch) visible++;
    });
    const empty = document.getElementById('vocab-filter-empty');
    if (empty) empty.hidden = visible > 0;
  }

  function filterLessonVocabByCategory(cat, btn, deps) {
    if (typeof document === 'undefined') return;
    activeVocabCat = cat || 'all';
    if (document.querySelectorAll) {
      document.querySelectorAll('.vocab-cat-chip').forEach(c => {
        const selected = c === btn || c.getAttribute('data-cat') === activeVocabCat;
        c.classList.toggle('active', selected);
        c.setAttribute?.('aria-pressed', String(selected));
      });
    }
    const input = document.getElementById('vocab-inline-search');
    filterLessonVocab(input ? input.value : '', deps);
  }

  const LessonViewRenderer = {
    cancelPendingTimers,
    sanitizeGrammarMarkup,
    renderGrammarAcademicBlocks,
    getWordCategoryKey,
    formatWordTypeBadge,
    renderGrammarExamples,
    renderLessonView,
    renderLessonPractice,
    toggleLessonPracticeHub,
    toggleGrammarCard,
    toggleAllGrammarCards,
    filterLessonKanji,
    filterLessonVocab,
    filterLessonVocabByCategory,
    resetVocabFilter() { activeVocabCat = 'all'; }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = LessonViewRenderer;
  }
  if (root) {
    root.LessonViewRenderer = LessonViewRenderer;
  }
  if (typeof globalThis !== 'undefined') {
    globalThis.LessonViewRenderer = LessonViewRenderer;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : (typeof global !== 'undefined' ? global : this)));

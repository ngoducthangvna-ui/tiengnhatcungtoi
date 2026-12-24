/* Sentence assembly for the lesson pages. The lesson quiz and exam answers stay separate. */
(function (root) {
  'use strict';
  const SIZE = 50;

  function validIndices(order, count) {
    return Array.isArray(order) && order.length <= count && new Set(order).size === order.length
      && order.every(n => Number.isInteger(n) && n >= 0 && n < count);
  }

  function isCorrect(item, order) {
    if (!validIndices(order, item.parts.length) || order.length !== item.parts.length) return false;
    const assembled = order.map(i => item.parts[i]).join('');
    return assembled === item.parts.join('') || !!item.accept?.includes(assembled);
  }

  function shuffle(item, random = Math.random) {
    const ids = item.parts.map((_, i) => i);
    for (let i = ids.length - 1; i > 0; --i) {
      const j = Math.floor(random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    // Never display a solved pool, even when two labels match or another order is valid.
    if (!isCorrect(item, ids)) return ids;
    for (let i = 0; i < ids.length; ++i) {
      for (let j = i + 1; j < ids.length; ++j) {
        [ids[i], ids[j]] = [ids[j], ids[i]];
        if (!isCorrect(item, ids)) return ids;
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
    }
    throw new Error('No unsolved order for ' + item.id);
  }

  function hint(item, order) {
    // Complete a prefix of any valid order before suggesting a correction.
    const targets = [item.parts.join(''), ...(item.accept || [])];
    const result = [];
    let prefix = '';
    for (const i of order) {
      if (!targets.some(t => t.startsWith(prefix + item.parts[i]))) break;
      result.push(i);
      prefix += item.parts[i];
    }
    const next = item.parts.findIndex((part, i) => !result.includes(i)
      && targets.some(t => t.startsWith(prefix + part)));
    if (next >= 0) result.push(next);
    return result;
  }

  function normalizeBank(rows, grammar) {
    const text = s => typeof s === 'string' && !!s.trim();
    if (!Array.isArray(rows) || rows.length !== SIZE || new Set(rows.map(q => q?.id)).size !== SIZE
      || !Array.isArray(grammar)) throw new Error('Missing lesson data');
    const items = rows.map(q => {
      const rule = grammar[q?.g - 1];
      if (!text(q?.id) || !text(q.vi) || !Array.isArray(q.parts) || q.parts.length < 3
        || !q.parts.every(text) || !text(rule?.structure) || !text(rule.explanation)
        || (q.accept && (!Array.isArray(q.accept) || !q.accept.every(text)))) {
        throw new Error('Invalid exercise');
      }
      return { ...q, rule, before: q.before || '', after: q.after || '' };
    });
    // Each block serves two adapted questions and three new questions.
    const deck = [];
    for (let i = 0; i < 5; i++) {
      const start = 10 + i * 3;
      deck.push(items[i * 2], items[start], items[start + 1], items[i * 2 + 1], items[start + 2]);
    }
    // Preserve the 25 original indices and storage keys for existing learners.
    return deck.concat(items.slice(25));
  }

  function restore(saved, items) {
    const at = Number.isInteger(saved?.at) && items[saved.at] ? saved.at : 0;
    const answers = {};
    for (const q of items) {
      const old = saved?.answers?.[q.id];
      if (!old || !validIndices(old.order, q.parts.length)) continue;
      const checked = old.checked === true && old.order.length === q.parts.length;
      answers[q.id] = { order: old.order, checked, missed: checked ? !isCorrect(q, old.order) : old.missed === true };
    }
    return { at, answers };
  }

  // Only decorate escaped display text. Scoring, drag IDs and saved answers use the raw pieces.
  function withFurigana(html, data, id) {
    if (!data) return html;
    const overrides = id ? data.context[id] : data.grammar;
    return html.replace(/１０日|[一-龯々]+/g, run => (data.split[run] || [run]).map(word => {
      const kana = overrides?.[word] || data.readings[word];
      return /^[ぁ-ゖー]+$/.test(kana) ? `<ruby>${word}<rt>${kana}</rt></ruby>` : word;
    }).join(''));
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isCorrect, shuffle, hint, normalizeBank, restore, withFurigana };
    return;
  }

  const version = new URL(document.currentScript.src).search;
  const storageKey = n => 'minna_sentence_order_v1_' + n;
  const read = n => root.StorageEngine?.secureGetJson(storageKey(n), {}) || {};
  const escape = s => root.StorageEngine.escapeHtml(s);
  const countRight = answers => Object.values(answers || {}).filter(a => a?.checked && !a.missed).length;
  const summary = answers => countRight(answers) + '/' + SIZE + ' câu đúng';
  const findLesson = n => root.lessonsData?.find(l => l.id === 'bai-' + n || l.id === 'lesson-' + n);

  // Classic scripts can load sibling files from file://, where fetch(JSON) is blocked.
  const pendingBanks = new Map();
  function loadBank(first) {
    const readings = first === 'readings';
    const getData = () => readings ? root.sentenceOrderReadings : root.sentenceOrderBanks?.[first];
    const cached = getData();
    if (cached) return Promise.resolve(cached);
    if (pendingBanks.has(first)) return pendingBanks.get(first);

    const script = document.createElement('script');
    const suffix = readings ? 'readings' : first + '_' + (first + 4);
    script.src = `data/sentence_order_${suffix}.js${version}`;
    const pending = new Promise((resolve, reject) => {
      script.onload = () => resolve(getData());
      script.onerror = () => reject(new Error('Missing exercise file: ' + script.src));
      document.head.appendChild(script);
    }).finally(() => {
      script.remove();
      pendingBanks.delete(first);
    });
    pendingBanks.set(first, pending);
    return pending;
  }

  async function load(n) {
    const first = Math.floor((n - 1) / 5) * 5 + 1;
    const [bank] = await Promise.all([
      loadBank(first),
      findLesson(n) || root.ensureModuleDataLoaded('bai-' + n),
      loadBank('readings').catch(error => console.warn('Furigana', error))
    ]);
    return normalizeBank(bank?.[n], findLesson(n)?.grammar);
  }

  const titles = [
    'Làm quen và giới thiệu', 'Đồ vật và chủ sở hữu', 'Hỏi đường và giá cả', 'Giờ giấc và lịch hẹn', 'Đi lại và phương tiện',
    'Hoạt động và lời mời', 'Tặng quà và mượn đồ', 'Miêu tả và nhận xét', 'Sở thích và lý do', 'Tìm người và đồ vật',
    'Số lượng và tần suất', 'So sánh và kể lại', 'Mong muốn và mục đích', 'Nhờ giúp và đề nghị', 'Xin phép và quy định',
    'Kể theo trình tự', 'Nghĩa vụ và thời hạn', 'Khả năng và sở thích', 'Trải nghiệm và thay đổi', 'Chuyện trò thân mật',
    'Ý kiến và lời kể', 'Mô tả người và vật', 'Thời điểm và chỉ đường', 'Giúp đỡ lẫn nhau', 'Giả định và nhượng bộ',
    'Giải thích và xin tư vấn', 'Khả năng và giác quan', 'Thói quen và lý do', 'Sự cố và trạng thái', 'Chuẩn bị trước',
    'Dự định và kế hoạch', 'Lời khuyên và dự đoán', 'Biển báo và lời nhắn', 'Hướng dẫn cách làm', 'Điều kiện và lựa chọn',
    'Mục tiêu và thói quen', 'Câu bị động', 'Danh từ hóa với の', 'Nguyên nhân và cảm xúc', 'Xác nhận và thử làm',
    'Cho nhận trong giao tiếp', 'Mục đích và công dụng', 'Phán đoán qua vẻ ngoài', 'Mức độ và lựa chọn', 'Tình huống bất ngờ',
    'Thời điểm của hành động', 'Tin tức và suy đoán', 'Sai khiến và xin phép', 'Tôn kính ngữ', 'Khiêm nhường ngữ'
  ];

  const lessonLabel = n => 'Sắp Xếp Câu Bài ' + n;
  const lastKey = 'minna_sentence_order_last_lesson';
  function lessonNumber(id) {
    const n = Number(id.match(/-(\d+)$/)?.[1] || root.StorageEngine.secureGet(lastKey, '1'));
    return Number.isInteger(n) && n >= 1 && n <= titles.length ? n : 1;
  }

  function renderLesson(id, content) {
    const n = lessonNumber(id);
    const account = root.StorageEngine.getActiveUserNamespace();
    content.innerHTML = `${root.renderModuleSyncBar(n, 'sap-xep-cau')}
    <section class="so-practice" data-so-lesson="${n}" aria-labelledby="so-title">
      <header class="so-header lesson-hero-card">
        <div class="hero-meta">
          <span class="badge badge-sakura">${titles[n - 1]}</span>
          <span class="badge badge-primary so-score">${summary(read(n).answers)}</span>
          <button type="button" class="btn-redo" aria-label="Làm lại bài" title="Làm lại bài" disabled>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 4v6h-6m6 0a8 8 0 1 0 0 5"/></svg>
            <span>Làm lại bài</span>
          </button>
        </div>
        <h2 class="lesson-title" id="so-title">Sắp xếp câu - Bài ${n} Minna</h2>
      </header>
      <div class="so-body"></div>
    </section>`;
    const body = content.querySelector('.so-body');
    const score = content.querySelector('.so-score');
    const current = () => body.isConnected && account === root.StorageEngine.getActiveUserNamespace();
    const save = progress => {
      if (!current()) return;
      score.textContent = summary(progress.answers);
      root.StorageEngine.secureSet(storageKey(n), JSON.stringify(progress));
    };
    async function start() {
      body.innerHTML = '<p role="status">Đang tải câu luyện…</p>';
      try {
        const items = await load(n);
        if (!current()) return;
        root.StorageEngine.secureSet(lastKey, String(n));
        const progress = restore(read(n), items);
        if (items.slice(0, 25).every(q => progress.answers[q.id]?.checked) &&
            !items.slice(25).some(q => progress.answers[q.id])) progress.at = 25;
        practice(body, items, progress, save);
      } catch (error) {
        if (!current()) return;
        console.warn('Sentence order', error);
        const help = root.location.protocol === 'file:'
          ? 'Hãy kiểm tra thư mục data bên cạnh index.html.'
          : 'Hãy kiểm tra kết nối.';
        body.innerHTML = `<p role="alert">Chưa tải được bài luyện. ${help}</p><button type="button">Thử lại</button>`;
        body.querySelector('button').onclick = start;
      }
    }
    start();
  }
  function practice(body, items, progress, save) {
    const answers = progress.answers;
    const get = () => items[progress.at];
    const state = () => answers[get().id];
    const wrong = () => items.filter(q => answers[q.id]?.missed);
    const unsolved = () => items.filter(q => !answers[q.id]?.checked);
    let pool;
    let tip = '';
    function go(index) {
      progress.at = index;
      answers[get().id] ||= { order: [], checked: false, missed: false };
      pool = shuffle(get());
      tip = '';
      render();
      const main = body.closest('#main-content');
      if (main) main.scrollTop = 0;
      body.querySelector('.so-prompt').focus({ preventScroll: true });
    }

    function edit(order, message = '') {
      const answer = state();
      answer.order = order;
      answer.checked = false;
      tip = message;
      render();
    }

    function next(list, retry = false) {
      const q = list.find(q => items.indexOf(q) > progress.at) || list[0];
      if (!q) return;
      // Hide the previous solution when starting a review, while keeping
      // the question marked for review until the learner gets it right.
      if (retry && answers[q.id]?.checked) {
        answers[q.id] = { order: [], checked: false, missed: true };
      }
      go(items.indexOf(q));
    }

    function grade() {
      const answer = state();
      if (answer.checked || answer.order.length !== get().parts.length) return;
      answer.checked = true;
      answer.missed = !isCorrect(get(), answer.order);
      tip = '';
      render();
      body.querySelector('.so-feedback').focus({ preventScroll: true });
      body.querySelector('.so-footer').scrollIntoView({block:'nearest'});
    }

    function finish() {
      const score = countRight(answers);
      body.innerHTML = `<div class="so-finish quiz-card">
        <h3 tabindex="-1">${score === SIZE ? 'Hoàn thành bài luyện!' : 'Đã làm đủ 50 câu'}</h3>
        <strong>${score}/${SIZE}</strong><p>${score === SIZE ? 'Bạn đã ghép đúng tất cả các câu.' : 'Còn ' + wrong().length + ' câu cần ôn lại.'}</p>
        ${wrong().length ? '<button class="so-primary" data-action="review">Ôn câu sai</button>' : ''}
        <button data-action="back">Xem lại bài</button>
      </div>`;
      body.querySelector('h3').focus();
    }

    const actions = {
      palette: () => {
        const panel = body.querySelector('#so-palette');
        panel.hidden = !panel.hidden;
        body.querySelector('[data-action="palette"]').setAttribute('aria-expanded', String(!panel.hidden));
        if (panel.hidden) return;
        panel.innerHTML = `<div class="quiz-palette-grid">${items.map((item, i) => {
          const a = answers[item.id];
          const status = a?.missed ? 'wrong' : a?.checked ? 'correct' : a?.order.length ? 'answered' : '';
          const label = a?.missed ? ', cần ôn' : a?.checked ? ', đúng' : a?.order.length ? ', đang làm' : '';
          return `<button class="q-palette-btn ${status}" data-question="${i}" aria-label="Câu ${i+1}${label}"
            ${i === progress.at ? 'aria-current="true"' : ''}>${i+1}</button>`;
        }).join('')}</div>`;
      },
      prev: () => go(progress.at - 1),
      skip: () => go((progress.at + 1) % SIZE),
      review: () => next(wrong(), true),
      back: () => go(progress.at),
      retry: () => { edit([]); body.querySelector('[data-piece]')?.focus(); },
      clear: () => edit([]),
      check: grade,
      next: () => unsolved().length ? next(unsolved()) : finish(),
      hint: () => edit(hint(get(), state().order), 'Đã gợi ý một cụm theo câu mẫu.'),
      reset: () => {
        if (!root.confirm('Xóa kết quả sắp xếp câu của bài này và luyện lại từ đầu?')) return;
        for (const key of Object.keys(answers)) delete answers[key];
        go(0);
      }
    };

    function choice(q, i) {
      const a = answers[q.id];
      const mark = a?.missed ? ' · Cần ôn' : a?.checked ? ' · Đúng' : '';
      return `<option value="${i}" ${i === progress.at ? 'selected' : ''}>Câu ${i + 1}/50${mark}</option>`;
    }

    function render() {
      const q = get();
      const { order, checked, missed } = state();
      const full = order.length === q.parts.length;
      const remaining = pool.filter(i => !order.includes(i));
      const jp = s => withFurigana(escape(s), root.sentenceOrderReadings, q.id);
      const rule = s => withFurigana(escape(s), root.sentenceOrderReadings);
      const fixed = s => s ? `<span>${jp(s)}</span>` : '';
      const tile = (i, chosen) => `<button type="button" class="option-btn" data-piece="${i}" lang="ja"
        aria-label="${chosen ? 'Bỏ' : 'Chọn'} ${escape(q.parts[i])}" ${checked ? 'disabled' : ''}><span>${jp(q.parts[i])}</span></button>`;
      const feedback = checked ? `<div tabindex="-1" class="quiz-feedback show so-feedback ${missed ? 'so-wrong' : ''}" role="status">
        <strong>${missed ? 'Chưa khớp với đáp án' : 'Chính xác!'}</strong>
        <div class="so-example" lang="ja">${jp(q.before)}${(missed ? q.parts : order.map(i => q.parts[i])).map(jp).join('')}${jp(q.after)}</div>
        <b>${rule(q.rule.structure)}</b>
        <p>${rule(q.rule.explanation)}</p>
      </div>` : '';
      body.innerHTML = `
        <div class="so-nav quiz-top-bar">
          <button class="quiz-palette-toggle-btn" data-action="prev" aria-label="Câu trước" ${progress.at === 0 ? 'disabled' : ''}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>
          </button>
          <select aria-label="Chọn câu">${items.map(choice).join('')}</select>
          <button class="quiz-palette-toggle-btn" data-action="palette" aria-controls="so-palette" aria-expanded="false" aria-label="Bảng câu hỏi" title="Bảng câu hỏi">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></svg>
          </button>
          <button class="so-review" data-action="review" ${wrong().length ? '' : 'disabled'}>Câu sai (${wrong().length})</button>
        </div>
        <div id="so-palette" class="quiz-palette-container" hidden></div>
        <div class="quiz-wrapper">
          <div class="quiz-card">
            <div class="quiz-question-title">
              <div class="quiz-q-content">
                <span class="quiz-q-badge">Câu ${progress.at + 1}</span>
                ${q.scene ? '<span class="so-scene">' + escape(q.scene) + '</span>' : ''}
                <h3 class="quiz-q-text so-prompt" tabindex="-1">${escape(q.vi)}</h3>
              </div>
            </div>
            <div>
              <div class="so-caption"><span>Câu của bạn</span><span>${order.length}/${q.parts.length} cụm</span></div>
              <div class="so-answer" role="group" aria-label="Câu của bạn" lang="ja">
                ${fixed(q.before)}${order.map(i => tile(i, true)).join('')}${full ? '' : '<span class="so-gap" aria-hidden="true"></span>'}${fixed(q.after)}
              </div>
            </div>
            ${checked ? feedback : `
              <div class="so-note" role="status">${tip || 'Chạm hoặc kéo để ghép. Chạm lại để bỏ một cụm.'}</div>
              <div class="so-pool" role="group" aria-label="Cụm từ cho sẵn">
                ${remaining.map(i => tile(i, false)).join('') || '<span>Đã dùng hết các cụm từ</span>'}
              </div>
              <div class="so-tools">
                <button data-action="hint" ${full ? 'disabled' : ''}>Gợi ý</button>
                <button data-action="clear" ${order.length ? '' : 'disabled'}>Xếp lại</button>
              </div>`}
            <div class="so-footer">
              ${checked && missed ? '<button data-action="retry">Thử lại</button>' : '<button data-action="skip">Câu sau</button>'}
              ${checked ? `<button class="so-primary" data-action="next">${unsolved().length ? 'Làm tiếp' : 'Xem kết quả'}</button>`
                : `<button class="so-primary" data-action="check" ${full ? '' : 'disabled'}>Kiểm tra</button>`}
            </div>
          </div>
        </div>`;
      save(progress);
    }

    const redo = body.closest('.so-practice').querySelector('.btn-redo');
    redo.onclick = actions.reset;
    redo.disabled = false;
    body.onchange = e => { if (e.target.matches('select')) go(Number(e.target.value)); };
    function toggle(i) {
      const { order } = state();
      edit(order.includes(i) ? order.filter(id => id !== i) : [...order, i]);
    }

    body.onclick = e => {
      const button = e.target.closest('button');
      if (!button || button.disabled) return;
      if (button.dataset.question != null) return go(Number(button.dataset.question));
      if (button.dataset.action) return actions[button.dataset.action]();
      if (button.dataset.piece == null || state().checked) return;
      toggle(Number(button.dataset.piece));
      if (e.detail === 0) {
        const target = body.querySelector('.so-pool button') || body.querySelector('[data-action="check"]');
        target.focus();
      }
    };
    enableDrag(body, () => state().order, edit, toggle);
    go(progress.at);
  }

  function enableDrag(body, getOrder, edit, toggle) {
    let drag;
    // Touch browsers can suppress the first click after a drag. Handle each touch
    // once at touchend, leaving native click intact for mouse and keyboard.
    let touchAction;
    body.addEventListener('pointerup', e => {
      if (e.pointerType !== 'touch' || !e.isPrimary) return;
      const button = e.target.closest('button:enabled:not([data-piece])');
      if (button && button.contains(document.elementFromPoint(e.clientX, e.clientY))) {
        touchAction = { tile: button, apply: () => button.click() };
      }
    });
    body.addEventListener('touchend', e => {
      if (!touchAction || !touchAction.tile.contains(e.target)) return;
      if (e.cancelable) e.preventDefault();
      touchAction.apply();
      touchAction = null;
    }, { passive: false });
    function targetAt(e) {
      return document.elementFromPoint(e.clientX, e.clientY)?.closest('.so-answer,.so-pool');
    }
    body.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      touchAction = null;
      const tile = e.target.closest('[data-piece]:enabled');
      if (!tile) return;
      drag = { tile, id: e.pointerId, x: e.clientX, y: e.clientY };
      tile.setPointerCapture(e.pointerId);
    };
    body.onpointermove = e => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 7) return;
      drag.moved = true;
      drag.tile.classList.add('so-dragging');
      drag.tile.style.transform = `translate(${dx}px, ${dy}px)`;
      const target = targetAt(e);
      for (const box of body.querySelectorAll('.so-answer,.so-pool')) {
        box.classList.toggle('so-drop', target === box);
      }
    };
    function end(e) {
      if (!drag || drag.id !== e.pointerId) return;
      const { tile, moved } = drag;
      drag = null;
      if (!moved) {
        if (e.type === 'pointerup' && e.pointerType === 'touch') {
          touchAction = { tile, apply: () => toggle(Number(tile.dataset.piece)) };
        }
        return;
      }
      // Hit-test while the dragged tile still ignores pointer events.
      const target = e.type === 'pointerup' ? targetAt(e) : null;
      tile.classList.remove('so-dragging');
      tile.style.transform = '';
      body.querySelector('.so-drop')?.classList.remove('so-drop');
      if (e.type !== 'pointerup') return;
      const commit = order => {
        if (e.pointerType === 'touch') touchAction = { tile, apply: () => edit(order) };
        else edit(order);
      };
      const id = Number(tile.dataset.piece);
      const order = getOrder().filter(i => i !== id);
      if (!target) return commit(getOrder());
      if (target.matches('.so-answer')) {
        const others = Array.from(target.querySelectorAll('[data-piece]')).filter(t => t !== tile);
        const index = others.findIndex(t => {
          const r = t.getBoundingClientRect();
          return e.clientY < r.top || (e.clientY <= r.bottom && e.clientX < r.left + r.width / 2);
        });
        order.splice(index < 0 ? order.length : index, 0, id);
      }
      commit(order);
    }
    body.onpointerup = body.onpointercancel = body.onlostpointercapture = end;
  }

  root.NavigationEngine.registerModule({
    id: 'sap-xep-cau', title: 'Sắp xếp câu', scrollBehavior: 'top',
    sidebarGroup: { id: 'group-sentence-order', title: 'Sắp Xếp Câu', order: 35 },
    routePattern: /^sap-xep-cau(?:-(?:[1-9]|[1-4]\d|50))?$/,
    extractNumber: lessonNumber,
    sidebarItems: titles.map((_, index) => ({
      id: 'sap-xep-cau-' + (index + 1), label: lessonLabel(index + 1), sub: SIZE + ' Câu'
    })),
    render: renderLesson
  });
})(typeof window !== 'undefined' ? window : globalThis);

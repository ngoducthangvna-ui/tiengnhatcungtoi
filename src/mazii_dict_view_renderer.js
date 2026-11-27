/**
 * MAZII DICTIONARY STUDIO & HANDWRITING RECOGNITION VIEW RENDERER
 * src/mazii_dict_view_renderer.js
 * --------------------------------------------------------------------------
 * Extracted View Renderer for the Japanese-Vietnamese Dictionary Studio:
 *  - Dual-source lookup (Mazii API + local dictionary index across Minna/Kanji/Radicals/RefHub)
 *  - High-DPI Canvas Handwriting Pad + Google InputTools recognition
 *  - History chips, Tab switcher & Safe XSS-resistant compact result cards
 */
(function(root) {
  'use strict';

  const maziiCache = new Map();
  let maziiCurrentTab = 'word';
  let maziiCurrentQuery = '';
  let maziiIsHwOpen = false;

  let hwStrokes = [];
  let hwCurrentStroke = null;
  let hwIsDrawing = false;
  let hwCanvas = null;
  let hwCtx = null;
  let hwDpr = 1;
  let hwTimer = null;
  let hwStartTime = 0;
  let activeSearchSeq = 0;
  let hwPanelTimer = null;
  let hwInitTimer = null;
  let openMaziiTimer = null;

  function cancelPendingTimers() {
    activeSearchSeq++;
    if (hwTimer) {
      clearTimeout(hwTimer);
      hwTimer = null;
    }
    if (hwPanelTimer) {
      clearTimeout(hwPanelTimer);
      hwPanelTimer = null;
    }
    if (hwInitTimer) {
      clearTimeout(hwInitTimer);
      hwInitTimer = null;
    }
    if (openMaziiTimer) {
      clearTimeout(openMaziiTimer);
      openMaziiTimer = null;
    }
  }

  function getDeps(deps) {
    return deps || root || {};
  }

  function escapeStr(s) {
    if (typeof root.escapeHtml === 'function') return root.escapeHtml(s);
    if (root.StorageEngine && typeof root.StorageEngine.escapeHtml === 'function') {
      return root.StorageEngine.escapeHtml(s);
    }
    if (s === null || s === undefined) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function safeTrim(val) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val.trim();
    if (Array.isArray(val)) return val.map(x => safeTrim(x)).filter(Boolean).join(' ');
    if (typeof val === 'number') return String(val);
    if (typeof val === 'object') {
      return safeTrim(val.mean || val.text || val.value || val.kanji || val.kana || '');
    }
    return String(val).trim();
  }

  function safeKind(kind) {
    if (!kind) return '';
    if (typeof kind === 'string') return kind.toUpperCase();
    if (Array.isArray(kind)) return kind.map(k => safeTrim(k)).filter(Boolean).join(', ').toUpperCase();
    return String(kind).toUpperCase();
  }

  function stripRuby(html) {
    if (typeof root.stripRubyText === 'function') return root.stripRubyText(html);
    if (!html) return '';
    return String(html).replace(/<rt>.*?<\/rt>/g, '').replace(/<[^>]+>/g, '').trim();
  }

  function removeTones(str) {
    if (typeof root.removeVietnameseTones === 'function') return root.removeVietnameseTones(str);
    if (!str) return '';
    return String(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  }

  function scoreMatch(text, query, textNoTone, queryNoTone, hasTone) {
    if (typeof root.scoreDictMatch === 'function') {
      return root.scoreDictMatch(text, query, textNoTone, queryNoTone, hasTone);
    }
    if (!text) return 0;
    const t = String(text).toLowerCase();
    if (t === query) return 200;
    if (!hasTone && textNoTone === queryNoTone) return 150;
    if (t.startsWith(query)) return 120;
    if (!hasTone && textNoTone.startsWith(queryNoTone)) return 100;
    if (t.includes(query)) return 50;
    if (!hasTone && queryNoTone && textNoTone.includes(queryNoTone)) return 30;
    return 0;
  }

  function hasKanji(str) {
    if (typeof root.hasKanjiCharacter === 'function') return root.hasKanjiCharacter(str);
    return /[\u4e00-\u9faf]/.test(String(str || ''));
  }

  function getIcons(deps) {
    return (deps && deps.APP_ICONS) || root.APP_ICONS || {};
  }

  function getSpeakerHtml(deps) {
    return (deps && deps.SPEAKER_ICON_HTML) || root.SPEAKER_ICON_HTML || '🔊';
  }

  async function fetchMaziiSearch(query, type = 'word') {
    if (typeof root.DictionaryEngine !== 'undefined' && typeof root.DictionaryEngine.fetchMaziiSearch === 'function') {
      return root.DictionaryEngine.fetchMaziiSearch(query, type);
    }
    if (!query || !query.trim()) return null;
    const q = query.trim();
    const cacheKey = `${type}_${q}`;
    if (maziiCache.has(cacheKey)) return maziiCache.get(cacheKey);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    try {
      const res = await fetch('https://mazii.net/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ dict: 'javi', type, query: q, page: 1 }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (type === 'word' && (!data.data || data.data.length === 0) && typeof root.romajiToHiragana === 'function') {
        const kanaQ = root.romajiToHiragana(q);
        if (kanaQ && kanaQ !== q) {
          try {
            const fallbackRes = await fetch('https://mazii.net/api/search', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify({ dict: 'javi', type, query: kanaQ, page: 1 })
            });
            if (fallbackRes.ok) {
              const fallbackData = await fallbackRes.json();
              if (fallbackData.data && fallbackData.data.length > 0) {
                maziiCache.set(cacheKey, fallbackData);
                return fallbackData;
              }
            }
          } catch (_e) {}
        }
      }

      maziiCache.set(cacheKey, data);
      return data;
    } catch (err) {
      clearTimeout(timeoutId);
      console.warn('[MaziiAPI] Lỗi tra cứu trực tuyến:', err);
      throw err;
    }
  }

  function getMaziiHistory() {
    try {
      const raw = typeof root.safeGetStorage === 'function'
        ? root.safeGetStorage('minna_mazii_history')
        : (typeof localStorage !== 'undefined' ? localStorage.getItem('minna_mazii_history') : null);
      return raw ? JSON.parse(raw) : [];
    } catch (_e) {
      return [];
    }
  }

  function saveMaziiHistory(query, type) {
    if (!query) return;
    try {
      let list = getMaziiHistory();
      list = list.filter(item => item && (String(item.query || '').toLowerCase() !== query.toLowerCase() || item.type !== type));
      list.unshift({ query, type, time: Date.now() });
      if (list.length > 15) list = list.slice(0, 15);
      const json = JSON.stringify(list);
      if (typeof root.safeSetStorage === 'function') root.safeSetStorage('minna_mazii_history', json);
      else if (typeof localStorage !== 'undefined') localStorage.setItem('minna_mazii_history', json);
    } catch (_e) {}
  }

  function getCanvasPoint(e) {
    const rect = hwCanvas.getBoundingClientRect();
    return {
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top)
    };
  }

  function getThemeStrokeColor() {
    const isDark = typeof document !== 'undefined' && document.documentElement && document.documentElement.getAttribute('data-theme') === 'dark';
    return isDark ? '#f1f5f9' : '#1e293b';
  }

  function drawHandwritingGrid() {
    if (!hwCtx || !hwCanvas) return;
    const w = hwCanvas.width / hwDpr;
    const h = hwCanvas.height / hwDpr;

    hwCtx.save();
    hwCtx.scale(hwDpr, hwDpr);
    hwCtx.clearRect(0, 0, w, h);

    hwCtx.strokeStyle = 'rgba(224, 82, 68, 0.22)';
    hwCtx.lineWidth = 1;
    hwCtx.setLineDash([5, 5]);
    hwCtx.beginPath();
    hwCtx.moveTo(0, h / 2);
    hwCtx.lineTo(w, h / 2);
    hwCtx.moveTo(w / 2, 0);
    hwCtx.lineTo(w / 2, h);
    hwCtx.stroke();
    hwCtx.setLineDash([]);
    hwCtx.restore();
  }

  function redrawHandwritingCanvas() {
    if (!hwCtx || !hwCanvas) return;
    drawHandwritingGrid();

    const strokeColor = getThemeStrokeColor();
    hwCtx.save();
    hwCtx.scale(hwDpr, hwDpr);
    hwCtx.lineCap = 'round';
    hwCtx.lineJoin = 'round';
    hwCtx.lineWidth = 4;
    hwCtx.strokeStyle = strokeColor;

    for (const stroke of hwStrokes) {
      const xs = stroke[0];
      const ys = stroke[1];
      if (!xs || xs.length === 0) continue;
      hwCtx.beginPath();
      hwCtx.moveTo(xs[0], ys[0]);
      for (let i = 1; i < xs.length; i++) {
        hwCtx.lineTo(xs[i], ys[i]);
      }
      hwCtx.stroke();
    }
    hwCtx.restore();
  }

  function initHandwritingPad() {
    if (typeof document === 'undefined') return;
    hwCanvas = document.getElementById('mazii-canvas');
    if (!hwCanvas) return;

    hwCtx = hwCanvas.getContext('2d');
    hwDpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;

    const rect = hwCanvas.getBoundingClientRect();
    const parentWidth = hwCanvas.parentElement ? hwCanvas.parentElement.clientWidth : 0;
    const cssWidth = Math.round(rect.width || parentWidth || 340);
    const cssHeight = Math.round(rect.height || 360);
    hwCanvas.width = Math.round(cssWidth * hwDpr);
    hwCanvas.height = Math.round(cssHeight * hwDpr);

    drawHandwritingGrid();

    if (typeof window !== 'undefined' && !window.__maziiPadResizeBound && window.addEventListener) {
      window.__maziiPadResizeBound = true;
      window.addEventListener('resize', () => {
        if (maziiIsHwOpen && hwCanvas) {
          initHandwritingPad();
          redrawHandwritingCanvas();
        }
      });
    }

    hwCanvas.onpointerdown = (e) => {
      e.preventDefault();
      hwIsDrawing = true;
      try { hwCanvas.setPointerCapture(e.pointerId); } catch (_err) {}

      const pt = getCanvasPoint(e);
      hwStartTime = Date.now();
      hwCurrentStroke = [[pt.x], [pt.y], [0]];

      hwCtx.save();
      hwCtx.scale(hwDpr, hwDpr);
      hwCtx.beginPath();
      hwCtx.lineCap = 'round';
      hwCtx.lineJoin = 'round';
      hwCtx.lineWidth = 4;
      hwCtx.strokeStyle = getThemeStrokeColor();
      hwCtx.moveTo(pt.x, pt.y);
    };

    hwCanvas.onpointermove = (e) => {
      if (!hwIsDrawing || !hwCurrentStroke) return;
      e.preventDefault();
      const pt = getCanvasPoint(e);
      const dt = Date.now() - hwStartTime;
      hwCurrentStroke[0].push(pt.x);
      hwCurrentStroke[1].push(pt.y);
      hwCurrentStroke[2].push(dt);
      hwCtx.lineTo(pt.x, pt.y);
      hwCtx.stroke();
    };

    const endDrawing = () => {
      if (!hwIsDrawing) return;
      hwIsDrawing = false;
      hwCtx.restore();

      if (hwCurrentStroke && hwCurrentStroke[0].length > 0) {
        hwStrokes.push(hwCurrentStroke);
        hwCurrentStroke = null;
        redrawHandwritingCanvas();

        clearTimeout(hwTimer);
        hwTimer = setTimeout(() => {
          recognizeHandwritingStrokes();
        }, 550);
      }
    };

    hwCanvas.onpointerup = endDrawing;
    hwCanvas.onpointercancel = endDrawing;
  }

  function undoHandwritingStroke() {
    if (hwStrokes.length === 0) return;
    hwStrokes.pop();
    redrawHandwritingCanvas();
    if (hwStrokes.length > 0) {
      recognizeHandwritingStrokes();
    } else {
      renderCandidates([]);
    }
  }

  function clearHandwritingCanvas() {
    hwStrokes = [];
    hwCurrentStroke = null;
    clearTimeout(hwTimer);
    drawHandwritingGrid();
    renderCandidates([]);
  }

  function getCanvasImageBase64() {
    if (!hwCanvas || hwStrokes.length === 0 || typeof document === 'undefined') return null;
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = hwCanvas.width || 300;
    tempCanvas.height = hwCanvas.height || 280;
    const tempCtx = tempCanvas.getContext('2d');

    tempCtx.fillStyle = '#ffffff';
    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    tempCtx.lineCap = 'round';
    tempCtx.lineJoin = 'round';
    tempCtx.lineWidth = Math.round(6 * hwDpr);
    tempCtx.strokeStyle = '#000000';

    for (const stroke of hwStrokes) {
      const xs = stroke[0];
      const ys = stroke[1];
      if (!xs || xs.length === 0) continue;
      tempCtx.beginPath();
      tempCtx.moveTo(xs[0] * hwDpr, ys[0] * hwDpr);
      for (let i = 1; i < xs.length; i++) {
        tempCtx.lineTo(xs[i] * hwDpr, ys[i] * hwDpr);
      }
      tempCtx.stroke();
    }

    const dataUrl = tempCanvas.toDataURL('image/png');
    return dataUrl.replace(/^data:image\/png;base64,/, '');
  }

  async function recognizeHandwritingStrokes(deps = null) {
    const d = getDeps(deps);
    const icons = getIcons(d);
    if (hwStrokes.length === 0) {
      if (typeof d.showToast === 'function') d.showToast('Vui lòng vẽ chữ lên bảng vẽ trước');
      return;
    }

    const listEl = typeof document !== 'undefined' ? document.getElementById('mazii-candidates-list') : null;
    if (listEl) {
      listEl.innerHTML = `
        <span class="mazii-candidate-item empty-hint" style="color:#6366f1;display:inline-flex;align-items:center;gap:6px;">
          <span class="mazii-spinner-small"></span>
          <span style="display:inline-flex;align-items:center;gap:6px;">${icons.robot} <span>AI đang nhận diện nét vẽ...</span></span>
        </span>
      `;
    }

    if (typeof root.DictionaryEngine !== 'undefined' && typeof root.DictionaryEngine.recognizeHandwriting === 'function') {
      try {
        const candidates = await root.DictionaryEngine.recognizeHandwriting(hwStrokes, {
          width: hwCanvas ? hwCanvas.width : 300,
          height: hwCanvas ? hwCanvas.height : 320,
          dpr: hwDpr || 1
        });
        if (Array.isArray(candidates) && candidates.length > 0) {
          renderCandidates(candidates);
          return;
        }
      } catch (e) {
        console.warn('[Handwriting] Lỗi nhận diện qua DictionaryEngine:', e);
      }
    }

    const payload = {
      app_version: 0.4,
      api_level: '537.36',
      device: '537.36',
      input_type: '0',
      options: 'enable_pre_space',
      requests: [{
        writing_guide: {
          writing_area_width: Math.round(hwCanvas ? hwCanvas.width / hwDpr : 300),
          writing_area_height: Math.round(hwCanvas ? hwCanvas.height / hwDpr : 320)
        },
        pre_context: '',
        max_num_results: 12,
        max_completions: 0,
        language: 'ja',
        ink: hwStrokes
      }]
    };

    const endpoints = [
      'https://inputtools.google.com/request?ime=handwriting&app=mobilesearch&cs=1&oe=UTF-8',
      'https://www.google.com/inputtools/request?ime=handwriting&app=mobilesearch&cs=1&oe=UTF-8'
    ];

    let candidates = [];
    let lastError = null;

    for (const url of endpoints) {
      let timeoutId = null;
      try {
        const controller = new AbortController();
        timeoutId = setTimeout(() => controller.abort(), 4000);
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data && data[0] === 'SUCCESS' && data[1] && data[1][0] && data[1][0][1]) {
          candidates = data[1][0][1];
          if (Array.isArray(candidates) && candidates.length > 0) break;
        }
      } catch (err) {
        lastError = err;
        console.warn('[Handwriting AI] Endpoint ' + url + ' thất bại:', err);
      } finally {
        if (timeoutId) clearTimeout(timeoutId);
      }
    }

    if (candidates.length > 0) {
      renderCandidates(candidates);
      return;
    }

    if (listEl) {
      listEl.innerHTML = `
        <span class="mazii-candidate-item empty-hint" style="color:#ef4444;display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span>Không thể kết nối máy chủ AI (${escapeStr(lastError ? lastError.message : 'Lỗi mạng')}).</span>
          <button type="button" class="mazii-hw-btn btn-hw-ai" style="min-height:36px;font-size:12.5px;padding:4px 12px;" onclick="recognizeHandwritingStrokes()">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icons.refresh} <span>Thử lại</span></span>
          </button>
        </span>
      `;
    }
  }

  function backspaceSearchChar(deps = null) {
    if (typeof document === 'undefined') return;
    const d = getDeps(deps);
    const icons = getIcons(d);
    const input = document.getElementById('mazii-search-input');
    if (input && input.value) {
      input.value = input.value.slice(0, -1);
      if (input.value.trim()) {
        executeMaziiSearch(input.value, d);
      } else {
        const resultsBox = document.getElementById('mazii-results-container');
        if (resultsBox) {
          resultsBox.innerHTML = `
            <div class="mazii-empty-state">
              <span class="mazii-empty-icon">${icons.book}</span>
              <div class="mazii-empty-title">Tra từ điển Nhật - Việt</div>
              <p class="mazii-empty-desc">Nhập từ vựng, kanji bằng Romaji/Hiragana hoặc vẽ tay chữ Hán</p>
            </div>
          `;
        }
      }
    }
  }

  function renderCandidates(candidates) {
    if (typeof document === 'undefined') return;
    const listEl = document.getElementById('mazii-candidates-list');
    if (!listEl) return;

    if (!candidates || candidates.length === 0) {
      listEl.innerHTML = '<span class="mazii-candidate-item empty-hint">Vẽ chữ vào ô phía trên để nhận diện chữ Hán &amp; Từ mới</span>';
      return;
    }

    listEl.innerHTML = candidates.map(char => `
      <button type="button" class="mazii-candidate-item" data-char="${escapeStr(char)}" title="Chọn chữ ${escapeStr(char)}">
        ${escapeStr(char)}
      </button>
    `).join('');

    listEl.querySelectorAll('.mazii-candidate-item').forEach(btn => {
      btn.onclick = () => {
        const char = btn.getAttribute('data-char');
        if (!char) return;
        const input = document.getElementById('mazii-search-input');
        if (input) {
          input.value = (input.value ? input.value + char : char);
          input.focus();
          if (/^[\u4e00-\u9faf]$/.test(char) && maziiCurrentTab === 'grammar') {
            switchMaziiTab('kanji', true);
          }
          executeMaziiSearch(input.value);
        }
      };
    });
  }

  function searchInternalDictionary(q, type = 'word', deps = null) {
    if (!q || typeof q !== 'string') return { status: 200, data: [], isInternal: true };
    const d = getDeps(deps);
    const ctx = typeof root.getMasterSearchContext === 'function' ? root.getMasterSearchContext(q) : null;
    if (!ctx || !ctx.effectiveRaw) return { status: 200, data: [], isInternal: true };

    const query = ctx.effectiveRaw;
    const { queryLower, queryNoTone, hasTone, phonetics, deinflected } = ctx;
    const hiraQ = (phonetics && phonetics.hira) || '';
    const kataQ = (phonetics && phonetics.kata) || '';
    const kataLongQ = (phonetics && phonetics.kataLong) || '';
    const rootSet = new Set((deinflected || []).map(x => x.root));
    const rootLabelMap = new Map((deinflected || []).map(x => [x.root, x.formLabel]));
    const candidates = [];
    const seen = new Set();

    const lList = (Array.isArray(d.lessonsData) ? d.lessonsData : null) || (Array.isArray(root.lessonsData) ? root.lessonsData : []);
    const klList = (Array.isArray(d.kanjiLessonsData) ? d.kanjiLessonsData : null) || (Array.isArray(root.kanjiLessonsData) ? root.kanjiLessonsData : []);
    const radList = (Array.isArray(d.radicalsData) ? d.radicalsData : null) || (Array.isArray(root.radicalsData) ? root.radicalsData : []);

    if (type === 'word') {
      const evaluateWord = (word, phonetic, han, meaning, pos) => {
        if (!word) return;
        const w = safeTrim(word);
        const p = safeTrim(phonetic);
        const h = safeTrim(han);
        const m = safeTrim(meaning);

        const wLower = w.toLowerCase();
        const pLower = p.toLowerCase();
        const hLower = h.toLowerCase();
        const mLower = m.toLowerCase();

        const wNT = removeTones(w);
        const pNT = removeTones(p);
        const hNT = removeTones(h);
        const mNT = removeTones(m);

        let sWord = scoreMatch(wLower, queryLower, wNT, queryNoTone, hasTone);
        let sPhonetic = scoreMatch(pLower, queryLower, pNT, queryNoTone, hasTone);
        const sHan = scoreMatch(hLower, queryLower, hNT, queryNoTone, hasTone);
        const sMean = scoreMatch(mLower, queryLower, mNT, queryNoTone, hasTone);

        if (hiraQ && hiraQ !== queryLower) {
          sPhonetic = Math.max(sPhonetic, scoreMatch(pLower, hiraQ, pLower, hiraQ, true));
          sWord = Math.max(sWord, scoreMatch(wLower, hiraQ, wLower, hiraQ, true));
        }
        if (kataQ && kataQ !== queryLower) {
          sWord = Math.max(sWord, scoreMatch(wLower, kataQ, wLower, kataQ, true));
          sPhonetic = Math.max(sPhonetic, scoreMatch(pLower, kataQ, pLower, kataQ, true));
        }
        if (kataLongQ && kataLongQ !== kataQ) {
          sWord = Math.max(sWord, scoreMatch(wLower, kataLongQ, wLower, kataLongQ, true));
        }

        let deinflectNote = '';
        if (rootSet.has(wLower) || rootSet.has(pLower)) {
          sWord = Math.max(sWord, 185);
          deinflectNote = rootLabelMap.get(wLower) || rootLabelMap.get(pLower) || '';
        }

        const bestScore = Math.max(sWord * 1.5, sPhonetic * 1.4, sHan * 1.3, sMean);
        if (bestScore >= 30 && !seen.has(w)) {
          seen.add(w);
          candidates.push({
            score: bestScore,
            item: {
              word: w,
              phonetic: p || '',
              han: h || '',
              deinflectNote,
              means: [{ kind: pos || 'Từ vựng', mean: m || '' }]
            }
          });
        }
      };

      for (const l of lList) {
        if (!l.vocabulary) continue;
        for (const v of l.vocabulary) {
          const rawW = stripRuby(v.kanji) || v.hiragana;
          evaluateWord(rawW, v.hiragana, '', v.meaning, v.type);
        }
      }

      for (const kl of klList) {
        if (!kl.items) continue;
        for (const it of kl.items) {
          evaluateWord(it.word || it.kanji, it.reading, it.hanViet, it.meaning, it.type);
        }
      }

      const refHub = root.REFERENCE_HUB_DATA || null;
      if (refHub) {
        for (const vb of (refHub.verbBank || [])) {
          evaluateWord(vb.kanji, vb.reading, '', vb.meaning, `Động từ Nhóm ${vb.group || 1}`);
        }
        for (const ab of (refHub.adjectiveBank || [])) {
          evaluateWord(ab.kanji, ab.reading, '', ab.meaning, `Tính từ đuôi ${String(ab.type || 'i').toUpperCase()}`);
        }
      }

      if (typeof root.SEARCH_INDEX !== 'undefined' && Array.isArray(root.SEARCH_INDEX)) {
        const loadedLessonIds = new Set(lList.map(l => l.id));
        for (const [idxType, lessonId, text1, text2, meaning] of root.SEARCH_INDEX) {
          if (idxType === 'v' && !loadedLessonIds.has(lessonId)) {
            evaluateWord(text1 || text2, text2, '', meaning, 'Từ vựng');
          }
        }
      }

      candidates.sort((a, b) => b.score - a.score);
      const topScore = candidates.length > 0 ? candidates[0].score : 0;
      return { status: 200, data: candidates.slice(0, 20).map(c => c.item), topScore, deinflected, isInternal: true };
    }

    if (type === 'kanji') {
      for (const kl of klList) {
        if (!kl.items) continue;
        for (const it of kl.items) {
          const w = safeTrim(it.word || it.kanji || '');
          const han = safeTrim(it.hanViet || '');
          const mean = safeTrim(it.meaning || '');
          const hanNT = removeTones(han);
          const meanNT = removeTones(mean);

          const isExactChar = (w === query || (Array.isArray(it.kanjis) && it.kanjis.includes(query)));
          const sChar = isExactChar ? 300 : 0;
          const sHan = scoreMatch(han.toLowerCase(), queryLower, hanNT, queryNoTone, hasTone);
          const sMean = scoreMatch(mean.toLowerCase(), queryLower, meanNT, queryNoTone, hasTone);
          const score = Math.max(sChar, sHan * 1.3, sMean);

          if (score >= 30) {
            const char = it.kanji || (Array.isArray(it.kanjis) && it.kanjis[0]) || w;
            if (!seen.has(char)) {
              seen.add(char);
              candidates.push({
                score,
                item: {
                  kanji: char,
                  mean: han || '',
                  on: safeTrim(it.reading),
                  kun: '',
                  stroke_count: it.kanjiCount || '',
                  level: kl.level || 'Minna N5'
                }
              });
            }
          }
        }
      }

      for (const grp of radList) {
        if (!grp.items) continue;
        for (const rad of grp.items) {
          const ch = safeTrim(rad.character);
          const name = safeTrim(rad.name);
          const mean = safeTrim(rad.meaning);
          const nameNT = removeTones(name);
          const meanNT = removeTones(mean);

          const sChar = (ch === query) ? 350 : 0;
          const sName = scoreMatch(name.toLowerCase(), queryLower, nameNT, queryNoTone, hasTone);
          const sMean = scoreMatch(mean.toLowerCase(), queryLower, meanNT, queryNoTone, hasTone);
          const score = Math.max(sChar, sName * 1.3, sMean);

          if (score >= 30 && !seen.has(ch)) {
            seen.add(ch);
            candidates.push({
              score,
              item: {
                kanji: ch,
                mean: name || '',
                on: '',
                kun: '',
                stroke_count: rad.strokeCount || grp.strokeCount || '',
                level: 'Bộ thủ'
              }
            });
          }
        }
      }

      candidates.sort((a, b) => b.score - a.score);
      const results = candidates.slice(0, 15).map(c => c.item);
      return { status: 200, results, data: results, isInternal: true };
    }

    if (type === 'grammar') {
      for (const l of lList) {
        if (!l.grammar) continue;
        for (const g of l.grammar) {
          const struct = safeTrim(g.structure);
          const exp = safeTrim(g.explanation);
          const structNT = removeTones(struct);
          const expNT = removeTones(exp);

          const sStruct = scoreMatch(struct.toLowerCase(), queryLower, structNT, queryNoTone, hasTone);
          const sExp = scoreMatch(exp.toLowerCase(), queryLower, expNT, queryNoTone, hasTone);
          const score = Math.max(sStruct * 1.5, sExp);

          if (score >= 30 && !seen.has(struct)) {
            seen.add(struct);
            candidates.push({
              score,
              item: {
                title: struct,
                level: l.level || 'Minna',
                mean: exp
              }
            });
          }
        }
      }

      candidates.sort((a, b) => b.score - a.score);
      const results = candidates.slice(0, 15).map(c => c.item);
      return { status: 200, results, data: results, isInternal: true };
    }

    return { status: 200, data: [], isInternal: true };
  }

  function formatWordCompactCard(w, query, deps = null) {
    const speakerIcon = getSpeakerHtml(deps);
    const wordText = safeTrim(w.word || query);
    let phonetic = safeTrim(w.phonetic).split(/\s+/)[0] || '';
    if (!phonetic && Array.isArray(w.pronunciation) && w.pronunciation[0]) {
      phonetic = safeTrim(w.pronunciation[0].kana);
    }
    const han = safeTrim(w.han);
    const rawMeans = Array.isArray(w.means) ? w.means : [];

    const uniqueMeans = [];
    const seen = new Set();
    for (const m of rawMeans) {
      if (!m) continue;
      const kind = safeKind(m.kind);
      const mean = safeTrim(typeof m === 'object' ? (m.mean || m.value) : m);
      if (mean && !seen.has(mean.toLowerCase())) {
        seen.add(mean.toLowerCase());
        uniqueMeans.push({ kind, mean });
        if (uniqueMeans.length >= 2) break;
      }
    }

    if (uniqueMeans.length === 0 && w.short_mean) {
      uniqueMeans.push({ kind: '', mean: safeTrim(w.short_mean) });
    }
    if (uniqueMeans.length === 0) {
      uniqueMeans.push({ kind: '', mean: 'Chưa có định nghĩa' });
    }

    const meansHtml = uniqueMeans.map(m => `
      <div class="dict-meaning-block">
        ${m.kind ? `<div class="dict-pos">${escapeStr(m.kind)}</div>` : ''}
        <div class="dict-mean-text">${escapeStr(m.mean)}</div>
      </div>
    `).join('');

    return `
      <div class="dict-compact-card">
        <div class="dict-card-header">
          <div class="dict-card-main-info">
            <span class="dict-word">${escapeStr(wordText)}</span>
            ${phonetic ? `<span class="dict-phonetic">${escapeStr(phonetic)}</span>` : ''}
            ${han ? `<span class="dict-hanviet">${escapeStr(han)}</span>` : ''}
          </div>
          <button type="button" class="dict-audio-btn" data-speak="${escapeStr(wordText)}" onclick="speakMaziiAudio(this.getAttribute('data-speak'), this, event)" title="Nghe phát âm chuẩn website">
            ${speakerIcon}
          </button>
        </div>

        <div class="dict-means-container">
          ${meansHtml}
        </div>
      </div>
    `;
  }

  function formatKanjiCompactCard(k, _query, deps = null) {
    if (!k || typeof k !== 'object') return '';
    const char = safeTrim(k.kanji || k.word || '');
    if (!char || !hasKanji(char)) return '';

    const speakerIcon = getSpeakerHtml(deps);
    const han = safeTrim(k.mean || '');
    const on = safeTrim(k.on).split(/\s+/).slice(0, 2).join(' ');
    const kun = safeTrim(k.kun).split(/\s+/).slice(0, 2).join(' ');
    const reading = [on, kun].filter(Boolean).join(' • ');
    const strokes = k.stroke_count ? `${safeTrim(k.stroke_count)} Nét` : '';
    const levelVal = Array.isArray(k.level) ? k.level[0] : k.level;
    const level = safeTrim(levelVal);
    const detailInfo = [strokes, level].filter(Boolean).join(' | ');

    return `
      <div class="dict-compact-card">
        <div class="dict-card-header">
          <div class="dict-card-main-info">
            <span class="dict-word">${escapeStr(char)}</span>
            ${reading ? `<span class="dict-phonetic">${escapeStr(reading)}</span>` : ''}
            ${han ? `<span class="dict-hanviet">${escapeStr(han)}</span>` : ''}
          </div>
          <button type="button" class="dict-audio-btn" data-speak="${escapeStr(char)}" onclick="speakMaziiAudio(this.getAttribute('data-speak'), this, event)" title="Nghe phát âm chuẩn website">
            ${speakerIcon}
          </button>
        </div>

        <div class="dict-means-container">
          <div class="dict-meaning-block">
            ${detailInfo ? `<div class="dict-pos">${escapeStr(detailInfo.toUpperCase())}</div>` : ''}
            <div class="dict-mean-text">${escapeStr(han || 'Chữ Hán')} (Âm On: ${escapeStr(on || '—')} / Âm Kun: ${escapeStr(kun || '—')})</div>
          </div>
        </div>
      </div>
    `;
  }

  function formatTranslationCard(trans, deps = null) {
    if (!trans || !trans.translated) return '';
    const d = getDeps(deps);
    const icons = getIcons(d);
    const speakerIcon = getSpeakerHtml(d);
    const isJapaneseTarget = trans.targetLang === 'ja';
    const isCurated = trans.source === 'phrasebook';
    const speakText = isJapaneseTarget ? trans.translated : (trans.ja || trans.kana || trans.original || trans.translated);
    const langLabel = isJapaneseTarget ? 'Việt ➔ Nhật' : 'Nhật ➔ Việt';
    const sectionLabel = isCurated ? `Dịch chuẩn ngữ cảnh (${langLabel})` : `Dịch tự động (${langLabel})`;
    const subReading = [
      trans.kana && trans.kana !== trans.original && trans.kana !== trans.translated ? trans.kana : '',
      trans.transliteration
    ].filter(Boolean).join(' • ');

    return `
      <div class="dict-results-section">
        <div class="dict-section-header">
          <span class="dict-section-pill ${isCurated ? 'pill-kanji' : 'pill-word'}">${icons.book || ''} <span>${escapeStr(sectionLabel)}</span></span>
        </div>
        <div class="dict-section-cards">
          <div class="dict-compact-card">
            <div class="dict-card-header">
              <div class="dict-card-main-info">
                <span class="dict-word">${escapeStr(trans.original)}</span>
                ${subReading ? `<span class="dict-phonetic">${escapeStr(subReading)}</span>` : ''}
              </div>
              <button type="button" class="dict-audio-btn" data-speak="${escapeStr(speakText)}" onclick="speakMaziiAudio(this.getAttribute('data-speak'), this, event)" title="Nghe phát âm tiếng Nhật">
                ${speakerIcon}
              </button>
            </div>
            <div class="dict-means-container">
              <div class="dict-meaning-block">
                <div class="dict-pos">${escapeStr((isCurated ? 'CHUẨN NGỮ CẢNH • ' : '') + langLabel.toUpperCase())}</div>
                <div class="dict-mean-text">${escapeStr(trans.translated)}</div>
                ${trans.nuance ? `<div class="search-dict-trans-note">${escapeStr(trans.nuance)}</div>` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCombinedMaziiResults(wordData, kanjiData, query, deps = null, translationData = null) {
    if (typeof document === 'undefined') return;
    const d = getDeps(deps);
    const icons = getIcons(d);
    const resultsBox = document.getElementById('mazii-results-container');
    if (!resultsBox) return;

    const words = (wordData && Array.isArray(wordData.data)) ? wordData.data : [];
    const rawKanjis = (kanjiData && (Array.isArray(kanjiData.results) ? kanjiData.results : (Array.isArray(kanjiData.data) ? kanjiData.data : []))) || [];

    const kanjis = rawKanjis.filter(k => {
      if (!k || typeof k !== 'object') return false;
      const char = safeTrim(k.kanji || k.word || '');
      return Boolean(char && hasKanji(char));
    });

    const translationHtml = (translationData && translationData.translated)
      ? formatTranslationCard(translationData, d)
      : '';

    if (words.length === 0 && kanjis.length === 0 && !translationHtml) {
      resultsBox.innerHTML = `
        <div class="mazii-status-box">
          <div class="mazii-status-icon">${icons.search}</div>
          <div class="mazii-status-title">Không tìm thấy từ vựng hoặc chữ Hán phù hợp</div>
          <div class="mazii-status-desc">Không có kết quả cho "<strong>${escapeStr(query)}</strong>". Bạn có thể thử vẽ tay để tra chữ Hán.</div>
          <div style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="mazii-hw-btn btn-hw-primary" onclick="toggleHandwritingPanel(true)">
              ${icons.pen} <span>Mở bảng viết tay</span>
            </button>
          </div>
        </div>
      `;
      return;
    }

    const kanjiHtml = kanjis.length > 0 ? `
      <div class="dict-results-section">
        <div class="dict-section-header">
          <span class="dict-section-pill pill-kanji">${icons.kanjiBadge} <span>Chữ Hán</span></span>
          <span class="dict-section-count">${kanjis.length} kết quả</span>
        </div>
        <div class="dict-section-cards">
          ${kanjis.slice(0, 15).map(k => formatKanjiCompactCard(k, query, d)).filter(Boolean).join('')}
        </div>
      </div>
    ` : '';

    const wordHtml = words.length > 0 ? `
      <div class="dict-results-section">
        <div class="dict-section-header">
          <span class="dict-section-pill pill-word">${icons.book} <span>Từ Vựng</span></span>
          <span class="dict-section-count">${words.length} kết quả</span>
        </div>
        <div class="dict-section-cards">
          ${words.slice(0, 20).map(w => formatWordCompactCard(w, query, d)).join('')}
        </div>
      </div>
    ` : '';

    const isSingleKanji = /^[\u4e00-\u9faf]$/.test(query);
    resultsBox.innerHTML = translationHtml + (isSingleKanji ? (kanjiHtml + wordHtml) : (wordHtml + kanjiHtml));
  }

  function renderGrammarResults(data, query, deps = null) {
    if (typeof document === 'undefined') return;
    const d = getDeps(deps);
    const speakerIcon = getSpeakerHtml(d);
    const resultsBox = document.getElementById('mazii-results-container');
    if (!resultsBox) return;

    const grammars = (data && (Array.isArray(data.results) ? data.results : (Array.isArray(data.data) ? data.data : []))) || [];
    if (grammars.length === 0) {
      resultsBox.innerHTML = `
        <div class="mazii-status-box">
          <div class="mazii-status-icon">文</div>
          <div class="mazii-status-title">Không tìm thấy Ngữ pháp phù hợp</div>
          <div class="mazii-status-desc">Không tìm thấy cấu trúc ngữ pháp cho "<strong>${escapeStr(query)}</strong>".</div>
        </div>
      `;
      return;
    }

    resultsBox.innerHTML = grammars.slice(0, 15).map(g => {
      const title = safeTrim(g.title || query);
      const level = safeTrim(g.level || '');
      const mean = safeTrim(g.mean || '');
      return `
        <div class="dict-compact-card">
          <div class="dict-card-header">
            <div class="dict-card-main-info">
              <span class="dict-word" style="font-size:18px;">${escapeStr(title)}</span>
              ${level ? `<span class="dict-hanviet">${escapeStr(level)}</span>` : ''}
            </div>
            <button type="button" class="dict-audio-btn" data-speak="${escapeStr(title.split('=>')[0].trim())}" onclick="speakMaziiAudio(this.getAttribute('data-speak'), this, event)" title="Nghe mẫu ngữ pháp">
              ${speakerIcon}
            </button>
          </div>
          ${mean ? `
          <div class="dict-means-container">
            <div class="dict-meaning-block">
              <div class="dict-mean-text">${escapeStr(mean)}</div>
            </div>
          </div>` : ''}
        </div>
      `;
    }).join('');
  }

  function renderMaziiResults(data, query, type, deps = null) {
    if (type === 'word') renderCombinedMaziiResults(data, null, query, deps);
    else if (type === 'kanji') renderCombinedMaziiResults(null, data, query, deps);
    else if (type === 'grammar') renderGrammarResults(data, query, deps);
    else renderCombinedMaziiResults(data && data.wordData ? data.wordData : data, data && data.kanjiData ? data.kanjiData : null, query, deps);
  }

  async function executeMaziiSearch(queryOverride = null, deps = null) {
    if (typeof document === 'undefined') return;
    const d = getDeps(deps);
    const icons = getIcons(d);
    const input = document.getElementById('mazii-search-input');
    const query = safeTrim(queryOverride !== null ? queryOverride : (input ? input.value : ''));
    if (!query) return;

    const reqSeq = ++activeSearchSeq;
    maziiCurrentQuery = query;
    saveMaziiHistory(query, maziiCurrentTab || 'word');
    renderHistoryChips();

    const resultsBox = document.getElementById('mazii-results-container');
    if (!resultsBox) return;

    resultsBox.innerHTML = `
      <div class="mazii-status-box">
        <div class="mazii-spinner"></div>
        <div class="mazii-status-title">Đang tra cứu từ điển...</div>
        <div class="mazii-status-desc">Đang tải kết quả cho từ khóa "<strong>${escapeStr(query)}</strong>"</div>
      </div>
    `;

    if (maziiCurrentTab === 'grammar') {
      let grammarData = null;
      try {
        grammarData = await fetchMaziiSearch(query, 'grammar');
      } catch (_e) {}
      if (reqSeq !== activeSearchSeq) return;
      const liveBox = document.getElementById('mazii-results-container');
      if (!liveBox || liveBox !== resultsBox) return;

      const onlineList = grammarData && (Array.isArray(grammarData.results) ? grammarData.results : (Array.isArray(grammarData.data) ? grammarData.data : []));
      if (!onlineList || onlineList.length === 0) {
        grammarData = searchInternalDictionary(query, 'grammar', d);
      }
      renderGrammarResults(grammarData, query, d);
      return;
    }

    let wordData = null;
    let kanjiData = null;
    let translationData = null;
    let onlineFailedCount = 0;

    const de = root.DictionaryEngine || null;
    const curatedPhrase = (de && typeof de.lookupContextualPhrase === 'function')
      ? de.lookupContextualPhrase(query)
      : null;
    const hasJpChars = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/.test(query);
    const isRomajiInput = !hasJpChars && Boolean(de && typeof de.isLikelyRomaji === 'function' && de.isLikelyRomaji(query));
    const qTokens = query.trim().split(/\s+/).filter(Boolean);
    const isPhraseOrSentence = !curatedPhrase && (
      (hasJpChars && (query.length >= 7 || /[。、？！?!]/.test(query)))
      || (!hasJpChars && !isRomajiInput && qTokens.length >= 3)
      || (isRomajiInput && qTokens.length >= 2)
    );
    const canTranslate = Boolean(de && typeof de.translateText === 'function');
    const isMeaningfulTrans = (val) => Boolean(
      val && val.translated && val.translated.trim().toLowerCase() !== query.trim().toLowerCase()
    );

    if (curatedPhrase && isMeaningfulTrans(curatedPhrase)) {
      translationData = curatedPhrase;
    }

    const tasks = [
      fetchMaziiSearch(query, 'word'),
      fetchMaziiSearch(query, 'kanji')
    ];
    if (isPhraseOrSentence && canTranslate) {
      tasks.push(de.translateText(query));
    }

    const settled = await Promise.allSettled(tasks);
    const wordRes = settled[0];
    const kanjiRes = settled[1];
    const transRes = settled[2];
    if (reqSeq !== activeSearchSeq) return;
    const liveResultsBox = document.getElementById('mazii-results-container');
    if (!liveResultsBox || liveResultsBox !== resultsBox) return;

    if (wordRes.status === 'fulfilled' && wordRes.value) wordData = wordRes.value;
    else onlineFailedCount++;

    if (kanjiRes.status === 'fulfilled' && kanjiRes.value) kanjiData = kanjiRes.value;
    else onlineFailedCount++;

    if (transRes && transRes.status === 'fulfilled' && isMeaningfulTrans(transRes.value)) {
      translationData = transRes.value;
    }

    let hasWordResults = wordData && Array.isArray(wordData.data) && wordData.data.length > 0;
    if (!hasWordResults) {
      const internalWords = searchInternalDictionary(query, 'word', d);
      if (internalWords && Array.isArray(internalWords.data) && internalWords.data.length > 0) {
        wordData = internalWords;
        hasWordResults = true;
      }
    }

    let hasKanjiResults = false;
    if (kanjiData) {
      const rawList = Array.isArray(kanjiData.results) ? kanjiData.results : (Array.isArray(kanjiData.data) ? kanjiData.data : []);
      const validList = rawList.filter(k => k && hasKanji(k.kanji || k.word || ''));
      if (validList.length > 0) {
        kanjiData = { ...kanjiData, results: validList, data: validList };
        hasKanjiResults = true;
      } else {
        kanjiData = null;
      }
    }

    if (!hasKanjiResults) {
      const internalKanji = searchInternalDictionary(query, 'kanji', d);
      if (internalKanji) {
        const rawInt = Array.isArray(internalKanji.results) ? internalKanji.results : (Array.isArray(internalKanji.data) ? internalKanji.data : []);
        const validInt = rawInt.filter(k => k && hasKanji(k.kanji || k.word || ''));
        if (validInt.length > 0) {
          kanjiData = { ...internalKanji, results: validInt, data: validInt };
          hasKanjiResults = true;
        }
      }
    }

    const kanjiChars = query.match(/[\u4e00-\u9faf]/g);
    if (kanjiChars && kanjiChars.length > 0) {
      const uniqueChars = Array.from(new Set(kanjiChars));
      const extractedKanjis = (kanjiData && (kanjiData.results || kanjiData.data)) ? [...(kanjiData.results || kanjiData.data)] : [];
      const existingChars = new Set(extractedKanjis.map(k => k.kanji));

      for (const char of uniqueChars) {
        if (reqSeq !== activeSearchSeq) return;
        if (!existingChars.has(char)) {
          const charKData = searchInternalDictionary(char, 'kanji', d);
          const charItems = (charKData && (charKData.results || charKData.data)) || [];
          if (charItems.length > 0) {
            extractedKanjis.push(...charItems);
            existingChars.add(char);
          } else {
            try {
              const onlineCharK = await fetchMaziiSearch(char, 'kanji');
              if (reqSeq !== activeSearchSeq) return;
              const onlineItems = (onlineCharK && (onlineCharK.results || onlineCharK.data)) || [];
              if (onlineItems.length > 0) {
                extractedKanjis.push(...onlineItems);
                existingChars.add(char);
              }
            } catch (_e) {}
          }
        }
      }

      if (extractedKanjis.length > 0) {
        kanjiData = { status: 200, results: extractedKanjis, isInternal: (kanjiData && kanjiData.isInternal) || true };
        hasKanjiResults = true;
      }
    }

    if (reqSeq !== activeSearchSeq) return;
    if (document.getElementById('mazii-results-container') !== resultsBox) return;

    if (!hasWordResults && !hasKanjiResults && !translationData && !isPhraseOrSentence && canTranslate) {
      try {
        const fallbackTrans = await root.DictionaryEngine.translateText(query);
        if (reqSeq !== activeSearchSeq) return;
        if (document.getElementById('mazii-results-container') !== resultsBox) return;
        if (isMeaningfulTrans(fallbackTrans)) {
          translationData = fallbackTrans;
        }
      } catch (_e) {}
    }

    const hasTranslation = Boolean(translationData && translationData.translated);

    if (!hasWordResults && !hasKanjiResults && !hasTranslation) {
      if (onlineFailedCount === 2) {
        resultsBox.innerHTML = `
          <div class="mazii-status-box">
            <div class="mazii-status-icon">${icons.alert}</div>
            <div class="mazii-status-title">Không thể kết nối đến máy chủ từ điển</div>
            <div class="mazii-status-desc">Vui lòng kiểm tra kết nối mạng hoặc thử vẽ tay để tra chữ Hán.</div>
            <div style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="mazii-hw-btn btn-hw-primary" data-query="${escapeStr(query)}" onclick="executeMaziiSearch(this.getAttribute('data-query'))">
                ${icons.refresh} <span>Thử lại</span>
              </button>
              <button type="button" class="mazii-hw-btn" onclick="toggleHandwritingPanel(true)">
                ${icons.pen} <span>Bảng viết tay</span>
              </button>
            </div>
          </div>
        `;
      } else {
        resultsBox.innerHTML = `
          <div class="mazii-status-box">
            <div class="mazii-status-icon">${icons.search}</div>
            <div class="mazii-status-title">Không tìm thấy từ vựng hoặc chữ Hán phù hợp</div>
            <div class="mazii-status-desc">Không có kết quả cho "<strong>${escapeStr(query)}</strong>". Bạn có thể thử vẽ tay để tra chữ Hán hoặc kiểm tra lại từ khóa.</div>
            <div style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="mazii-hw-btn btn-hw-primary" onclick="toggleHandwritingPanel(true)">
                ${icons.pen} <span>Mở bảng viết tay</span>
              </button>
            </div>
          </div>
        `;
      }
      return;
    }

    try {
      renderCombinedMaziiResults(wordData, kanjiData, query, d, translationData);
    } catch (renderErr) {
      console.error('[Mazii] Lỗi render:', renderErr);
      resultsBox.innerHTML = `
        <div class="mazii-status-box">
          <div class="mazii-status-icon">${icons.alert}</div>
          <div class="mazii-status-title">Đã xảy ra lỗi khi hiển thị kết quả</div>
          <div class="mazii-status-desc">Vui lòng thử lại với từ khóa khác.</div>
        </div>
      `;
    }
  }

  function switchMaziiTab(tab, skipSearch = false) {
    maziiCurrentTab = tab || 'word';
    if (typeof document === 'undefined') return;
    if (document.querySelectorAll) {
      document.querySelectorAll('.mazii-type-tab').forEach(t => {
        t.classList.toggle('active', t.getAttribute('data-tab') === maziiCurrentTab);
      });
    }
    if (!skipSearch) {
      const input = document.getElementById('mazii-search-input');
      if (input && input.value.trim()) {
        executeMaziiSearch(input.value.trim());
      }
    }
  }

  function toggleHandwritingPanel(forceOpen = null) {
    if (typeof document === 'undefined') return;
    const panel = document.getElementById('mazii-hw-panel');
    const btn = document.getElementById('mazii-btn-hw-toggle');
    if (!panel) return;

    maziiIsHwOpen = forceOpen !== null ? Boolean(forceOpen) : !maziiIsHwOpen;
    panel.classList.toggle('open', maziiIsHwOpen);
    if (btn) btn.classList.toggle('active', maziiIsHwOpen);

    if (hwPanelTimer) {
      clearTimeout(hwPanelTimer);
      hwPanelTimer = null;
    }

    if (maziiIsHwOpen) {
      hwPanelTimer = setTimeout(() => {
        hwPanelTimer = null;
        if (!document.getElementById('mazii-hw-panel')) return;
        initHandwritingPad();
        if (typeof window !== 'undefined' && window.innerWidth <= 768) {
          try { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_e) {}
        }
      }, 60);
    }
  }

  function renderHistoryChips() {
    if (typeof document === 'undefined') return;
    const container = document.getElementById('mazii-history-chips');
    if (!container) return;
    const history = getMaziiHistory();
    if (history.length === 0) {
      container.innerHTML = '<span style="font-size:12px;color:var(--text-muted);">Chưa có lịch sử tra cứu</span>';
      return;
    }

    container.innerHTML = history.slice(0, 10).map(item => `
      <button type="button" class="mazii-tag-chip" data-type="${escapeStr(item.type || 'word')}" data-query="${escapeStr(item.query)}">
        <span>${escapeStr(item.query)}</span>
        <span style="font-size:10px;opacity:0.7;">(${item.type === 'kanji' ? 'Kanji' : (item.type === 'grammar' ? 'Ngữ pháp' : 'Từ')})</span>
      </button>
    `).join('');

    container.querySelectorAll('.mazii-tag-chip').forEach(chip => {
      chip.onclick = () => {
        const type = chip.getAttribute('data-type') || 'word';
        const q = chip.getAttribute('data-query') || '';
        const input = document.getElementById('mazii-search-input');
        if (input) {
          input.value = q;
          const clearBtn = document.getElementById('mazii-btn-clear');
          if (clearBtn) clearBtn.style.display = q ? 'flex' : 'none';
        }
        switchMaziiTab(type, true);
        if (q) executeMaziiSearch(q);
      };
    });
  }

  function renderMaziiDictSection(initialQuery = '', initialType = 'word', deps = null) {
    cancelPendingTimers();
    if (typeof document === 'undefined') return false;
    const content = document.getElementById('lesson-content');
    if (!content) return false;

    const d = getDeps(deps);
    const icons = getIcons(d);
    if (initialType) maziiCurrentTab = initialType;
    if (initialQuery) maziiCurrentQuery = initialQuery;
    const isListening = Boolean(typeof d.getMaziiVoiceListening === 'function' ? d.getMaziiVoiceListening() : root.maziiIsVoiceListening);
    const voiceLang = (typeof d.getMaziiVoiceLang === 'function' ? d.getMaziiVoiceLang() : root.maziiVoiceLang) || 'ja-JP';

    content.innerHTML = `
      <div class="mazii-dict-studio">
        <div class="mazii-hero-card">
          <div class="mazii-hero-top">
            <div class="mazii-hero-title-wrap">
              <h2>
                ${icons.book}
                <span>Từ Điển Nhật - Việt</span>
              </h2>
            </div>
          </div>
        </div>

        <div class="mazii-search-panel">
          <div class="mazii-search-row">
            <div class="mazii-input-wrapper">
              <input type="text"
                     id="mazii-search-input"
                     class="mazii-search-input"
                     placeholder="Tra từ vựng, chữ Hán, Romaji..."
                     value="${escapeStr(maziiCurrentQuery)}"
                     autocomplete="off"
                     autocorrect="off"
                     spellcheck="false">

              <div class="mazii-input-actions">
                <button type="button" id="mazii-btn-clear" class="mazii-btn-clear" style="display:${maziiCurrentQuery ? 'flex' : 'none'};" title="Xóa nội dung nhập" aria-label="Xóa nội dung">${icons.clear}</button>
                <button type="button" id="mazii-btn-voice" class="mazii-btn-voice ${isListening ? 'listening' : ''}" onclick="toggleMaziiVoiceSearch()" title="Tìm kiếm bằng giọng nói (Tiếng Nhật / Tiếng Việt)" aria-label="Tìm kiếm giọng nói">
                  ${icons.mic}
                </button>
                <button type="button" id="mazii-btn-search" class="mazii-btn-search" onclick="executeMaziiSearch()" title="Tra cứu" aria-label="Tra cứu">
                  ${icons.search}
                </button>
              </div>
            </div>

            <button type="button"
                    id="mazii-btn-hw-toggle"
                    class="mazii-hw-box-btn ${maziiIsHwOpen ? 'active' : ''}"
                    onclick="toggleHandwritingPanel()"
                    title="Bật/Tắt bảng vẽ nhận diện chữ viết tay"
                    aria-label="Bảng viết tay">
              <span class="mazii-hw-box-icon">${icons.pen}</span>
              <span class="mazii-hw-box-text">Viết tay</span>
            </button>
          </div>

          <div id="mazii-voice-panel" class="mazii-voice-panel" style="display:${isListening ? 'flex' : 'none'};">
            <div class="mazii-voice-top-row">
              <div class="mazii-voice-status">
                <button type="button" class="mazii-voice-pulse ${isListening ? '' : 'paused'}" id="mazii-voice-modal-mic" onclick="toggleMaziiVoiceModalMic()" title="Chạm để tạm dừng hoặc nói tiếp" aria-label="Micro giọng nói">
                  <span class="voice-wave wave-1"></span>
                  <span class="voice-wave wave-2"></span>
                  <span class="voice-mic-icon">${icons.mic}</span>
                </button>
                <div class="mazii-voice-info">
                  <div class="mazii-voice-title" id="mazii-voice-title">${voiceLang === 'ja-JP' ? 'Đang nghe tiếng Nhật...' : 'Đang nghe tiếng Việt...'}</div>
                  <div class="mazii-voice-transcript" id="mazii-voice-transcript">Hãy nói từ muốn tra...</div>
                </div>
              </div>

              <div class="mazii-voice-actions">
                <div class="mazii-voice-lang-group" role="radiogroup" aria-label="Chọn ngôn ngữ giọng nói">
                  <button type="button" class="mazii-voice-lang-btn ${voiceLang === 'ja-JP' ? 'active' : ''}" onclick="setMaziiVoiceLang('ja-JP')" title="Nói bằng tiếng Nhật">
                    <span>🇯🇵 Nhật</span>
                  </button>
                  <button type="button" class="mazii-voice-lang-btn ${voiceLang === 'vi-VN' ? 'active' : ''}" onclick="setMaziiVoiceLang('vi-VN')" title="Nói bằng tiếng Việt">
                    <span>🇻🇳 Việt</span>
                  </button>
                </div>
                <button type="button" class="mazii-voice-close-btn" onclick="stopMaziiVoiceSearch(true)" title="Đóng bảng giọng nói" aria-label="Đóng">
                  ✕
                </button>
              </div>
            </div>

            <div id="mazii-voice-candidates" class="mazii-voice-candidates" style="display:none;"></div>
          </div>

          <div id="mazii-hw-panel" class="mazii-hw-panel ${maziiIsHwOpen ? 'open' : ''}">
            <div class="mazii-canvas-wrapper">
              <canvas id="mazii-canvas" class="mazii-canvas"></canvas>
            </div>

            <div class="mazii-hw-toolbar">
              <button type="button" class="mazii-hw-btn" onclick="undoHandwritingStroke()" title="Hoàn tác nét vừa vẽ">
                ${icons.undo} <span>Xóa nét</span>
              </button>
              <button type="button" class="mazii-hw-btn" onclick="clearHandwritingCanvas()" title="Xóa toàn bộ nét vẽ">
                ${icons.trash} <span>Xóa hết</span>
              </button>
              <button type="button" class="mazii-hw-btn btn-hw-ai" style="display:none;" onclick="recognizeHandwritingStrokes()" title="Nhận diện chữ Hán &amp; Từ mới bằng Trí tuệ Nhân tạo (AI)" aria-hidden="true">
                ${icons.robot} <span>Nhận diện AI</span>
              </button>
              <button type="button" class="mazii-hw-btn" onclick="backspaceSearchChar()" title="Xóa 1 ký tự cuối trong ô tìm kiếm">
                ${icons.backspace} <span>Xóa chữ cuối</span>
              </button>
            </div>

            <div class="mazii-candidates-box">
              <div id="mazii-candidates-list" class="mazii-candidates-list">
                <span class="mazii-candidate-item empty-hint">Vẽ chữ vào khung trên để nhận diện</span>
              </div>
            </div>
          </div>
        </div>

        <div id="mazii-results-container" class="mazii-results-container">
          <div class="mazii-status-box">
            <div class="mazii-status-icon">${icons.book}</div>
            <div class="mazii-status-title">Tra cứu Từ Điển Nhật - Việt</div>
            <div class="mazii-status-desc">Nhập từ vựng, chữ Hán hoặc vẽ tay trên bảng vẽ để xem nghĩa và phát âm.</div>
          </div>
        </div>
      </div>
    `;

    const searchInput = document.getElementById('mazii-search-input');
    const clearBtn = document.getElementById('mazii-btn-clear');

    if (searchInput) {
      searchInput.oninput = () => {
        if (clearBtn) clearBtn.style.display = searchInput.value.length > 0 ? 'flex' : 'none';
      };
      searchInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          executeMaziiSearch(null, d);
        }
      };
    }

    if (clearBtn && searchInput) {
      clearBtn.onclick = () => {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        searchInput.focus();
      };
    }

    renderHistoryChips();
    if (maziiIsHwOpen) {
      hwInitTimer = setTimeout(() => {
        hwInitTimer = null;
        if (document.getElementById('mazii-hw-canvas')) initHandwritingPad();
      }, 50);
    }
    if (initialQuery) executeMaziiSearch(initialQuery, d);
    return true;
  }

  function openMaziiWithQuery(query, type = 'word', autoOpenHw = false, deps = null) {
    const d = getDeps(deps);
    if (typeof d.switchModule === 'function') {
      d.switchModule('mazii-dict', true);
      if (openMaziiTimer) {
        clearTimeout(openMaziiTimer);
        openMaziiTimer = null;
      }
      openMaziiTimer = setTimeout(() => {
        openMaziiTimer = null;
        const activeId = root.currentActiveId || d.currentActiveId;
        if (activeId && activeId !== 'mazii-dict') return;
        const input = typeof document !== 'undefined' ? document.getElementById('mazii-search-input') : null;
        if (!input) return;
        if (query) {
          input.value = query;
          const clearBtn = document.getElementById('mazii-btn-clear');
          if (clearBtn) clearBtn.style.display = 'flex';
        }
        switchMaziiTab(type, true);
        if (query) executeMaziiSearch(query, d);
        if (autoOpenHw) toggleHandwritingPanel(true);
      }, 60);
    }
  }

  const MaziiDictViewRenderer = {
    cancelPendingTimers,
    isHandwritingOpen: () => maziiIsHwOpen,
    fetchMaziiSearch,
    getMaziiHistory,
    saveMaziiHistory,
    initHandwritingPad,
    getCanvasPoint,
    getThemeStrokeColor,
    drawHandwritingGrid,
    redrawHandwritingCanvas,
    undoHandwritingStroke,
    clearHandwritingCanvas,
    getCanvasImageBase64,
    recognizeHandwritingStrokes,
    backspaceSearchChar,
    renderCandidates,
    searchInternalDictionary,
    executeMaziiSearch,
    formatWordCompactCard,
    formatKanjiCompactCard,
    renderCombinedMaziiResults,
    renderMaziiResults,
    renderGrammarResults,
    switchMaziiTab,
    toggleHandwritingPanel,
    renderHistoryChips,
    renderMaziiDictSection,
    openMaziiWithQuery
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MaziiDictViewRenderer;
  }
  if (root) {
    root.MaziiDictViewRenderer = MaziiDictViewRenderer;
  }
  if (typeof globalThis !== 'undefined') {
    globalThis.MaziiDictViewRenderer = MaziiDictViewRenderer;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : (typeof global !== 'undefined' ? global : this)));

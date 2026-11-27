/**
 * MAZII DICTIONARY & AI HANDWRITING ENGINE
 * src/dictionary_engine.js
 * --------------------------------------------------------------------------
 * Động cơ từ điển Mazii & Nhận diện chữ viết tay AI:
 * 1. Chuyển đổi Romaji sang Hiragana chính xác (romajiToHiragana)
 * 2. Tra cứu đa năng Mazii API (Từ vựng, Hán tự, Ngữ pháp) kèm bộ nhớ đệm LRU & Fallback
 * 3. Nhận diện nét vẽ AI qua Google Handwriting Recognition API
 */
(function(root) {
  'use strict';

  const _maziiCache = new Map();
  const MAX_CACHE_SIZE = 150;
  let _phrasebookIndex = null;

  const VI_DIACRITIC_RX = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

  const VI_AMBIGUOUS_SINGLE_WORDS = new Set([
    'ban', 'nha', 'bo', 'me', 'di', 'an', 'co', 'ta', 'ba', 'ca', 'ga', 'ha',
    'ma', 'na', 'ra', 'sa', 'xa', 'da', 'la', 'pa', 'va', 'ke', 'be', 'de',
    'he', 'le', 'ne', 're', 'se', 'te', 've', 'bi', 'chi', 'hi', 'ki', 'mi',
    'ni', 'pi', 'ri', 'si', 'ti', 'vi', 'do', 'ho', 'ko', 'lo', 'mo', 'no',
    'po', 'ro', 'so', 'to', 'vo', 'bu', 'cu', 'du', 'gu', 'hu', 'ku', 'lu',
    'mu', 'nu', 'pu', 'ru', 'su', 'tu', 'vu', 'ai', 'oi', 'ui', 'em', 'anh',
    'ong', 'con', 'nhi', 'hoc', 'sinh', 'com', 'nuoc', 'nhieu', 'dep', 'qua',
    'nay', 'hom', 'mai'
  ]);

  const JP_ROMAJI_MARKERS = new Set([
    'wa', 'ga', 'wo', 'ni', 'de', 'he', 'kara', 'made', 'desu', 'deshita',
    'masu', 'mashita', 'masen', 'kudasai', 'arigatou', 'gozaimasu', 'konnichiwa',
    'ohayou', 'konbanwa', 'sumimasen', 'watashi', 'anata', 'kare', 'kanojo',
    'gakusei', 'sensei', 'nihon', 'nihongo', 'oishii', 'kawaii', 'taberu',
    'tabemasu', 'tabemashita', 'tabete', 'ikimasu', 'ikimashita', 'kimasu',
    'shimasu', 'shite', 'yoroshiku', 'onegaishimasu', 'genki', 'sayounara',
    'sayonara', 'oyasumi', 'oyasuminasai', 'tadaima', 'itadakimasu', 'shitsurei',
    'doko', 'nani', 'itsu', 'dare', 'dou', 'ikura', 'desuka', 'ne', 'yo', 'ka',
    'otanjoubi', 'omedetou', 'otsukaresama', 'gomennasai', 'daijoubu', 'wakarimashita'
  ]);

  function _normalizePhraseKey(str) {
    if (!str || typeof str !== 'string') return '';
    return str
      .replace(/[。、.,?!？！「」『』()（）〜~・]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function _removeViTones(str) {
    if (!str || typeof str !== 'string') return '';
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function _resolvePhrasebookData() {
    if (root && Array.isArray(root.PHRASEBOOK_DATA)) return root.PHRASEBOOK_DATA;
    if (typeof globalThis !== 'undefined' && Array.isArray(globalThis.PHRASEBOOK_DATA)) {
      return globalThis.PHRASEBOOK_DATA;
    }
    if (typeof require === 'function' && typeof module !== 'undefined') {
      try {
        const loaded = require('../data/phrasebook_data.js');
        if (Array.isArray(loaded)) return loaded;
      } catch (_e) {}
    }
    return [];
  }

  function _getPhrasebookIndex() {
    if (_phrasebookIndex && _phrasebookIndex.count > 0) return _phrasebookIndex;
    const entries = _resolvePhrasebookData();
    const jaMap = new Map();
    const romajiMap = new Map();
    const viExactMap = new Map();
    const viNoToneMap = new Map();

    const addIfAbsent = (map, key, val) => {
      if (key && !map.has(key)) map.set(key, val);
    };

    for (const item of entries) {
      if (!item || !item.ja || !item.vi) continue;
      addIfAbsent(jaMap, _normalizePhraseKey(item.ja), item);
      addIfAbsent(jaMap, _normalizePhraseKey(item.kana), item);
      addIfAbsent(jaMap, _normalizePhraseKey(item.ja).replace(/\s+/g, ''), item);
      addIfAbsent(jaMap, _normalizePhraseKey(item.kana).replace(/\s+/g, ''), item);

      if (Array.isArray(item.aliasesJa)) {
        for (const al of item.aliasesJa) {
          const nk = _normalizePhraseKey(al);
          addIfAbsent(jaMap, nk, item);
          addIfAbsent(jaMap, nk.replace(/\s+/g, ''), item);
        }
      }

      if (item.romaji) {
        addIfAbsent(romajiMap, _normalizePhraseKey(item.romaji), item);
      }

      const viList = Array.isArray(item.aliasesVi) && item.aliasesVi.length > 0
        ? item.aliasesVi
        : [item.vi];
      for (const vText of viList) {
        const vk = _normalizePhraseKey(vText);
        if (!vk) continue;
        addIfAbsent(viExactMap, vk, item);
        if (vk.split(' ').length >= 2) {
          addIfAbsent(viNoToneMap, _removeViTones(vk), item);
        }
      }
      const primaryViKey = _normalizePhraseKey(item.vi);
      addIfAbsent(viExactMap, primaryViKey, item);
    }

    _phrasebookIndex = { count: entries.length, jaMap, romajiMap, viExactMap, viNoToneMap };
    return _phrasebookIndex;
  }

  const DEFAULT_ROMAJI_MAP = {
    kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
    sha: 'しゃ', shu: 'しゅ', sho: 'しょ',
    cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ',
    nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
    hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
    mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
    rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
    gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
    ja: 'じゃ', ju: 'じゅ', jo: 'じょ',
    bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
    pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
    tsu: 'つ', shi: 'し', chi: 'ち',
    ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
    sa: 'さ', si: 'し', su: 'す', se: 'せ', so: 'そ',
    ta: 'た', ti: 'ち', tu: 'つ', te: 'て', to: 'と',
    na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
    ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ',
    ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
    ya: 'や', yu: 'ゆ', yo: 'よ',
    ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
    wa: 'わ', wo: 'を', nn: 'ん',
    ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
    za: 'ざ', zi: 'じ', ji: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
    da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
    ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
    pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
    a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お'
  };

  const DictionaryEngine = {
    /**
     * Chuyển đổi chuỗi Romaji sang Hiragana với xử lý âm ngắt (sokuon), âm mũi m/n' và âm ghép
     */
    romajiToHiragana(raw) {
      if (!raw || typeof raw !== 'string') return '';
      let str = raw.toLowerCase().trim();

      const map = (root && root.ROMAJI_TO_HIRAGANA_MAP)
        || (typeof window !== 'undefined' && window.ROMAJI_TO_HIRAGANA_MAP)
        || (typeof globalThis !== 'undefined' && globalThis.ROMAJI_TO_HIRAGANA_MAP)
        || DEFAULT_ROMAJI_MAP;

      // 1. Âm mũi n' (shin'ya -> しんや) và m trước b/p (shimbun -> しんぶん, sampo -> さんぽ)
      str = str.replace(/n['’]/g, 'ん');
      str = str.replace(/m(?=[bp])/g, 'ん');

      // 2. Xử lý âm ngắt (phụ âm kép: kk, tt, pp, ss...)
      str = str.replace(/([bcdfghjklmpqrstvwxyz])\1/g, 'っ$1');
      str = str.replace(/tc/g, 'っc');

      // 3. Sắp xếp các phím theo độ dài giảm dần để ưu tiên âm ghép trước (vd: kya trước ka)
      const keys = Object.keys(map).sort((a, b) => b.length - a.length);
      for (const k of keys) {
        if (str.includes(k)) {
          str = str.split(k).join(map[k]);
        }
      }

      // 4. Xử lý chữ 'n' đơn lẻ ở cuối hoặc trước phụ âm
      str = str.replace(/n(?![aeiouy])/g, 'ん');

      return str;
    },

    /**
     * Nhận diện chuỗi Latinh có khả năng là Romaji tiếng Nhật hay không (Pure Function)
     */
    isLikelyRomaji(text) {
      if (!text || typeof text !== 'string') return false;
      const trimmed = text.trim();
      if (!trimmed || /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/.test(trimmed)) return false;
      if (VI_DIACRITIC_RX.test(trimmed)) return false;

      const cleaned = trimmed.toLowerCase().replace(/[.,?!'"\-]/g, ' ').trim();
      if (!cleaned || /[^a-z\s’']/.test(cleaned)) return false;

      const tokens = cleaned.split(/\s+/).filter(Boolean);
      if (tokens.length === 0) return false;

      for (const tok of tokens) {
        const kana = this.romajiToHiragana(tok);
        if (!kana || /[a-z]/i.test(kana)) {
          return false;
        }
      }

      if (tokens.length === 1) {
        const t = tokens[0];
        if (JP_ROMAJI_MARKERS.has(t)) return true;
        return t.length >= 4 && !VI_AMBIGUOUS_SINGLE_WORDS.has(t);
      }

      if (tokens.some((t) => JP_ROMAJI_MARKERS.has(t))) return true;
      return !tokens.every((t) => VI_AMBIGUOUS_SINGLE_WORDS.has(t));
    },

    /**
     * Tra cứu tức thì (0ms) cụm giao tiếp ngữ cảnh N5-N4 từ Phrasebook cục bộ
     */
    lookupContextualPhrase(query) {
      if (!query || typeof query !== 'string') return null;
      const trimmed = query.trim();
      const norm = _normalizePhraseKey(trimmed);
      if (!norm) return null;

      const idx = _getPhrasebookIndex();
      if (!idx || idx.count === 0) return null;

      const compact = norm.replace(/\s+/g, '');
      let hit = idx.jaMap.get(norm) || idx.jaMap.get(compact) || idx.romajiMap.get(norm) || null;
      let matchedAsJa = Boolean(hit);

      if (!hit && this.isLikelyRomaji(trimmed)) {
        const kanaCompact = this.romajiToHiragana(norm).replace(/\s+/g, '');
        hit = idx.jaMap.get(kanaCompact) || null;
        matchedAsJa = Boolean(hit);
      }

      if (hit && matchedAsJa) {
        return {
          original: trimmed,
          translated: hit.vi,
          transliteration: hit.romaji || '',
          kana: hit.kana || '',
          ja: hit.ja,
          nuance: hit.nuance || '',
          level: hit.level || '',
          sourceLang: 'ja',
          targetLang: 'vi',
          source: 'phrasebook'
        };
      }

      const viHit = idx.viExactMap.get(norm) || idx.viNoToneMap.get(_removeViTones(norm)) || null;
      if (viHit) {
        return {
          original: trimmed,
          translated: viHit.ja,
          transliteration: viHit.romaji || '',
          kana: viHit.kana || '',
          ja: viHit.ja,
          nuance: viHit.nuance || '',
          level: viHit.level || '',
          sourceLang: 'vi',
          targetLang: 'ja',
          source: 'phrasebook'
        };
      }

      return null;
    },

    /**
     * Tra cứu từ điển Mazii trực tuyến qua API
     * @param {string} query Từ khóa tra cứu
     * @param {'word'|'kanji'|'grammar'} type Loại tra cứu
     * @param {object} options Các tùy chọn (timeout, signal, v.v.)
     */
    async fetchMaziiSearch(query, type = 'word', options = {}) {
      if (!query || !query.trim()) return null;
      const q = query.trim();
      const cacheKey = `${type}_${q}`;

      if (_maziiCache.has(cacheKey)) {
        return _maziiCache.get(cacheKey);
      }

      const timeoutMs = options.timeoutMs || 6000;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

      try {
        const res = await fetch('https://mazii.net/api/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({ dict: 'javi', type, query: q, page: 1 }),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        // Nếu tra từ vựng không ra kết quả và query là romaji -> tự động đổi sang hiragana để thử lại
        if (type === 'word' && (!data.data || data.data.length === 0)) {
          const kanaQ = this.romajiToHiragana(q);
          if (kanaQ && kanaQ !== q) {
            try {
              const fallbackRes = await fetch('https://mazii.net/api/search', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify({ dict: 'javi', type, query: kanaQ, page: 1 })
              });
              if (fallbackRes.ok) {
                const fallbackData = await fallbackRes.json();
                if (fallbackData.data && fallbackData.data.length > 0) {
                  this._setCache(cacheKey, fallbackData);
                  return fallbackData;
                }
              }
            } catch (e) {
              // Tiếp tục trả về data gốc nếu fallback lỗi
            }
          }
        }

        this._setCache(cacheKey, data);
        return data;
      } catch (err) {
        clearTimeout(timeoutId);
        console.warn('[DictionaryEngine] Lỗi tra cứu Mazii API:', err);
        throw err;
      }
    },

    /**
     * Nhận diện nét vẽ chữ Hán & từ vựng qua Google Handwriting Recognition API
     * @param {Array} inkStrokes Danh sách các mảng tọa độ nét vẽ [[xs, ys], ...]
     * @param {object} canvasDim Kích thước khung vẽ { width, height, dpr }
     */
    async recognizeHandwriting(inkStrokes, canvasDim = {}) {
      if (!Array.isArray(inkStrokes) || inkStrokes.length === 0) {
        return [];
      }

      const dpr = canvasDim.dpr || 1;
      const w = Math.round((canvasDim.width || 300) / dpr);
      const h = Math.round((canvasDim.height || 320) / dpr);

      const payload = {
        app_version: 0.4,
        api_level: '537.36',
        device: '537.36',
        input_type: '0',
        options: 'enable_pre_space',
        requests: [{
          writing_guide: {
            writing_area_width: w,
            writing_area_height: h
          },
          pre_context: '',
          max_num_results: 12,
          max_completions: 0,
          language: 'ja',
          ink: inkStrokes
        }]
      };

      const endpoints = [
        'https://inputtools.google.com/request?ime=handwriting&app=mobilesearch&cs=1&oe=UTF-8',
        'https://www.google.com/inputtools/request?ime=handwriting&app=mobilesearch&cs=1&oe=UTF-8'
      ];

      let lastError = null;
      for (const url of endpoints) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 4000);

          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: controller.signal
          });
          clearTimeout(timeoutId);

          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();

          // Cấu trúc phản hồi: ["SUCCESS", [["ja", ["字", "学", ...]]]]
          if (Array.isArray(data) && data[0] === 'SUCCESS' && Array.isArray(data[1])) {
            const firstResult = data[1][0];
            if (Array.isArray(firstResult) && Array.isArray(firstResult[1])) {
              return firstResult[1];
            }
          }
        } catch (err) {
          lastError = err;
        }
      }

      if (lastError) {
        console.warn('[DictionaryEngine] Lỗi nhận diện chữ viết tay:', lastError);
      }
      return [];
    },

    /**
     * Dịch tự động hai chiều Việt - Nhật / Nhật - Việt chuẩn 4-Phase Linear Anatomy
     * Tích hợp Phrasebook ngữ cảnh (0ms) + nhận diện câu Romaji -> Kana -> dịch Việt
     * @param {string} text Đoạn văn bản cần dịch
     * @param {object} options Tùy chọn { sl, tl, timeoutMs, skipPhrasebook }
     * @returns {Promise<{ original: string, translated: string, transliteration: string, kana?: string, nuance?: string, source?: string, sourceLang: string, targetLang: string, error?: string }>}
     */
    async translateText(text, options = {}) {
      // Phase 1: Guard Clauses & Fail-Fast
      if (!text || typeof text !== 'string') {
        return { original: '', translated: '', transliteration: '', sourceLang: '', targetLang: '' };
      }
      const rawTrim = text.trim();
      if (!rawTrim) {
        return { original: '', translated: '', transliteration: '', sourceLang: '', targetLang: '' };
      }

      // Phase 2: Data Normalization & Cost-Ordered Short-Circuit (Cache -> Phrasebook)
      const normalizedQuery = rawTrim.replace(/\s+/g, ' ');
      const hasJapanese = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/.test(normalizedQuery);
      const cacheKey = `trans_${options.sl || 'auto'}_${options.tl || 'auto'}_${options.skipPhrasebook ? 'raw' : 'ctx'}_${normalizedQuery}`;

      if (_maziiCache.has(cacheKey)) {
        return _maziiCache.get(cacheKey);
      }

      if (!options.skipPhrasebook && !options.sl && !options.tl) {
        const phraseHit = this.lookupContextualPhrase(normalizedQuery);
        if (phraseHit) {
          this._setCache(cacheKey, phraseHit);
          return phraseHit;
        }
      }

      const isRomajiInput = !hasJapanese && !options.sl && !options.tl && this.isLikelyRomaji(normalizedQuery);
      let fetchQuery = normalizedQuery;
      let sourceLang = options.sl || (hasJapanese ? 'ja' : 'vi');
      let targetLang = options.tl || (hasJapanese ? 'vi' : 'ja');
      let kanaFromRomaji = '';

      if (isRomajiInput) {
        kanaFromRomaji = this.romajiToHiragana(normalizedQuery);
        if (!options.skipPhrasebook) {
          const kanaPhrase = this.lookupContextualPhrase(kanaFromRomaji.replace(/\s+/g, ''));
          if (kanaPhrase) {
            const romajiPhraseResult = Object.assign({}, kanaPhrase, {
              original: normalizedQuery,
              transliteration: normalizedQuery,
              kana: kanaPhrase.kana || kanaFromRomaji
            });
            this._setCache(cacheKey, romajiPhraseResult);
            return romajiPhraseResult;
          }
        }
        fetchQuery = kanaFromRomaji;
        sourceLang = 'ja';
        targetLang = 'vi';
      }

      // Phase 3 & 4: Network Fetch with Timeout & Fallback (Imperative Shell)
      const timeoutMs = options.timeoutMs || 5000;
      const isBrowserEnv = typeof window !== 'undefined' && typeof document !== 'undefined';
      const encodedQuery = encodeURIComponent(fetchQuery);
      const endpoints = isBrowserEnv
        ? [`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&dt=rm&q=${encodedQuery}`]
        : [
            `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&dt=rm&q=${encodedQuery}`,
            `https://translate.google.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&dt=rm&q=${encodedQuery}`
          ];

      let lastError = null;
      for (const url of endpoints) {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
        try {
          const fetchOptions = {
            method: 'GET',
            headers: { 'Accept': 'application/json' }
          };
          if (controller) {
            fetchOptions.signal = controller.signal;
          }

          const res = await fetch(url, fetchOptions);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);

          const rawData = await res.json();
          // Phase 3 (Pure Extraction)
          const result = this._parseTranslatePayload(rawData, normalizedQuery, sourceLang, targetLang);
          if (result && result.translated) {
            if (isRomajiInput) {
              result.kana = kanaFromRomaji;
              result.transliteration = normalizedQuery;
              result.sourceLang = 'ja';
              result.targetLang = 'vi';
              result.source = 'romaji-translate';
            } else {
              result.source = 'google';
            }
            this._setCache(cacheKey, result);
            return result;
          }
        } catch (err) {
          lastError = err;
        } finally {
          if (timer) clearTimeout(timer);
        }
      }
      console.warn('[DictionaryEngine] Lỗi dịch tự động:', lastError);
      return {
        original: normalizedQuery,
        translated: '',
        transliteration: isRomajiInput ? normalizedQuery : '',
        kana: kanaFromRomaji || undefined,
        sourceLang,
        targetLang,
        error: lastError ? lastError.message : 'Dịch thất bại'
      };
    },

    /**
     * Trích xuất cấu trúc dữ liệu bản dịch thuần túy (Pure Function)
     */
    _parseTranslatePayload(data, original, sourceLang, targetLang) {
      if (!Array.isArray(data) || !Array.isArray(data[0])) {
        return { original, translated: '', transliteration: '', sourceLang, targetLang };
      }

      let translated = '';
      const rmParts = [];

      // data[0] chứa các mảng phân đoạn dịch: [[translatedSegment, originalSegment, ...], ...]
      const segments = data[0];
      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        if (!Array.isArray(seg)) continue;
        if (typeof seg[0] === 'string') {
          translated += seg[0];
        }
        const rm = (typeof seg[2] === 'string' && seg[2].trim())
          ? seg[2].trim()
          : ((typeof seg[3] === 'string' && seg[3].trim()) ? seg[3].trim() : '');
        if (rm && !rmParts.includes(rm)) {
          rmParts.push(rm);
        }
      }

      const detectedLang = typeof data[2] === 'string' ? data[2] : sourceLang;

      return {
        original,
        translated: translated.trim(),
        transliteration: rmParts.join(' ').trim(),
        sourceLang: detectedLang,
        targetLang
      };
    },

    /**
     * Quản lý bộ nhớ đệm có giới hạn kích thước
     */
    _setCache(key, value) {
      if (_maziiCache.size >= MAX_CACHE_SIZE) {
        const firstKey = _maziiCache.keys().next().value;
        _maziiCache.delete(firstKey);
      }
      _maziiCache.set(key, value);
    },

    /**
     * Kiểm tra trình duyệt có hỗ trợ Web Speech Recognition API hay không
     */
    isVoiceSearchSupported() {
      if (typeof window === 'undefined') return false;
      return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    },

    /**
     * Khởi tạo đối tượng nhận diện giọng nói Web Speech Recognition API chuẩn Google Engine
     * @param {object} callbacks Các hàm phản hồi { onStart, onResult, onError, onEnd }
     * @param {string} lang Ngôn ngữ nhận diện ('ja-JP' hoặc 'vi-VN')
     * @param {object} options Các tùy chọn nâng cao (maxAlternatives, continuous)
     */
    createVoiceRecognition({ onStart, onResult, onError, onEnd } = {}, lang = 'ja-JP', options = {}) {
      if (!this.isVoiceSearchSupported()) {
        const err = new Error('Trình duyệt không hỗ trợ Web Speech API');
        err.code = 'NOT_SUPPORTED';
        if (typeof onError === 'function') onError(err);
        return null;
      }

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.lang = lang || 'ja-JP';
      recognition.continuous = options.continuous !== undefined ? Boolean(options.continuous) : true;
      recognition.interimResults = true;
      recognition.maxAlternatives = options.maxAlternatives || 5; // Lấy tối đa 5 phương án xếp hạng theo Google

      if (typeof onStart === 'function') {
        recognition.onstart = () => onStart();
      }

      const cleanText = (str) => {
        if (!str || typeof str !== 'string') return '';
        return str.replace(/[。、.,?!？！]/g, '').trim();
      };

      recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';
        const allAlternatives = [];

        for (let i = 0; i < event.results.length; ++i) {
          const res = event.results[i];
          if (res.isFinal) {
            finalTranscript += (res[0] && res[0].transcript) || '';
            for (let j = 0; j < res.length; ++j) {
              const alt = cleanText(res[j] && res[j].transcript);
              if (alt && !allAlternatives.includes(alt)) {
                allAlternatives.push(alt);
                // Nếu là tiếng Nhật và có chứa ký tự Latinh (Romaji) -> tự động bổ sung biến thể Hiragana
                if (lang === 'ja-JP' && /[a-zA-Z]/.test(alt)) {
                  const cleanRomaji = alt.replace(/['’\-_]/g, ' ');
                  const kana = this.romajiToHiragana(cleanRomaji).replace(/\s+/g, '');
                  if (kana && !allAlternatives.includes(kana)) {
                    allAlternatives.push(kana);
                  }
                }
              }
            }
          } else {
            interimTranscript += (res[0] && res[0].transcript) || '';
          }
        }

        const cleanedFinal = cleanText(finalTranscript);
        const cleanedInterim = cleanText(interimTranscript);

        if (typeof onResult === 'function') {
          onResult({
            transcript: cleanedFinal || cleanedInterim,
            isFinal: Boolean(finalTranscript),
            interim: cleanedInterim,
            final: cleanedFinal,
            alternatives: allAlternatives
          });
        }
      };

      recognition.onerror = (event) => {
        let message = 'Lỗi nhận diện giọng nói.';
        if (event.error === 'not-allowed') {
          message = 'Chưa cấp quyền Micro. Vui lòng cho phép quyền truy cập Micro trên trình duyệt.';
        } else if (event.error === 'no-speech') {
          message = 'Không nghe thấy giọng nói. Vui lòng thử lại và nói rõ hơn.';
        } else if (event.error === 'network') {
          message = 'Lỗi mạng khi kết nối nhận diện giọng nói.';
        } else if (event.error === 'audio-capture') {
          message = 'Không tìm thấy thiết bị thu âm Micro hoặc Micro đang bị ứng dụng khác khóa.';
        }
        const err = new Error(message);
        err.code = event.error;
        if (typeof onError === 'function') onError(err);
      };

      if (typeof onEnd === 'function') {
        recognition.onend = () => onEnd();
      }

      return recognition;
    },

    /**
     * Xóa sạch bộ nhớ đệm tra cứu
     */
    clearCache() {
      _maziiCache.clear();
    },

    /**
     * Chuyển đổi chuỗi Hiragana sang Katakana
     */
    hiraganaToKatakana(str) {
      if (!str || typeof str !== 'string') return '';
      return str.replace(/[\u3041-\u3096]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) + 0x60));
    },

    /**
     * Chuyển đổi chuỗi Katakana sang Hiragana
     */
    katakanaToHiragana(str) {
      if (!str || typeof str !== 'string') return '';
      return str.replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
    },

    /**
     * Sinh các biến thể ngữ âm tiếng Nhật (Hiragana, Katakana, Trường âm Katakana) từ chuỗi nhập vào
     */
    toPhoneticVariants(raw) {
      if (!raw || typeof raw !== 'string') return { raw: '', hira: '', kata: '', kataLong: '' };
      const clean = raw.trim().toLowerCase();
      if (!clean) return { raw: '', hira: '', kata: '', kataLong: '' };
      const hasLatin = /[a-z]/.test(clean);
      const baseHira = hasLatin ? this.romajiToHiragana(clean) : this.katakanaToHiragana(clean);
      const baseKata = this.hiraganaToKatakana(baseHira);
      const kataLong = baseKata
        .replace(/([アカサタナハマヤラワガザダバパァャ])ア/g, '$1ー')
        .replace(/([イキシチニヒミリギジヂビピィ])イ/g, '$1ー')
        .replace(/([ウクスツヌフムユルグズヅブプゥュ])ウ/g, '$1ー')
        .replace(/([エケセテネヘメレゲゼデベペェ])(エ|イ)/g, '$1ー')
        .replace(/([オコソトノホモヨロゴゾドボポォョ])(オ|ウ)/g, '$1ー');
      return { raw: clean, hira: baseHira, kata: baseKata, kataLong };
    },

    /**
     * Phân tích ngược đệ quy đa tầng (Recursive BFS De-inflection, tối đa 3 lớp)
     * Chuyển động từ & tính từ chia thể về Thể từ điển gốc (N5-N4) kèm xác thực từ điển
     * @param {string} input Chuỗi tiếng Nhật (Kanji/Hiragana hoặc Romaji)
     * @param {object} options Tùy chọn { knownWords?: Set<string>, maxDepth?: number }
     * @returns {Array<{ root: string, formLabel: string, pos: string, group?: string, depth: number, verified: boolean, confidence: number }>}
     */
    deinflectJapanese(input, options = {}) {
      // Phase 1: Guard Clauses
      if (!input || typeof input !== 'string') return [];
      const trimmed = input.trim();
      if (!trimmed || trimmed.length < 2) return [];

      // Phase 2: Data Normalization
      const query = /^[a-zA-Z\s'’\-]+$/.test(trimmed)
        ? this.romajiToHiragana(trimmed).replace(/\s+/g, '')
        : this.katakanaToHiragana(trimmed);
      if (!query || query.length < 2) return [];

      const knownWords = options && options.knownWords instanceof Set ? options.knownWords : null;
      const maxDepth = (options && options.maxDepth) || 3;

      const iRowToU = { 'い': 'う', 'き': 'く', 'ぎ': 'ぐ', 'し': 'す', 'ち': 'つ', 'に': 'ぬ', 'び': 'ぶ', 'み': 'む', 'り': 'る' };
      const aRowToU = { 'わ': 'う', 'か': 'く', 'が': 'ぐ', 'さ': 'す', 'た': 'つ', 'な': 'ぬ', 'ば': 'ぶ', 'ま': 'む', 'ら': 'る' };
      const eRowToU = { 'え': 'う', 'け': 'く', 'げ': 'ぐ', 'せ': 'す', 'て': 'つ', 'ね': 'ぬ', 'べ': 'ぶ', 'め': 'む', 'れ': 'る' };
      const oRowToU = { 'お': 'う', 'こ': 'く', 'ご': 'ぐ', 'そ': 'す', 'と': 'つ', 'の': 'ぬ', 'ぼ': 'ぶ', 'も': 'む', 'ろ': 'る' };
      const A_ROW_CHARS = new Set(Object.keys(aRowToU));

      const COMMON_ICHIDAN_VERBS = new Set([
        '食べる', 'たべる', '見せる', 'みせる', '教える', 'おしえる', '開ける', 'あける', '閉める', 'しめる',
        '始める', 'はじめる', '止める', 'とめる', '覚える', 'おぼえる', '寝る', 'ねる', '出る', 'でる',
        '入れる', 'いれる', '忘れる', 'わすれる', '調べる', 'しらべる', '答える', 'こたえる', '考える', 'かんがえる',
        '続ける', 'つづける', '集める', 'あつめる', '決める', 'きめる', '慣れる', 'なれる', '疲れる', 'つかれる',
        '生まれる', 'うまれる', '晴れる', 'はれる', '見える', 'みえる', '聞こえる', 'きこえる', '出来る', 'できる',
        '点ける', 'つける', '付ける', '掛ける', 'かける', '上げる', 'あげる', 'くれる', '変える', 'かえる',
        '換える', '替える', '迎える', 'むかえる', '植える', 'うえる', '捨てる', 'すてる', '建てる', 'たてる',
        '育てる', 'そだてる', '並べる', 'ならべる', '比べる', 'くらべる', '遅れる', 'おくれる', '流れる', 'ながれる',
        '割れる', 'われる', '折れる', 'おれる', '切れる', 'きれる', '取れる', 'とれる', '売れる', 'うれる',
        '抜ける', 'ぬける', '助ける', 'たすける', '届ける', 'とどける', '片付ける', 'かたづける',
        '見つける', 'みつける', '出かける', 'でかける', '数える', 'かぞえる', '負ける', 'まける', '伝える', 'つたえる'
      ]);

      const SURU_BAD_PREFIX_RX = /(?:ませ|ません|で|っ|ん|い|き|ぎ|し|ち|に|び|み|り|く|な|か|た|れ|せ|え|け|げ|て|ね|べ|め)$/;
      const BOGUS_STEM_RX = /(?:ません|じゃ|では|たくな|なか)$/;

      const candidateMap = new Map();
      const recordCandidate = (rootWord, formLabel, pos, group, depth, baseConf) => {
        if (!rootWord || rootWord.length < 2 || rootWord === query) return;
        const verified = Boolean(knownWords && knownWords.has(rootWord.toLowerCase()));
        let score = baseConf;
        if (verified) score += 1.0;
        else if (BOGUS_STEM_RX.test(rootWord.slice(0, -1))) score -= 0.35;

        const existing = candidateMap.get(rootWord);
        if (!existing || score > existing.confidence) {
          candidateMap.set(rootWord, {
            root: rootWord,
            formLabel,
            pos,
            group: group || '',
            depth,
            verified,
            confidence: Number(score.toFixed(3))
          });
        }
      };

      // Phase 3: Bất quy tắc & Kính ngữ đặc biệt (ưu tiên cao nhất)
      const irregMap = [
        { suffixes: ['行っていませんでした', '行っていません', '行っていなかった', '行きます', '行きました', '行きません', '行きませんでした', '行けます', '行けません', '行って', '行っています', '行っている', '行っていた', '行ってる', '行った', '行かない', '行かなかった', '行こう', '行ける', '行けば', '行け', '行くな'], replace: '行く', label: 'Động từ đặc biệt (行く)', group: 'I' },
        { suffixes: ['いっていませんでした', 'いっていません', 'いっていなかった', 'いきます', 'いきました', 'いきません', 'いきませんでした', 'いけます', 'いけません', 'いって', 'いっています', 'いっている', 'いっていた', 'いってる', 'いった', 'いかない', 'いかなかった', 'いこう', 'いける', 'いけば', 'いけ', 'いくな'], replace: 'いく', label: 'Động từ đặc biệt (いく)', group: 'I' },
        { suffixes: ['来ていませんでした', '来ていません', '来ていなかった', '来させられた', '来させられる', '来ます', '来ました', '来ません', '来ませんでした', '来て', '来ています', '来ている', '来ていた', '来てる', '来た', '来ない', '来なかった', '来よう', '来られる', '来させる', '来れば', '来るな', '来い'], replace: '来る', label: 'Động từ Nhóm III (来る)', group: 'III' },
        { suffixes: ['きていませんでした', 'きていません', 'きていなかった', 'こさせられた', 'こさせられる', 'きます', 'きました', 'きません', 'きませんでした', 'きて', 'きています', 'きている', 'きていた', 'きてる', 'きた', 'こない', 'こなかった', 'こよう', 'こられる', 'こさせる', 'くれば', 'くるな', 'こい'], replace: 'くる', label: 'Động từ Nhóm III (くる)', group: 'III', requirePrefix: true },
        { suffixes: ['していませんでした', 'していなかった', 'しませんでした', 'します', 'しました', 'しません', 'しています', 'している', 'していた', 'してる', 'して', 'した', 'しない', 'しなかった', 'しよう', 'しましょう', 'しろ', 'できる', 'できます', 'される', 'させる', 'させられる', 'させられた', 'させられます', 'すれば', 'するな', 'しすぎる', 'しやすい', 'しにくい', 'しながら', 'せずに', 'しなさい', 'しそう'], replace: 'する', label: 'Động từ Nhóm III (する)', group: 'III', checkSuru: true },
        { suffixes: ['よくなかったです', 'よくなかった', 'よくないです', 'よくない', 'よかったです', 'よかった', 'よくて', 'よければ', 'よすぎる', 'よさそう', 'よく'], replace: 'いい', label: 'Tính từ đặc biệt (いい / よい)', group: '' },
        { suffixes: ['おっしゃいます', 'おっしゃいました', 'おっしゃった', 'おっしゃって'], replace: 'おっしゃる', label: 'Kính ngữ đặc biệt (おっしゃる)', group: 'I' },
        { suffixes: ['いらっしゃいます', 'いらっしゃいました', 'いらっしゃった', 'いらっしゃって'], replace: 'いらっしゃる', label: 'Kính ngữ đặc biệt (いらっしゃる)', group: 'I' },
        { suffixes: ['くださいます', 'くださいました', 'くださった', 'くださって', 'ください', '下さい'], replace: 'くださる', label: 'Kính ngữ đặc biệt (くださる)', group: 'I' },
        { suffixes: ['なさいます', 'なさいました', 'なさった', 'なさって'], replace: 'なさる', label: 'Kính ngữ đặc biệt (なさる)', group: 'I' },
        { suffixes: ['ございます', 'ございました'], replace: 'ござる', label: 'Kính ngữ đặc biệt (ございます)', group: 'I' }
      ];

      for (const ir of irregMap) {
        for (const sfx of ir.suffixes) {
          if (query === sfx || (query.endsWith(sfx) && sfx.length >= 2)) {
            const prefix = query.slice(0, query.length - sfx.length);
            if (ir.requirePrefix && prefix !== '' && !prefix.endsWith('て') && !prefix.endsWith('で')) continue;
            if (ir.checkSuru && prefix !== '' && SURU_BAD_PREFIX_RX.test(prefix)) continue;
            recordCandidate(prefix + ir.replace, `${ir.label} [${sfx}]`, ir.replace === 'いい' ? 'adj-i' : 'verb', ir.group, 1, 0.98);
          }
        }
      }

      // Sinh bước chuyển đệ quy 1 lớp cho BFS
      const expandStep = (form, stateType) => {
        const nexts = [];
        const pushStep = (word, label, pos, group, nextType, conf) => {
          if (!word || word.length < 2 || word === form) return;
          nexts.push({ word, label, pos, group, nextType, conf });
        };

        // 1. Tính từ な (ưu tiên trước để tránh じゃない -> じゃる)
        if (stateType === 'any' || stateType === 'adj-na') {
          const naRules = [
            { s: 'ではありませんでした', label: 'Tính từ な quá khứ phủ định', conf: 0.95 },
            { s: 'じゃありませんでした', label: 'Tính từ な quá khứ phủ định', conf: 0.95 },
            { s: 'ではなかった', label: 'Tính từ な quá khứ phủ định', conf: 0.95 },
            { s: 'じゃなかった', label: 'Tính từ な quá khứ phủ định', conf: 0.95 },
            { s: 'ではありません', label: 'Tính từ な phủ định', conf: 0.95 },
            { s: 'じゃありません', label: 'Tính từ な phủ định', conf: 0.95 },
            { s: 'ではない', label: 'Tính từ な phủ định', conf: 0.95 },
            { s: 'じゃない', label: 'Tính từ な phủ định', conf: 0.95 },
            { s: 'でした', label: 'Tính từ な quá khứ lịch sự', conf: 0.95 },
            { s: 'だった', label: 'Tính từ な quá khứ ngắn', conf: 0.95 },
            { s: 'なら', label: 'Điều kiện Tính từ な (〜なら)', conf: 0.88 },
            { s: 'で', label: 'Tính từ な nối câu (〜で)', conf: 0.72 },
            { s: 'に', label: 'Phó từ hóa Tính từ な (〜に)', conf: 0.72 }
          ];
          for (const na of naRules) {
            if (form.endsWith(na.s) && form.length > na.s.length) {
              const stem = form.slice(0, -na.s.length);
              if ((na.s === 'でした' || na.s === 'だった') && /(?:ません|まし|で)$/.test(stem)) continue;
              if (na.s === 'で' && (stem.length < 2 || /(?:ん|い|っ|し|き|ぎ|び|み|に)$/.test(stem))) continue;
              if (na.s === 'に' && (stem.length < 2 || /(?:ず|ま|な|せ)$/.test(stem))) continue;
              pushStep(stem, na.label, 'adj-na', '', 'dict', na.conf);
            }
          }
        }

        // 2. Tính từ い & chuỗi đuôi -たい/-ない chia theo kiểu tính từ い (VD: 食べたくなかった -> 食べたい -> 食べる)
        if (stateType === 'any' || stateType === 'adj-i') {
          const iAdjRules = [
            { s: 'くなかったです', label: 'Phủ định quá khứ (〜くなかった)', conf: 0.95 },
            { s: 'くなかった', label: 'Phủ định quá khứ (〜くなかった)', conf: 0.95 },
            { s: 'くないです', label: 'Phủ định (〜くない)', conf: 0.94 },
            { s: 'くない', label: 'Phủ định (〜くない)', conf: 0.94 },
            { s: 'かったです', label: 'Quá khứ (〜かった)', conf: 0.94 },
            { s: 'かった', label: 'Quá khứ (〜かった)', conf: 0.92 },
            { s: 'ければ', label: 'Điều kiện Tính từ い (〜ければ)', conf: 0.94 },
            { s: 'すぎます', label: 'Quá mức (〜すぎる)', conf: 0.91 },
            { s: 'すぎた', label: 'Quá mức quá khứ (〜すぎた)', conf: 0.91 },
            { s: 'すぎる', label: 'Quá mức (〜すぎる)', conf: 0.91 },
            { s: 'そうです', label: 'Có vẻ (〜そう)', conf: 0.89 },
            { s: 'そう', label: 'Có vẻ (〜そう)', conf: 0.88 },
            { s: 'くて', label: 'Nối câu (〜くて)', conf: 0.90 },
            { s: 'く', label: 'Phó từ hóa Tính từ い (〜く)', conf: 0.76 }
          ];
          for (const ia of iAdjRules) {
            if (form.endsWith(ia.s) && form.length > ia.s.length) {
              const stem = form.slice(0, -ia.s.length);
              if (ia.s === 'く' && !(/[一-龯]/.test(stem) || stem.length >= 2)) continue;
              if (stem.endsWith('た')) {
                pushStep(stem + 'い', ia.label, 'verb', '', 'tai', ia.conf);
              }
              pushStep(stem + 'い', ia.label, 'adj-i', '', 'dict', ia.conf);
            }
          }
        }

        // 3. Thể mong muốn 〜たい (chuyển tiếp từ たい -> động từ gốc)
        if (stateType === 'any' || stateType === 'tai') {
          const taiSuffixes = ['たいです', 'たい'];
          for (const ts of taiSuffixes) {
            if (form.endsWith(ts) && form.length > ts.length) {
              const stem = form.slice(0, -ts.length);
              if (stem !== '行') {
                pushStep(stem + 'る', 'Thể mong muốn (〜たい) (Nhóm II)', 'verb', 'II', 'verb', 0.88);
              }
              const last = stem.slice(-1);
              if (iRowToU[last]) {
                pushStep(stem.slice(0, -1) + iRowToU[last], 'Thể mong muốn (〜たい) (Nhóm I)', 'verb', 'I', 'verb', 0.91);
              }
            }
          }
        }

        if (stateType !== 'any' && stateType !== 'verb') return nexts;

        // 4. Đuôi ます lịch sự & Hậu tố N4 gắn sau gốc ます (すぎる / やすい / にくい / ながら / なさい / そう)
        const masuRules = [
          { s: 'ませんでした', label: 'Thể ます quá khứ phủ định', conf: 0.95 },
          { s: 'ましょう', label: 'Thể ます rủ rê (〜ましょう)', conf: 0.94 },
          { s: 'ました', label: 'Thể ます quá khứ (〜ました)', conf: 0.94 },
          { s: 'ません', label: 'Thể ます phủ định (〜ません)', conf: 0.94 },
          { s: 'ます', label: 'Thể lịch sự (〜ます)', conf: 0.93 },
          { s: 'すぎます', label: 'Quá mức (〜すぎる)', conf: 0.93 },
          { s: 'すぎた', label: 'Quá mức quá khứ (〜すぎた)', conf: 0.93 },
          { s: 'すぎる', label: 'Quá mức (〜すぎる)', conf: 0.93 },
          { s: 'やすい', label: 'Dễ làm (〜やすい)', conf: 0.92 },
          { s: 'にくい', label: 'Khó làm (〜にくい)', conf: 0.92 },
          { s: 'なさい', label: 'Mệnh lệnh nhẹ (〜なさい)', conf: 0.92 },
          { s: 'ながら', label: 'Vừa... vừa (〜ながら)', conf: 0.92 },
          { s: 'そうです', label: 'Có vẻ (〜そう)', conf: 0.90 },
          { s: 'そう', label: 'Có vẻ (〜そう)', conf: 0.90 }
        ];
        for (const m of masuRules) {
          if (form.endsWith(m.s) && form.length > m.s.length) {
            const stem = form.slice(0, -m.s.length);
            if (stem !== '行') {
              pushStep(stem + 'る', `${m.label} (Nhóm II)`, 'verb', 'II', 'verb', 0.90);
            }
            const last = stem.slice(-1);
            if (iRowToU[last]) {
              pushStep(stem.slice(0, -1) + iRowToU[last], `${m.label} (Nhóm I)`, 'verb', 'I', 'verb', m.conf);
            }
          }
        }

        // 5. Đuôi phủ định 〜ない, 〜ずに & nghĩa vụ (sắp xếp dài -> ngắn, chặn じゃ/では/く)
        const naiRules = [
          { s: 'なければなりません', label: 'Thể nghĩa vụ (〜なければならない)', conf: 0.95 },
          { s: 'なければならない', label: 'Thể nghĩa vụ (〜なければならない)', conf: 0.95 },
          { s: 'ないといけない', label: 'Thể nghĩa vụ (〜ないといけない)', conf: 0.95 },
          { s: 'なくてもいい', label: 'Thể không cần (〜なくてもいい)', conf: 0.95 },
          { s: 'ないでください', label: 'Thể yêu cầu phủ định (〜ないで)', conf: 0.95 },
          { s: 'なければ', label: 'Thể điều kiện phủ định (〜なければ)', conf: 0.93 },
          { s: 'なかった', label: 'Thể quá khứ phủ định (〜なかった)', conf: 0.94 },
          { s: 'ないで', label: 'Phủ định nối câu (〜ないで)', conf: 0.92 },
          { s: 'なきゃ', label: 'Khẩu ngữ nghĩa vụ (〜なきゃ)', conf: 0.91 },
          { s: 'ずに', label: 'Không làm (〜ずに)', conf: 0.93 },
          { s: 'ない', label: 'Thể phủ định ngắn (〜ない)', conf: 0.92 },
          { s: 'ず', label: 'Không làm (〜ず)', conf: 0.88 }
        ];
        for (const ns of naiRules) {
          if (form.endsWith(ns.s) && form.length > ns.s.length) {
            const stem = form.slice(0, -ns.s.length);
            if (/(?:じゃ|では|く|てい|でい)$/.test(stem)) continue;
            const last = stem.slice(-1);
            if (aRowToU[last]) {
              pushStep(stem.slice(0, -1) + aRowToU[last], `${ns.label} (Nhóm I)`, 'verb', 'I', 'verb', ns.conf);
            }
            const ichiConf = A_ROW_CHARS.has(last) ? 0.62 : ns.conf - 0.02;
            if (stem !== '行') {
              pushStep(stem + 'る', `${ns.label} (Nhóm II)`, 'verb', 'II', 'verb', ichiConf);
            }
          }
        }

        // 6. Godan て/た/ている/てる/ちゃう/てある/てくる/ていく/てくれる/てあげる/てもらう
        const godanTeRules = [
          { suffixes: ['ってしまいます', 'ってしまった', 'ってしまう', 'っちゃった', 'っちゃう', 'っていませんでした', 'っていません', 'っていなかった', 'っています', 'っている', 'っていた', 'っていない', 'ってる', 'ってた', 'ってください', 'ってもいい', 'ってはいけない', 'ってみる', 'ってみた', 'っておく', 'っておきます', 'ってある', 'ってあります', 'ってあった', 'ってくる', 'ってきた', 'ってきます', 'っていく', 'っていった', 'っていきます', 'ってあげる', 'ってあげた', 'ってくれる', 'ってくれた', 'ってもらう', 'ってもらった', 'って'], endings: ['う', 'つ', 'る'], label: 'Thể て/trợ động từ (〜って)', conf: 0.91 },
          { suffixes: ['ったことがあります', 'ったほうがいい', 'ったら', 'った'], endings: ['う', 'つ', 'る'], label: 'Thể た quá khứ (〜った)', conf: 0.74 },
          { suffixes: ['んでしまいます', 'んでしまった', 'んでしまう', 'んじゃった', 'んじゃう', 'んでいませんでした', 'んでいません', 'んでいなかった', 'んでいます', 'んでいる', 'んでいた', 'んでいない', 'んでる', 'んでた', 'んでください', 'んでもいい', 'んでみる', 'んでみた', 'んでおく', 'んでおきます', 'んである', 'んであります', 'んであった', 'んでくる', 'んできた', 'んできます', 'んでいく', 'んでいった', 'んでいきます', 'んであげる', 'んであげた', 'んでくれる', 'んでくれた', 'んでもらう', 'んでもらった', 'んで'], endings: ['む', 'ぶ', 'ぬ'], label: 'Thể て/trợ động từ (〜んで)', conf: 0.92 },
          { suffixes: ['んだことがあります', 'んだほうがいい', 'んだら', 'んだ'], endings: ['む', 'ぶ', 'ぬ'], label: 'Thể た quá khứ (〜んだ)', conf: 0.88 },
          { suffixes: ['いてしまいます', 'いてしまった', 'いてしまう', 'いちゃった', 'いちゃう', 'いていませんでした', 'いていません', 'いていなかった', 'いています', 'いている', 'いていた', 'いていない', 'いてる', 'いてた', 'いてください', 'いてもいい', 'いてみる', 'いてみた', 'いておく', 'いておきます', 'いてある', 'いてあります', 'いてあった', 'いてくる', 'いてきた', 'いてきます', 'いていく', 'いていった', 'いていきます', 'いてあげる', 'いてあげた', 'いてくれる', 'いてくれた', 'いてもらう', 'いてもらった', 'いて'], endings: ['く'], label: 'Thể て/trợ động từ (〜いて)', conf: 0.92 },
          { suffixes: ['いたことがあります', 'いたほうがいい', 'いたら', 'いた'], endings: ['く'], label: 'Thể た quá khứ (〜いた)', conf: 0.88 },
          { suffixes: ['いでしまいます', 'いでしまった', 'いでしまう', 'いじゃった', 'いじゃう', 'いでいませんでした', 'いでいません', 'いでいなかった', 'いでいます', 'いでいる', 'いでいた', 'いでいない', 'いでる', 'いでた', 'いでください', 'いでみる', 'いでおく', 'いである', 'いでくる', 'いできた', 'いでいく', 'いでいった', 'いであげる', 'いでくれる', 'いでもらう', 'いで'], endings: ['ぐ'], label: 'Thể て/trợ động từ (〜いで)', conf: 0.92 },
          { suffixes: ['いだことがあります', 'いだら', 'いだ'], endings: ['ぐ'], label: 'Thể た quá khứ (〜いだ)', conf: 0.88 },
          { suffixes: ['してしまいます', 'してしまった', 'してしまう', 'しちゃった', 'しちゃう', 'していませんでした', 'していません', 'していなかった', 'しています', 'している', 'していた', 'していない', 'してる', 'してた', 'してください', 'してもいい', 'してみる', 'してみた', 'しておく', 'しておきます', 'してある', 'してあります', 'してあった', 'してくる', 'してきた', 'してきます', 'していく', 'していった', 'していきます', 'してあげる', 'してあげた', 'してくれる', 'してくれた', 'してもらう', 'してもらった', 'して'], endings: ['す'], label: 'Thể て/trợ động từ (〜して)', conf: 0.90 },
          { suffixes: ['したことがあります', 'したら', 'した'], endings: ['す'], label: 'Thể た quá khứ (〜した)', conf: 0.84 }
        ];
        for (const rule of godanTeRules) {
          for (const sfx of rule.suffixes) {
            if (form.endsWith(sfx) && form.length > sfx.length) {
              const base = form.slice(0, -sfx.length);
              if (sfx === 'った' && /(?:なか|か)$/.test(base)) continue;
              if ((sfx === 'した' || sfx === 'して') && /(?:まし|ませんで|で)$/.test(base)) continue;
              for (const endChar of rule.endings) {
                pushStep(base + endChar, `${rule.label} (Nhóm I)`, 'verb', 'I', 'verb', rule.conf);
              }
            }
          }
        }

        // 7. Ichidan て/た/ている/てる/ちゃう/てある/てくる/ていく/てくれる & Khả năng/Bị động/Sai khiến/Điều kiện/Mệnh lệnh
        const ichidanRules = [
          { s: 'てしまいます', label: 'Hoàn tất / Lỡ làm (〜てしまう)', conf: 0.93 },
          { s: 'てしまった', label: 'Đã lỡ làm (〜てしまった)', conf: 0.93 },
          { s: 'てしまう', label: 'Hoàn tất / Lỡ làm (〜てしまう)', conf: 0.93 },
          { s: 'ちゃった', label: 'Khẩu ngữ lỡ làm (〜ちゃった)', conf: 0.92 },
          { s: 'ちゃう', label: 'Khẩu ngữ lỡ làm (〜ちゃう)', conf: 0.91 },
          { s: 'ていませんでした', label: 'Tiếp diễn quá khứ phủ định', conf: 0.93 },
          { s: 'ていません', label: 'Tiếp diễn phủ định (〜ていません)', conf: 0.93 },
          { s: 'ていなかった', label: 'Tiếp diễn quá khứ phủ định', conf: 0.93 },
          { s: 'ています', label: 'Thể tiếp diễn (〜ています)', conf: 0.93 },
          { s: 'ていない', label: 'Tiếp diễn phủ định (〜ていない)', conf: 0.92 },
          { s: 'ていた', label: 'Tiếp diễn quá khứ (〜ていた)', conf: 0.92 },
          { s: 'ている', label: 'Thể tiếp diễn (〜ている)', conf: 0.92 },
          { s: 'てる', label: 'Tiếp diễn khẩu ngữ (〜てる)', conf: 0.90 },
          { s: 'てた', label: 'Tiếp diễn quá khứ khẩu ngữ (〜てた)', conf: 0.89 },
          { s: 'てください', label: 'Thể yêu cầu (〜てください)', conf: 0.93 },
          { s: 'てもいい', label: 'Thể xin phép (〜てもいい)', conf: 0.93 },
          { s: 'てはいけない', label: 'Thể cấm đoán (〜てはいけない)', conf: 0.93 },
          { s: 'てみます', label: 'Làm thử (〜てみる)', conf: 0.92 },
          { s: 'てみた', label: 'Đã làm thử (〜てみた)', conf: 0.92 },
          { s: 'てみる', label: 'Làm thử (〜てみる)', conf: 0.92 },
          { s: 'ておきます', label: 'Làm sẵn (〜ておく)', conf: 0.92 },
          { s: 'ておく', label: 'Làm sẵn (〜ておく)', conf: 0.92 },
          { s: 'てあります', label: 'Trạng thái có sẵn (〜てある)', conf: 0.92 },
          { s: 'てあった', label: 'Trạng thái quá khứ (〜てあった)', conf: 0.92 },
          { s: 'てある', label: 'Trạng thái có sẵn (〜てある)', conf: 0.92 },
          { s: 'てきます', label: 'Làm rồi đến / biến đổi (〜てくる)', conf: 0.92 },
          { s: 'てきた', label: 'Đã làm rồi đến (〜てきた)', conf: 0.92 },
          { s: 'てくる', label: 'Làm rồi đến / biến đổi (〜てくる)', conf: 0.92 },
          { s: 'ていきます', label: 'Tiếp tục đi (〜ていく)', conf: 0.92 },
          { s: 'ていった', label: 'Đã tiếp tục đi (〜ていった)', conf: 0.92 },
          { s: 'ていく', label: 'Tiếp tục đi (〜ていく)', conf: 0.92 },
          { s: 'てくれる', label: 'Làm giúp cho mình (〜てくれる)', conf: 0.92 },
          { s: 'てくれた', label: 'Đã làm giúp cho mình (〜てくれた)', conf: 0.92 },
          { s: 'てあげる', label: 'Làm giúp cho người khác (〜てあげる)', conf: 0.92 },
          { s: 'てあげた', label: 'Đã làm giúp cho người khác', conf: 0.92 },
          { s: 'てもらう', label: 'Nhờ ai làm giúp (〜てもらう)', conf: 0.92 },
          { s: 'てもらった', label: 'Đã nhờ ai làm giúp', conf: 0.92 },
          { s: 'たことがあります', label: 'Thể kinh nghiệm (〜たことがある)', conf: 0.93 },
          { s: 'たほうがいい', label: 'Thể khuyên bảo (〜たほうがいい)', conf: 0.93 },
          { s: 'させられる', label: 'Thể Bị động Sai khiến (〜させられる)', conf: 0.93 },
          { s: 'させられます', label: 'Thể Bị động Sai khiến (〜させられます)', conf: 0.93 },
          { s: 'られる', label: 'Thể Khả năng / Bị động (〜られる)', conf: 0.90 },
          { s: 'られます', label: 'Thể Khả năng / Bị động (〜られます)', conf: 0.90 },
          { s: 'させる', label: 'Thể Sai khiến (〜させる)', conf: 0.89 },
          { s: 'させます', label: 'Thể Sai khiến (〜させます)', conf: 0.89 },
          { s: 'れば', label: 'Thể Điều kiện (〜ば) (Nhóm II)', conf: 0.93 },
          { s: 'よう', label: 'Thể Ý chí (〜よう)', conf: 0.86 },
          { s: 'たら', label: 'Điều kiện giả định (〜たら)', conf: 0.85 },
          { s: 'れる', label: 'Khả năng khẩu ngữ (ら抜き)', conf: 0.84 },
          { s: 'て', label: 'Thể て (Nhóm II)', conf: 0.86 },
          { s: 'た', label: 'Thể た quá khứ (Nhóm II)', conf: 0.80 },
          { s: 'ろ', label: 'Thể Mệnh lệnh (〜ろ) (Nhóm II)', conf: 0.88 }
        ];
        for (const ic of ichidanRules) {
          if (form.endsWith(ic.s) && form.length > ic.s.length) {
            const stem = form.slice(0, -ic.s.length);
            if ((ic.s === 'た' || ic.s === 'て') && /(?:まし|ませんで|なかっ|かっ|く|じゃ|では|てい|でい|ちゃっ|っ|ん)$/.test(stem)) {
              continue;
            }
            if (ic.s === 'れる' && (stem.length < 2 || A_ROW_CHARS.has(stem.slice(-1)))) {
              continue;
            }
            if (stem !== '行') {
              pushStep(stem + 'る', ic.label, 'verb', 'II', 'verb', ic.conf);
            }
          }
        }

        // 8. Bị động / Sai khiến / Sai khiến-Bị động rút gọn / Điều kiện / Mệnh lệnh / Cấm chỉ Nhóm I
        const godanVoiceRules = [
          { s: 'される', label: 'Thể Sai khiến–Bị động rút gọn (〜される)', conf: 0.92 },
          { s: 'された', label: 'Sai khiến–Bị động rút gọn quá khứ', conf: 0.92 },
          { s: 'されます', label: 'Sai khiến–Bị động rút gọn lịch sự', conf: 0.92 },
          { s: 'れる', label: 'Thể Bị động Nhóm I (〜れる)', conf: 0.86 },
          { s: 'せる', label: 'Thể Sai khiến Nhóm I (〜せる)', conf: 0.86 }
        ];
        for (const gv of godanVoiceRules) {
          if (form.endsWith(gv.s) && form.length > gv.s.length) {
            const stem = form.slice(0, -gv.s.length);
            const last = stem.slice(-1);
            if (aRowToU[last]) {
              if (gv.s.startsWith('さ') && last === 'さ') continue;
              pushStep(stem.slice(0, -1) + aRowToU[last], gv.label, 'verb', 'I', 'verb', gv.conf);
            }
          }
        }

        if (form.endsWith('ば') && form.length >= 3) {
          const prev = form.slice(-2, -1);
          if (eRowToU[prev]) {
            pushStep(form.slice(0, -2) + eRowToU[prev], 'Thể Điều kiện (〜ば) (Nhóm I)', 'verb', 'I', 'verb', 0.94);
          }
        }

        if (form.endsWith('な') && form.length >= 3) {
          const base = form.slice(0, -1);
          if (/[うくぐすつぬぶむる]$/.test(base)) {
            pushStep(base, 'Thể Cấm chỉ (〜な)', 'verb', '', 'dict', 0.89);
          }
        }

        if (form.length >= 2) {
          const lastCh = form.slice(-1);
          if (eRowToU[lastCh] && lastCh !== 'て' && lastCh !== 'で' && (/[一-龯]/.test(form.slice(0, -1)) || form.length >= 3)) {
            pushStep(form.slice(0, -1) + eRowToU[lastCh], 'Thể Mệnh lệnh (Nhóm I)', 'verb', 'I', 'dict', 0.78);
          }
        }

        if (form.endsWith('る') && form.length >= 3 && !COMMON_ICHIDAN_VERBS.has(form)) {
          const prev = form.slice(-2, -1);
          if (eRowToU[prev]) {
            pushStep(form.slice(0, -2) + eRowToU[prev], 'Thể Khả năng Nhóm I (〜える)', 'verb', 'I', 'verb', 0.72);
          }
        }
        if (form.endsWith('う') && !form.endsWith('そう') && form.length >= 3) {
          const prev = form.slice(-2, -1);
          if (oRowToU[prev]) {
            pushStep(form.slice(0, -2) + oRowToU[prev], 'Thể Ý chí Nhóm I (〜おう)', 'verb', 'I', 'verb', 0.78);
          }
        }

        return nexts;
      };

      // Phase 3b: BFS đa tầng (tối đa maxDepth = 3)
      const queue = [{ word: query, stateType: 'any', depth: 0, chain: [], conf: 1.0 }];
      const visitedStates = new Set([`${query}|any`]);
      let stepsProcessed = 0;

      while (queue.length > 0 && stepsProcessed < 60) {
        const cur = queue.shift();
        stepsProcessed++;
        if (cur.depth >= maxDepth) continue;

        const nextSteps = expandStep(cur.word, cur.stateType);
        for (const st of nextSteps) {
          const nextDepth = cur.depth + 1;
          const nextConf = cur.conf * st.conf;
          const combinedLabel = cur.chain.length > 0 ? `${cur.chain[0]} → ${st.label}` : st.label;
          recordCandidate(st.word, combinedLabel, st.pos, st.group, nextDepth, nextConf);

          if (st.nextType !== 'dict' && nextDepth < maxDepth) {
            const stateKey = `${st.word}|${st.nextType}`;
            if (!visitedStates.has(stateKey)) {
              visitedStates.add(stateKey);
              queue.push({
                word: st.word,
                stateType: st.nextType,
                depth: nextDepth,
                chain: cur.chain.length > 0 ? [...cur.chain, st.label] : [st.label],
                conf: nextConf
              });
            }
          }
        }
      }

      // Phase 4: Xếp hạng ưu tiên: 1. Khớp từ điển thật (verified) -> 2. Confidence -> 3. Độ nông của chuỗi
      const sorted = Array.from(candidateMap.values()).sort((a, b) => {
        if (a.verified !== b.verified) return a.verified ? -1 : 1;
        if (Math.abs(b.confidence - a.confidence) > 0.001) return b.confidence - a.confidence;
        return a.depth - b.depth;
      });

      return sorted.slice(0, 6);
    },

    /**
     * Tính khoảng cách chỉnh sửa Levenshtein có giới hạn (Bounded Damerau-Levenshtein) để bắt lỗi gõ phím
     */
    computeEditDistance(a, b, maxDist = 2) {
      if (!a || !b) return 99;
      if (a === b) return 0;
      const lenA = a.length;
      const lenB = b.length;
      if (Math.abs(lenA - lenB) > maxDist) return maxDist + 1;
      const dp = Array.from({ length: lenA + 1 }, () => new Array(lenB + 1).fill(0));
      for (let i = 0; i <= lenA; i++) dp[i][0] = i;
      for (let j = 0; j <= lenB; j++) dp[0][j] = j;
      for (let i = 1; i <= lenA; i++) {
        let rowMin = 99;
        for (let j = 1; j <= lenB; j++) {
          const cost = a[i - 1] === b[j - 1] ? 0 : 1;
          dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
          if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
            dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
          }
          if (dp[i][j] < rowMin) rowMin = dp[i][j];
        }
        if (rowMin > maxDist) return maxDist + 1;
      }
      return dp[lenA][lenB];
    },

    /**
     * Phân tích cú pháp truy vấn tìm kiếm Master (Command DSL & Shortcut Parser)
     * Hỗ trợ: @vocab, @kanji, @grammar, @kaiwa, @ref, @exam, @dokkai, @quiz, @radical
     * và phím tắt điều hướng nhanh: "bài 15", "b15", "kaiwa 5", "kanji 10", "đề n5", "kính ngữ"...
     */
    parseSearchDSL(rawQuery) {
      if (!rawQuery || typeof rawQuery !== 'string') {
        return { raw: '', cleanQuery: '', scope: 'all', directCommand: null };
      }
      const trimmed = rawQuery.trim();
      let scope = 'all';
      let cleanQuery = trimmed;

      const prefixMap = {
        '@vocab': 'vocab', '@tu': 'vocab', '@tuvung': 'vocab', 'v:': 'vocab',
        '@kanji': 'kanji', '@han': 'kanji', 'k:': 'kanji',
        '@grammar': 'grammar', '@nguphap': 'grammar', 'g:': 'grammar',
        '@kaiwa': 'kaiwa', '@hoithoai': 'kaiwa',
        '@ref': 'ref', '@tracuu': 'ref', '@bang': 'ref',
        '@exam': 'exam', '@thi': 'exam', '@jlpt': 'exam',
        '@dokkai': 'dokkai', '@doc': 'dokkai',
        '@quiz': 'quiz', '@baitap': 'quiz',
        '@radical': 'radical', '@bothu': 'radical'
      };

      const firstToken = trimmed.split(/\s+/)[0].toLowerCase();
      if (prefixMap[firstToken]) {
        scope = prefixMap[firstToken];
        cleanQuery = trimmed.slice(firstToken.length).trim();
      } else if (firstToken.startsWith('@') || firstToken.includes(':')) {
        const nav = (root && root.NavigationEngine) || (typeof NavigationEngine !== 'undefined' ? NavigationEngine : null);
        if (nav && typeof nav.resolveSearchScope === 'function') {
          const pluginScope = nav.resolveSearchScope(firstToken);
          if (pluginScope) {
            scope = pluginScope;
            cleanQuery = trimmed.slice(firstToken.length).trim();
          }
        }
      }

      const norm = cleanQuery.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
      let directCommand = null;

      const lessonMatch = norm.match(/^(?:bai|bai hoc|lesson|b)\s*(\d{1,2})$/);
      const kaiwaMatch = norm.match(/^(?:kaiwa|hoi thoai|ht)\s*(\d{1,2})$/);
      const kanjiMatch = norm.match(/^(?:kanji|chu han|ch)\s*(\d{1,2})$/);
      const quizMatch = norm.match(/^(?:quiz|bai tap|trac nghiem|bt)\s*(\d{1,2})$/);
      const dokkaiMatch = norm.match(/^(?:dokkai|doc hieu|dh)\s*(\d{1,2})$/);

      if (lessonMatch) {
        const n = Math.max(1, Math.min(50, parseInt(lessonMatch[1], 10)));
        directCommand = { targetId: `bai-${n}`, title: `Mở nhanh: Bài ${n} (Từ vựng & Ngữ pháp)`, category: 'Điều Hướng Nhanh', badge: `Bài ${n}` };
      } else if (kaiwaMatch) {
        const n = Math.max(1, Math.min(50, parseInt(kaiwaMatch[1], 10)));
        directCommand = { targetId: `kaiwa-${n}`, title: `Mở nhanh: Hội thoại Kaiwa Bài ${n}`, category: 'Điều Hướng Nhanh', badge: `Kaiwa ${n}` };
      } else if (kanjiMatch) {
        const n = Math.max(1, Math.min(50, parseInt(kanjiMatch[1], 10)));
        directCommand = { targetId: `kanji-${n}`, title: `Mở nhanh: Chữ Hán & Mẹo nhớ Bài ${n}`, category: 'Điều Hướng Nhanh', badge: `Kanji ${n}` };
      } else if (quizMatch) {
        const n = Math.max(1, Math.min(50, parseInt(quizMatch[1], 10)));
        directCommand = { targetId: `quiz-${n}`, title: `Mở nhanh: Trắc nghiệm Phản xạ Bài ${n}`, category: 'Điều Hướng Nhanh', badge: `Quiz ${n}` };
      } else if (dokkaiMatch) {
        const n = Math.max(1, Math.min(50, parseInt(dokkaiMatch[1], 10)));
        directCommand = { targetId: `dokkai-${n}`, title: `Mở nhanh: Đọc hiểu Dokkai Bài ${n}`, category: 'Điều Hướng Nhanh', badge: `Dokkai ${n}` };
      } else {
        const nav = (root && root.NavigationEngine) || (typeof NavigationEngine !== 'undefined' ? NavigationEngine : null);
        if (nav && typeof nav.resolveRegisteredDirectCommand === 'function') {
          directCommand = nav.resolveRegisteredDirectCommand(norm);
        }
      }

      return { raw: trimmed, cleanQuery, scope, directCommand };
    }
  };

  // Xuất bản đa môi trường UMD
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DictionaryEngine;
  }
  if (root) {
    root.DictionaryEngine = DictionaryEngine;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));

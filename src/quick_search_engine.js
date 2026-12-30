/**
 * Minna no Nihongo N5-N4 — Quick Search V2 Engine
 * Extracted from app.js to improve maintainability (Decoupled Data-Logic + Adapter Facade).
 */
(function (root) {
  'use strict';

  const QUICK_SEARCH_HISTORY_KEY = 'minna_quick_search_history_v1';

  const SEARCH_SCOPE_TABS = [
    { id: 'all', label: 'Tất cả' },
    { id: 'vocab', label: 'Từ vựng' },
    { id: 'kanji', label: 'Chữ Hán' },
    { id: 'grammar', label: 'Ngữ pháp' },
    { id: 'kaiwa', label: 'Kaiwa' },
    { id: 'ref', label: 'Tra cứu' }
  ];

  function _getDeps(deps) {
    if (deps && typeof deps === 'object') return deps;
    return (typeof root.getQuickSearchDeps === 'function') ? root.getQuickSearchDeps() : {};
  }

  function _escapeHtml(str, deps) {
    if (deps && typeof deps.escapeHtml === 'function') return deps.escapeHtml(str);
    if (typeof root.escapeHtml === 'function') return root.escapeHtml(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeSearch(str) {
    if (!str) return '';
    return String(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
  }

  function getQuickSearchHistory() {
    try {
      const se = root.StorageEngine;
      if (se && typeof se.secureGetJson === 'function') {
        const arr = se.secureGetJson(QUICK_SEARCH_HISTORY_KEY, []);
        return Array.isArray(arr) ? arr.slice(0, 8) : [];
      }
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(QUICK_SEARCH_HISTORY_KEY) : null;
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
    } catch (_e) {
      return [];
    }
  }

  function saveQuickSearchHistory(term) {
    if (!term || typeof term !== 'string') return;
    const clean = term.trim();
    if (!clean || clean.length < 1) return;
    try {
      const list = getQuickSearchHistory().filter(x => x && x.toLowerCase() !== clean.toLowerCase());
      list.unshift(clean);
      const trimmed = list.slice(0, 8);
      const se = root.StorageEngine;
      if (se && typeof se.secureSet === 'function') {
        se.secureSet(QUICK_SEARCH_HISTORY_KEY, JSON.stringify(trimmed));
      } else if (typeof localStorage !== 'undefined') {
        localStorage.setItem(QUICK_SEARCH_HISTORY_KEY, JSON.stringify(trimmed));
      }
    } catch (_e) {}
  }

  function clearQuickSearchHistory() {
    try {
      const se = root.StorageEngine;
      if (se && typeof se.secureSet === 'function') {
        se.secureSet(QUICK_SEARCH_HISTORY_KEY, JSON.stringify([]));
      } else if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(QUICK_SEARCH_HISTORY_KEY);
      }
    } catch (_e) {}
  }

  function highlightMatchedSnippet(text, query, deps) {
    const d = _getDeps(deps);
    const safeText = _escapeHtml(String(text || ''), d);
    if (!query || typeof query !== 'string') return safeText;
    const cleanQ = query.trim().replace(/^(?:@[a-z0-9_-]+|[a-z0-9_-]+:)\s*/i, '');
    if (!cleanQ || cleanQ.length < 2) return safeText;
    try {
      const escapedQ = _escapeHtml(cleanQ, d).replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      const rx = new RegExp(`(${escapedQ})`, 'ig');
      return safeText.replace(rx, '<mark class="search-hl-mark">$1</mark>');
    } catch (_e) {
      return safeText;
    }
  }

  function scoreMasterTextField(text, ctx, weight = 1.0, deps) {
    if (!text) return 0;
    const d = _getDeps(deps);
    const scoreDictMatch = d.scoreDictMatch || root.scoreDictMatch;
    if (typeof scoreDictMatch !== 'function') return 0;

    const rawStr = String(text);
    const lower = rawStr.toLowerCase();
    const norm = normalizeSearch(rawStr);
    const { queryLower, queryNoTone, hasTone, phonetics, deinflected } = ctx || {};
    if (!queryNoTone && !queryLower) return 0;

    let base = scoreDictMatch(lower, queryLower, norm, queryNoTone, hasTone);
    if (phonetics) {
      if (phonetics.hira && phonetics.hira !== queryLower) {
        base = Math.max(base, scoreDictMatch(lower, phonetics.hira, lower, phonetics.hira, true));
      }
      if (phonetics.kata && phonetics.kata !== queryLower) {
        base = Math.max(base, scoreDictMatch(lower, phonetics.kata, lower, phonetics.kata, true));
      }
      if (phonetics.kataLong && phonetics.kataLong !== phonetics.kata) {
        base = Math.max(base, scoreDictMatch(lower, phonetics.kataLong, lower, phonetics.kataLong, true));
      }
    }
    if (Array.isArray(deinflected) && deinflected.length > 0) {
      for (const item of deinflected) {
        if (item.root && (lower === item.root || lower.includes(item.root))) {
          base = Math.max(base, lower === item.root ? 185 : 115);
        }
      }
    }
    return Math.round(base * weight);
  }

  function searchEverything(keyword, scopeOverride = null, deps) {
    if (!keyword || typeof keyword !== 'string') return [];
    const d = _getDeps(deps);
    const getCtx = d.getMasterSearchContext || root.getMasterSearchContext;
    if (typeof getCtx !== 'function') return [];

    const ctx = getCtx(keyword);
    const activeScope = (scopeOverride && scopeOverride !== 'all') ? scopeOverride : (ctx.dsl.scope || 'all');
    const query = ctx.queryNoTone;
    const raw = ctx.queryLower;
    const hiraQ = (ctx.phonetics && ctx.phonetics.hira) || raw;
    const navEngine = d.NavigationEngine || root.NavigationEngine;
    const rootScope = d.rootScope || root;
    const cleanSpeechText = d.cleanSpeechText || root.cleanSpeechText || (s => String(s || ''));
    const hasKanjiCharacter = d.hasKanjiCharacter || root.hasKanjiCharacter || (() => false);
    const stripRubyText = d.stripRubyText || root.stripRubyText || (s => String(s || '').replace(/<rt>[\s\S]*?<\/rt>/g, '').replace(/<[^>]+>/g, ''));

    const lessonsData = typeof d.getLessonsData === 'function' ? d.getLessonsData() : root.lessonsData;
    const kaiwaLessonsData = typeof d.getKaiwaLessonsData === 'function' ? d.getKaiwaLessonsData() : root.kaiwaLessonsData;
    const kanjiLessonsData = typeof d.getKanjiLessonsData === 'function' ? d.getKanjiLessonsData() : root.kanjiLessonsData;
    const radicalsData = typeof d.getRadicalsData === 'function' ? d.getRadicalsData() : root.radicalsData;
    const dokkaiData = typeof d.getDokkaiData === 'function' ? d.getDokkaiData() : root.dokkaiData;
    const practiceQuizData = typeof d.getPracticeQuizData === 'function' ? d.getPracticeQuizData() : root.practiceQuizData;
    const refData = typeof d.getReferenceHubData === 'function' ? d.getReferenceHubData() : root.REFERENCE_HUB_DATA;
    const searchIndex = typeof d.getSearchIndex === 'function' ? d.getSearchIndex() : root.SEARCH_INDEX;

    const results = [];
    const seenKeys = new Set();

    const pushScored = (item) => {
      if (!item || !item.title || !item.targetId) return;
      if (activeScope !== 'all' && item.scope && item.scope !== activeScope && item.scope !== 'direct') return;
      const dedupKey = `${item.category}|${item.targetId}|${item.title}`;
      if (seenKeys.has(dedupKey)) return;
      seenKeys.add(dedupKey);
      results.push(item);
    };

    const scoreField = (txt, weight) => scoreMasterTextField(txt, ctx, weight, d);

    // 0. Lệnh điều hướng trực tiếp (VD: "bài 12", "kaiwa 5", "kanji 10")
    if (ctx.dsl.directCommand) {
      const cmd = ctx.dsl.directCommand;
      pushScored({
        category: cmd.category,
        scope: 'direct',
        title: cmd.title,
        sub: `Nhảy thẳng tới ${cmd.badge} • Phím tắt điều hướng Master`,
        targetId: cmd.targetId,
        highlight: '',
        score: 2500
      });
    }

    // Nếu người dùng chỉ gõ tiền tố lệnh (VD: "@kaiwa", "@ref", "@kanji") mà chưa gõ từ khóa phụ
    if (!query && activeScope !== 'all') {
      const scopeDefaults = {
        vocab: { category: 'Bài Học', title: 'Từ Vựng & Ngữ Pháp Bài 1', sub: 'Gõ thêm từ vựng, Romaji hoặc nghĩa tiếng Việt', targetId: 'bai-1' },
        kanji: { category: 'Chữ Hán & Mẹo Nhớ', title: 'Chữ Hán & Mẹo Nhớ Bài 1', sub: 'Gõ chữ Hán, âm Hán-Việt hoặc nghĩa để lọc', targetId: 'kanji-1' },
        grammar: { category: 'Ngữ Pháp', title: 'Ngữ Pháp Trọng Tâm Bài 1', sub: 'Gõ mẫu câu ngữ pháp N5 - N4 để tra cứu', targetId: 'bai-1' },
        kaiwa: { category: 'Hội Thoại Kaiwa', title: 'Hội Thoại Kaiwa Bài 1: はじめまして', sub: '50 bài hội thoại thực tế & Luyện tập C', targetId: 'kaiwa-1' },
        ref: { category: 'Bảng Tra Cứu', title: 'Tra Cứu Kiến Thức Nhanh (5 Chuyên Đề)', sub: 'Kana, Lượng từ, 16 cặp Trợ từ, Thời gian & Kính ngữ', targetId: 'ref-kana' },
        exam: { category: 'Đề Thi JLPT', title: 'Phòng Thi Thử JLPT N5 & N4 (50 Đề)', sub: 'Luyện đề chuẩn cấu trúc JLPT có bấm giờ', targetId: 'exam' },
        dokkai: { category: 'Đọc Hiểu', title: 'Đọc Hiểu Dokkai Bài 1', sub: '150 đoạn song ngữ · 3 mức mỗi bài', targetId: 'dokkai-1' },
        quiz: { category: 'Luyện Tập', title: 'Bài Tập Trắc Nghiệm Bài 1', sub: '3.500 câu tổng hợp và 5.000 câu ngữ pháp', targetId: 'quiz-1' },
        radical: { category: 'Bộ Thủ', title: '214 Bộ Thủ Kanji Chuẩn Quốc Tế', sub: 'Học bộ thủ kèm hoạt họa thứ tự nét viết', targetId: 'radicals-1' }
      };
      if (scopeDefaults[activeScope]) {
        pushScored(Object.assign({ scope: activeScope, highlight: '', score: 1000 }, scopeDefaults[activeScope]));
      } else if (navEngine && typeof navEngine.runRegisteredSearchProviders === 'function') {
        const scopePluginResults = navEngine.runRegisteredSearchProviders({
          keyword, effectiveRaw: ctx.effectiveRaw, queryLower: raw, queryNoTone: query,
          hasTone: ctx.hasTone, phonetics: ctx.phonetics, deinflected: ctx.deinflected,
          activeScope, dsl: ctx.dsl, scoreText: scoreField,
          root: rootScope
        });
        if (Array.isArray(scopePluginResults)) scopePluginResults.forEach(item => pushScored(item));
      }
      return results;
    }

    if (!query) return results;

    // 1. Quét Bảng Tra Cứu Kiến Thức Nhanh (5 Chuyên đề Reference Hub)
    const refShortcuts = [
      { kw: ['doc hieu n4'], title: 'Đọc hiểu N4 · Bài 26', sub: '3 đoạn từ cơ bản đến nâng cao', targetId: 'dokkai-26' },
      { kw: ['on thi n4', 'tu moi n4', 'tu kiem tra n4'], title: 'Ôn thi N4 · Bổ sung', sub: 'Từ mới, ngữ pháp và tự kiểm tra', targetId: 'ref-n4prep' },
      { kw: ['kana', 'hiragana', 'katakana', 'bang chu cai', 'bien am', 'dakuon', 'yoon', '50 am'], title: 'Bảng Chữ Cái Kana & Biến Âm (150 chữ)', sub: 'Tra Cứu Nhanh • Hiragana, Katakana, Đục âm & Ảo âm', targetId: 'ref-kana' },
      { kw: ['luong tu', 'dem', 'counter', 'rendaku', 'josuushi', 'tsu', 'nin', 'hon', 'mai', 'hiki', 'dai'], title: 'Bảng Đếm Lượng Từ & Biến Âm Rendaku (10 nhóm)', sub: 'Tra Cứu Nhanh • Đồ vật, người, vật thon dài, máy móc, tầng lầu', targetId: 'ref-counters' },
      { kw: ['tro tu', 'particle', 'wa ga', 'ni de', 'ni e', 'dake shika', 'kara node', 'tara nara'], title: 'Bảng Đối Chiếu 16 Cặp Trợ Từ Trọng Tâm N5 – N4', sub: 'Tra Cứu Nhanh • Phân biệt は/が, に/で, に/へ, から/ので, だけ/しか...', targetId: 'ref-particles' },
      { kw: ['thoi gian', '5w1h', 'pho tu', 'hom nay', 'ngay mai', 'hom qua', 'tuan', 'thang', 'nam', 'itsu', 'doko', 'dare', 'nani', 'dou'], title: 'Hệ Thống Mốc Thời Gian, Phó Từ & Từ Hỏi 5W1H', sub: 'Tra Cứu Nhanh • Quá khứ - Hiện tại - Tương lai & Phó từ tần suất', targetId: 'ref-time' },
      { kw: ['kinh ngu', 'keigo', 'sonkeigo', 'kenjougo', 'teineigo', 'tu dong tu', 'tha dong tu', 'jidoushi', 'tadoushi', 'ton trong', 'khiem nhuong'], title: 'Cặp Tự – Tha Động Từ & Bảng Kính Ngữ N4 Trọng Tâm', sub: 'Tra Cứu Nhanh • 12 cặp Tự-Tha động từ & Tôn kính ngữ / Khiêm nhường ngữ', targetId: 'ref-keigo' },
      { kw: ['chia the', 'bang chia the', 'so tay chia the', 'cach chia', 'godan', 'ichidan', 'the te', 'the ta', 'the nai', 'the ba', 'sai khien', 'bi dong', 'menh lenh', 'cam chi'], title: 'Sổ Tay Quy Tắc & Bảng Tra Cứu Chia Thể (12 ĐT • 7 TT)', sub: 'Hướng dẫn nhận biết 3 nhóm, cách chia chi tiết & tra cứu 58 từ mẫu', targetId: 'ref-conjugation' }
    ];
    for (const rs of refShortcuts) {
      if (rs.kw.some(k => k.includes(query) || query.includes(k))) {
        pushScored({
          category: 'Bảng Tra Cứu',
          scope: 'ref',
          title: rs.title,
          sub: rs.sub,
          targetId: rs.targetId,
          highlight: raw,
          score: 680
        });
      }
    }

    if (refData) {
      for (const c of (refData.counters || [])) {
        const s = Math.max(scoreField(c.kanji, 1.5), scoreField(c.reading, 1.4), scoreField(c.meaning, 1.2));
        if (s >= 45) {
          pushScored({
            category: 'Bảng Tra Cứu',
            scope: 'ref',
            title: `Lượng từ ${c.kanji} (${c.reading}) - ${c.meaning}`,
            sub: `${c.usage || 'Bảng đếm lượng từ'} • Chuyên đề Lượng Từ`,
            targetId: 'ref-counters',
            highlight: c.kanji,
            score: s + 120
          });
        }
      }
      const allParticles = [...(refData.particles || []), ...(refData.extraParticles || []), ...(refData.focusedAdvancedParticles || [])];
      for (const p of allParticles) {
        if (!p) continue;
        const s = Math.max(scoreField(p.pairTitle, 1.5), scoreField(p.keyRule, 1.1), scoreField(p.formula, 1.1));
        if (s >= 45) {
          pushScored({
            category: 'Bảng Tra Cứu',
            scope: 'ref',
            title: `Trợ từ: ${p.pairTitle}`,
            sub: `${(p.keyRule || '').slice(0, 58)}... • Chuyên đề Trợ Từ`,
            targetId: 'ref-particles',
            highlight: p.pairTitle,
            score: s + 110
          });
        }
      }
      for (const k of (refData.keigoTable || [])) {
        const plain = k.dict || k.plain || '';
        const s = Math.max(scoreField(plain, 1.4), scoreField(k.sonkeigo, 1.5), scoreField(k.kenjougo, 1.5), scoreField(k.meaning, 1.2));
        if (s >= 45) {
          pushScored({
            category: 'Bảng Tra Cứu',
            scope: 'ref',
            title: `Kính ngữ: ${plain} ➔ ${k.sonkeigo} / ${k.kenjougo}`,
            sub: `${k.meaning} • Bảng Kính Ngữ N4`,
            targetId: 'ref-keigo',
            highlight: plain,
            score: s + 120
          });
        }
      }
      for (const tp of (refData.transitivityPairs || [])) {
        const intr = (tp.intransitive && tp.intransitive.jp) || '';
        const tr = (tp.transitive && tp.transitive.jp) || '';
        const s = Math.max(scoreField(intr, 1.5), scoreField(tr, 1.5), scoreField(tp.meaning, 1.2));
        if (s >= 45) {
          pushScored({
            category: 'Bảng Tra Cứu',
            scope: 'ref',
            title: `Tự – Tha động từ: ${intr} ⇄ ${tr}`,
            sub: `${tp.meaning} • ${tp.ruleHint || 'Cặp động từ đối ứng'}`,
            targetId: 'ref-keigo',
            highlight: intr,
            score: s + 115
          });
        }
      }
    }

    // 2. Quét Bài Học, Từ Vựng & Ngữ Pháp (lessonsData)
    if (Array.isArray(lessonsData)) {
      lessonsData.forEach(l => {
        const sTitle = scoreField(l.title, 1.3);
        if (sTitle >= 45) {
          pushScored({ category: 'Bài Học', scope: 'vocab', title: l.title, sub: l.level, targetId: l.id, highlight: raw, score: sTitle + 80 });
        }
        (l.vocabulary || []).forEach(v => {
          const cleanK = cleanSpeechText(v.kanji);
          const sKanji = scoreField(cleanK, 1.6);
          const sHira = scoreField(v.hiragana, 1.5);
          const sMean = scoreField(v.meaning, 1.2);
          const bestV = Math.max(sKanji, sHira, sMean);
          if (bestV >= 40) {
            const hasKanji = hasKanjiCharacter(v.kanji);
            const displayTitle = hasKanji ? `${v.kanji.replace(/<[^>]*>?/gm, '')} (${v.hiragana})` : v.hiragana;
            const hl = sKanji >= sMean ? cleanK : (sHira >= sMean ? v.hiragana : raw);
            pushScored({
              category: 'Từ Vựng',
              scope: 'vocab',
              title: displayTitle,
              sub: `${v.meaning} • ${l.title.split(':')[0]}`,
              targetId: l.id,
              highlight: hl,
              score: bestV + 100
            });
          }
        });
        (l.grammar || []).forEach(g => {
          const sStruct = scoreField(g.structure, 1.5);
          const sExp = scoreField(g.explanation, 1.1);
          const bestG = Math.max(sStruct, sExp);
          if (bestG >= 40) {
            pushScored({
              category: 'Ngữ Pháp',
              scope: 'grammar',
              title: g.structure,
              sub: `${(g.explanation || '').slice(0, 52)}...`,
              targetId: l.id,
              highlight: g.structure || raw,
              score: bestG + 90
            });
          } else if (g.examples && Array.isArray(g.examples)) {
            for (const ex of g.examples) {
              if (ex.type === 'dialogue' && Array.isArray(ex.lines)) {
                const foundLine = ex.lines.find(line =>
                  scoreField(line.vi, 1.0) >= 45 ||
                  scoreField(line.rawJp, 1.2) >= 45
                );
                if (foundLine) {
                  pushScored({
                    category: 'Ví Dụ Ngữ Pháp',
                    scope: 'grammar',
                    title: foundLine.rawJp || (foundLine.jp || '').replace(/<[^>]*>?/gm, ''),
                    sub: `${foundLine.vi} • ${g.structure.split(' ')[1] || g.structure}`,
                    targetId: l.id,
                    highlight: hiraQ || raw,
                    score: 110
                  });
                  break;
                }
              } else {
                if (scoreField(ex.vi, 1.0) >= 45 || scoreField(ex.rawJp, 1.2) >= 45) {
                  pushScored({
                    category: 'Ví Dụ Ngữ Pháp',
                    scope: 'grammar',
                    title: ex.rawJp || (ex.jp || '').replace(/<[^>]*>?/gm, ''),
                    sub: `${ex.vi} • ${g.structure.split(' ')[1] || g.structure}`,
                    targetId: l.id,
                    highlight: hiraQ || raw,
                    score: 110
                  });
                  break;
                }
              }
            }
          }
        });
      });
    }

    // 3. Quét 50 Bài Hội Thoại Kaiwa (KAIWA_DATA / kaiwaLessonsData)
    const kaiwaSearchMap = new Map();
    if (Array.isArray(kaiwaLessonsData)) {
      kaiwaLessonsData.forEach(kl => { if (kl && (kl.id || kl.lesson)) kaiwaSearchMap.set(kl.id || `kaiwa-${kl.lesson}`, kl); });
    }
    if (rootScope && rootScope.KAIWA_DATA && typeof rootScope.KAIWA_DATA === 'object') {
      Object.values(rootScope.KAIWA_DATA).forEach(kl => { if (kl && (kl.id || kl.lesson)) kaiwaSearchMap.set(kl.id || `kaiwa-${kl.lesson}`, kl); });
    }
    if (kaiwaSearchMap.size > 0) {
      kaiwaSearchMap.forEach(kl => {
        const cleanTitleJp = stripRubyText(kl.titleJp || '');
        const cleanContext = stripRubyText(kl.context || '');
        const sTitle = Math.max(scoreField(cleanTitleJp, 1.5), scoreField(kl.titleVi, 1.3), scoreField(cleanContext, 1.0));
        if (sTitle >= 45) {
          pushScored({
            category: 'Hội Thoại Kaiwa',
            scope: 'kaiwa',
            title: kl.titleVi ? `Kaiwa Bài ${kl.lesson}: ${cleanTitleJp} (${kl.titleVi})` : `Kaiwa Bài ${kl.lesson}: ${cleanTitleJp}`,
            sub: `${cleanContext.slice(0, 56)}... • ${kl.level || 'Minna'}`,
            targetId: kl.id || `kaiwa-${kl.lesson}`,
            highlight: cleanTitleJp,
            score: sTitle + 95
          });
        } else if (Array.isArray(kl.dialogue)) {
          for (const dLine of kl.dialogue) {
            const cleanLineJp = dLine.rawJp || stripRubyText(dLine.jp || '');
            const sLine = Math.max(scoreField(cleanLineJp, 1.3), scoreField(dLine.vi, 1.1));
            if (sLine >= 50) {
              pushScored({
                category: 'Hội Thoại Kaiwa',
                scope: 'kaiwa',
                title: cleanLineJp,
                sub: `${dLine.vi} • Kaiwa Bài ${kl.lesson}`,
                targetId: kl.id || `kaiwa-${kl.lesson}`,
                highlight: cleanLineJp || raw,
                score: sLine + 75
              });
              break;
            }
          }
        }
      });
    }

    // 3b. Quét các kịch bản Hội thoại Mở rộng 問題 (KAIWA_MONDAI_DATA)
    if (rootScope && rootScope.KAIWA_MONDAI_DATA && typeof rootScope.KAIWA_MONDAI_DATA === 'object') {
      Object.entries(rootScope.KAIWA_MONDAI_DATA).forEach(([lessonId, scenarios]) => {
        if (!Array.isArray(scenarios)) return;
        const lMatch = String(lessonId).match(/^kaiwa-(\d+)$/);
        const lessonNum = lMatch ? parseInt(lMatch[1], 10) : 0;
        for (const sc of scenarios) {
          if (!sc || !Array.isArray(sc.dialogue)) continue;
          const scLabel = sc.tabLabel || `問題 ${sc.mondaiNum || ''}`;
          for (const dLine of sc.dialogue) {
            if (!dLine || dLine.isMetaPrompt) continue;
            const cleanLineJp = dLine.rawJp || stripRubyText(dLine.jp || '');
            const sLine = Math.max(scoreField(cleanLineJp, 1.35), scoreField(dLine.vi, 1.15));
            if (sLine >= 50) {
              pushScored({
                category: 'Hội Thoại 問題',
                scope: 'kaiwa',
                title: cleanLineJp,
                sub: `${dLine.vi} • Kaiwa Bài ${lessonNum} (${scLabel})`,
                targetId: lessonId,
                scenarioId: sc.id,
                highlight: cleanLineJp || raw,
                score: sLine + 78
              });
              break;
            }
          }
        }
      });
    }

    // 4. Quét Chữ Hán & Mẹo Nhớ (kanjiLessonsData)
    if (Array.isArray(kanjiLessonsData)) {
      kanjiLessonsData.forEach(kl => {
        if (normalizeSearch(kl.title).includes(query) || 'chu han'.includes(query) || 'kanji'.includes(query) || 'meo nho'.includes(query)) {
          pushScored({
            category: 'Chữ Hán & Mẹo Nhớ',
            scope: 'kanji',
            title: kl.title,
            sub: `${kl.items.length} chữ Hán • ${kl.level}`,
            targetId: kl.id,
            highlight: raw,
            score: 120
          });
        }
        (kl.items || []).forEach(item => {
          const itemWord = item.word || item.kanji || '';
          const sChar = scoreField(itemWord, 1.7);
          const sRead = scoreField(item.reading, 1.5);
          const sHV = scoreField(item.hanViet, 1.5);
          const sMean = scoreField(item.meaning, 1.2);
          const sMnem = scoreField(item.mnemonic, 0.9);
          const bestK = Math.max(sChar, sRead, sHV, sMean, sMnem);
          if (bestK >= 40) {
            const displayWord = item.word || item.kanji;
            const displayReading = item.reading ? ` [${item.reading}]` : '';
            const cleanMnemonic = (item.mnemonic || '').replace(/【.*?】\s*:?/g, '').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
            pushScored({
              category: 'Chữ Hán & Mẹo Nhớ',
              scope: 'kanji',
              title: `${displayWord}${displayReading} (${item.hanViet}) - ${(item.meaning || '').slice(0, 35)}`,
              sub: `Mẹo nhớ: ${cleanMnemonic.slice(0, 50)}... • Bài ${kl.lesson}`,
              targetId: kl.id,
              highlight: displayWord,
              score: bestK + 95
            });
          }
        });
      });
    }

    // 5. Quét Bộ Thủ (radicalsData)
    if (Array.isArray(radicalsData)) {
      radicalsData.forEach(group => {
        if (normalizeSearch(group.title).includes(query) || 'bo thu'.includes(query)) {
          pushScored({ category: 'Bộ Thủ', scope: 'radical', title: group.title, sub: `${group.items.length} bộ thủ chuẩn`, targetId: group.id, highlight: raw, score: 115 });
        }
        (group.items || []).forEach(rad => {
          const sChar = rad.character === raw ? 350 : (rad.character.includes(raw) ? 180 : 0);
          const sName = scoreField(rad.name, 1.5);
          const sMean = scoreField(rad.meaning, 1.3);
          const bestR = Math.max(sChar, sName, sMean);
          if (bestR >= 45) {
            pushScored({
              category: 'Bộ Thủ',
              scope: 'radical',
              title: `${rad.character} ${rad.name} - ${rad.meaning}`,
              sub: `${group.title} • ${(rad.kanjiMeaning || '').slice(0, 45)}...`,
              targetId: group.id,
              highlight: rad.character,
              score: bestR + 90
            });
          }
        });
      });
    }

    // 6. Quét Đọc Hiểu Dokkai (dokkaiData)
    if (Array.isArray(dokkaiData)) {
      dokkaiData.flatMap(item => [item.intro, item, item.challenge].filter(Boolean)).forEach(dk => {
        const sTitle = Math.max(scoreField(dk.title, 1.3), scoreField(dk.subTitle, 1.3));
        const sPass = scoreField(dk.passage, 1.1);
        const sTrans = scoreField(dk.translation, 1.0);
        const bestD = Math.max(sTitle, sPass, sTrans);
        if (bestD >= 45) {
          let snippet = dk.subTitle;
          if (sPass >= sTitle && dk.passage) {
            snippet = dk.passage.replace(/<[^>]*>?/gm, '').slice(0, 50) + '...';
          } else if (sTrans >= sTitle && dk.translation) {
            snippet = dk.translation.slice(0, 50) + '...';
          }
          pushScored({ category: 'Đọc Hiểu', scope: 'dokkai', title: dk.title, sub: snippet, targetId: dk.intro ? dk.id + '-core' : dk.id, highlight: raw, score: bestD + 70 });
        }
      });
    }

    // 7. Quét Bài Tập Trắc Nghiệm (practiceQuizData) & Phòng Thi JLPT
    if (practiceQuizData && typeof practiceQuizData === 'object') {
      Object.keys(practiceQuizData).forEach(qId => {
        const i = qId.replace('quiz-', '');
        const qList = practiceQuizData[qId] || [];
        if ('bai tap'.includes(query) || 'quiz'.includes(query) || 'luyen tap'.includes(query) || `bai ${i}` === query) {
          pushScored({ category: 'Luyện Tập', scope: 'quiz', title: `Bài Tập Trắc Nghiệm Bài ${i}`, sub: `${qList.length} câu • Trọng tâm bài ${i}`, targetId: qId, highlight: raw, score: 110 });
        } else {
          for (let idx = 0; idx < qList.length; idx++) {
            const q = qList[idx];
            const sQ = Math.max(scoreField(q.question, 1.1), scoreField(q.explanation, 0.9));
            if (sQ >= 50) {
              pushScored({ category: 'Câu Hỏi Trắc Nghiệm', scope: 'quiz', title: `Bài ${i} - Câu ${idx + 1}`, sub: (q.question || '').slice(0, 50) + '...', targetId: qId, highlight: raw, score: sQ + 55 });
              break;
            }
          }
        }
      });
    }

    if ('jlpt'.includes(query) || 'de thi'.includes(query) || 'thi thu'.includes(query) || query === 'n5' || query === 'n4') {
      pushScored({
        category: 'Đề Thi JLPT',
        scope: 'exam',
        title: 'Phòng Thi Thử & Khảo Thí JLPT N5 – N4 (50 Đề)',
        sub: '25 đề N5 & 25 đề N4 có đồng hồ đếm ngược và giải thích chi tiết',
        targetId: 'exam',
        highlight: '',
        score: 450
      });
    }

    // 8. Quét Chỉ mục nén SEARCH_INDEX cho các bài học chưa nạp
    if (Array.isArray(searchIndex)) {
      const loadedLessonIds = new Set((Array.isArray(lessonsData) ? lessonsData : []).map(l => l.id));
      searchIndex.forEach(([type, lessonId, text1, text2, meaning]) => {
        if (loadedLessonIds.has(lessonId)) return;
        const lessonNum = lessonId.replace(/^(?:bai|lesson)-/, '');
        if (type === 'v') {
          const sK = scoreField(text1, 1.6);
          const sH = scoreField(text2, 1.5);
          const sM = scoreField(meaning, 1.2);
          const best = Math.max(sK, sH, sM);
          if (best >= 40) {
            const displayTitle = text1 ? `${text1} (${text2})` : text2;
            pushScored({ category: 'Từ Vựng', scope: 'vocab', title: displayTitle, sub: `${meaning} • Bài ${lessonNum}`, targetId: lessonId, highlight: text1 || text2 || raw, score: best + 95 });
          }
        } else if (type === 'g') {
          const sG = Math.max(scoreField(text1, 1.5), scoreField(meaning, 1.1));
          if (sG >= 40) {
            pushScored({ category: 'Ngữ Pháp', scope: 'grammar', title: text1, sub: `${(meaning || '').slice(0, 45)}... • Bài ${lessonNum}`, targetId: lessonId, highlight: text1 || raw, score: sG + 85 });
          }
        }
      });
    }

    // 9. Quét các phân hệ mở rộng đã đăng ký qua ModuleRegistry (Plugin Architecture)
    if (navEngine && typeof navEngine.runRegisteredSearchProviders === 'function') {
      const pluginResults = navEngine.runRegisteredSearchProviders({
        keyword,
        effectiveRaw: ctx.effectiveRaw,
        queryLower: raw,
        queryNoTone: query,
        hasTone: ctx.hasTone,
        phonetics: ctx.phonetics,
        deinflected: ctx.deinflected,
        activeScope,
        dsl: ctx.dsl,
        scoreText: scoreField,
        root: rootScope
      });
      if (Array.isArray(pluginResults)) {
        pluginResults.forEach(item => pushScored(item));
      }
    }

    results.sort((a, b) => (b.score || 0) - (a.score || 0));
    return results;
  }

  function initQuickSearch(deps) {
    const d = _getDeps(deps);
    const doc = typeof document !== 'undefined' ? document : null;
    if (!doc) return;

    const container = doc.getElementById('header-search-container');
    const input = doc.getElementById('quick-search-input');
    const dropdown = doc.getElementById('search-dropdown');
    const list = doc.getElementById('search-results-list');
    const label = doc.getElementById('search-count-label');
    const clearBtn = doc.getElementById('search-clear-btn');
    const voiceBtn = doc.getElementById('search-voice-btn');
    const hwBtn = doc.getElementById('search-dropdown-hw-btn');
    if (!input || !dropdown || !list) return;

    const esc = (s) => _escapeHtml(s, d);
    const hl = (t, q) => highlightMatchedSnippet(t, q, d);

    let headerSpeechRecognition = null;
    let isHeaderVoiceListening = false;
    let headerSilenceTimer = null;

    const resetHeaderSilenceTimer = () => {
      if (headerSilenceTimer) clearTimeout(headerSilenceTimer);
      headerSilenceTimer = setTimeout(() => {
        stopHeaderVoiceSearch();
      }, 5000);
    };

    const stopHeaderVoiceSearch = () => {
      isHeaderVoiceListening = false;
      if (headerSilenceTimer) {
        clearTimeout(headerSilenceTimer);
        headerSilenceTimer = null;
      }
      if (voiceBtn) {
        voiceBtn.classList.remove('listening');
        voiceBtn.title = 'Tra cứu bằng giọng nói (Tiếng Nhật / Tiếng Việt)';
      }
      if (headerSpeechRecognition) {
        try {
          headerSpeechRecognition.onend = null;
          headerSpeechRecognition.onerror = null;
          headerSpeechRecognition.onresult = null;
          headerSpeechRecognition.abort();
        } catch (_err) {}
        headerSpeechRecognition = null;
      }
      if (container && !input.value.trim() && !dropdown.classList.contains('active')) {
        container.classList.remove('mobile-active');
      }
    };

    root.stopHeaderVoiceSearch = stopHeaderVoiceSearch;

    const isMobileVoiceDevice = () => {
      const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
      return /Android|iPhone|iPad|iPod/i.test(ua) ||
        (/Macintosh/i.test(ua) && typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1);
    };

    const getVoiceInsecureMessage = () => {
      if (typeof window === 'undefined' || !window.location) return '';
      if (window.location.protocol === 'file:') {
        return 'Trình duyệt chặn Micro khi mở file://. Hãy chạy qua web server cục bộ hoặc HTTPS.';
      }
      const host = window.location.hostname;
      if (window.isSecureContext === false && host !== 'localhost' && host !== '127.0.0.1') {
        return 'Micro trên điện thoại/tablet yêu cầu kết nối HTTPS bảo mật.';
      }
      return '';
    };

    const notify = (msg) => {
      const showToast = d.showToast || root.showToast;
      if (typeof showToast === 'function') showToast(msg);
      else if (typeof alert === 'function') alert(msg);
    };

    const startHeaderVoiceSearch = () => {
      const SpeechRec = root.SpeechRecognition || root.webkitSpeechRecognition;
      if (!SpeechRec) {
        notify('Trình duyệt của bạn chưa hỗ trợ nhận giọng nói. Bạn có thể dùng micro trên bàn phím ảo hoặc trình duyệt Chrome/Safari.');
        return;
      }

      const insecureMsg = getVoiceInsecureMessage();
      if (insecureMsg) {
        notify(insecureMsg);
        return;
      }

      stopHeaderVoiceSearch();
      root.KaiwaEngine?.cancelRecording?.();
      if (typeof d.stopMaziiVoiceSearch === 'function') d.stopMaziiVoiceSearch(true);
      else if (typeof root.stopMaziiVoiceSearch === 'function') root.stopMaziiVoiceSearch(true);

      try {
        const isMobileVoice = isMobileVoiceDevice();
        const langVal = (typeof d.getMaziiVoiceLang === 'function') ? d.getMaziiVoiceLang() : root.maziiVoiceLang;
        headerSpeechRecognition = new SpeechRec();
        headerSpeechRecognition.lang = (typeof langVal === 'string' && langVal) ? langVal : 'ja-JP';
        headerSpeechRecognition.continuous = !isMobileVoice;
        headerSpeechRecognition.interimResults = true;
        headerSpeechRecognition.maxAlternatives = 3;

        isHeaderVoiceListening = true;
        if (voiceBtn) {
          voiceBtn.classList.add('listening');
          voiceBtn.title = 'Đang lắng nghe... Bấm để dừng';
        }

        if (container && root.innerWidth <= 768) {
          container.classList.add('mobile-active');
        }

        headerSpeechRecognition.onstart = () => {
          resetHeaderSilenceTimer();
        };

        headerSpeechRecognition.onresult = (event) => {
          resetHeaderSilenceTimer();
          let interim = '';
          let final = '';
          for (let i = 0; i < event.results.length; ++i) {
            const item = event.results[i];
            if (item.isFinal) {
              final += (item[0] && item[0].transcript) || '';
            } else {
              interim += (item[0] && item[0].transcript) || '';
            }
          }
          const text = (final || interim).trim();
          if (text) {
            input.value = text;
            if (clearBtn) clearBtn.style.display = 'inline-flex';
            input.dispatchEvent(new Event('input', { bubbles: true }));
          }
        };

        headerSpeechRecognition.onerror = (event) => {
          const code = event && event.error;
          console.warn('[HeaderVoiceSearch] Lỗi nhận diện:', code);
          if (code === 'no-speech') {
            if (isMobileVoice) notify('Chưa nghe thấy giọng nói. Hãy chạm Micro và nói lại gần hơn.');
            if (!isMobileVoice) return;
          } else if (code === 'not-allowed' || code === 'service-not-allowed') {
            notify('Micro đang bị chặn quyền. Vui lòng cấp quyền Micro trong cài đặt trình duyệt.');
          } else if (code === 'audio-capture') {
            notify('Không thể mở Micro. Hãy kiểm tra mic có đang bị ứng dụng khác sử dụng.');
          } else if (code === 'network') {
            notify('Không kết nối được dịch vụ nhận giọng. Hãy kiểm tra mạng.');
          }
          stopHeaderVoiceSearch();
        };

        headerSpeechRecognition.onend = () => {
          stopHeaderVoiceSearch();
        };

        headerSpeechRecognition.start();
        resetHeaderSilenceTimer();
      } catch (err) {
        console.warn('[HeaderVoiceSearch] Không thể khởi động mic:', err);
        notify('Không thể khởi động Micro trên trình duyệt này.');
        stopHeaderVoiceSearch();
      }
    };

    if (voiceBtn && voiceBtn.addEventListener) {
      voiceBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isHeaderVoiceListening) stopHeaderVoiceSearch();
        else startHeaderVoiceSearch();
      });
    }

    if (hwBtn && hwBtn.addEventListener) {
      hwBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        stopHeaderVoiceSearch();
        dropdown.classList.remove('active');
        if (container) container.classList.remove('mobile-active');
        const curVal = input.value.trim();
        const openMazii = d.openMaziiWithQuery || root.openMaziiWithQuery;
        const switchMod = d.switchModule || root.switchModule;
        if (typeof openMazii === 'function') openMazii(curVal, 'kanji', true);
        else if (typeof switchMod === 'function') switchMod('mazii-dict');
      });
    }

    let searchTimer = null;
    let selectedIndex = -1;
    let searchRequestId = 0;
    let activeSearchScope = 'all';

    const renderScopeChipsBar = (currentScope) => {
      const navEngine = d.NavigationEngine || root.NavigationEngine;
      const pluginTabs = (navEngine && typeof navEngine.getRegisteredSearchScopes === 'function')
        ? navEngine.getRegisteredSearchScopes().filter(p => !SEARCH_SCOPE_TABS.some(b => b.id === p.id))
        : [];
      const allTabs = pluginTabs.length > 0 ? [...SEARCH_SCOPE_TABS, ...pluginTabs] : SEARCH_SCOPE_TABS;
      const chips = allTabs.map(t => (
        `<button type="button" class="search-scope-chip ${currentScope === t.id ? 'is-active' : ''}" data-search-scope="${esc(t.id)}">${esc(t.label)}</button>`
      )).join('');
      return `<div class="search-scope-bar" role="tablist" aria-label="Bộ lọc chuyên mục tìm kiếm">${chips}</div>`;
    };

    const renderIdleSearchPalette = () => {
      const history = getQuickSearchHistory();
      const historyHtml = history.length > 0 ? `
        <div class="search-section-divider">
          <div class="search-section-title" style="justify-content:space-between;">
            <span>Tra cứu gần đây</span>
            <button type="button" class="search-clear-history-btn" data-action="clear-search-history">Xóa lịch sử</button>
          </div>
        </div>
        <div class="search-history-chips">
          ${history.map(h => `<button type="button" class="search-history-pill" data-history-query="${esc(h)}">${esc(h)}</button>`).join('')}
        </div>
      ` : '';

      const quickShortcuts = [
        { label: 'Bảng Kana (150 chữ)', target: 'ref-kana', badge: 'Tra cứu' },
        { label: '16 Cặp Trợ Từ N5–N4', target: 'ref-particles', badge: 'Tra cứu' },
        { label: 'Lượng Từ & Biến Âm', target: 'ref-counters', badge: 'Tra cứu' },
        { label: 'Tự–Tha Động Từ & Kính Ngữ', target: 'ref-keigo', badge: 'Tra cứu' },
        { label: 'Sổ Tay Chia Thể (12 ĐT • 7 TT)', target: 'ref-conjugation', badge: 'Tra cứu' },
        { label: 'Hội Thoại Kaiwa Bài 1', target: 'kaiwa-1', badge: 'Kaiwa' },
        { label: 'Phòng Thi Thử JLPT N5–N4', target: 'exam', badge: 'Thi thử' }
      ];

      return `
        ${renderScopeChipsBar(activeSearchScope)}
        ${historyHtml}
        <div class="search-section-divider">
          <div class="search-section-title">
            <span>Lối Tắt &amp; Cú Pháp Tìm Kiếm Master</span>
          </div>
        </div>
        <div class="search-dsl-hints">
          <span class="search-dsl-tag" data-dsl-insert="watashi">Gõ Romaji: <strong>watashi</strong> ➔ わたし</span>
          <span class="search-dsl-tag" data-dsl-insert="食べて">Gõ thể chia: <strong>食べて</strong> ➔ 食べる</span>
          <span class="search-dsl-tag" data-dsl-insert="bài 15">Lệnh nhanh: <strong>bài 15</strong>, <strong>kaiwa 5</strong></span>
        </div>
        ${quickShortcuts.map((s, idx) => `
          <div class="search-result-item" data-index="${idx}" data-target="${s.target}" data-highlight="">
            <div class="search-item-left">
              <div class="search-item-main">${esc(s.label)}</div>
            </div>
            <span class="search-badge">${esc(s.badge)}</span>
          </div>
        `).join('')}
      `;
    };

    if (input.addEventListener) {
      input.addEventListener('focus', () => {
        const navEngine = d.NavigationEngine || root.NavigationEngine;
        if (typeof root.SEARCH_INDEX === 'undefined' && navEngine && typeof navEngine.loadScriptAsync === 'function') {
          navEngine.loadScriptAsync('data/search_index.js');
        }
        if (typeof d.ensurePhrasebookLoaded === 'function') {
          d.ensurePhrasebookLoaded();
        }
        if (typeof d.prefetchRemainingDataForSearch === 'function') {
          d.prefetchRemainingDataForSearch();
        } else if (typeof root.prefetchRemainingDataForSearch === 'function') {
          root.prefetchRemainingDataForSearch();
        }
        if (root.innerWidth <= 768 && container) {
          container.classList.add('mobile-active');
        }

        if (input.value.trim()) {
          dropdown.classList.add('active');
        } else {
          list.innerHTML = renderIdleSearchPalette();
          dropdown.classList.add('active');
        }
      });

      input.addEventListener('blur', () => {
        setTimeout(() => {
          if (!input.value.trim() && container && !dropdown.classList.contains('active')) {
            container.classList.remove('mobile-active');
          }
        }, 200);
      });
    }

    if (clearBtn && clearBtn.addEventListener) {
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        stopHeaderVoiceSearch();
        input.value = '';
        activeSearchScope = 'all';
        clearBtn.style.display = 'none';
        list.innerHTML = renderIdleSearchPalette();
        if (label) label.textContent = 'Nhập từ khóa để tra cứu';
        input.focus();
      });
    }

    const renderAutoTranslationContent = (card, meanEl, trans) => {
      const isJapaneseTarget = trans.targetLang === 'ja';
      const pillEl = card ? card.querySelector('.search-hero-pill') : null;
      if (pillEl) {
        if (trans.source === 'phrasebook') {
          pillEl.textContent = 'Chuẩn ngữ cảnh';
          pillEl.classList.add('search-hero-pill--curated');
        } else {
          pillEl.textContent = 'Dịch tự động';
          pillEl.classList.remove('search-hero-pill--curated');
        }
      }

      if (isJapaneseTarget) {
        const termEl = card ? card.querySelector('.search-dict-term--hero') : null;
        if (termEl) {
          termEl.textContent = trans.translated;
          termEl.setAttribute('lang', 'ja');
        }
        const subReading = [trans.kana, trans.transliteration].filter(Boolean).join(' • ');
        let meanHtml = subReading ? `<div class="search-dict-trans-romaji">${esc(subReading)}</div>` : '';
        if (trans.nuance) {
          meanHtml += `<div class="search-dict-trans-note">${esc(trans.nuance)}</div>`;
        }
        meanEl.innerHTML = meanHtml;
      } else {
        let meanHtml = `<div class="search-dict-trans-result">${esc(trans.translated)}</div>`;
        const subReading = [trans.kana && trans.kana !== trans.original ? trans.kana : '', trans.transliteration].filter(Boolean).join(' • ');
        if (subReading) {
          meanHtml += `<div class="search-dict-trans-romaji">${esc(subReading)}</div>`;
        }
        if (trans.nuance) {
          meanHtml += `<div class="search-dict-trans-note">${esc(trans.nuance)}</div>`;
        }
        meanEl.innerHTML = meanHtml;
      }

      if (card) {
        const audioBtn = card.querySelector('.search-dict-audio-btn');
        if (audioBtn) {
          const speakWord = isJapaneseTarget ? trans.translated : (trans.ja || trans.kana || trans.original);
          audioBtn.setAttribute('data-speak-word', speakWord);
          audioBtn.setAttribute('data-speak-lang', 'ja');
          audioBtn.setAttribute('title', `Phát âm tiếng Nhật: ${speakWord}`);
          audioBtn.style.display = 'inline-flex';
        }
      }
    };

    const classifyQuickSearchHero = (effectiveQuery, dictWords, dictKanjis, topDictScore) => {
      const de = d.DictionaryEngine || root.DictionaryEngine;
      const phraseHit = (de && typeof de.lookupContextualPhrase === 'function')
        ? de.lookupContextualPhrase(effectiveQuery)
        : null;
      if (phraseHit) {
        return { mode: 'phrasebook', phraseHit };
      }

      const hasJp = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/.test(effectiveQuery);
      const isRomaji = !hasJp && Boolean(de && typeof de.isLikelyRomaji === 'function' && de.isLikelyRomaji(effectiveQuery));
      const wordTokens = effectiveQuery.trim().split(/\s+/).filter(Boolean);
      const hasDictHits = dictWords.length > 0 || dictKanjis.length > 0;
      const hasStrongDictHit = hasDictHits && topDictScore >= 140;

      const isGenuineSentence =
        (hasJp && (effectiveQuery.length >= 7 || /[。、？！?!]/.test(effectiveQuery)) && topDictScore < 200)
        || (!hasJp && !isRomaji && wordTokens.length >= 3)
        || (isRomaji && wordTokens.length >= 2);

      if (isGenuineSentence) return { mode: 'auto-translate', phraseHit: null };
      if (hasStrongDictHit) return { mode: 'dict-first', phraseHit: null };
      if (!hasDictHits) return { mode: 'auto-translate', phraseHit: null };
      return { mode: 'dict-first', phraseHit: null };
    };

    const triggerSearchAutoTranslate = (queryText, reqId) => {
      const de = d.DictionaryEngine || root.DictionaryEngine;
      if (!de || typeof de.translateText !== 'function') return;

      const safeQuery = queryText.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
      const fallbackHtml = `<span style="color:var(--text-muted);font-size:12px;">Tra cứu nghĩa đầy đủ, chữ Hán &amp; ngữ pháp trực tuyến</span>`;
      de.translateText(queryText).then(trans => {
        if (reqId !== searchRequestId) return;
        const meanEl = list.querySelector(`.search-dict-auto-mean[data-query="${safeQuery}"]`);
        if (!meanEl) return;
        if (!trans || !trans.translated) {
          meanEl.innerHTML = fallbackHtml;
          return;
        }
        const card = meanEl.closest('.search-dict-card');
        renderAutoTranslationContent(card, meanEl, trans);
      }).catch(() => {
        if (reqId !== searchRequestId) return;
        const meanEl = list.querySelector(`.search-dict-auto-mean[data-query="${safeQuery}"]`);
        if (meanEl) meanEl.innerHTML = fallbackHtml;
      });
    };

    const updateSelectedIndex = (items) => {
      items.forEach((item, idx) => {
        const isSelected = idx === selectedIndex;
        item.classList.toggle('keyboard-selected', isSelected);
        if (isSelected && item.scrollIntoView) {
          item.scrollIntoView({ block: 'nearest' });
        }
      });
    };

    if (list.addEventListener) {
      list.addEventListener('click', (e) => {
        const scopeChip = e.target.closest ? e.target.closest('.search-scope-chip') : null;
        if (scopeChip) {
          e.stopPropagation();
          activeSearchScope = scopeChip.getAttribute('data-search-scope') || 'all';
          if (input.value.trim()) input.dispatchEvent(new Event('input', { bubbles: true }));
          else list.innerHTML = renderIdleSearchPalette();
          return;
        }

        const clearHistoryBtn = e.target.closest ? e.target.closest('[data-action="clear-search-history"]') : null;
        if (clearHistoryBtn) {
          e.stopPropagation();
          clearQuickSearchHistory();
          list.innerHTML = renderIdleSearchPalette();
          return;
        }

        const historyPill = e.target.closest ? e.target.closest('.search-history-pill') : null;
        if (historyPill) {
          e.stopPropagation();
          const q = historyPill.getAttribute('data-history-query') || '';
          if (q) {
            input.value = q;
            if (clearBtn) clearBtn.style.display = 'inline-flex';
            input.dispatchEvent(new Event('input', { bubbles: true }));
          }
          return;
        }

        const dslTag = e.target.closest ? e.target.closest('.search-dsl-tag') : null;
        if (dslTag) {
          e.stopPropagation();
          const sample = dslTag.getAttribute('data-dsl-insert') || '';
          if (sample) {
            input.value = sample;
            if (clearBtn) clearBtn.style.display = 'inline-flex';
            input.focus();
            input.dispatchEvent(new Event('input', { bubbles: true }));
          }
          return;
        }

        const audioBtn = e.target.closest ? e.target.closest('.search-dict-audio-btn') : null;
        if (audioBtn) {
          e.stopPropagation();
          const wordToSpeak = audioBtn.getAttribute('data-speak-word');
          const speakLang = audioBtn.getAttribute('data-speak-lang');
          if (speakLang === 'vi') {
            if (root.speechSynthesis) {
              try {
                root.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(wordToSpeak);
                u.lang = 'vi-VN';
                root.speechSynthesis.speak(u);
              } catch (err) {
                console.warn('[Search] TTS Vi error:', err);
              }
            }
          } else if (wordToSpeak) {
            const speakJa = d.speakJapanese || root.speakJapanese;
            if (typeof speakJa === 'function') speakJa(wordToSpeak, audioBtn, e);
          }
          return;
        }

        const dictOpenBtn = e.target.closest ? e.target.closest('.search-dict-open-btn') : null;
        const dictCard = e.target.closest ? e.target.closest('.search-dict-card') : null;
        if (dictOpenBtn || dictCard) {
          const query = (dictOpenBtn && dictOpenBtn.getAttribute('data-mazii-query'))
            || (dictCard && dictCard.getAttribute('data-dict-word'))
            || input.value.trim();
          saveQuickSearchHistory(query);
          dropdown.classList.remove('active');
          if (container) container.classList.remove('mobile-active');
          const openMazii = d.openMaziiWithQuery || root.openMaziiWithQuery;
          const switchMod = d.switchModule || root.switchModule;
          if (typeof openMazii === 'function') openMazii(query);
          else if (typeof switchMod === 'function') switchMod('mazii-dict');
          return;
        }

        const item = e.target.closest ? e.target.closest('.search-result-item') : null;
        if (!item) return;

        if (input.value.trim()) saveQuickSearchHistory(input.value.trim());

        const maziiQuery = item.getAttribute('data-mazii-query');
        if (maziiQuery) {
          dropdown.classList.remove('active');
          if (container) container.classList.remove('mobile-active');
          const openMazii = d.openMaziiWithQuery || root.openMaziiWithQuery;
          const switchMod = d.switchModule || root.switchModule;
          if (typeof openMazii === 'function') openMazii(maziiQuery);
          else if (typeof switchMod === 'function') switchMod('mazii-dict');
          return;
        }

        const targetId = item.getAttribute('data-target');
        const highlight = decodeURIComponent(item.getAttribute('data-highlight') || '');
        const scenarioId = item.getAttribute('data-scenario') || '';
        if (container) container.classList.remove('mobile-active');
        if (typeof root.handleSearchClick === 'function') {
          root.handleSearchClick(targetId, highlight, { scenarioId });
        }
      });
    }

    if (input.addEventListener) {
      input.addEventListener('input', (e) => {
        clearTimeout(searchTimer);
        const val = e.target.value.trim();
        selectedIndex = -1;

        if (clearBtn) clearBtn.style.display = val ? 'inline-flex' : 'none';

        if (!val) {
          list.innerHTML = renderIdleSearchPalette();
          dropdown.classList.add('active');
          if (label) label.textContent = 'Nhập từ khóa để tra cứu';
          return;
        }

        if (typeof d.ensurePhrasebookLoaded === 'function') {
          d.ensurePhrasebookLoaded();
        }

        searchTimer = setTimeout(() => {
          const currentReqId = ++searchRequestId;
          const getCtx = d.getMasterSearchContext || root.getMasterSearchContext;
          const ctx = typeof getCtx === 'function' ? getCtx(val) : { dsl: { scope: 'all' }, effectiveRaw: val, deinflected: [] };
          const effectiveScope = ctx.dsl.scope !== 'all' ? ctx.dsl.scope : activeSearchScope;
          const effectiveQuery = ctx.effectiveRaw || val;

          let dictWords = [];
          let dictKanjis = [];
          let topDictScore = 0;
          const deinflectedHints = ctx.deinflected || [];
          const searchInternalDict = d.searchInternalDictionary || root.searchInternalDictionary;
          if (typeof searchInternalDict === 'function') {
            if (effectiveScope === 'all' || effectiveScope === 'vocab') {
              const dictRes = searchInternalDict(effectiveQuery, 'word');
              if (dictRes && Array.isArray(dictRes.data)) {
                dictWords = dictRes.data.slice(0, 3);
                if (typeof dictRes.topScore === 'number') topDictScore = Math.max(topDictScore, dictRes.topScore);
              }
            }
            if (effectiveScope === 'all' || effectiveScope === 'kanji') {
              const kanjiRes = searchInternalDict(effectiveQuery, 'kanji');
              if (kanjiRes && Array.isArray(kanjiRes.data)) {
                dictKanjis = kanjiRes.data.slice(0, 2);
                if (dictKanjis.length > 0 && topDictScore < 140) topDictScore = Math.max(topDictScore, 140);
              }
            }
          }

          const lessonResults = searchEverything(val, activeSearchScope, d);

          dropdown.classList.add('active');

          const heroDecision = classifyQuickSearchHero(effectiveQuery, dictWords, dictKanjis, topDictScore);
          const showHeroCard = (effectiveScope === 'all' || effectiveScope === 'vocab' || effectiveScope === 'kanji')
            && (heroDecision.mode === 'phrasebook' || heroDecision.mode === 'auto-translate');
          const needAutoTranslate = heroDecision.mode === 'auto-translate' && showHeroCard;

          const totalMatches = dictWords.length + dictKanjis.length + lessonResults.length + (showHeroCard ? 1 : 0);
          if (label) {
            label.textContent = totalMatches > 0
              ? `Tìm thấy ${totalMatches} kết quả cho "${val}":`
              : `Kết quả cho "${val}":`;
          }

          let html = renderScopeChipsBar(effectiveScope);

          const topD = deinflectedHints.find(item => item && item.verified)
            || deinflectedHints.find(item => item && (item.confidence || 0) >= 0.85);
          const isSingleWordDeinflect = !/\s/.test(effectiveQuery) && !/[。、？！?!]/.test(effectiveQuery);
          if (isSingleWordDeinflect && heroDecision.mode !== 'phrasebook' && topD && (effectiveScope === 'all' || effectiveScope === 'vocab' || effectiveScope === 'grammar')) {
            html += `
              <div class="search-deinflect-banner" data-mazii-query="${esc(topD.root)}">
                <span class="search-deinflect-badge">Khử chia thể AI</span>
                <span class="search-deinflect-text">
                  <strong lang="ja">${esc(effectiveQuery)}</strong> ➔ Gốc từ điển: <strong class="search-deinflect-root" lang="ja">${esc(topD.root)}</strong>
                  <small>(${esc(topD.formLabel)})</small>
                </span>
              </div>
            `;
          }

          if (effectiveScope === 'all' || effectiveScope === 'vocab' || effectiveScope === 'kanji') {
            if (showHeroCard) {
              const initialHeroTerm = (heroDecision.mode === 'phrasebook' && heroDecision.phraseHit && heroDecision.phraseHit.targetLang === 'ja')
                ? heroDecision.phraseHit.translated
                : effectiveQuery;
              html += `
                <div class="search-dict-card search-dict-card--hero" data-dict-word="${esc(effectiveQuery)}">
                  <div class="search-hero-layout">
                    <div class="search-hero-left">
                      <span class="search-hero-pill">${heroDecision.mode === 'phrasebook' ? 'Chuẩn ngữ cảnh' : 'Dịch tự động'}</span>
                      <div class="search-dict-term search-dict-term--hero">${esc(initialHeroTerm)}</div>
                      <div class="search-dict-mean-row search-dict-auto-mean" data-query="${esc(effectiveQuery)}">
                        <span style="color:var(--text-muted);font-style:italic;">Đang dịch...</span>
                      </div>
                      <div class="search-hero-footer">
                        <button type="button" class="search-dict-open-btn search-dict-open-btn--hero" data-mazii-query="${esc(effectiveQuery)}" title="Xem chi tiết &amp; nét viết trong Từ điển">Mở từ điển đầy đủ →</button>
                      </div>
                    </div>
                    <div class="search-hero-right">
                      <button type="button" class="search-dict-audio-btn search-dict-audio-btn--hero" data-speak-word="" title="Phát âm" aria-label="Phát âm" style="display:none;">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              `;
            } else if (dictWords.length > 0 || dictKanjis.length > 0) {
              const appIcons = d.APP_ICONS || root.APP_ICONS || {};
              html += `
                <div class="search-section-divider">
                  <div class="search-section-title">
                    <span class="search-section-icon">${appIcons.book || '📖'}</span>
                    <span>Từ Điển Nhật - Việt</span>
                  </div>
                </div>
              `;
            }

            if (dictWords.length > 0 || dictKanjis.length > 0) {
              dictWords.forEach(dw => {
                const primaryMean = (dw.means && dw.means[0] && dw.means[0].mean) || '';
                const kindTag = (dw.means && dw.means[0] && dw.means[0].kind && dw.means[0].kind !== 'Từ vựng') ? `[${dw.means[0].kind}] ` : '';
                const deinflectTag = dw.deinflectNote ? `<span class="search-deinflect-mini">${esc(dw.deinflectNote)}</span>` : '';
                html += `
                  <div class="search-dict-card" data-dict-word="${esc(dw.word)}">
                    <div class="search-dict-main-row">
                      <div class="search-dict-term-wrap">
                        <span class="search-dict-term" lang="ja">${esc(dw.word)}</span>
                        ${dw.phonetic && dw.phonetic !== dw.word ? `<span class="search-dict-phonetic" lang="ja">${esc(dw.phonetic)}</span>` : ''}
                        ${dw.han ? `<span class="search-dict-han">[${esc(dw.han)}]</span>` : ''}
                        ${deinflectTag}
                      </div>
                      <div class="search-dict-actions">
                        <button type="button" class="search-dict-audio-btn" data-speak-word="${esc(dw.word)}" title="Phát âm tiếng Nhật" aria-label="Phát âm">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                          </svg>
                        </button>
                        <button type="button" class="search-dict-open-btn" data-mazii-query="${esc(dw.word)}" title="Xem chi tiết &amp; nét viết trong Từ điển">Mở từ điển →</button>
                      </div>
                    </div>
                    ${primaryMean ? `<div class="search-dict-mean-row">${hl(kindTag + primaryMean, effectiveQuery)}</div>` : ''}
                  </div>
                `;
              });

              dictKanjis.forEach(dk => {
                html += `
                  <div class="search-dict-card" data-dict-word="${esc(dk.kanji)}">
                    <div class="search-dict-main-row">
                      <div class="search-dict-term-wrap">
                        <span class="search-dict-term" lang="ja" style="color:var(--accent-primary);font-size:18px;">${esc(dk.kanji)}</span>
                        <span class="search-dict-han">Hán-Việt: ${esc(dk.mean || '')}</span>
                        ${dk.on ? `<span class="search-dict-phonetic" lang="ja">Âm đọc: ${esc(dk.on)}</span>` : ''}
                      </div>
                      <div class="search-dict-actions">
                        <button type="button" class="search-dict-audio-btn" data-speak-word="${esc(dk.kanji)}" title="Phát âm tiếng Nhật" aria-label="Phát âm">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                          </svg>
                        </button>
                        <button type="button" class="search-dict-open-btn" data-mazii-query="${esc(dk.kanji)}" title="Xem cách viết Hán tự trong Từ điển">Nét viết →</button>
                      </div>
                    </div>
                  </div>
                `;
              });
            }
          }

          if (lessonResults.length > 0) {
            html += `
              <div class="search-section-divider">
                <div class="search-section-title">
                  <span>Kết Quả Giáo Trình (${lessonResults.length})</span>
                </div>
              </div>
              <div class="search-lesson-group">
            `;

            html += lessonResults.slice(0, 15).map((r, idx) => `
              <div class="search-result-item" data-index="${idx}" data-target="${esc(r.targetId)}" data-scenario="${esc(r.scenarioId || '')}" data-highlight="${encodeURIComponent(r.highlight || '')}">
                <div class="search-item-left">
                  <div class="search-item-main">${hl(r.title, effectiveQuery)}</div>
                  <div class="search-item-sub">${hl(r.sub, effectiveQuery)}</div>
                </div>
                <span class="search-badge">${esc(r.category)}</span>
              </div>
            `).join('');
            html += `</div>`;
          } else {
            html += `<div class="search-empty-sub">Không có mục giáo trình nào khớp với "${esc(val)}"</div>`;
          }

          list.innerHTML = html;

          if (showHeroCard && heroDecision.mode === 'phrasebook' && heroDecision.phraseHit) {
            const heroCard = list.querySelector('.search-dict-card--hero');
            const meanEl = heroCard ? heroCard.querySelector('.search-dict-auto-mean') : null;
            if (heroCard && meanEl) renderAutoTranslationContent(heroCard, meanEl, heroDecision.phraseHit);
          } else if (needAutoTranslate) {
            triggerSearchAutoTranslate(effectiveQuery, currentReqId);
          }
        }, 45);
      });

      input.addEventListener('keydown', (e) => {
        const items = list.querySelectorAll ? list.querySelectorAll('.search-result-item, .search-dict-card') : [];
        if (!dropdown.classList.contains('active') || items.length === 0) {
          if (e.key === 'Enter') {
            const rawVal = input.value.trim();
            if (rawVal) {
              e.preventDefault();
              dropdown.classList.remove('active');
              if (container) container.classList.remove('mobile-active');
              const openMazii = d.openMaziiWithQuery || root.openMaziiWithQuery;
              if (typeof openMazii === 'function') openMazii(rawVal);
            }
          }
          return;
        }

        if (e.key === 'ArrowDown') {
          e.preventDefault();
          selectedIndex = (selectedIndex + 1) % items.length;
          updateSelectedIndex(items);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          selectedIndex = (selectedIndex - 1 + items.length) % items.length;
          updateSelectedIndex(items);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (selectedIndex >= 0 && selectedIndex < items.length) {
            items[selectedIndex].click();
          } else {
            const rawVal = input.value.trim();
            if (rawVal) {
              dropdown.classList.remove('active');
              if (container) container.classList.remove('mobile-active');
              const openMazii = d.openMaziiWithQuery || root.openMaziiWithQuery;
              if (typeof openMazii === 'function') openMazii(rawVal);
            }
          }
        }
      });
    }

    if (doc.addEventListener) {
      doc.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
          e.preventDefault();
          if (input.focus) input.focus();
          if (input.select) input.select();
        }
        if (e.key === 'Escape') {
          stopHeaderVoiceSearch();
          dropdown.classList.remove('active');
          if (container) container.classList.remove('mobile-active');
        }
      });

      doc.addEventListener('click', (e) => {
        if (e.target && e.target.closest && !e.target.closest('.header-search-container')) {
          stopHeaderVoiceSearch();
          dropdown.classList.remove('active');
          if (container && (!input.value.trim() || root.innerWidth > 768)) {
            container.classList.remove('mobile-active');
          }
        }
      });
    }

    if (root.addEventListener) {
      root.addEventListener('hashchange', () => {
        stopHeaderVoiceSearch();
        dropdown.classList.remove('active');
        if (container) container.classList.remove('mobile-active');
      });
    }
  }

  const QuickSearchEngine = {
    QUICK_SEARCH_HISTORY_KEY,
    SEARCH_SCOPE_TABS,
    normalizeSearch,
    getQuickSearchHistory,
    saveQuickSearchHistory,
    clearQuickSearchHistory,
    highlightMatchedSnippet,
    scoreMasterTextField,
    searchEverything,
    initQuickSearch
  };

  root.QuickSearchEngine = QuickSearchEngine;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuickSearchEngine;
  }
})(typeof window !== 'undefined' ? window : globalThis);

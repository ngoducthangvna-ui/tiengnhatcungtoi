/**
 * BẢN ĐỒ CHƯƠNG TRÌNH HỌC TẬP & DANH MỤC 217 MODULE (CURRICULUM MANIFEST)
 * data/curriculum_manifest.js
 * --------------------------------------------------------------------------
 * Khai báo tập trung cấu trúc cây bài học, số lượng bài và quy tắc định tuyến
 * chunk dữ liệu cho toàn bộ 5 phân hệ đào tạo tiếng Nhật.
 */
(function(root) {
  'use strict';

  const CURRICULUM_MANIFEST = {
    totalModules: 217,
    sections: [
      {
        id: 'group-lessons',
        title: 'Bài Học',
        prefix: 'bai-',
        count: 50,
        subtext: num => (num <= 25 ? 'Minna N5' : 'Minna N4')
      },
      {
        id: 'group-quiz',
        title: 'Bài Tập',
        prefix: 'quiz-',
        count: 50,
        subtext: () => '70 Câu'
      },
      {
        id: 'group-dokkai',
        title: 'Đọc Hiểu',
        prefix: 'dokkai-',
        count: 50,
        subtext: () => '3 đoạn • 12 câu'
      },
      {
        id: 'group-kanji',
        title: 'Mẹo Nhớ Kanji',
        prefix: 'kanji-',
        count: 50,
        subtext: () => 'Mẹo nhớ Chữ Hán'
      },
      {
        id: 'group-radicals',
        title: 'Bộ Thủ',
        prefix: 'radicals-',
        count: 17,
        subtext: num => `Nhóm ${num} nét`
      }
    ],

    getSection(prefixOrId) {
      if (!prefixOrId || !Array.isArray(this.sections)) return null;
      return this.sections.find(s => s && (s.prefix === prefixOrId || s.id === prefixOrId)) || null;
    },

    getSectionCount(prefixOrId, fallback = 50) {
      const sec = this.getSection(prefixOrId);
      return (sec && Number.isFinite(Number(sec.count)) && Number(sec.count) > 0)
        ? Number(sec.count)
        : fallback;
    },

    /**
     * Tra cứu đường dẫn file chunk cho bất kỳ module ID nào
     */
    getScriptUrl(id) {
      if (!id || typeof id !== 'string') return null;
      const cleanId = id.trim().replace(/^#/, '').trim();
      if (!cleanId) return null;

      const lessonMax = this.getSectionCount('bai-', 50);
      const lessonMatch = cleanId.match(/^(?:bai|lesson)-(\d+)$/);
      if (lessonMatch) {
        const num = parseInt(lessonMatch[1], 10);
        if (!Number.isFinite(num) || num < 1 || num > lessonMax) return null;
        const start = Math.floor((num - 1) / 5) * 5 + 1;
        const end = start + 4;
        return `data/lessons_${start}_${end}.js`;
      }
      const quizMax = this.getSectionCount('quiz-', 50);
      const quizMatch = cleanId.match(/^quiz-(\d+)$/);
      if (quizMatch) {
        const num = parseInt(quizMatch[1], 10);
        if (!Number.isFinite(num) || num < 1 || num > quizMax) return null;
        const start = Math.floor((num - 1) / 5) * 5 + 1;
        const end = start + 4;
        return `data/quizzes_${start}_${end}.js`;
      }
      const kaiwaMax = this.getSectionCount('kaiwa-', 50);
      const kaiwaMatch = cleanId.match(/^kaiwa-(\d+)$/);
      if (kaiwaMatch) {
        const num = parseInt(kaiwaMatch[1], 10);
        if (!Number.isFinite(num) || num < 1 || num > kaiwaMax) return null;
        const start = Math.floor((num - 1) / 10) * 10 + 1;
        const end = start + 9;
        return `data/kaiwa_${start}_${end}.js`;
      }
      if (cleanId.startsWith('dokkai')) return 'data/dokkai.js';
      if (cleanId.startsWith('radicals')) return 'data/radicals_data.js';
      const kanjiMax = this.getSectionCount('kanji-', 50);
      const kanjiMatch = cleanId.match(/^(?:kanji)[^\d]*(\d+)/i);
      if (kanjiMatch) {
        const num = parseInt(kanjiMatch[1], 10);
        if (!Number.isFinite(num) || num < 1 || num > kanjiMax) return null;
        const start = Math.floor((num - 1) / 5) * 5 + 1;
        const end = start + 4;
        return `data/kanji_${start}_${end}.js`;
      }
      if (cleanId.startsWith('kanji')) return 'data/kanji_1_5.js';
      return null;
    },

    /**
     * Tra cứu đường dẫn chunk Bộ đề 2 — Chuyên sâu Ngữ pháp (nạp on-demand)
     */
    getGrammarQuizScriptUrl(idOrNum) {
      let num = NaN;
      if (typeof idOrNum === 'number') {
        num = idOrNum;
      } else if (typeof idOrNum === 'string') {
        const clean = idOrNum.trim().replace(/^#/, '').trim();
        const m = clean.match(/^(?:g?quiz-)?(\d+)$/);
        if (m) num = parseInt(m[1], 10);
      }
      const quizMax = this.getSectionCount('quiz-', 50);
      if (!Number.isFinite(num) || num < 1 || num > quizMax) return null;
      const start = Math.floor((num - 1) / 5) * 5 + 1;
      const end = start + 4;
      return `data/grammar_quizzes_${start}_${end}.js`;
    },

    getTotalModulesCount() {
      if (Array.isArray(this.sections) && this.sections.length > 0) {
        const sectionSum = this.sections.reduce((acc, sec) => {
          const c = sec && Number(sec.count);
          return acc + (Number.isFinite(c) && c > 0 ? c : 0);
        }, 0);
        if (sectionSum > 0) return sectionSum;
      }
      return Number.isFinite(Number(this.totalModules)) ? Number(this.totalModules) : 217;
    },

    /**
     * Chuẩn hóa & phân giải URL chunk dữ liệu theo module ID (Single Source of Truth)
     */
    resolveChunkUrl(id) {
      if (!id || typeof id !== 'string') return null;
      const cleanId = id.trim().replace(/^#/, '').trim();
      if (!cleanId) return null;
      return this.getScriptUrl(cleanId);
    },

    /**
     * Tra cứu các chunk dữ liệu đi kèm (companion) như hội thoại mở rộng 問題 Bài 1 - 25
     */
    getCompanionUrls(id) {
      if (!id || typeof id !== 'string') return [];
      const cleanId = id.trim().replace(/^#/, '').trim();
      const m = cleanId.match(/^kaiwa-(\d+)$/);
      if (!m) return [];
      const num = parseInt(m[1], 10);
      if (!Number.isFinite(num) || num < 1 || num > 25) return [];
      if (num <= 10) return ['data/kaiwa_mondai_1_10.js'];
      if (num <= 20) return ['data/kaiwa_mondai_11_20.js'];
      return ['data/kaiwa_mondai_21_25.js'];
    },

    /**
     * Trả về danh sách toàn bộ chunk URLs cần prefetch cho tìm kiếm & chạy nền
     * (Đọc động số bài từ sections manifest)
     */
    getAllPrefetchUrls(options = {}) {
      const includeInitialLessons = Boolean(options && options.includeInitialLessons);
      const urls = [
        'data/reference_hub_data.js'
      ];
      const lessonMax = this.getSectionCount('bai-', 50);
      const startLesson = includeInitialLessons ? 1 : 6;
      for (let i = startLesson; i <= lessonMax; i += 5) {
        urls.push(`data/lessons_${i}_${Math.min(i + 4, lessonMax)}.js`);
      }
      urls.push('data/dokkai.js');
      const quizMax = this.getSectionCount('quiz-', 50);
      for (let i = 1; i <= quizMax; i += 5) {
        urls.push(`data/quizzes_${i}_${Math.min(i + 4, quizMax)}.js`);
      }
      urls.push('data/radicals_data.js');
      const kanjiMax = this.getSectionCount('kanji-', 50);
      for (let i = 1; i <= kanjiMax; i += 5) {
        urls.push(`data/kanji_${i}_${Math.min(i + 4, kanjiMax)}.js`);
      }
      const kaiwaMax = this.getSectionCount('kaiwa-', 50);
      for (let i = 1; i <= kaiwaMax; i += 10) {
        urls.push(`data/kaiwa_${i}_${Math.min(i + 9, kaiwaMax)}.js`);
      }
      urls.push('data/kaiwa_mondai_1_10.js', 'data/kaiwa_mondai_11_20.js', 'data/kaiwa_mondai_21_25.js');
      return urls;
    }
  };

  // Bảo đảm tương thích toàn cầu
  if (typeof window !== 'undefined') window.CURRICULUM_MANIFEST = CURRICULUM_MANIFEST;
  if (typeof global !== 'undefined') global.CURRICULUM_MANIFEST = CURRICULUM_MANIFEST;
  if (typeof module !== 'undefined' && module.exports) module.exports = CURRICULUM_MANIFEST;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

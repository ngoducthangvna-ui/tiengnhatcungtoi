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
        subtext: () => '1 Bài • 5 Câu'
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

    /**
     * Tra cứu đường dẫn file chunk cho bất kỳ module ID nào
     */
    getScriptUrl(id) {
      if (!id || typeof id !== 'string') return null;
      const cleanId = id.trim().replace(/^#/, '').trim();
      if (!cleanId) return null;

      const lessonMatch = cleanId.match(/^(?:bai|lesson)-(\d+)$/);
      if (lessonMatch) {
        const num = parseInt(lessonMatch[1], 10);
        if (!Number.isFinite(num) || num < 1 || num > 50) return null;
        const start = Math.floor((num - 1) / 5) * 5 + 1;
        const end = start + 4;
        return `data/lessons_${start}_${end}.js`;
      }
      const quizMatch = cleanId.match(/^quiz-(\d+)$/);
      if (quizMatch) {
        const num = parseInt(quizMatch[1], 10);
        if (!Number.isFinite(num) || num < 1 || num > 50) return null;
        const start = Math.floor((num - 1) / 5) * 5 + 1;
        const end = start + 4;
        return `data/quizzes_${start}_${end}.js`;
      }
      const kaiwaMatch = cleanId.match(/^kaiwa-(\d+)$/);
      if (kaiwaMatch) {
        const num = parseInt(kaiwaMatch[1], 10);
        if (!Number.isFinite(num) || num < 1 || num > 50) return null;
        const start = Math.floor((num - 1) / 10) * 10 + 1;
        const end = start + 9;
        return `data/kaiwa_${start}_${end}.js`;
      }
      if (cleanId.startsWith('dokkai')) return 'data/dokkai.js';
      if (cleanId.startsWith('radicals')) return 'data/radicals_data.js';
      const kanjiMatch = cleanId.match(/^(?:kanji)[^\d]*(\d+)/i);
      if (kanjiMatch) {
        const num = parseInt(kanjiMatch[1], 10);
        if (!Number.isFinite(num) || num < 1 || num > 50) return null;
        const start = Math.floor((num - 1) / 5) * 5 + 1;
        const end = start + 4;
        return `data/kanji_${start}_${end}.js`;
      }
      if (cleanId.startsWith('kanji')) return 'data/kanji_data.js';
      return null;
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
     * Trả về danh sách toàn bộ chunk URLs cần prefetch cho tìm kiếm & chạy nền
     * (Sử dụng đúng 5 chunk kaiwa_1_10..kaiwa_41_50 & 10 chunk kanji_1_5..kanji_46_50 trên đĩa)
     */
    getAllPrefetchUrls(options = {}) {
      const includeInitialLessons = Boolean(options && options.includeInitialLessons);
      const urls = [
        'data/reference_hub_data.js'
      ];
      const startLesson = includeInitialLessons ? 1 : 6;
      for (let i = startLesson; i <= 46; i += 5) {
        urls.push(`data/lessons_${i}_${i + 4}.js`);
      }
      urls.push('data/dokkai.js');
      for (let i = 1; i <= 46; i += 5) {
        urls.push(`data/quizzes_${i}_${i + 4}.js`);
      }
      urls.push('data/radicals_data.js');
      for (let i = 1; i <= 46; i += 5) {
        urls.push(`data/kanji_${i}_${i + 4}.js`);
      }
      for (let i = 1; i <= 41; i += 10) {
        urls.push(`data/kaiwa_${i}_${i + 9}.js`);
      }
      return urls;
    }
  };

  // Bảo đảm tương thích toàn cầu
  if (typeof window !== 'undefined') window.CURRICULUM_MANIFEST = CURRICULUM_MANIFEST;
  if (typeof global !== 'undefined') global.CURRICULUM_MANIFEST = CURRICULUM_MANIFEST;
  if (typeof module !== 'undefined' && module.exports) module.exports = CURRICULUM_MANIFEST;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

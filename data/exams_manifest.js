/**
 * DANH MỤC METADATA 50 ĐỀ THI JLPT N5 & N4 (EXAMS MANIFEST)
 * data/exams_manifest.js
 * --------------------------------------------------------------------------
 * Cung cấp danh sách metadata siêu nhẹ cho toàn bộ 50 đề thi chuẩn JLPT mới:
 * - 25 Đề N5: 67 câu / 60 phút (Block 1 Từ vựng 20p + Block 2 Ngữ pháp & Đọc hiểu 40p)
 * - 25 Đề N4: 70 câu / 80 phút (Block 1 Từ vựng 25p + Block 2 Ngữ pháp & Đọc hiểu 55p)
 * - Thang điểm chuẩn khối Đọc/Viết: 120 / 180 điểm (Qua điểm liệt >= 38 điểm)
 */
(function(root) {
  'use strict';

  const EXAMS_MANIFEST = {
  "totalExams": 50,
  "n5Count": 25,
  "n4Count": 25,
  "totalQuestions": 3425,
  "defaultTimeLimitMinutes": 60,
  "maxScaledScore": 120,
  "minPassCutoffScore": 38,
  "passBenchmarkPercent": 50,
  "levelConfigs": {
    "N5": {
      "totalQuestions": 67,
      "totalTimeMinutes": 60,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "blocks": [
        {
          "id": "vocab",
          "title": "Phần 1: Từ Vựng (文字・語彙)",
          "shortTitle": "Từ vựng",
          "questionCount": 35,
          "timeLimitMinutes": 20,
          "timeLimitSeconds": 1200,
          "questionRange": [
            1,
            35
          ],
          "mondais": [
            {
              "id": "V1",
              "mondai": 1,
              "skill": "vocabulary",
              "title": "Cách đọc Kanji (漢字読み)",
              "count": 12,
              "range": [
                1,
                12
              ],
              "pointsPerQ": 1
            },
            {
              "id": "V2",
              "mondai": 2,
              "skill": "vocabulary",
              "title": "Viết Hiragana / Kanji (表記)",
              "count": 8,
              "range": [
                13,
                20
              ],
              "pointsPerQ": 1
            },
            {
              "id": "V3",
              "mondai": 3,
              "skill": "vocabulary",
              "title": "Điền từ theo ngữ cảnh (文脈規定)",
              "count": 10,
              "range": [
                21,
                30
              ],
              "pointsPerQ": 1
            },
            {
              "id": "V4",
              "mondai": 4,
              "skill": "vocabulary",
              "title": "Tìm từ đồng nghĩa (言い換え類義)",
              "count": 5,
              "range": [
                31,
                35
              ],
              "pointsPerQ": 2
            }
          ]
        },
        {
          "id": "grammar_reading",
          "title": "Phần 2: Ngữ Pháp & Đọc Hiểu (文法・読解)",
          "shortTitle": "Ngữ pháp & Đọc hiểu",
          "questionCount": 32,
          "timeLimitMinutes": 40,
          "timeLimitSeconds": 2400,
          "questionRange": [
            36,
            67
          ],
          "mondais": [
            {
              "id": "G1",
              "mondai": 1,
              "skill": "grammar",
              "title": "Chọn dạng ngữ pháp phù hợp (文の文法1)",
              "count": 16,
              "range": [
                36,
                51
              ],
              "pointsPerQ": 1.5
            },
            {
              "id": "G2",
              "mondai": 2,
              "skill": "grammar",
              "title": "Sắp xếp trật tự từ — Dấu sao ★ (文の文法2)",
              "count": 5,
              "range": [
                52,
                56
              ],
              "pointsPerQ": 2
            },
            {
              "id": "G3",
              "mondai": 3,
              "skill": "grammar",
              "title": "Ngữ pháp theo mạch đoạn văn (文章の文法)",
              "count": 5,
              "range": [
                57,
                61
              ],
              "pointsPerQ": 2
            },
            {
              "id": "R1",
              "mondai": 4,
              "skill": "reading",
              "title": "Đọc hiểu đoạn văn ngắn (内容理解・短文)",
              "count": 3,
              "range": [
                62,
                64
              ],
              "pointsPerQ": 5
            },
            {
              "id": "R2",
              "mondai": 5,
              "skill": "reading",
              "title": "Đọc hiểu đoạn văn trung bình (内容理解・中文)",
              "count": 2,
              "range": [
                65,
                66
              ],
              "pointsPerQ": 7
            },
            {
              "id": "R3",
              "mondai": 6,
              "skill": "reading",
              "title": "Tìm kiếm thông tin bảng biểu, tờ rơi (情報検索)",
              "count": 1,
              "range": [
                67,
                67
              ],
              "pointsPerQ": 7
            }
          ]
        }
      ]
    },
    "N4": {
      "totalQuestions": 70,
      "totalTimeMinutes": 80,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "blocks": [
        {
          "id": "vocab",
          "title": "Phần 1: Từ Vựng (文字・語彙)",
          "shortTitle": "Từ vựng",
          "questionCount": 35,
          "timeLimitMinutes": 25,
          "timeLimitSeconds": 1500,
          "questionRange": [
            1,
            35
          ],
          "mondais": [
            {
              "id": "V1",
              "mondai": 1,
              "skill": "vocabulary",
              "title": "Cách đọc Kanji (漢字読み)",
              "count": 9,
              "range": [
                1,
                9
              ],
              "pointsPerQ": 1
            },
            {
              "id": "V2",
              "mondai": 2,
              "skill": "vocabulary",
              "title": "Viết Hiragana / Kanji (表記)",
              "count": 6,
              "range": [
                10,
                15
              ],
              "pointsPerQ": 1
            },
            {
              "id": "V3",
              "mondai": 3,
              "skill": "vocabulary",
              "title": "Điền từ theo ngữ cảnh (文脈規定)",
              "count": 10,
              "range": [
                16,
                25
              ],
              "pointsPerQ": 1
            },
            {
              "id": "V4",
              "mondai": 4,
              "skill": "vocabulary",
              "title": "Tìm từ đồng nghĩa (言い換え類義)",
              "count": 5,
              "range": [
                26,
                30
              ],
              "pointsPerQ": 1.5
            },
            {
              "id": "V5",
              "mondai": 5,
              "skill": "vocabulary",
              "title": "Cách sử dụng từ đúng (用法)",
              "count": 5,
              "range": [
                31,
                35
              ],
              "pointsPerQ": 1.5
            }
          ]
        },
        {
          "id": "grammar_reading",
          "title": "Phần 2: Ngữ Pháp & Đọc Hiểu (文法・読解)",
          "shortTitle": "Ngữ pháp & Đọc hiểu",
          "questionCount": 35,
          "timeLimitMinutes": 55,
          "timeLimitSeconds": 3300,
          "questionRange": [
            36,
            70
          ],
          "mondais": [
            {
              "id": "G1",
              "mondai": 1,
              "skill": "grammar",
              "title": "Chọn dạng ngữ pháp phù hợp (文の文法1)",
              "count": 15,
              "range": [
                36,
                50
              ],
              "pointsPerQ": 1.5
            },
            {
              "id": "G2",
              "mondai": 2,
              "skill": "grammar",
              "title": "Sắp xếp trật tự từ — Dấu sao ★ (文の文法2)",
              "count": 5,
              "range": [
                51,
                55
              ],
              "pointsPerQ": 2
            },
            {
              "id": "G3",
              "mondai": 3,
              "skill": "grammar",
              "title": "Ngữ pháp theo mạch đoạn văn (文章の文法)",
              "count": 5,
              "range": [
                56,
                60
              ],
              "pointsPerQ": 2.5
            },
            {
              "id": "R1",
              "mondai": 4,
              "skill": "reading",
              "title": "Đọc hiểu đoạn văn ngắn (内容理解・短文)",
              "count": 4,
              "range": [
                61,
                64
              ],
              "pointsPerQ": 3
            },
            {
              "id": "R2",
              "mondai": 5,
              "skill": "reading",
              "title": "Đọc hiểu đoạn văn trung bình (内容理解・中文)",
              "count": 4,
              "range": [
                65,
                68
              ],
              "pointsPerQ": 4
            },
            {
              "id": "R3",
              "mondai": 6,
              "skill": "reading",
              "title": "Tìm kiếm thông tin bảng biểu, tờ rơi (情報検索)",
              "count": 2,
              "range": [
                69,
                70
              ],
              "pointsPerQ": 3.5
            }
          ]
        }
      ]
    }
  },
  "exams": [
    {
      "id": "exam-n5-01",
      "code": "N5-01",
      "level": "N5",
      "index": 1,
      "title": "Đề N5-01: Trợ từ cơ bản は‧の‧も‧か  & Câu danh từ (Bài 1–2) — Nguồn: Nihongo Quiz N5 & JLPT",
      "minnaLesson": "1–2",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-02",
      "code": "N5-02",
      "level": "N5",
      "index": 2,
      "title": "Đề N5-02: Chỉ định từ ここ‧そこ‧あそこ  & Thời gian に‧から‧まで  (Bài 3–4) — Nguồn: Nihongo NET",
      "minnaLesson": "3–4",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-03",
      "code": "N5-03",
      "level": "N5",
      "index": 3,
      "title": "Đề N5-03: Phương tiện で , Phương hướng へ  & Đồng hành と  (Bài 5) — Nguồn: GoJapan N5 Đề 2",
      "minnaLesson": "5",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-04",
      "code": "N5-04",
      "level": "N5",
      "index": 4,
      "title": "Đề N5-04: Tân ngữ を , Nơi hành động で  & Rủ rê ませんか‧ましょう  (Bài 6) — Nguồn: Nihongo NET Part",
      "minnaLesson": "6",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-05",
      "code": "N5-05",
      "level": "N5",
      "index": 5,
      "title": "Đề N5-05: Công cụ で  & Cho – Nhận あげます‧もらいます  (Bài 7) — Nguồn: Nihongo NET Part 3",
      "minnaLesson": "7",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-06",
      "code": "N5-06",
      "level": "N5",
      "index": 6,
      "title": "Đề N5-06: Tính từ đuôi い  và Tính từ đuôi な  (Bài 8) — Nguồn: Nihongo Quiz N5",
      "minnaLesson": "8",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-07",
      "code": "N5-07",
      "level": "N5",
      "index": 7,
      "title": "Đề N5-07: Sở thích 好き‧上手 , Nguyên nhân から  & Phó từ mức độ (Bài 9) — Nguồn: Nihongo NET Part",
      "minnaLesson": "9",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-08",
      "code": "N5-08",
      "level": "N5",
      "index": 8,
      "title": "Đề N5-08: Tồn tại あります‧います , Vị trí & Liệt kê や‧など  (Bài 10) — Nguồn: JLPT Official N5-",
      "minnaLesson": "10",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-09",
      "code": "N5-09",
      "level": "N5",
      "index": 9,
      "title": "Đề N5-09: Lượng từ đếm まい‧にん‧さつ‧ひき  & Khoảng thời gian (Bài 11) — Nguồn: Nihongo Quiz",
      "minnaLesson": "11",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-10",
      "code": "N5-10",
      "level": "N5",
      "index": 10,
      "title": "Đề N5-10: Quá khứ Tính từ & So sánh より‧ほうが‧いちばん  (Bài 12) — Nguồn: Nihongo NET Part 5",
      "minnaLesson": "12",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-11",
      "code": "N5-11",
      "level": "N5",
      "index": 11,
      "title": "Đề N5-11: Mong muốn ほしい‧たいです  & Mục đích に行きます  (Bài 13) — Nguồn: JLPT Official N5-",
      "minnaLesson": "13",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-12",
      "code": "N5-12",
      "level": "N5",
      "index": 12,
      "title": "Đề N5-12: Chia thể て , Yêu cầu てください  & Tiếp diễn ています  (Bài 14) — Nguồn: GoJapan N5 Đề 8",
      "minnaLesson": "14",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-13",
      "code": "N5-13",
      "level": "N5",
      "index": 13,
      "title": "Đề N5-13: Xin phép てもいいですか  & Cấm đoán てはいけません  (Bài 15) — Nguồn: Nihongo NET Part 6",
      "minnaLesson": "15",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-14",
      "code": "N5-14",
      "level": "N5",
      "index": 14,
      "title": "Đề N5-14: Nối câu bằng V て‧ A くて‧で  & Trình tự てから  (Bài 16) — Nguồn: Nihongo Quiz N5",
      "minnaLesson": "16",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-15",
      "code": "N5-15",
      "level": "N5",
      "index": 15,
      "title": "Đề N5-15: Thể ない , Yêu cầu ないでください  & なければなりません  (Bài 17) — Nguồn: GoJapan N5 Đề 8",
      "minnaLesson": "17",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-16",
      "code": "N5-16",
      "level": "N5",
      "index": 16,
      "title": "Đề N5-16: Thể từ điển V る , ことができます  & Trước khi まえに  (Bài 18) — Nguồn: Nihongo Quiz N5",
      "minnaLesson": "18",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-17",
      "code": "N5-17",
      "level": "N5",
      "index": 17,
      "title": "Đề N5-17: Thể た , Kinh nghiệm たことがあります  & Liệt kê たり〜たり  (Bài 19) — Nguồn: GoJapan N5 Đề",
      "minnaLesson": "19",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-18",
      "code": "N5-18",
      "level": "N5",
      "index": 18,
      "title": "Đề N5-18: Thể thông thường ( 普通形 ) & Đàm thoại thân mật (Bài 20) — Nguồn: Nihongo NET Part 7",
      "minnaLesson": "20",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-19",
      "code": "N5-19",
      "level": "N5",
      "index": 19,
      "title": "Đề N5-19: Trích dẫn と思います‧と言いました  & Xác nhận でしょう  (Bài 21) — Nguồn: Nihongo NET",
      "minnaLesson": "21",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-20",
      "code": "N5-20",
      "level": "N5",
      "index": 20,
      "title": "Đề N5-20: Mệnh đề định ngữ bổ nghĩa danh từ ( 連体修飾  — Bài 22) — Nguồn: Nihongo NET Part 9",
      "minnaLesson": "",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-21",
      "code": "N5-21",
      "level": "N5",
      "index": 21,
      "title": "Đề N5-21: Mệnh đề thời gian とき  & Điều kiện tất yếu と  (Bài 23) — Nguồn: Nihongo NET Part 10",
      "minnaLesson": "23",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-22",
      "code": "N5-22",
      "level": "N5",
      "index": 22,
      "title": "Đề N5-22: Cho – Nhận Hành Động てあげます‧てくれます‧てもらいます  (Bài 24) — Nguồn: Nihongo",
      "minnaLesson": "24",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-23",
      "code": "N5-23",
      "level": "N5",
      "index": 23,
      "title": "Đề N5-23: Giả định たら  & Nhượng bộ ても‧でも  (Bài 25) — Nguồn: Nihongo NET Part 12",
      "minnaLesson": "25",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-24",
      "code": "N5-24",
      "level": "N5",
      "index": 24,
      "title": "Đề N5-24: Tổng ôn Ngữ pháp N5 — Đề Thi Thực Chiến Quốc Tế Số 1 — Nguồn: JLPT Official N5G",
      "minnaLesson": "",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n5-25",
      "code": "N5-25",
      "level": "N5",
      "index": 25,
      "title": "Đề N5-25: Tổng ôn Ngữ pháp N5 — Đề Thi Thực Chiến Quốc Tế Số 2 — Nguồn: Uno Japano N5 (D03)",
      "minnaLesson": "",
      "timeLimitMinutes": 60,
      "block1Minutes": 20,
      "block2Minutes": 40,
      "questionCount": 67,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 60,
      "hasPassage": true
    },
    {
      "id": "exam-n4-01",
      "code": "N4-01",
      "level": "N4",
      "index": 26,
      "title": "Đề N4-01: Quy định đổ rác ở khu phố mới & Kinh nghiệm mua giày qua mạng",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-02",
      "code": "N4-02",
      "level": "N4",
      "index": 27,
      "title": "Đề N4-02: Tự chuẩn bị hộp cơm trưa & Lần đầu bán hàng ở chợ đồ cũ",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-03",
      "code": "N4-03",
      "level": "N4",
      "index": 28,
      "title": "Đề N4-03: Cuối tuần ở thư viện thành phố & Tiệm sửa quần áo đầu phố",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-04",
      "code": "N4-04",
      "level": "N4",
      "index": 29,
      "title": "Đề N4-04: Đổi lịch hẹn khám răng & Chọn quà khi đến thăm nhà bạn",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-05",
      "code": "N4-05",
      "level": "N4",
      "index": 30,
      "title": "Đề N4-05: Chiếc xe đạp cũ và tiệm sửa xe & Góc sách thú vị ở hiệu sách nhỏ",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-06",
      "code": "N4-06",
      "level": "N4",
      "index": 31,
      "title": "Đề N4-06: Làm thêm ở hiệu sách gần ga & Lễ hội mùa thu ở khu phố",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-07",
      "code": "N4-07",
      "level": "N4",
      "index": 32,
      "title": "Đề N4-07: Chuẩn bị gian hàng lễ hội trường & Kinh nghiệm đi xem pháo hoa",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-08",
      "code": "N4-08",
      "level": "N4",
      "index": 33,
      "title": "Đề N4-08: Thói quen chạy bộ buổi sáng & Lần đầu trải nghiệm trà đạo",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-09",
      "code": "N4-09",
      "level": "N4",
      "index": 34,
      "title": "Đề N4-09: Một ngày trải nghiệm ở nông trại & Lần đầu mặc kimono dạo phố cổ",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-10",
      "code": "N4-10",
      "level": "N4",
      "index": 35,
      "title": "Đề N4-10: Tìm ra cách học ngoại ngữ phù hợp & Đón năm mới đầu tiên ở Nhật",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-11",
      "code": "N4-11",
      "level": "N4",
      "index": 36,
      "title": "Đề N4-11: Chuyến tàu nhầm hướng và bài học & Nhóm chạy bộ cuối tuần quanh hồ",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-12",
      "code": "N4-12",
      "level": "N4",
      "index": 37,
      "title": "Đề N4-12: Chuyến đi biển đầu hè & Lần đầu học bơi ở bể bơi thành phố",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-13",
      "code": "N4-13",
      "level": "N4",
      "index": 38,
      "title": "Đề N4-13: Dịch vụ gửi hành lý ở khách sạn & Vườn rau nhỏ trên ban công",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-14",
      "code": "N4-14",
      "level": "N4",
      "index": 39,
      "title": "Đề N4-14: Chờ chuyến bay ở sân bay & Lần đầu tự làm bánh sinh nhật",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-15",
      "code": "N4-15",
      "level": "N4",
      "index": 40,
      "title": "Đề N4-15: Chiếc ví bị bỏ quên trên xe buýt & Hành trình tập chơi đàn guitar",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-16",
      "code": "N4-16",
      "level": "N4",
      "index": 41,
      "title": "Đề N4-16: Quy tắc dọn bàn và tài liệu văn phòng & Tình nguyện làm sạch bãi biển",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-17",
      "code": "N4-17",
      "level": "N4",
      "index": 42,
      "title": "Đề N4-17: Cải tiến cách họp nhóm hiệu quả & Thói quen tái chế ở siêu thị và khu phố",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-18",
      "code": "N4-18",
      "level": "N4",
      "index": 43,
      "title": "Đề N4-18: Sự cố với máy in trước giờ họp & Tiết kiệm điện mùa đông ở ký túc xá",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-19",
      "code": "N4-19",
      "level": "N4",
      "index": 44,
      "title": "Đề N4-19: Chia tay người đồng nghiệp thân thiết & Hoạt động trồng cây bảo vệ rừng",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-20",
      "code": "N4-20",
      "level": "N4",
      "index": 45,
      "title": "Đề N4-20: Một tuần thực tập tại công ty & Giờ học vui cùng các em nhỏ",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-21",
      "code": "N4-21",
      "level": "N4",
      "index": 46,
      "title": "Đề N4-21: Hiểu lầm qua tin nhắn với bạn thân & Lần đầu dùng máy thuyết minh ở bảo tàng",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-22",
      "code": "N4-22",
      "level": "N4",
      "index": 47,
      "title": "Đề N4-22: Ba ngày trông hộ chú chó nhỏ & Niềm vui xem phim tối giữa tuần",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-23",
      "code": "N4-23",
      "level": "N4",
      "index": 48,
      "title": "Đề N4-23: Bữa cơm cuối tuần của gia đình & Chụp ảnh đẹp hơn khi đi dạo",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-24",
      "code": "N4-24",
      "level": "N4",
      "index": 49,
      "title": "Đề N4-24: Hướng dẫn ông bà dùng điện thoại & Làm báo tường giới thiệu khu phố quanh trường",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    },
    {
      "id": "exam-n4-25",
      "code": "N4-25",
      "level": "N4",
      "index": 50,
      "title": "Đề N4-25: Tình cảm ấm áp với bác hàng xóm & Lần đầu xem kịch trên sân khấu",
      "minnaLesson": "",
      "timeLimitMinutes": 80,
      "block1Minutes": 25,
      "block2Minutes": 55,
      "questionCount": 70,
      "maxScaledScore": 120,
      "minPassCutoffScore": 38,
      "recommendedPassScore": 63,
      "hasPassage": true
    }
  ]
};

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXAMS_MANIFEST;
  } else {
    root.EXAMS_MANIFEST = EXAMS_MANIFEST;
  }
})(typeof window !== 'undefined' ? window : global);

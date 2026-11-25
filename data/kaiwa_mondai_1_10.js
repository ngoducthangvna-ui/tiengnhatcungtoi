/**
 * Dữ liệu Hội thoại Mở rộng 問題 (CD Sơ cấp I) — Bài 1 - 10
 * Tự động chuẩn hóa 100% Furigana (<ruby>), Audio Sprite & Ngữ điệu.
 */
(function(root) {
  'use strict';
  const kaiwa_mondai_1_10 = {
  "kaiwa-1": [
    {
      "id": "kaiwa-1-m1",
      "mondaiNum": 1,
      "trackNum": 2,
      "tabLabel": "問題 1",
      "tabSub": "5 câu Hỏi-Đáp",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>1<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 1 · Mondai 1: Phản xạ hỏi tên, tuổi, quốc tịch",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 02",
      "context": "Luyện nghe câu hỏi trực tiếp và phản xạ trả lời nhanh bằng tiếng Nhật về tên, tuổi, quốc tịch và nghề nghiệp của bản thân.",
      "audioSrc": "audio/kaiwa/mondai_1_1.mp3",
      "audioDuration": 31.06,
      "characters": [
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k1-m1-1",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>第<rt>だい</rt></ruby>1<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "第1課、問題1番。",
          "vi": "Bài 1, bài luyện nghe số 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            0.35,
            4.28
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Giới thiệu phần Mondai 1 của Bài 1 (<ruby>第<rt>だい</rt></ruby>1<ruby>課<rt>か</rt></ruby> = bài 1, <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby> = bài tập số 1).</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m1-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>例<rt>れい</rt></ruby>。",
          "rawJp": "例。",
          "vi": "Ví dụ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            5.22,
            5.68
          ],
          "explanation": "<ul><li><b><ruby>例<rt>れい</rt></ruby> (れい)</b>: Bắt đầu câu mẫu để người học nghe làm quen trước khi vào câu chính.</li></ul>",
          "segmentTitle": "例 · Ví dụ",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m1-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたは<ruby>先生<rt>せんせい</rt></ruby>ですか。",
          "rawJp": "あなたは先生ですか。",
          "vi": "Bạn có phải là giáo viên không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            5.68,
            8.22
          ],
          "explanation": "<ul><li><b>A は B です</b>: Mẫu câu khẳng định cơ bản, với trợ từ <b>は</b> (đọc là <i>wa</i>) đánh dấu chủ ngữ.</li><li><b>ですか</b>: Trợ từ <b>か</b> ở cuối câu biến thành câu nghi vấn xác nhận đúng/sai.</li></ul>"
        },
        {
          "id": "k1-m1-4",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            9.67,
            10.24
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo bắt đầu câu hỏi số 1 trong bài luyện phản xạ.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m1-5",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "question",
          "jp": "あなたはサントスさんですか。",
          "rawJp": "あなたはサントスさんですか。",
          "vi": "Bạn có phải là anh/chị Santos không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            10.24,
            12.8
          ],
          "explanation": "<ul><li><b>～さん</b>: Hậu tố xưng hô lịch sự gắn sau tên người khác (không tự gắn sau tên mình).</li><li><b>あなた</b>: Đại từ ngôi thứ hai (“bạn”), trong giao tiếp tự nhiên thường gọi thẳng tên + さん thay cho あなた.</li></ul>"
        },
        {
          "id": "k1-m1-6",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            14.25,
            14.69
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m1-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "question",
          "jp": "お<ruby>名前<rt>なまえ</rt></ruby>は？",
          "rawJp": "お名前は？",
          "vi": "Tên của bạn là gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.85
          ],
          "time": [
            15.69,
            16.48
          ],
          "explanation": "<ul><li><b>お<ruby>名前<rt>なまえ</rt></ruby> (おなまえ)</b>: Tiền tố <b>お</b> thêm trước danh từ <ruby>名<rt>めい</rt></ruby><ruby>前<rt>まえ</rt></ruby> để thể hiện sự lịch sự khi hỏi tên người đối diện.</li><li><b>Câu hỏi rút gọn</b>: Lược bỏ 「は <ruby>何ですか<rt>なんですか</rt></ruby>」 nhưng vẫn lên giọng ở cuối câu để hỏi ngắn gọn, tự nhiên.</li></ul>"
        },
        {
          "id": "k1-m1-8",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            17.96,
            18.5
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m1-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>何歳<rt>なんさい</rt></ruby>ですか。",
          "rawJp": "何歳ですか。",
          "vi": "Bạn bao nhiêu tuổi?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.62,
            0.85
          ],
          "time": [
            19.5,
            20.52
          ],
          "explanation": "<ul><li><b><ruby>何歳<rt>なんさい</rt></ruby> (なんさい)</b>: Từ để hỏi tuổi tác; cách hỏi lịch sự hơn nữa là <b>おいくつですか</b>.</li></ul>"
        },
        {
          "id": "k1-m1-10",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            21.98,
            22.49
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m1-11",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "question",
          "jp": "アメリカ<ruby>人<rt>じん</rt></ruby>ですか。",
          "rawJp": "アメリカ人ですか。",
          "vi": "Bạn là người Mỹ phải không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            23.41,
            24.55
          ],
          "explanation": "<ul><li><b>[Tên nước] + <ruby>人<rt>ひと</rt></ruby> (じん)</b>: Ghép hậu tố <ruby>人<rt>ひと</rt></ruby> sau tên quốc gia để chỉ quốc tịch (アメリカ<ruby>人<rt>じん</rt></ruby> = người Mỹ, ベトナム<ruby>人<rt>ひと</rt></ruby> = người Việt Nam).</li></ul>"
        },
        {
          "id": "k1-m1-12",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            26.04,
            26.4
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m1-13",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "question",
          "jp": "<ruby>会社員<rt>かいしゃいん</rt></ruby>ですか。",
          "rawJp": "会社員ですか。",
          "vi": "Bạn là nhân viên công ty phải không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.62,
            0.85
          ],
          "time": [
            27.35,
            28.39
          ],
          "explanation": "<ul><li><b><ruby>会社員<rt>かいしゃいん</rt></ruby> (かいしゃいん)</b>: Danh từ chỉ nghề nghiệp “nhân viên công ty” nói chung (khi nói tên công ty cụ thể dùng 「～の <ruby>社員<rt>しゃいん</rt></ruby>」).</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-1-m2",
      "mondaiNum": 2,
      "trackNum": 3,
      "tabLabel": "問題 2",
      "tabSub": "2 đoạn · Chào hỏi",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>1<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>2<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 1 · Mondai 2: Giới thiệu bản thân & hỏi thông tin",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 03",
      "context": "Thực hành nghe và đóng vai trong các đoạn hội thoại ngắn khi chào buổi sáng, giới thiệu người mới và hỏi tên tuổi lần đầu gặp mặt.",
      "audioSrc": "audio/kaiwa/mondai_1_2.mp3",
      "audioDuration": 30.04,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "schmidt",
          "badgeJp": "シュミット",
          "fullNameJp": "カール・シュミット",
          "roleVi": "Anh Schmidt (kỹ sư Đức, Power Denki)",
          "color": "emerald",
          "gender": "male",
          "pitch": 0.95,
          "rate": 0.94,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        },
        {
          "id": "wang",
          "badgeJp": "ワン",
          "fullNameJp": "ワン",
          "roleVi": "Anh Wang (bác sĩ bệnh viện Kobe)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.02,
          "rate": 0.95,
          "voice": "ja-JP-DaichiNeural",
          "speechGenVoice": "Daichi",
          "voiceName": "Daichi (Nam trưởng thành)"
        }
      ],
      "dialogue": [
        {
          "id": "k1-m2-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "2番。",
          "vi": "Bài luyện nghe số 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.4,
            0.97
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Bắt đầu phần Mondai 2 (2<ruby>番<rt>ばん</rt></ruby> = bài số 2).</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m2-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>例<rt>れい</rt></ruby>。",
          "rawJp": "例。",
          "vi": "Ví dụ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            1.97,
            2.41
          ],
          "explanation": "<ul><li><b><ruby>例<rt>れい</rt></ruby> (れい)</b>: Giới thiệu đoạn hội thoại mẫu trước khi vào bài nghe chính.</li></ul>",
          "segmentTitle": "例 · Ví dụ",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m2-3",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "おはようございます。",
          "rawJp": "おはようございます。",
          "vi": "Chào buổi sáng.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.68,
            0.64,
            0.59,
            0.55,
            0.55,
            0.53,
            0.38
          ],
          "time": [
            3.33,
            4.34
          ],
          "explanation": "<ul><li><b>おはようございます</b>: Lời chào buổi sáng lịch sự (trong quan hệ thân mật dùng rút gọn 「おはよう」).</li></ul>"
        },
        {
          "id": "k1-m2-4",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "greeting_gratitude",
          "jp": "おはようございます。",
          "rawJp": "おはようございます。",
          "vi": "Chào buổi sáng.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.68,
            0.64,
            0.59,
            0.55,
            0.55,
            0.53,
            0.38
          ],
          "time": [
            4.83,
            5.86
          ],
          "explanation": "<ul><li><b>Đáp lại lời chào</b>: Khi được chào buổi sáng, người nghe đáp lại bằng chính mẫu câu 「おはようございます」.</li></ul>"
        },
        {
          "id": "k1-m2-5",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            7.93,
            8.44
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m2-6",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "こちらはパワー<ruby>電気<rt>でんき</rt></ruby>のシュミットさんです。",
          "rawJp": "こちらはパワー電気のシュミットさんです。",
          "vi": "Đây là anh Schmidt của công ty Điện lực Power.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            9.4,
            11.78
          ],
          "explanation": "<ul><li><b>こちら</b>: Chỉ người ở gần mình một cách lịch sự khi giới thiệu (“vị này / đây là”).</li><li><b>[Tổ chức] の [Tên]</b>: Trợ từ <b>の</b> nối tên công ty/trường học với tên nhân sự trực thuộc.</li></ul>"
        },
        {
          "id": "k1-m2-7",
          "speakerId": "schmidt",
          "speakerBadge": "シュミット",
          "speakerColor": "emerald",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "greeting_gratitude",
          "jp": "<ruby>初<rt>はじ</rt></ruby>めまして、シュミットです。どうぞよろしく。",
          "rawJp": "初めまして、シュミットです。どうぞよろしく。",
          "vi": "Rất hân hạnh được gặp, tôi là Schmidt. Xin được giúp đỡ ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.69,
            0.66,
            0.62,
            0.59,
            0.59,
            0.62,
            0.64,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.53,
            0.38
          ],
          "time": [
            12.55,
            15.2
          ],
          "explanation": "<ul><li><b><ruby>初<rt>はじ</rt></ruby>めまして (はじめまして)</b>: Câu chào mở đầu khi lần đầu gặp gỡ ai đó.</li><li><b>どうぞよろしく</b>: Lời chào kết thúc màn tự giới thiệu (dạng đầy đủ lịch sự hơn là <b><ruby>どうぞよろしくお願いします<rt>どうぞ、よろしくおねがいします</rt></ruby></b>).</li></ul>"
        },
        {
          "id": "k1-m2-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            16.92,
            17.87
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m2-9",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "お<ruby>名前<rt>なまえ</rt></ruby>は？",
          "rawJp": "お名前は？",
          "vi": "Tên anh là gì ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.85
          ],
          "time": [
            18.61,
            19.57
          ],
          "explanation": "<ul><li><b>お<ruby>名前<rt>なまえ</rt></ruby>は？</b>: Cách hỏi tên ngắn gọn, lên giọng cuối câu, dùng tiền tố lịch sự <b>お</b>.</li></ul>"
        },
        {
          "id": "k1-m2-10",
          "speakerId": "wang",
          "speakerBadge": "ワン",
          "speakerColor": "amber",
          "voice": "ja-JP-DaichiNeural",
          "emotion": "statement",
          "jp": "ワンです。",
          "rawJp": "ワンです。",
          "vi": "Tôi là Wang.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            20.11,
            20.73
          ],
          "explanation": "<ul><li><b>[Tên] です</b>: Trả lời trực tiếp tên riêng kết hợp です, không tự gắn 「さん」 vào tên của bản thân.</li></ul>"
        },
        {
          "id": "k1-m2-11",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "アンさんですか。",
          "rawJp": "アンさんですか。",
          "vi": "Anh là An phải không ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            21.42,
            22.39
          ],
          "explanation": "<ul><li><b>Xác nhận lại thông tin</b>: Người nghe xác nhận lại phát âm tên vừa nghe (ワン vs アン) bằng câu hỏi đuôi <b>ですか</b>.</li></ul>"
        },
        {
          "id": "k1-m2-12",
          "speakerId": "wang",
          "speakerBadge": "ワン",
          "speakerColor": "amber",
          "voice": "ja-JP-DaichiNeural",
          "emotion": "statement",
          "jp": "いいえ、ワンです。",
          "rawJp": "いいえ、ワンです。",
          "vi": "Không, tôi là Wang.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            22.64,
            24.04
          ],
          "explanation": "<ul><li><b>いいえ</b>: Từ phủ định dùng để đính chính thông tin chưa đúng, sau đó nêu lại tên chính xác.</li></ul>"
        },
        {
          "id": "k1-m2-13",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>何歳<rt>なんさい</rt></ruby>ですか。",
          "rawJp": "何歳ですか。",
          "vi": "Anh bao nhiêu tuổi ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.62,
            0.85
          ],
          "time": [
            24.87,
            25.87
          ],
          "explanation": "<ul><li><b><ruby>何歳<rt>なんさい</rt></ruby>ですか</b>: Câu hỏi tuổi tác trực tiếp với từ để hỏi <b><ruby>何歳<rt>なんさい</rt></ruby> (なんさい)</b>.</li></ul>"
        },
        {
          "id": "k1-m2-14",
          "speakerId": "wang",
          "speakerBadge": "ワン",
          "speakerColor": "amber",
          "voice": "ja-JP-DaichiNeural",
          "emotion": "statement",
          "jp": "29<ruby>歳<rt>さい</rt></ruby>です。",
          "rawJp": "29歳です。",
          "vi": "Tôi 29 tuổi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            26.26,
            27.43
          ],
          "explanation": "<ul><li><b>29<ruby>歳<rt>さい</rt></ruby> (にじゅうきゅうさい)</b>: Ghép số đếm + hậu tố <b><ruby>歳<rt>さい</rt></ruby> (さい)</b> để nói tuổi; lưu ý các mốc biến âm đặc biệt như 1<ruby>歳<rt>さい</rt></ruby> (いっさい), 8<ruby>歳<rt>さい</rt></ruby> (はっさい), 10<ruby>歳<rt>さい</rt></ruby> (じゅっさい), 20<ruby>歳<rt>さい</rt></ruby> (はたち).</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-1-m3",
      "mondaiNum": 3,
      "trackNum": 4,
      "tabLabel": "問題 3",
      "tabSub": "3 đoạn · Nghe ○/×",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>1<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>3<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 1 · Mondai 3: Nghe hiểu & kiểm chứng thông tin",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 04",
      "context": "Nghe các đoạn hội thoại giới thiệu tuổi, nghề nghiệp, quê quán rồi kiểm tra xem câu nhận định cuối bài là Đúng (○) hay Sai (×).",
      "audioSrc": "audio/kaiwa/mondai_1_3.mp3",
      "audioDuration": 77.27,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "boy",
          "badgeJp": "太郎",
          "fullNameJp": "<ruby>太郎<rt>たろう</rt></ruby>ちゃん",
          "roleVi": "Bé Taro (học sinh tiểu học)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.12,
          "rate": 0.98,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "santos",
          "badgeJp": "サントス",
          "fullNameJp": "ホセ・サントス",
          "roleVi": "Anh Santos (nhân viên Brazil Air)",
          "color": "emerald",
          "gender": "male",
          "pitch": 0.95,
          "rate": 0.94,
          "voice": "ja-JP-DaichiNeural",
          "speechGenVoice": "Daichi",
          "voiceName": "Daichi (Nam trưởng thành)"
        },
        {
          "id": "miller",
          "badgeJp": "ミラー",
          "fullNameJp": "マイク・ミラー",
          "roleVi": "Anh Mike Miller (Mỹ, công ty IMC)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.04,
          "rate": 0.95,
          "voice": "ja-JP-NaokiNeural",
          "speechGenVoice": "Naoki",
          "voiceName": "Naoki (Nam lịch thiệp)"
        },
        {
          "id": "sato",
          "badgeJp": "佐藤",
          "fullNameJp": "<ruby>佐藤<rt>さとう</rt></ruby>",
          "roleVi": "Chị Sato (nhân viên công ty IMC)",
          "color": "blue",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        },
        {
          "id": "lee",
          "badgeJp": "イ",
          "fullNameJp": "イ",
          "roleVi": "Chị Lee (nghiên cứu viên người Hàn)",
          "color": "rose",
          "gender": "female",
          "pitch": 1,
          "rate": 0.95,
          "voice": "ja-JP-ShioriNeural",
          "speechGenVoice": "Shiori",
          "voiceName": "Shiori (Nữ điềm đạm)"
        }
      ],
      "dialogue": [
        {
          "id": "k1-m3-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "3番。",
          "vi": "Bài luyện nghe số 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.37,
            1.16
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Bắt đầu phần Mondai 3 (nghe hội thoại và chọn ○ hoặc ×).</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m3-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>例<rt>れい</rt></ruby>1。",
          "rawJp": "例1。",
          "vi": "Ví dụ 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.17,
            3.19
          ],
          "explanation": "<ul><li><b><ruby>例<rt>れい</rt></ruby>1 (れいいち)</b>: Giới thiệu đoạn ví dụ thứ nhất.</li></ul>",
          "segmentTitle": "例 1",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m3-3",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>太郎<rt>たろう</rt></ruby>ちゃんは<ruby>何歳<rt>なんさい</rt></ruby>ですか。",
          "rawJp": "太郎ちゃんは何歳ですか。",
          "vi": "Bé Taro bao nhiêu tuổi rồi?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            3.19,
            5.84
          ],
          "explanation": "<ul><li><b>～ちゃん</b>: Hậu tố gọi thân mật dùng cho trẻ em hoặc bé trai/bé gái nhỏ tuổi thay cho ～さん.</li></ul>"
        },
        {
          "id": "k1-m3-4",
          "speakerId": "boy",
          "speakerBadge": "太郎",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "8<ruby>歳<rt>さい</rt></ruby>です。",
          "rawJp": "8歳です。",
          "vi": "Cháu 8 tuổi ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            6.46,
            7.35
          ],
          "explanation": "<ul><li><b>8<ruby>歳<rt>さい</rt></ruby> (はっさい)</b>: Số 8 kết hợp với <ruby>歳<rt>さい</rt></ruby> bị biến âm thành <b>はっさい</b> (âm ngắt っ).</li></ul>"
        },
        {
          "id": "k1-m3-5",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>太郎<rt>たろう</rt></ruby>ちゃんは10<ruby>歳<rt>さい</rt></ruby>です。",
          "rawJp": "太郎ちゃんは10歳です。",
          "vi": "Bé Taro 10 tuổi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            10.32,
            12.17
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại bé Taro trả lời là <b>8<ruby>歳<rt>さい</rt></ruby> (8 tuổi)</b>, còn câu nhận định nói 10<ruby>歳<rt>さい</rt></ruby> (10 tuổi).</li><li><b>10<ruby>歳<rt>さい</rt></ruby> (じゅっさい)</b>: Số 10 khi ghép với <ruby>歳<rt>さい</rt></ruby> cũng biến âm thành âm ngắt っ (じゅっさい / じっさい).</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k1-m3-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>例<rt>れい</rt></ruby>2。",
          "rawJp": "例2。",
          "vi": "Ví dụ 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            14.34,
            15.1
          ],
          "explanation": "<ul><li><b><ruby>例<rt>れい</rt></ruby>2 (れいに)</b>: Giới thiệu đoạn ví dụ thứ hai.</li></ul>",
          "segmentTitle": "例 2",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m3-7",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "サントスさんは<ruby>先生<rt>せんせい</rt></ruby>ですか。",
          "rawJp": "サントスさんは先生ですか。",
          "vi": "Anh Santos có phải là giáo viên không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            16.07,
            17.8
          ],
          "explanation": "<ul><li><b><ruby>先生<rt>せんせい</rt></ruby> (せんせい)</b>: Dùng để gọi hoặc chỉ nghề nghiệp giáo viên, bác sĩ, luật sư (không dùng để tự xưng nghề nghiệp của mình khi nói 「<ruby>私<rt>わたし</rt></ruby>は<ruby>教師<rt>きょうし</rt></ruby>です」).</li></ul>"
        },
        {
          "id": "k1-m3-8",
          "speakerId": "santos",
          "speakerBadge": "サントス",
          "speakerColor": "emerald",
          "voice": "ja-JP-DaichiNeural",
          "emotion": "statement",
          "jp": "いいえ、<ruby>先生<rt>せんせい</rt></ruby>じゃありません。<ruby>会社員<rt>かいしゃいん</rt></ruby>です。",
          "rawJp": "いいえ、先生じゃありません。会社員です。",
          "vi": "Không, tôi không phải giáo viên. Tôi là nhân viên công ty.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.48,
            0.35
          ],
          "time": [
            18.44,
            21.43
          ],
          "explanation": "<ul><li><b>～じゃありません</b>: Dạng phủ định lịch sự của danh từ (tương đương <b>ではありません</b> trong văn viết/trang trọng).</li></ul>"
        },
        {
          "id": "k1-m3-9",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "サントスさんは<ruby>会社員<rt>かいしゃいん</rt></ruby>です。",
          "rawJp": "サントスさんは会社員です。",
          "vi": "Anh Santos là nhân viên công ty.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            24.38,
            26.29
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Santos phủ nhận là giáo viên và khẳng định mình là <b><ruby>会社員<rt>かいしゃいん</rt></ruby> (nhân viên công ty)</b>.</li><li><b>Khẳng định lại thông tin</b>: Dùng cấu trúc <b>N1 は N2 です</b> để tóm tắt đúng nghề nghiệp được nêu.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k1-m3-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            28.37,
            28.96
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Bắt đầu đoạn nghe hiểu số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m3-11",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-NaokiNeural",
          "emotion": "greeting_gratitude",
          "jp": "<ruby>初<rt>はじ</rt></ruby>めまして、ミラーです。アメリカから<ruby>来<rt>き</rt></ruby>ました。どうぞよろしく。",
          "rawJp": "初めまして、ミラーです。アメリカから来ました。どうぞよろしく。",
          "vi": "Rất hân hạnh được gặp, tôi là Miller. Tôi đến từ Mỹ. Mong được giúp đỡ ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.69,
            0.66,
            0.62,
            0.59,
            0.59,
            0.62,
            0.64,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.53,
            0.38
          ],
          "time": [
            28.96,
            34.55
          ],
          "explanation": "<ul><li><b>[Nơi chốn] から<ruby>来<rt>き</rt></ruby>ました</b>: Mẫu câu nói quê quán/xuất xứ (“tôi đến từ…”), với trợ từ <b>から</b> chỉ điểm xuất phát.</li></ul>"
        },
        {
          "id": "k1-m3-12",
          "speakerId": "sato",
          "speakerBadge": "佐藤",
          "speakerColor": "blue",
          "voice": "ja-JP-AoiNeural",
          "emotion": "greeting_gratitude",
          "jp": "<ruby>佐藤<rt>さとう</rt></ruby>です。どうぞよろしく。",
          "rawJp": "佐藤です。どうぞよろしく。",
          "vi": "Tôi là Sato. Rất mong được anh giúp đỡ.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.68,
            0.65,
            0.6,
            0.57,
            0.56,
            0.58,
            0.6,
            0.53,
            0.38
          ],
          "time": [
            35.1,
            37.2
          ],
          "explanation": "<ul><li><b>Đáp lễ giới thiệu</b>: Người nghe giới thiệu ngắn gọn tên mình kèm <b>どうぞよろしく</b> để đáp lại.</li></ul>"
        },
        {
          "id": "k1-m3-13",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんはアメリカ<ruby>人<rt>じん</rt></ruby>です。",
          "rawJp": "ミラーさんはアメリカ人です。",
          "vi": "Anh Miller là người Mỹ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.48,
            0.35
          ],
          "time": [
            40.04,
            41.88
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Miller nói rõ 「アメリカから<ruby>来<rt>き</rt></ruby>ました」(đến từ Mỹ), khớp với nhận định là người Mỹ (アメリカ<ruby>人<rt>じん</rt></ruby>).</li><li><b>Liên hệ từ vựng</b>: Từ thông tin nơi đến 「アメリカから」 suy ra quốc tịch 「アメリカ<ruby>人<rt>じん</rt></ruby>」.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k1-m3-14",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            43.5,
            44.17
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn nghe hiểu số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m3-15",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あの<ruby>方<rt>かた</rt></ruby>はどなたですか。",
          "rawJp": "あの方はどなたですか。",
          "vi": "Vị kia là ai vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            45.29,
            46.74
          ],
          "explanation": "<ul><li><b>あの<ruby>方<rt>かた</rt></ruby> (あのかた) / どなた</b>: Cách hỏi kính trọng tương ứng với 「あの<ruby>人<rt>ひと</rt></ruby>」 và 「だれ」 khi nói về người ở xa.</li></ul>"
        },
        {
          "id": "k1-m3-16",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "カリナさんです。",
          "rawJp": "カリナさんです。",
          "vi": "Là chị Karina.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            47.49,
            48.43
          ],
          "explanation": "<ul><li><b>Trả lời trực tiếp</b>: Lược bỏ chủ ngữ 「あの<ruby>方<rt>かた</rt></ruby>は」 đã rõ trong ngữ cảnh, chỉ đáp phần trọng tâm 「カリナさんです」.</li></ul>"
        },
        {
          "id": "k1-m3-17",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>先生<rt>せんせい</rt></ruby>ですか。",
          "rawJp": "先生ですか。",
          "vi": "Chị ấy là giáo viên à?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.62,
            0.85
          ],
          "time": [
            49.01,
            50.01
          ],
          "explanation": "<ul><li><b>Câu hỏi tiếp nối</b>: Hỏi tiếp về nghề nghiệp của nhân vật vừa nhắc đến, lược bỏ chủ ngữ 「カリナさんは」.</li></ul>"
        },
        {
          "id": "k1-m3-18",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "いいえ、<ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby>の<ruby>学生<rt>がくせい</rt></ruby>です。",
          "rawJp": "いいえ、富士大学の学生です。",
          "vi": "Không, là sinh viên của trường Đại học Fuji.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            50.48,
            52.93
          ],
          "explanation": "<ul><li><b><ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby> (ふじだいがく) の <ruby>学生<rt>がくせい</rt></ruby> (がくせい)</b>: Dùng trợ từ <b>の</b> để bổ nghĩa cho danh từ (sinh viên thuộc trường Đại học Fuji).</li></ul>"
        },
        {
          "id": "k1-m3-19",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "カリナさんは<ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby>の<ruby>先生<rt>せんせい</rt></ruby>です。",
          "rawJp": "カリナさんは富士大学の先生です。",
          "vi": "Chị Karina là giáo viên của trường Đại học Fuji.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.48,
            0.35
          ],
          "time": [
            55.91,
            58.32
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Hội thoại nói chị Karina là <b><ruby>学生<rt>がくせい</rt></ruby> (sinh viên)</b> của Đại học Fuji, không phải <ruby>先生<rt>せんせい</rt></ruby> (giáo viên).</li><li><b>Bẫy nghe hiểu</b>: Câu nhận định giữ đúng tên trường (<ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby>) nhưng tráo đổi chức danh (<ruby>学生<rt>がくせい</rt></ruby> → <ruby>先生<rt>せんせい</rt></ruby>).</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k1-m3-20",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Đoạn 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            60.37,
            60.89
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn nghe hiểu số 3.</li></ul>",
          "segmentTitle": "Đoạn 3",
          "isMetaPrompt": true
        },
        {
          "id": "k1-m3-21",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "イさんは<ruby>研究者<rt>けんきゅうしゃ</rt></ruby>ですか。",
          "rawJp": "イさんは研究者ですか。",
          "vi": "Anh/chị Lee có phải là nhà nghiên cứu không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            60.89,
            63.62
          ],
          "explanation": "<ul><li><b><ruby>研究者<rt>けんきゅうしゃ</rt></ruby> (けんきゅうしゃ)</b>: Danh từ chỉ nghề nghiệp “nhà nghiên cứu”.</li></ul>"
        },
        {
          "id": "k1-m3-22",
          "speakerId": "lee",
          "speakerBadge": "イ",
          "speakerColor": "rose",
          "voice": "ja-JP-ShioriNeural",
          "emotion": "statement",
          "jp": "はい。",
          "rawJp": "はい。",
          "vi": "Vâng, đúng vậy.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            64.23,
            64.69
          ],
          "explanation": "<ul><li><b>はい</b>: Trả lời khẳng định ngắn gọn cho câu hỏi Yes/No.</li></ul>"
        },
        {
          "id": "k1-m3-23",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "ワンさんも<ruby>研究者<rt>けんきゅうしゃ</rt></ruby>ですか。",
          "rawJp": "ワンさんも研究者ですか。",
          "vi": "Anh Wang cũng là nhà nghiên cứu à?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            65.34,
            66.95
          ],
          "explanation": "<ul><li><b>Trợ từ も</b>: Mang nghĩa “cũng”, thay thế cho trợ từ <b>は</b> khi chủ thể mới có cùng tính chất với chủ thể vừa nêu.</li></ul>"
        },
        {
          "id": "k1-m3-24",
          "speakerId": "lee",
          "speakerBadge": "イ",
          "speakerColor": "rose",
          "voice": "ja-JP-ShioriNeural",
          "emotion": "statement",
          "jp": "いいえ、ワンさんは<ruby>医者<rt>いしゃ</rt></ruby>です。",
          "rawJp": "いいえ、ワンさんは医者です。",
          "vi": "Không, anh Wang là bác sĩ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            67.45,
            69.65
          ],
          "explanation": "<ul><li><b><ruby>医者<rt>いしゃ</rt></ruby> (いしゃ)</b>: Danh từ “bác sĩ” (dùng trực tiếp khi mô tả nghề nghiệp của một người).</li></ul>"
        },
        {
          "id": "k1-m3-25",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ワンさんは<ruby>研究者<rt>けんきゅうしゃ</rt></ruby>じゃありません。",
          "rawJp": "ワンさんは研究者じゃありません。",
          "vi": "Anh Wang không phải là nhà nghiên cứu.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.48,
            0.35
          ],
          "time": [
            72.53,
            74.71
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Trong hội thoại xác nhận anh Wang là <b><ruby>医者<rt>いしゃ</rt></ruby> (bác sĩ)</b>, nên nhận định “không phải nhà nghiên cứu” là hoàn toàn chính xác.</li><li><b>Suy luận phủ định</b>: Nghe 「いいえ、<ruby>医者<rt>いしゃ</rt></ruby>です」 tương đương với 「<ruby>研究者<rt>けんきゅうしゃ</rt></ruby>じゃありません」.</li></ul>",
          "verifyAnswer": "○"
        }
      ]
    }
  ],
  "kaiwa-2": [
    {
      "id": "kaiwa-2-m1",
      "mondaiNum": 1,
      "trackNum": 6,
      "tabLabel": "問題 1",
      "tabSub": "5 câu Hỏi-Đáp",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>2<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 2 · Mondai 1: Phản xạ chỉ đồ vật & quyền sở hữu",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 06",
      "context": "Luyện nghe câu hỏi sử dụng đại từ chỉ thị これ / この và phản xạ trả lời về tên đồ vật, loại tạp chí hay chủ sở hữu.",
      "audioSrc": "audio/kaiwa/mondai_2_1.mp3",
      "audioDuration": 29.13,
      "characters": [
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k2-m1-1",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>第<rt>だい</rt></ruby>2<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "第2課、問題1番。",
          "vi": "Bài 2, bài luyện nghe số 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            0.37,
            4.22
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Giới thiệu phần Mondai 1 của Bài 2 (<ruby>第<rt>だい</rt></ruby>2<ruby>課<rt>か</rt></ruby> = bài 2, <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby> = bài tập số 1).</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m1-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            5.21,
            5.79
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo bắt đầu câu hỏi số 1.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m1-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "これは<ruby>手帳<rt>てちょう</rt></ruby>ですか。",
          "rawJp": "これは手帳ですか。",
          "vi": "Đây có phải là cuốn sổ tay không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            5.79,
            8.11
          ],
          "explanation": "<ul><li><b>これ</b>: Đại từ chỉ vật ở gần người nói (“cái này”), đóng vai trò làm chủ ngữ trước trợ từ <b>は</b>.</li><li><b><ruby>手帳<rt>てちょう</rt></ruby> (てちょう)</b>: Danh từ chỉ “sổ tay” (loại nhỏ mang theo bên người).</li></ul>"
        },
        {
          "id": "k2-m1-4",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            9.64,
            10.08
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m1-5",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "これは「あ」ですか、「お」ですか。",
          "rawJp": "これは「あ」ですか、「お」ですか。",
          "vi": "Chữ này là chữ “a” hay là chữ “o”?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            10.08,
            13.36
          ],
          "explanation": "<ul><li><b>N1 ですか、N2 ですか</b>: Câu hỏi lựa chọn A hay B; khi trả lời không dùng はい/いいえ mà nêu thẳng đáp án đúng.</li></ul>"
        },
        {
          "id": "k2-m1-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            14.88,
            15.42
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m1-7",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "これは<ruby>何ですか<rt>なんですか</rt></ruby>。",
          "rawJp": "これは何ですか。",
          "vi": "Cái này là cái gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            15.42,
            17.54
          ],
          "explanation": "<ul><li><b><ruby>何<rt>なん</rt></ruby> (なん)</b>: Từ để hỏi “cái gì”; đọc là <b>なん</b> khi đứng trước です (lưu ý phân biệt với なに).</li></ul>"
        },
        {
          "id": "k2-m1-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            19,
            19.51
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m1-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "これは<ruby>何<rt>なん</rt></ruby>の<ruby>雑誌<rt>ざっし</rt></ruby>ですか。",
          "rawJp": "これは何の雑誌ですか。",
          "vi": "Đây là tạp chí về cái gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            19.51,
            22.04
          ],
          "explanation": "<ul><li><b><ruby>何<rt>なん</rt></ruby>の (なんの) + Danh từ</b>: Dùng để hỏi nội dung, lĩnh vực hoặc chủ đề của danh từ đứng sau (ví dụ: カメラの<ruby>雑誌<rt>ざっし</rt></ruby>).</li></ul>"
        },
        {
          "id": "k2-m1-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            23.54,
            23.94
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m1-11",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "このかばんはあなたのですか。",
          "rawJp": "このかばんはあなたのですか。",
          "vi": "Cái cặp này là của bạn phải không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            24.97,
            26.59
          ],
          "explanation": "<ul><li><b>この + Danh từ</b>: Khác với これ đứng một mình, <b>この</b> bắt buộc phải đi kèm danh từ ngay phía sau.</li><li><b>あなたの</b>: Lược bỏ danh từ 「かばん」 lặp lại phía sau trợ từ sở hữu <b>の</b> (“của bạn”).</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-2-m2",
      "mondaiNum": 2,
      "trackNum": 7,
      "tabLabel": "問題 2",
      "tabSub": "2 đoạn · Hàng xóm mới",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>2<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>2<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 2 · Mondai 2: Chào hỏi hàng xóm & tặng quà",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 07",
      "context": "Đóng vai anh Miller mới chuyển đến khu căn hộ, bấm chuông chào hỏi hàng xóm Tanaka và gửi món quà làm quen.",
      "audioSrc": "audio/kaiwa/mondai_2_2.mp3",
      "audioDuration": 36.13,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "tanaka",
          "badgeJp": "田中",
          "fullNameJp": "<ruby>田中<rt>たなか</rt></ruby>",
          "roleVi": "Hàng xóm / đồng nghiệp Tanaka",
          "color": "emerald",
          "gender": "male",
          "pitch": 1.01,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "miller",
          "badgeJp": "ミラー",
          "fullNameJp": "マイク・ミラー",
          "roleVi": "Anh Mike Miller (Mỹ, công ty IMC)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.04,
          "rate": 0.95,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        }
      ],
      "dialogue": [
        {
          "id": "k2-m2-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "2番。",
          "vi": "Bài luyện nghe số 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.43,
            1.04
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Bắt đầu phần Mondai 2 của Bài 2.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m2-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.02,
            2.6
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m2-3",
          "speakerId": "tanaka",
          "speakerBadge": "田中",
          "speakerColor": "emerald",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "はい、どなたですか。",
          "rawJp": "はい、どなたですか。",
          "vi": "Vâng, ai đấy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            7.77,
            9.55
          ],
          "explanation": "<ul><li><b>はい、どなたですか</b>: Câu đáp lịch sự khi có người bấm chuông hoặc gõ cửa phòng.</li></ul>"
        },
        {
          "id": "k2-m2-4",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "505のミラーです。",
          "rawJp": "505のミラーです。",
          "vi": "Tôi là Miller ở phòng 505.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.48,
            0.35
          ],
          "time": [
            9.98,
            11.38
          ],
          "explanation": "<ul><li><b>505のミラー</b>: Dùng trợ từ <b>の</b> nối số phòng (505) với tên người cư trú để xưng danh rõ ràng qua chuông cửa.</li></ul>"
        },
        {
          "id": "k2-m2-5",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "greeting_gratitude",
          "jp": "ミラーです。これからお<ruby>世話<rt>せわ</rt></ruby>になります。<ruby>どうぞよろしくお願いします<rt>どうぞ、よろしくおねがいします</rt></ruby>。",
          "rawJp": "ミラーです。これからお世話になります。どうぞよろしくお願いします。",
          "vi": "Tôi là Miller. Từ nay rất mong nhận được sự giúp đỡ của anh/chị. Xin hân hạnh được làm quen.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.69,
            0.66,
            0.62,
            0.59,
            0.59,
            0.62,
            0.64,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.53,
            0.38
          ],
          "time": [
            15.75,
            19.54
          ],
          "explanation": "<ul><li><b>これからお<ruby>世話<rt>せわ</rt></ruby>になります (おせわになります)</b>: Cụm chào xã giao chuẩn mực khi chuyển đến nơi ở mới hoặc môi trường mới (“từ nay xin được nhờ cậy/giúp đỡ”).</li></ul>"
        },
        {
          "id": "k2-m2-6",
          "speakerId": "tanaka",
          "speakerBadge": "田中",
          "speakerColor": "emerald",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "<ruby>田中<rt>たなか</rt></ruby>です。こちらこそよろしく<ruby>お願いします<rt>おねがいします</rt></ruby>。",
          "rawJp": "田中です。こちらこそよろしくお願いします。",
          "vi": "Tôi là Tanaka. Chính tôi cũng rất mong được anh giúp đỡ.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.69,
            0.66,
            0.62,
            0.59,
            0.59,
            0.62,
            0.64,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.53,
            0.38
          ],
          "time": [
            20.17,
            23.28
          ],
          "explanation": "<ul><li><b>こちらこそ</b>: Nhấn mạnh “chính tôi mới là người phải nói câu đó”, dùng để đáp lễ khi người kia nói よろしく.</li></ul>"
        },
        {
          "id": "k2-m2-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            26.78,
            27.33
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m2-8",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "hesitation",
          "jp": "あのう、これ、どうぞ。",
          "rawJp": "あのう、これ、どうぞ。",
          "vi": "À, cái này, xin gửi tặng anh/chị.",
          "endPitch": "down",
          "pitchCurve": [
            0.29,
            0.62,
            0.56,
            0.52,
            0.47,
            0.43,
            0.42,
            0.32
          ],
          "time": [
            27.33,
            28.41
          ],
          "explanation": "<ul><li><b>あのう</b>: Từ đệm ngập ngừng lịch sự dùng để mở lời trước khi đưa quà hoặc nhờ vả.</li><li><b>どうぞ</b>: Dùng khi mời hoặc trao tận tay món quà cho đối phương (“xin mời nhận ạ”).</li></ul>"
        },
        {
          "id": "k2-m2-9",
          "speakerId": "tanaka",
          "speakerBadge": "田中",
          "speakerColor": "emerald",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "exclamation",
          "jp": "えっ、<ruby>何ですか<rt>なんですか</rt></ruby>。",
          "rawJp": "えっ、何ですか。",
          "vi": "Ơ, cái gì vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.36,
            0.76,
            0.69,
            0.65,
            0.7,
            0.85
          ],
          "time": [
            28.92,
            30.37
          ],
          "explanation": "<ul><li><b>えっ</b>: Thán từ thể hiện sự ngạc nhiên nhẹ khi bất ngờ nhận quà từ hàng xóm mới.</li></ul>"
        },
        {
          "id": "k2-m2-10",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "チョコレートです。",
          "rawJp": "チョコレートです。",
          "vi": "Là sô-cô-la ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            30.37,
            31.54
          ],
          "explanation": "<ul><li><b>チョコレート</b>: Từ mượn tiếng Anh (Katakana) chỉ sô-cô-la.</li></ul>"
        },
        {
          "id": "k2-m2-11",
          "speakerId": "tanaka",
          "speakerBadge": "田中",
          "speakerColor": "emerald",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "どうもありがとうございます。",
          "rawJp": "どうもありがとうございます。",
          "vi": "Xin cảm ơn anh rất nhiều.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.69,
            0.65,
            0.61,
            0.58,
            0.57,
            0.6,
            0.62,
            0.61,
            0.58,
            0.53,
            0.38
          ],
          "time": [
            32.18,
            33.51
          ],
          "explanation": "<ul><li><b>どうもありがとうございます</b>: Cách nói cảm ơn trang trọng và đầy đủ hơn so với chỉ nói ありがとうございます.</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-2-m3",
      "mondaiNum": 3,
      "trackNum": 8,
      "tabLabel": "問題 3",
      "tabSub": "3 đoạn · Nghe ○/×",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>2<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>3<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 2 · Mondai 3: Nghe hiểu về đồ vật & sở hữu",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 08",
      "context": "Nghe các đoạn hội thoại phân biệt đồ vật, chủ sở hữu và loại sách báo, rồi kiểm tra câu nhận định Đúng (○) hay Sai (×).",
      "audioSrc": "audio/kaiwa/mondai_2_3.mp3",
      "audioDuration": 45.37,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "kimura",
          "badgeJp": "木村",
          "fullNameJp": "<ruby>木村<rt>きむら</rt></ruby>",
          "roleVi": "Chị Kimura (phát thanh viên)",
          "color": "emerald",
          "gender": "female",
          "pitch": 1.04,
          "rate": 0.97,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        }
      ],
      "dialogue": [
        {
          "id": "k2-m3-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "3番。",
          "vi": "Bài luyện nghe số 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.38,
            1.1
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Bắt đầu phần Mondai 3 của Bài 2.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m3-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.13,
            2.7
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Bắt đầu đoạn nghe hiểu số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m3-3",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "それは<ruby>手帳<rt>てちょう</rt></ruby>ですか。",
          "rawJp": "それは手帳ですか。",
          "vi": "Cái đó là cuốn sổ tay phải không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            2.7,
            5.07
          ],
          "explanation": "<ul><li><b>それ</b>: Đại từ chỉ vật ở gần phía người nghe (“cái đó”).</li></ul>"
        },
        {
          "id": "k2-m3-4",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "いいえ、<ruby>違います<rt>ちがいます</rt></ruby>。",
          "rawJp": "いいえ、違います。",
          "vi": "Không, không phải đâu.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            5.69,
            7.06
          ],
          "explanation": "<ul><li><b>いいえ、<ruby>違います<rt>ちがいます</rt></ruby> (ちがいます)</b>: Cách phủ nhận lịch sự và thông dụng nhất khi nhận định của đối phương không đúng (“không, nhầm rồi / không phải”).</li></ul>"
        },
        {
          "id": "k2-m3-5",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>何ですか<rt>なんですか</rt></ruby>。",
          "rawJp": "何ですか。",
          "vi": "Là cái gì vậy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.85
          ],
          "time": [
            7.37,
            8.13
          ],
          "explanation": "<ul><li><b><ruby>何ですか<rt>なんですか</rt></ruby></b>: Lược bỏ chủ ngữ 「それは」 đã xác định từ câu trước.</li></ul>"
        },
        {
          "id": "k2-m3-6",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "<ruby>辞書<rt>じしょ</rt></ruby>です。",
          "rawJp": "辞書です。",
          "vi": "Là cuốn từ điển.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            8.82,
            9.5
          ],
          "explanation": "<ul><li><b><ruby>辞書<rt>じしょ</rt></ruby> (じしょ)</b>: Danh từ chỉ “từ điển”.</li></ul>"
        },
        {
          "id": "k2-m3-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "これは<ruby>手帳<rt>てちょう</rt></ruby>です。",
          "rawJp": "これは手帳です。",
          "vi": "Đây là cuốn sổ tay.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            12.43,
            13.67
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Người phụ nữ trả lời 「いいえ、<ruby>違います<rt>ちがいます</rt></ruby>」 và khẳng định đó là <b><ruby>辞書<rt>じしょ</rt></ruby> (từ điển)</b>, không phải <ruby>手帳<rt>てちょう</rt></ruby> (sổ tay).</li><li><b>Chuyển đổi góc nhìn これ/それ</b>: Trong câu hỏi dùng それ, sang câu tóm tắt kiểm chứng đổi về これ nhưng sai ở tên đồ vật.</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k2-m3-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            15.49,
            16.18
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn nghe hiểu số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m3-9",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>木村<rt>きむら</rt></ruby>さん、あの<ruby>車<rt>くるま</rt></ruby>は<ruby>木村<rt>きむら</rt></ruby>さんのですか。",
          "rawJp": "木村さん、あの車は木村さんのですか。",
          "vi": "Chị Kimura ơi, chiếc ô tô đằng kia có phải của chị không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.58,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.62,
            0.85
          ],
          "time": [
            17.32,
            20.49
          ],
          "explanation": "<ul><li><b>あの + <ruby>車<rt>くるま</rt></ruby> (くるま)</b>: Chỉ chiếc xe ở vị trí xa cả người nói lẫn người nghe.</li><li><b><ruby>木村<rt>きむら</rt></ruby>さんの</b>: Trợ từ <b>の</b> chỉ sở hữu, lược bỏ danh từ 「<ruby>車<rt>くるま</rt></ruby>」 lặp lại phía sau.</li></ul>"
        },
        {
          "id": "k2-m3-10",
          "speakerId": "kimura",
          "speakerBadge": "木村",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "はい、そうです。<ruby>私<rt>わたし</rt></ruby>のです。",
          "rawJp": "はい、そうです。私のです。",
          "vi": "Vâng, đúng vậy. Là của tôi đấy.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            20.95,
            23.13
          ],
          "explanation": "<ul><li><b>はい、そうです</b>: Câu đáp khẳng định chuẩn khi câu hỏi có đáp án đúng (“vâng, đúng thế”).</li><li><b><ruby>私<rt>わたし</rt></ruby>の</b>: Khẳng định quyền sở hữu thuộc về mình (“của tôi”).</li></ul>"
        },
        {
          "id": "k2-m3-11",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "あの<ruby>車<rt>くるま</rt></ruby>は<ruby>木村<rt>きむら</rt></ruby>さんのです。",
          "rawJp": "あの車は木村さんのです。",
          "vi": "Chiếc ô tô đằng kia là của chị Kimura.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            26.03,
            27.93
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Chị Kimura trả lời 「はい、そうです。<ruby>私<rt>わたし</rt></ruby>のです」, xác nhận chiếc xe đúng là của chị ấy.</li><li><b>Đối chiếu đại từ sở hữu</b>: 「<ruby>私<rt>わたし</rt></ruby>の」 trong lời chị Kimura tương ứng với 「<ruby>木村<rt>きむら</rt></ruby>さんの」 trong câu trần thuật.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k2-m3-12",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Đoạn 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            30.07,
            30.57
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn nghe hiểu số 3.</li></ul>",
          "segmentTitle": "Đoạn 3",
          "isMetaPrompt": true
        },
        {
          "id": "k2-m3-13",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "それはコンピューターの<ruby>雑誌<rt>ざっし</rt></ruby>ですか。",
          "rawJp": "それはコンピューターの雑誌ですか。",
          "vi": "Cái đó là tạp chí về máy tính phải không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.58,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.62,
            0.85
          ],
          "time": [
            31.69,
            33.65
          ],
          "explanation": "<ul><li><b>コンピューターの<ruby>雑誌<rt>ざっし</rt></ruby> (ざっし)</b>: Trợ từ <b>の</b> chỉ nội dung/chủ đề của cuốn tạp chí.</li></ul>"
        },
        {
          "id": "k2-m3-14",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "いいえ、カメラの<ruby>雑誌<rt>ざっし</rt></ruby>です。",
          "rawJp": "いいえ、カメラの雑誌です。",
          "vi": "Không, là tạp chí về máy ảnh.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            34.31,
            36.59
          ],
          "explanation": "<ul><li><b>カメラの<ruby>雑誌<rt>ざっし</rt></ruby></b>: Đính chính lại đúng chủ đề tạp chí là máy ảnh (カメラ) thay vì máy tính (コンピューター).</li></ul>"
        },
        {
          "id": "k2-m3-15",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "そうですか。",
          "rawJp": "そうですか。",
          "vi": "Ra vậy ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            36.88,
            37.73
          ],
          "explanation": "<ul><li><b>そうですか</b>: Xuống giọng ở cuối câu, biểu thị sự tiếp nhận thông tin mới (“vậy à / thế à”).</li></ul>"
        },
        {
          "id": "k2-m3-16",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "これはコンピューターの<ruby>雑誌<rt>ざっし</rt></ruby>じゃありません。",
          "rawJp": "これはコンピューターの雑誌じゃありません。",
          "vi": "Đây không phải là tạp chí về máy tính.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            37.73,
            42.82
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Hội thoại nói đây là tạp chí máy ảnh (カメラの<ruby>雑誌<rt>ざっし</rt></ruby>), nên khẳng định “không phải tạp chí máy tính” (～じゃありません) là đúng.</li><li><b>Cấu trúc phủ định ～じゃありません</b>: Chú ý đuôi phủ định ở cuối câu để tránh nghe nhầm thành khẳng định.</li></ul>",
          "verifyAnswer": "○"
        }
      ]
    }
  ],
  "kaiwa-3": [
    {
      "id": "kaiwa-3-m1",
      "mondaiNum": 1,
      "trackNum": 10,
      "tabLabel": "問題 1",
      "tabSub": "5 câu Hỏi-Đáp",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>3<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 3 · Mondai 1: Phản xạ hỏi nơi chốn, xuất xứ & giá cả",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 10",
      "context": "Luyện nghe và phản xạ trả lời nhanh các câu hỏi về quê quán, nơi ở, xuất xứ đồng hồ/máy ảnh và giá tiền.",
      "audioSrc": "audio/kaiwa/mondai_3_1.mp3",
      "audioDuration": 29.52,
      "characters": [
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k3-m1-1",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>第<rt>だい</rt></ruby>3<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "第3課、問題1番。",
          "vi": "Bài 3, bài luyện nghe số 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            0.33,
            4.27
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Giới thiệu phần Mondai 1 của Bài 3 (<ruby>第<rt>だい</rt></ruby>3<ruby>課<rt>か</rt></ruby> = bài 3, <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby> = bài tập số 1).</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m1-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            5.26,
            5.88
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo bắt đầu câu hỏi số 1.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m1-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "お<ruby>国<rt>くに</rt></ruby>はどちらですか。",
          "rawJp": "お国はどちらですか。",
          "vi": "Đất nước của bạn ở đâu (Bạn là người nước nào)?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            6.83,
            8.17
          ],
          "explanation": "<ul><li><b>お<ruby>国<rt>くに</rt></ruby> (おくに)</b>: Thêm tiền tố lịch sự <b>お</b> trước <ruby>国<rt>くに</rt></ruby> khi hỏi quê hương, quốc gia của người đối diện.</li><li><b>どちら</b>: Lịch sự hơn <b>どこ</b> khi hỏi đất nước, nhà riêng hay tên công ty/trường học.</li></ul>"
        },
        {
          "id": "k3-m1-4",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            9.66,
            10.1
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m1-5",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "うちはどちらですか。",
          "rawJp": "うちはどちらですか。",
          "vi": "Nhà của bạn ở đâu vậy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            11.09,
            12.36
          ],
          "explanation": "<ul><li><b>うち</b>: Chỉ ngôi nhà, tổ ấm của cá nhân/gia đình; kết hợp <b>どちらですか</b> để hỏi địa chỉ/khu vực sinh sống một cách lịch sự.</li></ul>"
        },
        {
          "id": "k3-m1-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            13.86,
            14.36
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m1-7",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたの<ruby>時計<rt>とけい</rt></ruby>はどこの<ruby>時計<rt>とけい</rt></ruby>ですか。",
          "rawJp": "あなたの時計はどこの時計ですか。",
          "vi": "Đồng hồ của bạn là đồng hồ của nước nào (hãng nào)?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.62,
            0.85
          ],
          "time": [
            14.36,
            17.41
          ],
          "explanation": "<ul><li><b>どこの + Danh từ</b>: Hỏi nơi sản xuất hoặc thương hiệu của đồ vật (ví dụ: スイスの<ruby>時計<rt>とけい</rt></ruby>, <ruby>日本<rt>にほん</rt></ruby>の<ruby>時計<rt>とけい</rt></ruby>).</li></ul>"
        },
        {
          "id": "k3-m1-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            18.93,
            19.46
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m1-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたのカメラは<ruby>日本<rt>にほん</rt></ruby>のですか。",
          "rawJp": "あなたのカメラは日本のですか。",
          "vi": "Máy ảnh của bạn là của Nhật Bản phải không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            19.46,
            22.32
          ],
          "explanation": "<ul><li><b><ruby>日本<rt>にほん</rt></ruby>の</b>: Danh từ nước + <b>の</b> dùng thay cho cụm 「<ruby>日本<rt>にほん</rt></ruby>のカメラ」 đã xuất hiện ở chủ ngữ.</li></ul>"
        },
        {
          "id": "k3-m1-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            23.83,
            24.24
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m1-11",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたのカメラはいくらですか。",
          "rawJp": "あなたのカメラはいくらですか。",
          "vi": "Máy ảnh của bạn giá bao nhiêu tiền?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            25.3,
            26.99
          ],
          "explanation": "<ul><li><b>いくら</b>: Từ để hỏi giá cả (“bao nhiêu tiền”), khi trả lời dùng số tiền + đơn vị <b><ruby>円<rt>えん</rt></ruby> (えん)</b>.</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-3-m2",
      "mondaiNum": 2,
      "trackNum": 11,
      "tabLabel": "問題 2",
      "tabSub": "5 đoạn · Nghe ○/×",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>3<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>2<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 3 · Mondai 2: Hỏi đường, quầy hàng & giá tiền",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 11",
      "context": "Luyện nghe và đóng vai các tình huống hỏi vị trí phòng ban trong công ty, hỏi tầng bán hàng trong bách hóa và hỏi giá mua đồng hồ, sau đó kiểm chứng Đúng (○) hay Sai (×).",
      "audioSrc": "audio/kaiwa/mondai_3_2.mp3",
      "audioDuration": 81.16,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        }
      ],
      "dialogue": [
        {
          "id": "k3-m2-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "2番。",
          "vi": "Bài luyện nghe số 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.4,
            0.96
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Bắt đầu phần Mondai 2 của Bài 3 (ở bài 3 phần nghe ○/× nằm ở Mondai 2).</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m2-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            1.94,
            2.5
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m2-3",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "すみません、<ruby>事務所<rt>じむしょ</rt></ruby>はどこですか。",
          "rawJp": "すみません、事務所はどこですか。",
          "vi": "Xin lỗi, văn phòng ở đâu vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            2.5,
            5.82
          ],
          "explanation": "<ul><li><b>すみません</b>: Dùng mở đầu câu hỏi đường hoặc hỏi thăm người lạ một cách lịch sự.</li><li><b><ruby>事務所<rt>じむしょ</rt></ruby> (じむしょ)</b>: Văn phòng làm việc; <b>どこ</b> là từ để hỏi địa điểm.</li></ul>"
        },
        {
          "id": "k3-m2-4",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "あそこです。",
          "rawJp": "あそこです。",
          "vi": "Ở đằng kia ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            6.46,
            7.23
          ],
          "explanation": "<ul><li><b>あそこ</b>: Chỉ vị trí xa cả người nói và người nghe (“đằng kia”).</li></ul>"
        },
        {
          "id": "k3-m2-5",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>食堂<rt>しょくどう</rt></ruby>は？",
          "rawJp": "食堂は？",
          "vi": "Thế còn nhà ăn ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.85
          ],
          "time": [
            7.53,
            8.46
          ],
          "explanation": "<ul><li><b><ruby>食堂<rt>しょくどう</rt></ruby> (しょくどう) は？</b>: Lược bỏ 「どこですか」, dùng trợ từ <b>は</b> lên giọng để hỏi tiếp địa điểm tiếp theo.</li></ul>"
        },
        {
          "id": "k3-m2-6",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "そこです。",
          "rawJp": "そこです。",
          "vi": "Ở chỗ đó ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            9,
            9.83
          ],
          "explanation": "<ul><li><b>そこ</b>: Chỉ vị trí gần phía người nghe hoặc vừa chỉ định (“chỗ đó / đằng đó”).</li></ul>"
        },
        {
          "id": "k3-m2-7",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "どうも。",
          "rawJp": "どうも。",
          "vi": "Cảm ơn nhiều ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.53,
            0.38
          ],
          "time": [
            10.28,
            10.8
          ],
          "explanation": "<ul><li><b>どうも</b>: Cách nói “cảm ơn” ngắn gọn, tự nhiên trong giao tiếp hằng ngày sau khi được chỉ dẫn.</li></ul>"
        },
        {
          "id": "k3-m2-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>食堂<rt>しょくどう</rt></ruby>はあそこです。",
          "rawJp": "食堂はあそこです。",
          "vi": "Nhà ăn ở đằng kia.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            13.65,
            15.14
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại, nơi ở <b>あそこ (đằng kia)</b> là <ruby>事務所<rt>じむしょ</rt></ruby> (văn phòng), còn <ruby>食堂<rt>しょくどう</rt></ruby> (nhà ăn) ở <b>そこ (chỗ đó)</b>.</li><li><b>Phân biệt ここ・そこ・あそこ</b>: Nghe kỹ hai địa điểm liên tiếp để không ghép nhầm vị trí của <ruby>事務所<rt>じむしょ</rt></ruby> sang <ruby>食堂<rt>しょくどう</rt></ruby>.</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k3-m2-9",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            17.28,
            17.67
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m2-10",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "すみません、<ruby>佐藤<rt>さとう</rt></ruby>さんはどちらですか。",
          "rawJp": "すみません、佐藤さんはどちらですか。",
          "vi": "Xin lỗi, chị Sato đang ở đâu vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.58,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.62,
            0.85
          ],
          "time": [
            18.68,
            21.31
          ],
          "explanation": "<ul><li><b>[Người] は どちらですか</b>: Dùng <b>どちら</b> để hỏi vị trí của một người một cách lịch sự.</li></ul>"
        },
        {
          "id": "k3-m2-11",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "<ruby>佐藤<rt>さとう</rt></ruby>さんは<ruby>会議室<rt>かいぎしつ</rt></ruby>です。",
          "rawJp": "佐藤さんは会議室です。",
          "vi": "Chị Sato đang ở phòng họp.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            21.94,
            23.53
          ],
          "explanation": "<ul><li><b><ruby>会議室<rt>かいぎしつ</rt></ruby> (かいぎしつ)</b>: Phòng họp; câu nói 「[Người] は [Địa điểm] です」 diễn tả người đó đang ở địa điểm ấy.</li></ul>"
        },
        {
          "id": "k3-m2-12",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "ミラーさんも<ruby>会議室<rt>かいぎしつ</rt></ruby>ですか。",
          "rawJp": "ミラーさんも会議室ですか。",
          "vi": "Anh Miller cũng đang ở phòng họp à?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            24.07,
            25.76
          ],
          "explanation": "<ul><li><b>Trợ từ も</b>: Hỏi xem người thứ hai (ミラーさん) có đang ở cùng địa điểm vừa nhắc đến hay không.</li></ul>"
        },
        {
          "id": "k3-m2-13",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "はい、そうです。",
          "rawJp": "はい、そうです。",
          "vi": "Vâng, đúng vậy ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.48,
            0.35
          ],
          "time": [
            25.76,
            27.26
          ],
          "explanation": "<ul><li><b>はい、そうです</b>: Xác nhận anh Miller cũng đang có mặt tại phòng họp.</li></ul>"
        },
        {
          "id": "k3-m2-14",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "どうも。",
          "rawJp": "どうも。",
          "vi": "Cảm ơn ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.53,
            0.38
          ],
          "time": [
            27.26,
            27.99
          ],
          "explanation": "<ul><li><b>どうも</b>: Lời cảm ơn ngắn gọn kết thúc cuộc hỏi thăm.</li></ul>"
        },
        {
          "id": "k3-m2-15",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんは<ruby>会議室<rt>かいぎしつ</rt></ruby>です。",
          "rawJp": "ミラーさんは会議室です。",
          "vi": "Anh Miller đang ở phòng họp.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            30.89,
            32.57
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Khi được hỏi 「ミラーさんも<ruby>会議室<rt>かいぎしつ</rt></ruby>ですか」, người nữ xác nhận 「はい、そうです」.</li><li><b>Theo dõi chủ ngữ phụ với も</b>: Trợ từ も kéo thông tin “ở phòng họp” áp dụng cho cả anh Miller.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k3-m2-16",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Đoạn 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            34.76,
            35.26
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn hội thoại số 3.</li></ul>",
          "segmentTitle": "Đoạn 3",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m2-17",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>会社<rt>かいしゃ</rt></ruby>はどちらですか。",
          "rawJp": "会社はどちらですか。",
          "vi": "Anh làm ở công ty nào vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            35.26,
            37.75
          ],
          "explanation": "<ul><li><b><ruby>会社<rt>かいしゃ</rt></ruby>はどちらですか</b>: Trong tiếng Nhật không nói 「<ruby>何<rt>なん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>」 để hỏi tên công ty mà dùng 「どちらですか」.</li></ul>"
        },
        {
          "id": "k3-m2-18",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "パワー<ruby>電気<rt>でんき</rt></ruby>です。",
          "rawJp": "パワー電気です。",
          "vi": "Công ty Điện lực Power ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            37.75,
            39.25
          ],
          "explanation": "<ul><li><b>パワー<ruby>電気<rt>でんき</rt></ruby> (でんき)</b>: Tên riêng công ty giả định trong giáo trình Minna no Nihongo.</li></ul>"
        },
        {
          "id": "k3-m2-19",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>何<rt>なん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>ですか。",
          "rawJp": "何の会社ですか。",
          "vi": "Đó là công ty về lĩnh vực gì ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            39.69,
            40.98
          ],
          "explanation": "<ul><li><b><ruby>何<rt>なん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby> (なんのかいしゃ)</b>: Hỏi chuyên ngành kinh doanh hoặc sản phẩm của công ty đó.</li></ul>"
        },
        {
          "id": "k3-m2-20",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "コンピューターの<ruby>会社<rt>かいしゃ</rt></ruby>です。",
          "rawJp": "コンピューターの会社です。",
          "vi": "Là công ty về máy tính ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            40.98,
            42.77
          ],
          "explanation": "<ul><li><b>コンピューターの<ruby>会社<rt>かいしゃ</rt></ruby></b>: Danh từ chỉ lĩnh vực + <b>の</b> + <ruby>会社<rt>かいしゃ</rt></ruby> để giải thích ngành nghề.</li></ul>"
        },
        {
          "id": "k3-m2-21",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "そうですか。",
          "rawJp": "そうですか。",
          "vi": "Ra vậy ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            43.12,
            43.85
          ],
          "explanation": "<ul><li><b>そうですか</b>: Phản hồi tự nhiên khi tiếp nhận thông tin từ người đối thoại.</li></ul>"
        },
        {
          "id": "k3-m2-22",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "パワー<ruby>電気<rt>でんき</rt></ruby>はコンピューターの<ruby>会社<rt>かいしゃ</rt></ruby>です。",
          "rawJp": "パワー電気はコンピューターの会社です。",
          "vi": "Power Electric là công ty máy tính.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            43.85,
            48.88
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Người đàn ông làm ở パワー<ruby>電気<rt>でんき</rt></ruby> và giới thiệu đó là <b>コンピューターの<ruby>会社<rt>かいしゃ</rt></ruby> (công ty máy tính)</b>.</li><li><b>Tổng hợp 2 lượt thoại</b>: Kết nối tên công ty ở câu đầu với ngành nghề ở câu thứ hai.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k3-m2-23",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Đoạn 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            51.05,
            51.6
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn hội thoại số 4.</li></ul>",
          "segmentTitle": "Đoạn 4",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m2-24",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "すみません、<ruby>時計<rt>とけい</rt></ruby><ruby>売<rt>う</rt></ruby>り<ruby>場<rt>ば</rt></ruby>はどこですか。",
          "rawJp": "すみません、時計売り場はどこですか。",
          "vi": "Xin lỗi, quầy bán đồng hồ ở đâu vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.58,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.62,
            0.85
          ],
          "time": [
            51.6,
            55.3
          ],
          "explanation": "<ul><li><b><ruby>売り場<rt>うりば</rt></ruby> (うりば)</b>: Quầy bán hàng trong trung tâm thương mại; ghép 「<ruby>時計<rt>とけい</rt></ruby> (とけい) + <ruby>売り場<rt>うりば</rt></ruby>」 thành “quầy đồng hồ”.</li></ul>"
        },
        {
          "id": "k3-m2-25",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "8<ruby>階<rt>かい</rt></ruby>です。",
          "rawJp": "8階です。",
          "vi": "Ở tầng 8 ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            55.96,
            56.92
          ],
          "explanation": "<ul><li><b>8<ruby>階<rt>かい</rt></ruby> (はっかい)</b>: Hậu tố chỉ số tầng là <b><ruby>階<rt>かい</rt></ruby> (かい)</b>; lưu ý số 8 biến âm thành <b>はっかい</b> (còn tầng 1 là いっかい, tầng 3 là さんがい).</li></ul>"
        },
        {
          "id": "k3-m2-26",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "どうも。",
          "rawJp": "どうも。",
          "vi": "Cảm ơn ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.53,
            0.38
          ],
          "time": [
            57.19,
            57.72
          ],
          "explanation": "<ul><li><b>どうも</b>: Cảm ơn ngắn gọn sau khi được nhân viên chỉ tầng.</li></ul>"
        },
        {
          "id": "k3-m2-27",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>時計<rt>とけい</rt></ruby><ruby>売<rt>う</rt></ruby>り<ruby>場<rt>ば</rt></ruby>は1<ruby>階<rt>かい</rt></ruby>です。",
          "rawJp": "時計売り場は1階です。",
          "vi": "Quầy bán đồng hồ ở tầng 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            60.59,
            62.36
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Nhân viên trả lời quầy đồng hồ ở <b>8<ruby>階<rt>かい</rt></ruby> (tầng 8)</b>, còn câu kiểm chứng lại nói 1<ruby>階<rt>かい</rt></ruby> (tầng 1).</li><li><b>Phân biệt biến âm số tầng</b>: Nghe rõ <b>はっかい</b> (tầng 8) để không nhầm với <b>いっかい</b> (tầng 1).</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k3-m2-28",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Đoạn 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            64.58,
            64.98
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn hội thoại số 5.</li></ul>",
          "segmentTitle": "Đoạn 5",
          "isMetaPrompt": true
        },
        {
          "id": "k3-m2-29",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "すみません、この<ruby>時計<rt>とけい</rt></ruby>はいくらですか。",
          "rawJp": "すみません、この時計はいくらですか。",
          "vi": "Xin lỗi, chiếc đồng hồ này bao nhiêu tiền vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.58,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.62,
            0.85
          ],
          "time": [
            64.98,
            68.79
          ],
          "explanation": "<ul><li><b>この<ruby>時計<rt>とけい</rt></ruby>はいくらですか</b>: Mẫu câu chuẩn khi hỏi giá món đồ đang cầm hoặc chỉ vào ở cửa hàng.</li></ul>"
        },
        {
          "id": "k3-m2-30",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "2<ruby>万<rt>まん</rt></ruby>3,600<ruby>円<rt>えん</rt></ruby>です。",
          "rawJp": "2万3,600円です。",
          "vi": "Giá 23.600 yên ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            69.48,
            71.24
          ],
          "explanation": "<ul><li><b>2<ruby>万<rt>まん</rt></ruby>3,600<ruby>円<rt>えん</rt></ruby> (にまんさんぜんろっぴゃくえん)</b>: Chú ý biến âm ở hàng nghìn (3,000 = <b>さんぜん</b>) và hàng trăm (600 = <b>ろっぴゃく</b>).</li></ul>"
        },
        {
          "id": "k3-m2-31",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "じゃ、これをください。",
          "rawJp": "じゃ、これをください。",
          "vi": "Vậy thì cho tôi lấy chiếc này.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.48,
            0.35
          ],
          "time": [
            71.58,
            73.06
          ],
          "explanation": "<ul><li><b>じゃ</b>: Từ nối mở đầu khi đưa ra quyết định mua hàng (“vậy thì…”).</li><li><b>これをください</b>: Mẫu câu cố định khi mua đồ tại cửa hàng (“cho tôi lấy cái này”).</li></ul>"
        },
        {
          "id": "k3-m2-32",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "この<ruby>時計<rt>とけい</rt></ruby>は2<ruby>万<rt>まん</rt></ruby>3,800<ruby>円<rt>えん</rt></ruby>です。",
          "rawJp": "この時計は2万3,800円です。",
          "vi": "Chiếc đồng hồ này giá 23.800 yên.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.48,
            0.35
          ],
          "time": [
            75.87,
            78.54
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại, nhân viên báo giá <b>2<ruby>万<rt>まん</rt></ruby>3,600<ruby>円<rt>えん</rt></ruby> (23.600 yên)</b>, nhưng câu kiểm chứng lại nói 2<ruby>万<rt>まん</rt></ruby>3,800<ruby>円<rt>えん</rt></ruby> (23.800 yên).</li><li><b>Nghe số hàng trăm</b>: Phân biệt kỹ <b>ろっぴゃく (600)</b> và <b>はっぴゃく (800)</b>.</li></ul>",
          "verifyAnswer": "×"
        }
      ]
    }
  ],
  "kaiwa-4": [
    {
      "id": "kaiwa-4-m1",
      "mondaiNum": 1,
      "trackNum": 13,
      "tabLabel": "問題 1",
      "tabSub": "5 câu Hỏi-Đáp",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>4<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 4 · Mondai 1: Phản xạ hỏi giờ giấc, thói quen & SĐT",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 13",
      "context": "Luyện nghe câu hỏi về giờ hiện tại, giờ mở cửa ngân hàng, giờ thức dậy hằng ngày, việc học hôm qua và số điện thoại.",
      "audioSrc": "audio/kaiwa/mondai_4_1.mp3",
      "audioDuration": 30.77,
      "characters": [
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k4-m1-1",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>第<rt>だい</rt></ruby>4<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "第4課、問題1番。",
          "vi": "Bài 4, bài luyện nghe số 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            0.37,
            4.34
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Giới thiệu phần Mondai 1 của Bài 4 (<ruby>第<rt>だい</rt></ruby>4<ruby>課<rt>か</rt></ruby> = bài 4, <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby> = bài tập số 1).</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m1-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            5.31,
            5.9
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo bắt đầu câu hỏi số 1.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m1-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>今<rt>いま</rt></ruby><ruby>何時<rt>なんじ</rt></ruby>ですか。",
          "rawJp": "今何時ですか。",
          "vi": "Bây giờ là mấy giờ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.62,
            0.85
          ],
          "time": [
            5.9,
            7.97
          ],
          "explanation": "<ul><li><b><ruby>今<rt>いま</rt></ruby> (いま) <ruby>何時<rt>なんじ</rt></ruby> (なんじ)</b>: Mẫu câu hỏi thời gian hiện tại cơ bản; trả lời bằng 「[Số] <ruby>時<rt>じ</rt></ruby> [Số] <ruby>分<rt>ふん</rt></ruby>です」.</li></ul>"
        },
        {
          "id": "k4-m1-4",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            9.46,
            9.91
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m1-5",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたの<ruby>国<rt>くに</rt></ruby>の<ruby>銀行<rt>ぎんこう</rt></ruby>は<ruby>何時<rt>なんじ</rt></ruby>から<ruby>何時<rt>なんじ</rt></ruby>までですか。",
          "rawJp": "あなたの国の銀行は何時から何時までですか。",
          "vi": "Ngân hàng ở nước bạn làm việc từ mấy giờ đến mấy giờ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.62,
            0.85
          ],
          "time": [
            9.91,
            14.07
          ],
          "explanation": "<ul><li><b>～から ～まで</b>: Cặp trợ từ chỉ khoảng thời gian bắt đầu (“từ”) và kết thúc (“đến”).</li><li><b><ruby>銀行<rt>ぎんこう</rt></ruby> (ぎんこう)</b>: Danh từ chỉ “ngân hàng”.</li></ul>"
        },
        {
          "id": "k4-m1-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            15.57,
            16.11
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m1-7",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>毎日<rt>まいにち</rt></ruby><ruby>何時<rt>なんじ</rt></ruby>に<ruby>起<rt>お</rt></ruby>きますか。",
          "rawJp": "毎日何時に起きますか。",
          "vi": "Hằng ngày bạn thức dậy lúc mấy giờ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            17.13,
            18.73
          ],
          "explanation": "<ul><li><b>[Thời gian] に + Động từ</b>: Trợ từ <b>に</b> đánh dấu mốc thời gian cụ thể diễn ra hành động (<ruby>起<rt>お</rt></ruby>きます = thức dậy).</li><li><b><ruby>毎日<rt>まいにち</rt></ruby> (まいにち)</b>: Trạng từ chỉ tần suất “mỗi ngày”, không cần thêm に phía sau.</li></ul>"
        },
        {
          "id": "k4-m1-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            20.23,
            20.76
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m1-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>昨日<rt>きのう</rt></ruby><ruby>勉強<rt>べんきょう</rt></ruby>しましたか。",
          "rawJp": "昨日勉強しましたか。",
          "vi": "Hôm qua bạn có học bài không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            20.76,
            23.2
          ],
          "explanation": "<ul><li><b>～ました</b>: Chia động từ ở thể quá khứ khẳng định (<ruby>勉強<rt>べんきょう</rt></ruby>します → <ruby>勉強<rt>べんきょう</rt></ruby>しました), dùng cùng từ chỉ thời gian <ruby>昨日<rt>きのう</rt></ruby> (きのう = hôm qua).</li></ul>"
        },
        {
          "id": "k4-m1-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            24.73,
            25.17
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m1-11",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたの<ruby>電話番号<rt>でんわばんごう</rt></ruby>は<ruby>何番<rt>なんばん</rt></ruby>ですか。",
          "rawJp": "あなたの電話番号は何番ですか。",
          "vi": "Số điện thoại của bạn là số mấy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            26.17,
            28.25
          ],
          "explanation": "<ul><li><b><ruby>電話番号<rt>でんわばんごう</rt></ruby> (でんわばんごう)</b>: Danh từ ghép nghĩa là “số điện thoại”; dùng <b><ruby>何番<rt>なんばん</rt></ruby> (なんばん)</b> để hỏi số hiệu/số điện thoại.</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-4-m2",
      "mondaiNum": 2,
      "trackNum": 14,
      "tabLabel": "問題 2",
      "tabSub": "2 đoạn · Hỏi giờ giấc",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>4<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>2<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 4 · Mondai 2: Hỏi giờ thế giới & giờ ngủ dậy",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 14",
      "context": "Thực hành nghe và đóng vai hai đoạn hội thoại ngắn hỏi múi giờ giữa các thành phố và giờ đi ngủ, thức dậy hôm qua - sáng nay.",
      "audioSrc": "audio/kaiwa/mondai_4_2.mp3",
      "audioDuration": 25.76,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        }
      ],
      "dialogue": [
        {
          "id": "k4-m2-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "2番。",
          "vi": "Bài luyện nghe số 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.41,
            0.97
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Bắt đầu phần Mondai 2 của Bài 4.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m2-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            1.97,
            2.56
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m2-3",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>今<rt>いま</rt></ruby><ruby>何時<rt>なんじ</rt></ruby>ですか。",
          "rawJp": "今何時ですか。",
          "vi": "Bây giờ là mấy giờ rồi?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.62,
            0.85
          ],
          "time": [
            3.56,
            4.74
          ],
          "explanation": "<ul><li><b><ruby>今<rt>いま</rt></ruby><ruby>何時<rt>なんじ</rt></ruby>ですか</b>: Hỏi giờ hiện tại tại nơi hai người đang nói chuyện.</li></ul>"
        },
        {
          "id": "k4-m2-4",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "4<ruby>時<rt>じ</rt></ruby><ruby>半<rt>はん</rt></ruby>です。",
          "rawJp": "4時半です。",
          "vi": "Là 4 giờ rưỡi ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            5.56,
            6.61
          ],
          "explanation": "<ul><li><b>4<ruby>時<rt>じ</rt></ruby><ruby>半<rt>はん</rt></ruby> (よじはん)</b>: Số 4 khi đi với <ruby>時<rt>じ</rt></ruby> đọc là <b>よじ</b> (không đọc しじ/よんじ); <b><ruby>半<rt>はん</rt></ruby> (はん)</b> nghĩa là “rưỡi” (30 phút).</li></ul>"
        },
        {
          "id": "k4-m2-5",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "ロンドンは<ruby>何時<rt>なんじ</rt></ruby>ですか。",
          "rawJp": "ロンドンは何時ですか。",
          "vi": "Ở London bây giờ là mấy giờ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            7.34,
            8.79
          ],
          "explanation": "<ul><li><b>ロンドンは <ruby>何時<rt>なんじ</rt></ruby>ですか</b>: Đặt tên thành phố trước trợ từ <b>は</b> để chuyển chủ đề hỏi sang múi giờ ở London.</li></ul>"
        },
        {
          "id": "k4-m2-6",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "<ruby>午前<rt>ごぜん</rt></ruby>7<ruby>時<rt>じ</rt></ruby><ruby>半<rt>はん</rt></ruby>です。",
          "rawJp": "午前7時半です。",
          "vi": "Là 7 giờ 30 sáng ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            9.75,
            11.05
          ],
          "explanation": "<ul><li><b><ruby>午前<rt>ごぜん</rt></ruby> (ごぜん)</b>: Chỉ buổi sáng (trước 12 giờ trưa), đối lập với <ruby>午後<rt>ごご</rt></ruby> (ごご = buổi chiều); số 7 giờ đọc là <b>しちじ</b>.</li></ul>"
        },
        {
          "id": "k4-m2-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            12.88,
            13.59
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m2-8",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>昨日<rt>きのう</rt></ruby><ruby>何時<rt>なんじ</rt></ruby>に<ruby>寝<rt>ね</rt></ruby>ましたか。",
          "rawJp": "昨日何時に寝ましたか。",
          "vi": "Hôm qua bạn đi ngủ lúc mấy giờ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            14.69,
            16.24
          ],
          "explanation": "<ul><li><b><ruby>寝<rt>ね</rt></ruby>ましたか (ねましたか)</b>: Thể quá khứ của động từ <ruby>寝<rt>ね</rt></ruby>ます (ngủ), kết hợp <ruby>昨日<rt>きのう</rt></ruby> (hôm qua) và <ruby>何時<rt>なんじ</rt></ruby>に.</li></ul>"
        },
        {
          "id": "k4-m2-9",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "12<ruby>時<rt>じ</rt></ruby>に<ruby>寝<rt>ね</rt></ruby>ました。",
          "rawJp": "12時に寝ました。",
          "vi": "Tôi đi ngủ lúc 12 giờ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            16.96,
            18.38
          ],
          "explanation": "<ul><li><b>12<ruby>時<rt>じ</rt></ruby>に (じゅうにじに)</b>: Giữ nguyên trợ từ <b>に</b> sau mốc giờ chính xác khi lặp lại động từ đã làm.</li></ul>"
        },
        {
          "id": "k4-m2-10",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>今朝<rt>けさ</rt></ruby><ruby>何時<rt>なんじ</rt></ruby>に<ruby>起<rt>お</rt></ruby>きましたか。",
          "rawJp": "今朝何時に起きましたか。",
          "vi": "Sáng nay bạn thức dậy lúc mấy giờ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            19.63,
            21.14
          ],
          "explanation": "<ul><li><b><ruby>今朝<rt>けさ</rt></ruby> (けさ)</b>: Danh từ chỉ thời gian “sáng nay”, dùng với động từ quá khứ <ruby>起<rt>お</rt></ruby>きました (đã thức dậy).</li></ul>"
        },
        {
          "id": "k4-m2-11",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "6<ruby>時<rt>じ</rt></ruby><ruby>半<rt>はん</rt></ruby>に<ruby>起<rt>お</rt></ruby>きました。",
          "rawJp": "6時半に起きました。",
          "vi": "Tôi thức dậy lúc 6 giờ rưỡi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.48,
            0.35
          ],
          "time": [
            21.8,
            23.22
          ],
          "explanation": "<ul><li><b>6<ruby>時<rt>じ</rt></ruby><ruby>半<rt>はん</rt></ruby> (ろくじはん)</b>: Nêu giờ thức dậy sáng nay kèm trợ từ <b>に</b> và đuôi quá khứ <b><ruby>起<rt>お</rt></ruby>きました</b>.</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-4-m3",
      "mondaiNum": 3,
      "trackNum": 15,
      "tabLabel": "問題 3",
      "tabSub": "3 đoạn · Nghe ○/×",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>4<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>3<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 4 · Mondai 3: Nghe hiểu giờ làm việc & lịch nghỉ",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 15",
      "context": "Nghe các đoạn hội thoại về thời gian làm việc, ngày nghỉ thư viện và giờ học ở trường đại học, rồi đối chiếu đúng sai (○/×).",
      "audioSrc": "audio/kaiwa/mondai_4_3.mp3",
      "audioDuration": 61.31,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "miller",
          "badgeJp": "ミラー",
          "fullNameJp": "マイク・ミラー",
          "roleVi": "Anh Mike Miller (Mỹ, công ty IMC)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.04,
          "rate": 0.95,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        },
        {
          "id": "karina",
          "badgeJp": "カリナ",
          "fullNameJp": "カリナ",
          "roleVi": "Chị Karina (du học sinh ĐH Fuji)",
          "color": "emerald",
          "gender": "female",
          "pitch": 1.05,
          "rate": 0.98,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        }
      ],
      "dialogue": [
        {
          "id": "k4-m3-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "3番。",
          "vi": "Bài luyện nghe số 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.4,
            1.15
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Bắt đầu phần Mondai 3 của Bài 4.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m3-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.18,
            2.8
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Bắt đầu đoạn nghe hiểu số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m3-3",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "ミラーさん、<ruby>昨日<rt>きのう</rt></ruby><ruby>何時<rt>なんじ</rt></ruby>まで<ruby>働<rt>はたら</rt></ruby>きましたか。",
          "rawJp": "ミラーさん、昨日何時まで働きましたか。",
          "vi": "Anh Miller, hôm qua anh làm việc đến mấy giờ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.62,
            0.85
          ],
          "time": [
            2.8,
            6.87
          ],
          "explanation": "<ul><li><b><ruby>何時<rt>なんじ</rt></ruby>まで (なんじまで)</b>: Hỏi mốc thời gian kết thúc hành động (“đến mấy giờ”).</li><li><b><ruby>働<rt>はたら</rt></ruby>きましたか (はたらきましたか)</b>: Thể quá khứ của động từ <ruby>働<rt>はたら</rt></ruby>きます (làm việc).</li></ul>"
        },
        {
          "id": "k4-m3-4",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "10<ruby>時<rt>じ</rt></ruby>まで<ruby>働<rt>はたら</rt></ruby>きました。",
          "rawJp": "10時まで働きました。",
          "vi": "Tôi làm việc đến 10 giờ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            7.39,
            8.88
          ],
          "explanation": "<ul><li><b>10<ruby>時<rt>じ</rt></ruby>まで</b>: Trợ từ <b>まで</b> đứng sau mốc giờ kết thúc hành động làm việc hôm qua.</li></ul>"
        },
        {
          "id": "k4-m3-5",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>今日<rt>きょう</rt></ruby>も10<ruby>時<rt>じ</rt></ruby>まで<ruby>働<rt>はたら</rt></ruby>きますか。",
          "rawJp": "今日も10時まで働きますか。",
          "vi": "Hôm nay anh cũng làm đến 10 giờ à?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            8.88,
            11.43
          ],
          "explanation": "<ul><li><b><ruby>今日<rt>きょう</rt></ruby>も (きょうも)</b>: Trợ từ <b>も</b> hỏi xem hôm nay có lặp lại lịch trình đến 10 giờ như hôm qua không; động từ chuyển về hiện tại/tương lai <b><ruby>働<rt>はたら</rt></ruby>きます</b>.</li></ul>"
        },
        {
          "id": "k4-m3-6",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "いいえ、5<ruby>時<rt>じ</rt></ruby>に<ruby>終<rt>お</rt></ruby>わります。",
          "rawJp": "いいえ、5時に終わります。",
          "vi": "Không, hôm nay 5 giờ là xong rồi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            11.67,
            13.44
          ],
          "explanation": "<ul><li><b><ruby>終<rt>お</rt></ruby>わります (おわります)</b>: Động từ “kết thúc/xong việc”, đi với trợ từ <b>に</b> sau mốc giờ (5<ruby>時<rt>じ</rt></ruby>に<ruby>終<rt>お</rt></ruby>わります).</li></ul>"
        },
        {
          "id": "k4-m3-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんは<ruby>今日<rt>きょう</rt></ruby>10<ruby>時<rt>じ</rt></ruby>まで<ruby>働<rt>はたら</rt></ruby>きます。",
          "rawJp": "ミラーさんは今日10時まで働きます。",
          "vi": "Hôm nay anh Miller làm việc đến 10 giờ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.48,
            0.35
          ],
          "time": [
            16.32,
            18.95
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Hôm qua Miller mới làm đến 10 giờ, còn <b>hôm nay (<ruby>今日<rt>きょう</rt></ruby>)</b> anh ấy nói 「いいえ、5<ruby>時<rt>じ</rt></ruby>に<ruby>終<rt>お</rt></ruby>わります」(5 giờ xong).</li><li><b>Bẫy mốc thời gian</b>: Nghe phân biệt giữa <ruby>昨日<rt>きのう</rt></ruby> (hôm qua - 10 giờ) và <ruby>今日<rt>きょう</rt></ruby> (hôm nay - 5 giờ).</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k4-m3-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            21.02,
            21.41
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn nghe hiểu số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m3-9",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "question",
          "jp": "みどり<ruby>図書館<rt>としょかん</rt></ruby>ですか。",
          "rawJp": "みどり図書館ですか。",
          "vi": "Đây là Thư viện Midori phải không ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            28.14,
            29.33
          ],
          "explanation": "<ul><li><b>みどり<ruby>図書館<rt>としょかん</rt></ruby> (としょかん) ですか</b>: Câu hỏi xác nhận tên đơn vị khi gọi điện thoại đến.</li></ul>"
        },
        {
          "id": "k4-m3-10",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "はい、そうです。",
          "rawJp": "はい、そうです。",
          "vi": "Vâng, đúng rồi ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.48,
            0.35
          ],
          "time": [
            29.85,
            30.88
          ],
          "explanation": "<ul><li><b>はい、そうです</b>: Nhân viên xác nhận đúng số máy của thư viện.</li></ul>"
        },
        {
          "id": "k4-m3-11",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "question",
          "jp": "すみません、<ruby>休<rt>やす</rt></ruby>みは<ruby>何曜日<rt>なんようび</rt></ruby>ですか。",
          "rawJp": "すみません、休みは何曜日ですか。",
          "vi": "Xin lỗi, ngày nghỉ là thứ mấy vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            31.27,
            33.93
          ],
          "explanation": "<ul><li><b><ruby>休<rt>やす</rt></ruby>み (やすみ)</b>: Danh từ chỉ “ngày nghỉ”.</li><li><b><ruby>何曜日<rt>なんようび</rt></ruby> (なんようび)</b>: Từ để hỏi thứ trong tuần.</li></ul>"
        },
        {
          "id": "k4-m3-12",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "<ruby>月曜日<rt>げつようび</rt></ruby>です。",
          "rawJp": "月曜日です。",
          "vi": "Là thứ Hai ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            34.32,
            35.26
          ],
          "explanation": "<ul><li><b><ruby>月曜日<rt>げつようび</rt></ruby> (げつようび)</b>: Thứ Hai; các ngày khác lần lượt là <ruby>火<rt>ひ</rt></ruby> (Ba), <ruby>水<rt>みず</rt></ruby> (Tư), <ruby>木<rt>き</rt></ruby> (Năm), <ruby>金<rt>かね</rt></ruby> (Sáu), <ruby>土<rt>つち</rt></ruby> (Bảy), <ruby>日<rt>にち</rt></ruby> (Chủ nhật).</li></ul>"
        },
        {
          "id": "k4-m3-13",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "greeting_gratitude",
          "jp": "どうも。",
          "rawJp": "どうも。",
          "vi": "Cảm ơn ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.53,
            0.38
          ],
          "time": [
            35.61,
            36.07
          ],
          "explanation": "<ul><li><b>どうも</b>: Lời cảm ơn ngắn gọn trước khi kết thúc cuộc gọi.</li></ul>"
        },
        {
          "id": "k4-m3-14",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>月曜日<rt>げつようび</rt></ruby><ruby>図書館<rt>としょかん</rt></ruby>は<ruby>休<rt>やす</rt></ruby>みです。",
          "rawJp": "月曜日図書館は休みです。",
          "vi": "Thứ Hai thư viện nghỉ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            39.03,
            41.04
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Nhân viên thư viện trả lời ngày nghỉ (<ruby>休<rt>やす</rt></ruby>み) là <b><ruby>月曜日<rt>げつようび</rt></ruby> (thứ Hai)</b>, trùng khớp hoàn toàn với câu kiểm chứng.</li><li><b>Đảo vị trí từ chỉ thời gian</b>: 「<ruby>月曜日<rt>げつようび</rt></ruby> <ruby>図書館<rt>としょかん</rt></ruby>は<ruby>休<rt>やす</rt></ruby>みです」 tương đương 「<ruby>図書館<rt>としょかん</rt></ruby>の<ruby>休<rt>やす</rt></ruby>みは<ruby>月曜日<rt>げつようび</rt></ruby>です」.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k4-m3-15",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Đoạn 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            43.32,
            43.84
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn nghe hiểu số 3.</li></ul>",
          "segmentTitle": "Đoạn 3",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m3-16",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "question",
          "jp": "カリナさん、<ruby>大学<rt>だいがく</rt></ruby>は<ruby>何時<rt>なんじ</rt></ruby>からですか。",
          "rawJp": "カリナさん、大学は何時からですか。",
          "vi": "Chị Karina, trường đại học bắt đầu từ mấy giờ vậy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.62,
            0.85
          ],
          "time": [
            43.84,
            47.49
          ],
          "explanation": "<ul><li><b><ruby>何時<rt>なんじ</rt></ruby>からですか</b>: Hỏi giờ bắt đầu hoạt động của trường học/lớp học.</li></ul>"
        },
        {
          "id": "k4-m3-17",
          "speakerId": "karina",
          "speakerBadge": "カリナ",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "9<ruby>時<rt>じ</rt></ruby>からです。",
          "rawJp": "9時からです。",
          "vi": "Từ 9 giờ ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.48,
            0.35
          ],
          "time": [
            48.27,
            49.15
          ],
          "explanation": "<ul><li><b>9<ruby>時<rt>じ</rt></ruby> (くじ) から</b>: Lưu ý số 9 khi chỉ giờ đọc là <b>くじ</b> (không đọc きゅうじ).</li></ul>"
        },
        {
          "id": "k4-m3-18",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "question",
          "jp": "<ruby>何時<rt>なんじ</rt></ruby>に<ruby>終<rt>お</rt></ruby>わりますか。",
          "rawJp": "何時に終わりますか。",
          "vi": "Kết thúc lúc mấy giờ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            49.61,
            50.9
          ],
          "explanation": "<ul><li><b><ruby>何時<rt>なんじ</rt></ruby>に<ruby>終<rt>お</rt></ruby>わりますか</b>: Dùng trợ từ <b>に</b> cho mốc giờ kết thúc chính xác.</li></ul>"
        },
        {
          "id": "k4-m3-19",
          "speakerId": "karina",
          "speakerBadge": "カリナ",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "4<ruby>時<rt>じ</rt></ruby>に<ruby>終<rt>お</rt></ruby>わります。",
          "rawJp": "4時に終わります。",
          "vi": "Kết thúc lúc 4 giờ ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            51.64,
            52.81
          ],
          "explanation": "<ul><li><b>4<ruby>時<rt>じ</rt></ruby> (よじ) に<ruby>終<rt>お</rt></ruby>わります</b>: Nhấn mạnh số 4 giờ đọc là <b>よじ</b>.</li></ul>"
        },
        {
          "id": "k4-m3-20",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "カリナさんは9<ruby>時<rt>じ</rt></ruby>から5<ruby>時<rt>じ</rt></ruby>まで<ruby>勉強<rt>べんきょう</rt></ruby>します。",
          "rawJp": "カリナさんは9時から5時まで勉強します。",
          "vi": "Chị Karina học từ 9 giờ đến 5 giờ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            55.67,
            58.63
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại chị Karina học từ 9 giờ đến <b>4 giờ (4<ruby>時<rt>じ</rt></ruby>に<ruby>終<rt>お</rt></ruby>わります)</b>, không phải 5 giờ.</li><li><b>Nghe kỹ cặp giờ kết thúc</b>: Phân biệt <b>よじ (4 giờ)</b> và <b>ごじ (5 giờ)</b>.</li></ul>",
          "verifyAnswer": "×"
        }
      ]
    },
    {
      "id": "kaiwa-4-m4",
      "mondaiNum": 4,
      "trackNum": 16,
      "tabLabel": "問題 4",
      "tabSub": "8 câu Nghe số liệu",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>4<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>4<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 4 · Mondai 4: Nghe và ghi chính xác giờ, SĐT, giá tiền",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 16",
      "context": "Luyện nghe tốc độ chuẩn và nhận diện chính xác các con số về giờ giấc, số điện thoại và giá tiền trong 8 câu trần thuật.",
      "audioSrc": "audio/kaiwa/mondai_4_4.mp3",
      "audioDuration": 57.23,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k4-m4-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "4番。",
          "vi": "Bài luyện nghe số 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.36,
            1.03
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Giới thiệu phần Mondai 4 chuyên luyện nghe ghi chép con số.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m4-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>例<rt>れい</rt></ruby>。",
          "rawJp": "例。",
          "vi": "Ví dụ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.05,
            2.5
          ],
          "explanation": "<ul><li><b><ruby>例<rt>れい</rt></ruby> (れい)</b>: Câu mẫu minh họa cách nghe thông tin giờ giấc.</li></ul>",
          "segmentTitle": "例 · Ví dụ",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m4-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>今<rt>いま</rt></ruby>9<ruby>時<rt>じ</rt></ruby><ruby>半<rt>はん</rt></ruby>です。",
          "rawJp": "今9時半です。",
          "vi": "Bây giờ là 9 giờ rưỡi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.48,
            0.35
          ],
          "time": [
            3.56,
            4.71
          ],
          "explanation": "<ul><li><b>9<ruby>時<rt>じ</rt></ruby><ruby>半<rt>はん</rt></ruby> (くじはん)</b>: 9 giờ đọc là <b>くじ</b>, <ruby>半<rt>はん</rt></ruby> nghĩa là 30 phút.</li></ul>"
        },
        {
          "id": "k4-m4-4",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            6.25,
            6.83
          ],
          "explanation": "<ul><li><b>Số thứ tự câu nghe</b>: Bắt đầu câu số 1.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m4-5",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>今朝<rt>けさ</rt></ruby>7<ruby>時<rt>じ</rt></ruby><ruby>半<rt>はん</rt></ruby>に<ruby>起<rt>お</rt></ruby>きました。",
          "rawJp": "今朝7時半に起きました。",
          "vi": "Sáng nay tôi thức dậy lúc 7 giờ rưỡi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            7.81,
            9.41
          ],
          "explanation": "<ul><li><b>7<ruby>時<rt>じ</rt></ruby><ruby>半<rt>はん</rt></ruby> (しちじはん)</b>: Ghi nhớ cách đọc 7 giờ là <b>しちじ</b> trong phát âm chuẩn của CD.</li></ul>"
        },
        {
          "id": "k4-m4-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            10.92,
            11.36
          ],
          "explanation": "<ul><li><b>Số thứ tự câu nghe</b>: Chuyển sang câu số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m4-7",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>会社<rt>かいしゃ</rt></ruby>は<ruby>朝<rt>あさ</rt></ruby>8<ruby>時<rt>じ</rt></ruby>20<ruby>分<rt>ふん</rt></ruby>からです。",
          "rawJp": "会社は朝8時20分からです。",
          "vi": "Công ty bắt đầu làm việc từ 8 giờ 20 phút sáng.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.48,
            0.35
          ],
          "time": [
            12.36,
            14.52
          ],
          "explanation": "<ul><li><b>8<ruby>時<rt>じ</rt></ruby>20<ruby>分<rt>ふん</rt></ruby> (はちじにじゅっぷん)</b>: Chú ý phút kết thúc bằng 0 (10, 20, 30...) đọc biến âm là <b>～ぷん</b> (じゅっぷん / じっぷん).</li></ul>"
        },
        {
          "id": "k4-m4-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            16.08,
            16.58
          ],
          "explanation": "<ul><li><b>Số thứ tự câu nghe</b>: Chuyển sang câu số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m4-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>毎日<rt>まいにち</rt></ruby>9<ruby>時<rt>じ</rt></ruby>から6<ruby>時<rt>じ</rt></ruby>まで<ruby>働<rt>はたら</rt></ruby>きます。",
          "rawJp": "毎日9時から6時まで働きます。",
          "vi": "Hằng ngày tôi làm việc từ 9 giờ đến 6 giờ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            17.62,
            19.86
          ],
          "explanation": "<ul><li><b>9<ruby>時<rt>じ</rt></ruby>から6<ruby>時<rt>じ</rt></ruby>まで</b>: Nêu khung giờ làm việc cố định hằng ngày với động từ hiện tại <b><ruby>働<rt>はたら</rt></ruby>きます</b>.</li></ul>"
        },
        {
          "id": "k4-m4-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            21.39,
            21.85
          ],
          "explanation": "<ul><li><b>Số thứ tự câu nghe</b>: Chuyển sang câu số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m4-11",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>昼休<rt>ひるやす</rt></ruby>みは12<ruby>時<rt>じ</rt></ruby>15<ruby>分<rt>ふん</rt></ruby>から1<ruby>時<rt>じ</rt></ruby>15<ruby>分<rt>ふん</rt></ruby>までです。",
          "rawJp": "昼休みは12時15分から1時15分までです。",
          "vi": "Giờ nghỉ trưa là từ 12 giờ 15 phút đến 1 giờ 15 phút.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            22.83,
            26.87
          ],
          "explanation": "<ul><li><b><ruby>昼休<rt>ひるやす</rt></ruby>み (ひるやすみ)</b>: Giờ nghỉ trưa.</li><li><b>15<ruby>分<rt>ふん</rt></ruby> (じゅうごふん)</b>: Phút có đuôi 5 đọc là <b>ふん</b> (trái với đuôi 1, 3, 4, 6, 8, 10 đọc là ぷん).</li></ul>"
        },
        {
          "id": "k4-m4-12",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            28.38,
            28.77
          ],
          "explanation": "<ul><li><b>Số thứ tự câu nghe</b>: Chuyển sang câu số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m4-13",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>田中<rt>たなか</rt></ruby>さんのうちの<ruby>電話番号<rt>でんわばんごう</rt></ruby>は349の7865です。",
          "rawJp": "田中さんのうちの電話番号は349の7865です。",
          "vi": "Số điện thoại nhà anh Tanaka là 349-7865.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            29.79,
            34.51
          ],
          "explanation": "<ul><li><b>Cách đọc số điện thoại</b>: Đọc từng chữ số một, dấu gạch ngang “-” đọc là trợ từ <b>の</b> (349 の 7865).</li></ul>"
        },
        {
          "id": "k4-m4-14",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "6。",
          "rawJp": "6。",
          "vi": "Câu 6.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            36.01,
            36.6
          ],
          "explanation": "<ul><li><b>Số thứ tự câu nghe</b>: Chuyển sang câu số 6.</li></ul>",
          "segmentTitle": "Câu 6",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m4-15",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>美術館<rt>びじゅつかん</rt></ruby>の<ruby>電話番号<rt>でんわばんごう</rt></ruby>は075の138の6697です。",
          "rawJp": "美術館の電話番号は075の138の6697です。",
          "vi": "Số điện thoại của bảo tàng mỹ thuật là 075-138-6697.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            37.59,
            43.04
          ],
          "explanation": "<ul><li><b><ruby>美術館<rt>びじゅつかん</rt></ruby> (びじゅつかん)</b>: Bảo tàng mỹ thuật.</li><li><b>Đọc số 0</b>: Trong số điện thoại tiếng Nhật, số 0 đọc là <b>ゼロ</b> hoặc <b>れい</b>; dấu gạch nối tiếp tục đọc là <b>の</b>.</li></ul>"
        },
        {
          "id": "k4-m4-16",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "7。",
          "rawJp": "7。",
          "vi": "Câu 7.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            44.59,
            45.18
          ],
          "explanation": "<ul><li><b>Số thứ tự câu nghe</b>: Chuyển sang câu số 7.</li></ul>",
          "segmentTitle": "Câu 7",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m4-17",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "この<ruby>本<rt>ほん</rt></ruby>は3,650<ruby>円<rt>えん</rt></ruby>です。",
          "rawJp": "この本は3,650円です。",
          "vi": "Quyển sách này giá 3.650 yên.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            46.19,
            48.72
          ],
          "explanation": "<ul><li><b>3,650<ruby>円<rt>えん</rt></ruby> (さんぜんろっぴゃくごじゅうえん)</b>: Kết hợp cả hai biến âm quan trọng là <b>さんぜん (3.000)</b> và <b>ろっぴゃく (600)</b>.</li></ul>"
        },
        {
          "id": "k4-m4-18",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "8。",
          "rawJp": "8。",
          "vi": "Câu 8.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            51.83,
            53.01
          ],
          "explanation": "<ul><li><b>Số thứ tự câu nghe</b>: Chuyển sang câu số 8.</li></ul>",
          "segmentTitle": "Câu 8",
          "isMetaPrompt": true
        },
        {
          "id": "k4-m4-19",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "あのコンピューターは20<ruby>万<rt>まん</rt></ruby>8,000<ruby>円<rt>えん</rt></ruby>です。",
          "rawJp": "あのコンピューターは20万8,000円です。",
          "vi": "Chiếc máy tính kia giá 208.000 yên.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            53.01,
            54.69
          ],
          "explanation": "<ul><li><b>20<ruby>万<rt>まん</rt></ruby>8,000<ruby>円<rt>えん</rt></ruby> (にじゅうまんはっせんえん)</b>: Đơn vị đếm lớn của tiếng Nhật tách theo 4 chữ số một (<b><ruby>万<rt>まん</rt></ruby> = 10.000</b>), số 8.000 biến âm thành <b>はっせん</b>.</li></ul>"
        }
      ]
    }
  ],
  "kaiwa-5": [
    {
      "id": "kaiwa-5-m1",
      "mondaiNum": 1,
      "trackNum": 18,
      "tabLabel": "問題 1",
      "tabSub": "5 câu Hỏi-Đáp",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>5<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 5 · Mondai 1: Phản xạ hỏi điểm đến, phương tiện & ngày sinh",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 18",
      "context": "Luyện nghe câu hỏi về kế hoạch đi lại, phương tiện di chuyển, người đi cùng và ngày tháng sinh nhật để phản xạ trả lời nhanh.",
      "audioSrc": "audio/kaiwa/mondai_5_1.mp3",
      "audioDuration": 30.04,
      "characters": [
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k5-m1-1",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>第<rt>だい</rt></ruby>5<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "第5課、問題1番。",
          "vi": "Bài 5, bài luyện nghe số 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            0.37,
            4.17
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Giới thiệu phần Mondai 1 của Bài 5 (<ruby>第<rt>だい</rt></ruby>5<ruby>課<rt>か</rt></ruby> = bài 5, <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby> = bài tập số 1).</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m1-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            5.15,
            5.77
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo bắt đầu câu hỏi số 1.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m1-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>日曜日<rt>にちようび</rt></ruby>どこへ<ruby>行<rt>い</rt></ruby>きますか。",
          "rawJp": "日曜日どこへ行きますか。",
          "vi": "Chủ nhật bạn sẽ đi đâu?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            5.77,
            8.55
          ],
          "explanation": "<ul><li><b>[Địa điểm] へ <ruby>行<rt>い</rt></ruby>きます</b>: Trợ từ <b>へ</b> (đọc là <i>e</i>) chỉ phương hướng di chuyển tới địa điểm nào đó; trong câu hỏi dùng <b>どこへ</b>.</li></ul>"
        },
        {
          "id": "k5-m1-4",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            10.05,
            10.48
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m1-5",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>何<rt>なん</rt></ruby>でスーパーへ<ruby>行<rt>い</rt></ruby>きますか。",
          "rawJp": "何でスーパーへ行きますか。",
          "vi": "Bạn đi siêu thị bằng phương tiện gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            11.44,
            13.18
          ],
          "explanation": "<ul><li><b>[Phương tiện] で + Di chuyển</b>: Trợ từ <b>で</b> biểu thị phương tiện đi lại; từ để hỏi là <b><ruby>何<rt>なん</rt></ruby>で (なんで)</b>. Lưu ý đi bộ dùng <b><ruby>歩<rt>ある</rt></ruby>いて (あるいて)</b> không kèm で.</li></ul>"
        },
        {
          "id": "k5-m1-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            14.72,
            15.23
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m1-7",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>誰<rt>だれ</rt></ruby>とスーパーへ<ruby>行<rt>い</rt></ruby>きますか。",
          "rawJp": "誰とスーパーへ行きますか。",
          "vi": "Bạn đi siêu thị cùng với ai?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            16.24,
            17.95
          ],
          "explanation": "<ul><li><b>[Người] と + Hành động</b>: Trợ từ <b>と</b> chỉ đối tượng cùng thực hiện hành động; đi một mình nói là <b><ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>で (ひとりで)</b> không dùng と.</li></ul>"
        },
        {
          "id": "k5-m1-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            19.45,
            19.97
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m1-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>昨日<rt>きのう</rt></ruby>どこへ<ruby>行<rt>い</rt></ruby>きましたか。",
          "rawJp": "昨日どこへ行きましたか。",
          "vi": "Hôm qua bạn đã đi đâu?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            19.97,
            22.6
          ],
          "explanation": "<ul><li><b><ruby>行<rt>い</rt></ruby>きましたか (いきましたか)</b>: Thể quá khứ của <ruby>行<rt>い</rt></ruby>きます khi hỏi sự việc ở <ruby>昨日<rt>きのう</rt></ruby> (hôm qua). Nếu không đi đâu cả trả lời <b>どこも<ruby>行<rt>い</rt></ruby>きませんでした</b>.</li></ul>"
        },
        {
          "id": "k5-m1-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            24.12,
            24.53
          ],
          "explanation": "<ul><li><b>Số thứ tự câu hỏi</b>: Thông báo chuyển sang câu hỏi số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m1-11",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>誕生日<rt>たんじょうび</rt></ruby>は<ruby>何月<rt>なんがつ</rt></ruby><ruby>何日<rt>なんにち</rt></ruby>ですか。",
          "rawJp": "誕生日は何月何日ですか。",
          "vi": "Sinh nhật của bạn là ngày mấy tháng mấy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            25.5,
            27.5
          ],
          "explanation": "<ul><li><b><ruby>何月<rt>なんがつ</rt></ruby><ruby>何日<rt>なんにち</rt></ruby> (なんがつなんにち)</b>: Người Nhật hỏi và nói tháng trước rồi mới đến ngày (tháng + <ruby>月<rt>がつ</rt></ruby>, ngày + <ruby>日<rt>にち</rt></ruby>).</li><li><b><ruby>誕生日<rt>たんじょうび</rt></ruby> (たんじょうび)</b>: Danh từ “ngày sinh nhật”.</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-5-m2",
      "mondaiNum": 2,
      "trackNum": 19,
      "tabLabel": "問題 2",
      "tabSub": "2 đoạn · Hỏi ngày/nơi",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>5<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>2<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 5 · Mondai 2: Chuyến đi cuối tuần & ngày tháng",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 19",
      "context": "Đóng vai trò chuyện ngắn về việc cuối tuần đi đâu hay ở nhà, và hỏi đáp ngày tháng, thứ trong tuần.",
      "audioSrc": "audio/kaiwa/mondai_5_2.mp3",
      "audioDuration": 23.75,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "miller",
          "badgeJp": "ミラー",
          "fullNameJp": "マイク・ミラー",
          "roleVi": "Anh Mike Miller (Mỹ, công ty IMC)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.04,
          "rate": 0.95,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "sato",
          "badgeJp": "佐藤",
          "fullNameJp": "<ruby>佐藤<rt>さとう</rt></ruby>",
          "roleVi": "Chị Sato (nhân viên công ty IMC)",
          "color": "blue",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "emerald",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        }
      ],
      "dialogue": [
        {
          "id": "k5-m2-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "2番。",
          "vi": "Bài luyện nghe số 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.4,
            0.99
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Bắt đầu phần Mondai 2 của Bài 5.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m2-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            1.98,
            2.57
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m2-3",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "ミラーさんは<ruby>日曜日<rt>にちようび</rt></ruby>どこへ<ruby>行<rt>い</rt></ruby>きましたか。",
          "rawJp": "ミラーさんは日曜日どこへ行きましたか。",
          "vi": "Anh Miller, Chủ nhật vừa rồi anh đã đi đâu?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.62,
            0.85
          ],
          "time": [
            2.57,
            6.46
          ],
          "explanation": "<ul><li><b><ruby>日曜日<rt>にちようび</rt></ruby> (にちようび)</b>: Ở đây dùng với động từ quá khứ <ruby>行<rt>い</rt></ruby>きましたか nên hiểu là “Chủ nhật vừa qua”.</li></ul>"
        },
        {
          "id": "k5-m2-4",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>奈良<rt>なら</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きました。<ruby>佐藤<rt>さとう</rt></ruby>さんは？",
          "rawJp": "奈良へ行きました。佐藤さんは？",
          "vi": "Tôi đã đi Nara. Còn chị Sato thì sao?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            6.95,
            9.56
          ],
          "explanation": "<ul><li><b><ruby>奈良<rt>なら</rt></ruby> (なら)</b>: Tên cố đô Nara ở Nhật Bản.</li><li><b><ruby>佐藤<rt>さとう</rt></ruby>さんは？</b>: Dùng 「[Tên] は？」 lên giọng để hỏi ngược lại đối phương cùng câu hỏi vừa trả lời.</li></ul>"
        },
        {
          "id": "k5-m2-5",
          "speakerId": "sato",
          "speakerBadge": "佐藤",
          "speakerColor": "blue",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "どこも<ruby>行<rt>い</rt></ruby>きませんでした。",
          "rawJp": "どこも行きませんでした。",
          "vi": "Tôi không đi đâu cả.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            10.23,
            11.69
          ],
          "explanation": "<ul><li><b>どこも + Phủ định</b>: Từ để hỏi どこ kết hợp trợ từ <b>も</b> và động từ phủ định quá khứ <b><ruby>行<rt>い</rt></ruby>きませんでした</b> mang nghĩa “không đi đâu hết” (trợ từ へ được lược bỏ trước も).</li></ul>"
        },
        {
          "id": "k5-m2-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            13.69,
            14.11
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m2-7",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>今日<rt>きょう</rt></ruby>は<ruby>何日<rt>なんにち</rt></ruby>ですか。",
          "rawJp": "今日は何日ですか。",
          "vi": "Hôm nay là ngày mấy vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            15.18,
            16.55
          ],
          "explanation": "<ul><li><b><ruby>何日<rt>なんにち</rt></ruby> (なんにち)</b>: Từ để hỏi ngày trong tháng (cũng dùng để hỏi số lượng “bao nhiêu ngày”).</li></ul>"
        },
        {
          "id": "k5-m2-8",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "emerald",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "4<ruby>月<rt>がつ</rt></ruby>8<ruby>日<rt>か</rt></ruby>です。",
          "rawJp": "4月8日です。",
          "vi": "Là ngày 8 tháng 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.48,
            0.35
          ],
          "time": [
            17.08,
            18.25
          ],
          "explanation": "<ul><li><b>4<ruby>月<rt>がつ</rt></ruby>8<ruby>日<rt>か</rt></ruby> (しがつようか)</b>: Lưu ý tháng 4 đọc là <b>しがつ</b> (không đọc よんがつ), và ngày mùng 8 đọc theo cách đếm đặc biệt là <b>ようか</b>.</li></ul>"
        },
        {
          "id": "k5-m2-9",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>何曜日<rt>なんようび</rt></ruby>ですか。",
          "rawJp": "何曜日ですか。",
          "vi": "Là thứ mấy vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.62,
            0.85
          ],
          "time": [
            18.87,
            19.91
          ],
          "explanation": "<ul><li><b><ruby>何曜日<rt>なんようび</rt></ruby> (なんようび)</b>: Hỏi thứ trong tuần, lược bỏ chủ ngữ 「<ruby>今日<rt>きょう</rt></ruby>は」.</li></ul>"
        },
        {
          "id": "k5-m2-10",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "emerald",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "<ruby>火曜日<rt>かようび</rt></ruby>です。",
          "rawJp": "火曜日です。",
          "vi": "Là thứ Ba.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            19.91,
            21.11
          ],
          "explanation": "<ul><li><b><ruby>火曜日<rt>かようび</rt></ruby> (かようび)</b>: Thứ Ba trong tuần (<ruby>火<rt>ひ</rt></ruby> = Hỏa).</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-5-m3",
      "mondaiNum": 3,
      "trackNum": 20,
      "tabLabel": "問題 3",
      "tabSub": "3 đoạn · Nghe ○/×",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>5<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>3<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Bài 5 · Mondai 3: Nghe hiểu lịch trình đi lại & thời gian",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 20",
      "context": "Nghe các đoạn hội thoại về lịch đi Nagoya, thời điểm đến Nhật Bản và chuyến tàu đi Kyoto, rồi kiểm chứng Đúng (○) hay Sai (×).",
      "audioSrc": "audio/kaiwa/mondai_5_3.mp3",
      "audioDuration": 54.88,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "miller",
          "badgeJp": "ミラー",
          "fullNameJp": "マイク・ミラー",
          "roleVi": "Anh Mike Miller (Mỹ, công ty IMC)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.04,
          "rate": 0.95,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        },
        {
          "id": "lee",
          "badgeJp": "イ",
          "fullNameJp": "イ",
          "roleVi": "Chị Lee (nghiên cứu viên người Hàn)",
          "color": "emerald",
          "gender": "female",
          "pitch": 1,
          "rate": 0.95,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        }
      ],
      "dialogue": [
        {
          "id": "k5-m3-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "3番。",
          "vi": "Bài luyện nghe số 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.35,
            1.13
          ],
          "explanation": "<ul><li><b>Lời dẫn đề bài</b>: Bắt đầu phần Mondai 3 của Bài 5.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m3-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.17,
            2.79
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Bắt đầu đoạn nghe hiểu số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m3-3",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "ミラーさん、いつ<ruby>名古屋<rt>なごや</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きますか。",
          "rawJp": "ミラーさん、いつ名古屋へ行きますか。",
          "vi": "Anh Miller, khi nào anh đi Nagoya?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.58,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.62,
            0.85
          ],
          "time": [
            3.86,
            6.27
          ],
          "explanation": "<ul><li><b>いつ</b>: Từ để hỏi thời điểm (“khi nào”), không bao giờ thêm trợ từ <b>に</b> sau いつ.</li></ul>"
        },
        {
          "id": "k5-m3-4",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "あさって<ruby>行<rt>い</rt></ruby>きます。",
          "rawJp": "あさって行きます。",
          "vi": "Ngày kia tôi đi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            6.78,
            7.77
          ],
          "explanation": "<ul><li><b>あさって</b>: Danh từ chỉ thời gian “ngày kia / ngày mốt”, dùng trực tiếp không cần trợ từ に.</li></ul>"
        },
        {
          "id": "k5-m3-5",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>で<ruby>行<rt>い</rt></ruby>きますか。",
          "rawJp": "一人で行きますか。",
          "vi": "Anh đi một mình à?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            8.38,
            9.59
          ],
          "explanation": "<ul><li><b><ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>で (ひとりで)</b>: Chỉ trạng thái làm việc gì đó một mình (không dùng と sau <ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>).</li></ul>"
        },
        {
          "id": "k5-m3-6",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "いいえ、<ruby>山田<rt>やまだ</rt></ruby>さんと<ruby>行<rt>い</rt></ruby>きます。",
          "rawJp": "いいえ、山田さんと行きます。",
          "vi": "Không, tôi đi cùng với anh Yamada.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            9.87,
            11.82
          ],
          "explanation": "<ul><li><b><ruby>山田<rt>やまだ</rt></ruby>さんと<ruby>行<rt>い</rt></ruby>きます</b>: Dùng trợ từ <b>と</b> chỉ người đồng hành.</li></ul>"
        },
        {
          "id": "k5-m3-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんはあさって<ruby>山田<rt>やまだ</rt></ruby>さんと<ruby>名古屋<rt>なごや</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。",
          "rawJp": "ミラーさんはあさって山田さんと名古屋へ行きます。",
          "vi": "Ngày kia anh Miller đi Nagoya cùng với anh Yamada.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            14.69,
            17.68
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Hội thoại xác nhận anh Miller đi Nagoya vào <b>あさって (ngày kia)</b> và đi cùng <b><ruby>山田<rt>やまだ</rt></ruby>さんと (anh Yamada)</b>.</li><li><b>Ghép thông tin đa chi tiết</b>: Câu kiểm chứng tổng hợp đủ cả địa điểm, thời gian và người đi cùng từ 2 lượt hỏi đáp.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k5-m3-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            19.74,
            20.53
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn nghe hiểu số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m3-9",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "question",
          "jp": "イさん、お<ruby>国<rt>くに</rt></ruby>はどちらですか。",
          "rawJp": "イさん、お国はどちらですか。",
          "vi": "Anh/chị Lee, quê hương bạn ở đâu vậy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            21.31,
            23.4
          ],
          "explanation": "<ul><li><b>お<ruby>国<rt>くに</rt></ruby>はどちらですか</b>: Câu hỏi quốc gia/quê quán lịch sự.</li></ul>"
        },
        {
          "id": "k5-m3-10",
          "speakerId": "lee",
          "speakerBadge": "イ",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "<ruby>韓国<rt>かんこく</rt></ruby>です。",
          "rawJp": "韓国です。",
          "vi": "Là Hàn Quốc ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            24.12,
            25.08
          ],
          "explanation": "<ul><li><b><ruby>韓国<rt>かんこく</rt></ruby> (かんこく)</b>: Tên quốc gia “Hàn Quốc”.</li></ul>"
        },
        {
          "id": "k5-m3-11",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "question",
          "jp": "いつ<ruby>日本<rt>にほん</rt></ruby>へ<ruby>来<rt>き</rt></ruby>ましたか。",
          "rawJp": "いつ日本へ来ましたか。",
          "vi": "Bạn đã đến Nhật Bản khi nào?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            25.39,
            26.91
          ],
          "explanation": "<ul><li><b><ruby>日本<rt>にほん</rt></ruby>へ<ruby>来<rt>き</rt></ruby>ましたか</b>: Động từ <ruby>来<rt>き</rt></ruby>ます (đến) chia quá khứ thành <b><ruby>来<rt>き</rt></ruby>ました</b>, đi với trợ từ chỉ hướng <b>へ</b>.</li></ul>"
        },
        {
          "id": "k5-m3-12",
          "speakerId": "lee",
          "speakerBadge": "イ",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "<ruby>去年<rt>きょねん</rt></ruby>の6<ruby>月<rt>がつ</rt></ruby>に<ruby>来<rt>き</rt></ruby>ました。",
          "rawJp": "去年の6月に来ました。",
          "vi": "Tôi đã đến vào tháng 6 năm ngoái.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            27.5,
            29.28
          ],
          "explanation": "<ul><li><b><ruby>去年<rt>きょねん</rt></ruby> (きょねん) の 6<ruby>月<rt>がつ</rt></ruby> (ろくがつ) に</b>: Thời gian lớn đứng trước nhỏ (năm trước tháng sau, nối bằng <b>の</b>) và dùng <b>に</b> sau mốc tháng.</li></ul>"
        },
        {
          "id": "k5-m3-13",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "イさんは<ruby>去年<rt>きょねん</rt></ruby>の9<ruby>月<rt>がつ</rt></ruby>に<ruby>韓国<rt>かんこく</rt></ruby>から<ruby>来<rt>き</rt></ruby>ました。",
          "rawJp": "イさんは去年の9月に韓国から来ました。",
          "vi": "Anh/chị Lee đến từ Hàn Quốc vào tháng 9 năm ngoái.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            32.16,
            35.89
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại người nói đến vào <b>6<ruby>月<rt>がつ</rt></ruby> (tháng 6)</b> năm ngoái, còn câu kiểm chứng lại ghi là 9<ruby>月<rt>がつ</rt></ruby> (tháng 9).</li><li><b>Phân biệt phát âm tháng</b>: Nghe rõ sự khác biệt giữa <b>ろくがつ (tháng 6)</b> và <b>くがつ (tháng 9)</b>.</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k5-m3-14",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Đoạn 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            37.9,
            38.46
          ],
          "explanation": "<ul><li><b>Số thứ tự đoạn hội thoại</b>: Chuyển sang đoạn nghe hiểu số 3.</li></ul>",
          "segmentTitle": "Đoạn 3",
          "isMetaPrompt": true
        },
        {
          "id": "k5-m3-15",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "question",
          "jp": "この<ruby>電車<rt>でんしゃ</rt></ruby>は<ruby>京都<rt>きょうと</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きますか。",
          "rawJp": "この電車は京都へ行きますか。",
          "vi": "Chuyến tàu này có đi Kyoto không ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            39.64,
            41.68
          ],
          "explanation": "<ul><li><b>この<ruby>電車<rt>でんしゃ</rt></ruby> (でんしゃ)</b>: Tàu điện; câu hỏi xác nhận tuyến tàu sắp lên.</li></ul>"
        },
        {
          "id": "k5-m3-16",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "いいえ、<ruby>行<rt>い</rt></ruby>きません。<ruby>次の<rt>つぎの</rt></ruby><ruby>電車<rt>でんしゃ</rt></ruby>ですよ。",
          "rawJp": "いいえ、行きません。次の電車ですよ。",
          "vi": "Không, không đi đâu. Là chuyến tàu tiếp theo đấy ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.48,
            0.35
          ],
          "time": [
            42.27,
            45.54
          ],
          "explanation": "<ul><li><b><ruby>行<rt>い</rt></ruby>きません (いきません)</b>: Phủ định hiện tại của <ruby>行<rt>い</rt></ruby>きます (“không đi đến đó”).</li><li><b><ruby>次の<rt>つぎの</rt></ruby><ruby>電車<rt>でんしゃ</rt></ruby> (つぎのでんしゃ) です</b>: Danh từ <ruby>次<rt>つぎ</rt></ruby> (tiếp theo) nối với <ruby>電車<rt>でんしゃ</rt></ruby> qua <b>の</b>; đuôi <b>よ</b> nhấn mạnh để thông báo giúp người hỏi.</li></ul>"
        },
        {
          "id": "k5-m3-17",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "greeting_gratitude",
          "jp": "そうですか、どうも。",
          "rawJp": "そうですか、どうも。",
          "vi": "Vậy à, cảm ơn nhiều nhé.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.67,
            0.63,
            0.58,
            0.54,
            0.53,
            0.38
          ],
          "time": [
            45.79,
            47.18
          ],
          "explanation": "<ul><li><b>そうですか、どうも</b>: Phản hồi tiếp nhận thông tin kết hợp lời cảm ơn nhanh gọn.</li></ul>"
        },
        {
          "id": "k5-m3-18",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>次の<rt>つぎの</rt></ruby><ruby>電車<rt>でんしゃ</rt></ruby>は<ruby>京都<rt>きょうと</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。",
          "rawJp": "次の電車は京都へ行きます。",
          "vi": "Chuyến tàu tiếp theo đi Kyoto.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            50.09,
            52.18
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Người phụ nữ phủ nhận chuyến này và chỉ rõ 「<ruby>次の<rt>つぎの</rt></ruby><ruby>電車<rt>でんしゃ</rt></ruby>ですよ」, tức là chuyến tàu kế tiếp sẽ đi Kyoto.</li><li><b>Hiểu câu rút gọn trong ngữ cảnh</b>: 「<ruby>次の<rt>つぎの</rt></ruby><ruby>電車<rt>でんしゃ</rt></ruby>ですよ」 mang ý đầy đủ là 「<ruby>次の<rt>つぎの</rt></ruby><ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>京都<rt>きょうと</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きますよ」.</li></ul>",
          "verifyAnswer": "○"
        }
      ]
    }
  ],
  "kaiwa-6": [
    {
      "id": "kaiwa-6-m1",
      "mondaiNum": 1,
      "trackNum": 22,
      "tabLabel": "問題 1",
      "tabSub": "5 câu Hỏi-Đáp",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>6<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 1: Hỏi đáp về thói quen & hoạt động hàng ngày",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 22",
      "context": "Nghe 5 câu hỏi ngắn về thói quen sinh hoạt, ăn uống và dự định ngày mai, sau đó tự luyện trả lời bằng mẫu câu động từ chia thể ます.",
      "audioSrc": "audio/kaiwa/mondai_6_1.mp3",
      "audioDuration": 30.12,
      "characters": [
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k6-m1-1",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>第<rt>だい</rt></ruby>6<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "第6課、問題1番。",
          "vi": "Bài 6, bài luyện nghe số 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            0.38,
            4.36
          ],
          "explanation": "<ul><li><b><ruby>第<rt>だい</rt></ruby>6<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby> (だい6か、もんだい1ばん)</b>: Hiệu lệnh mở đầu phần luyện nghe số 1 của Bài 6.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m1-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            5.33,
            5.92
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu câu hỏi số 1.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m1-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたはたばこを<ruby>吸<rt>す</rt></ruby>いますか。",
          "rawJp": "あなたはたばこを吸いますか。",
          "vi": "Bạn có hút thuốc lá không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            5.92,
            8.65
          ],
          "explanation": "<ul><li><b>たばこを<ruby>吸<rt>す</rt></ruby>います (すいます)</b>: Hút thuốc lá; trợ từ <b>を</b> chỉ tân ngữ trực tiếp chịu tác động của tha động từ.</li><li><b>～ますか</b>: Câu hỏi Yes/No ở thì hiện tại hoặc thói quen; trả lời <i>はい、<ruby>吸<rt>す</rt></ruby>います</i> hoặc <i>いいえ、<ruby>吸<rt>す</rt></ruby>いません</i>.</li></ul>"
        },
        {
          "id": "k6-m1-4",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            10.17,
            10.59
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu câu hỏi số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m1-5",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>毎朝<rt>まいあさ</rt></ruby><ruby>新聞<rt>しんぶん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>みますか。",
          "rawJp": "毎朝新聞を読みますか。",
          "vi": "Mỗi sáng bạn có đọc báo không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            11.61,
            13.44
          ],
          "explanation": "<ul><li><b><ruby>毎朝<rt>まいあさ</rt></ruby> (まいあさ)</b>: Mỗi sáng (danh từ chỉ tần suất, không cần thêm trợ từ <i>に</i>).</li><li><b><ruby>新聞<rt>しんぶん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>みます (しんぶんをよみます)</b>: Đọc báo; chú ý động từ <i><ruby>読<rt>よ</rt></ruby>みます</i> đi với tân ngữ có trợ từ <b>を</b>.</li></ul>"
        },
        {
          "id": "k6-m1-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            14.93,
            15.5
          ],
          "explanation": "<ul><li><b>3 (さん)</b>: Báo hiệu bắt đầu câu hỏi số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m1-7",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>今朝<rt>けさ</rt></ruby><ruby>何<rt>なん</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みましたか。",
          "rawJp": "今朝何を飲みましたか。",
          "vi": "Sáng nay bạn đã uống gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            15.5,
            18.07
          ],
          "explanation": "<ul><li><b><ruby>今朝<rt>けさ</rt></ruby> (けさ)</b>: Sáng nay (thời điểm trong quá khứ gần), nên động từ chia về quá khứ <b><ruby>飲<rt>の</rt></ruby>みました</b>.</li><li><b><ruby>何<rt>なん</rt></ruby> (なに) を</b>: Hỏi về đồ vật/tân ngữ là gì, khi trả lời thay <i><ruby>何<rt>なん</rt></ruby></i> bằng tên đồ uống (ví dụ: <i>コーヒーを<ruby>飲<rt>の</rt></ruby>みました</i>).</li></ul>"
        },
        {
          "id": "k6-m1-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            19.58,
            20.1
          ],
          "explanation": "<ul><li><b>4 (よん)</b>: Báo hiệu bắt đầu câu hỏi số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m1-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>明日<rt>あした</rt></ruby><ruby>何<rt>なん</rt></ruby>をしますか。",
          "rawJp": "明日何をしますか。",
          "vi": "Ngày mai bạn sẽ làm gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            20.1,
            22.45
          ],
          "explanation": "<ul><li><b><ruby>明日<rt>あした</rt></ruby> (あした)</b>: Ngày mai; khi nói về tương lai vẫn dùng đuôi <b>～ます</b>.</li><li><b><ruby>何<rt>なん</rt></ruby>をしますか</b>: Làm gì; <i>します</i> là động từ dùng để hỏi hành động nói chung.</li></ul>"
        },
        {
          "id": "k6-m1-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            23.97,
            24.42
          ],
          "explanation": "<ul><li><b>5 (ご)</b>: Báo hiệu bắt đầu câu hỏi số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m1-11",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "いつもどこで<ruby>昼<rt>ひる</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べますか。",
          "rawJp": "いつもどこで昼ご飯を食べますか。",
          "vi": "Bạn thường ăn cơm trưa ở đâu?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.62,
            0.85
          ],
          "time": [
            25.44,
            27.59
          ],
          "explanation": "<ul><li><b>いつも</b>: Luôn luôn, thường xuyên (phó từ chỉ tần suất).</li><li><b>どこで</b>: Ở đâu; trợ từ <b>で</b> chỉ địa điểm diễn ra hành động <i><ruby>食<rt>た</rt></ruby>べます</i> (ăn).</li><li><b><ruby>昼<rt>ひる</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby> (ひるごはん)</b>: Bữa trưa, cơm trưa.</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-6-m2",
      "mondaiNum": 2,
      "trackNum": 23,
      "tabLabel": "問題 2",
      "tabSub": "5 đoạn · Nghe ○/×",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>6<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>2<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 2: Nghe hội thoại & xác nhận đúng sai",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 23",
      "context": "Luyện nghe 5 đoạn hội thoại ngắn giữa các nhân vật về ăn uống, thói quen và lịch hẹn cuối tuần, rồi kiểm tra câu nhận định Đúng (○) hay Sai (×).",
      "audioSrc": "audio/kaiwa/mondai_6_2.mp3",
      "audioDuration": 93.07,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "yamada",
          "badgeJp": "山田",
          "fullNameJp": "<ruby>山田<rt>やまだ</rt></ruby>",
          "roleVi": "Anh Yamada (công ty IMC)",
          "color": "emerald",
          "gender": "male",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "miller",
          "badgeJp": "ミラー",
          "fullNameJp": "マイク・ミラー",
          "roleVi": "Anh Mike Miller (Mỹ, công ty IMC)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.04,
          "rate": 0.95,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-DaichiNeural",
          "speechGenVoice": "Daichi",
          "voiceName": "Daichi (Nam trưởng thành)"
        },
        {
          "id": "lee",
          "badgeJp": "イ",
          "fullNameJp": "イ",
          "roleVi": "Chị Lee (nghiên cứu viên người Hàn)",
          "color": "rose",
          "gender": "female",
          "pitch": 1,
          "rate": 0.95,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        }
      ],
      "dialogue": [
        {
          "id": "k6-m2-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "2番。",
          "vi": "Bài luyện nghe số 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.41,
            0.99
          ],
          "explanation": "<ul><li><b>2<ruby>番<rt>ばん</rt></ruby> (にばん)</b>: Hiệu lệnh chuyển sang phần bài tập nghe số 2.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m2-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            1.99,
            2.57
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m2-3",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>山田<rt>やまだ</rt></ruby>さんはお<ruby>酒<rt>さけ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みますか。",
          "rawJp": "山田さんはお酒を飲みますか。",
          "vi": "Anh Yamada có uống rượu không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            2.57,
            5.65
          ],
          "explanation": "<ul><li><b>お<ruby>酒<rt>さけ</rt></ruby> (おさけ)</b>: Rượu nói chung (thêm tiền tố lịch sự <i>お</i>).</li><li><b><ruby>飲<rt>の</rt></ruby>みますか</b>: Có uống không (hỏi về thói quen).</li></ul>"
        },
        {
          "id": "k6-m2-4",
          "speakerId": "yamada",
          "speakerBadge": "山田",
          "speakerColor": "emerald",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "はい、<ruby>飲<rt>の</rt></ruby>みます。",
          "rawJp": "はい、飲みます。",
          "vi": "Có, tôi có uống.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.48,
            0.35
          ],
          "time": [
            6.21,
            7.38
          ],
          "explanation": "<ul><li><b>はい、<ruby>飲<rt>の</rt></ruby>みます</b>: Cách trả lời khẳng định ngắn gọn, lược bỏ chủ ngữ và tân ngữ đã rõ từ câu hỏi.</li></ul>"
        },
        {
          "id": "k6-m2-5",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "いつもどこで<ruby>飲<rt>の</rt></ruby>みますか。",
          "rawJp": "いつもどこで飲みますか。",
          "vi": "Anh thường uống ở đâu?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            8.11,
            9.83
          ],
          "explanation": "<ul><li><b>いつもどこで</b>: Kết hợp trạng từ tần suất <i>いつも</i> (thường) và từ để hỏi địa điểm <i>どこ + で</i>.</li></ul>"
        },
        {
          "id": "k6-m2-6",
          "speakerId": "yamada",
          "speakerBadge": "山田",
          "speakerColor": "emerald",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "うちで<ruby>飲<rt>の</rt></ruby>みます。",
          "rawJp": "うちで飲みます。",
          "vi": "Tôi uống ở nhà.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            10.25,
            11.21
          ],
          "explanation": "<ul><li><b>うちで</b>: Ở nhà (dùng trợ từ <b>で</b> vì <i><ruby>飲<rt>の</rt></ruby>みます</i> là hành động diễn ra tại địa điểm đó).</li></ul>"
        },
        {
          "id": "k6-m2-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>山田<rt>やまだ</rt></ruby>さんはお<ruby>酒<rt>さけ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みません。",
          "rawJp": "山田さんはお酒を飲みません。",
          "vi": "Anh Yamada không uống rượu.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.48,
            0.35
          ],
          "time": [
            14.21,
            16.39
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại, anh Yamada trả lời rõ ràng là <i>「はい、<ruby>飲<rt>の</rt></ruby>みます」</i> và <i>「うちで<ruby>飲<rt>の</rt></ruby>みます」</i> (có uống và thường uống ở nhà), trái ngược với câu khẳng định <i><ruby>飲<rt>の</rt></ruby>みません</i>.</li><li><b><ruby>飲<rt>の</rt></ruby>みません</b>: Thể phủ định của <i><ruby>飲<rt>の</rt></ruby>みます</i> (không uống).</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k6-m2-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            18.04,
            18.81
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m2-9",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "ミラーさん、<ruby>今朝<rt>けさ</rt></ruby><ruby>朝<rt>あさ</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べましたか。",
          "rawJp": "ミラーさん、今朝朝ご飯を食べましたか。",
          "vi": "Anh Miller, sáng nay anh đã ăn sáng chưa?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.62,
            0.85
          ],
          "time": [
            19.9,
            23.37
          ],
          "explanation": "<ul><li><b><ruby>朝<rt>あさ</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby> (あさごはん)</b>: Bữa sáng, cơm sáng.</li><li><b><ruby>食<rt>た</rt></ruby>べましたか</b>: Hỏi việc ăn sáng đã diễn ra vào <i><ruby>今朝<rt>けさ</rt></ruby></i> (sáng nay) chưa.</li></ul>"
        },
        {
          "id": "k6-m2-10",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "はい、<ruby>食<rt>た</rt></ruby>べました。",
          "rawJp": "はい、食べました。",
          "vi": "Vâng, tôi ăn rồi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            23.62,
            24.86
          ],
          "explanation": "<ul><li><b>はい、<ruby>食<rt>た</rt></ruby>べました</b>: Khẳng định hành động đã hoàn thành ở quá khứ với đuôi <b>～ました</b>.</li></ul>"
        },
        {
          "id": "k6-m2-11",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>何<rt>なん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べましたか。",
          "rawJp": "何を食べましたか。",
          "vi": "Anh đã ăn gì thế?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            25.56,
            26.98
          ],
          "explanation": "<ul><li><b><ruby>何<rt>なん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べましたか</b>: Dùng <i><ruby>何<rt>なん</rt></ruby></i> (cái gì) + trợ từ <b>を</b> để hỏi món ăn cụ thể.</li></ul>"
        },
        {
          "id": "k6-m2-12",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "パンと<ruby>卵<rt>たまご</rt></ruby>を<ruby>食<rt>た</rt></ruby>べました。",
          "rawJp": "パンと卵を食べました。",
          "vi": "Tôi đã ăn bánh mì và trứng.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            27.47,
            29
          ],
          "explanation": "<ul><li><b>パンと<ruby>卵<rt>たまご</rt></ruby> (たまご)</b>: Bánh mì và trứng; trợ từ <b>と</b> nối hai danh từ với nghĩa \"và\".</li></ul>"
        },
        {
          "id": "k6-m2-13",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんは<ruby>今朝<rt>けさ</rt></ruby>パンと<ruby>卵<rt>たまご</rt></ruby>を<ruby>食<rt>た</rt></ruby>べました。",
          "rawJp": "ミラーさんは今朝パンと卵を食べました。",
          "vi": "Sáng nay anh Miller đã ăn bánh mì và trứng.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            31.93,
            35
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Trùng khớp hoàn toàn với câu trả lời của anh Miller ở trên: <i>「<ruby>今朝<rt>けさ</rt></ruby><ruby>食<rt>た</rt></ruby>べました」</i> và <i>「パンと<ruby>卵<rt>たまご</rt></ruby>を<ruby>食<rt>た</rt></ruby>べました」</i>.</li><li><b>Cấu trúc câu</b>: <i>[Chủ ngữ] は [Thời gian] [Tân ngữ] を [Động từ quá khứ]</i>.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k6-m2-14",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Đoạn 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            37.02,
            37.51
          ],
          "explanation": "<ul><li><b>3 (さん)</b>: Báo hiệu bắt đầu đoạn hội thoại số 3.</li></ul>",
          "segmentTitle": "Đoạn 3",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m2-15",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "ミラーさん、<ruby>土曜日<rt>どようび</rt></ruby><ruby>何<rt>なん</rt></ruby>をしましたか。",
          "rawJp": "ミラーさん、土曜日何をしましたか。",
          "vi": "Anh Miller, thứ Bảy anh đã làm gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.62,
            0.85
          ],
          "time": [
            37.51,
            41.02
          ],
          "explanation": "<ul><li><b><ruby>土曜日<rt>どようび</rt></ruby> (どようび)</b>: Thứ Bảy; dùng động từ quá khứ <b>しましたか</b> để hỏi về ngày thứ Bảy vừa qua.</li></ul>"
        },
        {
          "id": "k6-m2-16",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "<ruby>朝<rt>あさ</rt></ruby>、<ruby>図書館<rt>としょかん</rt></ruby>で<ruby>勉強<rt>べんきょう</rt></ruby>しました。",
          "rawJp": "朝、図書館で勉強しました。",
          "vi": "Buổi sáng tôi đã học ở thư viện.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            41.72,
            43.49
          ],
          "explanation": "<ul><li><b><ruby>図書館<rt>としょかん</rt></ruby>で (としょかんで)</b>: Tại thư viện (trợ từ <b>で</b> chỉ nơi diễn ra hành động học).</li><li><b><ruby>勉強<rt>べんきょう</rt></ruby>しました (べんきょうしました)</b>: Đã học bài (danh động từ <i><ruby>勉強<rt>べんきょう</rt></ruby>します</i> chia quá khứ).</li></ul>"
        },
        {
          "id": "k6-m2-17",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>午後<rt>ごご</rt></ruby><ruby>何<rt>なん</rt></ruby>をしましたか。",
          "rawJp": "午後何をしましたか。",
          "vi": "Buổi chiều anh đã làm gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            44.43,
            45.99
          ],
          "explanation": "<ul><li><b><ruby>午後<rt>ごご</rt></ruby> (ごご)</b>: Buổi chiều (đối lập với <i><ruby>朝<rt>あさ</rt></ruby> / <ruby>午前<rt>ごぜん</rt></ruby></i> ở câu trước).</li></ul>"
        },
        {
          "id": "k6-m2-18",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "<ruby>神戸<rt>こうべ</rt></ruby>で<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ました。",
          "rawJp": "神戸で映画を見ました。",
          "vi": "Tôi đã xem phim ở Kobe.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            46.71,
            48.17
          ],
          "explanation": "<ul><li><b><ruby>神戸<rt>こうべ</rt></ruby>で (こうべで)</b>: Ở thành phố Kobe.</li><li><b><ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ました (えいがをみました)</b>: Đã xem phim.</li></ul>"
        },
        {
          "id": "k6-m2-19",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんは<ruby>土曜日<rt>どようび</rt></ruby>の<ruby>午後<rt>ごご</rt></ruby><ruby>神戸<rt>こうべ</rt></ruby>で<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ました。",
          "rawJp": "ミラーさんは土曜日の午後神戸で映画を見ました。",
          "vi": "Chiều thứ Bảy anh Miller đã xem phim ở Kobe.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            51.06,
            54.81
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Hội thoại xác nhận thứ Bảy buổi sáng anh ấy học ở thư viện, còn buổi chiều (<i><ruby>午後<rt>ごご</rt></ruby></i>) thì xem phim ở Kobe (<i><ruby>神戸<rt>こうべ</rt></ruby>で<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ました</i>).</li><li><b><ruby>土曜日<rt>どようび</rt></ruby>の<ruby>午後<rt>ごご</rt></ruby></b>: Trợ từ <b>の</b> nối hai danh từ chỉ thời gian (chiều của ngày thứ Bảy).</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k6-m2-20",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Đoạn 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            56.75,
            57.23
          ],
          "explanation": "<ul><li><b>4 (よん)</b>: Báo hiệu bắt đầu đoạn hội thoại số 4.</li></ul>",
          "segmentTitle": "Đoạn 4",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m2-21",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-DaichiNeural",
          "emotion": "question",
          "jp": "イさん、<ruby>昨日<rt>きのう</rt></ruby>どこへ<ruby>行<rt>い</rt></ruby>きましたか。",
          "rawJp": "イさん、昨日どこへ行きましたか。",
          "vi": "Chị Lee, hôm qua chị đã đi đâu thế?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            58.29,
            60.65
          ],
          "explanation": "<ul><li><b><ruby>昨日<rt>きのう</rt></ruby> (きのう)</b>: Hôm qua.</li><li><b>どこへ<ruby>行<rt>い</rt></ruby>きましたか</b>: Đi đâu (động từ di chuyển <i><ruby>行<rt>い</rt></ruby>きます</i> đi với trợ từ chỉ hướng <b>へ</b>).</li></ul>"
        },
        {
          "id": "k6-m2-22",
          "speakerId": "lee",
          "speakerBadge": "イ",
          "speakerColor": "rose",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "<ruby>京都<rt>きょうと</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きました。",
          "rawJp": "京都へ行きました。",
          "vi": "Tôi đã đi Kyoto.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            61.46,
            62.63
          ],
          "explanation": "<ul><li><b><ruby>京都<rt>きょうと</rt></ruby>へ (きょうとへ)</b>: Đến Kyoto; nhắc lại trợ từ <b>へ</b> cho hướng di chuyển.</li></ul>"
        },
        {
          "id": "k6-m2-23",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-DaichiNeural",
          "emotion": "question",
          "jp": "<ruby>京都<rt>きょうと</rt></ruby>で<ruby>何<rt>なん</rt></ruby>をしましたか。",
          "rawJp": "京都で何をしましたか。",
          "vi": "Chị đã làm gì ở Kyoto?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            62.63,
            64.66
          ],
          "explanation": "<ul><li><b><ruby>京都<rt>きょうと</rt></ruby>で</b>: Tại Kyoto (địa điểm diễn ra hoạt động).</li></ul>"
        },
        {
          "id": "k6-m2-24",
          "speakerId": "lee",
          "speakerBadge": "イ",
          "speakerColor": "rose",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "お<ruby>花見<rt>はなみ</rt></ruby>をしました。",
          "rawJp": "お花見をしました。",
          "vi": "Tôi đã đi ngắm hoa anh đào.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            65.24,
            66.55
          ],
          "explanation": "<ul><li><b>お<ruby>花見<rt>はなみ</rt></ruby> (おはなみ)</b>: Việc ngắm hoa anh đào (danh từ kết hợp với <b>します</b> thành cụm động từ \"ngắm hoa\").</li></ul>"
        },
        {
          "id": "k6-m2-25",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "イさんは<ruby>昨日<rt>きのう</rt></ruby><ruby>京都<rt>きょうと</rt></ruby>でお<ruby>花見<rt>はなみ</rt></ruby>をしました。",
          "rawJp": "イさんは昨日京都でお花見をしました。",
          "vi": "Hôm qua chị Lee đã ngắm hoa anh đào ở Kyoto.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.48,
            0.35
          ],
          "time": [
            69.37,
            72.38
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Chị Lee nói hôm qua đã đi Kyoto và làm việc <i>お<ruby>花見<rt>はなみ</rt></ruby>をしました</i> (ngắm hoa anh đào) tại đó.</li><li><b>Tổng hợp thì quá khứ</b>: Hành động đã xảy ra hôm qua dùng <i>しました</i>.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k6-m2-26",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Đoạn 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            74.3,
            74.66
          ],
          "explanation": "<ul><li><b>5 (ご)</b>: Báo hiệu bắt đầu đoạn hội thoại số 5.</li></ul>",
          "segmentTitle": "Đoạn 5",
          "isMetaPrompt": true
        },
        {
          "id": "k6-m2-27",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "ミラーさん、<ruby>日曜日<rt>にちようび</rt></ruby><ruby>一緒に<rt>いっしょに</rt></ruby>テニスをしませんか。",
          "rawJp": "ミラーさん、日曜日一緒にテニスをしませんか。",
          "vi": "Anh Miller, Chủ nhật cùng chơi quần vợt với tôi không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.62,
            0.85
          ],
          "time": [
            75.57,
            78.86
          ],
          "explanation": "<ul><li><b><ruby>一緒に<rt>いっしょに</rt></ruby> (いっしょに)</b>: Cùng nhau.</li><li><b>～ませんか</b>: Mẫu câu rủ rê lịch sự (\"Cùng làm ~ nhé / được không?\").</li></ul>"
        },
        {
          "id": "k6-m2-28",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "question",
          "jp": "ええ、いいですね。どこでしますか。",
          "rawJp": "ええ、いいですね。どこでしますか。",
          "vi": "Vâng, được đấy. Chúng ta chơi ở đâu?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            79.86,
            82.29
          ],
          "explanation": "<ul><li><b>ええ、いいですね</b>: \"Vâng, hay quá / được đấy\" — cách đồng ý tự nhiên khi nhận lời mời.</li><li><b>どこでしますか</b>: Chơi ở đâu (<i>します</i> thay cho <i>テニスをします</i>).</li></ul>"
        },
        {
          "id": "k6-m2-29",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "<ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby>でしましょう。",
          "rawJp": "富士大学でしましょう。",
          "vi": "Chúng ta cùng chơi ở Đại học Fuji nhé.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            82.81,
            84.27
          ],
          "explanation": "<ul><li><b><ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby> (ふじだいがく)</b>: Tên riêng trường Đại học Fuji.</li><li><b>～ましょう</b>: Mẫu câu đề nghị cùng làm gì (\"Hãy cùng làm ~ nhé\"), dùng để chốt kế hoạch.</li></ul>"
        },
        {
          "id": "k6-m2-30",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんは<ruby>日曜日<rt>にちようび</rt></ruby><ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。",
          "rawJp": "ミラーさんは日曜日富士大学へ行きます。",
          "vi": "Chủ nhật anh Miller sẽ đi đến Đại học Fuji.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            87.14,
            90.39
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Anh Miller đã đồng ý lời rủ chơi tennis vào Chủ nhật (<i><ruby>日曜日<rt>にちようび</rt></ruby></i>) và hai người chốt địa điểm là <i><ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby></i> (Đại học Fuji), nên anh ấy sẽ đến đó vào Chủ nhật.</li><li><b>Suy luận ngữ cảnh</b>: Đề bài nghe hiểu kiểm tra khả năng liên kết thông tin thời gian, lời mời đồng ý và địa điểm.</li></ul>",
          "verifyAnswer": "○"
        }
      ]
    }
  ],
  "kaiwa-7": [
    {
      "id": "kaiwa-7-m1",
      "mondaiNum": 1,
      "trackNum": 25,
      "tabLabel": "問題 1",
      "tabSub": "5 câu Hỏi-Đáp",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>7<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 1: Hỏi đáp về công cụ, cho/nhận & trạng thái もう",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 25",
      "context": "Luyện phản xạ nghe và trả lời 5 câu hỏi xoay quanh phương tiện/công cụ (trợ từ で), hành động cho nhận quà (あげます/もらいます) và trạng thái \"đã xong chưa\" (もう).",
      "audioSrc": "audio/kaiwa/mondai_7_1.mp3",
      "audioDuration": 32.91,
      "characters": [
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k7-m1-1",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>第<rt>だい</rt></ruby>7<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "第7課、問題1番。",
          "vi": "Bài 7, bài luyện nghe số 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            0.42,
            4.39
          ],
          "explanation": "<ul><li><b><ruby>第<rt>だい</rt></ruby>7<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby> (だい7か、もんだい1ばん)</b>: Hiệu lệnh mở đầu phần luyện nghe số 1 của Bài 7.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m1-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            5.41,
            6.03
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu câu hỏi số 1.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m1-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "もう<ruby>晩<rt>ばん</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べましたか。",
          "rawJp": "もう晩ご飯を食べましたか。",
          "vi": "Bạn đã ăn cơm tối chưa?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            6.03,
            8.84
          ],
          "explanation": "<ul><li><b>もう～ましたか</b>: \"Đã làm ~ rồi phải không / chưa?\". Nếu rồi trả lời <i>はい、もう<ruby>食<rt>た</rt></ruby>べました</i>; nếu chưa trả lời <i>いいえ、まだです</i>.</li><li><b><ruby>晩<rt>ばん</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby> (ばんごはん)</b>: Bữa tối, cơm tối.</li></ul>"
        },
        {
          "id": "k7-m1-4",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            10.34,
            10.78
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu câu hỏi số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m1-5",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>何<rt>なん</rt></ruby>でご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べますか。",
          "rawJp": "何でご飯を食べますか。",
          "vi": "Bạn ăn cơm bằng gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            11.78,
            13.37
          ],
          "explanation": "<ul><li><b><ruby>何<rt>なん</rt></ruby>で (なんで)</b>: Bằng cái gì; trợ từ <b>で</b> chỉ công cụ, phương tiện thực hiện hành động (ví dụ: <i>はしで<ruby>食<rt>た</rt></ruby>べます</i> - ăn bằng đũa).</li></ul>"
        },
        {
          "id": "k7-m1-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            14.9,
            15.45
          ],
          "explanation": "<ul><li><b>3 (さん)</b>: Báo hiệu bắt đầu câu hỏi số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m1-7",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>去年<rt>きょねん</rt></ruby>の<ruby>誕生日<rt>たんじょうび</rt></ruby>にプレゼントをもらいましたか。",
          "rawJp": "去年の誕生日にプレゼントをもらいましたか。",
          "vi": "Sinh nhật năm ngoái bạn có nhận được quà không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.62,
            0.85
          ],
          "time": [
            15.45,
            19.11
          ],
          "explanation": "<ul><li><b><ruby>去年<rt>きょねん</rt></ruby>の<ruby>誕生日<rt>たんじょうび</rt></ruby> (きょねんのたんじょうび)</b>: Sinh nhật năm ngoái; <b>に</b> chỉ thời điểm cụ thể như ngày sinh nhật.</li><li><b>もらいましたか</b>: Quá khứ của <i>もらいます</i> (nhận được).</li></ul>"
        },
        {
          "id": "k7-m1-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            20.61,
            21.15
          ],
          "explanation": "<ul><li><b>4 (よん)</b>: Báo hiệu bắt đầu câu hỏi số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m1-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "お<ruby>母<rt>かあ</rt></ruby>さんの<ruby>誕生日<rt>たんじょうび</rt></ruby>に<ruby>何<rt>なん</rt></ruby>をあげますか。",
          "rawJp": "お母さんの誕生日に何をあげますか。",
          "vi": "Vào sinh nhật của mẹ bạn sẽ tặng gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.58,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.62,
            0.85
          ],
          "time": [
            21.15,
            24.6
          ],
          "explanation": "<ul><li><b>お<ruby>母<rt>かあ</rt></ruby>さんの<ruby>誕生日<rt>たんじょうび</rt></ruby> (おかあさんのたんじょうび)</b>: Sinh nhật mẹ.</li><li><b>あげます</b>: Cho, tặng (hướng từ mình hoặc người khác cho đối tượng tiếp nhận).</li></ul>"
        },
        {
          "id": "k7-m1-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            26.1,
            26.51
          ],
          "explanation": "<ul><li><b>5 (ご)</b>: Báo hiệu bắt đầu câu hỏi số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m1-11",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "「センキュー」は<ruby>日本語<rt>にほんご</rt></ruby>で<ruby>何ですか<rt>なんですか</rt></ruby>。",
          "rawJp": "「センキュー」は日本語で何ですか。",
          "vi": "Từ \"Thank you\" trong tiếng Nhật là gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            27.53,
            30.39
          ],
          "explanation": "<ul><li><b>「センキュー」</b>: Phiên âm Katakana của từ tiếng Anh \"Thank you\".</li><li><b>[Từ] は [Ngôn ngữ] で<ruby>何ですか<rt>なんですか</rt></ruby></b>: Mẫu câu hỏi nghĩa của một từ/cụm từ trong ngôn ngữ khác (đáp án mẫu: <i>「ありがとう」です</i>).</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-7-m2",
      "mondaiNum": 2,
      "trackNum": 26,
      "tabLabel": "問題 2",
      "tabSub": "2 đoạn · Nghe hiểu",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>7<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>2<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 2: Giao tiếp mời đồ uống & khen tặng quà",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 26",
      "context": "Thực hành 2 đoạn hội thoại giao tiếp tự nhiên khi mời khách uống cà phê và khi khen một món đồ đối phương đang đeo/mặc.",
      "audioSrc": "audio/kaiwa/mondai_7_2.mp3",
      "audioDuration": 22.67,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "miller",
          "badgeJp": "ミラー",
          "fullNameJp": "マイク・ミラー",
          "roleVi": "Anh Mike Miller (Mỹ, công ty IMC)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.04,
          "rate": 0.95,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        }
      ],
      "dialogue": [
        {
          "id": "k7-m2-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "2番。",
          "vi": "Bài luyện nghe số 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.4,
            1
          ],
          "explanation": "<ul><li><b>2<ruby>番<rt>ばん</rt></ruby> (にばん)</b>: Hiệu lệnh chuyển sang phần bài tập nghe số 2.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m2-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.02,
            2.6
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m2-3",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "ミラーさん、コーヒーはいかがですか。",
          "rawJp": "ミラーさん、コーヒーはいかがですか。",
          "vi": "Anh Miller, anh dùng chút cà phê nhé?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.58,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.62,
            0.85
          ],
          "time": [
            3.63,
            5.87
          ],
          "explanation": "<ul><li><b>～はいかがですか</b>: \"~ thế nào ạ? / Anh dùng ~ nhé?\" — cách mời đồ ăn thức uống rất lịch sự.</li></ul>"
        },
        {
          "id": "k7-m2-4",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "ありがとうございます。",
          "rawJp": "ありがとうございます。",
          "vi": "Cảm ơn chị.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.68,
            0.65,
            0.6,
            0.56,
            0.56,
            0.57,
            0.53,
            0.38
          ],
          "time": [
            6.25,
            7.2
          ],
          "explanation": "<ul><li><b>ありがとうございます</b>: Lời cảm ơn lịch sự khi nhận lời mời hoặc được mời đồ uống.</li></ul>"
        },
        {
          "id": "k7-m2-5",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "greeting_gratitude",
          "jp": "どうぞ。",
          "rawJp": "どうぞ。",
          "vi": "Xin mời anh.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.53,
            0.38
          ],
          "time": [
            7.62,
            9.31
          ],
          "explanation": "<ul><li><b>どうぞ</b>: Xin mời (dùng khi đưa đồ vật, mời ngồi hoặc mời ăn uống).</li></ul>"
        },
        {
          "id": "k7-m2-6",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "いただきます。",
          "rawJp": "いただきます。",
          "vi": "Xin phép tôi dùng ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.66,
            0.62,
            0.53,
            0.38
          ],
          "time": [
            9.31,
            9.59
          ],
          "explanation": "<ul><li><b>いただきます</b>: Câu nói lễ phép trước khi bắt đầu ăn hoặc uống bất kỳ món gì.</li></ul>"
        },
        {
          "id": "k7-m2-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            11.48,
            11.85
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m2-8",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "exclamation",
          "jp": "そのネクタイ、<ruby>素敵<rt>すてき</rt></ruby>ですね。",
          "rawJp": "そのネクタイ、素敵ですね。",
          "vi": "Chiếc cà vạt đó đẹp quá nhỉ.",
          "endPitch": "down",
          "pitchCurve": [
            0.36,
            0.76,
            0.71,
            0.68,
            0.63,
            0.6,
            0.59,
            0.61,
            0.63,
            0.56,
            0.52
          ],
          "time": [
            12.95,
            14.66
          ],
          "explanation": "<ul><li><b>そのネクタイ</b>: Chiếc cà vạt đó (gần người nghe nên dùng <i>その</i>).</li><li><b><ruby>素敵<rt>すてき</rt></ruby>ですね (すてきですね)</b>: Đẹp quá / tuyệt quá nhỉ (tính từ đuôi な kết hợp trợ từ cảm thán <b>ね</b>).</li></ul>"
        },
        {
          "id": "k7-m2-9",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "これですか。<ruby>誕生日<rt>たんじょうび</rt></ruby>に<ruby>母<rt>はは</rt></ruby>にもらいました。",
          "rawJp": "これですか。誕生日に母にもらいました。",
          "vi": "Cái này à? Tôi được mẹ tặng nhân dịp sinh nhật đấy.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.48,
            0.35
          ],
          "time": [
            15.22,
            18.59
          ],
          "explanation": "<ul><li><b>これですか</b>: \"Cái này à?\" — cách hỏi xác nhận lại món đồ được khen.</li><li><b><ruby>母<rt>はは</rt></ruby>にもらいました (ははにもらいました)</b>: Được mẹ tặng; trợ từ <b>に</b> đánh dấu người trao quà trong cấu trúc <i>[Người cho] に もらいます</i> (chú ý gọi mẹ mình là <i><ruby>母<rt>はは</rt></ruby></i> khi nói với người ngoài).</li></ul>"
        },
        {
          "id": "k7-m2-10",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "そうですか。",
          "rawJp": "そうですか。",
          "vi": "Ra vậy ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            19.19,
            20.18
          ],
          "explanation": "<ul><li><b>そうですか</b>: \"Ra thế / Vậy à\" (ngữ điệu hạ xuống ở cuối câu để thể hiện sự tiếp nhận thông tin).</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-7-m3",
      "mondaiNum": 3,
      "trackNum": 27,
      "tabLabel": "問題 3",
      "tabSub": "3 đoạn · Nghe ○/×",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>7<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>3<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 3: Nghe hiểu rủ ăn trưa, gửi báo cáo & mượn sách",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 27",
      "context": "Nghe 3 đoạn hội thoại ngắn về kế hoạch ăn trưa, phương thức gửi báo cáo và việc mượn đọc sách thư viện để chọn Đúng (○) hay Sai (×).",
      "audioSrc": "audio/kaiwa/mondai_7_3.mp3",
      "audioDuration": 57.03,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "karina",
          "badgeJp": "カリナ",
          "fullNameJp": "カリナ",
          "roleVi": "Chị Karina (du học sinh ĐH Fuji)",
          "color": "rose",
          "gender": "female",
          "pitch": 1.05,
          "rate": 0.98,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "emerald",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        },
        {
          "id": "miller",
          "badgeJp": "ミラー",
          "fullNameJp": "マイク・ミラー",
          "roleVi": "Anh Mike Miller (Mỹ, công ty IMC)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.04,
          "rate": 0.95,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        }
      ],
      "dialogue": [
        {
          "id": "k7-m3-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "3番。",
          "vi": "Bài luyện nghe số 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.38,
            1.12
          ],
          "explanation": "<ul><li><b>3<ruby>番<rt>ばん</rt></ruby> (さんばん)</b>: Hiệu lệnh chuyển sang phần bài tập nghe số 3.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m3-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.1,
            2.66
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m3-3",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "カリナさん、もう<ruby>昼<rt>ひる</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べましたか。",
          "rawJp": "カリナさん、もう昼ご飯を食べましたか。",
          "vi": "Chị Karina, chị đã ăn cơm trưa chưa?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.62,
            0.85
          ],
          "time": [
            3.68,
            6.43
          ],
          "explanation": "<ul><li><b>もう～ましたか</b>: Hỏi hành động ăn trưa đã diễn ra chưa.</li></ul>"
        },
        {
          "id": "k7-m3-4",
          "speakerId": "karina",
          "speakerBadge": "カリナ",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "いいえ、まだです。",
          "rawJp": "いいえ、まだです。",
          "vi": "Chưa, tôi vẫn chưa ăn.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            7.09,
            8.49
          ],
          "explanation": "<ul><li><b>いいえ、まだです</b>: \"Chưa, vẫn chưa\" — mẫu trả lời chuẩn khi phủ định câu hỏi <i>もう～ましたか</i> (không dùng <i><ruby>食<rt>た</rt></ruby>べませんでした</i>).</li></ul>"
        },
        {
          "id": "k7-m3-5",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "じゃ、<ruby>一緒に<rt>いっしょに</rt></ruby><ruby>食<rt>た</rt></ruby>べませんか。",
          "rawJp": "じゃ、一緒に食べませんか。",
          "vi": "Vậy thì cùng đi ăn nhé?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            8.66,
            10.59
          ],
          "explanation": "<ul><li><b>じゃ</b>: Vậy thì (chuyển tiếp lời mời dựa trên tình huống vừa nghe).</li><li><b><ruby>一緒に<rt>いっしょに</rt></ruby><ruby>食<rt>た</rt></ruby>べませんか</b>: Rủ cùng ăn lịch sự.</li></ul>"
        },
        {
          "id": "k7-m3-6",
          "speakerId": "karina",
          "speakerBadge": "カリナ",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "ええ、<ruby>行<rt>い</rt></ruby>きましょう。",
          "rawJp": "ええ、行きましょう。",
          "vi": "Vâng, đi thôi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            11.03,
            12.35
          ],
          "explanation": "<ul><li><b>ええ、<ruby>行<rt>い</rt></ruby>きましょう</b>: Đồng ý lời rủ bằng cách dùng <i>～ましょう</i>.</li></ul>"
        },
        {
          "id": "k7-m3-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "カリナさんは<ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>で<ruby>昼<rt>ひる</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べます。",
          "rawJp": "カリナさんは一人で昼ご飯を食べます。",
          "vi": "Chị Karina ăn cơm trưa một mình.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.48,
            0.35
          ],
          "time": [
            15.23,
            17.88
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Khi được rủ <i>「<ruby>一緒に<rt>いっしょに</rt></ruby><ruby>食<rt>た</rt></ruby>べませんか」</i> (ăn cùng nhau không), chị Karina đã đồng ý <i>「ええ、<ruby>行<rt>い</rt></ruby>きましょう」</i>, nên không phải ăn một mình (<i><ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>で</i>).</li><li><b><ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>で (ひとりで)</b>: Một mình (trợ từ <b>で</b> chỉ trạng thái số lượng người thực hiện hành động).</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k7-m3-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            19.94,
            20.32
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m3-9",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "question",
          "jp": "ミラーさん、もう<ruby>東京<rt>とうきょう</rt></ruby>にレポートを<ruby>送<rt>おく</rt></ruby>りましたか。",
          "rawJp": "ミラーさん、もう東京にレポートを送りましたか。",
          "vi": "Anh Miller, anh đã gửi bản báo cáo tới Tokyo chưa?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.62,
            0.85
          ],
          "time": [
            21.36,
            24.66
          ],
          "explanation": "<ul><li><b><ruby>東京<rt>とうきょう</rt></ruby>に (とうきょうに)</b>: Tới Tokyo (trợ từ <b>に</b> chỉ đích đến của hành động <i><ruby>送<rt>おく</rt></ruby>ります</i> - gửi).</li><li><b>レポートを<ruby>送<rt>おく</rt></ruby>りましたか (おくりましたか)</b>: Đã gửi báo cáo chưa.</li></ul>"
        },
        {
          "id": "k7-m3-10",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "はい、<ruby>送<rt>おく</rt></ruby>りました。",
          "rawJp": "はい、送りました。",
          "vi": "Rồi, tôi đã gửi rồi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            25,
            26.17
          ],
          "explanation": "<ul><li><b>はい、<ruby>送<rt>おく</rt></ruby>りました</b>: Xác nhận đã gửi xong (có thể lược <i>もう</i> khi trả lời).</li></ul>"
        },
        {
          "id": "k7-m3-11",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "question",
          "jp": "<ruby>何<rt>なん</rt></ruby>で<ruby>送<rt>おく</rt></ruby>りましたか。",
          "rawJp": "何で送りましたか。",
          "vi": "Anh đã gửi bằng gì vậy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            26.59,
            27.82
          ],
          "explanation": "<ul><li><b><ruby>何<rt>なん</rt></ruby>で<ruby>送<rt>おく</rt></ruby>りましたか</b>: Hỏi phương thức/công cụ gửi bằng <i><ruby>何<rt>なん</rt></ruby>で</i>.</li></ul>"
        },
        {
          "id": "k7-m3-12",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "メールで<ruby>送<rt>おく</rt></ruby>りました。",
          "rawJp": "メールで送りました。",
          "vi": "Tôi đã gửi bằng email.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.48,
            0.35
          ],
          "time": [
            28.12,
            29.22
          ],
          "explanation": "<ul><li><b>メールで</b>: Bằng thư điện tử / email (trợ từ <b>で</b> chỉ phương tiện).</li></ul>"
        },
        {
          "id": "k7-m3-13",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんはメールで<ruby>東京<rt>とうきょう</rt></ruby>にレポートを<ruby>送<rt>おく</rt></ruby>りました。",
          "rawJp": "ミラーさんはメールで東京にレポートを送りました。",
          "vi": "Anh Miller đã gửi báo cáo tới Tokyo bằng email.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            32.08,
            35.44
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Khớp hoàn toàn với thông tin trong hội thoại: đã gửi báo cáo tới Tokyo và gửi bằng <i>メールで</i>.</li><li><b>Ngữ pháp</b>: <i>[Phương tiện] で [Nơi nhận] に [Vật] を <ruby>送<rt>おく</rt></ruby>ります</i>.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k7-m3-14",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Đoạn 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            37.4,
            37.96
          ],
          "explanation": "<ul><li><b>3 (さん)</b>: Báo hiệu bắt đầu đoạn hội thoại số 3.</li></ul>",
          "segmentTitle": "Đoạn 3",
          "isMetaPrompt": true
        },
        {
          "id": "k7-m3-15",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "question",
          "jp": "ミラーさん、その<ruby>本<rt>ほん</rt></ruby>はミラーさんのですか。",
          "rawJp": "ミラーさん、その本はミラーさんのですか。",
          "vi": "Anh Miller, quyển sách đó là của anh à?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.62,
            0.85
          ],
          "time": [
            38.98,
            41.69
          ],
          "explanation": "<ul><li><b>ミラーさんの</b>: Của anh Miller (trợ từ <b>の</b> thay thế cho danh từ <i><ruby>本<rt>ほん</rt></ruby></i> đã nhắc trước đó để tránh lặp).</li></ul>"
        },
        {
          "id": "k7-m3-16",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "いいえ、<ruby>図書館<rt>としょかん</rt></ruby>から<ruby>借<rt>か</rt></ruby>りました。",
          "rawJp": "いいえ、図書館から借りました。",
          "vi": "Không, tôi mượn từ thư viện đấy.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.48,
            0.35
          ],
          "time": [
            42.12,
            44.16
          ],
          "explanation": "<ul><li><b><ruby>図書館<rt>としょかん</rt></ruby>から (としょかんから)</b>: Từ thư viện (dùng <b>から</b> khi mượn từ một cơ quan/tổ chức như thư viện, ngân hàng; nếu mượn từ cá nhân có thể dùng <i>に</i> hoặc <i>から</i>).</li><li><b><ruby>借<rt>か</rt></ruby>りました (かりました)</b>: Đã mượn (quá khứ của <i><ruby>借<rt>か</rt></ruby>ります</i>).</li></ul>"
        },
        {
          "id": "k7-m3-17",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "question",
          "jp": "もう<ruby>読<rt>よ</rt></ruby>みましたか。",
          "rawJp": "もう読みましたか。",
          "vi": "Anh đã đọc chưa?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            44.63,
            45.84
          ],
          "explanation": "<ul><li><b>もう<ruby>読<rt>よ</rt></ruby>みましたか</b>: Hỏi trạng thái đã đọc xong chưa.</li></ul>"
        },
        {
          "id": "k7-m3-18",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "いいえ、まだです。<ruby>今晩<rt>こんばん</rt></ruby><ruby>読<rt>よ</rt></ruby>みます。",
          "rawJp": "いいえ、まだです。今晩読みます。",
          "vi": "Chưa, vẫn chưa. Tối nay tôi sẽ đọc.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.48,
            0.35
          ],
          "time": [
            46.12,
            48.82
          ],
          "explanation": "<ul><li><b>いいえ、まだです</b>: Chưa đọc (chú ý luôn dùng <i>まだです</i> thay vì <i><ruby>読<rt>よ</rt></ruby>みませんでした</i>).</li><li><b><ruby>今晩<rt>こんばん</rt></ruby><ruby>読<rt>よ</rt></ruby>みます (こんばんよみます)</b>: Tối nay sẽ đọc (hành động dự định trong tương lai dùng thì hiện tại/tương lai <i>～ます</i>).</li></ul>"
        },
        {
          "id": "k7-m3-19",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんは<ruby>図書館<rt>としょかん</rt></ruby>の<ruby>本<rt>ほん</rt></ruby>をもう<ruby>読<rt>よ</rt></ruby>みました。",
          "rawJp": "ミラーさんは図書館の本をもう読みました。",
          "vi": "Anh Miller đã đọc xong quyển sách của thư viện rồi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            51.73,
            54.52
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại, khi được hỏi <i>「もう<ruby>読<rt>よ</rt></ruby>みましたか」</i>, anh Miller trả lời <i>「いいえ、まだです。<ruby>今晩<rt>こんばん</rt></ruby><ruby>読<rt>よ</rt></ruby>みます」</i> (vẫn chưa đọc, tối nay mới đọc), trái với câu khẳng định <i>もう<ruby>読<rt>よ</rt></ruby>みました</i>.</li><li><b><ruby>図書館<rt>としょかん</rt></ruby>の<ruby>本<rt>ほん</rt></ruby></b>: Quyển sách của thư viện.</li></ul>",
          "verifyAnswer": "×"
        }
      ]
    }
  ],
  "kaiwa-8": [
    {
      "id": "kaiwa-8-m1",
      "mondaiNum": 1,
      "trackNum": 29,
      "tabLabel": "問題 1",
      "tabSub": "5 câu Hỏi-Đáp",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>8<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 1: Hỏi đáp về tính chất với tính từ đuôi い & な",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 29",
      "context": "Luyện nghe 5 câu hỏi sử dụng tính từ đuôi い, tính từ đuôi な và các từ để hỏi đặc trưng như どんな, どう để miêu tả gia đình, quê hương, công việc và tiếng Nhật.",
      "audioSrc": "audio/kaiwa/mondai_8_1.mp3",
      "audioDuration": 29.34,
      "characters": [
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k8-m1-1",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>第<rt>だい</rt></ruby>8<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "第8課、問題1番。",
          "vi": "Bài 8, bài luyện nghe số 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            0.39,
            4.38
          ],
          "explanation": "<ul><li><b><ruby>第<rt>だい</rt></ruby>8<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby> (だい8か、もんだい1ばん)</b>: Hiệu lệnh mở đầu phần luyện nghe số 1 của Bài 8.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m1-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            5.35,
            5.93
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu câu hỏi số 1.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m1-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>家族<rt>かぞく</rt></ruby>は<ruby>元気<rt>げんき</rt></ruby>ですか。",
          "rawJp": "家族は元気ですか。",
          "vi": "Gia đình bạn có khỏe không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            6.95,
            8.32
          ],
          "explanation": "<ul><li><b><ruby>家族<rt>かぞく</rt></ruby> (かぞく)</b>: Gia đình (khi nói về gia đình người đối diện có thể thêm <i>ご</i> thành <i>ご<ruby>家族<rt>かぞく</rt></ruby></i>, ở bài tập này dùng dạng cơ bản <i><ruby>家族<rt>かぞく</rt></ruby></i>).</li><li><b><ruby>元気<rt>げんき</rt></ruby> (げんき)</b>: Khỏe mạnh (tính từ đuôi な; khi đứng trước <i>です</i> bỏ <i>な</i>).</li></ul>"
        },
        {
          "id": "k8-m1-4",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            9.81,
            10.21
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu câu hỏi số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m1-5",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたの<ruby>国<rt>くに</rt></ruby>は<ruby>今<rt>いま</rt></ruby><ruby>暑<rt>あつ</rt></ruby>いですか。",
          "rawJp": "あなたの国は今暑いですか。",
          "vi": "Đất nước của bạn bây giờ có nóng không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            11.21,
            13.14
          ],
          "explanation": "<ul><li><b><ruby>暑<rt>あつ</rt></ruby>い (あつい)</b>: Nóng (tính từ đuôi い dùng cho thời tiết; dạng phủ định là <i><ruby>暑<rt>あつ</rt></ruby>くないです</i>).</li></ul>"
        },
        {
          "id": "k8-m1-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            14.64,
            15.16
          ],
          "explanation": "<ul><li><b>3 (さん)</b>: Báo hiệu bắt đầu câu hỏi số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m1-7",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>仕事<rt>しごと</rt></ruby>はおもしろいですか。",
          "rawJp": "仕事はおもしろいですか。",
          "vi": "Công việc có thú vị không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            16.16,
            17.72
          ],
          "explanation": "<ul><li><b><ruby>仕事<rt>しごと</rt></ruby> (しごと)</b>: Công việc.</li><li><b>おもしろい</b>: Thú vị, hay (tính từ đuôi い; phủ định là <i>おもしろくないです</i>).</li></ul>"
        },
        {
          "id": "k8-m1-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            19.21,
            19.76
          ],
          "explanation": "<ul><li><b>4 (よん)</b>: Báo hiệu bắt đầu câu hỏi số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m1-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたの<ruby>国<rt>くに</rt></ruby>はどんな<ruby>国<rt>くに</rt></ruby>ですか。",
          "rawJp": "あなたの国はどんな国ですか。",
          "vi": "Đất nước của bạn là một đất nước như thế nào?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            19.76,
            22.6
          ],
          "explanation": "<ul><li><b>どんな + [Danh từ]</b>: Như thế nào (luôn đứng trước danh từ để hỏi tính chất của danh từ đó; câu trả lời thường là <i>[Tính từ] + <ruby>国<rt>くに</rt></ruby>です</i>, ví dụ <i>きれいな<ruby>国<rt>くに</rt></ruby>です</i>).</li></ul>"
        },
        {
          "id": "k8-m1-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            24.11,
            24.53
          ],
          "explanation": "<ul><li><b>5 (ご)</b>: Báo hiệu bắt đầu câu hỏi số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m1-11",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>日本語<rt>にほんご</rt></ruby>はどうですか。",
          "rawJp": "日本語はどうですか。",
          "vi": "Tiếng Nhật thế nào?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            25.51,
            26.83
          ],
          "explanation": "<ul><li><b>どうですか</b>: \"Thế nào?\" — dùng để hỏi cảm tưởng, ý kiến hoặc đánh giá của người nghe về một sự việc/vật (ví dụ: <i><ruby>難<rt>むずか</rt></ruby>しいですが、おもしろいです</i>).</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-8-m2",
      "mondaiNum": 2,
      "trackNum": 30,
      "tabLabel": "問題 2",
      "tabSub": "2 đoạn · Nghe hiểu",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>8<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>2<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 2: Mua sắm áo sơ mi & chào tạm biệt chủ nhà",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 30",
      "context": "Luyện tập 2 tình huống giao tiếp đời sống: chỉ rõ món đồ muốn hỏi giá khi mua sắm và nói lời cảm ơn, chào tạm biệt lịch sự sau một ngày ghé thăm.",
      "audioSrc": "audio/kaiwa/mondai_8_2.mp3",
      "audioDuration": 22.75,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        }
      ],
      "dialogue": [
        {
          "id": "k8-m2-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "2番。",
          "vi": "Bài luyện nghe số 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.4,
            0.97
          ],
          "explanation": "<ul><li><b>2<ruby>番<rt>ばん</rt></ruby> (にばん)</b>: Hiệu lệnh chuyển sang phần bài tập nghe số 2.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m2-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            1.78,
            2.36
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m2-3",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "そのシャツはいくらですか。",
          "rawJp": "そのシャツはいくらですか。",
          "vi": "Chiếc áo sơ mi đó giá bao nhiêu vậy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            3.4,
            4.88
          ],
          "explanation": "<ul><li><b>そのシャツ</b>: Chiếc áo sơ mi đó (ở gần phía nhân viên bán hàng).</li><li><b>いくら</b>: Bao nhiêu tiền.</li></ul>"
        },
        {
          "id": "k8-m2-4",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "これですか。",
          "rawJp": "これですか。",
          "vi": "Cái này ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.62,
            0.85
          ],
          "time": [
            5.29,
            6.07
          ],
          "explanation": "<ul><li><b>これですか</b>: Hỏi xác nhận lại món đồ đang cầm trên tay (gần người nói).</li></ul>"
        },
        {
          "id": "k8-m2-5",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "いいえ、その<ruby>白<rt>しろ</rt></ruby>いシャツです。",
          "rawJp": "いいえ、その白いシャツです。",
          "vi": "Không, chiếc áo sơ mi màu trắng kia cơ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            6.07,
            8.21
          ],
          "explanation": "<ul><li><b><ruby>白<rt>しろ</rt></ruby>い (しろい)</b>: Màu trắng (tính từ đuôi い bổ nghĩa trực tiếp cho danh từ <i>シャツ</i> mà không cần <i>の</i>).</li></ul>"
        },
        {
          "id": "k8-m2-6",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "これは3,500<ruby>円<rt>えん</rt></ruby>です。",
          "rawJp": "これは3,500円です。",
          "vi": "Cái này giá 3.500 yên ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            8.61,
            10.42
          ],
          "explanation": "<ul><li><b>3,500<ruby>円<rt>えん</rt></ruby> (さんぜんごひゃくえん)</b>: 3.500 yên (chú ý cách đọc 3.000 là <i>さんぜん</i> và 500 là <i>ごひゃく</i>).</li></ul>"
        },
        {
          "id": "k8-m2-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            12.63,
            13
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m2-8",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "<ruby>今日<rt>きょう</rt></ruby>はどうもありがとうございました。",
          "rawJp": "今日はどうもありがとうございました。",
          "vi": "Hôm nay cảm ơn anh/chị rất nhiều ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.69,
            0.66,
            0.62,
            0.59,
            0.59,
            0.61,
            0.64,
            0.63,
            0.6,
            0.56,
            0.53,
            0.53,
            0.56,
            0.53,
            0.38
          ],
          "time": [
            14.01,
            15.72
          ],
          "explanation": "<ul><li><b><ruby>今日<rt>きょう</rt></ruby>はどうもありがとうございました</b>: Câu cảm ơn lịch sự, trang trọng dành cho một buổi gặp gỡ hoặc sự tiếp đón vừa kết thúc.</li></ul>"
        },
        {
          "id": "k8-m2-9",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "greeting_gratitude",
          "jp": "いいえ、またいらっしゃってください。",
          "rawJp": "いいえ、またいらっしゃってください。",
          "vi": "Không có gì đâu, lần sau lại ghé chơi nhé.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.69,
            0.66,
            0.62,
            0.59,
            0.59,
            0.61,
            0.63,
            0.63,
            0.6,
            0.56,
            0.53,
            0.53,
            0.53,
            0.38
          ],
          "time": [
            16.4,
            18.61
          ],
          "explanation": "<ul><li><b>いいえ</b>: Ở đây mang nghĩa \"Không có gì đâu\" (đáp lại lời cảm ơn một cách khiêm tốn).</li><li><b>またいらっしゃってください</b>: Câu mời khách quay lại lịch sự (<i>いらっしゃいます</i> là kính ngữ của <i><ruby>来<rt>き</rt></ruby>ます / <ruby>来<rt>き</rt></ruby>てください</i>).</li></ul>"
        },
        {
          "id": "k8-m2-10",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "じゃ、おやすみなさい。",
          "rawJp": "じゃ、おやすみなさい。",
          "vi": "Vậy tôi xin phép, chúc ngủ ngon nhé.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.68,
            0.64,
            0.59,
            0.55,
            0.55,
            0.53,
            0.38
          ],
          "time": [
            18.61,
            20.22
          ],
          "explanation": "<ul><li><b>じゃ、おやすみなさい</b>: Chào tạm biệt vào buổi tối muộn trước khi ra về/đi ngủ.</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-8-m3",
      "mondaiNum": 3,
      "trackNum": 31,
      "tabLabel": "問題 3",
      "tabSub": "3 đoạn · Nghe ○/×",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>8<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>3<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 3: Nghe hiểu miêu tả thời tiết, địa điểm & món ăn",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 31",
      "context": "Nghe 3 đoạn hội thoại có sử dụng liên từ そして và が nối các tính từ miêu tả, sau đó đối chiếu với câu nhận định để chọn Đúng (○) hoặc Sai (×).",
      "audioSrc": "audio/kaiwa/mondai_8_3.mp3",
      "audioDuration": 60.37,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "karina",
          "badgeJp": "カリナ",
          "fullNameJp": "カリナ",
          "roleVi": "Chị Karina (du học sinh ĐH Fuji)",
          "color": "emerald",
          "gender": "female",
          "pitch": 1.05,
          "rate": 0.98,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        }
      ],
      "dialogue": [
        {
          "id": "k8-m3-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "3番。",
          "vi": "Bài luyện nghe số 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.37,
            1.13
          ],
          "explanation": "<ul><li><b>3<ruby>番<rt>ばん</rt></ruby> (さんばん)</b>: Hiệu lệnh chuyển sang phần bài tập nghe số 3.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m3-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.18,
            2.72
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m3-3",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "<ruby>暑<rt>あつ</rt></ruby>いですね。",
          "rawJp": "暑いですね。",
          "vi": "Trời nóng quá nhỉ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            3.71,
            5.56
          ],
          "explanation": "<ul><li><b><ruby>暑<rt>あつ</rt></ruby>いですね</b>: Trợ từ <b>ね</b> giúp câu nhận xét về thời tiết trở thành câu bắt chuyện tìm sự đồng cảm.</li></ul>"
        },
        {
          "id": "k8-m3-4",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "ええ。",
          "rawJp": "ええ。",
          "vi": "Vâng, đúng vậy.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            6.17,
            7.79
          ],
          "explanation": "<ul><li><b>ええ</b>: Cách đồng tình nhẹ nhàng, lịch sự trong hội thoại hàng ngày.</li></ul>"
        },
        {
          "id": "k8-m3-5",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>冷<rt>つめ</rt></ruby>たいお<ruby>茶<rt>ちゃ</rt></ruby>はいかがですか。",
          "rawJp": "冷たいお茶はいかがですか。",
          "vi": "Anh dùng chút trà lạnh nhé?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            7.79,
            8.07
          ],
          "explanation": "<ul><li><b><ruby>冷<rt>つめ</rt></ruby>たい (つめたい)</b>: Lạnh, mát lạnh (tính từ đuôi い dùng cho đồ vật, thức uống; khác với <i><ruby>寒<rt>さむ</rt></ruby>い</i> dùng cho thời tiết).</li><li><b>お<ruby>茶<rt>ちゃ</rt></ruby>はいかがですか</b>: Mời uống trà lịch sự.</li></ul>"
        },
        {
          "id": "k8-m3-6",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "ええ、ありがとうございます。",
          "rawJp": "ええ、ありがとうございます。",
          "vi": "Vâng, cảm ơn chị nhiều.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.69,
            0.65,
            0.61,
            0.57,
            0.57,
            0.59,
            0.61,
            0.6,
            0.53,
            0.38
          ],
          "time": [
            8.07,
            9.88
          ],
          "explanation": "<ul><li><b>ええ、ありがとうございます</b>: Nhận lời mời và cảm ơn người mời.</li></ul>"
        },
        {
          "id": "k8-m3-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "これから<ruby>冷<rt>つめ</rt></ruby>たいお<ruby>茶<rt>ちゃ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みます。",
          "rawJp": "これから冷たいお茶を飲みます。",
          "vi": "Bây giờ sẽ uống trà lạnh.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            12.75,
            14.75
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Người phụ nữ mời <i>「<ruby>冷<rt>つめ</rt></ruby>たいお<ruby>茶<rt>ちゃ</rt></ruby>はいかがですか」</i> và người đàn ông đồng ý <i>「ええ、ありがとうございます」</i>, nên ngay sau đó họ sẽ uống trà lạnh.</li><li><b>これから</b>: Kể từ bây giờ, ngay sau đây.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k8-m3-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            16.97,
            17.35
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m3-9",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "カリナさん、<ruby>明日<rt>あした</rt></ruby><ruby>何<rt>なん</rt></ruby>をしますか。",
          "rawJp": "カリナさん、明日何をしますか。",
          "vi": "Chị Karina, ngày mai chị sẽ làm gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            18.4,
            20.59
          ],
          "explanation": "<ul><li><b><ruby>明日<rt>あした</rt></ruby><ruby>何<rt>なん</rt></ruby>をしますか</b>: Hỏi kế hoạch ngày mai.</li></ul>"
        },
        {
          "id": "k8-m3-10",
          "speakerId": "karina",
          "speakerBadge": "カリナ",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "<ruby>友達<rt>ともだち</rt></ruby>と<ruby>大阪城<rt>おおさかじょう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。",
          "rawJp": "友達と大阪城へ行きます。",
          "vi": "Tôi sẽ đi lâu đài Osaka cùng với bạn.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            21.21,
            23.08
          ],
          "explanation": "<ul><li><b><ruby>友達<rt>ともだち</rt></ruby>と (ともだちと)</b>: Cùng với bạn (trợ từ <b>と</b> đi kèm người cùng thực hiện hành động).</li><li><b><ruby>大阪城<rt>おおさかじょう</rt></ruby> (おおさかじょう)</b>: Lâu đài Osaka.</li></ul>"
        },
        {
          "id": "k8-m3-11",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "そうですか。<ruby>私<rt>わたし</rt></ruby>は<ruby>先週<rt>せんしゅう</rt></ruby><ruby>行<rt>い</rt></ruby>きました。",
          "rawJp": "そうですか。私は先週行きました。",
          "vi": "Vậy à. Tôi thì đã đi vào tuần trước rồi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            23.62,
            26.37
          ],
          "explanation": "<ul><li><b><ruby>先週<rt>せんしゅう</rt></ruby> (せんしゅう)</b>: Tuần trước (không cần trợ từ <i>に</i>).</li><li><b><ruby>行<rt>い</rt></ruby>きました</b>: Đã đi.</li></ul>"
        },
        {
          "id": "k8-m3-12",
          "speakerId": "karina",
          "speakerBadge": "カリナ",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "question",
          "jp": "どんな<ruby>所<rt>ところ</rt></ruby>ですか。",
          "rawJp": "どんな所ですか。",
          "vi": "Đó là một nơi như thế nào?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            26.9,
            28.13
          ],
          "explanation": "<ul><li><b>どんな<ruby>所<rt>ところ</rt></ruby>ですか (どんなところですか)</b>: Nơi đó thế nào? Dùng <i>どんな + <ruby>所<rt>ところ</rt></ruby></i> để hỏi đặc điểm của một địa danh.</li></ul>"
        },
        {
          "id": "k8-m3-13",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "とてもきれいな<ruby>所<rt>ところ</rt></ruby>ですよ。そして<ruby>静<rt>しず</rt></ruby>かです。",
          "rawJp": "とてもきれいな所ですよ。そして静かです。",
          "vi": "Là một nơi rất đẹp đấy. Hơn nữa lại yên tĩnh nữa.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            28.13,
            31.57
          ],
          "explanation": "<ul><li><b>とてもきれい</b>: Rất đẹp (tính từ đuôi な là <i>きれい</i>, chú ý không phải tính từ đuôi い dù kết thúc bằng <i>い</i>).</li><li><b>そして</b>: Và, hơn nữa (nối hai câu mang sắc thái đồng thuận/bổ sung ý).</li><li><b><ruby>静<rt>しず</rt></ruby>か (しずか)</b>: Yên tĩnh (tính từ đuôi な).</li></ul>"
        },
        {
          "id": "k8-m3-14",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>大阪城<rt>おおさかじょう</rt></ruby>はきれいです、そしてにぎやかです。",
          "rawJp": "大阪城はきれいです、そしてにぎやかです。",
          "vi": "Lâu đài Osaka đẹp, và náo nhiệt.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            34.5,
            37.7
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại, người đàn ông miêu tả lâu đài Osaka rất đẹp và yên tĩnh (<i><ruby>静<rt>しず</rt></ruby>かです</i>), chứ không phải náo nhiệt (<i>にぎやかです</i>).</li><li><b>にぎやか</b>: Náo nhiệt, nhộn nhịp (tính từ đuôi な trái nghĩa với <i><ruby>静<rt>しず</rt></ruby>か</i>).</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k8-m3-15",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Đoạn 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            40.03,
            40.47
          ],
          "explanation": "<ul><li><b>3 (さん)</b>: Báo hiệu bắt đầu đoạn hội thoại số 3.</li></ul>",
          "segmentTitle": "Đoạn 3",
          "isMetaPrompt": true
        },
        {
          "id": "k8-m3-16",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>日本<rt>にほん</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>はどうですか。",
          "rawJp": "日本の生活はどうですか。",
          "vi": "Cuộc sống ở Nhật Bản thế nào?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.52,
            0.51,
            0.53,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            41.53,
            43.37
          ],
          "explanation": "<ul><li><b><ruby>日本<rt>にほん</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby> (にほんのせいかつ)</b>: Cuộc sống tại Nhật Bản.</li></ul>"
        },
        {
          "id": "k8-m3-17",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>毎日<rt>まいにち</rt></ruby><ruby>楽<rt>たの</rt></ruby>しいです。",
          "rawJp": "毎日楽しいです。",
          "vi": "Mỗi ngày đều rất vui.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            43.82,
            45.1
          ],
          "explanation": "<ul><li><b><ruby>毎日<rt>まいにち</rt></ruby> (まいにち)</b>: Mỗi ngày, hằng ngày.</li><li><b><ruby>楽<rt>たの</rt></ruby>しい (たのしい)</b>: Vui vẻ (tính từ đuôi い).</li></ul>"
        },
        {
          "id": "k8-m3-18",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>日本<rt>にほん</rt></ruby>の<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>はどうですか。",
          "rawJp": "日本の食べ物はどうですか。",
          "vi": "Còn đồ ăn Nhật Bản thì sao?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            45.54,
            47.39
          ],
          "explanation": "<ul><li><b><ruby>日本<rt>にほん</rt></ruby>の<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby> (にほんのたべもの)</b>: Món ăn, đồ ăn của Nhật.</li></ul>"
        },
        {
          "id": "k8-m3-19",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "hesitation",
          "jp": "そうですね。おいしいですが、<ruby>高<rt>たか</rt></ruby>いです。",
          "rawJp": "そうですね。おいしいですが、高いです。",
          "vi": "Để xem nào... Ngon đấy, nhưng mà đắt.",
          "endPitch": "down",
          "pitchCurve": [
            0.29,
            0.62,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.5,
            0.52,
            0.52,
            0.49,
            0.45,
            0.42,
            0.42,
            0.42,
            0.32
          ],
          "time": [
            47.75,
            51.04
          ],
          "explanation": "<ul><li><b>そうですね</b>: Từ đệm dùng khi suy nghĩ một chút trước khi đưa ra nhận xét.</li><li><b>～ですが、～</b>: \"~ nhưng mà ~\" — liên từ <b>が</b> nối hai vế tương phản (ngon >< đắt).</li></ul>"
        },
        {
          "id": "k8-m3-20",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>日本<rt>にほん</rt></ruby>の<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>はおいしいです、そして<ruby>安<rt>やす</rt></ruby>いです。",
          "rawJp": "日本の食べ物はおいしいです、そして安いです。",
          "vi": "Đồ ăn Nhật Bản ngon, và rẻ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            53.95,
            57.71
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại, người đàn ông nói <i>「おいしいですが、<ruby>高<rt>たか</rt></ruby>いです」</i> (ngon nhưng mà đắt), trái ngược hoàn toàn với nhận định <i><ruby>安<rt>やす</rt></ruby>いです</i> (rẻ).</li><li><b><ruby>高<rt>たか</rt></ruby>い (たかい) / <ruby>安<rt>やす</rt></ruby>い (やすい)</b>: Cặp tính từ đuôi い trái nghĩa nhau (đắt / rẻ).</li></ul>",
          "verifyAnswer": "×"
        }
      ]
    }
  ],
  "kaiwa-9": [
    {
      "id": "kaiwa-9-m1",
      "mondaiNum": 1,
      "trackNum": 33,
      "tabLabel": "問題 1",
      "tabSub": "5 câu Hỏi-Đáp",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>9<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 1: Hỏi đáp về sở thích, năng lực & lý do",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 33",
      "context": "Luyện nghe và phản xạ trả lời 5 câu hỏi dùng trợ từ が với các từ khóa thích/ghét, giỏi/kém, hiểu, có kế hoạch và câu hỏi lý do どうして.",
      "audioSrc": "audio/kaiwa/mondai_9_1.mp3",
      "audioDuration": 29.99,
      "characters": [
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k9-m1-1",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>第<rt>だい</rt></ruby>9<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "第9課、問題1番。",
          "vi": "Bài 9, bài luyện nghe số 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            0.45,
            4.3
          ],
          "explanation": "<ul><li><b><ruby>第<rt>だい</rt></ruby>9<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby> (だい9か、もんだい1ばん)</b>: Hiệu lệnh mở đầu phần luyện nghe số 1 của Bài 9.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m1-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            5.49,
            6.04
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu câu hỏi số 1.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m1-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "お<ruby>母<rt>かあ</rt></ruby>さんは<ruby>料理<rt>りょうり</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>ですか。",
          "rawJp": "お母さんは料理が上手ですか。",
          "vi": "Mẹ bạn có nấu ăn giỏi không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            6.04,
            9
          ],
          "explanation": "<ul><li><b><ruby>料理<rt>りょうり</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby> (りょうりがじょうず)</b>: Giỏi nấu ăn; các tính từ chỉ năng lực, sở thích (<i><ruby>上手<rt>じょうず</rt></ruby>, <ruby>好<rt>す</rt></ruby>き</i>) luôn đi với trợ từ <b>が</b> thay vì <i>を</i>.</li></ul>"
        },
        {
          "id": "k9-m1-4",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            10.51,
            10.93
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu câu hỏi số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m1-5",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "どんなスポーツが<ruby>好<rt>す</rt></ruby>きですか。",
          "rawJp": "どんなスポーツが好きですか。",
          "vi": "Bạn thích môn thể thao nào?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            11.94,
            13.53
          ],
          "explanation": "<ul><li><b>どんなスポーツ</b>: Môn thể thao nào/như thế nào.</li><li><b><ruby>好<rt>す</rt></ruby>きですか (すきですか)</b>: Có thích không (đi với trợ từ <b>が</b>).</li></ul>"
        },
        {
          "id": "k9-m1-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            15.05,
            15.62
          ],
          "explanation": "<ul><li><b>3 (さん)</b>: Báo hiệu bắt đầu câu hỏi số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m1-7",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>今晩<rt>こんばん</rt></ruby><ruby>約束<rt>やくそく</rt></ruby>がありますか。",
          "rawJp": "今晩約束がありますか。",
          "vi": "Tối nay bạn có hẹn gì không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.62,
            0.85
          ],
          "time": [
            15.62,
            18.27
          ],
          "explanation": "<ul><li><b><ruby>約束<rt>やくそく</rt></ruby>があります (やくそくがあります)</b>: Có cuộc hẹn, có lịch hẹn; động từ sở hữu <i>あります</i> đi với trợ từ <b>が</b>.</li></ul>"
        },
        {
          "id": "k9-m1-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            19.76,
            20.36
          ],
          "explanation": "<ul><li><b>4 (よん)</b>: Báo hiệu bắt đầu câu hỏi số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m1-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>漢字<rt>かんじ</rt></ruby>が<ruby>分<rt>ふん</rt></ruby>かりますか。",
          "rawJp": "漢字が分かりますか。",
          "vi": "Bạn có hiểu chữ Kanji không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            20.36,
            22.69
          ],
          "explanation": "<ul><li><b><ruby>漢字<rt>かんじ</rt></ruby>が<ruby>分<rt>ふん</rt></ruby>かります (かんじがわかります)</b>: Hiểu chữ Hán (Kanji); động từ <i><ruby>分<rt>ふん</rt></ruby>かります</i> luôn đi với trợ từ <b>が</b>.</li></ul>"
        },
        {
          "id": "k9-m1-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            24.21,
            24.57
          ],
          "explanation": "<ul><li><b>5 (ご)</b>: Báo hiệu bắt đầu câu hỏi số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m1-11",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "どうして<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>しますか。",
          "rawJp": "どうして日本語を勉強しますか。",
          "vi": "Tại sao bạn lại học tiếng Nhật?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            25.57,
            27.49
          ],
          "explanation": "<ul><li><b>どうして</b>: Tại sao (hỏi nguyên nhân/lý do); khi trả lời thường kết thúc câu bằng <b>から</b> (ví dụ: <i><ruby>日本<rt>にほん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>きますから</i>).</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-9-m2",
      "mondaiNum": 2,
      "trackNum": 34,
      "tabLabel": "問題 2",
      "tabSub": "5 đoạn · Nghe ○/×",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>9<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>2<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 2: Nghe hội thoại về sở thích, trình độ & từ chối khéo",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 34",
      "context": "Luyện nghe 5 đoạn hội thoại thực tế về sở thích thể thao, mức độ hiểu Kanji, người dạy nấu ăn, lời từ chối vì có hẹn và lý do không uống bia để chọn Đúng (○) hoặc Sai (×).",
      "audioSrc": "audio/kaiwa/mondai_9_2.mp3",
      "audioDuration": 95.97,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "maria",
          "badgeJp": "マリア",
          "fullNameJp": "マリア・サントス",
          "roleVi": "Chị Maria (phu nhân anh Santos)",
          "color": "blue",
          "gender": "female",
          "pitch": 0.97,
          "rate": 0.94,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        },
        {
          "id": "santos",
          "badgeJp": "サントス",
          "fullNameJp": "ホセ・サントス",
          "roleVi": "Anh Santos (nhân viên Brazil Air)",
          "color": "emerald",
          "gender": "male",
          "pitch": 0.95,
          "rate": 0.94,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "miller",
          "badgeJp": "ミラー",
          "fullNameJp": "マイク・ミラー",
          "roleVi": "Anh Mike Miller (Mỹ, công ty IMC)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.04,
          "rate": 0.95,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-DaichiNeural",
          "speechGenVoice": "Daichi",
          "voiceName": "Daichi (Nam trưởng thành)"
        },
        {
          "id": "kimura",
          "badgeJp": "木村",
          "fullNameJp": "<ruby>木村<rt>きむら</rt></ruby>",
          "roleVi": "Chị Kimura (phát thanh viên)",
          "color": "rose",
          "gender": "female",
          "pitch": 1.04,
          "rate": 0.97,
          "voice": "ja-JP-ShioriNeural",
          "speechGenVoice": "Shiori",
          "voiceName": "Shiori (Nữ điềm đạm)"
        }
      ],
      "dialogue": [
        {
          "id": "k9-m2-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "2番。",
          "vi": "Bài luyện nghe số 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.4,
            1.04
          ],
          "explanation": "<ul><li><b>2<ruby>番<rt>ばん</rt></ruby> (にばん)</b>: Hiệu lệnh chuyển sang phần bài tập nghe số 2.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m2-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.01,
            2.57
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m2-3",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "マリアさんのご<ruby>主人<rt>しゅじん</rt></ruby>はどんなスポーツが<ruby>好<rt>す</rt></ruby>きですか。",
          "rawJp": "マリアさんのご主人はどんなスポーツが好きですか。",
          "vi": "Chồng của chị Maria thích môn thể thao nào?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.62,
            0.85
          ],
          "time": [
            3.64,
            6.73
          ],
          "explanation": "<ul><li><b>ご<ruby>主人<rt>しゅじん</rt></ruby> (ごしゅじん)</b>: Chồng (của người khác, cách gọi tôn trọng).</li></ul>"
        },
        {
          "id": "k9-m2-4",
          "speakerId": "maria",
          "speakerBadge": "マリア",
          "speakerColor": "blue",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "サッカーが<ruby>好<rt>す</rt></ruby>きです。",
          "rawJp": "サッカーが好きです。",
          "vi": "Anh ấy thích bóng đá.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.48,
            0.35
          ],
          "time": [
            7.23,
            8.41
          ],
          "explanation": "<ul><li><b>サッカーが<ruby>好<rt>す</rt></ruby>きです</b>: Thích bóng đá (lược chủ ngữ <i>主<ruby>人<rt>ひと</rt></ruby>は</i> đã rõ từ câu hỏi).</li></ul>"
        },
        {
          "id": "k9-m2-5",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "マリアさんは？",
          "rawJp": "マリアさんは？",
          "vi": "Còn chị Maria thì sao?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.62,
            0.85
          ],
          "time": [
            9.16,
            10.14
          ],
          "explanation": "<ul><li><b>マリアさんは？</b>: Dạng hỏi rút gọn thân mật \"Còn chị Maria thì sao?\".</li></ul>"
        },
        {
          "id": "k9-m2-6",
          "speakerId": "maria",
          "speakerBadge": "マリア",
          "speakerColor": "blue",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "<ruby>私<rt>わたし</rt></ruby>はテニスが<ruby>好<rt>す</rt></ruby>きです。",
          "rawJp": "私はテニスが好きです。",
          "vi": "Tôi thì thích quần vợt.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.6,
            0.55,
            0.51,
            0.51,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            10.71,
            12.22
          ],
          "explanation": "<ul><li><b><ruby>私<rt>わたし</rt></ruby>はテニスが<ruby>好<rt>す</rt></ruby>きです</b>: Dùng trợ từ <b>は</b> để đối chiếu sở thích của bản thân với chồng.</li></ul>"
        },
        {
          "id": "k9-m2-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "マリアさんのご<ruby>主人<rt>しゅじん</rt></ruby>はテニスが<ruby>好<rt>す</rt></ruby>きです。",
          "rawJp": "マリアさんのご主人はテニスが好きです。",
          "vi": "Chồng của chị Maria thích quần vợt.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            12.22,
            17.85
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại, chồng chị Maria thích bóng đá (<i>サッカーが<ruby>好<rt>す</rt></ruby>きです</i>), còn người thích quần vợt (<i>テニス</i>) là chính chị Maria.</li><li><b>Bẫy nghe hiểu</b>: Dễ nhầm lẫn giữa hai chủ thể nếu không chú ý câu hỏi chuyển tiếp <i>「マリアさんは？」</i>.</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k9-m2-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            20.01,
            20.39
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m2-9",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "exclamation",
          "jp": "サントスさんは<ruby>日本語<rt>にほんご</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>ですね。",
          "rawJp": "サントスさんは日本語が上手ですね。",
          "vi": "Anh Santos giỏi tiếng Nhật quá nhỉ.",
          "endPitch": "down",
          "pitchCurve": [
            0.36,
            0.76,
            0.72,
            0.69,
            0.65,
            0.62,
            0.62,
            0.64,
            0.66,
            0.66,
            0.63,
            0.59,
            0.56,
            0.56,
            0.56,
            0.52
          ],
          "time": [
            21.59,
            23.94
          ],
          "explanation": "<ul><li><b><ruby>日本語<rt>にほんご</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>ですね</b>: Lời khen lịch sự về năng lực ngôn ngữ, đi kèm <b>ね</b> để tạo thiện cảm.</li></ul>"
        },
        {
          "id": "k9-m2-10",
          "speakerId": "santos",
          "speakerBadge": "サントス",
          "speakerColor": "emerald",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "ありがとうございます。",
          "rawJp": "ありがとうございます。",
          "vi": "Cảm ơn chị.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.68,
            0.65,
            0.6,
            0.56,
            0.56,
            0.57,
            0.53,
            0.38
          ],
          "time": [
            23.94,
            25.18
          ],
          "explanation": "<ul><li><b>ありがとうございます</b>: Cách đáp lại lời khen nhẹ nhàng và lịch sự trong giao tiếp Sơ cấp.</li></ul>"
        },
        {
          "id": "k9-m2-11",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>漢字<rt>かんじ</rt></ruby>はどうですか。",
          "rawJp": "漢字はどうですか。",
          "vi": "Còn chữ Kanji thì thế nào?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            25.82,
            27.01
          ],
          "explanation": "<ul><li><b><ruby>漢字<rt>かんじ</rt></ruby>はどうですか</b>: Chữ Hán thì sao (chuyển chủ đề sang độ khó/khả năng đọc Kanji).</li></ul>"
        },
        {
          "id": "k9-m2-12",
          "speakerId": "santos",
          "speakerBadge": "サントス",
          "speakerColor": "emerald",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>少<rt>すこ</rt></ruby>し<ruby>分<rt>ふん</rt></ruby>かりますが、<ruby>難<rt>むずか</rt></ruby>しいです。",
          "rawJp": "少し分かりますが、難しいです。",
          "vi": "Tôi hiểu một chút, nhưng mà khó lắm.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.48,
            0.35
          ],
          "time": [
            27.31,
            29.29
          ],
          "explanation": "<ul><li><b><ruby>少<rt>すこ</rt></ruby>し (すこし)</b>: Một chút, hơi (phó từ chỉ mức độ đi với thể khẳng định).</li><li><b><ruby>難<rt>むずか</rt></ruby>しいです (むずかしいです)</b>: Khó.</li></ul>"
        },
        {
          "id": "k9-m2-13",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "サントスさんは<ruby>漢字<rt>かんじ</rt></ruby>が<ruby>全然<rt>ぜんぜん</rt></ruby><ruby>分<rt>ふん</rt></ruby>かりません。",
          "rawJp": "サントスさんは漢字が全然分かりません。",
          "vi": "Anh Santos hoàn toàn không hiểu chữ Kanji.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            32.14,
            35.01
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Anh Santos nói là mình hiểu một chút (<i><ruby>少<rt>すこ</rt></ruby>し<ruby>分<rt>ふん</rt></ruby>かります</i>), chứ không phải hoàn toàn không hiểu (<i><ruby>全然<rt>ぜんぜん</rt></ruby><ruby>分<rt>ふん</rt></ruby>かりません</i>).</li><li><b><ruby>全然<rt>ぜんぜん</rt></ruby>～ません (ぜんぜん～ません)</b>: Hoàn toàn không ~ (phó từ luôn đi với thể phủ định).</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k9-m2-14",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Đoạn 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            37.03,
            37.6
          ],
          "explanation": "<ul><li><b>3 (さん)</b>: Báo hiệu bắt đầu đoạn hội thoại số 3.</li></ul>",
          "segmentTitle": "Đoạn 3",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m2-15",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "exclamation",
          "jp": "ミラーさん、<ruby>料理<rt>りょうり</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>ですね。",
          "rawJp": "ミラーさん、料理が上手ですね。",
          "vi": "Anh Miller, anh nấu ăn giỏi quá nhỉ.",
          "endPitch": "down",
          "pitchCurve": [
            0.36,
            0.76,
            0.72,
            0.68,
            0.64,
            0.61,
            0.6,
            0.63,
            0.65,
            0.64,
            0.61,
            0.56,
            0.52
          ],
          "time": [
            38.67,
            40.8
          ],
          "explanation": "<ul><li><b><ruby>料理<rt>りょうり</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>ですね</b>: Khen ngợi kỹ năng nấu nướng.</li></ul>"
        },
        {
          "id": "k9-m2-16",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "うちでいつも<ruby>料理<rt>りょうり</rt></ruby>をしますから。",
          "rawJp": "うちでいつも料理をしますから。",
          "vi": "Tại vì tôi thường xuyên nấu ăn ở nhà đấy ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            41.23,
            42.83
          ],
          "explanation": "<ul><li><b>～から</b>: Đặt ở cuối câu để giải thích lý do/nguyên nhân (\"Tại vì...\").</li></ul>"
        },
        {
          "id": "k9-m2-17",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "<ruby>誰<rt>だれ</rt></ruby>に<ruby>習<rt>なら</rt></ruby>いましたか。",
          "rawJp": "誰に習いましたか。",
          "vi": "Anh đã học từ ai thế?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            43.4,
            44.76
          ],
          "explanation": "<ul><li><b><ruby>誰<rt>だれ</rt></ruby>に<ruby>習<rt>なら</rt></ruby>いましたか (だれにならいましたか)</b>: Học từ ai; động từ <i><ruby>習<rt>なら</rt></ruby>います</i> dùng trợ từ <b>に</b> để chỉ người dạy.</li></ul>"
        },
        {
          "id": "k9-m2-18",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "<ruby>母<rt>はは</rt></ruby>に<ruby>習<rt>なら</rt></ruby>いました。",
          "rawJp": "母に習いました。",
          "vi": "Tôi đã học từ mẹ tôi.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.52,
            0.48,
            0.35
          ],
          "time": [
            45.06,
            46.09
          ],
          "explanation": "<ul><li><b><ruby>母<rt>はは</rt></ruby>に<ruby>習<rt>なら</rt></ruby>いました</b>: Học từ mẹ (chú ý dùng <i><ruby>母<rt>はは</rt></ruby></i> khi nói về mẹ của chính mình).</li></ul>"
        },
        {
          "id": "k9-m2-19",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんはお<ruby>母<rt>かあ</rt></ruby>さんに<ruby>料理<rt>りょうり</rt></ruby>を<ruby>習<rt>なら</rt></ruby>いました。",
          "rawJp": "ミラーさんはお母さんに料理を習いました。",
          "vi": "Anh Miller đã học nấu ăn từ mẹ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            48.99,
            51.8
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Trùng khớp trực tiếp với câu trả lời của anh Miller: <i>「<ruby>母<rt>はは</rt></ruby>に<ruby>習<rt>なら</rt></ruby>いました」</i> (đã học từ mẹ).</li><li><b>Cách dùng từ</b>: Trong câu trần thuật về anh Miller, người kể gọi mẹ anh ấy là <i>お<ruby>母<rt>かあ</rt></ruby>さん</i>.</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k9-m2-20",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Đoạn 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            53.72,
            54.51
          ],
          "explanation": "<ul><li><b>4 (よん)</b>: Báo hiệu bắt đầu đoạn hội thoại số 4.</li></ul>",
          "segmentTitle": "Đoạn 4",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m2-21",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-DaichiNeural",
          "emotion": "question",
          "jp": "<ruby>木村<rt>きむら</rt></ruby>さん、<ruby>映画<rt>えいが</rt></ruby>のチケットがあります。<ruby>一緒に<rt>いっしょに</rt></ruby><ruby>行<rt>い</rt></ruby>きませんか。",
          "rawJp": "木村さん、映画のチケットがあります。一緒に行きませんか。",
          "vi": "Chị Kimura, tôi có vé xem phim đấy. Chị có muốn đi cùng không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.62,
            0.85
          ],
          "time": [
            55.35,
            59.12
          ],
          "explanation": "<ul><li><b><ruby>映画<rt>えいが</rt></ruby>のチケット (えいがのチケット)</b>: Vé xem phim.</li><li><b><ruby>一緒に<rt>いっしょに</rt></ruby><ruby>行<rt>い</rt></ruby>きませんか</b>: Mời cùng đi một cách lịch sự.</li></ul>"
        },
        {
          "id": "k9-m2-22",
          "speakerId": "kimura",
          "speakerBadge": "木村",
          "speakerColor": "rose",
          "voice": "ja-JP-ShioriNeural",
          "emotion": "question",
          "jp": "いつですか。",
          "rawJp": "いつですか。",
          "vi": "Khi nào thế anh?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.62,
            0.85
          ],
          "time": [
            59.63,
            60.44
          ],
          "explanation": "<ul><li><b>いつですか</b>: Hỏi thời gian cụ thể trước khi quyết định nhận lời.</li></ul>"
        },
        {
          "id": "k9-m2-23",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-DaichiNeural",
          "emotion": "statement",
          "jp": "<ruby>明日<rt>あした</rt></ruby>です。",
          "rawJp": "明日です。",
          "vi": "Là ngày mai.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            60.7,
            61.37
          ],
          "explanation": "<ul><li><b><ruby>明日<rt>あした</rt></ruby>です</b>: Trả lời ngắn gọn thời điểm là ngày mai.</li></ul>"
        },
        {
          "id": "k9-m2-24",
          "speakerId": "kimura",
          "speakerBadge": "木村",
          "speakerColor": "rose",
          "voice": "ja-JP-ShioriNeural",
          "emotion": "empathy_apology",
          "jp": "<ruby>明日<rt>あした</rt></ruby>ですか。<ruby>残念<rt>ざんねん</rt></ruby>ですが、<ruby>友達<rt>ともだち</rt></ruby>と<ruby>約束<rt>やくそく</rt></ruby>がありますから、ちょっと……。",
          "rawJp": "明日ですか。残念ですが、友達と約束がありますから、ちょっと……。",
          "vi": "Ngày mai à... Tiếc quá, tại tôi có hẹn với bạn rồi, nên hơi khó...",
          "endPitch": "down",
          "pitchCurve": [
            0.29,
            0.63,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.52,
            0.54,
            0.54,
            0.51,
            0.47,
            0.44,
            0.44,
            0.46,
            0.49,
            0.43,
            0.32
          ],
          "time": [
            62.02,
            67.37
          ],
          "explanation": "<ul><li><b><ruby>残念<rt>ざんねん</rt></ruby>ですが (ざんねんですが)</b>: \"Tiếc quá nhưng mà...\" — câu mở đầu thể hiện sự tiếc nuối khi từ chối.</li><li><b>～から、ちょっと……</b>: Nêu lý do bằng <i>から</i> rồi bỏ lửng với <i>ちょっと</i> là cách từ chối rất khéo léo, chuẩn văn hóa Nhật.</li></ul>"
        },
        {
          "id": "k9-m2-25",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "<ruby>木村<rt>きむら</rt></ruby>さんは<ruby>明日<rt>あした</rt></ruby><ruby>暇<rt>ひま</rt></ruby>ですから、<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ます。",
          "rawJp": "木村さんは明日暇ですから、映画を見ます。",
          "vi": "Ngày mai chị Kimura rảnh nên sẽ đi xem phim.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            70.22,
            73.57
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Chị Kimura từ chối lời mời vì ngày mai có hẹn với bạn (<i><ruby>友達<rt>ともだち</rt></ruby>と<ruby>約束<rt>やくそく</rt></ruby>がありますから</i>), nên chị ấy không rảnh (<i><ruby>暇<rt>ひま</rt></ruby></i>) và không đi xem phim.</li><li><b><ruby>暇<rt>ひま</rt></ruby> (ひま)</b>: Rảnh rỗi (tính từ đuôi な).</li></ul>",
          "verifyAnswer": "×"
        },
        {
          "id": "k9-m2-26",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Đoạn 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            75.7,
            76.11
          ],
          "explanation": "<ul><li><b>5 (ご)</b>: Báo hiệu bắt đầu đoạn hội thoại số 5.</li></ul>",
          "segmentTitle": "Đoạn 5",
          "isMetaPrompt": true
        },
        {
          "id": "k9-m2-27",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "ビール、いかがですか。",
          "rawJp": "ビール、いかがですか。",
          "vi": "Anh dùng chút bia nhé?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.62,
            0.85
          ],
          "time": [
            77.18,
            78.48
          ],
          "explanation": "<ul><li><b>ビール、いかがですか</b>: Mời bia lịch sự, có thể lược trợ từ <i>は</i> trong văn nói tự nhiên.</li></ul>"
        },
        {
          "id": "k9-m2-28",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "hesitation",
          "jp": "いいえ、<ruby>結構<rt>けっこう</rt></ruby>です。",
          "rawJp": "いいえ、結構です。",
          "vi": "Không, tôi xin kiếu / thế đủ rồi ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.29,
            0.62,
            0.56,
            0.52,
            0.46,
            0.42,
            0.32
          ],
          "time": [
            78.78,
            79.98
          ],
          "explanation": "<ul><li><b>いいえ、<ruby>結構<rt>けっこう</rt></ruby>です (けっこうです)</b>: Cách từ chối đồ ăn thức uống một cách lịch sự và dứt khoát (\"Không, tôi không dùng đâu ạ\").</li></ul>"
        },
        {
          "id": "k9-m2-29",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "ミラーさんはビールが<ruby>嫌<rt>きら</rt></ruby>いですか。",
          "rawJp": "ミラーさんはビールが嫌いですか。",
          "vi": "Anh Miller ghét bia à?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.62,
            0.85
          ],
          "time": [
            80.75,
            82.73
          ],
          "explanation": "<ul><li><b><ruby>嫌<rt>きら</rt></ruby>いですか (きらいですか)</b>: Ghét không (tính từ đuôi な là <i><ruby>嫌<rt>きら</rt></ruby>い</i>, đi với trợ từ <b>が</b>).</li></ul>"
        },
        {
          "id": "k9-m2-30",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "いいえ、<ruby>好<rt>す</rt></ruby>きですが、<ruby>車<rt>くるま</rt></ruby>で<ruby>来<rt>き</rt></ruby>ましたから。",
          "rawJp": "いいえ、好きですが、車で来ましたから。",
          "vi": "Không, tôi thích chứ, nhưng tại vì tôi đến đây bằng ô tô.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.58,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.48,
            0.35
          ],
          "time": [
            82.97,
            85.64
          ],
          "explanation": "<ul><li><b><ruby>好<rt>す</rt></ruby>きですが</b>: \"Tôi có thích, nhưng mà...\" — giải thích để người mời không hiểu lầm.</li><li><b><ruby>車<rt>くるま</rt></ruby>で<ruby>来<rt>き</rt></ruby>ましたから</b>: Vì đi bằng ô tô (trợ từ <b>で</b> chỉ phương tiện; kết thúc bằng <i>から</i> để nêu lý do không uống rượu bia).</li></ul>"
        },
        {
          "id": "k9-m2-31",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "そうですか。",
          "rawJp": "そうですか。",
          "vi": "Ra vậy à.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            86.11,
            86.88
          ],
          "explanation": "<ul><li><b>そうですか</b>: Thể hiện sự thông cảm, đã hiểu rõ lý do của đối phương.</li></ul>"
        },
        {
          "id": "k9-m2-32",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "ミラーさんは<ruby>車<rt>くるま</rt></ruby>で<ruby>来<rt>き</rt></ruby>ましたから、ビールを<ruby>飲<rt>の</rt></ruby>みません。",
          "rawJp": "ミラーさんは車で来ましたから、ビールを飲みません。",
          "vi": "Anh Miller đến bằng ô tô nên không uống bia.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            89.75,
            93.39
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Phù hợp hoàn toàn với nội dung hội thoại: anh Miller từ chối bia (<i><ruby>結構<rt>けっこう</rt></ruby>です</i>) và giải thích lý do là vì lái ô tô đến (<i><ruby>車<rt>くるま</rt></ruby>で<ruby>来<rt>き</rt></ruby>ましたから</i>).</li><li><b>Liên kết nguyên nhân</b>: Mẫu <i>[Lý do] から、[Kết quả]</i>.</li></ul>",
          "verifyAnswer": "○"
        }
      ]
    }
  ],
  "kaiwa-10": [
    {
      "id": "kaiwa-10-m1",
      "mondaiNum": 1,
      "trackNum": 36,
      "tabLabel": "問題 1",
      "tabSub": "5 câu Hỏi-Đáp",
      "sceneType": "mondai-drill",
      "disableRoleplay": true,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>10<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 1: Hỏi đáp về sự tồn tại với います & あります",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 36",
      "context": "Luyện nghe 5 câu hỏi phân biệt rõ động từ tồn tại います (người, động vật) và あります (đồ vật, địa điểm) cùng trợ từ chỉ vị trí に.",
      "audioSrc": "audio/kaiwa/mondai_10_1.mp3",
      "audioDuration": 30.43,
      "characters": [
        {
          "id": "narrator_m",
          "badgeJp": "アナウンス",
          "fullNameJp": "アナウンス (<ruby>男<rt>おとこ</rt></ruby>)",
          "roleVi": "Giọng đọc câu hỏi CD",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k10-m1-1",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "<ruby>第<rt>だい</rt></ruby>10<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "第10課、問題1番。",
          "vi": "Bài 10, bài luyện nghe số 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.58,
            0.53,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            0.4,
            4.42
          ],
          "explanation": "<ul><li><b><ruby>第<rt>だい</rt></ruby>10<ruby>課<rt>か</rt></ruby>、<ruby>問題<rt>もんだい</rt></ruby>1<ruby>番<rt>ばん</rt></ruby> (だい10か、もんだい1ばん)</b>: Hiệu lệnh mở đầu phần luyện nghe số 1 của Bài 10.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m1-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Câu 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            5.4,
            5.94
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu câu hỏi số 1.</li></ul>",
          "segmentTitle": "Câu 1",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m1-3",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたは<ruby>今<rt>いま</rt></ruby>どこにいますか。",
          "rawJp": "あなたは今どこにいますか。",
          "vi": "Bây giờ bạn đang ở đâu?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.62,
            0.85
          ],
          "time": [
            5.94,
            8.57
          ],
          "explanation": "<ul><li><b>どこにいますか</b>: Đang ở đâu; dùng <b>います</b> cho người và trợ từ <b>に</b> để chỉ vị trí tồn tại.</li></ul>"
        },
        {
          "id": "k10-m1-4",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Câu 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            10.06,
            10.48
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu câu hỏi số 2.</li></ul>",
          "segmentTitle": "Câu 2",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m1-5",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたのうちに<ruby>犬<rt>いぬ</rt></ruby>がいますか。",
          "rawJp": "あなたのうちに犬がいますか。",
          "vi": "Nhà bạn có nuôi chó không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            11.4,
            13.21
          ],
          "explanation": "<ul><li><b><ruby>犬<rt>いぬ</rt></ruby>がいますか (いぬがいますか)</b>: Có chó không; vì chó là động vật (sinh vật biết di chuyển) nên phải dùng <b>います</b> và trợ từ <b>が</b>.</li></ul>"
        },
        {
          "id": "k10-m1-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Câu 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            14.74,
            15.26
          ],
          "explanation": "<ul><li><b>3 (さん)</b>: Báo hiệu bắt đầu câu hỏi số 3.</li></ul>",
          "segmentTitle": "Câu 3",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m1-7",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あなたの<ruby>部屋<rt>へや</rt></ruby>に<ruby>時計<rt>とけい</rt></ruby>がありますか。",
          "rawJp": "あなたの部屋に時計がありますか。",
          "vi": "Trong phòng bạn có đồng hồ không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.62,
            0.85
          ],
          "time": [
            15.26,
            18.17
          ],
          "explanation": "<ul><li><b><ruby>部屋<rt>へや</rt></ruby>に (へやに)</b>: Trong phòng (trợ từ <b>に</b> chỉ địa điểm có vật).</li><li><b><ruby>時計<rt>とけい</rt></ruby>がありますか (とけいがありますか)</b>: Có đồng hồ không; đồng hồ là đồ vật nên dùng <b>あります</b>.</li></ul>"
        },
        {
          "id": "k10-m1-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "4。",
          "rawJp": "4。",
          "vi": "Câu 4.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            19.7,
            20.2
          ],
          "explanation": "<ul><li><b>4 (よん)</b>: Báo hiệu bắt đầu câu hỏi số 4.</li></ul>",
          "segmentTitle": "Câu 4",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m1-9",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>辞書<rt>じしょ</rt></ruby>はどこにありますか。",
          "rawJp": "日本語の辞書はどこにありますか。",
          "vi": "Quyển từ điển tiếng Nhật ở đâu vậy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.56,
            0.58,
            0.57,
            0.54,
            0.5,
            0.47,
            0.62,
            0.85
          ],
          "time": [
            21.16,
            23.12
          ],
          "explanation": "<ul><li><b>[Vật] はどこにありますか</b>: Mẫu câu hỏi vị trí của một đồ vật đã xác định (chủ đề đứng trước <b>は</b>).</li><li><b><ruby>辞書<rt>じしょ</rt></ruby> (じしょ)</b>: Từ điển.</li></ul>"
        },
        {
          "id": "k10-m1-10",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "5。",
          "rawJp": "5。",
          "vi": "Câu 5.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            24.63,
            25.04
          ],
          "explanation": "<ul><li><b>5 (ご)</b>: Báo hiệu bắt đầu câu hỏi số 5.</li></ul>",
          "segmentTitle": "Câu 5",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m1-11",
          "speakerId": "narrator_m",
          "speakerBadge": "アナウンス",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "うちの<ruby>近<rt>ちか</rt></ruby>くに<ruby>何<rt>なん</rt></ruby>がありますか。",
          "rawJp": "うちの近くに何がありますか。",
          "vi": "Ở gần nhà bạn có những gì?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            25.04,
            27.93
          ],
          "explanation": "<ul><li><b>うちの<ruby>近<rt>ちか</rt></ruby>く (うちのちかく)</b>: Vùng gần nhà (<i><ruby>近<rt>ちか</rt></ruby>く</i> đóng vai trò danh từ chỉ vị trí).</li><li><b><ruby>何<rt>なん</rt></ruby>がありますか</b>: Có cái gì (dùng để hỏi các cửa hàng, công trình xung quanh như siêu thị, ngân hàng...).</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-10-m2",
      "mondaiNum": 2,
      "trackNum": 37,
      "tabLabel": "問題 2",
      "tabSub": "3 đoạn · Nghe hiểu",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>10<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>2<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 2: Hỏi vị trí phòng vệ sinh, từ điển & hẹn gặp ở ga",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 37",
      "context": "Thực hành 3 đoạn hội thoại chỉ đường và xác định vị trí đồ vật/con người bằng các từ chỉ phương hướng như 後ろ (phía sau), 左 (bên trái), 上 (bên trên), 前 (phía trước).",
      "audioSrc": "audio/kaiwa/mondai_10_2.mp3",
      "audioDuration": 52.09,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "man",
          "badgeJp": "男の人",
          "fullNameJp": "<ruby>男<rt>おとこ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nam",
          "color": "blue",
          "gender": "male",
          "pitch": 0.96,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "miller",
          "badgeJp": "ミラー",
          "fullNameJp": "マイク・ミラー",
          "roleVi": "Anh Mike Miller (Mỹ, công ty IMC)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.04,
          "rate": 0.95,
          "voice": "ja-JP-TakumiNeural",
          "speechGenVoice": "Takumi",
          "voiceName": "Takumi (Nam rõ nét)"
        },
        {
          "id": "sato",
          "badgeJp": "佐藤",
          "fullNameJp": "<ruby>佐藤<rt>さとう</rt></ruby>",
          "roleVi": "Chị Sato (nhân viên công ty IMC)",
          "color": "emerald",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        }
      ],
      "dialogue": [
        {
          "id": "k10-m2-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "2番。",
          "vi": "Bài luyện nghe số 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.4,
            1
          ],
          "explanation": "<ul><li><b>2<ruby>番<rt>ばん</rt></ruby> (にばん)</b>: Hiệu lệnh chuyển sang phần bài tập nghe số 2.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m2-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.01,
            2.59
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m2-3",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "あのう、すみません。トイレはどこですか。",
          "rawJp": "あのう、すみません。トイレはどこですか。",
          "vi": "À, xin lỗi. Nhà vệ sinh ở đâu vậy ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.62,
            0.85
          ],
          "time": [
            2.59,
            6.54
          ],
          "explanation": "<ul><li><b>あのう、すみません</b>: Cụm từ mở lời rất tự nhiên để gọi/nhờ người khác trước khi hỏi đường.</li><li><b>トイレはどこですか</b>: Hỏi vị trí ngắn gọn (có thể dùng thay cho <i>どこにありますか</i>).</li></ul>"
        },
        {
          "id": "k10-m2-4",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "あそこに<ruby>階段<rt>かいだん</rt></ruby>がありますね。",
          "rawJp": "あそこに階段がありますね。",
          "vi": "Ở đằng kia có cầu thang đúng không nào?",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            7.23,
            9.92
          ],
          "explanation": "<ul><li><b>あそこに<ruby>階段<rt>かいだん</rt></ruby>がありますね (かいだんがありますね)</b>: Chỉ một vật làm mốc ở xa cả hai người (<i>あそこ</i>) và dùng <b>ね</b> để xác nhận người nghe đã nhìn thấy.</li></ul>"
        },
        {
          "id": "k10-m2-5",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "ええ。",
          "rawJp": "ええ。",
          "vi": "Vâng.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            10.63,
            12.77
          ],
          "explanation": "<ul><li><b>ええ</b>: Xác nhận mình đã nhìn thấy cầu thang.</li></ul>"
        },
        {
          "id": "k10-m2-6",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "お<ruby>手洗<rt>てあら</rt></ruby>いはあの<ruby>階段<rt>かいだん</rt></ruby>の<ruby>後<rt>うし</rt></ruby>ろです。",
          "rawJp": "お手洗いはあの階段の後ろです。",
          "vi": "Nhà vệ sinh ở phía sau cầu thang đó đấy ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            12.77,
            13.88
          ],
          "explanation": "<ul><li><b>お<ruby>手洗<rt>てあら</rt></ruby>い (おてあらい)</b>: Nhà vệ sinh (cách nói lịch sự hơn của <i>トイレ</i>).</li><li><b><ruby>階段<rt>かいだん</rt></ruby>の<ruby>後<rt>うし</rt></ruby>ろ (かいだんのうしろ)</b>: Phía sau cầu thang (<i>[Danh từ] の [Vị trí]</i>).</li></ul>"
        },
        {
          "id": "k10-m2-7",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "どうも。",
          "rawJp": "どうも。",
          "vi": "Cảm ơn chị.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.53,
            0.38
          ],
          "time": [
            15.98,
            16.37
          ],
          "explanation": "<ul><li><b>どうも</b>: Lời cảm ơn ngắn gọn, thân thiện khi hỏi đường xong.</li></ul>"
        },
        {
          "id": "k10-m2-8",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            17.43,
            18.18
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m2-9",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "すみません、<ruby>辞書<rt>じしょ</rt></ruby>はどこですか。",
          "rawJp": "すみません、辞書はどこですか。",
          "vi": "Xin lỗi, quyển từ điển ở đâu vậy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.53,
            0.52,
            0.55,
            0.57,
            0.56,
            0.53,
            0.62,
            0.85
          ],
          "time": [
            18.18,
            19.71
          ],
          "explanation": "<ul><li><b><ruby>辞書<rt>じしょ</rt></ruby>はどこですか</b>: Hỏi vị trí quyển từ điển trong phòng/văn phòng.</li></ul>"
        },
        {
          "id": "k10-m2-10",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "あの<ruby>電話<rt>でんわ</rt></ruby>の<ruby>左<rt>ひだり</rt></ruby>ですよ。",
          "rawJp": "あの電話の左ですよ。",
          "vi": "Ở bên trái chiếc điện thoại kia kìa.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.63,
            0.59,
            0.54,
            0.5,
            0.5,
            0.48,
            0.35
          ],
          "time": [
            20.39,
            22.08
          ],
          "explanation": "<ul><li><b><ruby>電話<rt>でんわ</rt></ruby>の<ruby>左<rt>ひだり</rt></ruby> (でんわのひだり)</b>: Bên trái cái điện thoại.</li><li><b>～ですよ</b>: Trợ từ <b>よ</b> ở cuối câu dùng để truyền đạt thông tin mới cho người đang tìm kiếm.</li></ul>"
        },
        {
          "id": "k10-m2-11",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "ありませんよ。",
          "rawJp": "ありませんよ。",
          "vi": "Không có đâu ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.61,
            0.57,
            0.48,
            0.35
          ],
          "time": [
            23.05,
            23.91
          ],
          "explanation": "<ul><li><b>ありませんよ</b>: Phủ định của <i>あります</i>, báo lại là không thấy ở chỗ đó.</li></ul>"
        },
        {
          "id": "k10-m2-12",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "exclamation",
          "jp": "そうですか。あ、あそこ。",
          "rawJp": "そうですか。あ、あそこ。",
          "vi": "Thế à? À, đằng kia kìa.",
          "endPitch": "down",
          "pitchCurve": [
            0.36,
            0.76,
            0.71,
            0.67,
            0.62,
            0.58,
            0.58,
            0.56,
            0.52
          ],
          "time": [
            24.38,
            26.99
          ],
          "explanation": "<ul><li><b>あ、あそこ</b>: Thốt lên khi chợt nhìn thấy vật cần tìm ở một vị trí khác.</li></ul>"
        },
        {
          "id": "k10-m2-13",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "question",
          "jp": "え？",
          "rawJp": "え？",
          "vi": "Hả?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.62,
            0.85
          ],
          "time": [
            27.34,
            27.7
          ],
          "explanation": "<ul><li><b>え？</b>: Thán từ ngắn biểu thị sự ngạc nhiên hoặc chưa định vị được chỗ người kia chỉ.</li></ul>"
        },
        {
          "id": "k10-m2-14",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "<ruby>棚<rt>たな</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>です。",
          "rawJp": "棚の上です。",
          "vi": "Ở trên giá sách ấy.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            27.7,
            29.27
          ],
          "explanation": "<ul><li><b><ruby>棚<rt>たな</rt></ruby>の<ruby>上<rt>うえ</rt></ruby> (たなのうえ)</b>: Ở trên kệ / giá sách.</li></ul>"
        },
        {
          "id": "k10-m2-15",
          "speakerId": "man",
          "speakerBadge": "男の人",
          "speakerColor": "blue",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "greeting_gratitude",
          "jp": "ああ、どうも。",
          "rawJp": "ああ、どうも。",
          "vi": "À, cảm ơn chị.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.65,
            0.53,
            0.38
          ],
          "time": [
            29.27,
            30.61
          ],
          "explanation": "<ul><li><b>ああ、どうも</b>: Thể hiện đã thấy món đồ và cảm ơn.</li></ul>"
        },
        {
          "id": "k10-m2-16",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3。",
          "rawJp": "3。",
          "vi": "Đoạn 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            32.63,
            33.16
          ],
          "explanation": "<ul><li><b>3 (さん)</b>: Báo hiệu bắt đầu đoạn hội thoại số 3.</li></ul>",
          "segmentTitle": "Đoạn 3",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m2-17",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "greeting_gratitude",
          "jp": "<ruby>佐藤<rt>さとう</rt></ruby>さんですか。ミラーです。",
          "rawJp": "佐藤さんですか。ミラーです。",
          "vi": "Chị Sato phải không ạ? Tôi là Miller đây.",
          "endPitch": "down",
          "pitchCurve": [
            0.35,
            0.73,
            0.69,
            0.65,
            0.61,
            0.57,
            0.57,
            0.59,
            0.61,
            0.6,
            0.53,
            0.38
          ],
          "time": [
            39.85,
            41.98
          ],
          "explanation": "<ul><li><b><ruby>佐藤<rt>さとう</rt></ruby>さんですか。ミラーです</b>: Cách mở đầu cuộc gọi điện thoại chuẩn mực trong tiếng Nhật (xác nhận tên người nghe trước, rồi tự xưng tên mình).</li></ul>"
        },
        {
          "id": "k10-m2-18",
          "speakerId": "sato",
          "speakerBadge": "佐藤",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "question",
          "jp": "あ、ミラーさん。<ruby>今<rt>いま</rt></ruby>どこにいますか。",
          "rawJp": "あ、ミラーさん。今どこにいますか。",
          "vi": "À, anh Miller. Bây giờ anh đang ở đâu thế?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            42.37,
            45.05
          ],
          "explanation": "<ul><li><b><ruby>今<rt>いま</rt></ruby>どこにいますか</b>: Hỏi vị trí hiện tại của người đang gọi điện (dùng <i>います</i>).</li></ul>"
        },
        {
          "id": "k10-m2-19",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "<ruby>駅<rt>えき</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>です。",
          "rawJp": "駅の前です。",
          "vi": "Tôi đang ở trước nhà ga.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            45.39,
            46.33
          ],
          "explanation": "<ul><li><b><ruby>駅<rt>えき</rt></ruby>の<ruby>前<rt>まえ</rt></ruby> (えきのまえ)</b>: Phía trước nhà ga.</li></ul>"
        },
        {
          "id": "k10-m2-20",
          "speakerId": "sato",
          "speakerBadge": "佐藤",
          "speakerColor": "emerald",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "そうですか。じゃ、<ruby>今<rt>いま</rt></ruby><ruby>行<rt>い</rt></ruby>きます。",
          "rawJp": "そうですか。じゃ、今行きます。",
          "vi": "Vậy à. Thế thì bây giờ tôi ra ngay đây.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.6,
            0.56,
            0.52,
            0.52,
            0.54,
            0.56,
            0.55,
            0.48,
            0.35
          ],
          "time": [
            46.76,
            48.87
          ],
          "explanation": "<ul><li><b><ruby>今<rt>いま</rt></ruby><ruby>行<rt>い</rt></ruby>きます (いまいきます)</b>: Trong tình huống hẹn gặp, người Nhật nói <i><ruby>行<rt>い</rt></ruby>きます</i> (đi về phía đối phương) để báo \"tôi ra/đến ngay\".</li></ul>"
        },
        {
          "id": "k10-m2-21",
          "speakerId": "miller",
          "speakerBadge": "ミラー",
          "speakerColor": "amber",
          "voice": "ja-JP-TakumiNeural",
          "emotion": "statement",
          "jp": "はい。",
          "rawJp": "はい。",
          "vi": "Vâng ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            48.87,
            49.52
          ],
          "explanation": "<ul><li><b>はい</b>: Đáp xác nhận chờ ở điểm hẹn.</li></ul>"
        }
      ]
    },
    {
      "id": "kaiwa-10-m3",
      "mondaiNum": 3,
      "trackNum": 38,
      "tabLabel": "問題 3",
      "tabSub": "2 đoạn · Nghe ○/×",
      "sceneType": "mondai-dialogue",
      "disableRoleplay": false,
      "titleJp": "<ruby>第<rt>だい</rt></ruby>10<ruby>課<rt>か</rt></ruby> <ruby>問題<rt>もんだい</rt></ruby>3<ruby>番<rt>ばん</rt></ruby>",
      "titleVi": "Mondai 3: Nghe hiểu vị trí hiện tại của người & gia đình",
      "subtitleVi": "Chuyển thể 100% từ CD Sơ cấp I · Track 38",
      "context": "Nghe 2 đoạn hội thoại ngắn hỏi thăm sự có mặt của bé Teresa và gia đình anh Gupta để xác định câu nhận định Đúng (○) hay Sai (×).",
      "audioSrc": "audio/kaiwa/mondai_10_3.mp3",
      "audioDuration": 43.18,
      "characters": [
        {
          "id": "narrator",
          "badgeJp": "ナレーション",
          "fullNameJp": "ナレーション",
          "roleVi": "Người dẫn & câu kiểm chứng",
          "color": "purple",
          "gender": "female",
          "pitch": 1,
          "rate": 0.96,
          "voice": "ja-JP-NanamiNeural",
          "speechGenVoice": "Nanami",
          "voiceName": "Nanami (Nữ chuẩn Tokyo)"
        },
        {
          "id": "girl",
          "badgeJp": "女の子",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>子<rt>こ</rt></ruby>",
          "roleVi": "Bạn nhỏ hàng xóm",
          "color": "emerald",
          "gender": "female",
          "pitch": 1.08,
          "rate": 0.97,
          "voice": "ja-JP-MayuNeural",
          "speechGenVoice": "Mayu",
          "voiceName": "Mayu (Nữ trẻ trung)"
        },
        {
          "id": "woman",
          "badgeJp": "女の人",
          "fullNameJp": "<ruby>女<rt>おんな</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>",
          "roleVi": "Nhân vật nữ",
          "color": "rose",
          "gender": "female",
          "pitch": 1.02,
          "rate": 0.96,
          "voice": "ja-JP-AoiNeural",
          "speechGenVoice": "Aoi",
          "voiceName": "Aoi (Nữ sáng rõ)"
        },
        {
          "id": "gupta",
          "badgeJp": "グプタ",
          "fullNameJp": "グプタ",
          "roleVi": "Anh Gupta (nhân viên người Ấn Độ)",
          "color": "amber",
          "gender": "male",
          "pitch": 1.03,
          "rate": 0.96,
          "voice": "ja-JP-KeitaNeural",
          "speechGenVoice": "Keita",
          "voiceName": "Keita (Nam chuẩn Tokyo)"
        }
      ],
      "dialogue": [
        {
          "id": "k10-m3-1",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "3<ruby>番<rt>ばん</rt></ruby>。",
          "rawJp": "3番。",
          "vi": "Bài luyện nghe số 3.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            0.39,
            1.16
          ],
          "explanation": "<ul><li><b>3<ruby>番<rt>ばん</rt></ruby> (さんばん)</b>: Hiệu lệnh chuyển sang phần bài tập nghe số 3.</li></ul>",
          "segmentTitle": "Mở đầu",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m3-2",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "1。",
          "rawJp": "1。",
          "vi": "Đoạn 1.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            2.16,
            2.69
          ],
          "explanation": "<ul><li><b>1 (いち)</b>: Báo hiệu bắt đầu đoạn hội thoại số 1.</li></ul>",
          "segmentTitle": "Đoạn 1",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m3-3",
          "speakerId": "girl",
          "speakerBadge": "女の子",
          "speakerColor": "emerald",
          "voice": "ja-JP-MayuNeural",
          "emotion": "question",
          "jp": "こんにちは。テレーザちゃんはいますか。",
          "rawJp": "こんにちは。テレーザちゃんはいますか。",
          "vi": "Cháu chào cô ạ. Có bé Teresa ở nhà không ạ?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.62,
            0.85
          ],
          "time": [
            7.27,
            9.62
          ],
          "explanation": "<ul><li><b>こんにちは</b>: Lời chào ban ngày lịch sự.</li><li><b>テレーザちゃん</b>: Hậu tố <b>ちゃん</b> dùng gọi thân mật trẻ nhỏ.</li><li><b>いますか</b>: Hỏi có mặt ở đây không.</li></ul>"
        },
        {
          "id": "k10-m3-4",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "いいえ、テレーザは<ruby>公園<rt>こうえん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きましたよ。",
          "rawJp": "いいえ、テレーザは公園へ行きましたよ。",
          "vi": "Không, bé Teresa đi ra công viên rồi cháu ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.59,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.51,
            0.48,
            0.35
          ],
          "time": [
            10.46,
            13.09
          ],
          "explanation": "<ul><li><b>テレーザは</b>: Người mẹ gọi tên con gái mình không kèm hậu tố <i>ちゃん</i>.</li><li><b><ruby>公園<rt>こうえん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きましたよ (こうえんへいきましたよ)</b>: Đã đi đến công viên rồi (thông báo địa điểm hiện tại qua hành động vừa đi).</li></ul>"
        },
        {
          "id": "k10-m3-5",
          "speakerId": "girl",
          "speakerBadge": "女の子",
          "speakerColor": "emerald",
          "voice": "ja-JP-MayuNeural",
          "emotion": "statement",
          "jp": "そうですか。",
          "rawJp": "そうですか。",
          "vi": "Vậy ạ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            13.52,
            14.39
          ],
          "explanation": "<ul><li><b>そうですか</b>: Đáp lịch sự sau khi nhận được thông tin.</li></ul>"
        },
        {
          "id": "k10-m3-6",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "テレーザちゃんは<ruby>公園<rt>こうえん</rt></ruby>にいます。",
          "rawJp": "テレーザちゃんは公園にいます。",
          "vi": "Bé Teresa đang ở công viên.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.48,
            0.35
          ],
          "time": [
            17.16,
            19.37
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: ○ (Đúng)</b> — Mẹ bé nói <i>「<ruby>公園<rt>こうえん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きましたよ」</i> (đã đi ra công viên rồi), nên suy ra hiện tại bé Teresa đang ở công viên (<i><ruby>公園<rt>こうえん</rt></ruby>にいます</i>).</li><li><b>Liên kết ý</b>: <i>～へ<ruby>行<rt>い</rt></ruby>きました</i> (vừa đi tới đâu) đồng nghĩa hiện giờ đang có mặt tại nơi đó (<i>～にいます</i>).</li></ul>",
          "verifyAnswer": "○"
        },
        {
          "id": "k10-m3-7",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "2。",
          "rawJp": "2。",
          "vi": "Đoạn 2.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.48,
            0.35
          ],
          "time": [
            21.08,
            21.85
          ],
          "explanation": "<ul><li><b>2 (に)</b>: Báo hiệu bắt đầu đoạn hội thoại số 2.</li></ul>",
          "segmentTitle": "Đoạn 2",
          "isMetaPrompt": true
        },
        {
          "id": "k10-m3-8",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-AoiNeural",
          "emotion": "question",
          "jp": "グプタさん、お<ruby>国<rt>くに</rt></ruby>はどちらですか。",
          "rawJp": "グプタさん、お国はどちらですか。",
          "vi": "Anh Gupta, đất nước của anh ở đâu vậy?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.56,
            0.53,
            0.53,
            0.55,
            0.57,
            0.57,
            0.54,
            0.49,
            0.62,
            0.85
          ],
          "time": [
            22.96,
            25.34
          ],
          "explanation": "<ul><li><b>お<ruby>国<rt>くに</rt></ruby>はどちらですか (おくにはどちらですか)</b>: Hỏi quốc tịch/quê hương một cách lịch sự (<i>どちら</i> lịch sự hơn <i>どこ</i>).</li></ul>"
        },
        {
          "id": "k10-m3-9",
          "speakerId": "gupta",
          "speakerBadge": "グプタ",
          "speakerColor": "amber",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "インドです。",
          "rawJp": "インドです。",
          "vi": "Tôi đến từ Ấn Độ.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            25.34,
            26.32
          ],
          "explanation": "<ul><li><b>インドです</b>: Nước Ấn Độ (viết bằng Katakana).</li></ul>"
        },
        {
          "id": "k10-m3-10",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-AoiNeural",
          "emotion": "question",
          "jp": "そうですか。<ruby>家族<rt>かぞく</rt></ruby>と<ruby>一緒に<rt>いっしょに</rt></ruby><ruby>日本<rt>にほん</rt></ruby>へ<ruby>来<rt>き</rt></ruby>ましたか。",
          "rawJp": "そうですか。家族と一緒に日本へ来ましたか。",
          "vi": "Vậy à. Anh đã đến Nhật Bản cùng với gia đình phải không?",
          "endPitch": "up",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.62,
            0.85
          ],
          "time": [
            26.54,
            30.06
          ],
          "explanation": "<ul><li><b><ruby>家族<rt>かぞく</rt></ruby>と<ruby>一緒に<rt>いっしょに</rt></ruby> (かぞくといっしょに)</b>: Cùng với gia đình.</li></ul>"
        },
        {
          "id": "k10-m3-11",
          "speakerId": "gupta",
          "speakerBadge": "グプタ",
          "speakerColor": "amber",
          "voice": "ja-JP-KeitaNeural",
          "emotion": "statement",
          "jp": "いいえ、<ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>で<ruby>来<rt>き</rt></ruby>ました。<ruby>家族<rt>かぞく</rt></ruby>は<ruby>国<rt>くに</rt></ruby>にいます。",
          "rawJp": "いいえ、一人で来ました。家族は国にいます。",
          "vi": "Không, tôi đến một mình thôi. Gia đình tôi vẫn đang ở quê nhà.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.57,
            0.59,
            0.59,
            0.56,
            0.52,
            0.49,
            0.49,
            0.51,
            0.54,
            0.48,
            0.35
          ],
          "time": [
            30.4,
            34
          ],
          "explanation": "<ul><li><b><ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>で<ruby>来<rt>き</rt></ruby>ました (ひとりできました)</b>: Đến một mình.</li><li><b><ruby>家族<rt>かぞく</rt></ruby>は<ruby>国<rt>くに</rt></ruby>にいます</b>: Gia đình hiện đang ở đất nước (quê hương), dùng <b>います</b> cho người.</li></ul>"
        },
        {
          "id": "k10-m3-12",
          "speakerId": "woman",
          "speakerBadge": "女の人",
          "speakerColor": "rose",
          "voice": "ja-JP-AoiNeural",
          "emotion": "statement",
          "jp": "そうですか。",
          "rawJp": "そうですか。",
          "vi": "Ra vậy à.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.6,
            0.48,
            0.35
          ],
          "time": [
            34.5,
            35.31
          ],
          "explanation": "<ul><li><b>そうですか</b>: Tiếp nhận thông tin từ đối phương.</li></ul>"
        },
        {
          "id": "k10-m3-13",
          "speakerId": "narrator",
          "speakerBadge": "ナレーション",
          "speakerColor": "purple",
          "voice": "ja-JP-NanamiNeural",
          "emotion": "statement",
          "jp": "グプタさんは<ruby>家族<rt>かぞく</rt></ruby>と<ruby>日本<rt>にほん</rt></ruby>へ<ruby>来<rt>き</rt></ruby>ました。",
          "rawJp": "グプタさんは家族と日本へ来ました。",
          "vi": "Anh Gupta đã đến Nhật Bản cùng với gia đình.",
          "endPitch": "down",
          "pitchCurve": [
            0.32,
            0.68,
            0.64,
            0.61,
            0.57,
            0.54,
            0.54,
            0.56,
            0.58,
            0.58,
            0.55,
            0.51,
            0.48,
            0.48,
            0.48,
            0.35
          ],
          "time": [
            35.31,
            40.64
          ],
          "explanation": "<ul><li><b>Đáp án nghe kiểm chứng: × (Sai)</b> — Trong hội thoại, anh Gupta phủ định và nói rõ <i>「いいえ、<ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>で<ruby>来<rt>き</rt></ruby>ました。<ruby>家族<rt>かぞく</rt></ruby>は<ruby>国<rt>くに</rt></ruby>にいます」</i> (tôi đến một mình, gia đình vẫn ở nước tôi), trái với câu <i><ruby>家族<rt>かぞく</rt></ruby>と<ruby>来<rt>き</rt></ruby>ました</i>.</li><li><b>Phân biệt</b>: <i><ruby>家族<rt>かぞく</rt></ruby>と</i> (cùng gia đình) >< <i><ruby>一<rt>いち</rt></ruby><ruby>人<rt>ひと</rt></ruby>で</i> (một mình).</li></ul>",
          "verifyAnswer": "×"
        }
      ]
    }
  ]
};

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = kaiwa_mondai_1_10;
  }
  if (root) {
    root.KAIWA_MONDAI_DATA = Object.assign(root.KAIWA_MONDAI_DATA || {}, kaiwa_mondai_1_10);
    root.kaiwa_mondai_1_10 = kaiwa_mondai_1_10;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

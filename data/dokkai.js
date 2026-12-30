// Mỗi bài có ba đoạn. Giữ mã cũ cho đoạn vận dụng để bảo toàn tiến độ.
const dokkaiData = [
  {
    "id": "dokkai-1",
    "lessonId": "bai-1",
    "title": "Bài Đọc Hiểu - Bài 1 Minna",
    "subTitle": "Thẻ tự giới thiệu bản thân tại lớp học / công ty (Self-introduction card)",
    "description": "Học viên đọc thông tin trên thẻ giới thiệu của một cá nhân để nắm bắt các thông tin cơ bản như tên, quốc tịch, nghề nghiệp và tuổi.",
    "passage": "<ruby>初<rt>はじ</rt></ruby>めまして。\n<ruby>私<rt>わたし</rt></ruby>は ワンです。<ruby>中国<rt>ちゅうごく</rt></ruby>から <ruby>来<rt>き</rt></ruby>ました。\n<ruby>私<rt>わたし</rt></ruby>は <ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby>の <ruby>学生<rt>がくせい</rt></ruby>です。<ruby>医者<rt>いしゃ</rt></ruby>じゃありません。\n２０<ruby>歳<rt>さい</rt></ruby>です。グプタさんも <ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby>の <ruby>学生<rt>がくせい</rt></ruby>です。インド<ruby>人<rt>じん</rt></ruby>です。２５<ruby>歳<rt>さい</rt></ruby>です。\nどうぞ よろしく お<ruby>願<rt>ねが</rt></ruby>いします。",
    "questions": [
      {
        "id": "dk1-1",
        "question": "ワンさんは どこから <ruby>来<rt>き</rt></ruby>ましたか。",
        "options": [
          "<ruby>中国<rt>ちゅうごく</rt></ruby>",
          "アメリカ",
          "<ruby>日本<rt>にほん</rt></ruby>",
          "イギリス"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Quốc tịch]\n• Dịch nghĩa: Bạn Wang đến từ đâu?\n• Quy tắc & Loại trừ: Trong bài viết rõ 「中国から 来ました」. Các phương án 「日本」, 「アメリカ」, 「イギリス」 không có trong bài."
      },
      {
        "id": "dk1-2",
        "question": "ワンさんは <ruby>何歳<rt>なんさい</rt></ruby>ですか。",
        "options": [
          "２２<ruby>歳<rt>さい</rt></ruby>",
          "２１<ruby>歳<rt>さい</rt></ruby>",
          "２０<ruby>歳<rt>さい</rt></ruby>",
          "１９<ruby>歳<rt>さい</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Tuổi tác]\n• Dịch nghĩa: Bạn Wang bao nhiêu tuổi?\n• Quy tắc & Loại trừ: Bài đọc ghi 「２０歳です」. Các con số khác là phương án nhiễu."
      },
      {
        "id": "dk1-3",
        "question": "ワンさんは <ruby>医者<rt>いしゃ</rt></ruby>ですか。",
        "options": [
          "はい、そうです",
          "いいえ、<ruby>医者<rt>いしゃ</rt></ruby>じゃありません",
          "はい、<ruby>医者<rt>いしゃ</rt></ruby>です",
          "はい、<ruby>学生<rt>がくせい</rt></ruby>です"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Bẫy phủ định | Độ khó: Trung bình | Trọng tâm: Xác nhận nghề nghiệp]\n• Dịch nghĩa: Bạn Wang có phải là bác sĩ không?\n• Quy tắc & Loại trừ: Bài đọc ghi 「医者じゃありません」 (Không phải bác sĩ). Do đó đáp án đúng là 「いいえ、医者じゃありません」. Các câu trả lời 「はい」 đều sai về mặt logic thông tin."
      },
      {
        "id": "dk1-4",
        "question": "ワンさんと グプタさんについて、どれが <ruby>正<rt>ただ</rt></ruby>しいですか。",
        "options": [
          "ワンさんは <ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby>の <ruby>学生<rt>がくせい</rt></ruby>です",
          "ワンさんは <ruby>銀行員<rt>ぎんこういん</rt></ruby>です",
          "ワンさんは <ruby>先生<rt>せんせい</rt></ruby>です",
          "ワンさんは <ruby>日本<rt>にほん</rt></ruby><ruby>人<rt>じん</rt></ruby>です"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định đúng sai | Độ khó: Trung bình | Trọng tâm: Tổng hợp thông tin]\n• Dịch nghĩa: Câu nào sau đây là đúng?\n• Quy tắc & Loại trừ: Bài đọc xác nhận 「富士大学の 学生です」. Các câu khác sai vì Wang là người Trung Quốc, không phải giáo viên hay nhân viên ngân hàng."
      },
      {
        "id": "dk1-5",
        "question": "ワンさんの <ruby>大学<rt>だいがく</rt></ruby>は どこですか。",
        "options": [
          "さくら<ruby>大学<rt>だいがく</rt></ruby>",
          "AKC<ruby>研究所<rt>けんきゅうじょ</rt></ruby>",
          "IMC<ruby>会社<rt>かいしゃ</rt></ruby>",
          "<ruby>富士<rt>ふじ</rt></ruby><ruby>大学<rt>だいがく</rt></ruby>"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Tên tổ chức]\n• Dịch nghĩa: Trường đại học của Wang là trường nào?\n• Quy tắc & Loại trừ: Bài đọc nêu rõ 「富士大学」. 「さくら大学」 là tên giả định khác, 「IMC」 và 「AKC」 là tên công ty/viện nghiên cứu."
      }
    ],
    "translation": "Rất vui được gặp bạn.\nTôi là Wang. Tôi đến từ Trung Quốc.\nTôi là sinh viên của trường đại học Fuji. Tôi không phải là bác sĩ.\nTôi 20 tuổi. Anh Gupta cũng là sinh viên của trường đại học Fuji. Anh ấy là người Ấn Độ, 25 tuổi.\nRất mong nhận được sự giúp đỡ của bạn.",
    "intro": {
      "id": "dokkai-1-start",
      "lessonId": "bai-1",
      "title": "Đọc hiểu · Bài 1 · Cơ bản",
      "subTitle": "Bạn mới trong lớp",
      "passage": "わたしは リンです。ベトナムじんです。さくらだいがくの がくせいです。１９さいです。",
      "questions": [
        {
          "id": "dk1-start-1",
          "question": "リンさんは どこの ひとですか。",
          "options": [
            "にほん",
            "タイ",
            "インド",
            "ベトナム"
          ],
          "correctIdx": 3,
          "explanation": "ベトナムじん nghĩa là người Việt Nam."
        },
        {
          "id": "dk1-start-2",
          "question": "リンさんは なんさいですか。",
          "options": [
            "１８さい",
            "１９さい",
            "２０さい",
            "２１さい"
          ],
          "correctIdx": 1,
          "explanation": "Câu cuối cho biết Linh 19 tuổi."
        }
      ],
      "translation": "Tôi là Linh. Tôi là người Việt Nam, là sinh viên Đại học Sakura. Tôi 19 tuổi."
    },
    "challenge": {
      "id": "dokkai-1-plus",
      "lessonId": "bai-1",
      "title": "Đọc hiểu · Bài 1 · Nâng cao",
      "subTitle": "Ba tấm thẻ ở buổi giao lưu",
      "passage": "はじめまして。わたしは マイです。ベトナムじんです。はなだいがくの がくせいです。２０さいです。あの ひとは キムさんです。かんこくじんです。キムさんも はなだいがくの がくせいです。２１さいです。こちらは もりさんです。にほんじんです。はなだいがくの せんせいです。３５さいです。",
      "questions": [
        {
          "id": "dk1-plus-1",
          "question": "がくせいは だれと だれですか。",
          "options": [
            "キムさんと もりさん",
            "マイさんと キムさん",
            "もりさんと マイさん",
            "キムさんと キムさんの せんせい"
          ],
          "correctIdx": 1,
          "explanation": "Mai là sinh viên. Chữ も ở phần giới thiệu Kim cho biết Kim cũng là sinh viên."
        },
        {
          "id": "dk1-plus-2",
          "question": "はなだいがくの せんせいは どこの ひとですか。",
          "options": [
            "にほん",
            "かんこく",
            "ちゅうごく",
            "ベトナム"
          ],
          "correctIdx": 0,
          "explanation": "Xác định người dạy học là Mori rồi tìm quốc tịch của thầy."
        },
        {
          "id": "dk1-plus-3",
          "question": "２０さいの がくせいは どこの ひとですか。",
          "options": [
            "タイ",
            "ベトナム",
            "かんこく",
            "にほん"
          ],
          "correctIdx": 1,
          "explanation": "Sinh viên 20 tuổi là Mai, người Việt Nam."
        },
        {
          "id": "dk1-plus-4",
          "question": "キムさんは なんさいですか。",
          "options": [
            "３５さい",
            "２５さい",
            "２０さい",
            "２１さい"
          ],
          "correctIdx": 3,
          "explanation": "Sau khi giới thiệu Kim là sinh viên, Mai nói bạn ấy 21 tuổi."
        },
        {
          "id": "dk1-plus-5",
          "question": "３にんの だいがくは どこですか。",
          "options": [
            "みんな はなだいがくです",
            "キムさんだけ はなだいがくです",
            "マイさんだけ はなだいがくです",
            "もりさんだけ はなだいがくです"
          ],
          "correctIdx": 0,
          "explanation": "Mai và Kim học ở Đại học Hana, còn Mori giảng dạy tại đó."
        }
      ],
      "translation": "Xin chào, tôi là Mai, người Việt Nam, sinh viên Đại học Hana, 20 tuổi. Người kia là Kim, người Hàn Quốc. Kim cũng là sinh viên Đại học Hana, 21 tuổi. Còn đây là thầy Mori, người Nhật, giảng viên Đại học Hana, 35 tuổi."
    }
  },
  {
    "id": "dokkai-2",
    "lessonId": "bai-2",
    "title": "Bài Đọc Hiểu - Bài 2 Minna",
    "subTitle": "Nhãn ghi chú đồ dùng cá nhân trên bàn làm việc (Desk item memo/tag)",
    "description": "Đọc đoạn văn ngắn về các đồ vật trên bàn làm việc và trả lời câu hỏi.",
    "passage": "これは <ruby>私<rt>わたし</rt></ruby>の <ruby>机<rt>つくえ</rt></ruby>です。この <ruby>本<rt>ほん</rt></ruby>と この <ruby>鉛筆<rt>えんぴつ</rt></ruby>は <ruby>私<rt>わたし</rt></ruby>の <ruby>物<rt>もの</rt></ruby>です。その <ruby>英語<rt>えいご</rt></ruby>の <ruby>辞書<rt>じしょ</rt></ruby>は <ruby>田中<rt>たなか</rt></ruby>さんの <ruby>辞書<rt>じしょ</rt></ruby>です。あの <ruby>鞄<rt>かばん</rt></ruby>は <ruby>佐藤<rt>さとう</rt></ruby>さんの <ruby>鞄<rt>かばん</rt></ruby>です。それは <ruby>自動車<rt>じどうしゃ</rt></ruby>の <ruby>雑誌<rt>ざっし</rt></ruby>です。<ruby>私<rt>わたし</rt></ruby>の <ruby>雑誌<rt>ざっし</rt></ruby>じゃありません。この <ruby>鍵<rt>かぎ</rt></ruby>も <ruby>私<rt>わたし</rt></ruby>の <ruby>物<rt>もの</rt></ruby>です。",
    "questions": [
      {
        "id": "dk2-1",
        "question": "<ruby>田中<rt>たなか</rt></ruby>さんの <ruby>辞書<rt>じしょ</rt></ruby>は <ruby>何<rt>なん</rt></ruby>の <ruby>辞書<rt>じしょ</rt></ruby>ですか。",
        "options": [
          "<ruby>自動車<rt>じどうしゃ</rt></ruby>の <ruby>辞書<rt>じしょ</rt></ruby>です",
          "カメラの <ruby>辞書<rt>じしょ</rt></ruby>です",
          "<ruby>日本語<rt>にほんご</rt></ruby>の <ruby>辞書<rt>じしょ</rt></ruby>です",
          "<ruby>英語<rt>えいご</rt></ruby>の <ruby>辞書<rt>じしょ</rt></ruby>です"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Nội dung đồ vật]\n• Dịch nghĩa: Từ điển của anh Tanaka là từ điển gì?\n• Quy tắc & Loại trừ: Đoạn văn ghi rõ 「その英語の辞書は田中さんの辞書です」, nên đó là từ điển tiếng Anh."
      },
      {
        "id": "dk2-2",
        "question": "<ruby>佐藤<rt>さとう</rt></ruby>さんの <ruby>物<rt>もの</rt></ruby>は <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "<ruby>本<rt>ほん</rt></ruby>です",
          "<ruby>鞄<rt>かばん</rt></ruby>です",
          "<ruby>鍵<rt>かぎ</rt></ruby>です",
          "<ruby>辞書<rt>じしょ</rt></ruby>です"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Xác định chủ sở hữu]\n• Dịch nghĩa: Đồ của chị Sato là cái gì?\n• Quy tắc & Loại trừ: Bài viết 「あの鞄は佐藤さんの鞄です」, nên đồ của chị Sato là cái cặp."
      },
      {
        "id": "dk2-3",
        "question": "その <ruby>自動車<rt>じどうしゃ</rt></ruby>の <ruby>雑誌<rt>ざっし</rt></ruby>は <ruby>私<rt>わたし</rt></ruby>の <ruby>雑誌<rt>ざっし</rt></ruby>ですか。",
        "options": [
          "<ruby>佐藤<rt>さとう</rt></ruby>さんの <ruby>鞄<rt>かばん</rt></ruby>です",
          "はい、そうです",
          "いいえ、<ruby>私<rt>わたし</rt></ruby>の <ruby>雑誌<rt>ざっし</rt></ruby>じゃありません",
          "はい、<ruby>私<rt>わたし</rt></ruby>の <ruby>雑誌<rt>ざっし</rt></ruby>です"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Bẫy phủ định | Độ khó: Dễ | Trọng tâm: Phủ định sở hữu]\n• Dịch nghĩa: Quyển tạp chí ô tô đó có phải tạp chí của tôi không?\n• Quy tắc & Loại trừ: Bài viết 「私の雑誌じゃありません」 nên đáp án phủ định là chính xác."
      },
      {
        "id": "dk2-4",
        "question": "<ruby>机<rt>つくえ</rt></ruby>と <ruby>鍵<rt>かぎ</rt></ruby>の <ruby>持<rt>も</rt></ruby>ち<ruby>主<rt>ぬし</rt></ruby>について、どれが <ruby>正<rt>ただ</rt></ruby>しいですか。",
        "options": [
          "<ruby>机<rt>つくえ</rt></ruby>と <ruby>鍵<rt>かぎ</rt></ruby>は <ruby>私<rt>わたし</rt></ruby>の <ruby>物<rt>もの</rt></ruby>です",
          "<ruby>本<rt>ほん</rt></ruby>は <ruby>佐藤<rt>さとう</rt></ruby>さんの <ruby>物<rt>もの</rt></ruby>です",
          "<ruby>辞書<rt>じしょ</rt></ruby>は <ruby>私<rt>わたし</rt></ruby>の <ruby>物<rt>もの</rt></ruby>です",
          "<ruby>鞄<rt>かばん</rt></ruby>は <ruby>田中<rt>たなか</rt></ruby>さんの <ruby>物<rt>もの</rt></ruby>です"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Về chủ sở hữu của bàn và chìa khóa, câu nào đúng?\n• Quy tắc & Loại trừ: Bài viết 「これは私の机です」 và 「この鍵も私の物です」, nên câu đầu tiên là đúng."
      },
      {
        "id": "dk2-5",
        "question": "<ruby>私<rt>わたし</rt></ruby>の <ruby>物<rt>もの</rt></ruby>は どれですか。",
        "options": [
          "<ruby>辞書<rt>じしょ</rt></ruby>と <ruby>雑誌<rt>ざっし</rt></ruby>です",
          "<ruby>本<rt>ほん</rt></ruby>と <ruby>鉛筆<rt>えんぴつ</rt></ruby>と <ruby>鍵<rt>かぎ</rt></ruby>です",
          "<ruby>自動車<rt>じどうしゃ</rt></ruby>の <ruby>雑誌<rt>ざっし</rt></ruby>と <ruby>鞄<rt>かばん</rt></ruby>です",
          "<ruby>英語<rt>えいご</rt></ruby>の <ruby>辞書<rt>じしょ</rt></ruby>と <ruby>鞄<rt>かばん</rt></ruby>です"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Tổng hợp | Độ khó: Trung bình | Trọng tâm: Liệt kê đồ vật của tôi]\n• Dịch nghĩa: Đồ của tôi là những thứ nào?\n• Quy tắc & Loại trừ: Bài nêu rõ sách, bút chì và chìa khóa là đồ của tôi."
      }
    ],
    "translation": "Đây là bàn của tôi. Quyển sách này và cây bút chì này là đồ của tôi. Quyển từ điển tiếng Anh đó là từ điển của anh Tanaka. Cái cặp kia là cặp của chị Sato. Đó là tạp chí về ô tô. Không phải tạp chí của tôi. Chìa khóa này cũng là đồ của tôi.",
    "intro": {
      "id": "dokkai-2-start",
      "lessonId": "bai-2",
      "title": "Đọc hiểu · Bài 2 · Cơ bản",
      "subTitle": "Chiếc túi của ai",
      "passage": "これは わたしの かばんです。その かさは ミラさんのです。あの カメラも ミラさんのです。",
      "questions": [
        {
          "id": "dk2-start-1",
          "question": "これは なんですか。",
          "options": [
            "かさ",
            "かばん",
            "ほん",
            "カメラ"
          ],
          "correctIdx": 1,
          "explanation": "これ chỉ chiếc túi ở gần người nói."
        },
        {
          "id": "dk2-start-2",
          "question": "その かさは だれのですか。",
          "options": [
            "ミラさん",
            "わたし",
            "ともだち",
            "せんせい"
          ],
          "correctIdx": 0,
          "explanation": "ミラさんの là của Mira."
        }
      ],
      "translation": "Đây là túi của tôi. Chiếc ô đó là của Mira. Máy ảnh kia cũng là của Mira."
    },
    "challenge": {
      "id": "dokkai-2-plus",
      "lessonId": "bai-2",
      "title": "Đọc hiểu · Bài 2 · Nâng cao",
      "subTitle": "Hai chiếc cặp giống nhau",
      "passage": "Ａ「すみません。これは だれの かばんですか。」Ｂ「それは わたしのです。」Ａ「この ノートも あなたのですか。」Ｂ「いいえ、ちがいます。わたしの ノートは これです。それは リーさんのです。」Ａ「じゃ、あれは リーさんの かばんですか。」Ｂ「はい、そうです。あの かばんも この かばんも にほんのです。」",
      "questions": [
        {
          "id": "dk2-plus-1",
          "question": "Ａさんの「この ノート」は だれのですか。",
          "options": [
            "Ａさんのです",
            "リーさんのです",
            "わかりません",
            "Ｂさんのです"
          ],
          "correctIdx": 1,
          "explanation": "Quyển ở gần A là それ trong lời B. B nói đó là vở của Lee."
        },
        {
          "id": "dk2-plus-2",
          "question": "にほんの かばんは どれですか。",
          "options": [
            "Ａさんのと Ｂさんの",
            "Ｂさんのと リーさんの",
            "リーさんの かばんだけ",
            "Ｂさんの かばんだけ"
          ],
          "correctIdx": 1,
          "explanation": "Hai chữ も nối hai chiếc cặp có cùng xuất xứ Nhật."
        },
        {
          "id": "dk2-plus-3",
          "question": "Ａさんの さいしょの「これ」は なんですか。",
          "options": [
            "リーさんの かばん",
            "Ｂさんの かばん",
            "Ｂさんの ノート",
            "リーさんの ノート"
          ],
          "correctIdx": 1,
          "explanation": "Khi A hỏi về chiếc cặp ở gần mình, B nhận đó là cặp của mình."
        },
        {
          "id": "dk2-plus-4",
          "question": "Ｂさんの「わたしの ノートは これです」の「これ」は だれのですか。",
          "options": [
            "Ｂさんのです",
            "Ａさんのです",
            "せんせいのです",
            "リーさんのです"
          ],
          "correctIdx": 0,
          "explanation": "Người nói là B nên わたし chỉ B. Quyển đang ở gần B thuộc về B."
        },
        {
          "id": "dk2-plus-5",
          "question": "Ａさんの「あれ」は なんですか。",
          "options": [
            "リーさんの かばん",
            "Ｂさんの ノート",
            "リーさんの ノート",
            "Ｂさんの かばん"
          ],
          "correctIdx": 0,
          "explanation": "B xác nhận chiếc cặp ở xa cả hai người là của Lee."
        }
      ],
      "translation": "A hỏi chiếc cặp này của ai. B nói nó là của mình. A hỏi quyển vở này có phải cũng của B không. B đáp vở của mình là quyển ở đây, còn quyển kia của Lee. A hỏi vậy chiếc cặp đằng kia của Lee phải không. B xác nhận và nói cả hai cặp đều là hàng Nhật."
    }
  },
  {
    "id": "dokkai-3",
    "lessonId": "bai-3",
    "title": "Bài Đọc Hiểu - Bài 3 Minna",
    "subTitle": "Sơ đồ tầng trung tâm thương mại / tòa nhà (Department store floor directory)",
    "description": "Đọc sơ đồ tầng của một tòa nhà để xác định vị trí các phòng ban và dịch vụ.",
    "passage": "ここは <ruby>研修<rt>けんしゅう</rt></ruby>センターです。<ruby>受付<rt>うけつけ</rt></ruby>と ロビーは <ruby>一<rt>いち</rt></ruby><ruby>階<rt>かい</rt></ruby>です。<ruby>食堂<rt>しょくどう</rt></ruby>は <ruby>地下<rt>ちか</rt></ruby>です。<ruby>会議室<rt>かいぎしつ</rt></ruby>は <ruby>二<rt>に</rt></ruby><ruby>階<rt>かい</rt></ruby>です。<ruby>事務所<rt>じむしょ</rt></ruby>と <ruby>教室<rt>きょうしつ</rt></ruby>は <ruby>三<rt>さん</rt></ruby><ruby>階<rt>かい</rt></ruby>です。<ruby>部屋<rt>へや</rt></ruby>は <ruby>四<rt>よん</rt></ruby><ruby>階<rt>かい</rt></ruby>です。<ruby>電話<rt>でんわ</rt></ruby>は <ruby>受付<rt>うけつけ</rt></ruby>の <ruby>横<rt>よこ</rt></ruby>です。お<ruby>手洗<rt>てあらい</rt></ruby>いは <ruby>階段<rt>かいだん</rt></ruby>の あちらです。",
    "questions": [
      {
        "id": "dk3-1",
        "question": "<ruby>食堂<rt>しょくどう</rt></ruby>は どこですか。",
        "options": [
          "<ruby>一<rt>いち</rt></ruby><ruby>階<rt>かい</rt></ruby>です",
          "<ruby>二<rt>に</rt></ruby><ruby>階<rt>かい</rt></ruby>です",
          "<ruby>三<rt>さん</rt></ruby><ruby>階<rt>かい</rt></ruby>です",
          "<ruby>地下<rt>ちか</rt></ruby>です"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Vị trí]\n• Dịch nghĩa: Nhà ăn ở đâu? - Ở tầng hầm.\n• Quy tắc & Loại trừ: Dựa vào câu 「食堂は地下です」 trong bài đọc."
      },
      {
        "id": "dk3-2",
        "question": "<ruby>会議室<rt>かいぎしつ</rt></ruby>は <ruby>何<rt>なん</rt></ruby><ruby>階<rt>かい</rt></ruby>ですか。",
        "options": [
          "<ruby>地下<rt>ちか</rt></ruby>です",
          "<ruby>一<rt>いち</rt></ruby><ruby>階<rt>かい</rt></ruby>です",
          "<ruby>二<rt>に</rt></ruby><ruby>階<rt>かい</rt></ruby>です",
          "<ruby>三<rt>さん</rt></ruby><ruby>階<rt>かい</rt></ruby>です"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Vị trí]\n• Dịch nghĩa: Phòng họp ở tầng mấy? - Ở tầng 2.\n• Quy tắc & Loại trừ: Dựa vào câu 「会議室は二階です」 trong bài đọc."
      },
      {
        "id": "dk3-3",
        "question": "<ruby>電話<rt>でんわ</rt></ruby>は どこですか。",
        "options": [
          "<ruby>会議室<rt>かいぎしつ</rt></ruby>の<ruby>横<rt>よこ</rt></ruby>です",
          "<ruby>受付<rt>うけつけ</rt></ruby>の<ruby>横<rt>よこ</rt></ruby>です",
          "<ruby>事務所<rt>じむしょ</rt></ruby>の<ruby>横<rt>よこ</rt></ruby>です",
          "<ruby>食堂<rt>しょくどう</rt></ruby>の<ruby>横<rt>よこ</rt></ruby>です"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Vị trí]\n• Dịch nghĩa: Điện thoại ở đâu? - Ở bên cạnh quầy tiếp tân.\n• Quy tắc & Loại trừ: Dựa vào câu 「電話は受付の横です」 trong bài đọc."
      },
      {
        "id": "dk3-4",
        "question": "この <ruby>建物<rt>たてもの</rt></ruby>の <ruby>階<rt>かい</rt></ruby>について、どれが <ruby>正<rt>ただ</rt></ruby>しいですか。",
        "options": [
          "<ruby>事務所<rt>じむしょ</rt></ruby>は<ruby>一<rt>いち</rt></ruby><ruby>階<rt>かい</rt></ruby>です",
          "<ruby>受付<rt>うけつけ</rt></ruby>は<ruby>三<rt>さん</rt></ruby><ruby>階<rt>かい</rt></ruby>です",
          "<ruby>事務所<rt>じむしょ</rt></ruby>は<ruby>三<rt>さん</rt></ruby><ruby>階<rt>かい</rt></ruby>です",
          "<ruby>食堂<rt>しょくどう</rt></ruby>は<ruby>二<rt>に</rt></ruby><ruby>階<rt>かい</rt></ruby>です"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Đối chiếu thông tin]\n• Dịch nghĩa: Câu nào đúng? - Văn phòng ở tầng 3.\n• Quy tắc & Loại trừ: Đối chiếu với bài đọc, chỉ có 「事務所は三階です」 là thông tin chính xác."
      },
      {
        "id": "dk3-5",
        "question": "この<ruby>建物<rt>たてもの</rt></ruby>は <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "<ruby>研修センター<rt>けんしゅうセンター</rt></ruby>です",
          "<ruby>店<rt>みせ</rt></ruby>です",
          "<ruby>会社<rt>かいしゃ</rt></ruby>です",
          "<ruby>家<rt>いえ</rt></ruby>です"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Nội dung chính]\n• Dịch nghĩa: Tòa nhà này là gì? - Là trung tâm thực tập.\n• Quy tắc & Loại trừ: Dựa vào câu đầu tiên 「ここは研修センターです」."
      }
    ],
    "translation": "Đây là trung tâm thực tập. Quầy tiếp tân và sảnh ở tầng 1. Nhà ăn ở dưới tầng hầm. Phòng họp ở tầng 2. Văn phòng và phòng học ở tầng 3. Các phòng ở tầng 4. Điện thoại ở bên cạnh quầy tiếp tân. Nhà vệ sinh ở phía đằng kia gần cầu thang.",
    "intro": {
      "id": "dokkai-3-start",
      "lessonId": "bai-3",
      "title": "Đọc hiểu · Bài 3 · Cơ bản",
      "subTitle": "Trong tòa nhà",
      "passage": "ここは うけつけです。しょくどうは にかいです。おてあらいも にかいです。じむしょは さんがいです。",
      "questions": [
        {
          "id": "dk3-start-1",
          "question": "ここは どこですか。",
          "options": [
            "おてあらい",
            "うけつけ",
            "じむしょ",
            "しょくどう"
          ],
          "correctIdx": 1,
          "explanation": "ここ chỉ nơi người nói đang đứng."
        },
        {
          "id": "dk3-start-2",
          "question": "じむしょは なんがいですか。",
          "options": [
            "にかい",
            "さんがい",
            "よんかい",
            "いっかい"
          ],
          "correctIdx": 1,
          "explanation": "Câu cuối nêu tầng của văn phòng."
        }
      ],
      "translation": "Đây là quầy lễ tân. Nhà ăn và nhà vệ sinh đều ở tầng hai. Văn phòng ở tầng ba."
    },
    "challenge": {
      "id": "dokkai-3-plus",
      "lessonId": "bai-3",
      "title": "Đọc hiểu · Bài 3 · Nâng cao",
      "subTitle": "Tìm quầy bán giày",
      "passage": "ここは みどりデパートです。うけつけは １かいです。くつうりばは ２かいです。おとこの ひとの くつは こちらです。おんなの ひとの くつは あちらです。こどもの くつは ２かいじゃ ありません。４かいです。４かいの トイレは エレベーターの よこです。レストランは ５かいです。",
      "questions": [
        {
          "id": "dk3-plus-1",
          "question": "おんなの ひとの くつと こどもの くつは なんがいですか。",
          "options": [
            "１かいと ２かい",
            "２かいと ４かい",
            "４かいと ５かい",
            "２かいと ５かい"
          ],
          "correctIdx": 1,
          "explanation": "Giày nữ ở quầy giày thông thường. Giày trẻ em được nói riêng ở tầng bốn."
        },
        {
          "id": "dk3-plus-2",
          "question": "こどもの くつと おなじ かいの トイレは どこですか。",
          "options": [
            "１かい",
            "エレベーターの よこ",
            "うけつけの よこ",
            "レストランの よこ"
          ],
          "correctIdx": 1,
          "explanation": "Tìm tầng bán giày trẻ em rồi tra vị trí nhà vệ sinh ở tầng đó."
        },
        {
          "id": "dk3-plus-3",
          "question": "１かいから ４かいまで、どの じゅんばんですか。",
          "options": [
            "くつうりば、うけつけ、レストラン",
            "うけつけ、こどもの くつ、くつうりば",
            "こどもの くつ、くつうりば、うけつけ",
            "うけつけ、くつうりば、こどもの くつ"
          ],
          "correctIdx": 3,
          "explanation": "Đi từ dưới lên sẽ gặp lễ tân tầng một, quầy giày tầng hai rồi giày trẻ em tầng bốn."
        },
        {
          "id": "dk3-plus-4",
          "question": "「こちら」は なんの うりばですか。",
          "options": [
            "おんなの ひとの くつ",
            "こどもの ふく",
            "こどもの くつ",
            "おとこの ひとの くつ"
          ],
          "correctIdx": 3,
          "explanation": "こちら chỉ phía giày nam. Giày nữ được giới thiệu bằng あちら."
        },
        {
          "id": "dk3-plus-5",
          "question": "こどもの くつの うりばの すぐ うえは なんですか。",
          "options": [
            "レストラン",
            "おとこの ひとの くつうりば",
            "うけつけ",
            "おんなの ひとの くつうりば"
          ],
          "correctIdx": 0,
          "explanation": "Ngay trên tầng bốn là tầng năm, nơi có nhà hàng."
        }
      ],
      "translation": "Đây là bách hóa Midori. Lễ tân ở tầng một. Quầy giày ở tầng hai. Giày nam ở phía này, giày nữ ở phía kia. Giày trẻ em ở tầng bốn chứ không ở tầng hai. Nhà vệ sinh tầng bốn cạnh thang máy. Nhà hàng ở tầng năm."
    }
  },
  {
    "id": "dokkai-4",
    "lessonId": "bai-4",
    "title": "Bài Đọc Hiểu - Bài 4 Minna",
    "subTitle": "Bảng giờ mở cửa ngân hàng / bưu điện / thư viện (Facility opening hours notice)",
    "description": "Đọc hiểu thông báo về thời gian hoạt động của các cơ sở công cộng.",
    "passage": "<ruby>銀行<rt>ぎんこう</rt></ruby>は <ruby>午前<rt>ごぜん</rt></ruby> <ruby>九時<rt>くじ</rt></ruby>から <ruby>午後<rt>ごご</rt></ruby> <ruby>三時<rt>さんじ</rt></ruby>までです。<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>は <ruby>午前<rt>ごぜん</rt></ruby> <ruby>九時<rt>くじ</rt></ruby>から <ruby>午後<rt>ごご</rt></ruby> <ruby>五時<rt>ごじ</rt></ruby>までです。<ruby>図書館<rt>としょかん</rt></ruby>は <ruby>午前<rt>ごぜん</rt></ruby> <ruby>九時<rt>くじ</rt></ruby>から <ruby>午後<rt>ごご</rt></ruby> <ruby>七時<rt>しちじ</rt></ruby>までです。<ruby>銀行<rt>ぎんこう</rt></ruby>と <ruby>郵便局<rt>ゆうびんきょく</rt></ruby>の <ruby>休<rt>やす</rt></ruby>みは <ruby>土曜日<rt>どようび</rt></ruby>と <ruby>日曜日<rt>にちようび</rt></ruby>です。<ruby>図書館<rt>としょかん</rt></ruby>は <ruby>水曜日<rt>すいようび</rt></ruby>が <ruby>休<rt>やす</rt></ruby>みです。",
    "questions": [
      {
        "id": "dk4-1",
        "question": "<ruby>銀行<rt>ぎんこう</rt></ruby>は <ruby>何時<rt>なんじ</rt></ruby>までですか。",
        "options": [
          "<ruby>五時<rt>ごじ</rt></ruby>までです",
          "<ruby>七時<rt>しちじ</rt></ruby>までです",
          "<ruby>九時<rt>くじ</rt></ruby>までです",
          "<ruby>三時<rt>さんじ</rt></ruby>までです"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Đọc thông tin thời gian]\n• Dịch nghĩa: Ngân hàng mở đến mấy giờ? - Đến 3 giờ.\n• Quy tắc & Loại trừ: Thông tin trong bài ghi rõ ngân hàng đến 3 giờ, các phương án khác là giờ của bưu điện hoặc thư viện."
      },
      {
        "id": "dk4-2",
        "question": "<ruby>図書館<rt>としょかん</rt></ruby>は <ruby>何時<rt>なんじ</rt></ruby>からですか。",
        "options": [
          "<ruby>五時<rt>ごじ</rt></ruby>からです",
          "<ruby>九時<rt>くじ</rt></ruby>からです",
          "<ruby>七時<rt>しちじ</rt></ruby>からです",
          "<ruby>三時<rt>さんじ</rt></ruby>からです"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Đọc thông tin thời gian]\n• Dịch nghĩa: Thư viện mở từ mấy giờ? - Từ 9 giờ.\n• Quy tắc & Loại trừ: Bài ghi thư viện mở từ 9 giờ, các phương án khác sai mốc thời gian."
      },
      {
        "id": "dk4-3",
        "question": "<ruby>土曜日<rt>どようび</rt></ruby>に <ruby>銀行<rt>ぎんこう</rt></ruby>と <ruby>郵便局<rt>ゆうびんきょく</rt></ruby>は <ruby>休<rt>やす</rt></ruby>みですか。",
        "options": [
          "いいえ、<ruby>九時<rt>くじ</rt></ruby>からです",
          "いいえ、<ruby>五時<rt>ごじ</rt></ruby>までです",
          "<ruby>水曜日<rt>すいようび</rt></ruby>が <ruby>休<rt>やす</rt></ruby>みです",
          "はい、<ruby>休<rt>やす</rt></ruby>みです"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Xác nhận | Độ khó: Trung bình | Trọng tâm: Đọc thông tin ngày nghỉ]\n• Dịch nghĩa: Thứ Bảy ngân hàng và bưu điện có nghỉ không? - Vâng, nghỉ.\n• Quy tắc & Loại trừ: Bài ghi rõ ngày nghỉ của ngân hàng và bưu điện là thứ Bảy và Chủ Nhật."
      },
      {
        "id": "dk4-4",
        "question": "<ruby>銀行<rt>ぎんこう</rt></ruby>や <ruby>図書館<rt>としょかん</rt></ruby>の <ruby>時間<rt>じかん</rt></ruby>について、どれが <ruby>正<rt>ただ</rt></ruby>しいですか。",
        "options": [
          "<ruby>図書館<rt>としょかん</rt></ruby>は <ruby>三時<rt>さんじ</rt></ruby>までです",
          "<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>は <ruby>七時<rt>しちじ</rt></ruby>までです",
          "<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>は <ruby>五時<rt>ごじ</rt></ruby>までです",
          "<ruby>銀行<rt>ぎんこう</rt></ruby>は <ruby>五時<rt>ごじ</rt></ruby>までです"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Đối chiếu thông tin]\n• Dịch nghĩa: Câu nào đúng? - Bưu điện đến 5 giờ.\n• Quy tắc & Loại trừ: Thông tin bưu điện đến 5 giờ là chính xác theo bài đọc, các câu khác sai thời gian."
      },
      {
        "id": "dk4-5",
        "question": "<ruby>水曜日<rt>すいようび</rt></ruby>が <ruby>休<rt>やす</rt></ruby>みの ところは どこですか。",
        "options": [
          "<ruby>図書館<rt>としょかん</rt></ruby>",
          "<ruby>銀行<rt>ぎんこう</rt></ruby>と <ruby>郵便局<rt>ゆうびんきょく</rt></ruby>",
          "<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>",
          "<ruby>銀行<rt>ぎんこう</rt></ruby>"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Trung bình | Trọng tâm: Tìm địa điểm theo ngày nghỉ]\n• Dịch nghĩa: Nơi nào nghỉ vào thứ Tư? - Thư viện.\n• Quy tắc & Loại trừ: Bài ghi rõ 「図書館は 水曜日が 休みです」."
      }
    ],
    "translation": "Ngân hàng mở cửa từ 9 giờ sáng đến 3 giờ chiều. Bưu điện mở cửa từ 9 giờ sáng đến 5 giờ chiều. Thư viện mở cửa từ 9 giờ sáng đến 7 giờ tối. Ngày nghỉ của ngân hàng và bưu điện là thứ Bảy và Chủ Nhật. Thư viện nghỉ vào thứ Tư.",
    "intro": {
      "id": "dokkai-4-start",
      "lessonId": "bai-4",
      "title": "Đọc hiểu · Bài 4 · Cơ bản",
      "subTitle": "Giờ làm của tôi",
      "passage": "まいあさ ろくじに おきます。くじから ごじまで はたらきます。どようびと にちようびは やすみです。",
      "questions": [
        {
          "id": "dk4-start-1",
          "question": "なんじに おきますか。",
          "options": [
            "くじ",
            "ろくじ",
            "ごじ",
            "しちじ"
          ],
          "correctIdx": 1,
          "explanation": "ろくじ đi với おきます, tức dậy lúc 6 giờ."
        },
        {
          "id": "dk4-start-2",
          "question": "なんじまで はたらきますか。",
          "options": [
            "ろくじ",
            "さんじ",
            "くじ",
            "ごじ"
          ],
          "correctIdx": 3,
          "explanation": "まで đánh dấu giờ kết thúc công việc."
        }
      ],
      "translation": "Mỗi sáng tôi dậy lúc 6 giờ, làm việc từ 9 giờ đến 5 giờ. Tôi nghỉ thứ bảy và chủ nhật."
    },
    "challenge": {
      "id": "dokkai-4-plus",
      "lessonId": "bai-4",
      "title": "Đọc hiểu · Bài 4 · Nâng cao",
      "subTitle": "Khi nào có thể đến ngân hàng",
      "passage": "わたしは げつようびから きんようびまで はたらきます。しごとは あさ ９じから ごご ５じまでです。ひるやすみは １２じから １じまでです。ぎんこうは あさ ９じから ごご ３じまでです。どようびと にちようびは やすみです。きょうは きんようびです。あした わたしも やすみです。",
      "questions": [
        {
          "id": "dk4-plus-1",
          "question": "きょう、ひるやすみに ぎんこうへ いきます。なんじが いいですか。",
          "options": [
            "８じはん",
            "ごご ２じ",
            "１２じはん",
            "ごご ５じはん"
          ],
          "correctIdx": 2,
          "explanation": "12 giờ 30 nằm trong cả giờ nghỉ trưa lẫn giờ mở cửa ngân hàng."
        },
        {
          "id": "dk4-plus-2",
          "question": "あしたは どうですか。",
          "options": [
            "わたしだけ やすみです",
            "わたしも ぎんこうも やすみです",
            "ぎんこうだけ やすみです",
            "わたしも ぎんこうも ９じからです"
          ],
          "correctIdx": 1,
          "explanation": "Ngày mai là thứ Bảy, cả người kể và ngân hàng đều nghỉ."
        },
        {
          "id": "dk4-plus-3",
          "question": "しごとと ぎんこうは なんじからですか。",
          "options": [
            "しごとは ９じ、ぎんこうは １０じから",
            "どちらも あさ９じから",
            "しごとは ８じ、ぎんこうは ９じから",
            "どちらも あさ８じから"
          ],
          "correctIdx": 1,
          "explanation": "Giờ bắt đầu làm việc và giờ ngân hàng mở cửa đều là chín giờ sáng."
        },
        {
          "id": "dk4-plus-4",
          "question": "ごご４じです。きょうの しごとと ぎんこうは どうですか。",
          "options": [
            "ひるやすみです。ぎんこうは あいています",
            "しごとも ぎんこうも おわりました",
            "しごとの じかんです。ぎんこうは もう おわりました",
            "しごとは おわりました。ぎんこうは あいています"
          ],
          "correctIdx": 2,
          "explanation": "Bốn giờ chiều nằm sau giờ đóng cửa ngân hàng lúc ba giờ và trước giờ tan làm lúc năm giờ."
        },
        {
          "id": "dk4-plus-5",
          "question": "きょうは ぎんこうが おわってから なんじかん はたらきますか。",
          "options": [
            "４じかん",
            "１じかん",
            "２じかん",
            "３じかん"
          ],
          "correctIdx": 2,
          "explanation": "Từ ba giờ đến năm giờ chiều còn hai tiếng làm việc."
        }
      ],
      "translation": "Tôi làm từ thứ Hai đến thứ Sáu, từ chín giờ sáng đến năm giờ chiều. Giờ nghỉ trưa từ mười hai đến một giờ. Ngân hàng mở từ chín giờ sáng đến ba giờ chiều, nghỉ thứ Bảy và Chủ nhật. Hôm nay là thứ Sáu. Ngày mai tôi cũng được nghỉ."
    }
  },
  {
    "id": "dokkai-5",
    "lessonId": "bai-5",
    "title": "Bài Đọc Hiểu - Bài 5 Minna",
    "subTitle": "Lịch trình tàu điện & phương tiện đi lại cuối tuần (Weekend transit timetable)",
    "description": "Đọc đoạn văn ngắn về lịch trình đi lại trong tuần và cuối tuần để luyện tập các trợ từ chỉ phương hướng, phương tiện và thời gian.",
    "passage": "わたしは <ruby>毎週<rt>まいしゅう</rt></ruby> <ruby>土曜日<rt>どようび</rt></ruby>に <ruby>電車<rt>でんしゃ</rt></ruby>で <ruby>東京<rt>とうきょう</rt></ruby>の <ruby>学校<rt>がっこう</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます。<ruby>日曜日<rt>にちようび</rt></ruby>は <ruby>家<rt>いえ</rt></ruby>へ <ruby>帰<rt>かえ</rt></ruby>ります。どこも <ruby>行<rt>い</rt></ruby>きません。<ruby>月曜日<rt>げつようび</rt></ruby>から <ruby>金曜日<rt>きんようび</rt></ruby>まで <ruby>地下鉄<rt>ちかてつ</rt></ruby>で <ruby>会社<rt>かいしゃ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます。<ruby>先月<rt>せんげつ</rt></ruby> <ruby>友達<rt>ともだち</rt></ruby>と <ruby>新幹線<rt>しんかんせん</rt></ruby>で <ruby>大阪<rt>おおさか</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました。<ruby>来週<rt>らいしゅう</rt></ruby>も <ruby>東京<rt>とうきょう</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます。",
    "questions": [
      {
        "id": "dk5-1",
        "question": "<ruby>土曜日<rt>どようび</rt></ruby> どこへ <ruby>行<rt>い</rt></ruby>きますか。",
        "options": [
          "とうきょうの がっこうへ <ruby>行<rt>い</rt></ruby>きます",
          "いえへ <ruby>帰<rt>かえ</rt></ruby>ります",
          "どこも <ruby>行<rt>い</rt></ruby>きません",
          "かいしゃへ <ruby>行<rt>い</rt></ruby>きます"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Xác định địa điểm theo ngày trong tuần]\n• Dịch nghĩa: Thứ Bảy đi đâu?\n• Quy tắc & Loại trừ: Dựa vào câu 「毎週土曜日に電車で東京の学校へ行きます」, đáp án chính xác là 「とうきょうの がっこうへ 行きます」. Các phương án về về nhà, đi công ty hay không đi đâu đều sai mốc thời gian thứ Bảy."
      },
      {
        "id": "dk5-2",
        "question": "<ruby>土曜日<rt>どようび</rt></ruby> <ruby>何<rt>なに</rt></ruby>で <ruby>学校<rt>がっこう</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きますか。",
        "options": [
          "バスで <ruby>行<rt>い</rt></ruby>きます",
          "でんしゃで <ruby>行<rt>い</rt></ruby>きます",
          "ちかてつで <ruby>行<rt>い</rt></ruby>きます",
          "あるいて <ruby>行<rt>い</rt></ruby>きます"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết phương tiện | Độ khó: Dễ | Trọng tâm: Liên kết phương tiện với hoạt động đi lại]\n• Dịch nghĩa: Thứ Bảy đi đến trường bằng gì?\n• Quy tắc & Loại trừ: Trong bài đọc ghi rõ 「電車で東京の学校へ行きます」, nên đáp án đúng là 「でんしゃで 行きます」. Các phương án tàu điện ngầm, đi bộ hay xe buýt không khớp với văn bản."
      },
      {
        "id": "dk5-3",
        "question": "<ruby>日曜日<rt>にちようび</rt></ruby>の ことに ついて、どれが <ruby>正<rt>ただ</rt></ruby>しいですか。",
        "options": [
          "いえに <ruby>帰<rt>かえ</rt></ruby>ります",
          "かいしゃへ <ruby>行<rt>い</rt></ruby>きます",
          "どこも <ruby>行<rt>い</rt></ruby>きません",
          "がっこうへ <ruby>行<rt>い</rt></ruby>きます"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Bẫy phủ định và ngoại lệ | Độ khó: Trung bình | Trọng tâm: Xác định hành động ngày Chủ nhật]\n• Dịch nghĩa: Về ngày Chủ nhật, câu nào sau đây là đúng?\n• Quy tắc & Loại trừ: Văn bản nêu 「日曜日は家に帰ります」, do đó 「いえに 帰ります」 là đúng. Các phương án khác đi trường học, công ty hoặc không đi đâu đều trái ngược với nội dung."
      },
      {
        "id": "dk5-4",
        "question": "<ruby>月曜日<rt>げつようび</rt></ruby>から <ruby>日曜日<rt>にちようび</rt></ruby>までの ことで、どれが <ruby>正<rt>ただ</rt></ruby>しいですか。",
        "options": [
          "<ruby>土曜日<rt>どようび</rt></ruby>と <ruby>日曜日<rt>にちようび</rt></ruby> <ruby>会社<rt>かいしゃ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます",
          "<ruby>月曜日<rt>げつようび</rt></ruby>から <ruby>金曜日<rt>きんようび</rt></ruby>まで <ruby>学校<rt>がっこう</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます",
          "<ruby>金曜日<rt>きんようび</rt></ruby> <ruby>家<rt>いえ</rt></ruby>に <ruby>帰<rt>かえ</rt></ruby>ります",
          "<ruby>会社<rt>かいしゃ</rt></ruby>へ <ruby>地下鉄<rt>ちかてつ</rt></ruby>で <ruby>行<rt>い</rt></ruby>きます"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định khớp nội dung | Độ khó: Trung bình | Trọng tâm: Kiểm tra độ chính xác toàn văn bản]\n• Dịch nghĩa: Câu nào là câu đúng?\n• Quy tắc & Loại trừ: Câu 「会社へ地下鉄で行きます」 khớp hoàn toàn với câu cuối của bài đọc. Các phương án khác gộp sai mốc thời gian hoặc địa điểm so với thực tế bài viết."
      },
      {
        "id": "dk5-5",
        "question": "<ruby>月曜日<rt>げつようび</rt></ruby>から <ruby>金曜日<rt>きんようび</rt></ruby>まで どこへ <ruby>行<rt>い</rt></ruby>きますか。",
        "options": [
          "どこも <ruby>行<rt>い</rt></ruby>きません",
          "がっこうへ <ruby>行<rt>い</rt></ruby>きます",
          "かいしゃへ <ruby>行<rt>い</rt></ruby>きます",
          "いえへ <ruby>帰<rt>かえ</rt></ruby>ります"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính và thông tin khoảng thời gian | Độ khó: Dễ | Trọng tâm: N1 から N2 まで đi với địa điểm]\n• Dịch nghĩa: Từ thứ Hai đến thứ Sáu đi đâu?\n• Quy tắc & Loại trừ: Bài đọc ghi 「月曜日から金曜日まで会社へ行きます」, nên đáp án đúng là 「かいしゃへ 行きます」. Các phương án trường học, về nhà hay không đi đâu sai lệch hoàn toàn."
      }
    ],
    "translation": "Tôi đi đến trường ở Tokyo bằng tàu điện vào mỗi thứ Bảy hàng tuần. Chủ Nhật tôi về nhà. Tôi không đi đâu cả. Từ thứ Hai đến thứ Sáu tôi đi đến công ty bằng tàu điện ngầm. Tháng trước tôi đã đi Osaka cùng bạn bằng tàu Shinkansen. Tuần sau tôi cũng sẽ đi Tokyo.",
    "intro": {
      "id": "dokkai-5-start",
      "lessonId": "bai-5",
      "title": "Đọc hiểu · Bài 5 · Cơ bản",
      "subTitle": "Một chuyến đi",
      "passage": "きのう ともだちと きょうとへ いきました。でんしゃで いきました。よる ひとりで うちへ かえりました。",
      "questions": [
        {
          "id": "dk5-start-1",
          "question": "どこへ いきましたか。",
          "options": [
            "なら",
            "とうきょう",
            "おおさか",
            "きょうと"
          ],
          "correctIdx": 3,
          "explanation": "きょうと đứng trước trợ từ chỉ hướng へ."
        },
        {
          "id": "dk5-start-2",
          "question": "なんで いきましたか。",
          "options": [
            "じてんしゃ",
            "でんしゃ",
            "タクシー",
            "バス"
          ],
          "correctIdx": 1,
          "explanation": "で sau でんしゃ cho biết phương tiện đi."
        }
      ],
      "translation": "Hôm qua tôi cùng bạn đi Kyoto bằng tàu điện. Buổi tối tôi về nhà một mình."
    },
    "challenge": {
      "id": "dokkai-5-plus",
      "lessonId": "bai-5",
      "title": "Đọc hiểu · Bài 5 · Nâng cao",
      "subTitle": "Đường về từ Kyoto",
      "passage": "せんしゅうの どようびに わたしは ともだちと おおさかから きょうとへ でんしゃで いきました。きょうとの えきから おてらまで バスで いきました。ごご ４じに ともだちは ひとりで おおさかへ かえりました。わたしは にちようびの あさ きょうとから なごやへ いきました。よる なごやから おおさかへ かえりました。",
      "questions": [
        {
          "id": "dk5-plus-1",
          "question": "ふたりで どこから どこまで バスで いきましたか。",
          "options": [
            "きょうとから なごやまで",
            "おおさかから きょうとまで",
            "なごやから おおさかまで",
            "きょうとの えきから おてらまで"
          ],
          "correctIdx": 3,
          "explanation": "Chặng đi chung bằng xe buýt là từ ga Kyoto tới chùa. Đến Kyoto hai người đi tàu."
        },
        {
          "id": "dk5-plus-2",
          "question": "わたしと ともだちは いつ おおさかへ かえりましたか。",
          "options": [
            "ふたりとも どようび",
            "わたしは どようび、ともだちは にちようび",
            "ふたりとも にちようび",
            "わたしは にちようび、ともだちは どようび"
          ],
          "correctIdx": 3,
          "explanation": "Bạn về chiều thứ Bảy, còn người kể ghé Nagoya trước khi về tối Chủ nhật."
        },
        {
          "id": "dk5-plus-3",
          "question": "どようびに ふたりで でんしゃで どこへ いきましたか。",
          "options": [
            "なごや",
            "とうきょう",
            "きょうと",
            "おおさか"
          ],
          "correctIdx": 2,
          "explanation": "Hai người cùng đi tàu từ Osaka đến Kyoto vào thứ Bảy."
        },
        {
          "id": "dk5-plus-4",
          "question": "どようびの ごご４じに ともだちは だれと かえりましたか。",
          "options": [
            "かぞくと かえりました",
            "せんせいと かえりました",
            "ひとりで かえりました",
            "わたしと かえりました"
          ],
          "correctIdx": 2,
          "explanation": "ひとりで cho biết người bạn về một mình vào chiều thứ Bảy."
        },
        {
          "id": "dk5-plus-5",
          "question": "にちようびは どの じゅんばんで いどうしましたか。",
          "options": [
            "きょうと→おおさか→なごや",
            "おおさか→なごや→きょうと",
            "なごや→きょうと→おおさか",
            "きょうと→なごや→おおさか"
          ],
          "correctIdx": 3,
          "explanation": "Sáng Chủ nhật người kể rời Kyoto đi Nagoya, tối mới từ đó về Osaka."
        }
      ],
      "translation": "Thứ Bảy tuần trước tôi đi tàu cùng bạn từ Osaka đến Kyoto. Chúng tôi đi xe buýt từ ga Kyoto đến chùa. Bốn giờ chiều bạn tôi về Osaka một mình. Sáng Chủ nhật tôi đi từ Kyoto đến Nagoya. Tối tôi từ Nagoya về Osaka."
    }
  },
  {
    "id": "dokkai-6",
    "lessonId": "bai-6",
    "title": "Bài Đọc Hiểu - Bài 6 Minna",
    "subTitle": "Tin nhắn rủ bạn cùng ăn trưa / xem phim (Short invitation message)",
    "description": "Đọc đoạn tin nhắn ngắn rủ bạn đi ăn và xem phim, sau đó trả lời các câu hỏi kiểm tra chi tiết nội dung và ngữ pháp Bài 6.",
    "passage": "<ruby>田中<rt>たなか</rt></ruby>さん、<ruby>明日<rt>あした</rt></ruby> <ruby>一緒<rt>いっしょ</rt></ruby>に <ruby>昼<rt>ひる</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>を <ruby>食<rt>た</rt></ruby>べませんか。\n12<ruby>時<rt>じ</rt></ruby>に <ruby>駅<rt>えき</rt></ruby>で <ruby>会<rt>あ</rt></ruby>います。\nそれから、レストランで パンと <ruby>肉<rt>にく</rt></ruby>を <ruby>食<rt>た</rt></ruby>べます。\n<ruby>午後<rt>ごご</rt></ruby>2<ruby>時<rt>じ</rt></ruby>に <ruby>映画館<rt>えいがかん</rt></ruby>で <ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>ます。\n<ruby>午後<rt>ごご</rt></ruby>4<ruby>時<rt>じ</rt></ruby>に <ruby>喫茶店<rt>きっさてん</rt></ruby>で コーヒーを <ruby>飲<rt>の</rt></ruby>みませんか。",
    "questions": [
      {
        "id": "dk6-1",
        "question": "<ruby>明日<rt>あした</rt></ruby>、どこで <ruby>昼<rt>ひる</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>を <ruby>食<rt>た</rt></ruby>べますか。",
        "options": [
          "<ruby>映画館<rt>えいがかん</rt></ruby>",
          "<ruby>庭<rt>にわ</rt></ruby>",
          "レストラン",
          "<ruby>公園<rt>こうえん</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết địa điểm ăn trưa | Độ khó: Dễ | Trọng tâm: Khớp thông tin レストラン trong bài đọc]\n• Dịch nghĩa: Ngày mai ăn trưa ở đâu?\n• Quy tắc & Loại trừ: Bài đọc ghi rõ 「レストランで パンと肉を食べます」, do đó đáp án đúng là 「レストラン」. Các địa điểm 「映画館」, 「公園」, 「庭」 không phải nơi ăn trưa theo nội dung bài."
      },
      {
        "id": "dk6-2",
        "question": "<ruby>午後<rt>ごご</rt></ruby>2<ruby>時<rt>じ</rt></ruby>に <ruby>映画館<rt>えいがかん</rt></ruby>で <ruby>何<rt>なに</rt></ruby>を <ruby>見<rt>み</rt></ruby>ますか。",
        "options": [
          "てがみ",
          "<ruby>映画<rt>えいが</rt></ruby>",
          "<ruby>肉<rt>にく</rt></ruby>",
          "パン"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Trình tự sự việc với それから | Độ khó: Dễ | Trọng tâm: Xác định hoạt động xem phim sau khi ăn]\n• Dịch nghĩa: Lúc 2 giờ chiều xem gì ở rạp chiếu phim?\n• Quy tắc & Loại trừ: Bài đọc có câu 「午後2時に映画館で映画を見ます」. Do đó chọn 「映画」. Các phương án 「パン」, 「肉」, 「てがみ」 không khớp."
      },
      {
        "id": "dk6-3",
        "question": "<ruby>明日<rt>あした</rt></ruby>、<ruby>何<rt>なに</rt></ruby>を <ruby>食<rt>た</rt></ruby>べますか。",
        "options": [
          "くだもの と <ruby>肉<rt>にく</rt></ruby>",
          "<ruby>卵<rt>たまご</rt></ruby>と <ruby>野菜<rt>やさい</rt></ruby>",
          "ごはん と <ruby>魚<rt>さかな</rt></ruby>",
          "パンと <ruby>肉<rt>にく</rt></ruby>"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết thực phẩm | Độ khó: Trung bình | Trọng tâm: Khớp chính xác パンと肉]\n• Dịch nghĩa: Ngày mai ăn những gì?\n• Quy tắc & Loại trừ: Bài đọc nêu rõ 「レストランで パンと肉を食べます」. Do đó phương án 「パンと肉」 hoàn toàn chính xác, các phương án còn lại sai thực phẩm."
      },
      {
        "id": "dk6-4",
        "question": "<ruby>明日<rt>あした</rt></ruby>の <ruby>田中<rt>たなか</rt></ruby>さんの ことで、<ruby>正<rt>ただ</rt></ruby>しい <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "レストランで <ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>ます。",
          "<ruby>映画館<rt>えいがかん</rt></ruby>で <ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>ます。",
          "<ruby>庭<rt>にわ</rt></ruby>で <ruby>肉<rt>にく</rt></ruby>を <ruby>食<rt>た</rt></ruby>べます。",
          "<ruby>公園<rt>こうえん</rt></ruby>で パンを <ruby>食<rt>た</rt></ruby>べます。"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định khớp nội dung | Độ khó: Trung bình | Trọng tâm: Kiểm tra độ chính xác toàn văn bản]\n• Dịch nghĩa: Về việc của anh Tanaka ngày mai, câu nào đúng?\n• Quy tắc & Loại trừ: Dữ kiện trong bài có 「午後2時に映画館で映画を見ます」, nên câu đầu tiên đúng hoàn toàn. Các câu khác gán sai địa điểm cho hành động."
      },
      {
        "id": "dk6-5",
        "question": "<ruby>明日<rt>あした</rt></ruby>、<ruby>何時<rt>なんじ</rt></ruby>に <ruby>駅<rt>えき</rt></ruby>で <ruby>会<rt>あ</rt></ruby>いますか。",
        "options": [
          "12<ruby>時<rt>じ</rt></ruby>に <ruby>会<rt>あ</rt></ruby>います",
          "10<ruby>時<rt>じ</rt></ruby>に <ruby>会<rt>あ</rt></ruby>います",
          "2<ruby>時<rt>じ</rt></ruby>に <ruby>会<rt>あ</rt></ruby>います",
          "4<ruby>時<rt>じ</rt></ruby>に <ruby>会<rt>あ</rt></ruby>います"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết thời gian hẹn gặp | Độ khó: Trung bình | Trọng tâm: Khớp thời gian và địa điểm gặp gỡ]\n• Dịch nghĩa: Ngày mai mấy giờ gặp nhau ở nhà ga?\n• Quy tắc & Loại trừ: Bài đọc viết rõ 「12時に駅で会います」. Các giờ 2 giờ, 4 giờ, 10 giờ không phải giờ hẹn gặp tại ga."
      }
    ],
    "translation": "Anh Tanaka, ngày mai bạn cùng ăn trưa với tôi nhé? 12 giờ chúng ta gặp nhau ở nhà ga. Sau đó, chúng ta ăn bánh mì và thịt ở nhà hàng. Lúc 2 giờ chiều chúng ta xem phim ở rạp chiếu phim. Lúc 4 giờ chiều chúng ta cùng uống cà phê ở quán nước nhé?",
    "intro": {
      "id": "dokkai-6-start",
      "lessonId": "bai-6",
      "title": "Đọc hiểu · Bài 6 · Cơ bản",
      "subTitle": "Hẹn ăn trưa",
      "passage": "あした えきで あいましょう。１２じに レストランで パンを たべます。それから こうえんで しゃしんを とりましょう。",
      "questions": [
        {
          "id": "dk6-start-1",
          "question": "どこで あいますか。",
          "options": [
            "えき",
            "こうえん",
            "がっこう",
            "レストラン"
          ],
          "correctIdx": 0,
          "explanation": "Nơi gặp là ga, còn nơi ăn là nhà hàng."
        },
        {
          "id": "dk6-start-2",
          "question": "なにを たべますか。",
          "options": [
            "ごはん",
            "りんご",
            "たまご",
            "パン"
          ],
          "correctIdx": 3,
          "explanation": "パン là tân ngữ của たべます."
        }
      ],
      "translation": "Mai mình gặp nhau ở ga nhé. Lúc 12 giờ mình ăn bánh mì ở nhà hàng. Sau đó cùng chụp ảnh ở công viên nhé."
    },
    "challenge": {
      "id": "dokkai-6-plus",
      "lessonId": "bai-6",
      "title": "Đọc hiểu · Bài 6 · Nâng cao",
      "subTitle": "Đổi giờ hẹn xem phim",
      "passage": "ゆき「にちようびに いっしょに えいがを みませんか。あさ １０じの えいがは どうですか。」アン「あさは テニスを します。ごごは どうですか。」ゆき「じゃ、２じの えいがを みましょう。１２じに えきで あいませんか。」アン「ええ。えきの レストランで ひるごはんを たべましょう。」ゆき「いいですね。」",
      "questions": [
        {
          "id": "dk6-plus-1",
          "question": "ふたりは まず いっしょに なにを しますか。",
          "options": [
            "ひるごはんを たべます",
            "あさごはんを たべます",
            "えいがを みます",
            "テニスを します"
          ],
          "correctIdx": 0,
          "explanation": "Hai người gặp lúc mười hai giờ để ăn trưa rồi mới xem phim."
        },
        {
          "id": "dk6-plus-2",
          "question": "えいがは いつですか。",
          "options": [
            "にちようびの ごご ２じ",
            "にちようびの １２じ",
            "にちようびの あさ １０じ",
            "どようびの ごご ２じ"
          ],
          "correctIdx": 0,
          "explanation": "Mười giờ chỉ là đề nghị ban đầu. Hai người thống nhất suất hai giờ chiều."
        },
        {
          "id": "dk6-plus-3",
          "question": "どうして あさの えいがを みませんか。",
          "options": [
            "アンさんは しごとですから",
            "アンさんは テニスを しますから",
            "ゆきさんは テニスを しますから",
            "ゆきさんは がっこうへ いきますから"
          ],
          "correctIdx": 1,
          "explanation": "An đã có lịch chơi quần vợt buổi sáng nên đề nghị đổi sang buổi chiều."
        },
        {
          "id": "dk6-plus-4",
          "question": "えきで あうのは えいがの なんじかん まえですか。",
          "options": [
            "３じかん まえ",
            "２じかん まえ",
            "１じかん まえ",
            "４じかん まえ"
          ],
          "correctIdx": 1,
          "explanation": "Hai người gặp lúc 12 giờ. Suất phim lúc 14 giờ nên có hai tiếng trước khi xem."
        },
        {
          "id": "dk6-plus-5",
          "question": "だれが「レストランで ひるごはんを たべましょう」と いいましたか。",
          "options": [
            "テニスの せんせい",
            "アンさん",
            "ゆきさん",
            "えきの ひと"
          ],
          "correctIdx": 1,
          "explanation": "Yuki đề nghị gặp ở ga, còn An đề nghị ăn tại nhà hàng ở ga."
        }
      ],
      "translation": "Yuki rủ An xem phim suất mười giờ sáng Chủ nhật. An chơi quần vợt buổi sáng nên đề nghị buổi chiều. Yuki chọn suất hai giờ và hẹn gặp lúc mười hai giờ tại ga. An đồng ý, rủ ăn trưa ở nhà hàng tại ga. Yuki tán thành."
    }
  },
  {
    "id": "dokkai-7",
    "lessonId": "bai-7",
    "title": "Bài Đọc Hiểu - Bài 7 Minna",
    "subTitle": "Thiệp cảm ơn đính kèm quà tặng (Gift thank-you card)",
    "description": "Đọc đoạn thiệp ngắn cảm ơn món quà từ người quen và trả lời các câu hỏi đọc hiểu kiểm tra từ vựng, trợ từ và nội dung cơ bản Bài 7.",
    "passage": "サントスさんへ。\n<ruby>今日<rt>きょう</rt></ruby>、<ruby>母<rt>はは</rt></ruby>から <ruby>日本<rt>にほん</rt></ruby>の お<ruby>土産<rt>みやげ</rt></ruby>の <ruby>荷物<rt>にもつ</rt></ruby>を もらいました。サントスさんの プレゼントも もらいました。<ruby>日本<rt>にほん</rt></ruby>の シャツと ネクタイです。もう <ruby>会社<rt>かいしゃ</rt></ruby>で <ruby>使<rt>つか</rt></ruby>いました。<ruby>本当<rt>ほんとう</rt></ruby>に どうも ありがとうございました。",
    "questions": [
      {
        "id": "dk7-1",
        "question": "<ruby>誰<rt>だれ</rt></ruby>から <ruby>荷物<rt>にもつ</rt></ruby>を もらいましたか。",
        "options": [
          "サントスさんから もらいました",
          "<ruby>父<rt>ちち</rt></ruby>から もらいました",
          "<ruby>友達<rt>ともだち</rt></ruby>から もらいました",
          "<ruby>母<rt>はは</rt></ruby>から もらいました"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Xác định chủ thể nhận đồ từ ai trong văn bản]\n• Dịch nghĩa: Đã nhận hành lý từ ai?\n• Quy tắc & Loại trừ: Dựa vào câu 「母から 日本のお土産の荷物を もらいました」, người viết đã nhận từ mẹ. Do đó 「母から もらいました」 chính xác. Các phương án khác sai nhân vật."
      },
      {
        "id": "dk7-2",
        "question": "サントスさんから <ruby>何<rt>なに</rt></ruby>を もらいましたか。",
        "options": [
          "<ruby>本<rt>ほん</rt></ruby>と ノート",
          "シャツと ネクタイ",
          "<ruby>切符<rt>きっぷ</rt></ruby>と かばん",
          "<ruby>手紙<rt>てがみ</rt></ruby>と <ruby>切手<rt>きって</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết đối tượng | Độ khó: Dễ | Trọng tâm: Xác định món quà được nhắc đến]\n• Dịch nghĩa: Đã nhận cái gì từ anh Santos?\n• Quy tắc & Loại trừ: Đoạn văn nêu rõ 「サントスさんの プレゼントも もらいました。日本の シャツと ネクタイです」. Do đó chọn 「シャツと ネクタイ」."
      },
      {
        "id": "dk7-3",
        "question": "もう シャツと ネクタイを <ruby>使<rt>つか</rt></ruby>いましたか。",
        "options": [
          "いいえ、まだです",
          "いいえ、<ruby>使<rt>つか</rt></ruby>いません",
          "はい、もう <ruby>使<rt>つか</rt></ruby>いました",
          "はい、<ruby>明日<rt>あした</rt></ruby> <ruby>使<rt>つか</rt></ruby>います"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Xác nhận hoàn thành もう | Độ khó: Trung bình | Trọng tâm: Khớp thông tin もう 会社で 使いました]\n• Dịch nghĩa: Đã dùng áo sơ mi và cà vạt chưa?\n• Quy tắc & Loại trừ: Đoạn văn viết 「もう 会社で 使いました」, nên đáp án đúng là 「はい、もう 使いました」. Các phương án khác sai nội dung."
      },
      {
        "id": "dk7-4",
        "question": "サントスさんの プレゼントについて、<ruby>正<rt>ただ</rt></ruby>しい ものは どれですか。",
        "options": [
          "もう <ruby>会社<rt>かいしゃ</rt></ruby>で <ruby>使<rt>つか</rt></ruby>いました",
          "サントスさんに シャツを あげました",
          "<ruby>今日<rt>きょう</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます",
          "<ruby>母<rt>はは</rt></ruby>に <ruby>手紙<rt>てがみ</rt></ruby>を <ruby>書<rt>か</rt></ruby>きました"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định khớp nội dung | Độ khó: Trung bình | Trọng tâm: Kiểm tra độ chính xác tổng thể so với bài đọc]\n• Dịch nghĩa: Về món quà của anh Santos, câu nào đúng?\n• Quy tắc & Loại trừ: Câu 「もう 会社で 使いました」 khớp với nội dung bài đọc. Các câu khác mâu thuẫn hoặc không có trong bài."
      },
      {
        "id": "dk7-5",
        "question": "この <ruby>手紙<rt>てがみ</rt></ruby>は <ruby>誰<rt>だれ</rt></ruby>に <ruby>書<rt>か</rt></ruby>きましたか。",
        "options": [
          "<ruby>先生<rt>せんせい</rt></ruby>に <ruby>書<rt>か</rt></ruby>きました",
          "<ruby>友達<rt>ともだち</rt></ruby>に <ruby>書<rt>か</rt></ruby>きました",
          "サントスさんに <ruby>書<rt>か</rt></ruby>きました",
          "<ruby>母<rt>はは</rt></ruby>に <ruby>書<rt>か</rt></ruby>きました"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính và người nhận thư | Độ khó: Dễ | Trọng tâm: Xác định đối tượng bức thư hướng tới]\n• Dịch nghĩa: Bức thư này viết cho ai?\n• Quy tắc & Loại trừ: Bức thư bắt đầu bằng 「サントスさんへ」 nên được viết gửi cho anh Santos. Do đó 「サントスさんに 書きました」 chính xác."
      }
    ],
    "translation": "Gửi anh Santos.\nHôm nay, tôi đã nhận được kiện hàng quà lưu niệm Nhật Bản từ mẹ. Tôi cũng đã nhận được món quà của anh Santos nữa. Đó là áo sơ mi và cà vạt của Nhật Bản. Tôi đã dùng ở công ty rồi. Thật sự cảm ơn anh rất nhiều.",
    "intro": {
      "id": "dokkai-7-start",
      "lessonId": "bai-7",
      "title": "Đọc hiểu · Bài 7 · Cơ bản",
      "subTitle": "Món quà nhỏ",
      "passage": "きのう ははに はなを あげました。ははから ほんを もらいました。きょうは その ほんを よみます。",
      "questions": [
        {
          "id": "dk7-start-1",
          "question": "ははに なにを あげましたか。",
          "options": [
            "てがみ",
            "ほん",
            "はな",
            "とけい"
          ],
          "correctIdx": 2,
          "explanation": "あげました diễn tả món được tặng đi."
        },
        {
          "id": "dk7-start-2",
          "question": "ほんを だれから もらいましたか。",
          "options": [
            "はは",
            "あね",
            "せんせい",
            "ちち"
          ],
          "correctIdx": 0,
          "explanation": "から cho biết người tặng sách là mẹ."
        }
      ],
      "translation": "Hôm qua tôi tặng mẹ hoa và nhận từ mẹ một quyển sách. Hôm nay tôi đọc quyển sách đó."
    },
    "challenge": {
      "id": "dokkai-7-plus",
      "lessonId": "bai-7",
      "title": "Đọc hiểu · Bài 7 · Nâng cao",
      "subTitle": "Tấm thiệp viết bằng gì",
      "passage": "きのうは わたしの たんじょうびでした。あねに あかい ペンを もらいました。あにに しろい かみと あおい ペンを もらいました。きょうは ははの たんじょうびです。わたしは しろい かみに あかい ペンで はなを かきました。あおい ペンで「おかあさん、ありがとう」と かきました。ははに この カードを あげました。",
      "questions": [
        {
          "id": "dk7-plus-1",
          "question": "はなを かきました。その ペンは だれに もらいましたか。",
          "options": [
            "ちち",
            "あね",
            "はは",
            "あに"
          ],
          "correctIdx": 1,
          "explanation": "Hoa được vẽ bằng bút đỏ, món quà của chị."
        },
        {
          "id": "dk7-plus-2",
          "question": "あにに ペンを もらいました。その ペンで なにを かきましたか。",
          "options": [
            "はな",
            "あにの なまえ",
            "たんじょうびの ひ",
            "おれいの ことば"
          ],
          "correctIdx": 3,
          "explanation": "Anh tặng bút xanh. Người kể dùng nó để viết lời cảm ơn mẹ."
        },
        {
          "id": "dk7-plus-3",
          "question": "きのうは だれの たんじょうびでしたか。",
          "options": [
            "はは",
            "あね",
            "あに",
            "わたし"
          ],
          "correctIdx": 3,
          "explanation": "Hôm qua là sinh nhật người kể. Hôm nay mới là sinh nhật mẹ."
        },
        {
          "id": "dk7-plus-4",
          "question": "しろい かみは だれから もらいましたか。",
          "options": [
            "あに",
            "はは",
            "ちち",
            "あね"
          ],
          "correctIdx": 0,
          "explanation": "Anh tặng cả giấy trắng lẫn bút xanh, còn chị tặng bút đỏ."
        },
        {
          "id": "dk7-plus-5",
          "question": "きょう ははに なにを あげましたか。",
          "options": [
            "しろい かみと ペン２ほん",
            "あおい ペンだけ",
            "はなの えと ことばの カード",
            "あかい ペンだけ"
          ],
          "correctIdx": 2,
          "explanation": "Người kể dùng quà của anh chị để làm thiệp có tranh hoa và lời cảm ơn tặng mẹ."
        }
      ],
      "translation": "Hôm qua là sinh nhật tôi. Chị tặng bút đỏ, anh tặng giấy trắng và bút xanh. Hôm nay là sinh nhật mẹ. Tôi vẽ hoa bằng bút đỏ lên giấy anh tặng, viết “Cảm ơn mẹ” bằng bút xanh rồi tặng mẹ tấm thiệp này."
    }
  },
  {
    "id": "dokkai-8",
    "lessonId": "bai-8",
    "title": "Bài Đọc Hiểu - Bài 8 Minna",
    "subTitle": "Tờ giới thiệu ngắn về thị trấn / khu phố đang sống (Neighborhood mini-profile)",
    "description": "Đọc đoạn văn giới thiệu về thị trấn và trả lời các câu hỏi về tính chất của địa điểm.",
    "passage": "わたしの <ruby>町<rt>まち</rt></ruby>は <ruby>古<rt>ふる</rt></ruby>いですが、<ruby>静<rt>しず</rt></ruby>かな <ruby>町<rt>まち</rt></ruby>です。そして、<ruby>日本<rt>にほん</rt></ruby>で とても <ruby>有名<rt>ゆうめい</rt></ruby>な <ruby>町<rt>まち</rt></ruby>です。<ruby>町<rt>まち</rt></ruby>の レストランの <ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>は とても おいしいです。でも、あまり <ruby>安<rt>やす</rt></ruby>くないです。<ruby>町<rt>まち</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>は とても <ruby>親切<rt>しんせつ</rt></ruby>です。わたしの <ruby>町<rt>まち</rt></ruby>は とても <ruby>便利<rt>べんり</rt></ruby>です。",
    "questions": [
      {
        "id": "dk8-1",
        "question": "<ruby>町<rt>まち</rt></ruby>は どんな <ruby>町<rt>まち</rt></ruby>ですか。",
        "options": [
          "にぎやかな <ruby>町<rt>まち</rt></ruby>です",
          "とても <ruby>安<rt>やす</rt></ruby>い<ruby>町<rt>まち</rt></ruby>です",
          "あまり <ruby>有名<rt>ゆうめい</rt></ruby>じゃないです",
          "<ruby>静<rt>しず</rt></ruby>かな <ruby>町<rt>まち</rt></ruby>です"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Thông tin trực tiếp]\n• Dịch nghĩa: Thị trấn là thị trấn thế nào?\n• Quy tắc & Loại trừ: Đoạn văn viết 「わたしの町は静かな町です」, khớp với phương án đầu tiên."
      },
      {
        "id": "dk8-2",
        "question": "<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>は どうですか。",
        "options": [
          "あまり <ruby>有名<rt>ゆうめい</rt></ruby>じゃないです",
          "とても <ruby>安<rt>やす</rt></ruby>いです",
          "とても おいしいです",
          "あまり おいしくないです"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Thông tin trực tiếp]\n• Dịch nghĩa: Đồ ăn thế nào?\n• Quy tắc & Loại trừ: Đoạn văn viết 「町の食べ物はとてもおいしいです」, khớp với phương án đầu tiên."
      },
      {
        "id": "dk8-3",
        "question": "<ruby>町<rt>まち</rt></ruby>の <ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>は <ruby>安<rt>やす</rt></ruby>いですか。",
        "options": [
          "はい、とても <ruby>安<rt>やす</rt></ruby>いです",
          "いいえ、あまり おいしくないです",
          "はい、<ruby>安<rt>やす</rt></ruby>いです",
          "いいえ、あまり <ruby>安<rt>やす</rt></ruby>くないです"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Phủ định | Độ khó: Trung bình | Trọng tâm: Phủ định của tính từ]\n• Dịch nghĩa: Đồ ăn ở thị trấn có rẻ không?\n• Quy tắc & Loại trừ: Đoạn văn viết 「でも、あまり安くないです」, nên chọn phương án phủ định tương ứng."
      },
      {
        "id": "dk8-4",
        "question": "わたしの <ruby>町<rt>まち</rt></ruby>について、<ruby>正<rt>ただ</rt></ruby>しい <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "<ruby>町<rt>まち</rt></ruby>は とても <ruby>便利<rt>べんり</rt></ruby>です",
          "<ruby>町<rt>まち</rt></ruby>は にぎやかです",
          "<ruby>町<rt>まち</rt></ruby>は あまり おいしくないです",
          "<ruby>町<rt>まち</rt></ruby>は あまり <ruby>有名<rt>ゆうめい</rt></ruby>じゃないです"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Câu nào đúng?\n• Quy tắc & Loại trừ: Đoạn văn viết 「わたしの町はとても便利です」, khớp với phương án đầu tiên."
      },
      {
        "id": "dk8-5",
        "question": "<ruby>町<rt>まち</rt></ruby>は <ruby>有名<rt>ゆうめい</rt></ruby>ですか。",
        "options": [
          "いいえ、<ruby>静<rt>しず</rt></ruby>かです",
          "はい、とても <ruby>有名<rt>ゆうめい</rt></ruby>です",
          "いいえ、あまり <ruby>有名<rt>ゆうめい</rt></ruby>じゃないです",
          "はい、とても <ruby>便利<rt>べんり</rt></ruby>です"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Thông tin trực tiếp]\n• Dịch nghĩa: Thị trấn có nổi tiếng không?\n• Quy tắc & Loại trừ: Đoạn văn viết 「そして、とても有名です」, khớp với phương án đầu tiên."
      }
    ],
    "translation": "Thị trấn của tôi tuy cũ nhưng là một thị trấn yên tĩnh. Và nó là một thị trấn rất nổi tiếng ở Nhật Bản. Đồ ăn ở nhà hàng trong thị trấn rất ngon. Nhưng mà, không rẻ lắm. Người dân trong thị trấn rất tốt bụng. Thị trấn của tôi rất tiện lợi.",
    "intro": {
      "id": "dokkai-8-start",
      "lessonId": "bai-8",
      "title": "Đọc hiểu · Bài 8 · Cơ bản",
      "subTitle": "Khu phố của tôi",
      "passage": "わたしの まちは しずかです。えきは ちいさいですが、きれいです。えきの まえの みせは とても にぎやかです。",
      "questions": [
        {
          "id": "dk8-start-1",
          "question": "まちは どうですか。",
          "options": [
            "しずかです",
            "おおきいです",
            "あついです",
            "にぎやかです"
          ],
          "correctIdx": 0,
          "explanation": "しずか bổ nghĩa cho thị trấn."
        },
        {
          "id": "dk8-start-2",
          "question": "なにが にぎやかですか。",
          "options": [
            "まち",
            "いえ",
            "みせ",
            "えき"
          ],
          "correctIdx": 2,
          "explanation": "Câu cuối tả cửa hàng trước ga."
        }
      ],
      "translation": "Thị trấn của tôi yên tĩnh. Ga nhỏ nhưng đẹp. Cửa hàng trước ga rất nhộn nhịp."
    },
    "challenge": {
      "id": "dokkai-8-plus",
      "lessonId": "bai-8",
      "title": "Đọc hiểu · Bài 8 · Nâng cao",
      "subTitle": "Hai nơi ở khác nhau",
      "passage": "まえの うちは えきの ちかくでした。ちいさい うちでしたが、とても べんりでした。えきの まえは にぎやかでした。いまの うちは やまの ちかくです。えきから とおいです。あまり べんりじゃ ありませんが、しずかです。へやも ひろいです。まどからの けしきは とても きれいです。あさの やまは すてきです。",
      "questions": [
        {
          "id": "dk8-plus-1",
          "question": "いまの うちは どんな うちですか。",
          "options": [
            "にぎやかで えきに ちかいです",
            "ひろいですが、けしきは よくないです",
            "しずかですが、えきから とおいです",
            "ちいさいですが、べんりです"
          ],
          "correctIdx": 2,
          "explanation": "Nhà hiện tại gần núi, xa ga nhưng yên tĩnh. Câu về sự tiện lợi thuộc nhà cũ."
        },
        {
          "id": "dk8-plus-2",
          "question": "べんりな うちの ちかくは どんな ところでしたか。",
          "options": [
            "ひろい へや",
            "にぎやかな ところ",
            "とおい えき",
            "しずかな やま"
          ],
          "correctIdx": 1,
          "explanation": "Nhà tiện là nhà gần ga cũ. Khu trước ga được tả là nhộn nhịp."
        },
        {
          "id": "dk8-plus-3",
          "question": "まえの うちについて、ただしいのは どれですか。",
          "options": [
            "あまり べんりじゃ ありませんでした",
            "えきから とおかったです",
            "ちいさくて、えきの ちかくでした",
            "ひろくて、やまの ちかくでした"
          ],
          "correctIdx": 2,
          "explanation": "Căn nhà trước nhỏ nhưng gần ga và rất tiện."
        },
        {
          "id": "dk8-plus-4",
          "question": "いまの へやの まどから なにが みえますか。",
          "options": [
            "やま",
            "うみ",
            "えきの ホーム",
            "デパート"
          ],
          "correctIdx": 0,
          "explanation": "Nhà mới gần núi. Người kể khen cảnh núi buổi sáng nhìn từ cửa sổ."
        },
        {
          "id": "dk8-plus-5",
          "question": "いまの うちの いい ところは どれですか。",
          "options": [
            "まえの うちと おなじで、にぎやかです",
            "へやが ひろくて、けしきが きれいです",
            "えきが ちかくて、べんりです",
            "へやが ちいさくて、えきの まえです"
          ],
          "correctIdx": 1,
          "explanation": "Hai điểm đáng thích của nhà mới là phòng rộng và cảnh đẹp."
        }
      ],
      "translation": "Nhà trước gần ga, nhỏ nhưng rất tiện. Trước ga nhộn nhịp. Nhà hiện nay ở gần núi, cách xa ga, không tiện lắm nhưng yên tĩnh. Phòng cũng rộng. Cảnh nhìn từ cửa sổ rất đẹp. Núi buổi sáng thật tuyệt."
    }
  },
  {
    "id": "dokkai-9",
    "lessonId": "bai-9",
    "title": "Bài Đọc Hiểu - Bài 9 Minna",
    "subTitle": "Phiếu khảo sát sở thích & thời gian rảnh (Hobby & free-time mini-survey)",
    "description": "Đọc đoạn văn về sở thích của anh Tanaka và trả lời các câu hỏi bên dưới.",
    "passage": "わたしは <ruby>田中<rt>たなか</rt></ruby>です。わたしは <ruby>音楽<rt>おんがく</rt></ruby>が とても <ruby>好<rt>す</rt></ruby>きです。とくに <ruby>歌<rt>うた</rt></ruby>が <ruby>好<rt>す</rt></ruby>きです。でも、<ruby>歌<rt>うた</rt></ruby>は あまり <ruby>上手<rt>じょうず</rt></ruby>じゃ ありません。<ruby>下手<rt>へた</rt></ruby>です。<ruby>明日<rt>あした</rt></ruby>は <ruby>仕事<rt>しごと</rt></ruby>の <ruby>用事<rt>ようじ</rt></ruby>が ありますから、<ruby>音楽<rt>おんがく</rt></ruby>を <ruby>聞<rt>き</rt></ruby>きません。でも、<ruby>今度<rt>こんど</rt></ruby>の <ruby>日曜日<rt>にちようび</rt></ruby>は <ruby>時間<rt>じかん</rt></ruby>が あります。",
    "questions": [
      {
        "id": "dk9-1",
        "question": "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>何<rt>なに</rt></ruby>が <ruby>好<rt>す</rt></ruby>きですか。",
        "options": [
          "<ruby>絵<rt>え</rt></ruby>",
          "<ruby>野球<rt>やきゅう</rt></ruby>",
          "<ruby>音楽<rt>おんがく</rt></ruby>",
          "<ruby>料理<rt>りょうり</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Tìm thông tin sở thích]\n• Dịch nghĩa: Anh Tanaka thích cái gì?\n• Quy tắc & Loại trừ: Đoạn văn viết 「私は音楽が好きです」 nên đáp án là 「音楽」."
      },
      {
        "id": "dk9-2",
        "question": "<ruby>明日<rt>あした</rt></ruby> <ruby>音楽<rt>おんがく</rt></ruby>を <ruby>聞<rt>き</rt></ruby>きますか。",
        "options": [
          "いいえ、<ruby>聞<rt>き</rt></ruby>きません",
          "はい、<ruby>聞<rt>き</rt></ruby>きます",
          "はい、<ruby>好<rt>す</rt></ruby>きです",
          "いいえ、<ruby>下手<rt>へた</rt></ruby>です"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Lý do | Độ khó: Trung bình | Trọng tâm: Hiểu mệnh đề nguyên nhân]\n• Dịch nghĩa: Ngày mai anh ấy có nghe nhạc không?\n• Quy tắc & Loại trừ: Đoạn văn viết 「用事がありますから、時間がない」 nên ngày mai anh ấy không nghe nhạc."
      },
      {
        "id": "dk9-3",
        "question": "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>歌<rt>うた</rt></ruby>が <ruby>上手<rt>じょうず</rt></ruby>ですか。",
        "options": [
          "はい、<ruby>上手<rt>じょうず</rt></ruby>です",
          "はい、<ruby>好<rt>す</rt></ruby>きです",
          "いいえ、<ruby>分<rt>わ</rt></ruby>かりません",
          "いいえ、<ruby>下手<rt>へた</rt></ruby>です"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Phủ định | Độ khó: Dễ | Trọng tâm: Xác nhận thông tin]\n• Dịch nghĩa: Anh Tanaka hát có giỏi không?\n• Quy tắc & Loại trừ: Đoạn văn viết 「歌は下手です」 nên đáp án là 「いいえ、下手です」."
      },
      {
        "id": "dk9-4",
        "question": "<ruby>田中<rt>たなか</rt></ruby>さんの <ruby>音楽<rt>おんがく</rt></ruby>と <ruby>時間<rt>じかん</rt></ruby>について、<ruby>正<rt>ただ</rt></ruby>しい <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "<ruby>日曜日<rt>にちようび</rt></ruby>は <ruby>時間<rt>じかん</rt></ruby>が あります",
          "<ruby>音楽<rt>おんがく</rt></ruby>が <ruby>下手<rt>へた</rt></ruby>です",
          "<ruby>明日<rt>あした</rt></ruby>は <ruby>時間<rt>じかん</rt></ruby>が あります",
          "<ruby>歌<rt>うた</rt></ruby>が <ruby>好<rt>す</rt></ruby>きじゃ ありません"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Câu nào đúng?\n• Quy tắc & Loại trừ: Đoạn văn viết 「今度の日曜日は時間があります」 nên phương án này đúng."
      },
      {
        "id": "dk9-5",
        "question": "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>何<rt>なに</rt></ruby>を <ruby>聞<rt>き</rt></ruby>きますか。",
        "options": [
          "<ruby>漢字<rt>かんじ</rt></ruby>",
          "<ruby>歌<rt>うた</rt></ruby>",
          "<ruby>料理<rt>りょうり</rt></ruby>",
          "<ruby>用事<rt>ようじ</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Xác định đối tượng hành động]\n• Dịch nghĩa: Anh Tanaka nghe cái gì?\n• Quy tắc & Loại trừ: Anh ấy thích âm nhạc và đặc biệt là bài hát, nên anh ấy nghe 「歌」."
      }
    ],
    "translation": "Tôi là Tanaka. Tôi rất thích âm nhạc. Đặc biệt là tôi thích ca hát. Nhưng tôi hát không giỏi lắm. Tôi hát dở. Ngày mai vì tôi có việc công việc bận nên tôi không nghe nhạc. Nhưng chủ nhật tới thì tôi có thời gian.",
    "intro": {
      "id": "dokkai-9-start",
      "lessonId": "bai-9",
      "title": "Đọc hiểu · Bài 9 · Cơ bản",
      "subTitle": "Sở thích của hai chị em",
      "passage": "わたしは うたが すきです。あねは ピアノが じょうずです。きょうは じかんが ありますから、いっしょに うたいます。",
      "questions": [
        {
          "id": "dk9-start-1",
          "question": "あねは なにが じょうずですか。",
          "options": [
            "えいご",
            "ピアノ",
            "テニス",
            "りょうり"
          ],
          "correctIdx": 1,
          "explanation": "じょうず nói về khả năng của chị."
        },
        {
          "id": "dk9-start-2",
          "question": "どうして きょう うたいますか。",
          "options": [
            "にちようびですから",
            "じかんが ありますから",
            "ひまじゃ ありませんから",
            "あめですから"
          ],
          "correctIdx": 1,
          "explanation": "Lý do nằm trước から."
        }
      ],
      "translation": "Tôi thích hát. Chị tôi chơi đàn piano giỏi. Hôm nay có thời gian nên chúng tôi cùng hát."
    },
    "challenge": {
      "id": "dokkai-9-plus",
      "lessonId": "bai-9",
      "title": "Đọc hiểu · Bài 9 · Nâng cao",
      "subTitle": "Chọn vé cho hai người",
      "passage": "えいがの チケットが ２まい あります。フランスの えいがです。わたしは フランスごが わかりませんが、この えいがは にほんごの じまくが ありますから、だいじょうぶです。あねは フランスごが よく わかりますが、きょうは じかんが ありません。おとうとは フランスごが わかりません。でも、えいがが だいすきです。きょうは ひまです。",
      "questions": [
        {
          "id": "dk9-plus-1",
          "question": "きょう、えいがを みます。だれと いきますか。いちばん いい こたえは どれですか。",
          "options": [
            "おとうと",
            "あねと おとうと",
            "フランスごの せんせい",
            "あね"
          ],
          "correctIdx": 0,
          "explanation": "Có hai vé. Em trai vừa rảnh vừa thích phim, còn chị bận."
        },
        {
          "id": "dk9-plus-2",
          "question": "フランスごが わかりません。どうして だいじょうぶですか。",
          "options": [
            "あねと みますから",
            "にほんごの じまくが ありますから",
            "おとうとは フランスごが わかりますから",
            "にほんの えいがですから"
          ],
          "correctIdx": 1,
          "explanation": "Cả người kể và em trai không biết tiếng Pháp. Phụ đề tiếng Nhật giúp cả hai."
        },
        {
          "id": "dk9-plus-3",
          "question": "フランスごが よく わかるのは だれですか。",
          "options": [
            "わたしと おとうと",
            "あね",
            "おとうと",
            "わたし"
          ],
          "correctIdx": 1,
          "explanation": "Chị hiểu tiếng Pháp tốt. Cả hai người còn lại đều không hiểu."
        },
        {
          "id": "dk9-plus-4",
          "question": "あねは どうして きょう いっしょに いけませんか。",
          "options": [
            "じまくが ありませんから",
            "えいがが きらいですから",
            "じかんが ありませんから",
            "フランスごが わかりませんから"
          ],
          "correctIdx": 2,
          "explanation": "Tuy hiểu tiếng Pháp nhưng hôm nay chị bận."
        },
        {
          "id": "dk9-plus-5",
          "question": "３にんで みます。チケットが あと なんまい いりますか。",
          "options": [
            "２まい",
            "４まい",
            "１まい",
            "３まい"
          ],
          "correctIdx": 2,
          "explanation": "Giả sử cả ba cùng đi thì cần ba vé. Hiện có hai vé nên thiếu một."
        }
      ],
      "translation": "Tôi có hai vé phim Pháp. Tôi không hiểu tiếng Pháp nhưng phim có phụ đề Nhật nên không sao. Chị hiểu rõ tiếng Pháp nhưng hôm nay không có thời gian. Em trai không biết tiếng Pháp, song rất thích phim. Hôm nay em rảnh."
    }
  },
  {
    "id": "dokkai-10",
    "lessonId": "bai-10",
    "title": "Bài Đọc Hiểu - Bài 10 Minna",
    "subTitle": "Chỉ dẫn vị trí đồ đạc / tiện ích quanh nhà ga (Station/room layout note)",
    "description": "Đọc đoạn văn ngắn về vị trí các đồ vật và địa điểm để trả lời câu hỏi.",
    "passage": "<ruby>駅<rt>えき</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に <ruby>大<rt>おお</rt></ruby>きい <ruby>公園<rt>こうえん</rt></ruby>が あります。<ruby>公園<rt>こうえん</rt></ruby>の <ruby>中<rt>なか</rt></ruby>に <ruby>木<rt>き</rt></ruby>や <ruby>花<rt>はな</rt></ruby>などが あります。<ruby>公園<rt>こうえん</rt></ruby>の <ruby>隣<rt>となり</rt></ruby>に <ruby>本屋<rt>ほんや</rt></ruby>が あります。<ruby>本屋<rt>ほんや</rt></ruby>の <ruby>中<rt>なか</rt></ruby>に <ruby>机<rt>つくえ</rt></ruby>と いすが あります。<ruby>机<rt>つくえ</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>に <ruby>本<rt>ほん</rt></ruby>や <ruby>雑誌<rt>ざっし</rt></ruby>などが あります。<ruby>机<rt>つくえ</rt></ruby>の <ruby>下<rt>した</rt></ruby>に <ruby>白<rt>しろ</rt></ruby>い <ruby>猫<rt>ねこ</rt></ruby>が います。そして、<ruby>本屋<rt>ほんや</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に <ruby>自転車<rt>じてんしゃ</rt></ruby>が 2<ruby>台<rt>だい</rt></ruby> あります。",
    "questions": [
      {
        "id": "dk10-1",
        "question": "<ruby>本屋<rt>ほんや</rt></ruby>の<ruby>隣<rt>となり</rt></ruby>に<ruby>何<rt>なに</rt></ruby>がありますか。",
        "options": [
          "<ruby>机<rt>つくえ</rt></ruby>",
          "<ruby>駅<rt>えき</rt></ruby>",
          "<ruby>猫<rt>ねこ</rt></ruby>",
          "<ruby>公園<rt>こうえん</rt></ruby>"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Vị trí]\n• Dịch nghĩa: Bên cạnh hiệu sách có gì?\n• Quy tắc & Loại trừ: Đoạn văn nói 「公園の隣に本屋があります」, suy ra bên cạnh hiệu sách là công viên."
      },
      {
        "id": "dk10-2",
        "question": "<ruby>机<rt>つくえ</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>に<ruby>何<rt>なに</rt></ruby>がありますか。",
        "options": [
          "<ruby>本<rt>ほん</rt></ruby>や<ruby>雑誌<rt>ざっし</rt></ruby>",
          "<ruby>公園<rt>こうえん</rt></ruby>",
          "<ruby>駅<rt>えき</rt></ruby>",
          "<ruby>猫<rt>ねこ</rt></ruby>"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Liệt kê]\n• Dịch nghĩa: Trên bàn có gì?\n• Quy tắc & Loại trừ: Đoạn văn ghi 「机の上に本や雑誌などがあります」."
      },
      {
        "id": "dk10-3",
        "question": "<ruby>机<rt>つくえ</rt></ruby>の<ruby>下<rt>した</rt></ruby>に<ruby>何<rt>なに</rt></ruby>がいますか。",
        "options": [
          "<ruby>雑誌<rt>ざっし</rt></ruby>",
          "<ruby>猫<rt>ねこ</rt></ruby>",
          "<ruby>本<rt>ほん</rt></ruby>",
          "<ruby>人<rt>ひと</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Sự tồn tại]\n• Dịch nghĩa: Dưới bàn có con gì?\n• Quy tắc & Loại trừ: Đoạn văn ghi 「机の下に猫がいます」."
      },
      {
        "id": "dk10-4",
        "question": "<ruby>駅<rt>えき</rt></ruby>の <ruby>近<rt>ちか</rt></ruby>くと <ruby>本屋<rt>ほんや</rt></ruby>について、<ruby>正<rt>ただ</rt></ruby>しい <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "<ruby>猫<rt>ねこ</rt></ruby>は<ruby>机<rt>つくえ</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>にいます",
          "<ruby>駅<rt>えき</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>公園<rt>こうえん</rt></ruby>があります",
          "<ruby>本屋<rt>ほんや</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>机<rt>つくえ</rt></ruby>があります",
          "<ruby>公園<rt>こうえん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>本屋<rt>ほんや</rt></ruby>があります"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Nội dung]\n• Dịch nghĩa: Câu nào đúng?\n• Quy tắc & Loại trừ: Đoạn văn nói 「本屋の中に机があります」, các câu khác sai vị trí."
      },
      {
        "id": "dk10-5",
        "question": "<ruby>本屋<rt>ほんや</rt></ruby>はどこにありますか。",
        "options": [
          "<ruby>机<rt>つくえ</rt></ruby>の<ruby>下<rt>した</rt></ruby>",
          "<ruby>公園<rt>こうえん</rt></ruby>の<ruby>隣<rt>となり</rt></ruby>",
          "<ruby>机<rt>つくえ</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>",
          "<ruby>駅<rt>えき</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Trung bình | Trọng tâm: Vị trí]\n• Dịch nghĩa: Hiệu sách ở đâu?\n• Quy tắc & Loại trừ: Đoạn văn ghi 「公園の隣に本屋があります」."
      }
    ],
    "translation": "Trước nhà ga có một công viên lớn. Trong công viên có cây cối, hoa lá v.v. Bên cạnh công viên có một hiệu sách. Trong hiệu sách có bàn và ghế. Trên bàn có sách, tạp chí v.v. Dưới bàn có một con mèo trắng. Và trước hiệu sách có 2 chiếc xe đạp.",
    "intro": {
      "id": "dokkai-10-start",
      "lessonId": "bai-10",
      "title": "Đọc hiểu · Bài 10 · Cơ bản",
      "subTitle": "Ở phòng khách",
      "passage": "へやの まんなかに つくえが あります。つくえの したに ねこが います。ねこの となりに あかい ボールが あります。",
      "questions": [
        {
          "id": "dk10-start-1",
          "question": "ねこは どこに いますか。",
          "options": [
            "つくえの した",
            "つくえの うえ",
            "ドアの まえ",
            "へやの そと"
          ],
          "correctIdx": 0,
          "explanation": "した nghĩa là phía dưới."
        },
        {
          "id": "dk10-start-2",
          "question": "ねこの となりに なにが ありますか。",
          "options": [
            "いす",
            "ボール",
            "かばん",
            "いぬ"
          ],
          "correctIdx": 1,
          "explanation": "となり cho biết bóng ở cạnh mèo."
        }
      ],
      "translation": "Ở giữa phòng có bàn. Dưới bàn có mèo. Bên cạnh mèo có quả bóng đỏ."
    },
    "challenge": {
      "id": "dokkai-10-plus",
      "lessonId": "bai-10",
      "title": "Đọc hiểu · Bài 10 · Nâng cao",
      "subTitle": "Tìm đúng người ở công viên",
      "passage": "こうえんの なかに おおきい きが ２ほん あります。みぎの きの したに いすが あります。いすの うえに あおい かばんが あります。ひだりの きの したにも いすが あります。そこに おんなの ひとが ふたり います。\nあかい ぼうしの ひとは あねです。あねの となりに いぬが います。いぬと あねの あいだに ちいさい ボールが あります。",
      "questions": [
        {
          "id": "dk10-plus-1",
          "question": "あねは どこに いますか。",
          "options": [
            "こうえんの そと",
            "みぎの きの した",
            "あおい かばんの となり",
            "ひだりの きの した"
          ],
          "correctIdx": 3,
          "explanation": "そこ chỉ chỗ dưới cây bên trái, nơi có hai người phụ nữ và một người là chị."
        },
        {
          "id": "dk10-plus-2",
          "question": "あかい ぼうしの ひとと いぬの あいだに なにが ありますか。",
          "options": [
            "ボール",
            "あおい かばん",
            "いす",
            "き"
          ],
          "correctIdx": 0,
          "explanation": "Người đội mũ đỏ là chị. Giữa chị và chó có quả bóng."
        },
        {
          "id": "dk10-plus-3",
          "question": "あおい かばんは どこに ありますか。",
          "options": [
            "ひだりの きの したの いすの うえ",
            "みぎの きの したの いすの うえ",
            "いぬの となり",
            "あねの うしろ"
          ],
          "correctIdx": 1,
          "explanation": "Chiếc cặp ở trên ghế dưới cây bên phải, còn chị ở bên trái."
        },
        {
          "id": "dk10-plus-4",
          "question": "ひだりの きの したに おんなの ひとは なんにん いますか。",
          "options": [
            "さんにん",
            "ひとり",
            "よにん",
            "ふたり"
          ],
          "correctIdx": 3,
          "explanation": "Sau khi nhắc ghế bên trái, người kể nói có hai phụ nữ ở đó."
        },
        {
          "id": "dk10-plus-5",
          "question": "いぬと あおい かばんは おなじ きの したですか。",
          "options": [
            "はい、どちらも みぎです",
            "いいえ、いぬは みぎ、かばんは ひだりです",
            "はい、どちらも ひだりです",
            "いいえ、いぬは ひだり、かばんは みぎです"
          ],
          "correctIdx": 3,
          "explanation": "Chó ở cạnh chị dưới cây bên trái, cặp xanh ở dưới cây bên phải."
        }
      ],
      "translation": "Trong công viên có hai cây lớn. Dưới cây bên phải có ghế, trên ghế có cặp xanh. Dưới cây bên trái cũng có ghế. Ở đó có hai phụ nữ. Người đội mũ đỏ là chị tôi. Bên cạnh chị có con chó. Giữa chó và chị là quả bóng nhỏ."
    }
  },
  {
    "id": "dokkai-11",
    "lessonId": "bai-11",
    "title": "Bài Đọc Hiểu - Bài 11 Minna",
    "subTitle": "Phiếu thống kê thành viên gia đình / tần suất sinh hoạt (Family & frequency tally)",
    "description": "Đọc đoạn văn về gia đình của anh Tanaka và trả lời các câu hỏi về số lượng thành viên và tần suất hoạt động.",
    "passage": "<ruby>私<rt>わたし</rt></ruby>の <ruby>名前<rt>なまえ</rt></ruby>は <ruby>田中<rt>たなか</rt></ruby>です。<ruby>家族<rt>かぞく</rt></ruby>は <ruby>四人<rt>よにん</rt></ruby>です。<ruby>両親<rt>りょうしん</rt></ruby>と <ruby>姉<rt>あね</rt></ruby>と <ruby>私<rt>わたし</rt></ruby>です。<ruby>姉<rt>あね</rt></ruby>は <ruby>外国<rt>がいこく</rt></ruby>に います。<ruby>一<rt>いち</rt></ruby>か<ruby>月<rt>げつ</rt></ruby>に <ruby>二回<rt>にかい</rt></ruby> <ruby>姉<rt>あね</rt></ruby>に <ruby>手紙<rt>てがみ</rt></ruby>を <ruby>書<rt>か</rt></ruby>きます。<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>で <ruby>切手<rt>きって</rt></ruby>を <ruby>三枚<rt>さんまい</rt></ruby> <ruby>買<rt>か</rt></ruby>います。<ruby>全部<rt>ぜんぶ</rt></ruby>で <ruby>三百円<rt>さんびゃくえん</rt></ruby>です。<ruby>家<rt>いえ</rt></ruby>から <ruby>郵便局<rt>ゆうびんきょく</rt></ruby>まで <ruby>自転車<rt>じてんしゃ</rt></ruby>で 15<ruby>分<rt>ふん</rt></ruby> かかります。<ruby>毎日<rt>まいにち</rt></ruby> <ruby>夜<rt>よる</rt></ruby> <ruby>二時間<rt>にじかん</rt></ruby> <ruby>日本語<rt>にほんご</rt></ruby>を <ruby>勉強<rt>べんきょう</rt></ruby>します。<ruby>日本語<rt>にほんご</rt></ruby>は <ruby>難<rt>むずか</rt></ruby>しいですが、とても <ruby>楽<rt>たの</rt></ruby>しいです。",
    "questions": [
      {
        "id": "dk11-1",
        "question": "<ruby>田中<rt>たなか</rt></ruby>さんの <ruby>家族<rt>かぞく</rt></ruby>は <ruby>何人<rt>なんにん</rt></ruby>ですか。",
        "options": [
          "<ruby>五人<rt>ごにん</rt></ruby>です",
          "<ruby>三人<rt>さんにん</rt></ruby>です",
          "<ruby>四人<rt>よにん</rt></ruby>です",
          "<ruby>二人<rt>ふたり</rt></ruby>です"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Đọc hiểu số lượng]\n• Dịch nghĩa: Gia đình anh Tanaka có mấy người?\n• Quy tắc & Loại trừ: Đoạn văn ghi 「家族は四人です」, nên chọn phương án 4 người."
      },
      {
        "id": "dk11-2",
        "question": "<ruby>姉<rt>あね</rt></ruby>に <ruby>何回<rt>なんかい</rt></ruby> <ruby>手紙<rt>てがみ</rt></ruby>を <ruby>書<rt>か</rt></ruby>きますか。",
        "options": [
          "<ruby>四回<rt>よんかい</rt></ruby>",
          "<ruby>一回<rt>いっかい</rt></ruby>",
          "<ruby>三回<rt>さんかい</rt></ruby>",
          "<ruby>二回<rt>にかい</rt></ruby>"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Đọc hiểu tần suất]\n• Dịch nghĩa: Anh ấy viết thư cho chị gái mấy lần?\n• Quy tắc & Loại trừ: Đoạn văn ghi 「一か月に二回手紙を書きます」, nên chọn 2 lần."
      },
      {
        "id": "dk11-3",
        "question": "<ruby>切手<rt>きって</rt></ruby>は <ruby>全部<rt>ぜんぶ</rt></ruby>で いくらですか。",
        "options": [
          "<ruby>四百円<rt>よんひゃくえん</rt></ruby>",
          "<ruby>百円<rt>ひゃくえん</rt></ruby>",
          "<ruby>三百円<rt>さんびゃくえん</rt></ruby>",
          "<ruby>二百円<rt>にひゃくえん</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Đọc hiểu giá tiền]\n• Dịch nghĩa: Tổng cộng tiền tem là bao nhiêu?\n• Quy tắc & Loại trừ: Đoạn văn ghi 「全部で三百円です」, nên chọn 300 yên."
      },
      {
        "id": "dk11-4",
        "question": "<ruby>田中<rt>たなか</rt></ruby>さんの <ruby>家族<rt>かぞく</rt></ruby>や <ruby>毎日<rt>まいにち</rt></ruby>の <ruby>生活<rt>せいかつ</rt></ruby>で、<ruby>正<rt>ただ</rt></ruby>しい <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>毎日<rt>まいにち</rt></ruby> <ruby>二時間<rt>にじかん</rt></ruby> <ruby>勉強<rt>べんきょう</rt></ruby>します",
          "<ruby>姉<rt>あね</rt></ruby>は <ruby>日本<rt>にほん</rt></ruby>に います",
          "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>日本語<rt>にほんご</rt></ruby>が <ruby>下手<rt>へた</rt></ruby>です",
          "<ruby>家族<rt>かぞく</rt></ruby>は <ruby>五人<rt>ごにん</rt></ruby>です"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Kiểm tra nội dung]\n• Dịch nghĩa: Câu nào đúng?\n• Quy tắc & Loại trừ: Đoạn văn ghi 「毎日二時間日本語を勉強します」 là đúng, các câu khác sai về địa điểm chị gái, đánh giá năng lực và số người."
      },
      {
        "id": "dk11-5",
        "question": "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>日本語<rt>にほんご</rt></ruby>を どう <ruby>思<rt>おも</rt></ruby>いますか。",
        "options": [
          "<ruby>簡単<rt>かんたん</rt></ruby>です",
          "<ruby>難<rt>むずか</rt></ruby>しいですが、<ruby>楽<rt>たの</rt></ruby>しいです",
          "<ruby>難<rt>むずか</rt></ruby>しいです",
          "<ruby>楽<rt>たの</rt></ruby>しいです"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Trung bình | Trọng tâm: Cảm nhận]\n• Dịch nghĩa: Anh Tanaka nghĩ thế nào về tiếng Nhật?\n• Quy tắc & Loại trừ: Đoạn văn ghi 「日本語は難しいですが、楽しいです」, nên chọn phương án đầy đủ nhất."
      }
    ],
    "translation": "Tên tôi là Tanaka. Gia đình tôi có 4 người. Gồm bố mẹ, chị gái và tôi. Chị gái tôi đang ở nước ngoài. Một tháng tôi viết thư cho chị gái 2 lần. Tôi mua 3 con tem ở bưu điện. Tổng cộng là 300 yên. Từ nhà đến bưu điện đi bằng xe đạp mất 15 phút. Mỗi ngày buổi tối tôi học tiếng Nhật 2 tiếng. Tiếng Nhật khó nhưng rất vui.",
    "intro": {
      "id": "dokkai-11-start",
      "lessonId": "bai-11",
      "title": "Đọc hiểu · Bài 11 · Cơ bản",
      "subTitle": "Đồ ăn cho chuyến đi",
      "passage": "パンを みっつと りんごを ふたつ かいました。おちゃも にほん かいました。あした ともだちと ふたりで やまへ いきます。",
      "questions": [
        {
          "id": "dk11-start-1",
          "question": "パンを いくつ かいましたか。",
          "options": [
            "ひとつ",
            "よっつ",
            "ふたつ",
            "みっつ"
          ],
          "correctIdx": 3,
          "explanation": "みっつ dùng để đếm ba cái."
        },
        {
          "id": "dk11-start-2",
          "question": "なんにんで やまへ いきますか。",
          "options": [
            "さんにん",
            "ひとり",
            "よにん",
            "ふたり"
          ],
          "correctIdx": 3,
          "explanation": "ふたりで là đi thành nhóm hai người."
        }
      ],
      "translation": "Tôi đã mua ba cái bánh mì, hai quả táo và hai chai trà. Ngày mai tôi và bạn, hai người cùng đi leo núi."
    },
    "challenge": {
      "id": "dokkai-11-plus",
      "lessonId": "bai-11",
      "title": "Đọc hiểu · Bài 11 · Nâng cao",
      "subTitle": "Chuẩn bị đồ ăn cho buổi dã ngoại",
      "passage": "わたしたちは一か月に一かい、みんなでピクニックをします。あしたは、おとこの人が<ruby>三人<rt>さんにん</rt></ruby>、おんなの人が<ruby>二人<rt>ふたり</rt></ruby>、ぜんぶで<ruby>五人<rt>ごにん</rt></ruby>です。きょう、わたしはおにぎりを十こつくりました。そして、サンドイッチを五こかいました。のみものは、おちゃが五ほんと、オレンジジュースが三ほんあります。\nやまださんはあまいものがきらいですから、ケーキは四こだけかいました。あしたは十一時から<ruby>二時間<rt>にじかん</rt></ruby>くらい、こうえんの大きな木の下でひるごはんをたべます。おさらも五まいあります。",
      "questions": [
        {
          "id": "dk11-plus-1",
          "question": "どうしてケーキを四こだけかいましたか。",
          "options": [
            "みせにケーキが四こだけありましたから",
            "おとこの人が<ruby>三人<rt>さんにん</rt></ruby>だけいますから",
            "<ruby>五人<rt>ごにん</rt></ruby>いますが、<ruby>一人<rt>ひとり</rt></ruby>はあまいものがきらいですから",
            "おにぎりが五こだけありますから"
          ],
          "correctIdx": 2,
          "explanation": "Nhóm có tất cả năm người nhưng bạn Yamada không thích đồ ngọt nên tác giả chỉ mua bốn cái bánh ngọt cho bốn người còn lại."
        },
        {
          "id": "dk11-plus-2",
          "question": "ただしいぶんはどれですか。",
          "options": [
            "一しゅうかんに一かい、みんなでこうえんへいきます",
            "オレンジジュースは五ほんあります。",
            "おにぎりは一人一つだけあります",
            "十一時から<ruby>一時<rt>いちじ</rt></ruby>ごろまで、こうえんでひるごはんをたべます"
          ],
          "correctIdx": 3,
          "explanation": "Cả nhóm ăn trưa từ 11 giờ trong khoảng 2 tiếng tức đến khoảng 1 giờ chiều. Nước cam chỉ có 3 chai, cơm nắm có 10 cái và đi mỗi tháng 1 lần."
        },
        {
          "id": "dk11-plus-3",
          "question": "おにぎりをみんなにおなじかずずつくばります。<ruby>一人<rt>ひとり</rt></ruby>なんこですか。",
          "options": [
            "三こ",
            "五こ",
            "一こ",
            "二こ"
          ],
          "correctIdx": 3,
          "explanation": "Có mười cơm nắm cho năm người. Chia đều thì mỗi người nhận hai."
        },
        {
          "id": "dk11-plus-4",
          "question": "おちゃとジュースはぜんぶでなんぼんありますか。",
          "options": [
            "じゅっぽん",
            "はっぽん",
            "ごほん",
            "さんぼん"
          ],
          "correctIdx": 1,
          "explanation": "Năm chai trà cộng ba chai nước cam là tám chai."
        },
        {
          "id": "dk11-plus-5",
          "question": "みんなでピクニックをするのは、どのくらいのペースですか。",
          "options": [
            "一年に一かい",
            "一か月に一かい",
            "一しゅうかんに一かい",
            "一か月に五かい"
          ],
          "correctIdx": 1,
          "explanation": "Câu đầu nêu tần suất đi dã ngoại. Con số năm chỉ số người tham gia ngày mai."
        }
      ],
      "translation": "Mỗi tháng một lần, chúng tôi cùng nhau đi dã ngoại. Ngày mai có ba bạn nam, hai bạn nữ, tổng cộng là năm người. Hôm nay, tôi đã làm mười nắm cơm. Và tôi đã mua năm cái bánh mì kẹp. Đồ uống thì có năm chai trà và ba chai nước cam. Vì bạn Yamada ghét đồ ngọt nên tôi chỉ mua bốn cái bánh ngọt thôi. Ngày mai, chúng tôi sẽ ăn trưa dưới gốc cây lớn trong công viên từ mười một giờ khoảng hai tiếng. Đĩa cũng có năm cái."
    }
  },
  {
    "id": "dokkai-12",
    "lessonId": "bai-12",
    "title": "Bài Đọc Hiểu - Bài 12 Minna",
    "subTitle": "Bài viết ngắn so sánh thời tiết hai thành phố (Weather & city comparison note)",
    "description": "Đọc đoạn văn ngắn so sánh thời tiết giữa Tokyo và Sapporo để luyện tập cấu trúc so sánh và thì quá khứ.",
    "passage": "<ruby>私<rt>わたし</rt></ruby>は <ruby>昨日<rt>きのう</rt></ruby> <ruby>東京<rt>とうきょう</rt></ruby>から <ruby>札幌<rt>さっぽろ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました。<ruby>東京<rt>とうきょう</rt></ruby>は <ruby>暖<rt>あたた</rt></ruby>かかったです。<ruby>東京<rt>とうきょう</rt></ruby>の <ruby>天気<rt>てんき</rt></ruby>は <ruby>雨<rt>あめ</rt></ruby>でした。しかし、<ruby>札幌<rt>さっぽろ</rt></ruby>は とても <ruby>寒<rt>さむ</rt></ruby>かったです。<ruby>札幌<rt>さっぽろ</rt></ruby>の <ruby>天気<rt>てんき</rt></ruby>は <ruby>雪<rt>ゆき</rt></ruby>でした。<ruby>札幌<rt>さっぽろ</rt></ruby>は <ruby>東京<rt>とうきょう</rt></ruby>より ずっと <ruby>寒<rt>さむ</rt></ruby>いです。<ruby>札幌<rt>さっぽろ</rt></ruby>の ほうが <ruby>冬<rt>ふゆ</rt></ruby>の <ruby>季節<rt>きせつ</rt></ruby>が <ruby>長<rt>なが</rt></ruby>いです。<ruby>町<rt>まち</rt></ruby>の <ruby>料理<rt>りょうり</rt></ruby>も とても おいしかったです。ホテルも <ruby>静<rt>しず</rt></ruby>かでした。<ruby>私<rt>わたし</rt></ruby>は <ruby>東京<rt>とうきょう</rt></ruby>より <ruby>札幌<rt>さっぽろ</rt></ruby>の ほうが <ruby>好<rt>す</rt></ruby>きです。",
    "questions": [
      {
        "id": "dk12-1",
        "question": "<ruby>昨日<rt>きのう</rt></ruby>の <ruby>東京<rt>とうきょう</rt></ruby>の <ruby>天気<rt>てんき</rt></ruby>は <ruby>何<rt>なん</rt></ruby>でしたか。",
        "options": [
          "<ruby>雨<rt>あめ</rt></ruby>です",
          "<ruby>暖<rt>あたた</rt></ruby>かいです",
          "<ruby>寒<rt>さむ</rt></ruby>いです",
          "<ruby>雪<rt>ゆき</rt></ruby>です"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Tìm thông tin trong bài]\n• Dịch nghĩa: Thời tiết ở Tokyo hôm qua là gì?\n• Quy tắc & Loại trừ: Bài viết ghi rõ 「東京の天気は雨でした」 nên đáp án là 「雨です」."
      },
      {
        "id": "dk12-2",
        "question": "<ruby>札幌<rt>さっぽろ</rt></ruby>と <ruby>東京<rt>とうきょう</rt></ruby>は どちらが <ruby>寒<rt>さむ</rt></ruby>いですか。",
        "options": [
          "どちらも <ruby>寒<rt>さむ</rt></ruby>いです",
          "<ruby>札幌<rt>さっぽろ</rt></ruby>の ほうが <ruby>寒<rt>さむ</rt></ruby>いです",
          "どちらも <ruby>寒<rt>さむ</rt></ruby>くないです",
          "<ruby>東京<rt>とうきょう</rt></ruby>の ほうが <ruby>寒<rt>さむ</rt></ruby>いです"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • So sánh | Độ khó: Dễ | Trọng tâm: Cấu trúc so sánh hơn]\n• Dịch nghĩa: Sapporo và Tokyo, nơi nào lạnh hơn?\n• Quy tắc & Loại trừ: Bài viết ghi 「札幌は東京よりずっと寒いです」, nghĩa là Sapporo lạnh hơn."
      },
      {
        "id": "dk12-3",
        "question": "<ruby>札幌<rt>さっぽろ</rt></ruby>の <ruby>冬<rt>ふゆ</rt></ruby>の <ruby>季節<rt>きせつ</rt></ruby>は どうですか。",
        "options": [
          "<ruby>短<rt>みじか</rt></ruby>いです",
          "<ruby>暖<rt>あたた</rt></ruby>かいです",
          "<ruby>寒<rt>さむ</rt></ruby>くないです",
          "<ruby>長<rt>なが</rt></ruby>いです"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Tính từ]\n• Dịch nghĩa: Mùa đông ở Sapporo thế nào?\n• Quy tắc & Loại trừ: Bài viết ghi 「札幌のほうが冬の季節が長いです」 nên đáp án là 「長いです」."
      },
      {
        "id": "dk12-4",
        "question": "<ruby>昨日<rt>きのう</rt></ruby>の <ruby>東京<rt>とうきょう</rt></ruby>と <ruby>札幌<rt>さっぽろ</rt></ruby>の <ruby>天気<rt>てんき</rt></ruby>で、<ruby>正<rt>ただ</rt></ruby>しい <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "<ruby>札幌<rt>さっぽろ</rt></ruby>は <ruby>東京<rt>とうきょう</rt></ruby>より <ruby>暖<rt>あたた</rt></ruby>かいです",
          "<ruby>札幌<rt>さっぽろ</rt></ruby>は <ruby>暖<rt>あたた</rt></ruby>かかったです",
          "<ruby>私<rt>わたし</rt></ruby>は <ruby>札幌<rt>さっぽろ</rt></ruby>の ほうが <ruby>好<rt>す</rt></ruby>きです",
          "<ruby>東京<rt>とうきょう</rt></ruby>は <ruby>雪<rt>ゆき</rt></ruby>でした"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Câu nào đúng?\n• Quy tắc & Loại trừ: Câu 「私は札幌のほうが好きです」 khớp hoàn toàn với câu cuối của bài viết."
      },
      {
        "id": "dk12-5",
        "question": "この <ruby>人<rt>ひと</rt></ruby>は どこへ <ruby>行<rt>い</rt></ruby>きましたか。",
        "options": [
          "<ruby>東京<rt>とうきょう</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました",
          "<ruby>東京<rt>とうきょう</rt></ruby>と <ruby>札幌<rt>さっぽろ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました",
          "どこも <ruby>行<rt>い</rt></ruby>きませんでした",
          "<ruby>札幌<rt>さっぽろ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nội dung chính | Độ khó: Dễ | Trọng tâm: Hành động]\n• Dịch nghĩa: Người này đã đi đâu?\n• Quy tắc & Loại trừ: Câu đầu bài viết ghi 「私は昨日東京から札幌へ行きました」, hành động chính là đi đến Sapporo."
      }
    ],
    "translation": "Tôi đã đi từ Tokyo đến Sapporo vào ngày hôm qua. Tokyo đã ấm áp. Thời tiết ở Tokyo là mưa. Tuy nhiên, Sapporo thì rất lạnh. Thời tiết ở Sapporo là tuyết. Sapporo lạnh hơn Tokyo rất nhiều. Mùa đông ở Sapporo dài hơn. Món ăn của thị trấn cũng rất ngon. Khách sạn cũng yên tĩnh. Tôi thích Sapporo hơn Tokyo.",
    "intro": {
      "id": "dokkai-12-start",
      "lessonId": "bai-12",
      "title": "Đọc hiểu · Bài 12 · Cơ bản",
      "subTitle": "Hai mùa ở quê",
      "passage": "ふるさとの ふゆは とても さむかったです。とうきょうの ふゆより ゆきが おおかったです。わたしは ふゆより はるの ほうが すきです。",
      "questions": [
        {
          "id": "dk12-start-1",
          "question": "ふるさとの ふゆは どうでしたか。",
          "options": [
            "さむかったです",
            "あたたかかったです",
            "すずしかったです",
            "あつかったです"
          ],
          "correctIdx": 0,
          "explanation": "さむかった là quá khứ của lạnh."
        },
        {
          "id": "dk12-start-2",
          "question": "どの きせつが すきですか。",
          "options": [
            "なつ",
            "あき",
            "はる",
            "ふゆ"
          ],
          "correctIdx": 2,
          "explanation": "Phía trước のほうが là mùa được thích hơn."
        }
      ],
      "translation": "Mùa đông ở quê tôi rất lạnh và có nhiều tuyết hơn mùa đông ở Tokyo. Tôi thích mùa xuân hơn mùa đông."
    },
    "challenge": {
      "id": "dokkai-12-plus",
      "lessonId": "bai-12",
      "title": "Đọc hiểu · Bài 12 · Nâng cao",
      "subTitle": "So sánh hai chuyến đi mùa hè và mùa thu",
      "passage": "きょねんのなつ、かぞくとおきなわへいきました。とてもあつかったですが、うみはきれいでした。でも、まちはにぎやかでした。ことしのあきは、ともだちときょうとへいきました。きょうとはおきなわよりすずしかったです。そして、しずかでした。\nもみじもきれいでした。おきなわときょうととどちらがたのしかったですか。どちらもたのしかったですが、きょうとのほうがよかったです。あつくなかったですから。きせつのなかで、あきがいちばんすきです。",
      "questions": [
        {
          "id": "dk12-plus-1",
          "question": "どうしてきょうとのほうがよかったですか。",
          "options": [
            "おきなわよりうみがきれいでしたから",
            "あつかったですが、まちがにぎやかでしたから",
            "おきなわよりすずしかったですから。",
            "かぞくといっしょにいきましたから"
          ],
          "correctIdx": 2,
          "explanation": "Tác giả thích chuyến đi Kyoto hơn vì ở đó mát hơn Okinawa, không bị nóng và yên tĩnh, khác với Okinawa nóng và náo nhiệt."
        },
        {
          "id": "dk12-plus-2",
          "question": "ただしいぶんはどれですか。",
          "options": [
            "わたしはあきがいちばんすきです。ことしきょうとへいきました。",
            "おきなわはきょうとよりしずかでした。",
            "きょねんのなつ、ともだちとおきなわへいきました。",
            "おきなわはたのしくなかったですが、きょうとはたのしかったです。"
          ],
          "correctIdx": 0,
          "explanation": "Tác giả thích mùa thu nhất và năm nay đã đi Kyoto cùng bạn bè, Okinawa đi cùng gia đình, náo nhiệt hơn và cả hai chuyến đều vui."
        },
        {
          "id": "dk12-plus-3",
          "question": "かぞくといっしょにいったのはいつ、どこですか。",
          "options": [
            "ことしのあき、きょうと",
            "きょねんのなつ、おきなわ",
            "きょねんのなつ、きょうと",
            "ことしのあき、おきなわ"
          ],
          "correctIdx": 1,
          "explanation": "Chuyến đi cùng gia đình là chuyến mùa hè năm ngoái ở Okinawa."
        },
        {
          "id": "dk12-plus-4",
          "question": "にぎやかだったのはどちらですか。",
          "options": [
            "どちらもにぎやかでした",
            "どちらもしずかでした",
            "きょうとのまち",
            "おきなわのまち"
          ],
          "correctIdx": 3,
          "explanation": "Thành phố ở Okinawa náo nhiệt, còn Kyoto được miêu tả là yên tĩnh."
        },
        {
          "id": "dk12-plus-5",
          "question": "二つのりょこうで、なにがきれいでしたか。",
          "options": [
            "二つのまちのうみ",
            "おきなわのやまときょうとのさくら",
            "おきなわのうみときょうとのもみじ",
            "おきなわのもみじときょうとのうみ"
          ],
          "correctIdx": 2,
          "explanation": "Người kể khen biển ở Okinawa và lá đỏ ở Kyoto."
        }
      ],
      "translation": "Mùa hè năm ngoái, tôi đã đi Okinawa cùng gia đình. Trời rất nóng nhưng biển thì đẹp. Thế nhưng thành phố lại náo nhiệt. Mùa thu năm nay, tôi đã đi Kyoto cùng bạn bè. Kyoto mát hơn Okinawa. Và nơi đó cũng yên tĩnh. Lá đỏ mùa thu cũng đẹp. Giữa Okinawa và Kyoto thì nơi nào vui hơn? Cả hai chuyến đều vui, nhưng tôi thích Kyoto hơn vì trời không nóng. Trong các mùa, tôi thích nhất là mùa thu."
    }
  },
  {
    "id": "dokkai-13",
    "lessonId": "bai-13",
    "title": "Bài Đọc Hiểu - Bài 13 Minna",
    "subTitle": "Menu & thực đơn cơm trưa quán ăn (Restaurant lunch menu & order note)",
    "description": "Đọc hiểu thực đơn và ghi chú gọi món tại một nhà hàng Nhật Bản để luyện tập cấu trúc mục đích và mong muốn.",
    "passage": "<ruby>今日<rt>きょう</rt></ruby>の <ruby>昼<rt>ひる</rt></ruby>ごはんは <ruby>駅<rt>えき</rt></ruby>の <ruby>近<rt>ちか</rt></ruby>くの <ruby>食堂<rt>しょくどう</rt></ruby>で <ruby>定食<rt>ていしょく</rt></ruby>を <ruby>食<rt>た</rt></ruby>べます。<ruby>牛丼<rt>ぎゅうどん</rt></ruby>は 500<ruby>円<rt>えん</rt></ruby>です。<ruby>魚<rt>さかな</rt></ruby>の <ruby>定食<rt>ていしょく</rt></ruby>は 800<ruby>円<rt>えん</rt></ruby>です。<ruby>私<rt>わたし</rt></ruby>は <ruby>魚<rt>さかな</rt></ruby>が <ruby>食<rt>た</rt></ruby>べたいです。<ruby>友達<rt>ともだち</rt></ruby>は <ruby>牛丼<rt>ぎゅうどん</rt></ruby>が <ruby>食<rt>た</rt></ruby>べたいです。<ruby>二人<rt>ふたり</rt></ruby>で <ruby>店<rt>みせ</rt></ruby>へ <ruby>食事<rt>しょくじ</rt></ruby>に <ruby>行<rt>い</rt></ruby>きます。<ruby>店<rt>みせ</rt></ruby>は とても にぎやかです。<ruby>二人<rt>ふたり</rt></ruby>で <ruby>注文<rt>ちゅうもん</rt></ruby>を します。お<ruby>金<rt>かね</rt></ruby>は <ruby>別々<rt>べつべつ</rt></ruby>に <ruby>払<rt>はら</rt></ruby>います。<ruby>料理<rt>りょうり</rt></ruby>が <ruby>来<rt>き</rt></ruby>ますから、<ruby>少々<rt>しょうしょう</rt></ruby> <ruby>待<rt>ま</rt></ruby>ちます。",
    "questions": [
      {
        "id": "dk13-1",
        "question": "<ruby>魚<rt>さかな</rt></ruby>の <ruby>定食<rt>ていしょく</rt></ruby>は いくらですか。",
        "options": [
          "<ruby>無料<rt>むりょう</rt></ruby>",
          "800<ruby>円<rt>えん</rt></ruby>",
          "500<ruby>円<rt>えん</rt></ruby>",
          "1300<ruby>円<rt>えん</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Thông tin giá cả]\n• Dịch nghĩa: Cơm phần cá giá bao nhiêu?\n• Quy tắc & Loại trừ: Trong bài ghi rõ 「魚の定食は800円です」, nên chọn phương án tương ứng."
      },
      {
        "id": "dk13-2",
        "question": "<ruby>友達<rt>ともだち</rt></ruby>は <ruby>何<rt>なに</rt></ruby>を <ruby>食<rt>た</rt></ruby>べたいですか。",
        "options": [
          "<ruby>定食<rt>ていしょく</rt></ruby>",
          "<ruby>魚<rt>さかな</rt></ruby>",
          "<ruby>肉<rt>にく</rt></ruby>",
          "<ruby>牛丼<rt>ぎゅうどん</rt></ruby>"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Mong muốn của người khác]\n• Dịch nghĩa: Bạn của tôi muốn ăn gì?\n• Quy tắc & Loại trừ: Bài viết ghi 「友達は牛丼が食べたいです」, khớp với phương án đã chọn."
      },
      {
        "id": "dk13-3",
        "question": "<ruby>二人<rt>ふたり</rt></ruby>は <ruby>一緒<rt>いっしょ</rt></ruby>に <ruby>払<rt>はら</rt></ruby>いますか。",
        "options": [
          "いいえ、<ruby>別々<rt>べつべつ</rt></ruby>に <ruby>払<rt>はら</rt></ruby>います",
          "はい、<ruby>払<rt>はら</rt></ruby>います",
          "いいえ、<ruby>店<rt>みせ</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>が <ruby>払<rt>はら</rt></ruby>います",
          "わかりません"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Phủ định | Độ khó: Trung bình | Trọng tâm: Cách thanh toán]\n• Dịch nghĩa: Hai người có trả tiền cùng nhau không?\n• Quy tắc & Loại trừ: Bài viết ghi 「別々に払います」 (trả riêng), nên phủ định câu hỏi và chọn cách trả tiền đúng."
      },
      {
        "id": "dk13-4",
        "question": "<ruby>今日<rt>きょう</rt></ruby>の <ruby>昼<rt>ひる</rt></ruby>ごはんや <ruby>店<rt>みせ</rt></ruby>での <ruby>食事<rt>しょくじ</rt></ruby>で、<ruby>正<rt>ただ</rt></ruby>しい <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "<ruby>魚<rt>さかな</rt></ruby>は 500<ruby>円<rt>えん</rt></ruby>です",
          "<ruby>友達<rt>ともだち</rt></ruby>は <ruby>魚<rt>さかな</rt></ruby>を <ruby>食<rt>た</rt></ruby>べたいです",
          "<ruby>二人<rt>ふたり</rt></ruby>で <ruby>店<rt>みせ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます",
          "<ruby>私<rt>わたし</rt></ruby>は <ruby>牛丼<rt>ぎゅうどん</rt></ruby>を <ruby>食<rt>た</rt></ruby>べます"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Câu nào đúng?\n• Quy tắc & Loại trừ: 「二人で店へ行きます」 khớp với nội dung bài. Các câu khác sai về giá hoặc mong muốn của nhân vật."
      },
      {
        "id": "dk13-5",
        "question": "<ruby>二人<rt>ふたり</rt></ruby>は <ruby>何<rt>なに</rt></ruby>を しに <ruby>店<rt>みせ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きますか。",
        "options": [
          "<ruby>食事<rt>しょくじ</rt></ruby>に",
          "<ruby>魚<rt>さかな</rt></ruby>を <ruby>買<rt>か</rt></ruby>いに",
          "<ruby>牛丼<rt>ぎゅうどん</rt></ruby>を <ruby>作<rt>つく</rt></ruby>りに",
          "<ruby>散歩<rt>さんぽ</rt></ruby>に"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Mục đích | Độ khó: Dễ | Trọng tâm: Mục đích di chuyển]\n• Dịch nghĩa: Hai người đi đến quán để làm gì?\n• Quy tắc & Loại trừ: Bài viết ghi 「店へ食事に行きます」, nên chọn phương án 「食事に」."
      }
    ],
    "translation": "Bữa trưa hôm nay chúng tôi ăn cơm phần ở nhà ăn gần nhà ga. Cơm bò hầm giá 500 yên. Cơm phần cá giá 800 yên. Tôi muốn ăn cá. Bạn tôi muốn ăn cơm bò hầm. Hai người chúng tôi đi đến quán để dùng bữa. Quán rất náo nhiệt. Hai người chúng tôi gọi món. Tiền thì trả riêng. Vì món ăn sắp ra nên chúng tôi đợi một chút.",
    "intro": {
      "id": "dokkai-13-start",
      "lessonId": "bai-13",
      "title": "Đọc hiểu · Bài 13 · Cơ bản",
      "subTitle": "Đi mua sắm",
      "passage": "あたらしい くつが ほしいです。どようびに デパートへ くつを かいに いきます。かいものの あとで、つめたい ジュースを のみたいです。",
      "questions": [
        {
          "id": "dk13-start-1",
          "question": "なにが ほしいですか。",
          "options": [
            "かばん",
            "ぼうし",
            "とけい",
            "くつ"
          ],
          "correctIdx": 3,
          "explanation": "くつがほしい nghĩa là muốn có giày."
        },
        {
          "id": "dk13-start-2",
          "question": "なにを のみたいですか。",
          "options": [
            "コーヒー",
            "ジュース",
            "おちゃ",
            "みず"
          ],
          "correctIdx": 1,
          "explanation": "のみたい cho biết đồ uống mong muốn."
        }
      ],
      "translation": "Tôi muốn có giày mới. Thứ bảy tôi đến trung tâm thương mại mua giày. Mua sắm xong tôi muốn uống nước ép lạnh."
    },
    "challenge": {
      "id": "dokkai-13-plus",
      "lessonId": "bai-13",
      "title": "Đọc hiểu · Bài 13 · Nâng cao",
      "subTitle": "Chọn quà cho gia đình trong ngân sách",
      "passage": "あした、くにへかえります。デパートへおみやげをかいにいきます。わたしのさいふに五千円だけあります。ははに<ruby>千円<rt>せんえん</rt></ruby>のハンカチをあげたいです。ちちにとけいをあげたいですが、たかいですから、二千円のネクタイをあげたいです。\nそして、いもうとに千五百円のおかしをかいたいです。わたしもあたらしいかばんがほしいです。くつもほしいです。でも、きょうはかいません。のこりの五百円で、ともだちとコーヒーをのみにきっさてんへいきます。",
      "questions": [
        {
          "id": "dk13-plus-1",
          "question": "きょう、わたしはどうしてかばんやくつをかいませんか。",
          "options": [
            "あたらしいかばんもくつもほしくないですから",
            "さいふのなかに五百円だけありますから",
            "かぞくのおみやげに四千五百円かかりますから",
            "ちちにとけいをかいますから"
          ],
          "correctIdx": 2,
          "explanation": "Trong ví chỉ có 5000 yên, mua quà cho mẹ (1000 yên), bố (2000 yên) và em gái (1500 yên) đã hết 4500 yên, nên hôm nay tác giả không mua túi hay giày cho mình."
        },
        {
          "id": "dk13-plus-2",
          "question": "ただしいぶんはどれですか。",
          "options": [
            "ともだちといっしょにおみやげをかいます。",
            "ちちのおみやげはいもうとのより五百円たかいです。",
            "ははにおみやげをかいません。",
            "ちちにたかいとけいをかいます。"
          ],
          "correctIdx": 1,
          "explanation": "Quà tặng bố là cà vạt 2000 yên, đắt hơn bánh kẹo 1500 yên của em gái đúng 500 yên. Tác giả tự đi mua quà rồi mới đi cà phê với bạn."
        },
        {
          "id": "dk13-plus-3",
          "question": "ちちにとけいをかいません。どうしてですか。",
          "options": [
            "ちちはもうもっていますから",
            "ちちはとけいがきらいですから",
            "ねだんがたかいですから",
            "うりばがありませんから"
          ],
          "correctIdx": 2,
          "explanation": "Người kể muốn mua đồng hồ nhưng thấy giá cao nên chuyển sang cà vạt."
        },
        {
          "id": "dk13-plus-4",
          "question": "ははといもうとのおみやげは、あわせていくらですか。",
          "options": [
            "二千五百円",
            "三千円",
            "四千五百円",
            "三千五百円"
          ],
          "correctIdx": 0,
          "explanation": "Khăn tay của mẹ giá 1.000 yên và bánh của em gái giá 1.500 yên."
        },
        {
          "id": "dk13-plus-5",
          "question": "かいもののあとで、のこりのお金をどうしますか。",
          "options": [
            "ともだちとコーヒーをのみます",
            "じぶんのくつをかいます",
            "ははにおかしをかいます",
            "ちちにとけいをかいます"
          ],
          "correctIdx": 0,
          "explanation": "Người kể dành 500 yên còn lại để uống cà phê cùng bạn."
        }
      ],
      "translation": "Ngày mai tôi sẽ về nước. Tôi đi trung tâm thương mại để mua quà. Trong ví của tôi chỉ có năm nghìn yên. Tôi muốn tặng mẹ chiếc khăn tay một nghìn yên. Tôi muốn tặng bố đồng hồ nhưng vì đắt nên tôi muốn tặng chiếc cà vạt hai nghìn yên. Và tôi muốn mua bánh kẹo một nghìn năm trăm yên cho em gái. Tôi cũng muốn có túi xách mới. Tôi cũng muốn có cả giày nữa. Nhưng hôm nay tôi không mua. Với năm trăm yên còn lại, tôi đi quán cà phê uống cà phê cùng bạn."
    }
  },
  {
    "id": "dokkai-14",
    "lessonId": "bai-14",
    "title": "Bài Đọc Hiểu - Bài 14 Minna",
    "subTitle": "Bảng hướng dẫn quy trình máy bán vé / ATM (Ticket machine step-by-step guide)",
    "description": "Đọc bảng hướng dẫn sử dụng máy bán vé tự động và trả lời câu hỏi về trình tự thao tác.",
    "passage": "<ruby>駅<rt>えき</rt></ruby>の <ruby>切符<rt>きっぷ</rt></ruby>の <ruby>自動<rt>じどう</rt></ruby><ruby>販売機<rt>はんばいき</rt></ruby>の <ruby>案内<rt>あんない</rt></ruby>です。まず、<ruby>上<rt>うえ</rt></ruby>の <ruby>地図<rt>ちず</rt></ruby>を <ruby>見<rt>み</rt></ruby>て、<ruby>行<rt>い</rt></ruby>き<ruby>先<rt>さき</rt></ruby>の <ruby>料金<rt>りょうきん</rt></ruby>を <ruby>確認<rt>かくにん</rt></ruby>して ください。<ruby>次<rt>つぎ</rt></ruby>に、<ruby>画面<rt>がめん</rt></ruby>の <ruby>料金<rt>りょうきん</rt></ruby>ボタンを <ruby>押<rt>お</rt></ruby>して ください。そして、お<ruby>金<rt>かね</rt></ruby>を <ruby>入<rt>い</rt></ruby>れて ください。<ruby>切符<rt>きっぷ</rt></ruby>と <ruby>釣<rt>つ</rt></ruby>り<ruby>銭<rt>せん</rt></ruby>が <ruby>出<rt>で</rt></ruby>て いますから、<ruby>取<rt>と</rt></ruby>って ください。<ruby>領収書<rt>りょうしゅうしょ</rt></ruby>が <ruby>必要<rt>ひつよう</rt></ruby>な <ruby>人<rt>ひと</rt></ruby>は、<ruby>最後<rt>さいご</rt></ruby>に <ruby>領収書<rt>りょうしゅうしょ</rt></ruby>ボタンを <ruby>押<rt>お</rt></ruby>して ください。これで <ruby>終<rt>お</rt></ruby>わりです。",
    "questions": [
      {
        "id": "dk14-1",
        "question": "<ruby>最初<rt>さいしょ</rt></ruby>に <ruby>何<rt>なに</rt></ruby>を しますか。",
        "options": [
          "<ruby>料金<rt>りょうきん</rt></ruby>を <ruby>確認<rt>かくにん</rt></ruby>します",
          "<ruby>切符<rt>きっぷ</rt></ruby>を <ruby>取<rt>と</rt></ruby>ります",
          "ボタンを <ruby>押<rt>お</rt></ruby>します",
          "お<ruby>金<rt>かね</rt></ruby>を <ruby>入<rt>い</rt></ruby>れます"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Trình tự thao tác]\n• Dịch nghĩa: Đầu tiên bạn làm gì? / Xác nhận giá tiền.\n• Quy tắc & Loại trừ: Theo văn bản, bước đầu tiên là nhìn bản đồ và xác nhận giá tiền."
      },
      {
        "id": "dk14-2",
        "question": "<ruby>料金<rt>りょうきん</rt></ruby>ボタンを <ruby>押<rt>お</rt></ruby>した <ruby>後<rt>あと</rt></ruby>、<ruby>何<rt>なに</rt></ruby>を しますか。",
        "options": [
          "<ruby>切符<rt>きっぷ</rt></ruby>を <ruby>取<rt>と</rt></ruby>ります",
          "<ruby>領収書<rt>りょうしゅうしょ</rt></ruby>を <ruby>取<rt>と</rt></ruby>ります",
          "お<ruby>金<rt>かね</rt></ruby>を <ruby>入<rt>い</rt></ruby>れます",
          "<ruby>地図<rt>ちず</rt></ruby>を <ruby>見<rt>み</rt></ruby>ます"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Trình tự | Độ khó: Dễ | Trọng tâm: Trình tự thao tác]\n• Dịch nghĩa: Sau khi nhấn nút giá tiền, bạn làm gì? / Cho tiền vào.\n• Quy tắc & Loại trừ: Văn bản ghi: \"Tiếp theo nhấn nút... Sau đó cho tiền vào\"."
      },
      {
        "id": "dk14-3",
        "question": "<ruby>領収書<rt>りょうしゅうしょ</rt></ruby>は <ruby>誰<rt>だれ</rt></ruby>が <ruby>押<rt>お</rt></ruby>しますか。",
        "options": [
          "<ruby>切符<rt>きっぷ</rt></ruby>を <ruby>買<rt>か</rt></ruby>わない <ruby>人<rt>ひと</rt></ruby>",
          "<ruby>必要<rt>ひつよう</rt></ruby>な <ruby>人<rt>ひと</rt></ruby>",
          "お<ruby>金<rt>かね</rt></ruby>を <ruby>入<rt>い</rt></ruby>れない <ruby>人<rt>ひと</rt></ruby>",
          "みんな"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Ngoại lệ | Độ khó: Trung bình | Trọng tâm: Đối tượng thực hiện]\n• Dịch nghĩa: Ai nhấn nút hóa đơn? / Người cần nó.\n• Quy tắc & Loại trừ: Văn bản ghi rõ: \"Người cần hóa đơn thì hãy nhấn nút\"."
      },
      {
        "id": "dk14-4",
        "question": "<ruby>切符<rt>きっぷ</rt></ruby>と お<ruby>金<rt>かね</rt></ruby>と <ruby>領収書<rt>りょうしゅうしょ</rt></ruby>の <ruby>案内<rt>あんない</rt></ruby>で、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>切符<rt>きっぷ</rt></ruby>を <ruby>取<rt>と</rt></ruby>って、お<ruby>金<rt>かね</rt></ruby>を <ruby>入<rt>い</rt></ruby>れます",
          "<ruby>領収書<rt>りょうしゅうしょ</rt></ruby>は <ruby>全員<rt>ぜんいん</rt></ruby>が <ruby>取<rt>と</rt></ruby>ります",
          "お<ruby>金<rt>かね</rt></ruby>を <ruby>入<rt>い</rt></ruby>れて、ボタンを <ruby>押<rt>お</rt></ruby>します",
          "<ruby>料金<rt>りょうきん</rt></ruby>を <ruby>確認<rt>かくにん</rt></ruby>して、ボタンを <ruby>押<rt>お</rt></ruby>します"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Nội dung bài đọc]\n• Dịch nghĩa: Câu nào đúng với nội dung? / Xác nhận giá tiền rồi nhấn nút.\n• Quy tắc & Loại trừ: Các phương án khác sai trình tự hoặc sai đối tượng."
      },
      {
        "id": "dk14-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>は <ruby>何<rt>なに</rt></ruby>について ですか。",
        "options": [
          "<ruby>駅<rt>えき</rt></ruby>の <ruby>地図<rt>ちず</rt></ruby>の <ruby>案内<rt>あんない</rt></ruby>",
          "<ruby>切符<rt>きっぷ</rt></ruby>の <ruby>自動<rt>じどう</rt></ruby><ruby>販売機<rt>はんばいき</rt></ruby>の <ruby>案内<rt>あんない</rt></ruby>",
          "お<ruby>金<rt>かね</rt></ruby>と <ruby>釣<rt>つ</rt></ruby>り<ruby>銭<rt>せん</rt></ruby>の <ruby>案内<rt>あんない</rt></ruby>",
          "<ruby>領収書<rt>りょうしゅうしょ</rt></ruby>の ボタンの <ruby>案内<rt>あんない</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Chủ đề]\n• Dịch nghĩa: Bài này nói về cái gì? - Hướng dẫn máy bán vé tự động.\n• Quy tắc & Loại trừ: Câu đầu tiên của bài đã nêu rõ đây là hướng dẫn về máy bán vé tự động."
      }
    ],
    "translation": "Đây là hướng dẫn máy bán vé tự động ở nhà ga. Đầu tiên, hãy nhìn bản đồ phía trên và xác nhận giá tiền đến nơi cần đến. Tiếp theo, hãy nhấn nút giá tiền trên màn hình. Sau đó, hãy cho tiền vào. Vé và tiền thừa đang đi ra, nên hãy lấy đi. Người nào cần hóa đơn thì cuối cùng hãy nhấn nút hóa đơn. Như vậy là kết thúc.",
    "intro": {
      "id": "dokkai-14-start",
      "lessonId": "bai-14",
      "title": "Đọc hiểu · Bài 14 · Cơ bản",
      "subTitle": "Trong lớp học",
      "passage": "いま みんなで ポスターを つくっています。サラさんは えを かいています。トムさん、あの はさみを とってください。かみは この はこの なかです。",
      "questions": [
        {
          "id": "dk14-start-1",
          "question": "サラさんは なにを していますか。",
          "options": [
            "ほんを よんでいます",
            "えを かいています",
            "うたっています",
            "かみを きっています"
          ],
          "correctIdx": 1,
          "explanation": "Vている chỉ việc Sara đang làm."
        },
        {
          "id": "dk14-start-2",
          "question": "トムさんは なにを とりますか。",
          "options": [
            "ペン",
            "はさみ",
            "はこ",
            "かみ"
          ],
          "correctIdx": 1,
          "explanation": "Người nói dùng ください để nhờ lấy kéo."
        }
      ],
      "translation": "Cả nhóm đang làm áp phích. Sara đang vẽ tranh. Tom, hãy lấy giúp tôi cái kéo kia. Giấy ở trong hộp này."
    },
    "challenge": {
      "id": "dokkai-14-plus",
      "lessonId": "bai-14",
      "title": "Đọc hiểu · Bài 14 · Nâng cao",
      "subTitle": "Hướng dẫn sử dụng máy sao chép ở văn phòng",
      "passage": "ミラーさん、いまわたしがコピーきをつかっています。あと五分くらいかかりますから、ここですこしまってください。いま、つくえのうえのメモをよんでください。まず、かみをここにおいてください。つぎに、みぎのボタンでまいすうをえらんでください。\nそして、あおいボタンをおしてください。あ、もうおわりました。いま、ぜんぶのかみをとっています。では、ミラーさん、どうぞつかってください。むずかしいですか。わたしがてつだいましょうか。",
      "questions": [
        {
          "id": "dk14-plus-1",
          "question": "はじめに、ミラーさんはどうしますか。",
          "options": [
            "すぐあおいボタンをおします。",
            "すこしまって、つくえのメモをよみます。",
            "きょうはもうつかいません。",
            "すぐにぜんぶのかみをとります。"
          ],
          "correctIdx": 1,
          "explanation": "Lúc đầu người nói đang dùng máy mất thêm khoảng 5 phút nữa, nên bảo anh Miller chờ một chút và đọc tờ ghi chú trên bàn trước."
        },
        {
          "id": "dk14-plus-2",
          "question": "かみをここにおきます。つぎになにをしますか。",
          "options": [
            "つくえのうえのメモをよみます。",
            "すぐあおいボタンをおします。",
            "五分くらいここでまちます。",
            "みぎのボタンでまいすうをえらびます。"
          ],
          "correctIdx": 3,
          "explanation": "Hướng dẫn gồm ba bước: đầu tiên đặt giấy, tiếp theo chọn số tờ bằng nút bên phải, rồi cuối cùng mới bấm nút màu xanh dương."
        },
        {
          "id": "dk14-plus-3",
          "question": "どうしてはじめにまってくださいといいましたか。",
          "options": [
            "あおいボタンがこわれていますから",
            "ほかの人がコピーきをつかっていますから",
            "かみがありませんから",
            "ミラーさんがメモをかいていますから"
          ],
          "correctIdx": 1,
          "explanation": "Người nói đang dùng máy và cần thêm khoảng năm phút."
        },
        {
          "id": "dk14-plus-4",
          "question": "あおいボタンをおすのはいつですか。",
          "options": [
            "かみをおくまえ",
            "まいすうをえらぶまえ",
            "メモをよむまえ",
            "まいすうをえらんだあと"
          ],
          "correctIdx": 3,
          "explanation": "Đặt giấy rồi chọn số bản. Nút xanh chỉ được nhấn sau hai bước đó."
        },
        {
          "id": "dk14-plus-5",
          "question": "「てつだいましょうか」といったとき、コピーきはどうですか。",
          "options": [
            "きょうはもうつかえません",
            "まだ五分まちます",
            "もうミラーさんがつかってもいいです",
            "まだほかの人がコピーしています"
          ],
          "correctIdx": 2,
          "explanation": "Trước khi đề nghị giúp, người nói đã làm xong và mời Miller dùng máy."
        }
      ],
      "translation": "Anh Miller ơi, bây giờ tôi đang dùng máy sao chép. Mất thêm khoảng năm phút nữa nên anh hãy chờ ở đây một chút nhé. Bây giờ anh hãy đọc tờ ghi chú trên bàn đi. Đầu tiên, hãy đặt giấy vào chỗ này. Tiếp theo, hãy chọn số tờ bằng nút bên phải. Sau đó, hãy bấm nút màu xanh dương. À, của tôi xong rồi. Bây giờ tôi đang lấy hết giấy ra đây. Nào, anh Miller, mời anh dùng đi. Khó quá à? Để tôi giúp anh nhé?"
    }
  },
  {
    "id": "dokkai-15",
    "lessonId": "bai-15",
    "title": "Bài Đọc Hiểu - Bài 15 Minna",
    "subTitle": "Nội quy thư viện / ký túc xá về điều được phép & bị cấm (Dorm/library rules notice)",
    "description": "Đọc nội quy thư viện và trả lời các câu hỏi về những hành động được phép và bị cấm.",
    "passage": "<ruby>図書館<rt>としょかん</rt></ruby>の <ruby>利用<rt>りよう</rt></ruby>の <ruby>案内<rt>あんない</rt></ruby>です。<ruby>本<rt>ほん</rt></ruby>は <ruby>一人<rt>ひとり</rt></ruby> <ruby>三冊<rt>さんさつ</rt></ruby>まで <ruby>借<rt>か</rt></ruby>りても いいです。<ruby>図書館<rt>としょかん</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で <ruby>大<rt>おお</rt></ruby>きい <ruby>声<rt>こえ</rt></ruby>で <ruby>話<rt>はな</rt></ruby>しては いけません。<ruby>携帯電話<rt>けいたいでんわ</rt></ruby>を <ruby>使<rt>つか</rt></ruby>っては いけません。<ruby>資料<rt>しりょう</rt></ruby>を コピーしても いいです。でも、<ruby>本<rt>ほん</rt></ruby>を <ruby>汚<rt>よご</rt></ruby>しては いけません。<ruby>図書館<rt>としょかん</rt></ruby>で <ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>を <ruby>食<rt>た</rt></ruby>べては いけません。<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>も <ruby>飲<rt>の</rt></ruby>んでは いけません。みなさんが <ruby>毎日<rt>まいにち</rt></ruby> <ruby>利用<rt>りよう</rt></ruby>していますから、<ruby>静<rt>しず</rt></ruby>かに <ruby>勉強<rt>べんきょう</rt></ruby>して ください。",
    "questions": [
      {
        "id": "dk15-1",
        "question": "<ruby>本<rt>ほん</rt></ruby>は <ruby>何冊<rt>なんさつ</rt></ruby>まで <ruby>借<rt>か</rt></ruby>りて いいですか。",
        "options": [
          "<ruby>一<rt>いち</rt></ruby><ruby>冊<rt>さつ</rt></ruby>までです",
          "<ruby>三<rt>さん</rt></ruby><ruby>冊<rt>さつ</rt></ruby>までです",
          "<ruby>四<rt>よん</rt></ruby><ruby>冊<rt>さつ</rt></ruby>までです",
          "<ruby>二<rt>に</rt></ruby><ruby>冊<rt>さつ</rt></ruby>までです"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Lượng từ]\n• Dịch nghĩa: Được mượn tối đa bao nhiêu cuốn sách?\n• Quy tắc & Loại trừ: Văn bản ghi 「三冊まで」, nên chọn phương án tương ứng."
      },
      {
        "id": "dk15-2",
        "question": "<ruby>図書館<rt>としょかん</rt></ruby>で <ruby>何<rt>なに</rt></ruby>を しては いけませんか。",
        "options": [
          "<ruby>資料<rt>しりょう</rt></ruby>を コピーします",
          "<ruby>勉強<rt>べんきょう</rt></ruby>します",
          "<ruby>携帯<rt>けいたい</rt></ruby><ruby>電話<rt>でんわ</rt></ruby>を <ruby>使<rt>つか</rt></ruby>います",
          "<ruby>本<rt>ほん</rt></ruby>を <ruby>借<rt>か</rt></ruby>ります"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: V-てはいけません]\n• Dịch nghĩa: Không được làm gì trong thư viện?\n• Quy tắc & Loại trừ: Văn bản ghi 「携帯電話を使ってはいけません」."
      },
      {
        "id": "dk15-3",
        "question": "<ruby>図書館<rt>としょかん</rt></ruby>で <ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>を <ruby>食<rt>た</rt></ruby>べても いいですか。",
        "options": [
          "いいえ、<ruby>食<rt>た</rt></ruby>べてはいけません",
          "はい、いいです",
          "はい、<ruby>食<rt>た</rt></ruby>べてください",
          "いいえ、いけません"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Phủ định | Độ khó: Dễ | Trọng tâm: V-てはいけません]\n• Dịch nghĩa: Có được ăn đồ ăn trong thư viện không?\n• Quy tắc & Loại trừ: Văn bản ghi 「食べてはいけません」, nên câu trả lời là không được."
      },
      {
        "id": "dk15-4",
        "question": "<ruby>図書館<rt>としょかん</rt></ruby>の ルールや <ruby>利用<rt>りよう</rt></ruby>の <ruby>案内<rt>あんない</rt></ruby>で、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>本<rt>ほん</rt></ruby>を <ruby>汚<rt>よご</rt></ruby>しても いいです",
          "<ruby>大<rt>おお</rt></ruby>きい <ruby>声<rt>こえ</rt></ruby>で <ruby>話<rt>はな</rt></ruby>しても いいです",
          "<ruby>資料<rt>しりょう</rt></ruby>を コピーしても いいです",
          "<ruby>携帯<rt>けいたい</rt></ruby><ruby>電話<rt>でんわ</rt></ruby>を <ruby>使<rt>つか</rt></ruby>っても いいです"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Nội dung]\n• Dịch nghĩa: Câu nào đúng với nội dung bài?\n• Quy tắc & Loại trừ: Văn bản ghi 「資料をコピーしてもいいです」 là hành động được phép."
      },
      {
        "id": "dk15-5",
        "question": "<ruby>図書館<rt>としょかん</rt></ruby>で <ruby>何<rt>なに</rt></ruby>を して くださいと <ruby>言<rt>い</rt></ruby>っていますか。",
        "options": [
          "<ruby>静<rt>しず</rt></ruby>かに <ruby>勉強<rt>べんきょう</rt></ruby>して ください",
          "<ruby>大<rt>おお</rt></ruby>きい <ruby>声<rt>こえ</rt></ruby>で <ruby>話<rt>はな</rt></ruby>して ください",
          "<ruby>本<rt>ほん</rt></ruby>を <ruby>汚<rt>よご</rt></ruby>して ください",
          "<ruby>携帯<rt>けいたい</rt></ruby><ruby>電話<rt>でんわ</rt></ruby>を <ruby>使<rt>つか</rt></ruby>って ください"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: V-てください]\n• Dịch nghĩa: Bài yêu cầu làm gì trong thư viện?\n• Quy tắc & Loại trừ: Câu cuối văn bản ghi 「静かに勉強してください」."
      }
    ],
    "translation": "Đây là hướng dẫn sử dụng thư viện. Mỗi người được mượn tối đa 3 cuốn sách. Không được nói chuyện lớn tiếng trong thư viện. Không được sử dụng điện thoại di động. Có thể photo tài liệu. Tuy nhiên, không được làm bẩn sách. Không được ăn đồ ăn trong thư viện. Đồ uống cũng không được uống. Vì mọi người sử dụng hàng ngày nên hãy học tập yên tĩnh.",
    "intro": {
      "id": "dokkai-15-start",
      "lessonId": "bai-15",
      "title": "Đọc hiểu · Bài 15 · Cơ bản",
      "subTitle": "Nội quy phòng tự học",
      "passage": "この へやで ほんを よんでも いいです。パソコンも つかえます。でも、ここで ごはんを たべては いけません。しょくどうは となりです。",
      "questions": [
        {
          "id": "dk15-start-1",
          "question": "ここで なにを しても いいですか。",
          "options": [
            "ケーキを たべます",
            "ほんを よみます",
            "パンを たべます",
            "ごはんを たべます"
          ],
          "correctIdx": 1,
          "explanation": "Đọc sách được cho phép, ăn thì không."
        },
        {
          "id": "dk15-start-2",
          "question": "しょくどうは どこですか。",
          "options": [
            "となり",
            "むかい",
            "うえ",
            "した"
          ],
          "correctIdx": 0,
          "explanation": "となり nghĩa là bên cạnh."
        }
      ],
      "translation": "Trong phòng này có thể đọc sách và dùng máy tính. Không được ăn cơm ở đây. Nhà ăn ở bên cạnh."
    },
    "challenge": {
      "id": "dokkai-15-plus",
      "lessonId": "bai-15",
      "title": "Đọc hiểu · Bài 15 · Nâng cao",
      "subTitle": "Nội quy tại nhà nghỉ",
      "passage": "ホテルへようこそ。みなさん、このホテルのルールをしっていますか。へやでたばこをすってはいけません。でも、そとのにわですってもいいです。おふろはよる十一時までです。十一時からはいってはいけません。あさは<ruby>六時<rt>ろくじ</rt></ruby>から<ruby>九時<rt>くじ</rt></ruby>までおふろにはいってもいいです。\n一かいにパソコンが三だいあります。じゆうにつかってもいいです。でも、ロビーでビールやワインをのんではいけません。へやでのんでください。一かいのみせでおみやげをうっています。",
      "questions": [
        {
          "id": "dk15-plus-1",
          "question": "いつおふろにはいってもいいですか。",
          "options": [
            "あさ九時半から、よる十一時までです",
            "あさ<ruby>七時<rt>しちじ</rt></ruby>と、よる<ruby>十時<rt>じゅうじ</rt></ruby>です",
            "よる十一時半と、あさ<ruby>五時<rt>ごじ</rt></ruby>です",
            "まいにちいつでもはいってもいいです"
          ],
          "correctIdx": 1,
          "explanation": "Phòng tắm buổi tối chỉ dùng đến 11 giờ nên 10 giờ tối vào được, còn buổi sáng mở từ 6 giờ đến 9 giờ nên 7 giờ sáng vào được."
        },
        {
          "id": "dk15-plus-2",
          "question": "ルールについて、ただしいぶんはどれですか。",
          "options": [
            "ロビーでワインをのんでもいいです",
            "へやのなかでたばこをすってもいいです",
            "ロビーでパソコンをつかってはいけません",
            "へやのなかでビールをのんでもいいです"
          ],
          "correctIdx": 3,
          "explanation": "Nội quy cấm hút thuốc trong phòng và cấm uống bia rượu ở sảnh, nhưng cho phép uống trong phòng và dùng tự do ba máy tính ở tầng một."
        },
        {
          "id": "dk15-plus-3",
          "question": "たばこをすいたいです。どこへいきますか。",
          "options": [
            "じぶんのへや",
            "おふろ",
            "ロビー",
            "そとのにわ"
          ],
          "correctIdx": 3,
          "explanation": "Khách sạn cho phép hút thuốc ở vườn bên ngoài và cấm trong phòng."
        },
        {
          "id": "dk15-plus-4",
          "question": "パソコンはどこに、なんだいありますか。",
          "options": [
            "三がいに一だい",
            "三がいに三だい",
            "一かいに三だい",
            "一かいに一だい"
          ],
          "correctIdx": 2,
          "explanation": "一かい chỉ tầng một, 三だい đếm ba máy."
        },
        {
          "id": "dk15-plus-5",
          "question": "おみやげをかってから、パソコンをつかいます。どこへいきますか。",
          "options": [
            "どちらも三がいです",
            "みせは一かい、パソコンは二かいです",
            "みせは二かい、パソコンは一かいです",
            "どちらも一かいです"
          ],
          "correctIdx": 3,
          "explanation": "Cửa hàng bán quà và ba máy tính đều nằm ở tầng một."
        }
      ],
      "translation": "Chào mừng quý khách đến với khách sạn. Mọi người có biết nội quy của khách sạn này không? Không được hút thuốc lá trong phòng. Nhưng được phép hút ở khu vườn bên ngoài. Phòng tắm mở đến mười một giờ tối. Từ mười một giờ trở đi thì không được vào. Buổi sáng từ sáu giờ đến chín giờ thì được phép vào phòng tắm. Ở tầng một có ba chiếc máy tính. Quý khách có thể sử dụng tự do. Nhưng không được uống bia hay rượu vang ở sảnh. Xin hãy uống ở trong phòng. Cửa hàng ở tầng một có bán quà lưu niệm."
    }
  },
  {
    "id": "dokkai-16",
    "lessonId": "bai-16",
    "title": "Bài Đọc Hiểu - Bài 16 Minna",
    "subTitle": "Lịch trình một ngày đi tham quan thành phố (One-day sightseeing itinerary)",
    "description": "Đọc đoạn văn về lịch trình tham quan và trả lời các câu hỏi về trình tự hành động.",
    "passage": "きょうは <ruby>日曜日<rt>にちようび</rt></ruby>です。<ruby>私<rt>わたし</rt></ruby>は <ruby>朝<rt>あさ</rt></ruby> 8<ruby>時<rt>じ</rt></ruby>に <ruby>起<rt>お</rt></ruby>きて、<ruby>朝<rt>あさ</rt></ruby><ruby>ご飯<rt>ごはん</rt></ruby>を <ruby>食<rt>た</rt></ruby>べました。9<ruby>時<rt>じ</rt></ruby>に <ruby>家<rt>いえ</rt></ruby>を <ruby>出<rt>で</rt></ruby>て、<ruby>駅<rt>えき</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました。10<ruby>時<rt>じ</rt></ruby>に <ruby>電車<rt>でんしゃ</rt></ruby>に <ruby>乗<rt>の</rt></ruby>って、<ruby>京都<rt>きょうと</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました。<ruby>京都<rt>きょうと</rt></ruby>で <ruby>電車<rt>でんしゃ</rt></ruby>を <ruby>降<rt>お</rt></ruby>りてから、<ruby>有名<rt>ゆうめい</rt></ruby>な <ruby>神社<rt>じんじゃ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました。<ruby>神社<rt>じんじゃ</rt></ruby>は <ruby>静<rt>しず</rt></ruby>かで、とても きれいでした。12<ruby>時<rt>じ</rt></ruby>に <ruby>お寺<rt>おてら</rt></ruby>の <ruby>近<rt>ちか</rt></ruby>くで <ruby>昼<rt>ひる</rt></ruby><ruby>ご飯<rt>ごはん</rt></ruby>を <ruby>食<rt>た</rt></ruby>べて、<ruby>午後<rt>ごご</rt></ruby>は <ruby>町<rt>まち</rt></ruby>を <ruby>歩<rt>ある</rt></ruby>きました。",
    "questions": [
      {
        "id": "dk16-1",
        "question": "<ruby>私<rt>わたし</rt></ruby>は <ruby>何時<rt>なんじ</rt></ruby>に <ruby>家<rt>いえ</rt></ruby>を <ruby>出<rt>で</rt></ruby>ましたか。",
        "options": [
          "10<ruby>時<rt>じ</rt></ruby>",
          "12<ruby>時<rt>じ</rt></ruby>",
          "9<ruby>時<rt>じ</rt></ruby>",
          "8<ruby>時<rt>じ</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Thông tin thời gian]\n• Dịch nghĩa: Tôi ra khỏi nhà lúc mấy giờ?\n• Quy tắc & Loại trừ: Dựa vào câu 「9時に家を出て」, đáp án là 9 giờ."
      },
      {
        "id": "dk16-2",
        "question": "<ruby>京都<rt>きょうと</rt></ruby>に <ruby>着<rt>つ</rt></ruby>いてから、<ruby>何<rt>なに</rt></ruby>を しましたか。",
        "options": [
          "<ruby>神社<rt>じんじゃ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました",
          "<ruby>町<rt>まち</rt></ruby>を <ruby>歩<rt>ある</rt></ruby>きました",
          "<ruby>昼<rt>ひる</rt></ruby><ruby>ご飯<rt>ごはん</rt></ruby>を <ruby>食<rt>た</rt></ruby>べました",
          "<ruby>電車<rt>でんしゃ</rt></ruby>に <ruby>乗<rt>の</rt></ruby>りました"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Trình tự | Độ khó: Trung bình | Trọng tâm: V-てから]\n• Dịch nghĩa: Sau khi đến Kyoto, tôi đã làm gì?\n• Quy tắc & Loại trừ: Dựa vào câu 「京都で電車を降りてから、有名な神社へ行きました」, đáp án là đi đến đền."
      },
      {
        "id": "dk16-3",
        "question": "<ruby>神社<rt>じんじゃ</rt></ruby>は どんな <ruby>所<rt>ところ</rt></ruby>でしたか。",
        "options": [
          "<ruby>有名<rt>ゆうめい</rt></ruby>で、きれいでした",
          "<ruby>静<rt>しず</rt></ruby>かくて、きれいでした",
          "<ruby>有名<rt>ゆうめい</rt></ruby>くて、きれいでした",
          "<ruby>静<rt>しず</rt></ruby>かで、きれいでした"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Miêu tả | Độ khó: Trung bình | Trọng tâm: Nối tính từ đuôi な]\n• Dịch nghĩa: Ngôi đền là nơi như thế nào?\n• Quy tắc & Loại trừ: Tính từ đuôi な 「静か」 nối câu thành 「静かで」, đáp án đúng là phương án 1."
      },
      {
        "id": "dk16-4",
        "question": "<ruby>日曜日<rt>にちようび</rt></ruby>の <ruby>京都<rt>きょうと</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>午後<rt>ごご</rt></ruby>は <ruby>神社<rt>じんじゃ</rt></ruby>で <ruby>休<rt>やす</rt></ruby>みました",
          "<ruby>昼<rt>ひる</rt></ruby><ruby>ご飯<rt>ごはん</rt></ruby>は <ruby>お寺<rt>おてら</rt></ruby>の <ruby>近<rt>ちか</rt></ruby>くで <ruby>食<rt>た</rt></ruby>べました",
          "<ruby>朝<rt>あさ</rt></ruby><ruby>ご飯<rt>ごはん</rt></ruby>は <ruby>京都<rt>きょうと</rt></ruby>で <ruby>食<rt>た</rt></ruby>べました",
          "<ruby>神社<rt>じんじゃ</rt></ruby>は <ruby>有名<rt>ゆうめい</rt></ruby>では ありません"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp thông tin]\n• Dịch nghĩa: Câu nào đúng với nội dung bài?\n• Quy tắc & Loại trừ: Dựa vào câu 「12時にお寺の近くで昼ご飯を食べて」, phương án 3 là chính xác."
      },
      {
        "id": "dk16-5",
        "question": "<ruby>私<rt>わたし</rt></ruby>は <ruby>午後<rt>ごご</rt></ruby>、<ruby>何<rt>なに</rt></ruby>を しましたか。",
        "options": [
          "<ruby>朝<rt>あさ</rt></ruby><ruby>ご飯<rt>ごはん</rt></ruby>を <ruby>食<rt>た</rt></ruby>べました",
          "<ruby>神社<rt>じんじゃ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました",
          "<ruby>電車<rt>でんしゃ</rt></ruby>に <ruby>乗<rt>の</rt></ruby>りました",
          "<ruby>町<rt>まち</rt></ruby>を <ruby>歩<rt>ある</rt></ruby>きました"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Hành động | Độ khó: Dễ | Trọng tâm: Thông tin cuối bài]\n• Dịch nghĩa: Buổi chiều tôi đã làm gì?\n• Quy tắc & Loại trừ: Dựa vào câu 「午後は町を歩きました」, đáp án là đi dạo quanh thành phố."
      }
    ],
    "translation": "Hôm nay là chủ nhật. Tôi thức dậy lúc 8 giờ sáng và ăn sáng. 9 giờ tôi ra khỏi nhà và đi đến nhà ga. 10 giờ tôi lên tàu điện và đi đến Kyoto. Sau khi xuống tàu ở Kyoto, tôi đi đến một ngôi đền nổi tiếng. Ngôi đền yên tĩnh và rất đẹp. 12 giờ tôi ăn trưa gần ngôi chùa, buổi chiều tôi đi dạo quanh thành phố.",
    "intro": {
      "id": "dokkai-16-start",
      "lessonId": "bai-16",
      "title": "Đọc hiểu · Bài 16 · Cơ bản",
      "subTitle": "Buổi sáng của tôi",
      "passage": "けさ シャワーを あびて、パンを たべてから、えきへ いきました。えきで ともだちに あって、いっしょに でんしゃに のりました。がっこうまで ２０ぷんでした。",
      "questions": [
        {
          "id": "dk16-start-1",
          "question": "パンを たべてから どこへ いきましたか。",
          "options": [
            "えき",
            "みせ",
            "うち",
            "こうえん"
          ],
          "correctIdx": 0,
          "explanation": "てから cho biết nơi đến tiếp theo là ga."
        },
        {
          "id": "dk16-start-2",
          "question": "だれと でんしゃに のりましたか。",
          "options": [
            "ひとりで",
            "ともだち",
            "はは",
            "せんせい"
          ],
          "correctIdx": 1,
          "explanation": "Tôi gặp và đi tàu cùng bạn."
        }
      ],
      "translation": "Sáng nay tôi tắm, ăn bánh mì rồi đi ra ga. Ở ga tôi gặp bạn và cùng lên tàu. Đến trường mất 20 phút."
    },
    "challenge": {
      "id": "dokkai-16-plus",
      "lessonId": "bai-16",
      "title": "Đọc hiểu · Bài 16 · Nâng cao",
      "subTitle": "Lịch trình dọn dẹp và tham quan buổi sáng",
      "passage": "きょうは<ruby>七時<rt>しちじ</rt></ruby>におきて、<ruby>八時<rt>はちじ</rt></ruby>までへやをそうじしました。そして、あさごはんをたべてから、ともだちにでんわをかけました。<ruby>九時<rt>くじ</rt></ruby>にうちをでて、バスとでんしゃでおてらへいきます。まず、おてらのしゃしんをとって、まちをあるきます。\n十二時にひるごはんをたべてから、びじゅつかんへいきます。びじゅつかんはとてもひろくて、しずかです。<ruby>三時<rt>さんじ</rt></ruby>ごろまでみてから、おみやげをかいにおみせへいきます。きょうはともだちといっしょにいきますから、とてもうれしいです。",
      "questions": [
        {
          "id": "dk16-plus-1",
          "question": "きょう、ひるごはんをたべてからどこへいきますか。",
          "options": [
            "へやのそうじをします。",
            "びじゅつかんへいきます。",
            "おてらへいきます。",
            "うちへかえります。"
          ],
          "correctIdx": 1,
          "explanation": "Theo lịch trình trong bài, 9 giờ sáng đi chùa và dạo phố, đến 12 giờ ăn trưa xong mới đi bảo tàng mỹ thuật."
        },
        {
          "id": "dk16-plus-2",
          "question": "ただしいぶんはどれですか。",
          "options": [
            "<ruby>七時<rt>しちじ</rt></ruby>にあさごはんをたべてから、へやをそうじしました。",
            "びじゅつかんをみてから、ひるごはんをたべます。",
            "おみやげをかってから、おてらのしゃしんをとります。",
            "あさ、そうじをしてから、ともだちにでんわをかけました。"
          ],
          "correctIdx": 3,
          "explanation": "Tác giả dậy lúc 7 giờ dọn phòng tới 8 giờ, rồi ăn sáng xong mới gọi điện cho bạn. Trưa ăn xong đi bảo tàng và 3 giờ chiều mới đi mua quà lưu niệm."
        },
        {
          "id": "dk16-plus-3",
          "question": "そうじがおわってからうちをでるまで、どのくらいありますか。",
          "options": [
            "<ruby>三十分<rt>さんじゅっぷん</rt></ruby>",
            "三時間",
            "一時間",
            "<ruby>二時間<rt>にじかん</rt></ruby>"
          ],
          "correctIdx": 2,
          "explanation": "Dọn xong lúc tám giờ, chín giờ mới ra khỏi nhà nên cách nhau một tiếng."
        },
        {
          "id": "dk16-plus-4",
          "question": "おてらへはどうやっていきますか。",
          "options": [
            "バスだけで",
            "ともだちのくるまで",
            "バスとでんしゃで",
            "でんしゃだけで"
          ],
          "correctIdx": 2,
          "explanation": "Cả xe buýt lẫn tàu điện đều được dùng trên đường đến chùa."
        },
        {
          "id": "dk16-plus-5",
          "question": "ごご<ruby>三時<rt>さんじ</rt></ruby>ごろ、びじゅつかんをでてから、なにをしますか。",
          "options": [
            "おみやげをかいにいきます",
            "うちでそうじをします",
            "おてらのしゃしんをとります",
            "あさごはんをたべます"
          ],
          "correctIdx": 0,
          "explanation": "Sau khi xem bảo tàng đến khoảng ba giờ, người kể định đi mua quà."
        }
      ],
      "translation": "Hôm nay tôi thức dậy lúc bảy giờ và dọn dẹp phòng đến tám giờ. Sau đó, sau khi ăn sáng xong, tôi đã gọi điện cho bạn. Chín giờ tôi ra khỏi nhà rồi đi chùa bằng xe buýt và tàu điện. Trước tiên, tôi chụp ảnh chùa và đi bộ dạo phố. Sau khi ăn trưa lúc mười hai giờ, tôi sẽ đi bảo tàng mỹ thuật. Bảo tàng mỹ thuật rất rộng và yên tĩnh. Sau khi xem đến khoảng ba giờ, tôi sẽ đi cửa hàng để mua quà lưu niệm. Vì hôm nay đi cùng bạn bè nên tôi rất vui."
    }
  },
  {
    "id": "dokkai-17",
    "lessonId": "bai-17",
    "title": "Bài Đọc Hiểu - Bài 17 Minna",
    "subTitle": "Phiếu nhắc nhở của bác sĩ / nội quy phòng khám (Clinic reminder slip)",
    "description": "Đọc hiểu nội dung hướng dẫn của bác sĩ dành cho bệnh nhân sau khi khám bệnh.",
    "passage": "<ruby>患者<rt>かんじゃ</rt></ruby>の <ruby>皆様<rt>みなさま</rt></ruby>へ。\n<ruby>今日<rt>きょう</rt></ruby>は <ruby>診察<rt>しんさつ</rt></ruby>に <ruby>来<rt>き</rt></ruby>て、ありがとうございます。<ruby>風邪<rt>かぜ</rt></ruby>を <ruby>引<rt>ひ</rt></ruby>いていますから、<ruby>今日<rt>きょう</rt></ruby>は <ruby>早<rt>はや</rt></ruby>く <ruby>寝<rt>ね</rt></ruby>て ください。<ruby>薬<rt>くすり</rt></ruby>は <ruby>食後<rt>しょくご</rt></ruby>に <ruby>飲<rt>の</rt></ruby>まなければ なりません。<ruby>明日<rt>あした</rt></ruby>まで <ruby>お風呂<rt>おふろ</rt></ruby>に <ruby>入<rt>はい</rt></ruby>らないで ください。<ruby>熱<rt>ねつ</rt></ruby>が <ruby>高<rt>たか</rt></ruby>い <ruby>時<rt>とき</rt></ruby>は、<ruby>無理<rt>むり</rt></ruby>を しないで ください。<ruby>水<rt>みず</rt></ruby>を たくさん <ruby>飲<rt>の</rt></ruby>んで ください。<ruby>来週<rt>らいしゅう</rt></ruby>の <ruby>月曜日<rt>げつようび</rt></ruby>までに <ruby>再<rt>さい</rt></ruby>び <ruby>来<rt>き</rt></ruby>て ください。<ruby>お大事<rt>おだいじ</rt></ruby>に。",
    "questions": [
      {
        "id": "dk17-1",
        "question": "<ruby>薬<rt>くすり</rt></ruby>は いつ <ruby>飲<rt>の</rt></ruby>みますか。",
        "options": [
          "<ruby>食後<rt>しょくご</rt></ruby>に <ruby>飲<rt>の</rt></ruby>みます",
          "いつでも <ruby>飲<rt>の</rt></ruby>みます",
          "<ruby>食前<rt>しょくぜん</rt></ruby>に <ruby>飲<rt>の</rt></ruby>みます",
          "<ruby>寝<rt>ね</rt></ruby>る <ruby>前<rt>まえ</rt></ruby>に <ruby>飲<rt>の</rt></ruby>みます"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Tìm thông tin thời gian]\n• Dịch nghĩa: Thuốc uống khi nào?\n• Quy tắc & Loại trừ: Trong bài ghi 「薬は食後に飲まなければなりません」, nên chọn 「食後に飲みます」."
      },
      {
        "id": "dk17-2",
        "question": "いつまで <ruby>お風呂<rt>おふろ</rt></ruby>に <ruby>入<rt>はい</rt></ruby>ってはいけませんか。",
        "options": [
          "<ruby>今日<rt>きょう</rt></ruby>まで",
          "<ruby>月曜日<rt>げつようび</rt></ruby>まで",
          "ずっと",
          "<ruby>明日<rt>あした</rt></ruby>まで"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Trung bình | Trọng tâm: Thời hạn]\n• Dịch nghĩa: Không được tắm cho đến khi nào?\n• Quy tắc & Loại trừ: Bài ghi 「明日までお風呂に入らないでください」, nghĩa là không được tắm cho đến ngày mai."
      },
      {
        "id": "dk17-3",
        "question": "<ruby>次<rt>つぎ</rt></ruby>の <ruby>診察<rt>しんさつ</rt></ruby>は いつですか。",
        "options": [
          "<ruby>来週<rt>らいしゅう</rt></ruby>の <ruby>月曜日<rt>げつようび</rt></ruby>まで",
          "<ruby>明日<rt>あした</rt></ruby>",
          "<ruby>来週<rt>らいしゅう</rt></ruby>の <ruby>火曜日<rt>かようび</rt></ruby>",
          "<ruby>今日<rt>きょう</rt></ruby>"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Trung bình | Trọng tâm: Thời hạn]\n• Dịch nghĩa: Lần khám tiếp theo là khi nào?\n• Quy tắc & Loại trừ: Bài ghi 「来週の月曜日までに再び来てください」, nên chọn thời hạn là thứ Hai tuần sau."
      },
      {
        "id": "dk17-4",
        "question": "<ruby>病院<rt>びょういん</rt></ruby>の <ruby>注意<rt>ちゅうい</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>熱<rt>ねつ</rt></ruby>が <ruby>高<rt>たか</rt></ruby>い <ruby>時<rt>とき</rt></ruby>は <ruby>無理<rt>むり</rt></ruby>を しても いいです",
          "<ruby>熱<rt>ねつ</rt></ruby>が <ruby>高<rt>たか</rt></ruby>い <ruby>時<rt>とき</rt></ruby>は <ruby>無理<rt>むり</rt></ruby>を しないで ください",
          "<ruby>今日<rt>きょう</rt></ruby>は <ruby>遅<rt>おそ</rt></ruby>く <ruby>寝<rt>ね</rt></ruby>て ください",
          "<ruby>薬<rt>くすり</rt></ruby>は <ruby>飲<rt>の</rt></ruby>まなくても いいです"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Đối chiếu nội dung]\n• Dịch nghĩa: Câu nào đúng với nội dung bài?\n• Quy tắc & Loại trừ: Bài ghi 「熱が高い時は、無理をしないでください」, nên phương án cuối cùng là chính xác."
      },
      {
        "id": "dk17-5",
        "question": "<ruby>患者<rt>かんじゃ</rt></ruby>は <ruby>今日<rt>きょう</rt></ruby> <ruby>何<rt>なん</rt></ruby>をしなければなりませんか。",
        "options": [
          "<ruby>お風呂<rt>おふろ</rt></ruby>に <ruby>入<rt>はい</rt></ruby>ります",
          "<ruby>薬<rt>くすり</rt></ruby>を <ruby>飲<rt>の</rt></ruby>みません",
          "<ruby>早<rt>はや</rt></ruby>く <ruby>寝<rt>ね</rt></ruby>ます",
          "<ruby>無理<rt>むり</rt></ruby>を します"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Hành động cần làm]\n• Dịch nghĩa: Bệnh nhân phải làm gì hôm nay?\n• Quy tắc & Loại trừ: Bài ghi 「今日は早く寝てください」, nên chọn hành động ngủ sớm."
      }
    ],
    "translation": "Gửi các bệnh nhân. Cảm ơn quý vị đã đến khám hôm nay. Vì quý vị đang bị cảm, hôm nay hãy ngủ sớm. Thuốc phải uống sau bữa ăn. Xin đừng tắm cho đến ngày mai. Khi bị sốt cao, xin đừng làm việc quá sức. Xin hãy uống nhiều nước. Xin hãy đến khám lại trước thứ Hai tuần sau. Chúc quý vị mau khỏe.",
    "intro": {
      "id": "dokkai-17-start",
      "lessonId": "bai-17",
      "title": "Đọc hiểu · Bài 17 · Cơ bản",
      "subTitle": "Trước giờ khám",
      "passage": "あしたは ９じまでに びょういんへ きてください。カードを わすれないでください。あさごはんは たべないでください。おかねは きょう はらいましたから、あしたは はらわなくても いいです。",
      "questions": [
        {
          "id": "dk17-start-1",
          "question": "なにを わすれては いけませんか。",
          "options": [
            "ほん",
            "かさ",
            "くすり",
            "カード"
          ],
          "correctIdx": 3,
          "explanation": "わすれないでください là lời nhắc đừng quên thẻ."
        },
        {
          "id": "dk17-start-2",
          "question": "あした なにを しなくても いいですか。",
          "options": [
            "カードを もって いくこと",
            "９じまでに くること",
            "びょういんへ いくこと",
            "おかねを はらうこと"
          ],
          "correctIdx": 3,
          "explanation": "Vì đã trả tiền hôm nay nên mai được miễn việc này."
        }
      ],
      "translation": "Ngày mai hãy đến bệnh viện chậm nhất lúc 9 giờ. Nhớ mang thẻ và đừng ăn sáng. Hôm nay đã trả tiền nên mai không cần trả nữa."
    },
    "challenge": {
      "id": "dokkai-17-plus",
      "lessonId": "bai-17",
      "title": "Đọc hiểu · Bài 17 · Nâng cao",
      "subTitle": "Dặn dò trước buổi khám sức khỏe",
      "passage": "あしたのあさ<ruby>九時<rt>くじ</rt></ruby>にびょういんへきてください。きょうのよる<ruby>十時<rt>じゅうじ</rt></ruby>から、なにもたべないでください。あさごはんもたべないでください。でも、みずはのんでもいいです。くすりはのまなくてもいいですが、あしたもってきてください。\nほけんしょうはかならずもってこなければなりません。おかねはきょうはらわなくてもいいです。あした、おわってから、はらわなければなりません。びょういんのちかくにえきがあります。でんしゃできてください。くるまでこないでください。",
      "questions": [
        {
          "id": "dk17-plus-1",
          "question": "あしたのあさ、どうしなければなりませんか。",
          "options": [
            "ほけんしょうとくすりをもって、でんしゃでいきます。",
            "ほけんしょうはもっていかなくてもいいですが、おかねはいります。",
            "くすりをのんでから、ほけんしょうをうちにおきます。",
            "あさごはんをたべて、くるまでびょういんへいきます。"
          ],
          "correctIdx": 0,
          "explanation": "Bệnh nhân nhất định phải mang thẻ bảo hiểm và thuốc (không cần uống trước), đồng thời không đi ô tô mà nên đi tàu điện vì có ga gần bệnh viện."
        },
        {
          "id": "dk17-plus-2",
          "question": "ただしいぶんはどれですか。",
          "options": [
            "あしたのあさ、くすりをのまなければなりません。",
            "きょう、びょういんへおかねをはらいにいかなければなりません。",
            "あしたのあさ<ruby>七時<rt>しちじ</rt></ruby>に、みずをのんでもいいです。",
            "きょうのよる十一時に、パンをたべてもいいです。"
          ],
          "correctIdx": 2,
          "explanation": "Từ 10 giờ tối nay cấm ăn gì kể cả bữa sáng mai, nhưng nước được phép uống nên sáng mai 7 giờ vẫn uống nước được. Tiền trả sau khi khám và thuốc không uống cũng được."
        },
        {
          "id": "dk17-plus-3",
          "question": "このあんないでは、お金をいつはらいますか。",
          "options": [
            "あした、びょういんへいくまえ",
            "あした、けんさがおわってから",
            "あしたのあさ<ruby>七時<rt>しちじ</rt></ruby>に",
            "きょうのよる<ruby>十時<rt>じゅうじ</rt></ruby>まで"
          ],
          "correctIdx": 1,
          "explanation": "Trong lời dặn, hôm nay chưa cần thanh toán. Tiền khám được trả sau khi khám xong ngày mai."
        },
        {
          "id": "dk17-plus-4",
          "question": "このあんないでは、いつから食べてはいけませんか。",
          "options": [
            "あしたのあさ<ruby>七時<rt>しちじ</rt></ruby>から",
            "きょうのよる<ruby>十時<rt>じゅうじ</rt></ruby>から",
            "きょうのよる<ruby>九時<rt>くじ</rt></ruby>から",
            "あしたのあさ<ruby>九時<rt>くじ</rt></ruby>から"
          ],
          "correctIdx": 1,
          "explanation": "Theo thông báo trong bài, mốc ngừng ăn là mười giờ tối nay. Chín giờ sáng mai là giờ tới viện."
        },
        {
          "id": "dk17-plus-5",
          "question": "くすりについて、この人はなんといいましたか。",
          "options": [
            "のまないで、うちにおいてきてください",
            "びょういんでかってください",
            "のまなくてもいいですが、もってきてください",
            "のんで、うちにおいてきてください"
          ],
          "correctIdx": 2,
          "explanation": "Trong đoạn hội thoại, người nói phân biệt việc uống thuốc và việc mang thuốc đến."
        }
      ],
      "translation": "Sáng mai lúc chín giờ anh/chị hãy đến bệnh viện nhé. Từ mười giờ tối nay xin đừng ăn gì cả. Bữa sáng cũng xin đừng ăn. Nhưng nước thì uống cũng được. Thuốc không uống cũng được, nhưng ngày mai hãy mang theo nhé. Thẻ bảo hiểm thì nhất định phải mang đến. Tiền thì hôm nay không trả cũng được. Ngày mai, sau khi khám xong, phải trả tiền. Gần bệnh viện có nhà ga. Hãy đến bằng tàu điện. Xin đừng đến bằng ô tô."
    }
  },
  {
    "id": "dokkai-18",
    "lessonId": "bai-18",
    "title": "Bài Đọc Hiểu - Bài 18 Minna",
    "subTitle": "Hồ sơ câu lạc bộ & kỹ năng thành viên (Club profile & member skills)",
    "description": "Đọc đoạn văn về sở thích và khả năng của các thành viên trong câu lạc bộ để trả lời câu hỏi.",
    "passage": "わたしの <ruby>趣味<rt>しゅみ</rt></ruby>は <ruby>写真<rt>しゃしん</rt></ruby>です。 <ruby>週末<rt>しゅまつ</rt></ruby>、<ruby>公園<rt>こうえん</rt></ruby>で <ruby>動物<rt>どうぶつ</rt></ruby>の <ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>る ことが できます。 <ruby>田中<rt>たなか</rt></ruby>さんは ピアノを <ruby>弾<rt>ひ</rt></ruby>く ことが できます。 <ruby>彼<rt>かれ</rt></ruby>は <ruby>毎日<rt>まいにち</rt></ruby> <ruby>練習<rt>れんしゅう</rt></ruby>します。 <ruby>佐藤<rt>さとう</rt></ruby>さんは <ruby>車<rt>くるま</rt></ruby>を <ruby>運転<rt>うんてん</rt></ruby>する ことが できます。 <ruby>彼女<rt>かのじょ</rt></ruby>は <ruby>旅行<rt>りょこう</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に、いつも <ruby>車<rt>くるま</rt></ruby>を <ruby>洗<rt>あら</rt></ruby>います。 <ruby>私<rt>わたし</rt></ruby>たちは <ruby>来月<rt>らいげつ</rt></ruby> <ruby>国際<rt>こくさい</rt></ruby> <ruby>交流<rt>こうりゅう</rt></ruby> <ruby>会<rt>かい</rt></ruby>を <ruby>予約<rt>よやく</rt></ruby>します。 ぜひ <ruby>参加<rt>さんか</rt></ruby>して ください。",
    "questions": [
      {
        "id": "dk18-1",
        "question": "<ruby>私<rt>わたし</rt></ruby>は <ruby>週末<rt>しゅまつ</rt></ruby>、どこで <ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>りますか。",
        "options": [
          "<ruby>家<rt>いえ</rt></ruby>",
          "<ruby>公園<rt>こうえん</rt></ruby>",
          "<ruby>会社<rt>かいしゃ</rt></ruby>",
          "<ruby>学校<rt>がっこう</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Thông tin địa điểm]\n• Dịch nghĩa: Tôi chụp ảnh ở đâu vào cuối tuần?\n• Quy tắc & Loại trừ: Dựa vào câu 「週末、公園で動物の写真を撮る」, đáp án là 「公園」."
      },
      {
        "id": "dk18-2",
        "question": "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>何<rt>なに</rt></ruby>を <ruby>毎日<rt>まいにち</rt></ruby> しますか。",
        "options": [
          "ピアノを <ruby>練習<rt>れんしゅう</rt></ruby>します",
          "<ruby>予約<rt>よやく</rt></ruby>します",
          "<ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>ります",
          "<ruby>車<rt>くるま</rt></ruby>を <ruby>洗<rt>あら</rt></ruby>います"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Hành động]\n• Dịch nghĩa: Anh Tanaka làm gì mỗi ngày?\n• Quy tắc & Loại trừ: Câu văn nói 「彼は毎日練習します」 (anh ấy luyện tập mỗi ngày) sau khi nhắc đến việc chơi piano."
      },
      {
        "id": "dk18-3",
        "question": "<ruby>佐藤<rt>さとう</rt></ruby>さんは <ruby>旅行<rt>りょこう</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に、<ruby>何<rt>なに</rt></ruby>を しますか。",
        "options": [
          "<ruby>車<rt>くるま</rt></ruby>を <ruby>運転<rt>うんてん</rt></ruby>します",
          "<ruby>車<rt>くるま</rt></ruby>を <ruby>洗<rt>あら</rt></ruby>います",
          "ピアノを <ruby>弾<rt>ひ</rt></ruby>きます",
          "<ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>ります"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Trình tự thời gian]\n• Dịch nghĩa: Chị Sato làm gì trước chuyến du lịch?\n• Quy tắc & Loại trừ: Dựa vào câu 「旅行の前に、いつも車を洗います」, đáp án là 「車を洗います」."
      },
      {
        "id": "dk18-4",
        "question": "<ruby>趣味<rt>しゅみ</rt></ruby>と <ruby>国際<rt>こくさい</rt></ruby><ruby>交流<rt>こうりゅう</rt></ruby><ruby>会<rt>かい</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>車<rt>くるま</rt></ruby>を <ruby>運転<rt>うんてん</rt></ruby>する ことが できます",
          "<ruby>私<rt>わたし</rt></ruby>は ピアノを <ruby>弾<rt>ひ</rt></ruby>く ことが できます",
          "<ruby>佐藤<rt>さとう</rt></ruby>さんは <ruby>車<rt>くるま</rt></ruby>を <ruby>洗<rt>あら</rt></ruby>う ことが できます",
          "<ruby>私<rt>わたし</rt></ruby>たちは <ruby>来月<rt>らいげつ</rt></ruby> <ruby>国際<rt>こくさい</rt></ruby> <ruby>交流<rt>こうりゅう</rt></ruby> <ruby>会<rt>かい</rt></ruby>を <ruby>予約<rt>よやく</rt></ruby>します"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Câu nào đúng với nội dung bài đọc?\n• Quy tắc & Loại trừ: Các phương án khác sai chủ ngữ hoặc hành động. Câu cuối khớp với thông tin 「来月国際交流会を予約します」."
      },
      {
        "id": "dk18-5",
        "question": "<ruby>来月<rt>らいげつ</rt></ruby>、<ruby>何<rt>なに</rt></ruby>を しますか。",
        "options": [
          "<ruby>車<rt>くるま</rt></ruby>を <ruby>洗<rt>あら</rt></ruby>います",
          "<ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>ります",
          "<ruby>国際<rt>こくさい</rt></ruby> <ruby>交流<rt>こうりゅう</rt></ruby> <ruby>会<rt>かい</rt></ruby>を <ruby>予約<rt>よやく</rt></ruby>します",
          "ピアノを <ruby>練習<rt>れんしゅう</rt></ruby>します"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Kế hoạch]\n• Dịch nghĩa: Tháng sau sẽ làm gì?\n• Quy tắc & Loại trừ: Bài đọc nêu rõ kế hoạch 「来月国際交流会を予約します」."
      }
    ],
    "translation": "Sở thích của tôi là nhiếp ảnh. Cuối tuần, tôi có thể chụp ảnh động vật ở công viên. Anh Tanaka có thể chơi đàn piano. Anh ấy luyện tập mỗi ngày. Chị Sato có thể lái xe ô tô. Trước mỗi chuyến du lịch, chị ấy luôn rửa xe. Chúng tôi sẽ đặt chỗ cho buổi giao lưu quốc tế vào tháng sau. Nhất định hãy tham gia nhé.",
    "intro": {
      "id": "dokkai-18-start",
      "lessonId": "bai-18",
      "title": "Đọc hiểu · Bài 18 · Cơ bản",
      "subTitle": "Câu lạc bộ ảnh",
      "passage": "わたしの しゅみは とりの しゃしんを とることです。クラブで カメラを かりることが できます。かりる まえに、ここに なまえと でんわばんごうを かいてください。",
      "questions": [
        {
          "id": "dk18-start-1",
          "question": "なにを かりることが できますか。",
          "options": [
            "カメラ",
            "でんわ",
            "ほん",
            "じてんしゃ"
          ],
          "correctIdx": 0,
          "explanation": "ことができます chỉ việc có thể làm."
        },
        {
          "id": "dk18-start-2",
          "question": "いつ なまえを かきますか。",
          "options": [
            "しゃしんを とった あと",
            "かりる まえ",
            "かえした あと",
            "かりた あと"
          ],
          "correctIdx": 1,
          "explanation": "まえに yêu cầu ghi tên trước khi mượn."
        }
      ],
      "translation": "Sở thích của tôi là chụp ảnh chim. Ở câu lạc bộ có thể mượn máy ảnh. Trước khi mượn, hãy ghi tên và số điện thoại vào đây."
    },
    "challenge": {
      "id": "dokkai-18-plus",
      "lessonId": "bai-18",
      "title": "Đọc hiểu · Bài 18 · Nâng cao",
      "subTitle": "Tham gia câu lạc bộ thể thao",
      "passage": "わたしのしゅみはスポーツをすることです。<ruby>先月<rt>せんげつ</rt></ruby>から、えきのちかくのスポーツクラブへいっています。ここで、すいえいやテニスなどをすることができます。わたしはおよぐことができますが、まだテニスはあまりできません。およぐ前に、いつもよくたいそうをします。\nそして、よる<ruby>九時<rt>くじ</rt></ruby>にうちへかえる前に、あたたかいシャワーをあびます。よる<ruby>十時<rt>じゅうじ</rt></ruby>までですから、しごとのあとでいくことができます。なつの前に、ともだちとテニスのれんしゅうをはじめたいです。",
      "questions": [
        {
          "id": "dk18-plus-1",
          "question": "この人はよる、クラブでなにをしますか。",
          "options": [
            "十一時までおよぐことができます。",
            "シャワーをあびてから、いつもよくたいそうをします。",
            "テニスのれんしゅうをしてから、<ruby>十時<rt>じゅうじ</rt></ruby>にうちへかえります。",
            "たいそうをして、およいで、シャワーをあびます。"
          ],
          "correctIdx": 3,
          "explanation": "Mỗi tối đi làm về người nói tập thể dục trước khi bơi, rồi tắm nước ấm trước khi về nhà lúc 9 giờ. Còn quần vợt thì trước mùa hè mới muốn bắt đầu tập."
        },
        {
          "id": "dk18-plus-2",
          "question": "ただしいぶんはどれですか。",
          "options": [
            "わたしはおよぐことができませんから、クラブへいきます。",
            "このクラブはよる<ruby>九時<rt>くじ</rt></ruby>までですから、しごとのあとでいくことができません。",
            "えきのちかくのクラブはあさ<ruby>九時<rt>くじ</rt></ruby>まであいています。",
            "わたしはすいえいができますが、テニスのれんしゅうもしたいです。"
          ],
          "correctIdx": 3,
          "explanation": "Tác giả đã biết bơi nhưng chưa giỏi quần vợt nên muốn luyện tập cùng bạn trước mùa hè. Câu lạc bộ mở đến 10 giờ tối nên sau giờ làm vẫn đi được."
        },
        {
          "id": "dk18-plus-3",
          "question": "この人はいつからクラブへかよっていますか。",
          "options": [
            "きょねんから",
            "なつから",
            "<ruby>先月<rt>せんげつ</rt></ruby>から",
            "こんげつから"
          ],
          "correctIdx": 2,
          "explanation": "先月から nghĩa là từ tháng trước. Mùa hè là mốc dự định tập quần vợt."
        },
        {
          "id": "dk18-plus-4",
          "question": "いつも<ruby>九時<rt>くじ</rt></ruby>にかえります。クラブはそのあと、あと<ruby>何時間<rt>なんじかん</rt></ruby>あいていますか。",
          "options": [
            "一時間",
            "三時間",
            "四時間",
            "<ruby>二時間<rt>にじかん</rt></ruby>"
          ],
          "correctIdx": 0,
          "explanation": "Người kể về lúc chín giờ còn câu lạc bộ mở đến mười giờ tối."
        },
        {
          "id": "dk18-plus-5",
          "question": "なつがくる前に、だれとなにをはじめたいですか。",
          "options": [
            "ともだちとテニスのれんしゅう",
            "<ruby>家族<rt>かぞく</rt></ruby>とすいえいのれんしゅう",
            "<ruby>先生<rt>せんせい</rt></ruby>とたいそうのれんしゅう",
            "ともだちとサッカーのれんしゅう"
          ],
          "correctIdx": 0,
          "explanation": "Bơi là kỹ năng đã có. Người kể muốn bắt đầu tập quần vợt với bạn trước mùa hè."
        }
      ],
      "translation": "Sở thích của tôi là chơi thể thao. Từ tháng trước, tôi đang đi tới câu lạc bộ thể thao gần nhà ga. Ở đây có thể chơi các môn như bơi lội hay quần vợt. Tôi có thể bơi, nhưng vẫn chưa chơi giỏi quần vợt lắm. Trước khi bơi, lúc nào tôi cũng tập thể dục kỹ càng. Và buổi tối trước khi về nhà lúc chín giờ, tôi tắm vòi hoa sen nước ấm. Vì mở cửa đến mười giờ tối nên sau giờ làm tôi có thể đi được. Trước mùa hè, tôi muốn bắt đầu luyện tập quần vợt cùng bạn bè."
    }
  },
  {
    "id": "dokkai-19",
    "lessonId": "bai-19",
    "title": "Bài Đọc Hiểu - Bài 19 Minna",
    "subTitle": "Nhật ký trải nghiệm cuối tuần / chuyến leo núi (Weekend experience diary)",
    "description": "Đọc đoạn văn ngắn về chuyến leo núi và các hoạt động trải nghiệm cuối tuần của Yamada, sau đó trả lời các câu hỏi kiểm tra độ hiểu nội dung.",
    "passage": "<ruby>私<rt>わたし</rt></ruby>は <ruby>先週末<rt>せんしゅうまつ</rt></ruby>、<ruby>友人<rt>ゆうじん</rt></ruby>と <ruby>一緒<rt>いっしょ</rt></ruby>に <ruby>高<rt>たか</rt></ruby>い <ruby>山<rt>やま</rt></ruby>に <ruby>登<rt>のぼ</rt></ruby>りました。<ruby>前<rt>まえ</rt></ruby>に <ruby>一度<rt>いちど</rt></ruby>も <ruby>山<rt>やま</rt></ruby>に <ruby>登<rt>のぼ</rt></ruby>った こと が ありませんでしたから、<ruby>少<rt>すこ</rt></ruby>し <ruby>心配<rt>しんぱい</rt></ruby>でした。でも、<ruby>天気<rt>てんき</rt></ruby>が よくて、<ruby>山<rt>やま</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>から <ruby>見<rt>み</rt></ruby>た <ruby>景色<rt>けしき</rt></ruby>は <ruby>本当<rt>ほんとう</rt></ruby>に きれいでした。お<ruby>昼<rt>ひる</rt></ruby>ごはんを <ruby>食<rt>た</rt></ruby>べたり、<ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>ったり して、とても たのしかったです。これからは もっと <ruby>体<rt>からだ</rt></ruby>を <ruby>鍛<rt>きた</rt></ruby>えて、いろいろな <ruby>所<rt>ところ</rt></ruby>へ <ruby>旅行<rt>りょこう</rt></ruby>したいです。",
    "questions": [
      {
        "id": "dk19-1",
        "question": "<ruby>主人公<rt>しゅじんこう</rt></ruby>は <ruby>先週末<rt>せんしゅうまつ</rt></ruby>、<ruby>何<rt>なん</rt></ruby>を しましたか。",
        "options": [
          "<ruby>部屋<rt>へや</rt></ruby>の <ruby>掃除<rt>そうじ</rt></ruby>を しました",
          "<ruby>海<rt>うみ</rt></ruby>で <ruby>泳<rt>およ</rt></ruby>ぎました",
          "<ruby>山<rt>やま</rt></ruby>に <ruby>登<rt>のぼ</rt></ruby>りました",
          "<ruby>外国<rt>がいこく</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Xác định hành động chính trong đoạn văn]\n• Dịch nghĩa: Nhân vật chính đã làm gì vào cuối tuần trước? - Đã đi leo núi.\n• Quy tắc & Loại trừ: Đoạn văn mở đầu bằng 「私は先週末、友人と一緒に高い山に登りました」 nên đáp án chính xác là 「山に登りました」. Các phương án về biển, dọn phòng hay đi nước ngoài không được nhắc đến."
      },
      {
        "id": "dk19-2",
        "question": "<ruby>山<rt>やま</rt></ruby>に <ruby>登<rt>のぼ</rt></ruby>る <ruby>前<rt>まえ</rt></ruby>、<ruby>主人公<rt>しゅじんこう</rt></ruby>は どうでしたか。",
        "options": [
          "とても <ruby>楽<rt>たの</rt></ruby>しみでした",
          "<ruby>少<rt>すこ</rt></ruby>し <ruby>心配<rt>しんぱい</rt></ruby>でした",
          "とても <ruby>寒<rt>さむ</rt></ruby>かったです",
          "<ruby>全然<rt>ぜんぜん</rt></ruby> <ruby>疲<rt>つか</rt></ruby>れませんでした"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Lý do / Trạng thái | Độ khó: Dễ | Trọng tâm: Tìm trạng thái tâm lý trước sự việc]\n• Dịch nghĩa: Trước khi leo núi, nhân vật chính cảm thấy thế nào? - Hơi lo lắng một chút.\n• Quy tắc & Loại trừ: Văn bản viết 「前に一度も山に登ったことがありませんでしたから、少し心配でした」 nên đáp án đúng là 「少し心配でした」. Các phương án khác mâu thuẫn với nội dung."
      },
      {
        "id": "dk19-3",
        "question": "<ruby>山<rt>やま</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>で <ruby>何<rt>なん</rt></ruby>を しましたか。",
        "options": [
          "ごはんを <ruby>食<rt>た</rt></ruby>べたり、<ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>ったりしました",
          "<ruby>日本<rt>にほん</rt></ruby>の <ruby>歌<rt>うた</rt></ruby>を <ruby>練習<rt>れんしゅう</rt></ruby>したりしました",
          "<ruby>部屋<rt>へや</rt></ruby>の <ruby>掃除<rt>そうじ</rt></ruby>を したり、<ruby>洗濯<rt>せんたく</rt></ruby>を したりしました",
          "<ruby>薬<rt>くすり</rt></ruby>を <ruby>飲<rt>の</rt></ruby>んだりしました"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết hoạt động | Độ khó: Trung bình | Trọng tâm: Nhận diện cấu trúc liệt kê V-たり、V-たり します]\n• Dịch nghĩa: Đã làm gì ở trên núi? - Ăn cơm, chụp ảnh, v.v.\n• Quy tắc & Loại trừ: Đoạn văn ghi rõ 「お昼ごはんを食べたり、写真を撮ったりして」 nên phương án 「ごはんを食べたり、写真を撮ったりしました」 là chính xác. Các phương án khác nhắc đến dọn phòng, hát hay uống thuốc là sai."
      },
      {
        "id": "dk19-4",
        "question": "<ruby>山登<rt>やまのぼ</rt></ruby>りの <ruby>日記<rt>にっき</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>主人公<rt>しゅじんこう</rt></ruby>は <ruby>一人<rt>ひとり</rt></ruby>で <ruby>山<rt>やま</rt></ruby>に <ruby>登<rt>のぼ</rt></ruby>りました",
          "<ruby>山<rt>やま</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>で <ruby>何<rt>なん</rt></ruby>も しませんでした",
          "<ruby>主人公<rt>しゅじんこう</rt></ruby>は <ruby>今回<rt>こんかい</rt></ruby>が <ruby>初<rt>はじ</rt></ruby>めての <ruby>山<rt>やま</rt></ruby><ruby>登<rt>のぼ</rt></ruby>りでした",
          "<ruby>天気<rt>てんき</rt></ruby>が <ruby>悪<rt>わる</rt></ruby>くて、<ruby>景色<rt>けしき</rt></ruby>が きれいではありませんでした"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Đánh giá nội dung chung | Độ khó: Trung bình | Trọng tâm: Khớp đối chiếu thông tin đúng sai]\n• Dịch nghĩa: Câu nào sau đây đúng với nội dung bài đọc? - Nhân vật chính đây là lần đầu tiên leo núi.\n• Quy tắc & Loại trừ: Bài đọc nêu rõ 「前に一度も山に登ったことがありませんでした」 nên đây là lần đầu tiên. Các ý đi một mình, thời tiết xấu hay không làm gì đều trái ngược văn bản."
      },
      {
        "id": "dk19-5",
        "question": "<ruby>主人公<rt>しゅじんこう</rt></ruby>は <ruby>今後<rt>こんご</rt></ruby>、どうしたいと <ruby>言<rt>い</rt></ruby>っていますか。",
        "options": [
          "<ruby>外国<rt>がいこく</rt></ruby>へ <ruby>引<rt>ひ</rt></ruby><ruby>越<rt>こ</rt></ruby>したいです",
          "もう <ruby>二度<rt>にど</rt></ruby>と <ruby>山<rt>やま</rt></ruby>に <ruby>登<rt>のぼ</rt></ruby>りたくないです",
          "<ruby>仕事<rt>しごと</rt></ruby>を やめたいです",
          "いろいろな <ruby>所<rt>ところ</rt></ruby>へ <ruby>旅行<rt>りょこう</rt></ruby>したいです"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính / Nguyện vọng | Độ khó: Dễ | Trọng tâm: Nhận biết mong muốn ở cuối đoạn văn]\n• Dịch nghĩa: Nhân vật chính nói rằng sắp tới muốn làm gì? - Muốn đi du lịch đến nhiều nơi.\n• Quy tắc & Loại trừ: Câu cuối cùng ghi rõ 「いろいろな所へ旅行したいです」 nên đáp án đầu tiên chính xác. Các phương án còn lại không phản ánh nguyện vọng trong văn bản."
      }
    ],
    "translation": "Cuối tuần trước, tôi cùng bạn bè đi leo núi cao. Vì trước đó tôi chưa từng leo núi lần nào nên tôi hơi lo lắng. Nhưng thời tiết rất đẹp, phong cảnh nhìn từ trên núi xuống thực sự rất đẹp. Chúng tôi ăn trưa, chụp ảnh và rất vui vẻ. Từ nay tôi muốn rèn luyện cơ thể hơn nữa và muốn đi du lịch đến nhiều nơi khác nhau.",
    "intro": {
      "id": "dokkai-19-start",
      "lessonId": "bai-19",
      "title": "Đọc hiểu · Bài 19 · Cơ bản",
      "subTitle": "Trải nghiệm mùa hè",
      "passage": "きょねん はじめて ほっかいどうへ いきました。うまに のったり、みずうみで ふねに のったり しました。ゆきは みませんでした。わたしは まだ スキーを したことが ありません。",
      "questions": [
        {
          "id": "dk19-start-1",
          "question": "どこで ふねに のりましたか。",
          "options": [
            "かわ",
            "みずうみ",
            "こうえん",
            "うみ"
          ],
          "correctIdx": 1,
          "explanation": "みずうみ là hồ nước."
        },
        {
          "id": "dk19-start-2",
          "question": "まだ したことが ないのは どれですか。",
          "options": [
            "ほっかいどうへ いくこと",
            "うまに のること",
            "ふねに のること",
            "スキー"
          ],
          "correctIdx": 3,
          "explanation": "まだ～たことがありません cho biết chưa từng trượt tuyết."
        }
      ],
      "translation": "Năm ngoái lần đầu tôi đến Hokkaido. Tôi cưỡi ngựa và đi thuyền trên hồ. Tôi không thấy tuyết. Tôi chưa từng trượt tuyết."
    },
    "challenge": {
      "id": "dokkai-19-plus",
      "lessonId": "bai-19",
      "title": "Đọc hiểu · Bài 19 · Nâng cao",
      "subTitle": "Chuyến tham quan nông trại cùng lớp",
      "passage": "せんしゅうの日ようび、クラスの友だちとバスでのうじょうへいきました。わたしはうまにのったことがありませんでした。のうじょうで、みんなでうまにのったり、うしのしゃしんをとったりしました。ひるごはんをたべてから、はたけでトマトをとったり、ぎゅうにゅうをのんだりしました。\nわたしはくにでやさいをつくったことがありますが、ここのトマトはいちばんあまかったです。ゆうがた、すずしくなりましたから、<ruby>五時<rt>ごじ</rt></ruby>にバスでかえりました。またいきたいです。",
      "questions": [
        {
          "id": "dk19-plus-1",
          "question": "この人は、のうじょうへいく前に、なにをしたことがありますか。",
          "options": [
            "くにでうまにのったことがあります。",
            "せんしゅうのまえに、こののうじょうへきたことがあります。",
            "くにでやさいをつくったことがあります。",
            "のうじょうでぎゅうにゅうをつくったことがあります。"
          ],
          "correctIdx": 2,
          "explanation": "Trong bài viết rằng trước chuyến đi tác giả chưa từng cưỡi ngựa bao giờ, nhưng ở quê từng trồng rau rồi."
        },
        {
          "id": "dk19-plus-2",
          "question": "ただしいぶんはどれですか。",
          "options": [
            "うまはすこしこわかったですから、のりませんでした。",
            "ひるごはんの前に、はたけでトマトをたくさんたべました。",
            "ひるごはんのあとで、トマトをとったり、ぎゅうにゅうをのんだりしました。",
            "あつかったですから、<ruby>五時<rt>ごじ</rt></ruby>の前にうちへかえりました。"
          ],
          "correctIdx": 2,
          "explanation": "Sau khi ăn trưa mọi người mới ra ruộng hái cà chua và uống sữa bò. Cà chua rất ngọt và chiều tối trời mát mẻ thì 5 giờ mới đi xe buýt về."
        },
        {
          "id": "dk19-plus-3",
          "question": "この日、はじめてけいけんしたことはどれですか。",
          "options": [
            "やさいをそだてること",
            "うしにのること",
            "くにでやさいをつくること",
            "うまにのること"
          ],
          "correctIdx": 3,
          "explanation": "Trước chuyến đi người kể chưa từng cưỡi ngựa, còn tại nông trại thì đã cưỡi."
        },
        {
          "id": "dk19-plus-4",
          "question": "ここのトマトのあじはどうでしたか。",
          "options": [
            "いままででいちばんあまい",
            "くにのトマトのほうがあまい",
            "すこしすっぱい",
            "くにのトマトとおなじあじ"
          ],
          "correctIdx": 0,
          "explanation": "Dù từng trồng rau ở quê, người kể nhận xét cà chua ở đây ngọt nhất."
        },
        {
          "id": "dk19-plus-5",
          "question": "かえったときのようすはどれですか。",
          "options": [
            "すずしくなって、<ruby>五時<rt>ごじ</rt></ruby>にバスにのりました",
            "あさ<ruby>五時<rt>ごじ</rt></ruby>にうまにのりました",
            "ひるごはんの前にバスにのりました",
            "あつくなって、<ruby>五時<rt>ごじ</rt></ruby>にあるいてかえりました"
          ],
          "correctIdx": 0,
          "explanation": "Đến chiều trời mát hơn, cả nhóm về bằng xe buýt lúc năm giờ."
        }
      ],
      "translation": "Chủ nhật tuần trước, tôi đã đi nông trại bằng xe buýt cùng các bạn trong lớp. Trước đó tôi chưa từng cưỡi ngựa bao giờ. Ở nông trại, mọi người đã cùng nhau cưỡi ngựa và chụp ảnh bò. Sau khi ăn trưa, chúng tôi đã hái cà chua ở ngoài ruộng và uống sữa bò. Ở quê tôi từng trồng rau rồi, nhưng cà chua ở đây là ngọt nhất. Buổi chiều tối trời trở nên mát mẻ, nên lúc năm giờ chúng tôi đã về bằng xe buýt. Tôi muốn đi nữa."
    }
  },
  {
    "id": "dokkai-20",
    "lessonId": "bai-20",
    "title": "Bài Đọc Hiểu - Bài 20 Minna",
    "subTitle": "Chuỗi tin nhắn chat thân mật giữa hai người bạn (Casual friend chat log)",
    "description": "Đọc đoạn hội thoại giữa hai người bạn về kế hoạch cuối tuần và chọn đáp án đúng.",
    "passage": "A: <ruby>明日<rt>あした</rt></ruby>、<ruby>暇<rt>ひま</rt></ruby>？<ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>に <ruby>行<rt>い</rt></ruby>かない？\nB: <ruby>明日<rt>あした</rt></ruby>は <ruby>忙<rt>いそが</rt></ruby>しいんだ。<ruby>今月<rt>こんげつ</rt></ruby>の <ruby>終<rt>お</rt></ruby>わりに <ruby>試験<rt>しけん</rt></ruby>が あるから。<ruby>勉強<rt>べんきょう</rt></ruby>を しなきゃ いけないんだ。\nA: そうか。じゃあ、<ruby>今月<rt>こんげつ</rt></ruby>の <ruby>終<rt>お</rt></ruby>わりは <ruby>無理<rt>むり</rt></ruby>？\nB: うん、<ruby>無理<rt>むり</rt></ruby>だよ。<ruby>来月<rt>らいげつ</rt></ruby>の <ruby>初<rt>はじ</rt></ruby>めなら <ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だよ。\nA: わかった。<ruby>来月<rt>らいげつ</rt></ruby>の <ruby>初<rt>はじ</rt></ruby>めに <ruby>行<rt>い</rt></ruby>こう！また <ruby>電話<rt>でんわ</rt></ruby>するね。\nB: うん、<ruby>待<rt>ま</rt></ruby>ってるよ。",
    "questions": [
      {
        "id": "dk20-1",
        "question": "Bは <ruby>明日<rt>あした</rt></ruby>、<ruby>何<rt>なに</rt></ruby>を しますか。",
        "options": [
          "<ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>ます",
          "<ruby>勉強<rt>べんきょう</rt></ruby>を します",
          "<ruby>友達<rt>ともだち</rt></ruby>と <ruby>会<rt>あ</rt></ruby>います",
          "<ruby>旅行<rt>りょこう</rt></ruby>に <ruby>行<rt>い</rt></ruby>きます"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Nội dung bài đọc]\n• Dịch nghĩa: Ngày mai B làm gì?\n• Quy tắc & Loại trừ: Trong bài B nói 「勉強を しなきゃいけないんだ」 (phải học bài), nên chọn 「勉強を します」."
      },
      {
        "id": "dk20-2",
        "question": "<ruby>映画<rt>えいが</rt></ruby>は いつ <ruby>行<rt>い</rt></ruby>きますか。",
        "options": [
          "<ruby>今月<rt>こんげつ</rt></ruby>の <ruby>終<rt>お</rt></ruby>わり",
          "<ruby>来月<rt>らいげつ</rt></ruby>の <ruby>終<rt>お</rt></ruby>わり",
          "<ruby>明日<rt>あした</rt></ruby>",
          "<ruby>来月<rt>らいげつ</rt></ruby>の <ruby>初<rt>はじ</rt></ruby>め"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Trình tự | Độ khó: Trung bình | Trọng tâm: Thời gian]\n• Dịch nghĩa: Khi nào họ đi xem phim?\n• Quy tắc & Loại trừ: A chốt lại 「来月の 初めに 行こう！」 (Đầu tháng sau đi nhé), nên chọn 「来月の 初め」."
      },
      {
        "id": "dk20-3",
        "question": "Bは <ruby>今月<rt>こんげつ</rt></ruby>の <ruby>終<rt>お</rt></ruby>わりに <ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>に <ruby>行<rt>い</rt></ruby>く ことが できますか。",
        "options": [
          "いいえ、<ruby>行<rt>い</rt></ruby>く ことが できません",
          "はい、<ruby>行<rt>い</rt></ruby>く ことが できます",
          "はい、<ruby>試験<rt>しけん</rt></ruby>が あります",
          "いいえ、<ruby>映画<rt>えいが</rt></ruby>が ありません"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Phủ định | Độ khó: Trung bình | Trọng tâm: Khả năng]\n• Dịch nghĩa: B có thể đi xem phim vào cuối tháng này không?\n• Quy tắc & Loại trừ: B trả lời 「うん、無理だよ」 (Ừ, không được đâu), nên chọn 「いいえ、行くことができません」."
      },
      {
        "id": "dk20-4",
        "question": "<ruby>映画<rt>えいが</rt></ruby>の <ruby>約束<rt>やくそく</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "Aは <ruby>明日<rt>あした</rt></ruby> <ruby>勉強<rt>べんきょう</rt></ruby>します",
          "Bは <ruby>明日<rt>あした</rt></ruby> <ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>ます",
          "<ruby>二人<rt>ふたり</rt></ruby>は <ruby>今月<rt>こんげつ</rt></ruby>の <ruby>終<rt>お</rt></ruby>わりに <ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>ます",
          "<ruby>二人<rt>ふたり</rt></ruby>は <ruby>来月<rt>らいげつ</rt></ruby>の <ruby>初<rt>はじ</rt></ruby>めに <ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>ます"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Nội dung tổng quát]\n• Dịch nghĩa: Câu nào đúng với nội dung bài?\n• Quy tắc & Loại trừ: Hai người đã thống nhất đi vào đầu tháng sau, nên chọn 「二人は 来月の 初めに 映画を 見ます」."
      },
      {
        "id": "dk20-5",
        "question": "Bは <ruby>今月<rt>こんげつ</rt></ruby>の <ruby>終<rt>お</rt></ruby>わりに <ruby>何<rt>なに</rt></ruby>が ありますか。",
        "options": [
          "<ruby>旅行<rt>りょこう</rt></ruby>",
          "<ruby>映画<rt>えいが</rt></ruby>",
          "<ruby>試験<rt>しけん</rt></ruby>",
          "<ruby>勉強<rt>べんきょう</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Lý do]\n• Dịch nghĩa: Cuối tháng này B có việc gì?\n• Quy tắc & Loại trừ: B nói 「今月の 終わりに 試験が あるから」 (Vì cuối tháng này có bài thi), nên chọn 「試験」."
      }
    ],
    "translation": "A: Ngày mai cậu rảnh không? Đi xem phim không?\nB: Ngày mai tớ bận. Vì cuối tháng này có bài thi. Tớ phải học bài.\nA: Thế à. Vậy cuối tháng này không được à?\nB: Ừ, không được đâu. Nếu đầu tháng sau thì được đấy.\nA: Tớ hiểu rồi. Đầu tháng sau đi nhé! Tớ sẽ gọi điện lại nhé.\nB: Ừ, tớ chờ nhé.",
    "intro": {
      "id": "dokkai-20-start",
      "lessonId": "bai-20",
      "title": "Đọc hiểu · Bài 20 · Cơ bản",
      "subTitle": "Tin nhắn cuối tuần",
      "passage": "ユキ「<ruby>土曜日<rt>どようび</rt></ruby>、ひま？ えいがを みに いかない？」 ケン「ごめん、<ruby>土曜日<rt>どようび</rt></ruby>は バイトだよ。<ruby>日曜日<rt>にちようび</rt></ruby>は どう？」 ユキ「いいよ。じゃ、<ruby>日曜日<rt>にちようび</rt></ruby>の ２じに えきで あおう。」",
      "questions": [
        {
          "id": "dk20-start-1",
          "question": "ケンは <ruby>土曜日<rt>どようび</rt></ruby>に なにを する？",
          "options": [
            "りょこう",
            "べんきょう",
            "えいが",
            "バイト"
          ],
          "correctIdx": 3,
          "explanation": "バイト là việc làm thêm."
        },
        {
          "id": "dk20-start-2",
          "question": "ふたりは どこで あう？",
          "options": [
            "えいがかん",
            "がっこう",
            "えき",
            "きっさてん"
          ],
          "correctIdx": 2,
          "explanation": "Tin nhắn cuối chốt địa điểm ở ga."
        }
      ],
      "translation": "Yuki rủ Ken đi xem phim thứ bảy. Ken bận làm thêm nên đề nghị chủ nhật. Yuki đồng ý và hẹn 2 giờ chủ nhật ở ga."
    },
    "challenge": {
      "id": "dokkai-20-plus",
      "lessonId": "bai-20",
      "title": "Đọc hiểu · Bài 20 · Nâng cao",
      "subTitle": "Nhắn tin hẹn đi chơi cuối tuần",
      "passage": "けん「あしたのどようび、ひま？」りな「うん、ごごからひまだよ。あさ、びょういんへいく。」けん「そう。じゃあ、ごご一じにあわない？えいがをみにいかない？」りな「いいね！あたらしいアニメをみたい。」けん「まだみたことがないよ。\nえいがの前に、パスタをたべない？」りな「ううん、うちでたべてからいく。えいがのあとで、ケーキをたべない？」けん「いいよ！一じにえきのまえでまっているよ。」りな「わかった。じゃあ、あしたね。」",
      "questions": [
        {
          "id": "dk20-plus-1",
          "question": "りなさんは、あしたのどようびに、なにをしますか。",
          "options": [
            "あさから、けんさんとパスタをたべて、アニメをみます。",
            "けんさんとひるごはんをたべてから、びょういんへいきます。",
            "ごご一じから、えきのまえでケーキをたべます。",
            "びょういんへいって、ひるごはんをたべて、けんさんとえいがをみます。"
          ],
          "correctIdx": 3,
          "explanation": "Sáng thứ Bảy Rina đi bệnh viện, trưa ăn ở nhà xong mới ra ga gặp Ken lúc 1 giờ chiều để đi xem phim rồi sau đó ăn bánh ngọt."
        },
        {
          "id": "dk20-plus-2",
          "question": "ただしいぶんはどれですか。",
          "options": [
            "りなさんは、どようびのあさもひまです。",
            "<ruby>二人<rt>ふたり</rt></ruby>はえいがの前に、いっしょにパスタをたべます。",
            "けんさんは、もうこのアニメをみたことがあります。",
            "けんさんは、このあたらしいアニメをはじめてみます。"
          ],
          "correctIdx": 3,
          "explanation": "Ken nói mình chưa từng xem bộ anime mới này, Rina ăn ở nhà trước khi đi xem phim nên không ăn mì Ý, và buổi sáng Rina đi bệnh viện."
        },
        {
          "id": "dk20-plus-3",
          "question": "<ruby>二人<rt>ふたり</rt></ruby>はいつ、どこであいますか。",
          "options": [
            "どようびのごご<ruby>二時<rt>にじ</rt></ruby>にえいがかん",
            "どようびのごご<ruby>一時<rt>いちじ</rt></ruby>にえきのまえ",
            "にちようびのごご<ruby>一時<rt>いちじ</rt></ruby>にえきのまえ",
            "どようびのあさ<ruby>一時<rt>いちじ</rt></ruby>にびょういん"
          ],
          "correctIdx": 1,
          "explanation": "Ken đề xuất một giờ chiều và cuối cuộc trò chuyện xác nhận sẽ chờ trước ga vào thứ Bảy."
        },
        {
          "id": "dk20-plus-4",
          "question": "けんさんがさそいましたが、りなさんがことわったことはなんですか。",
          "options": [
            "えきのまえであうこと",
            "えいがの前にパスタをたべること",
            "アニメをみること",
            "えいがのあとでケーキをたべること"
          ],
          "correctIdx": 1,
          "explanation": "Rina đáp ううん và nói sẽ ăn ở nhà, nên hai người bỏ kế hoạch ăn mì trước phim."
        },
        {
          "id": "dk20-plus-5",
          "question": "ケーキについて、<ruby>二人<rt>ふたり</rt></ruby>はどうきめましたか。",
          "options": [
            "りなさんがさそいましたが、けんさんはことわりました",
            "けんさんがさそって、えいがの前にたべます",
            "けんさんがひとりでたべます",
            "りなさんがさそって、えいがのあとでたべます"
          ],
          "correctIdx": 3,
          "explanation": "Rina rủ ăn bánh sau khi xem phim. Ken nhận lời bằng いいよ."
        }
      ],
      "translation": "Ken: \"Thứ Bảy ngày mai cậu rảnh không?\" Rina: \"Ừ, từ buổi chiều tớ rảnh đấy. Buổi sáng tớ đi bệnh viện.\" Ken: \"Vậy à. Thế thì một giờ chiều gặp nhau nhé? Đi xem phim không?\" Rina: \"Hay đấy! Tớ muốn xem bộ anime mới.\" Ken: \"Tớ chưa từng xem bộ đó đâu. Trước khi xem phim, đi ăn mì Ý không?\" Rina: \"Không, tớ ăn ở nhà rồi mới đi. Sau khi xem phim xong, đi ăn bánh ngọt không?\" Ken: \"Được đấy! Một giờ tớ chờ ở trước nhà ga nhé.\" Rina: \"Tớ hiểu rồi. Vậy hẹn ngày mai nhé.\""
    }
  },
  {
    "id": "dokkai-21",
    "lessonId": "bai-21",
    "title": "Bài Đọc Hiểu - Bài 21 Minna",
    "subTitle": "Góc ý kiến học sinh về quy định trường học (Student opinion board post)",
    "description": "Đọc bài viết trên bảng tin của trường và trả lời các câu hỏi về ý kiến của học sinh.",
    "passage": "わたしは <ruby>学校<rt>がっこう</rt></ruby>の <ruby>規則<rt>きそく</rt></ruby>について <ruby>意見<rt>いけん</rt></ruby>が あります。<ruby>今<rt>いま</rt></ruby>の <ruby>規則<rt>きそく</rt></ruby>は <ruby>少<rt>すこ</rt></ruby>し <ruby>不便<rt>ふべん</rt></ruby>だと <ruby>思<rt>おも</rt></ruby>います。<ruby>特<rt>とく</rt></ruby>に <ruby>携帯電話<rt>けいたいでんわ</rt></ruby>の <ruby>規則<rt>きそく</rt></ruby>です。<ruby>学校<rt>がっこう</rt></ruby>で <ruby>携帯電話<rt>けいたいでんわ</rt></ruby>を <ruby>使<rt>つか</rt></ruby>ってはいけません。でも、<ruby>急<rt>きゅう</rt></ruby>な <ruby>用事<rt>ようじ</rt></ruby>の <ruby>時<rt>とき</rt></ruby>、<ruby>家族<rt>かぞく</rt></ruby>と <ruby>連絡<rt>れんらく</rt></ruby>が できなくて <ruby>困<rt>こま</rt></ruby>ります。<ruby>他<rt>ほか</rt></ruby>の <ruby>学生<rt>がくせい</rt></ruby>も <ruby>同<rt>おな</rt></ruby>じだと <ruby>思<rt>おも</rt></ruby>います。<ruby>来週<rt>らいしゅう</rt></ruby>、<ruby>先生<rt>せんせい</rt></ruby>と <ruby>話<rt>はなし</rt></ruby>を します。<ruby>教室<rt>きょうしつ</rt></ruby>では <ruby>使<rt>つか</rt></ruby>いませんが、<ruby>昼休<rt>ひるやす</rt></ruby>みは <ruby>使<rt>つか</rt></ruby>っても いいと <ruby>言<rt>い</rt></ruby>いたいです。<ruby>規則<rt>きそく</rt></ruby>を <ruby>変<rt>か</rt></ruby>えてほしいと <ruby>言<rt>い</rt></ruby>います。",
    "questions": [
      {
        "id": "dk21-1",
        "question": "この <ruby>学生<rt>がくせい</rt></ruby>は <ruby>何<rt>なに</rt></ruby>について <ruby>意見<rt>いけん</rt></ruby>が ありますか。",
        "options": [
          "<ruby>携帯電話<rt>けいたいでんわ</rt></ruby>の <ruby>値段<rt>ねだん</rt></ruby>",
          "<ruby>先生<rt>せんせい</rt></ruby>の <ruby>話<rt>はなし</rt></ruby>",
          "<ruby>来週<rt>らいしゅう</rt></ruby>の <ruby>予定<rt>よてい</rt></ruby>",
          "<ruby>学校<rt>がっこう</rt></ruby>の <ruby>規則<rt>きそく</rt></ruby>"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Tìm thông tin chính]\n• Dịch nghĩa: Học sinh này có ý kiến về vấn đề gì? - Quy định của nhà trường.\n• Quy tắc & Loại trừ: Câu đầu tiên của bài viết nêu rõ 「わたしは学校の規則について意見があります」."
      },
      {
        "id": "dk21-2",
        "question": "<ruby>学生<rt>がくせい</rt></ruby>は <ruby>携帯電話<rt>けいたいでんわ</rt></ruby>の <ruby>規則<rt>きそく</rt></ruby>を どう <ruby>思<rt>おも</rt></ruby>っていますか。",
        "options": [
          "<ruby>変<rt>か</rt></ruby>えなくていい",
          "<ruby>少<rt>すこ</rt></ruby>し <ruby>不便<rt>ふべん</rt></ruby>だ",
          "とても <ruby>便利<rt>べんり</rt></ruby>だ",
          "とても <ruby>大切<rt>たいせつ</rt></ruby>だ"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Nội dung | Độ khó: Dễ | Trọng tâm: Hiểu cảm xúc]\n• Dịch nghĩa: Học sinh nghĩ thế nào về quy định điện thoại? - Hơi bất tiện.\n• Quy tắc & Loại trừ: Bài viết ghi 「今の規則は少し不便だと思います」."
      },
      {
        "id": "dk21-3",
        "question": "<ruby>学生<rt>がくせい</rt></ruby>は <ruby>来週<rt>らいしゅう</rt></ruby> <ruby>何<rt>なに</rt></ruby>を しますか。",
        "options": [
          "<ruby>先生<rt>せんせい</rt></ruby>と <ruby>話<rt>はなし</rt></ruby>を します",
          "<ruby>携帯電話<rt>けいたいでんわ</rt></ruby>を <ruby>買<rt>か</rt></ruby>います",
          "<ruby>規則<rt>きそく</rt></ruby>を <ruby>守<rt>まも</rt></ruby>ります",
          "<ruby>他<rt>ほか</rt></ruby>の <ruby>学生<rt>がくせい</rt></ruby>と <ruby>遊<rt>あそ</rt></ruby>びます"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Trình tự | Độ khó: Dễ | Trọng tâm: Hành động tương lai]\n• Dịch nghĩa: Tuần sau học sinh sẽ làm gì? - Nói chuyện với giáo viên.\n• Quy tắc & Loại trừ: Bài viết ghi 「来週、先生と話をします」."
      },
      {
        "id": "dk21-4",
        "question": "<ruby>学校<rt>がっこう</rt></ruby>の <ruby>規則<rt>きそく</rt></ruby>についての <ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "<ruby>先生<rt>せんせい</rt></ruby>は <ruby>規則<rt>きそく</rt></ruby>を <ruby>変<rt>か</rt></ruby>えました",
          "<ruby>学校<rt>がっこう</rt></ruby>で <ruby>携帯電話<rt>けいたいでんわ</rt></ruby>を <ruby>使<rt>つか</rt></ruby>ってもいいです",
          "<ruby>学生<rt>がくせい</rt></ruby>は <ruby>規則<rt>きそく</rt></ruby>を <ruby>変<rt>か</rt></ruby>えてほしいと <ruby>思<rt>おも</rt></ruby>っています",
          "<ruby>他<rt>ほか</rt></ruby>の <ruby>学生<rt>がくせい</rt></ruby>は <ruby>規則<rt>きそく</rt></ruby>が <ruby>便利<rt>べんり</rt></ruby>だと <ruby>思<rt>おも</rt></ruby>っています"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Câu nào đúng với nội dung bài? - Học sinh muốn thay đổi quy định.\n• Quy tắc & Loại trừ: Bài viết ghi 「規則を変えてほしいと言います」, các câu khác trái ngược với nội dung bài."
      },
      {
        "id": "dk21-5",
        "question": "<ruby>学生<rt>がくせい</rt></ruby>は <ruby>何<rt>なに</rt></ruby>を <ruby>言<rt>い</rt></ruby>いたいですか。",
        "options": [
          "<ruby>規則<rt>きそく</rt></ruby>を <ruby>変<rt>か</rt></ruby>えてほしい",
          "<ruby>携帯電話<rt>けいたいでんわ</rt></ruby>を <ruby>買<rt>か</rt></ruby>ってほしい",
          "<ruby>学校<rt>がっこう</rt></ruby>を <ruby>休<rt>やす</rt></ruby>みたい",
          "<ruby>先生<rt>せんせい</rt></ruby>と <ruby>話<rt>はなし</rt></ruby>をしたくない"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Mục đích bài viết]\n• Dịch nghĩa: Học sinh muốn nói điều gì? - Muốn thay đổi quy định.\n• Quy tắc & Loại trừ: Mục đích chính của bài viết là bày tỏ mong muốn thay đổi quy định hiện tại."
      }
    ],
    "translation": "Tôi có ý kiến về quy định của nhà trường. Tôi nghĩ quy định hiện tại hơi bất tiện. Đặc biệt là quy định về điện thoại di động. Ở trường không được sử dụng điện thoại di động. Nhưng khi có việc gấp, vì không thể liên lạc với gia đình nên tôi rất khó xử. Tôi nghĩ các học sinh khác cũng nghĩ như vậy. Tuần sau, tôi sẽ nói chuyện với giáo viên. Tôi muốn nói rằng trong lớp học thì không dùng, nhưng giờ nghỉ trưa thì có thể dùng. Tôi sẽ nói rằng tôi muốn thay đổi quy định.",
    "intro": {
      "id": "dokkai-21-start",
      "lessonId": "bai-21",
      "title": "Đọc hiểu · Bài 21 · Cơ bản",
      "subTitle": "Ý kiến về thư viện",
      "passage": "わたしは がっこうの としょかんが べんりだと おもいます。でも、いまは ごご５じに しまります。<ruby>先生<rt>せんせい</rt></ruby>は「らいげつから ７じまで あけます」と いいました。",
      "questions": [
        {
          "id": "dk21-start-1",
          "question": "いま なんじに しまりますか。",
          "options": [
            "ごご６じ",
            "ごご５じ",
            "ごご４じ",
            "ごご７じ"
          ],
          "correctIdx": 1,
          "explanation": "いま chỉ giờ đóng hiện hành."
        },
        {
          "id": "dk21-start-2",
          "question": "いつから ごご７じに しまりますか。",
          "options": [
            "こんげつ",
            "らいねん",
            "きのう",
            "らいげつ"
          ],
          "correctIdx": 3,
          "explanation": "らいげつから là từ tháng sau."
        }
      ],
      "translation": "Tôi thấy thư viện trường tiện lợi nhưng hiện đóng lúc 5 giờ chiều. Thầy nói từ tháng sau sẽ mở đến 7 giờ."
    },
    "challenge": {
      "id": "dokkai-21-plus",
      "lessonId": "bai-21",
      "title": "Đọc hiểu · Bài 21 · Nâng cao",
      "subTitle": "Ý kiến về quy định điện thoại ở trường",
      "passage": "わたしの<ruby>学校<rt>がっこう</rt></ruby>では、きょうしつでけいたいでんわをつかってはいけません。きのう、みんなはこのルールについて話しました。<ruby>先生<rt>せんせい</rt></ruby>は「べんきょうのじかんにつかってはいけません」と言いました。わたしもそう思います。でも、マリアさんは「じしょをつかいたいです。\nけいたいはべんりだと思います」と言いました。けんさんは「かみのじしょがありますから、つかわなくてもいいと思います」と言いました。でも、わたしはやすみじかんだけつかってもいいと思います。",
      "questions": [
        {
          "id": "dk21-plus-1",
          "question": "じしょについて、マリアさんとけんさんのいけんはどうちがいますか。",
          "options": [
            "マリアさんはけいたいを、けんさんはかみのじしょをつかいたいです。",
            "けんさんだけがけいたいをつかいたいです。",
            "<ruby>二人<rt>ふたり</rt></ruby>ともかみのじしょがいいと思っています。",
            "<ruby>二人<rt>ふたり</rt></ruby>ともけいたいをつかいたいです。"
          ],
          "correctIdx": 0,
          "explanation": "Tác giả đồng ý với thầy giáo rằng không dùng điện thoại trong giờ học, Ken cũng cho rằng có từ điển giấy nên không cần dùng, chỉ Maria muốn dùng để tra từ điển."
        },
        {
          "id": "dk21-plus-2",
          "question": "「わたし」はけいたいでんわについて、どう思っていますか。",
          "options": [
            "じしょがありませんから、じゅぎょうでもつかいたいです。",
            "べんきょうのじかんはだめですが、やすみじかんはいいです。",
            "やすみじかんにも、けいたいでんわをつかってはいけません。",
            "いつでもどこでもつかってもいいです。"
          ],
          "correctIdx": 1,
          "explanation": "Tác giả đồng tình với thầy giáo là cấm dùng điện thoại trong giờ học, nhưng nghĩ rằng cho phép dùng vào giờ giải lao thì hợp lý."
        },
        {
          "id": "dk21-plus-3",
          "question": "<ruby>学校<rt>がっこう</rt></ruby>の今のルールはどれですか。",
          "options": [
            "じしょならいつもつかってもいいです",
            "<ruby>学校<rt>がっこう</rt></ruby>でかみのじしょをつかってはいけません",
            "きょうしつでけいたいをつかってはいけません",
            "やすみじかんはきょうしつでつかってもいいです"
          ],
          "correctIdx": 2,
          "explanation": "Câu mở đầu nêu nội quy hiện tại. Việc cho dùng điện thoại vào giờ nghỉ là ý kiến riêng của người kể."
        },
        {
          "id": "dk21-plus-4",
          "question": "みんながきのう話したのはどんなことですか。",
          "options": [
            "じしょのねだん",
            "<ruby>学校<rt>がっこう</rt></ruby>でけいたいをかうこと",
            "<ruby>学校<rt>がっこう</rt></ruby>でけいたいをつかうこと",
            "やすみじかんのながさ"
          ],
          "correctIdx": 2,
          "explanation": "このルール nhắc lại quy định dùng điện thoại trong lớp ở câu trước."
        },
        {
          "id": "dk21-plus-5",
          "question": "<ruby>先生<rt>せんせい</rt></ruby>のことばにすぐ「わたしもそう思います」とあります。「そう」はどんなことですか。",
          "options": [
            "かみのじしょをかうこと",
            "べんきょうの<ruby>時間<rt>じかん</rt></ruby>はけいたいをつかわないこと",
            "やすみ<ruby>時間<rt>じかん</rt></ruby>もけいたいをつかわないこと",
            "けいたいでじしょをつかうこと"
          ],
          "correctIdx": 1,
          "explanation": "そう thay cho ý thầy vừa nêu về thời gian học. Ý kiến của Maria và Ken xuất hiện sau đó."
        }
      ],
      "translation": "Ở trường của tôi, trong lớp học không được dùng điện thoại di động. Hôm qua, mọi người đã thảo luận về quy định này. Thầy giáo nói rằng \"Trong giờ học thì không được sử dụng\". Tôi cũng nghĩ như vậy. Nhưng bạn Maria lại nói \"Em muốn dùng từ điển. Em nghĩ điện thoại rất tiện lợi\". Bạn Ken thì nói \"Vì có từ điển giấy rồi nên em nghĩ không dùng cũng được\". Tuy nhiên, tôi nghĩ chỉ sử dụng vào giờ nghỉ giải lao thôi thì được."
    }
  },
  {
    "id": "dokkai-22",
    "lessonId": "bai-22",
    "title": "Bài Đọc Hiểu - Bài 22 Minna",
    "subTitle": "Tin rao tìm phòng trọ / mô tả căn hộ cho thuê (Apartment rental listing)",
    "description": "Đọc đoạn văn ngắn giới thiệu về căn hộ cho thuê và trả lời các câu hỏi đọc hiểu kiểm tra ngữ pháp mệnh đề định ngữ bài 22.",
    "passage": "ここは <ruby>私<rt>わたし</rt></ruby>が <ruby>住<rt>す</rt></ruby>んで いる <ruby>部屋<rt>へや</rt></ruby>です。この <ruby>部屋<rt>へや</rt></ruby>は <ruby>会社<rt>かいしゃ</rt></ruby>から <ruby>近<rt>ちか</rt></ruby>い ですから、まいにち <ruby>会社<rt>かいしゃ</rt></ruby>へ <ruby>歩<rt>ある</rt></ruby>いて <ruby>行<rt>い</rt></ruby>きます。<ruby>部屋<rt>へや</rt></ruby>は あまり <ruby>広<rt>ひろ</rt></ruby>くありませんが、<ruby>家賃<rt>やちん</rt></ruby>は <ruby>安<rt>やす</rt></ruby>い です。きのう デパートで <ruby>買<rt>か</rt></ruby>った <ruby>机<rt>つくえ</rt></ruby>と <ruby>椅子<rt>いす</rt></ruby>が あります。あした <ruby>友<rt>とも</rt></ruby>だちが <ruby>来<rt>く</rt></ruby>る <ruby>約束<rt>やくそく</rt></ruby>が ありますが、まだ <ruby>部屋<rt>へや</rt></ruby>の <ruby>掃除<rt>そうじ</rt></ruby>を する <ruby>時間<rt>じかん</rt></ruby>が ありません。でも、とても すてきな <ruby>部屋<rt>へや</rt></ruby>です。",
    "questions": [
      {
        "id": "dk22-1",
        "question": "<ruby>部屋<rt>へや</rt></ruby>と <ruby>会社<rt>かいしゃ</rt></ruby>の <ruby>距離<rt>きょり</rt></ruby>について、<ruby>正<rt>ただ</rt></ruby>しい ものは どれですか。",
        "options": [
          "<ruby>会社<rt>かいしゃ</rt></ruby>まで <ruby>電車<rt>でんしゃ</rt></ruby>で <ruby>行<rt>い</rt></ruby>きます。",
          "<ruby>会社<rt>かいしゃ</rt></ruby>は ありません。",
          "<ruby>会社<rt>かいしゃ</rt></ruby>から <ruby>近<rt>ちか</rt></ruby>いです。",
          "<ruby>会社<rt>かいしゃ</rt></ruby>から <ruby>遠<rt>とお</rt></ruby>いです。"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Xác định khoảng cách từ phòng đến công ty]\n• Dịch nghĩa: Câu hỏi: Về khoảng cách giữa phòng và công ty, cái nào là đúng? - Phương án đúng: Gần công ty.\n• Quy tắc & Loại trừ: Bài đọc ghi rõ 「この 部屋は 会社から 近い です」 nên chọn 「会社から 近いです」. Các phương án khác trái ngược hoặc không đúng với văn bản."
      },
      {
        "id": "dk22-2",
        "question": "<ruby>話<rt>はなし</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で、<ruby>机<rt>つくえ</rt></ruby>は いつ <ruby>買<rt>か</rt></ruby>いましたか。",
        "options": [
          "<ruby>明日<rt>あした</rt></ruby>",
          "<ruby>昨日<rt>きのう</rt></ruby>",
          "<ruby>今日<rt>きょう</rt></ruby>",
          "<ruby>来週<rt>らいしゅう</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Thời gian hành động | Độ khó: Dễ | Trọng tâm: Xác định thời gian mua bàn]\n• Dịch nghĩa: Câu hỏi: Trong bài, cái bàn được mua khi nào? - Phương án đúng: Hôm qua.\n• Quy tắc & Loại trừ: Mệnh đề định ngữ ghi 「きのう デパートで 買った 机」 nghĩa là chiếc bàn đã mua ngày hôm qua. Do đó chọn 「昨日」."
      },
      {
        "id": "dk22-3",
        "question": "<ruby>部屋<rt>へや</rt></ruby>の <ruby>掃除<rt>そうじ</rt></ruby>について、<ruby>正<rt>ただ</rt></ruby>しい ものは どれですか。",
        "options": [
          "<ruby>掃除<rt>そうじ</rt></ruby>の <ruby>時間<rt>じかん</rt></ruby>が ありません。",
          "もう <ruby>掃除<rt>そうじ</rt></ruby>を しました。",
          "<ruby>毎日<rt>まいにち</rt></ruby> <ruby>掃除<rt>そうじ</rt></ruby>を します。",
          "<ruby>掃除<rt>そうじ</rt></ruby>の <ruby>時間<rt>じかん</rt></ruby>が あります。"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Bẫy phủ định / ngoại lệ | Độ khó: Trung bình | Trọng tâm: Trạng thái thời gian dọn dẹp phòng]\n• Dịch nghĩa: Câu hỏi: Về việc dọn dẹp phòng, cái nào là đúng? - Phương án đúng: Không có thời gian dọn dẹp.\n• Quy tắc & Loại trừ: Văn bản nêu rõ 「まだ 部屋の 掃除を する 時間が ありません」 nên chọn 「掃除の時間 が ありません」. Các phương án còn lại mâu thuẫn với bài đọc."
      },
      {
        "id": "dk22-4",
        "question": "この <ruby>部屋<rt>へや</rt></ruby>についての <ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "<ruby>明日<rt>あした</rt></ruby> <ruby>家族<rt>かぞく</rt></ruby>が <ruby>来<rt>き</rt></ruby>ます。",
          "<ruby>会社<rt>かいしゃ</rt></ruby>まで <ruby>歩<rt>ある</rt></ruby>いて <ruby>行<rt>い</rt></ruby>きます。",
          "<ruby>部屋<rt>へや</rt></ruby>は あまり すてきでは ありません。",
          "<ruby>家賃<rt>やちん</rt></ruby>は <ruby>高<rt>たか</rt></ruby>いです。"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Khớp nội dung | Độ khó: Trung bình | Trọng tâm: Nhận định đúng theo văn bản]\n• Dịch nghĩa: Câu hỏi: Nội dung nào khớp với bài đọc? - Phương án đúng: Đi bộ đến công ty.\n• Quy tắc & Loại trừ: Đoạn văn có câu 「まいにち 会社へ 歩いて 行きます」, khớp với 「会社まで 歩いて 行きます」. Các phương án khác sai (tiền nhà rẻ, ngày mai bạn đến chứ không phải gia đình, phòng rất tuyệt vời)."
      },
      {
        "id": "dk22-5",
        "question": "この <ruby>部屋<rt>へや</rt></ruby>について、<ruby>話<rt>はなし</rt></ruby>して いる <ruby>人<rt>ひと</rt></ruby>は どう <ruby>思<rt>おも</rt></ruby>って いますか。",
        "options": [
          "あまり よく ない <ruby>部屋<rt>へや</rt></ruby>だと <ruby>思<rt>おも</rt></ruby>って いる。",
          "<ruby>早<rt>はや</rt></ruby>く <ruby>引<rt>ひ</rt></ruby>っ<ruby>越<rt>こ</rt></ruby>ししたいと <ruby>思<rt>おも</rt></ruby>って いる。",
          "<ruby>家賃<rt>やちん</rt></ruby>が <ruby>高<rt>たか</rt></ruby>いと <ruby>思<rt>おも</rt></ruby>って いる。",
          "とても すてきな <ruby>部屋<rt>へや</rt></ruby>だと <ruby>思<rt>おも</rt></ruby>って いる。"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính bài đọc | Độ khó: Dễ | Trọng tâm: Cảm nhận chung của nhân vật về căn phòng]\n• Dịch nghĩa: Câu hỏi: Người nói nghĩ gì về căn phòng này? - Phương án đúng: Nghĩ rằng đây là một căn phòng rất tuyệt vời.\n• Quy tắc & Loại trừ: Câu cuối cùng của bài là 「でも、とても すてきな 部屋です」, thể hiện cảm nhận tốt. Các phương án còn lại không đúng."
      }
    ],
    "translation": "Đây là căn phòng tôi đang sống. Vì căn phòng này gần công ty nên mỗi ngày tôi đi bộ đến công ty. Phòng tuy không rộng lắm nhưng tiền thuê nhà rẻ. Có chiếc bàn và cái ghế mà tôi đã mua ở trung tâm thương mại ngày hôm qua. Ngày mai tôi có hẹn bạn đến chơi nhưng vẫn chưa có thời gian để dọn dẹp phòng. Tuy nhiên, đây là một căn phòng rất tuyệt vời.",
    "intro": {
      "id": "dokkai-22-start",
      "lessonId": "bai-22",
      "title": "Đọc hiểu · Bài 22 · Cơ bản",
      "subTitle": "Nhận ra người quen",
      "passage": "あそこで あおい シャツを きている ひとは、わたしに にほんごを おしえてくれた <ruby>先生<rt>せんせい</rt></ruby>です。<ruby>先生<rt>せんせい</rt></ruby>の となりで しろい ぼうしを かぶっている ひとは、<ruby>先生<rt>せんせい</rt></ruby>の おとうとさんです。",
      "questions": [
        {
          "id": "dk22-start-1",
          "question": "<ruby>先生<rt>せんせい</rt></ruby>は なにを きていますか。",
          "options": [
            "くろい コート",
            "あおい シャツ",
            "あかい コート",
            "しろい シャツ"
          ],
          "correctIdx": 1,
          "explanation": "Mệnh đề きている mô tả áo của thầy."
        },
        {
          "id": "dk22-start-2",
          "question": "しろい ぼうしの ひとは だれですか。",
          "options": [
            "わたしの あに",
            "<ruby>先生<rt>せんせい</rt></ruby>",
            "<ruby>先生<rt>せんせい</rt></ruby>の おとうさん",
            "<ruby>先生<rt>せんせい</rt></ruby>の おとうとさん"
          ],
          "correctIdx": 3,
          "explanation": "Mệnh đề かぶっている mô tả em trai thầy."
        }
      ],
      "translation": "Người mặc áo xanh ở đằng kia là thầy đã dạy tiếng Nhật cho tôi. Người đội mũ trắng cạnh thầy là em trai thầy."
    },
    "challenge": {
      "id": "dokkai-22-plus",
      "lessonId": "bai-22",
      "title": "Đọc hiểu · Bài 22 · Nâng cao",
      "subTitle": "Chọn căn hộ thuê phù hợp",
      "passage": "<ruby>来月<rt>らいげつ</rt></ruby>からあたらしいしごとをしますから、へやをさがしています。きのう、えきからちかいアパートを二つみました。一つ目は、ひろいだいどころがあるへやです。でも、すこしたかいです。二つ目は、みなみに大きいまどがあるへやです。\nわたしはりょうりをしませんから、ひろいだいどころはいりません。それに、二つ目のちかくに、ともだちがすんでいるいえとやすいみせがあります。わたしは、きのうみた二つ目のへやをかりたいと思います。",
      "questions": [
        {
          "id": "dk22-plus-1",
          "question": "どうして二つ目のへやをかりたいですか。",
          "options": [
            "えきからとおいですから。",
            "一つ目のへやより、ずっとたかいですから。",
            "ひろいだいどころはいりませんから。そして、ちかくにともだちがすんでいます。",
            "ひろいだいどころがありますから。"
          ],
          "correctIdx": 2,
          "explanation": "Tác giả không nấu ăn nên không cần bếp rộng như căn thứ nhất. Căn thứ hai lại gần nhà bạn đang ở và gần cửa hàng rẻ."
        },
        {
          "id": "dk22-plus-2",
          "question": "ただしいぶんはどれですか。",
          "options": [
            "きのうみたアパートはえきからとおいです。",
            "かりたいへやには、みなみに大きいまどがあります。",
            "一つ目のへやのほうが、やちんがやすいです。",
            "二つ目のアパートのまどはきたにあります。"
          ],
          "correctIdx": 1,
          "explanation": "Căn người kể muốn thuê là căn thứ hai, có cửa sổ lớn hướng nam. Cả hai căn đều gần ga."
        },
        {
          "id": "dk22-plus-3",
          "question": "この人はどうして今へやをさがしていますか。",
          "options": [
            "きのうからりょうりをはじめたから",
            "<ruby>来月<rt>らいげつ</rt></ruby>からあたらしいしごとをするから",
            "<ruby>来月<rt>らいげつ</rt></ruby>からともだちといっしょにすむから",
            "えきのちかくにみせをひらくから"
          ],
          "correctIdx": 1,
          "explanation": "Người kể sắp bắt đầu công việc mới vào tháng tới nên đang tìm chỗ ở."
        },
        {
          "id": "dk22-plus-4",
          "question": "二つのアパートでおなじところはどこですか。",
          "options": [
            "だいどころがひろいところ",
            "みなみに大きいまどがあるところ",
            "えきからちかいところ",
            "ともだちの家のとなりにあるところ"
          ],
          "correctIdx": 2,
          "explanation": "Câu kể về buổi đi xem phòng nói rõ cả hai căn đều gần ga."
        },
        {
          "id": "dk22-plus-5",
          "question": "りょうりがすきで、ひろいだいどころがほしい人に合うのはどれですか。",
          "options": [
            "二つ目のちかくのみせ",
            "ともだちの家",
            "一つ目のへや",
            "二つ目のへや"
          ],
          "correctIdx": 2,
          "explanation": "Nếu ưu tiên bếp rộng thì căn thứ nhất phù hợp. Người kể không có nhu cầu đó nên chọn căn khác."
        }
      ],
      "translation": "Vì từ tháng sau tôi sẽ làm công việc mới nên tôi đang tìm phòng trọ. Hôm qua, tôi đã đi xem hai căn hộ ở gần nhà ga. Căn thứ nhất là phòng có nhà bếp rộng. Nhưng hơi đắt một chút. Căn thứ hai là phòng có cửa sổ lớn ở hướng nam. Vì tôi không nấu ăn nên không cần nhà bếp rộng. Hơn nữa, ở gần căn thứ hai còn có nhà mà bạn tôi đang sống và cửa hàng giá rẻ. Tôi nghĩ là mình muốn thuê căn phòng thứ hai mà hôm qua tôi đã xem."
    }
  },
  {
    "id": "dokkai-23",
    "lessonId": "bai-23",
    "title": "Bài Đọc Hiểu - Bài 23 Minna",
    "subTitle": "Hướng dẫn đường đi bộ từ ga đến địa điểm hẹn (Walking directions memo)",
    "description": "Đọc đoạn văn hướng dẫn đường đi và trả lời các câu hỏi về trình tự và vị trí.",
    "passage": "<ruby>駅<rt>えき</rt></ruby>から <ruby>私<rt>わたし</rt></ruby>の <ruby>家<rt>いえ</rt></ruby>までの <ruby>道<rt>みち</rt></ruby>です。<ruby>駅<rt>えき</rt></ruby>を <ruby>出<rt>で</rt></ruby>て、まっすぐ <ruby>歩<rt>ある</rt></ruby>きます。<ruby>二<rt>ふた</rt></ruby>つ <ruby>目<rt>め</rt></ruby>の <ruby>交差点<rt>こうさてん</rt></ruby>を <ruby>右<rt>みぎ</rt></ruby>へ <ruby>曲<rt>ま</rt></ruby>がります。<ruby>少<rt>すこ</rt></ruby>し <ruby>歩<rt>ある</rt></ruby>くと、<ruby>大<rt>おお</rt></ruby>きな <ruby>橋<rt>はし</rt></ruby>が あります。<ruby>橋<rt>はし</rt></ruby>を <ruby>渡<rt>わた</rt></ruby>って、また まっすぐ <ruby>歩<rt>ある</rt></ruby>きます。<ruby>左<rt>ひだり</rt></ruby>に <ruby>大<rt>おお</rt></ruby>きな <ruby>公園<rt>こうえん</rt></ruby>が あります。<ruby>公園<rt>こうえん</rt></ruby>の <ruby>隣<rt>となり</rt></ruby>に <ruby>白<rt>しろ</rt></ruby>い <ruby>建物<rt>たてもの</rt></ruby>の <ruby>私<rt>わたし</rt></ruby>の <ruby>家<rt>いえ</rt></ruby>が あります。<ruby>道<rt>みち</rt></ruby>が わからない とき、<ruby>電話<rt>でんわ</rt></ruby>を してください。<ruby>車<rt>くるま</rt></ruby>に <ruby>気<rt>き</rt></ruby>を <ruby>付<rt>つ</rt></ruby>けて <ruby>来<rt>き</rt></ruby>てください。",
    "questions": [
      {
        "id": "dk23-1",
        "question": "<ruby>交差点<rt>こうさてん</rt></ruby>を どうしますか。",
        "options": [
          "<ruby>橋<rt>はし</rt></ruby>を <ruby>渡<rt>わた</rt></ruby>ります",
          "<ruby>右<rt>みぎ</rt></ruby>へ <ruby>曲<rt>ま</rt></ruby>がります",
          "<ruby>左<rt>ひだり</rt></ruby>へ <ruby>曲<rt>ま</rt></ruby>がります",
          "まっすぐ <ruby>歩<rt>ある</rt></ruby>きます"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Trình tự chỉ đường]\n• Dịch nghĩa: Bạn làm gì ở ngã tư? - Rẽ phải.\n• Quy tắc & Loại trừ: Đoạn văn ghi rõ 「二つ目の交差点を右へ曲がります」, các phương án khác sai hướng hoặc sai hành động."
      },
      {
        "id": "dk23-2",
        "question": "<ruby>橋<rt>はし</rt></ruby>を <ruby>渡<rt>わた</rt></ruby>った あと、どうしますか。",
        "options": [
          "<ruby>右<rt>みぎ</rt></ruby>へ <ruby>曲<rt>ま</rt></ruby>がります",
          "<ruby>公園<rt>こうえん</rt></ruby>に <ruby>入<rt>はい</rt></ruby>ります",
          "<ruby>左<rt>ひだり</rt></ruby>へ <ruby>曲<rt>ま</rt></ruby>がります",
          "また まっすぐ <ruby>歩<rt>ある</rt></ruby>きます"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Trình tự | Độ khó: Dễ | Trọng tâm: Trình tự hành động]\n• Dịch nghĩa: Sau khi băng qua cầu, bạn làm gì? - Đi thẳng tiếp.\n• Quy tắc & Loại trừ: Đoạn văn ghi 「橋を渡って、またまっすぐ歩きます」, khớp với phương án đầu tiên."
      },
      {
        "id": "dk23-3",
        "question": "<ruby>家<rt>いえ</rt></ruby>は どこに ありますか。",
        "options": [
          "<ruby>駅<rt>えき</rt></ruby>の <ruby>隣<rt>となり</rt></ruby>",
          "<ruby>橋<rt>はし</rt></ruby>の <ruby>隣<rt>となり</rt></ruby>",
          "<ruby>公園<rt>こうえん</rt></ruby>の <ruby>隣<rt>となり</rt></ruby>",
          "<ruby>交差点<rt>こうさてん</rt></ruby>の <ruby>隣<rt>となり</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Vị trí | Độ khó: Dễ | Trọng tâm: Xác định vị trí]\n• Dịch nghĩa: Nhà ở đâu? - Cạnh công viên.\n• Quy tắc & Loại trừ: Đoạn văn ghi 「公園の隣に私の家があります」, các phương án khác sai địa điểm."
      },
      {
        "id": "dk23-4",
        "question": "<ruby>駅<rt>えき</rt></ruby>からの <ruby>道<rt>みち</rt></ruby>の <ruby>案内<rt>あんない</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "<ruby>公園<rt>こうえん</rt></ruby>は <ruby>左<rt>ひだり</rt></ruby>に あります",
          "<ruby>公園<rt>こうえん</rt></ruby>は <ruby>右<rt>みぎ</rt></ruby>に あります",
          "<ruby>橋<rt>はし</rt></ruby>は <ruby>小<rt>ちい</rt></ruby>さいです",
          "<ruby>交差点<rt>こうさてん</rt></ruby>は <ruby>三<rt>みっ</rt></ruby>つ <ruby>目<rt>め</rt></ruby>です"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Câu nào đúng với nội dung bài? - Công viên ở bên trái.\n• Quy tắc & Loại trừ: Đoạn văn ghi 「左に大きな公園があります」, các phương án khác sai về hướng, kích thước cầu hoặc số thứ tự ngã tư."
      },
      {
        "id": "dk23-5",
        "question": "この <ruby>案内<rt>あんない</rt></ruby>を <ruby>読<rt>よ</rt></ruby>んだ <ruby>人<rt>ひと</rt></ruby>は、<ruby>来<rt>く</rt></ruby>るとき <ruby>何<rt>なに</rt></ruby>に <ruby>気<rt>き</rt></ruby>を <ruby>付<rt>つ</rt></ruby>けますか。",
        "options": [
          "<ruby>駅<rt>えき</rt></ruby>",
          "<ruby>公園<rt>こうえん</rt></ruby>",
          "<ruby>車<rt>くるま</rt></ruby>",
          "<ruby>橋<rt>はし</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Hành động cần làm]\n• Dịch nghĩa: Khi đến, bạn cần chú ý cái gì? - Xe cộ.\n• Quy tắc & Loại trừ: Câu cuối đoạn văn là 「車に気を付けて来てください」, nên đáp án là xe cộ."
      }
    ],
    "translation": "Đây là đường từ nhà ga đến nhà tôi. Ra khỏi nhà ga, bạn đi thẳng. Rẽ phải ở ngã tư thứ hai. Đi bộ một chút thì có một cây cầu lớn. Băng qua cầu rồi lại đi thẳng tiếp. Ở bên trái có một công viên lớn. Cạnh công viên có ngôi nhà màu trắng của tôi. Khi không biết đường, hãy gọi điện cho tôi. Hãy chú ý xe cộ khi đến nhé.",
    "intro": {
      "id": "dokkai-23-start",
      "lessonId": "bai-23",
      "title": "Đọc hiểu · Bài 23 · Cơ bản",
      "subTitle": "Từ ga đến bưu điện",
      "passage": "えきの みなみぐちを でると、みぎに ぎんこうが あります。ぎんこうの かどを ひだりに まがってください。まっすぐ いくと、ひだりに ゆうびんきょくが あります。",
      "questions": [
        {
          "id": "dk23-start-1",
          "question": "どの でぐちを でますか。",
          "options": [
            "みなみぐち",
            "ひがしぐち",
            "にしぐち",
            "きたぐち"
          ],
          "correctIdx": 0,
          "explanation": "Chỉ dẫn bắt đầu từ cửa nam."
        },
        {
          "id": "dk23-start-2",
          "question": "どこで ひだりに まがりますか。",
          "options": [
            "ぎんこうの かど",
            "えきの なか",
            "ゆうびんきょくの まえ",
            "こうえんの かど"
          ],
          "correctIdx": 0,
          "explanation": "Rẽ trái khi đến góc ngân hàng."
        }
      ],
      "translation": "Ra cửa nam của ga sẽ thấy ngân hàng bên phải. Hãy rẽ trái ở góc ngân hàng. Đi thẳng sẽ thấy bưu điện bên trái."
    },
    "challenge": {
      "id": "dokkai-23-plus",
      "lessonId": "bai-23",
      "title": "Đọc hiểu · Bài 23 · Nâng cao",
      "subTitle": "Đến thư viện bằng xe đạp hoặc đi bộ",
      "passage": "ミラーさん、えきからとしょかんへのみちをおしえます。あるくときは、えきをでてまっすぐいくと、ちいさいはしがあります。そのはしをわたると、みぎにゆうびんきょくがあります。そこをひだりへまがると、五分でとしょかんにつきます。\nでも、じてんしゃにのるときは、はしをわたらないでください。はしはせまいですから。じてんしゃのときは、おおきいみちをとおってください。一つ目のしんごうをみぎへまがって、まっすぐいくと、みぎにあります。",
      "questions": [
        {
          "id": "dk23-plus-1",
          "question": "じてんしゃでいくとき、どうしてちいさいはしをわたりませんか。",
          "options": [
            "はしがせまいですから、おおきいみちをとおります。",
            "はしのまえに、ゆうびんきょくがありますから。",
            "はしをわたると、としょかんがありませんから。",
            "えきからとしょかんまで、あるくほうがはやいですから。"
          ],
          "correctIdx": 0,
          "explanation": "Cây cầu nhỏ chỉ tiện lúc đi bộ, còn khi đi xe đạp không được qua cầu vì cầu hẹp nên phải đi theo con đường lớn."
        },
        {
          "id": "dk23-plus-2",
          "question": "あるいていくとき、どこをひだりへまがりますか。",
          "options": [
            "としょかんのまえのみちです。",
            "えきをでてすぐのみちです。",
            "はしをわたって、ゆうびんきょくのまえです。",
            "おおきいみちの一つ目のしんごうです。"
          ],
          "correctIdx": 2,
          "explanation": "Khi đi bộ, ra khỏi ga đi thẳng qua cây cầu nhỏ sẽ thấy bưu điện bên phải, rồi rẽ trái tại đó để đi 5 phút tới thư viện."
        },
        {
          "id": "dk23-plus-3",
          "question": "えきを出て、あるいてまっすぐ行くと、さいしょに何がありますか。",
          "options": [
            "大きいとしょかん",
            "じてんしゃのみせ",
            "一つ目のしんごう",
            "小さいはし"
          ],
          "correctIdx": 3,
          "explanation": "Khi đi bộ, mốc đầu tiên sau khi ra ga là cây cầu nhỏ. Đèn tín hiệu thuộc lộ trình xe đạp."
        },
        {
          "id": "dk23-plus-4",
          "question": "じてんしゃの人は、一つ目のしんごうでどうしますか。",
          "options": [
            "はしをわたります",
            "えきにもどります",
            "ひだりにまがります",
            "みぎにまがります"
          ],
          "correctIdx": 3,
          "explanation": "Trên đường lớn, xe đạp phải rẽ phải ở đèn tín hiệu đầu tiên rồi đi thẳng."
        },
        {
          "id": "dk23-plus-5",
          "question": "あるいて、ゆうびんきょくのところをまがりました。あとどのくらいですか。",
          "options": [
            "十分",
            "五分",
            "十五分",
            "二十分"
          ],
          "correctIdx": 1,
          "explanation": "Năm phút được tính từ chỗ rẽ gần bưu điện, không phải từ ga."
        }
      ],
      "translation": "Anh Miller ơi, tôi chỉ cho anh đường từ nhà ga đến thư viện nhé. Khi đi bộ, ra khỏi nhà ga đi thẳng thì sẽ có một cây cầu nhỏ. Khi đi qua cây cầu đó, bên phải có bưu điện. Rẽ trái ở chỗ đó thì năm phút sẽ tới thư viện. Nhưng khi đi xe đạp, xin anh đừng đi qua cầu. Vì cây cầu hẹp lắm. Khi đi xe đạp, xin anh hãy đi theo con đường lớn. Ở đèn giao thông thứ nhất rẽ phải rồi đi thẳng thì thư viện ở bên phải."
    }
  },
  {
    "id": "dokkai-24",
    "lessonId": "bai-24",
    "title": "Bài Đọc Hiểu - Bài 24 Minna",
    "subTitle": "Tin nhắn cảm ơn bạn đã dẫn đi tham quan / tặng quà (Gratitude message after outing)",
    "description": "Đọc tin nhắn cảm ơn và xác định các thông tin về hành động cho nhận đã xảy ra.",
    "passage": "ミラーさんへ。\n<ruby>昨日<rt>きのう</rt></ruby>は <ruby>大阪城<rt>おおさかじょう</rt></ruby>を <ruby>案内<rt>あんない</rt></ruby>してくれて、<ruby>本当<rt>ほんとう</rt></ruby>に ありがとう。ミラーさんの <ruby>説明<rt>せつめい</rt></ruby>は とても <ruby>分<rt>わ</rt></ruby>かりやすかったです。お<ruby>昼<rt>ひる</rt></ruby>の <ruby>時<rt>とき</rt></ruby>、<ruby>私<rt>わたし</rt></ruby>に <ruby>美味しい<rt>おいしい</rt></ruby> <ruby>お弁当<rt>おべんとう</rt></ruby>を <ruby>買<rt>か</rt></ruby>ってくれて、<ruby>感謝<rt>かんしゃ</rt></ruby>しています。そのあと、<ruby>駅<rt>えき</rt></ruby>まで <ruby>送<rt>おく</rt></ruby>ってくれて、<ruby>助<rt>たす</rt></ruby>かりました。お<ruby>礼<rt>れい</rt></ruby>に、<ruby>私<rt>わたし</rt></ruby>の <ruby>国<rt>くに</rt></ruby>の <ruby>お菓子<rt>おかし</rt></ruby>を <ruby>送<rt>おく</rt></ruby>ります。また <ruby>今度<rt>こんど</rt></ruby>、<ruby>一緒<rt>いっしょ</rt></ruby>に <ruby>出<rt>で</rt></ruby>かけましょう。サントスより。",
    "questions": [
      {
        "id": "dk24-1",
        "question": "サントスさんは <ruby>昨日<rt>きのう</rt></ruby>、<ruby>何<rt>なに</rt></ruby>を して もらいましたか。",
        "options": [
          "お<ruby>弁当<rt>おべんとう</rt></ruby>を <ruby>作<rt>つく</rt></ruby>って もらいました",
          "お<ruby>菓子<rt>おかし</rt></ruby>を <ruby>買<rt>か</rt></ruby>って もらいました",
          "お<ruby>菓子<rt>おかし</rt></ruby>を <ruby>作<rt>つく</rt></ruby>って もらいました",
          "お<ruby>弁当<rt>おべんとう</rt></ruby>を <ruby>買<rt>か</rt></ruby>って もらいました"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Xác định hành động]\n• Dịch nghĩa: Santos đã được làm gì vào hôm qua? - Được mua cho cơm hộp.\n• Quy tắc & Loại trừ: Trong bài có đoạn 「私に美味しいお弁当を買ってくれて」, nên đáp án là mua cơm hộp."
      },
      {
        "id": "dk24-2",
        "question": "<ruby>駅<rt>えき</rt></ruby>まで <ruby>送<rt>おく</rt></ruby>ってくれた <ruby>人<rt>ひと</rt></ruby>は <ruby>誰<rt>だれ</rt></ruby>ですか。",
        "options": [
          "サントスさん",
          "ミラーさん",
          "ミラーさんの <ruby>友達<rt>ともだち</rt></ruby>",
          "サントスさんの <ruby>友達<rt>ともだち</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Đại từ | Độ khó: Dễ | Trọng tâm: Xác định chủ thể]\n• Dịch nghĩa: Ai là người đã tiễn ra ga? - Anh Miller.\n• Quy tắc & Loại trừ: Santos viết thư cho Miller và cảm ơn Miller đã tiễn mình, nên Miller là người thực hiện hành động."
      },
      {
        "id": "dk24-3",
        "question": "サントスさんは <ruby>何<rt>なに</rt></ruby>を <ruby>送<rt>おく</rt></ruby>りますか。",
        "options": [
          "お<ruby>菓子<rt>おかし</rt></ruby>",
          "お<ruby>城<rt>しろ</rt></ruby>の <ruby>人形<rt>にんぎょう</rt></ruby>",
          "お<ruby>弁当<rt>おべんとう</rt></ruby>",
          "お<ruby>礼<rt>れい</rt></ruby>の <ruby>手紙<rt>てがみ</rt></ruby>"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Xác định vật tặng]\n• Dịch nghĩa: Santos sẽ gửi cái gì? - Bánh kẹo.\n• Quy tắc & Loại trừ: Bài viết 「私の国のお菓子を送ります」, nên đáp án là bánh kẹo."
      },
      {
        "id": "dk24-4",
        "question": "サントスさんの <ruby>手紙<rt>てがみ</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "サントスさんは <ruby>自分<rt>じぶん</rt></ruby>で <ruby>駅<rt>えき</rt></ruby>まで <ruby>行<rt>い</rt></ruby>きました",
          "ミラーさんは <ruby>説明<rt>せつめい</rt></ruby>が <ruby>難<rt>むずか</rt></ruby>しかったです",
          "ミラーさんは サントスさんに <ruby>お菓子<rt>おかし</rt></ruby>を もらいました",
          "サントスさんは ミラーさんに <ruby>案内<rt>あんない</rt></ruby>を して もらいました"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Hiểu nội dung]\n• Dịch nghĩa: Câu nào đúng với nội dung bài? - Santos được Miller hướng dẫn.\n• Quy tắc & Loại trừ: Các phương án khác sai vì Miller chưa nhận bánh, Santos được tiễn, và lời giải thích dễ hiểu chứ không khó."
      },
      {
        "id": "dk24-5",
        "question": "サントスさんは <ruby>今後<rt>こんご</rt></ruby>、どうしたいと <ruby>言<rt>い</rt></ruby>っていますか。",
        "options": [
          "ミラーさんに <ruby>お弁当<rt>おべんとう</rt></ruby>を <ruby>作<rt>つく</rt></ruby>ってあげたい",
          "また <ruby>大阪城<rt>おおさかじょう</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きたい",
          "また <ruby>一緒<rt>いっしょ</rt></ruby>に <ruby>出<rt>で</rt></ruby>かけたい",
          "ミラーさんに <ruby>日本語<rt>にほんご</rt></ruby>を <ruby>教<rt>おし</rt></ruby>えたい"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Trung bình | Trọng tâm: Mong muốn]\n• Dịch nghĩa: Santos muốn làm gì trong tương lai? - Muốn cùng đi chơi lần nữa.\n• Quy tắc & Loại trừ: Câu cuối bài là 「また今度、一緒に出かけましょう」, thể hiện mong muốn đi chơi cùng nhau."
      }
    ],
    "translation": "Gửi anh Miller. Cảm ơn anh rất nhiều vì hôm qua đã hướng dẫn tôi tham quan thành Osaka. Lời giải thích của anh rất dễ hiểu. Lúc ăn trưa, cảm ơn anh đã mua cơm hộp ngon cho tôi, tôi rất cảm kích. Sau đó, anh còn tiễn tôi ra tận ga, thật là giúp ích cho tôi quá. Để cảm ơn, tôi sẽ gửi tặng anh bánh kẹo của nước tôi. Lần tới chúng ta lại cùng đi chơi nhé. Santos.",
    "intro": {
      "id": "dokkai-24-start",
      "lessonId": "bai-24",
      "title": "Đọc hiểu · Bài 24 · Cơ bản",
      "subTitle": "Ngày chuyển nhà",
      "passage": "ひっこしの 日に、あにが くるまで にもつを はこんでくれました。わたしは ともだちに へやの そうじを てつだってもらいました。おれいに ふたりに ばんごはんを つくってあげました。",
      "questions": [
        {
          "id": "dk24-start-1",
          "question": "にもつを はこんだのは だれですか。",
          "options": [
            "ともだち",
            "わたし",
            "あに",
            "ちち"
          ],
          "correctIdx": 2,
          "explanation": "Chủ thể của はこんでくれました là anh trai."
        },
        {
          "id": "dk24-start-2",
          "question": "わたしは なにを しましたか。",
          "options": [
            "くるまを かりました",
            "ばんごはんを つくりました",
            "くるまを かいました",
            "おかねを はらいました"
          ],
          "correctIdx": 1,
          "explanation": "つくってあげました là việc người kể làm để cảm ơn."
        }
      ],
      "translation": "Hôm chuyển nhà, anh trai chở hành lý bằng ô tô giúp tôi. Tôi được bạn giúp dọn phòng. Để cảm ơn, tôi nấu bữa tối cho cả hai."
    },
    "challenge": {
      "id": "dokkai-24-plus",
      "lessonId": "bai-24",
      "title": "Đọc hiểu · Bài 24 · Nâng cao",
      "subTitle": "Giúp đỡ nhau ở hội chợ khu phố",
      "passage": "きのう、まちのこうえんでバザーがありました。みんなでふるいふくやおさらをうりました。あさ、テーブルがおもかったですから、やまださんがはこんでくれました。それから、さとうさんにねだんのかみをかいてもらいました。マリアさんはかんじがわかりませんでしたから、わたしはえいごでおしえてあげました。\nごご、マリアさんがおちゃをかってくれました。おわってから、やまださんにしゃしんをとってもらいました。とてもうれしかったです。",
      "questions": [
        {
          "id": "dk24-plus-1",
          "question": "バザーのあさ、やまださんとさとうさんはなにをしましたか。",
          "options": [
            "ふたりは、みんなにおちゃをかってきました。",
            "やまださんはテーブルをはこんで、さとうさんはねだんをかきました。",
            "やまださんはねだんをかいて、さとうさんはしゃしんをとりました。",
            "ふたりは、マリアさんにえいごでおしえました。"
          ],
          "correctIdx": 1,
          "explanation": "Buổi sáng anh Yamada khiêng bàn nặng giúp tác giả, còn chị Sato được nhờ viết bảng giá. Chụp ảnh là việc sau khi kết thúc."
        },
        {
          "id": "dk24-plus-2",
          "question": "「わたし」がマリアさんにしてあげたことはなんですか。",
          "options": [
            "おもいテーブルをはこんであげました。",
            "ふるいふくをかってあげました。",
            "マリアさんがわからなかったとき、えいごでおしえました。",
            "ごご、つめたいおちゃをかってあげました。"
          ],
          "correctIdx": 2,
          "explanation": "Khi Maria không hiểu chữ Hán trên bảng giá, tác giả đã giải thích giúp bằng tiếng Anh. Còn Maria mua trà cho buổi chiều."
        },
        {
          "id": "dk24-plus-3",
          "question": "ごご、マリアさんは「わたし」に何をしてくれましたか。",
          "options": [
            "テーブルをはこんでくれました",
            "おちゃをかってくれました",
            "ねだんをかいてくれました",
            "しゃしんをとってくれました"
          ],
          "correctIdx": 1,
          "explanation": "Buổi chiều Maria mua trà cho người kể. Hai việc di chuyển bàn và ghi giá diễn ra buổi sáng."
        },
        {
          "id": "dk24-plus-4",
          "question": "バザーのあと、しゃしんをとったのはだれですか。",
          "options": [
            "やまださん",
            "わたし",
            "さとうさん",
            "マリアさん"
          ],
          "correctIdx": 0,
          "explanation": "Trong やまださんにしゃしんをとってもらいました, Yamada là người thực hiện việc chụp ảnh."
        },
        {
          "id": "dk24-plus-5",
          "question": "みんながこうえんでうったものはどれですか。",
          "options": [
            "しゃしんとカメラ",
            "ふるいふくとおさら",
            "あたらしいふくとかばん",
            "テーブルとおちゃ"
          ],
          "correctIdx": 1,
          "explanation": "Quần áo cũ và đĩa là hàng bán. Bàn được dùng để tổ chức hội chợ."
        }
      ],
      "translation": "Hôm qua ở công viên thị trấn có hội chợ. Mọi người đã cùng nhau bán quần áo cũ và bát đĩa. Buổi sáng, vì cái bàn nặng nên anh Yamada đã khiêng giúp tôi. Sau đó, tôi đã nhờ chị Sato viết giúp tờ giấy ghi giá. Vì bạn Maria không hiểu chữ Hán nên tôi đã giải thích giúp bằng tiếng Anh. Buổi chiều, bạn Maria đã mua trà cho tôi. Sau khi kết thúc, tôi đã nhờ anh Yamada chụp ảnh giúp. Tôi đã rất vui."
    }
  },
  {
    "id": "dokkai-25",
    "lessonId": "bai-25",
    "title": "Bài Đọc Hiểu - Bài 25 Minna",
    "subTitle": "Thư chia tay chuyển công tác & lời nhắn đồng nghiệp (Farewell transfer message)",
    "description": "Đọc hiểu thư chia tay của một nhân viên sắp chuyển công tác và trả lời các câu hỏi về nội dung.",
    "passage": "みなさん、お<ruby>世話<rt>せわ</rt></ruby>に なりました。わたしは <ruby>来月<rt>らいげつ</rt></ruby> <ruby>大阪<rt>おおさか</rt></ruby>へ <ruby>転勤<rt>てんきん</rt></ruby>します。<ruby>東京<rt>とうきょう</rt></ruby>での <ruby>生活<rt>せいかつ</rt></ruby>は とても <ruby>楽<rt>たの</rt></ruby>しかったです。<ruby>困<rt>こま</rt></ruby>ったことが あったら、いつでも <ruby>電話<rt>でんわ</rt></ruby>して ください。<ruby>大阪<rt>おおさか</rt></ruby>へ <ruby>着<rt>つ</rt></ruby>いたら、すぐ <ruby>連絡<rt>れんらく</rt></ruby>します。<ruby>休<rt>やす</rt></ruby>みの <ruby>日<rt>ひ</rt></ruby>に <ruby>時間<rt>じかん</rt></ruby>が あったら、ぜひ <ruby>大阪<rt>おおさか</rt></ruby>へ <ruby>遊<rt>あそ</rt></ruby>びに <ruby>来<rt>き</rt></ruby>て ください。<ruby>仕事<rt>しごと</rt></ruby>が <ruby>忙<rt>いそが</rt></ruby>しくても、<ruby>勉強<rt>べんきょう</rt></ruby>を <ruby>続<rt>つづ</rt></ruby>けて ください。みなさん、どうぞ お<ruby>元気<rt>げんき</rt></ruby>で。",
    "questions": [
      {
        "id": "dk25-1",
        "question": "この <ruby>人<rt>ひと</rt></ruby>は どこへ <ruby>転勤<rt>てんきん</rt></ruby>しますか。",
        "options": [
          "<ruby>大阪<rt>おおさか</rt></ruby>",
          "<ruby>東京<rt>とうきょう</rt></ruby>",
          "<ruby>世界<rt>せかい</rt></ruby>",
          "<ruby>日本<rt>にほん</rt></ruby>"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Thông tin địa điểm]\n• Dịch nghĩa: Người này chuyển công tác đến đâu?\n• Quy tắc & Loại trừ: Trong bài viết có câu 「大阪へ転勤します」, nên đáp án là Osaka."
      },
      {
        "id": "dk25-2",
        "question": "<ruby>困<rt>こま</rt></ruby>ったとき、どうしますか。",
        "options": [
          "<ruby>大阪<rt>おおさか</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます",
          "<ruby>勉強<rt>べんきょう</rt></ruby>を <ruby>続<rt>つづ</rt></ruby>けます",
          "<ruby>連絡<rt>れんらく</rt></ruby>を <ruby>待<rt>ま</rt></ruby>ちます",
          "<ruby>電話<rt>でんわ</rt></ruby>を します"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Trình tự | Độ khó: Dễ | Trọng tâm: Hành động]\n• Dịch nghĩa: Khi gặp khó khăn thì làm thế nào?\n• Quy tắc & Loại trừ: Bài viết ghi 「困ったことがあったら、いつでも電話してください」, nên đáp án là gọi điện."
      },
      {
        "id": "dk25-3",
        "question": "この <ruby>人<rt>ひと</rt></ruby>は <ruby>大阪<rt>おおさか</rt></ruby>に <ruby>着<rt>つ</rt></ruby>いたら、<ruby>何<rt>なん</rt></ruby>を しますか。",
        "options": [
          "<ruby>電話<rt>でんわ</rt></ruby>を します",
          "<ruby>連絡<rt>れんらく</rt></ruby>を します",
          "<ruby>東京<rt>とうきょう</rt></ruby>へ <ruby>帰<rt>かえ</rt></ruby>ります",
          "<ruby>勉強<rt>べんきょう</rt></ruby>を します"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Trung bình | Trọng tâm: Hành động sau khi đến]\n• Dịch nghĩa: Người này sau khi đến Osaka sẽ làm gì?\n• Quy tắc & Loại trừ: Bài viết ghi 「大阪へ着いたら、すぐ連絡します」, nên đáp án là liên lạc."
      },
      {
        "id": "dk25-4",
        "question": "<ruby>転勤<rt>てんきん</rt></ruby>の <ruby>手紙<rt>てがみ</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている <ruby>文<rt>ぶん</rt></ruby>は どれですか。",
        "options": [
          "<ruby>東京<rt>とうきょう</rt></ruby>での <ruby>生活<rt>せいかつ</rt></ruby>は <ruby>大変<rt>たいへん</rt></ruby>でした",
          "<ruby>忙<rt>いそが</rt></ruby>しいから、<ruby>勉強<rt>べんきょう</rt></ruby>を <ruby>止<rt>や</rt></ruby>めます",
          "<ruby>来月<rt>らいげつ</rt></ruby> <ruby>大阪<rt>おおさか</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます",
          "<ruby>大阪<rt>おおさか</rt></ruby>に <ruby>着<rt>つ</rt></ruby>いたら、<ruby>電話<rt>でんわ</rt></ruby>を <ruby>待<rt>ま</rt></ruby>ちます"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Câu nào đúng với nội dung bài đọc?\n• Quy tắc & Loại trừ: Bài viết ghi 「来月大阪へ転勤します」, khớp với phương án 2."
      },
      {
        "id": "dk25-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>を <ruby>書<rt>か</rt></ruby>いた <ruby>人<rt>ひと</rt></ruby>は、<ruby>同僚<rt>どうりょう</rt></ruby>に <ruby>何<rt>なに</rt></ruby>を <ruby>頼<rt>たの</rt></ruby>みましたか。",
        "options": [
          "<ruby>勉強<rt>べんきょう</rt></ruby>を <ruby>続<rt>つづ</rt></ruby>けて ください",
          "<ruby>大阪<rt>おおさか</rt></ruby>へ <ruby>来<rt>き</rt></ruby>て ください",
          "<ruby>東京<rt>とうきょう</rt></ruby>で <ruby>頑張<rt>がんば</rt></ruby>って ください",
          "<ruby>電話<rt>でんわ</rt></ruby>を かけて ください"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Trung bình | Trọng tâm: Lời nhắn]\n• Dịch nghĩa: Người này đã nhờ đồng nghiệp điều gì?\n• Quy tắc & Loại trừ: Bài viết ghi 「忙しくても、勉強を続けてください」, nên đáp án là tiếp tục việc học."
      }
    ],
    "translation": "Mọi người, cảm ơn vì đã giúp đỡ tôi. Tháng sau tôi sẽ chuyển công tác đến Osaka. Cuộc sống ở Tokyo rất vui. Nếu có chuyện gì khó khăn, hãy gọi điện cho tôi bất cứ lúc nào. Sau khi đến Osaka, tôi sẽ liên lạc ngay. Nếu ngày nghỉ có thời gian, nhất định hãy đến Osaka chơi nhé. Dù công việc bận rộn, hãy tiếp tục việc học nhé. Mọi người, chúc mọi người luôn mạnh khỏe.",
    "intro": {
      "id": "dokkai-25-start",
      "lessonId": "bai-25",
      "title": "Đọc hiểu · Bài 25 · Cơ bản",
      "subTitle": "Nếu trời mưa",
      "passage": "あした はれたら、こうえんで おべんとうを たべましょう。あめが ふったら、わたしの うちで たべましょう。どちらの ばあいも １２じに えきで あいましょう。あめでも じかんは かわりません。",
      "questions": [
        {
          "id": "dk25-start-1",
          "question": "あめの とき、どこで たべますか。",
          "options": [
            "わたしの うち",
            "えき",
            "みせ",
            "こうえん"
          ],
          "correctIdx": 0,
          "explanation": "Sau あめがふったら là kế hoạch ăn ở nhà."
        },
        {
          "id": "dk25-start-2",
          "question": "はれたら、なんじに あいますか。",
          "options": [
            "１１じ",
            "２じ",
            "１２じ",
            "１じ"
          ],
          "correctIdx": 2,
          "explanation": "Giờ hẹn không thay đổi theo thời tiết."
        }
      ],
      "translation": "Nếu mai nắng, mình ăn cơm hộp ở công viên. Nếu mưa, mình ăn ở nhà tôi. Dù thế nào cũng gặp ở ga lúc 12 giờ. Trời mưa cũng không đổi giờ."
    },
    "challenge": {
      "id": "dokkai-25-plus",
      "lessonId": "bai-25",
      "title": "Đọc hiểu · Bài 25 · Nâng cao",
      "subTitle": "Kế hoạch đón khách khi thời tiết thay đổi",
      "passage": "あした、くにからともだちのアンさんがあそびにきます。わたしはえきでアンさんをまちます。てんきがよかったら、えきからあるいて、こうえんでしゃしんをとりたいです。でも、もしあめがふったら、タクシーでうちへかえります。\nあめがふっても、うちでゲームをしたり、テレビをみたりすることができます。さむくても、あたたかいりょうりをたべますから、だいじょうぶです。アンさんがくうこうについたら、わたしにでんわをくれます。どんなてんきでも、たのしい<ruby>一日<rt>いちにち</rt></ruby>になると思います。",
      "questions": [
        {
          "id": "dk25-plus-1",
          "question": "あしたあめがふったら、<ruby>二人<rt>ふたり</rt></ruby>はなにをしますか。",
          "options": [
            "えきからあるいて、こうえんでしゃしんをとります。",
            "くうこうのレストランで、あたたかいりょうりをたべます。",
            "こうえんでゲームをしたり、テレビをみたりします。",
            "タクシーでうちへかえって、ゲームなどをします。"
          ],
          "correctIdx": 3,
          "explanation": "Nếu trời mưa, hai người không đi bộ chụp ảnh ở công viên mà đi taxi về nhà chơi trò chơi, xem ti vi và ăn món ấm nóng."
        },
        {
          "id": "dk25-plus-2",
          "question": "ただしいぶんはどれですか。",
          "options": [
            "あめがふったら、そとであそびます。",
            "あしたさむかったら、アンさんはくにからきません。",
            "アンさんはひこうきできたあとで、でんわをかけます。",
            "てんきがよかったら、タクシーでこうえんへいきます。"
          ],
          "correctIdx": 2,
          "explanation": "An đi máy bay từ quê sang và khi tới sân bay sẽ gọi điện cho tác giả. Nếu trời đẹp mới đi bộ ra công viên, còn mưa lạnh thì ở nhà."
        },
        {
          "id": "dk25-plus-3",
          "question": "<ruby>天気<rt>てんき</rt></ruby>がよかったら、<ruby>二人<rt>ふたり</rt></ruby>はえきからどうしますか。",
          "options": [
            "タクシーでこうえんへ行きます",
            "あるいてこうえんへ行きます",
            "えきでゲームをします",
            "あるいてくうこうへ行きます"
          ],
          "correctIdx": 1,
          "explanation": "Khi trời đẹp, hai người đi bộ từ ga đến công viên để chụp ảnh."
        },
        {
          "id": "dk25-plus-4",
          "question": "アンさんが<ruby>電話<rt>でんわ</rt></ruby>をくれたあと、<ruby>二人<rt>ふたり</rt></ruby>はどこで会うよていですか。",
          "options": [
            "くうこう",
            "タクシーの中",
            "こうえん",
            "えき"
          ],
          "correctIdx": 3,
          "explanation": "An gọi khi đến sân bay, nhưng người kể chờ An ở ga. Hai địa điểm có vai trò khác nhau."
        },
        {
          "id": "dk25-plus-5",
          "question": "どうしてさむくてもだいじょうぶだと思っていますか。",
          "options": [
            "あたたかいふくをかうから",
            "アンさんが来ないから",
            "こうえんで走るから",
            "あたたかいりょうりを食べるから"
          ],
          "correctIdx": 3,
          "explanation": "Người kể tin rằng món ăn nóng sẽ giúp hai người thấy dễ chịu dù trời lạnh."
        }
      ],
      "translation": "Ngày mai bạn An từ quê tôi sẽ đến chơi. Tôi sẽ đợi An ở ga. Nếu thời tiết đẹp, tôi muốn đi bộ từ nhà ga rồi chụp ảnh ở công viên. Nhưng nếu trời mưa, chúng tôi sẽ về nhà bằng taxi. Dù trời mưa, ở nhà vẫn có thể chơi trò chơi hoặc xem ti vi. Dù trời lạnh, chúng tôi sẽ ăn món ăn ấm nóng nên không sao cả. Khi bạn An đến sân bay, bạn ấy sẽ gọi điện cho tôi. Dù thời tiết thế nào, tôi nghĩ ngày mai cũng sẽ là một ngày vui."
    }
  },
  {
    "id": "dokkai-26",
    "lessonId": "bai-26",
    "title": "Bài Đọc Hiểu - Bài 26 Minna",
    "subTitle": "Thông báo lịch thu gom và phân loại rác khu dân cư (Municipal garbage sorting notice)",
    "description": "Đọc thông báo về quy định đổ rác và trả lời các câu hỏi về thời gian, địa điểm và cách thức phân loại rác.",
    "passage": "わたしたちの <ruby>町<rt>まち</rt></ruby>の ごみの <ruby>出<rt>だ</rt></ruby>し<ruby>方<rt>かた</rt></ruby>について お<ruby>知<rt>し</rt></ruby>らせします。<ruby>燃<rt>も</rt></ruby>えるごみは <ruby>月曜日<rt>げつようび</rt></ruby>と <ruby>木曜日<rt>もくようび</rt></ruby>に <ruby>出<rt>だ</rt></ruby>してください。<ruby>燃<rt>も</rt></ruby>えないごみは <ruby>土曜日<rt>どようび</rt></ruby>です。<ruby>瓶<rt>びん</rt></ruby>や <ruby>缶<rt>かん</rt></ruby>は <ruby>第<rt>だい</rt></ruby>２<ruby>水曜日<rt>すいようび</rt></ruby>に <ruby>出<rt>だ</rt></ruby>してください。<ruby>場所<rt>ばしょ</rt></ruby>は いつもと <ruby>同<rt>おな</rt></ruby>じ <ruby>置<rt>お</rt></ruby>き<ruby>場<rt>ば</rt></ruby>です。<ruby>瓶<rt>びん</rt></ruby>と <ruby>缶<rt>かん</rt></ruby>は <ruby>中<rt>なか</rt></ruby>を きれいに <ruby>洗<rt>あら</rt></ruby>ってから、<ruby>別<rt>べつ</rt></ruby>の <ruby>袋<rt>ふくろ</rt></ruby>に <ruby>入<rt>い</rt></ruby>れて ください。<ruby>粗大<rt>そだい</rt></ruby>ごみを <ruby>出<rt>だ</rt></ruby>したい <ruby>時<rt>とき</rt></ruby>は、<ruby>直接<rt>ちょくせつ</rt></ruby> <ruby>市役所<rt>しやくしょ</rt></ruby>に <ruby>連絡<rt>れんらく</rt></ruby>して いただけませんか。<ruby>朝<rt>あさ</rt></ruby> ８<ruby>時<rt>じ</rt></ruby>までに <ruby>出<rt>だ</rt></ruby>さないと、<ruby>収集<rt>しゅうしゅう</rt></ruby>に <ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>いません。わからない ことが あったら、いつでも <ruby>市役所<rt>しやくしょ</rt></ruby>に <ruby>聞<rt>き</rt></ruby>いて ください。",
    "questions": [
      {
        "id": "dk26-1",
        "question": "<ruby>燃<rt>も</rt></ruby>えるごみは いつ <ruby>出<rt>だ</rt></ruby>しますか。",
        "options": [
          "<ruby>月曜日<rt>げつようび</rt></ruby>と <ruby>水曜日<rt>すいようび</rt></ruby>",
          "<ruby>毎日<rt>まいにち</rt></ruby>",
          "<ruby>月曜日<rt>げつようび</rt></ruby>と <ruby>木曜日<rt>もくようび</rt></ruby>",
          "<ruby>木曜日<rt>もくようび</rt></ruby>と <ruby>土曜日<rt>どようび</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Lịch đổ rác]\n• Dịch nghĩa: Rác cháy được đổ vào khi nào? 「Thứ Hai và thứ Năm」\n• Quy tắc & Loại trừ: Dựa vào câu 「燃えるごみは 月曜日と 木曜日に 出してください」 trong bài. Các phương án khác sai thứ trong tuần."
      },
      {
        "id": "dk26-2",
        "question": "<ruby>瓶<rt>びん</rt></ruby>や <ruby>缶<rt>かん</rt></ruby>は いつ <ruby>出<rt>だ</rt></ruby>したら いいですか。",
        "options": [
          "<ruby>毎週<rt>まいしゅう</rt></ruby> <ruby>水曜日<rt>すいようび</rt></ruby>",
          "<ruby>第<rt>だい</rt></ruby>２<ruby>水曜日<rt>すいようび</rt></ruby>",
          "<ruby>第<rt>だい</rt></ruby>２<ruby>土曜日<rt>どようび</rt></ruby>",
          "<ruby>月曜日<rt>げつようび</rt></ruby>と <ruby>木曜日<rt>もくようび</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Trung bình | Trọng tâm: Thời gian cụ thể]\n• Dịch nghĩa: Chai và lon nên đổ vào khi nào? 「Thứ Tư tuần thứ 2」\n• Quy tắc & Loại trừ: Bài viết ghi rõ 「第２水曜日に 出してください」. Loại 「毎週 水曜日」 (mỗi tuần thứ Tư) vì sai tần suất."
      },
      {
        "id": "dk26-3",
        "question": "<ruby>粗大<rt>そだい</rt></ruby>ごみを <ruby>出<rt>だ</rt></ruby>したい <ruby>時<rt>とき</rt></ruby>、どうしたら いいですか。",
        "options": [
          "<ruby>市役所<rt>しやくしょ</rt></ruby>に <ruby>連絡<rt>れんらく</rt></ruby>します",
          "<ruby>近<rt>ちか</rt></ruby>くの <ruby>人<rt>ひと</rt></ruby>に <ruby>聞<rt>き</rt></ruby>きます",
          "<ruby>土曜日<rt>どようび</rt></ruby>に <ruby>出<rt>だ</rt></ruby>します",
          "<ruby>置<rt>お</rt></ruby>き<ruby>場<rt>ば</rt></ruby>に そのまま <ruby>出<rt>だ</rt></ruby>します"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Hành động cần làm | Độ khó: Trung bình | Trọng tâm: Cách xử lý rác cồng kềnh]\n• Dịch nghĩa: Khi muốn đổ rác cồng kềnh thì nên làm thế nào? 「Liên lạc với ủy ban thành phố」\n• Quy tắc & Loại trừ: Bài viết yêu cầu 「直接 市役所に 連絡して いただけませんか」. Các phương án tự ý đổ ra nơi để rác hoặc đổ vào thứ Bảy là sai quy định."
      },
      {
        "id": "dk26-4",
        "question": "<ruby>町<rt>まち</rt></ruby>の ごみの <ruby>出<rt>だ</rt></ruby>し<ruby>方<rt>かた</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "ごみは いつでも <ruby>好<rt>す</rt></ruby>きな <ruby>場所<rt>ばしょ</rt></ruby>に <ruby>出<rt>だ</rt></ruby>して いいです。",
          "８<ruby>時<rt>じ</rt></ruby>を <ruby>過<rt>す</rt></ruby>ぎると、ごみを <ruby>持<rt>も</rt></ruby>って<ruby>行<rt>い</rt></ruby>って もらえません。",
          "<ruby>燃<rt>も</rt></ruby>えないごみは <ruby>月曜日<rt>げつようび</rt></ruby>に <ruby>出<rt>だ</rt></ruby>します。",
          "<ruby>瓶<rt>びん</rt></ruby>と <ruby>缶<rt>かん</rt></ruby>は <ruby>別<rt>べつ</rt></ruby>の <ruby>場所<rt>ばしょ</rt></ruby>に <ruby>出<rt>だ</rt></ruby>します。"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định đúng sai | Độ khó: Khó | Trọng tâm: Tổng hợp thông tin]\n• Dịch nghĩa: Câu nào đúng với nội dung bài văn? 「Nếu quá 8 giờ thì sẽ không được mang rác đi.」\n• Quy tắc & Loại trừ: Bài viết có câu 「８時までに 出さないと、収集に 間に合いません」 (Nếu không đổ trước 8h thì không kịp thu gom). Các câu khác sai về địa điểm, thời gian hoặc quy định."
      },
      {
        "id": "dk26-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>で <ruby>一番<rt>いちばん</rt></ruby> <ruby>大切<rt>たいせつ</rt></ruby>な ことは <ruby>何<rt>なに</rt></ruby>ですか。",
        "options": [
          "<ruby>新<rt>あたら</rt></ruby>しい <ruby>置<rt>お</rt></ruby>き<ruby>場<rt>ば</rt></ruby>が できたこと",
          "<ruby>市役所<rt>しやくしょ</rt></ruby>の <ruby>電話番号<rt>でんわばんごう</rt></ruby>が <ruby>変<rt>か</rt></ruby>わったこと",
          "<ruby>毎日<rt>まいにち</rt></ruby> ８<ruby>時<rt>じ</rt></ruby>に <ruby>掃除<rt>そうじ</rt></ruby>を すること",
          "ごみの <ruby>種類<rt>しゅるい</rt></ruby>によって <ruby>出<rt>だ</rt></ruby>す <ruby>日<rt>ひ</rt></ruby>が <ruby>決<rt>き</rt></ruby>まっていること"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Trung bình | Trọng tâm: Mục đích thông báo]\n• Dịch nghĩa: Điều quan trọng nhất trong thông báo này là gì? 「Việc ngày đổ rác được quyết định tùy theo loại rác.」\n• Quy tắc & Loại trừ: Toàn bộ bài viết liệt kê các loại rác đi kèm với thứ/ngày cụ thể. Các phương án về địa điểm mới, số điện thoại hay việc dọn dẹp hàng ngày không có trong bài."
      }
    ],
    "translation": "Chúng tôi xin thông báo về cách đổ rác của thị trấn chúng ta. Rác cháy được hãy đổ vào thứ Hai và thứ Năm. Rác không cháy được là vào thứ Bảy. Chai lọ và lon thiếc hãy đổ vào thứ Tư tuần thứ 2 của tháng. Địa điểm là nơi để rác như mọi khi. Chai lọ và lon thiếc sau khi rửa sạch bên trong hãy bỏ vào túi riêng. Khi bạn muốn đổ rác cồng kềnh, làm ơn hãy liên lạc trực tiếp với ủy ban thành phố được không ạ? Nếu không đổ trước 8 giờ sáng thì sẽ không kịp giờ thu gom. Nếu có điều gì chưa rõ, xin hãy hỏi ủy ban thành phố bất cứ lúc nào.",
    "intro": {
      "id": "dokkai-26-start",
      "lessonId": "bai-26",
      "title": "Đọc hiểu · Bài 26 · Cơ bản",
      "subTitle": "Chiếc ví",
      "passage": "駅で<ruby>財布<rt>さいふ</rt></ruby>を拾い、<ruby>駅員<rt>えきいん</rt></ruby>に渡しました。家に帰ると、私のかばんにも同じ色の<ruby>財布<rt>さいふ</rt></ruby>がありません。あわてて駅に戻って中の<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>すると、さっき渡した<ruby>財布<rt>さいふ</rt></ruby>を返してくれました。少し恥ずかしかったです。それは私の<ruby>財布<rt>さいふ</rt></ruby>だったんです。",
      "questions": [
        {
          "id": "dk26-start-1",
          "question": "<ruby>駅員<rt>えきいん</rt></ruby>に何について<ruby>説明<rt>せつめい</rt></ruby>しましたか。",
          "options": [
            "<ruby>地図<rt>ちず</rt></ruby>",
            "<ruby>写真<rt>しゃしん</rt></ruby>",
            "<ruby>切符<rt>きっぷ</rt></ruby>",
            "<ruby>時計<rt>とけい</rt></ruby>"
          ],
          "correctIdx": 1,
          "explanation": "Người kể mô tả tấm ảnh trong ví để nhận lại ví."
        },
        {
          "id": "dk26-start-2",
          "question": "どうして恥ずかしかったのですか。",
          "options": [
            "<ruby>写真<rt>しゃしん</rt></ruby>を落としたから",
            "<ruby>電車<rt>でんしゃ</rt></ruby>に遅れたから",
            "<ruby>駅員<rt>えきいん</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>を忘れたから",
            "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>財布<rt>さいふ</rt></ruby>を届けたから"
          ],
          "correctIdx": 3,
          "explanation": "Ví đã nộp chính là ví của người kể."
        }
      ],
      "translation": "Tôi nhặt được ví ở ga và đưa cho nhân viên. Về nhà, tôi thấy trong túi mình cũng thiếu chiếc ví cùng màu. Tôi vội quay lại ga và mô tả tấm ảnh bên trong. Họ trả lại chiếc ví tôi vừa giao. Tôi hơi xấu hổ. Đó chính là ví của tôi."
    },
    "challenge": {
      "id": "dokkai-26-plus",
      "lessonId": "bai-26",
      "title": "Đọc hiểu · Bài 26 · Nâng cao",
      "subTitle": "Nhờ bác hàng xóm giúp khi đi công tác",
      "passage": "<ruby>来週<rt>らいしゅう</rt></ruby>の<ruby>月曜日<rt>げつようび</rt></ruby>から<ruby>三日間<rt>みっかかん</rt></ruby>、急に<ruby>大阪<rt>おおさか</rt></ruby>へ<ruby>出張<rt>しゅっちょう</rt></ruby>することになったんです。それで<ruby>今朝<rt>けさ</rt></ruby>、隣の<ruby>部屋<rt>へや</rt></ruby>に住んでいる<ruby>田中<rt>たなか</rt></ruby>さんに<ruby>相談<rt>そうだん</rt></ruby>しに行ったんです。実は、<ruby>玄関<rt>げんかん</rt></ruby>の前で<ruby>大切<rt>たいせつ</rt></ruby>な花を育てているんですが、<ruby>水曜日<rt>すいようび</rt></ruby>は<ruby>気温<rt>きおん</rt></ruby>が高くなるそうなんです。<ruby>三日間<rt>みっかかん</rt></ruby>も水をやらないと枯れてしまうので、「<ruby>火曜日<rt>かようび</rt></ruby>の朝に水をやっていただけませんか」とお願いしました。\nまた、<ruby>月曜日<rt>げつようび</rt></ruby>に<ruby>大事<rt>だいじ</rt></ruby>な<ruby>荷物<rt>にもつ</rt></ruby>が届く<ruby>予定<rt>よてい</rt></ruby>なんですが、届く<ruby>時間<rt>じかん</rt></ruby>を選べなかったんです。「もしよろしければ、代わりに<ruby>荷物<rt>にもつ</rt></ruby>を受け取っていただけませんか」とも頼んでみました。すると<ruby>田中<rt>たなか</rt></ruby>さんは、「いいですよ。うちにも花があるし、<ruby>月曜日<rt>げつようび</rt></ruby>はずっと家にいるんです」と<ruby>笑顔<rt>えがお</rt></ruby>で答えてくれました。\nさらに「<ruby>水曜日<rt>すいようび</rt></ruby>の<ruby>夕方<rt>ゆうがた</rt></ruby>まで帰れないんですか。念のため<ruby>水曜日<rt>すいようび</rt></ruby>にも見てあげましょうか」と<ruby>親切<rt>しんせつ</rt></ruby>に言ってくれたんです。私は「すみません。では、出張中に何かあったら<ruby>電話<rt>でんわ</rt></ruby>していただけませんか」と<ruby>自分<rt>じぶん</rt></ruby>の<ruby>番号<rt>ばんごう</rt></ruby>を書いたメモを渡しました。<ruby>大阪<rt>おおさか</rt></ruby>からは、おいしいお<ruby>菓子<rt>かし</rt></ruby>をお<ruby>土産<rt>みやげ</rt></ruby>に買って帰るつもりです。",
      "questions": [
        {
          "id": "dk26-plus-1",
          "question": "「私」はどうして<ruby>田中<rt>たなか</rt></ruby>さんに花と<ruby>荷物<rt>にもつ</rt></ruby>のことを頼みましたか。",
          "options": [
            "<ruby>田中<rt>たなか</rt></ruby>さんが<ruby>大阪<rt>おおさか</rt></ruby>へ<ruby>出張<rt>しゅっちょう</rt></ruby>するときに、いつも<ruby>手伝<rt>てつだ</rt></ruby>ってもらっているから",
            "急に三日間留守にすることになり、暑さで花が枯れたり<ruby>荷物<rt>にもつ</rt></ruby>を受け取れなかったりするから",
            "<ruby>田中<rt>たなか</rt></ruby>さんの家にも同じ花があり、<ruby>玄関<rt>げんかん</rt></ruby>の前で<ruby>一緒<rt>いっしょ</rt></ruby>に育てているから",
            "<ruby>月曜日<rt>げつようび</rt></ruby>は<ruby>気温<rt>きおん</rt></ruby>が高く、<ruby>水曜日<rt>すいようび</rt></ruby>に<ruby>大事<rt>だいじ</rt></ruby>な<ruby>荷物<rt>にもつ</rt></ruby>が届くことになったから"
          ],
          "correctIdx": 1,
          "explanation": "Tác giả đột ngột đi công tác ba ngày từ thứ Hai đến tối thứ Tư, sợ hoa trước cửa héo vì nắng nóng và không có ở nhà nhận đồ giao vào thứ Hai nên nhờ bác hàng xóm giúp."
        },
        {
          "id": "dk26-plus-2",
          "question": "<ruby>大阪<rt>おおさか</rt></ruby>でお<ruby>菓子<rt>かし</rt></ruby>を買うのは、何のためだと考えられますか。",
          "options": [
            "<ruby>大阪<rt>おおさか</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>の人に<ruby>荷物<rt>にもつ</rt></ruby>を渡すため",
            "<ruby>田中<rt>たなか</rt></ruby>さんに<ruby>感謝<rt>かんしゃ</rt></ruby>の<ruby>気持<rt>きも</rt></ruby>ちを伝えるため",
            "<ruby>田中<rt>たなか</rt></ruby>さんの代わりに<ruby>注文<rt>ちゅうもん</rt></ruby>するため",
            "<ruby>水曜日<rt>すいようび</rt></ruby>に出張先で<ruby>友達<rt>ともだち</rt></ruby>と食べるため"
          ],
          "correctIdx": 1,
          "explanation": "Bác Tanaka nhận lời tưới hoa, nhận hàng hộ và còn dặn kiểm tra giúp cả thứ Tư, nên tác giả dự định mua bánh kẹo ngon ở Osaka về làm quà cảm ơn bác."
        },
        {
          "id": "dk26-plus-3",
          "question": "<ruby>荷物<rt>にもつ</rt></ruby>が届く日に、<ruby>田中<rt>たなか</rt></ruby>さんが受け取れるのはどうしてですか。",
          "options": [
            "<ruby>火曜日<rt>かようび</rt></ruby>の朝に<ruby>荷物<rt>にもつ</rt></ruby>が届くから",
            "届く<ruby>時間<rt>じかん</rt></ruby>を夜に変えたから",
            "<ruby>月曜日<rt>げつようび</rt></ruby>は一日中家にいるから",
            "<ruby>水曜日<rt>すいようび</rt></ruby>には<ruby>出張<rt>しゅっちょう</rt></ruby>が終わるから"
          ],
          "correctIdx": 2,
          "explanation": "Hàng đến vào thứ Hai và không thể chọn giờ giao. Tanaka nói hôm đó mình ở nhà cả ngày."
        },
        {
          "id": "dk26-plus-4",
          "question": "花について、<ruby>田中<rt>たなか</rt></ruby>さんのほうから何をしましょうかと言いましたか。",
          "options": [
            "<ruby>月曜日<rt>げつようび</rt></ruby>に花を<ruby>大阪<rt>おおさか</rt></ruby>へ送ること",
            "<ruby>水曜日<rt>すいようび</rt></ruby>にも花の<ruby>様子<rt>ようす</rt></ruby>を見ること",
            "<ruby>三日間<rt>みっかかん</rt></ruby>ずっと花を<ruby>自分<rt>じぶん</rt></ruby>の家に置くこと",
            "<ruby>火曜日<rt>かようび</rt></ruby>に新しい花を買うこと"
          ],
          "correctIdx": 1,
          "explanation": "Người kể chỉ nhờ tưới sáng thứ Ba. Tanaka chủ động đề nghị xem thêm vào thứ Tư."
        },
        {
          "id": "dk26-plus-5",
          "question": "<ruby>電話番号<rt>でんわばんごう</rt></ruby>を書いたメモは何のためですか。",
          "options": [
            "<ruby>荷物<rt>にもつ</rt></ruby>を届ける<ruby>会社<rt>かいしゃ</rt></ruby>に<ruby>時間<rt>じかん</rt></ruby>を知らせるため",
            "<ruby>留守中<rt>るすちゅう</rt></ruby>に困ったことがあれば<ruby>連絡<rt>れんらく</rt></ruby>してもらうため",
            "<ruby>出張<rt>しゅっちょう</rt></ruby>の<ruby>予定<rt>よてい</rt></ruby>を<ruby>会社<rt>かいしゃ</rt></ruby>に伝えるため",
            "<ruby>大阪<rt>おおさか</rt></ruby>で<ruby>田中<rt>たなか</rt></ruby>さんと会うため"
          ],
          "correctIdx": 1,
          "explanation": "Ngay trước khi đưa giấy, người kể nhờ Tanaka gọi nếu có chuyện xảy ra trong thời gian đi vắng."
        }
      ],
      "translation": "Từ thứ Hai tuần sau, tôi đột nhiên phải đi công tác Osaka ba ngày. Vì vậy sáng nay tôi đã sang bàn bạc với bác Tanaka sống ở phòng bên cạnh. Thật ra tôi đang trồng một chậu hoa quý ở trước cửa nhà, mà nghe nói thứ Tư trời sẽ nóng lên. Nếu ba ngày liền không tưới nước thì hoa sẽ héo mất, nên tôi nhờ: \"Sáng thứ Ba bác tưới nước cho hoa giúp tôi được không ạ?\". Ngoài ra, thứ Hai có món đồ quan trọng sẽ được giao tới nhưng tôi không chọn được giờ giao, nên tôi cũng thử nhờ thêm: \"Nếu tiện, bác nhận hộ tôi món đồ đó được không ạ?\". Thế là bác Tanaka mỉm cười đáp: \"Được chứ. Nhà tôi cũng trồng hoa, mà thứ Hai tôi ở nhà suốt đấy\". Hơn nữa bác còn tốt bụng bảo: \"Đến chiều tối thứ Tư mới về được à? Để chắc chắn thì thứ Tư tôi cũng xem qua giúp cho nhé\". Tôi nói: \"Cháu cảm ơn ạ. Vậy trong lúc cháu đi công tác nếu có việc gì bác gọi điện cho cháu nhé\", rồi đưa tờ giấy ghi số điện thoại của mình. Từ Osaka về, tôi định sẽ mua bánh kẹo ngon làm quà cảm ơn bác."
    }
  },
  {
    "id": "dokkai-27",
    "lessonId": "bai-27",
    "title": "Bài Đọc Hiểu - Bài 27 Minna",
    "subTitle": "Tờ rơi giới thiệu lớp học ngoại khóa / trung tâm thể thao (Evening class flyer)",
    "description": "Đọc tờ rơi giới thiệu về các lớp học buổi tối tại trung tâm văn hóa, kiểm tra thông tin về khả năng tham gia, thời gian và các tiện ích.",
    "passage": "<ruby>未来<rt>みらい</rt></ruby> <ruby>文化<rt>ぶんか</rt></ruby>センターでは、<ruby>夜<rt>よる</rt></ruby>に さまざまな <ruby>教室<rt>きょうしつ</rt></ruby>を <ruby>開<rt>ひら</rt></ruby>きます。<ruby>仕事<rt>しごと</rt></ruby>が <ruby>終<rt>お</rt></ruby>わってから、<ruby>自分<rt>じぶん</rt></ruby>の <ruby>趣味<rt>しゅみ</rt></ruby>の <ruby>勉強<rt>べんきょう</rt></ruby>が できます。<ruby>日本語<rt>にほんご</rt></ruby> <ruby>教室<rt>きょうしつ</rt></ruby>では、<ruby>外国人<rt>がいこくじん</rt></ruby>が <ruby>生活<rt>せいかつ</rt></ruby>の <ruby>会話<rt>かいわ</rt></ruby>を <ruby>上手<rt>じょうず</rt></ruby>に <ruby>話<rt>はな</rt></ruby>す ことが できます。<ruby>料理<rt>りょうり</rt></ruby> <ruby>教室<rt>きょうしつ</rt></ruby>では、いろいろな <ruby>国<rt>くに</rt></ruby>の おいしい <ruby>料理<rt>りょうり</rt></ruby>が つくれます。<ruby>平日<rt>へいじつ</rt></ruby>の <ruby>夜<rt>よる</rt></ruby>は <ruby>毎日<rt>まいにち</rt></ruby> <ruby>開<rt>ひら</rt></ruby>きますから、いつでも <ruby>来<rt>く</rt></ruby>る ことが できます。<ruby>駅<rt>えき</rt></ruby>から とても <ruby>近<rt>ちか</rt></ruby>くて、<ruby>建物<rt>たてもの</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>から <ruby>海<rt>うみ</rt></ruby>が よく <ruby>見<rt>み</rt></ruby>えます。<ruby>休憩<rt>きゅうけい</rt></ruby> <ruby>時間<rt>じかん</rt></ruby>には、ロビーで おいしい <ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>を <ruby>飲<rt>の</rt></ruby>んで、<ruby>海<rt>うみ</rt></ruby>の <ruby>波<rt>なみ</rt></ruby>の <ruby>音<rt>おと</rt></ruby>が <ruby>聞<rt>き</rt></ruby>こえます。ぜひ ご<ruby>参加<rt>さんか</rt></ruby> ください。",
    "questions": [
      {
        "id": "dk27-1",
        "question": "<ruby>未来<rt>みらい</rt></ruby> <ruby>文化<rt>ぶんか</rt></ruby>センターでは いつ <ruby>教室<rt>きょうしつ</rt></ruby>を <ruby>開<rt>ひら</rt></ruby>きますか。",
        "options": [
          "<ruby>夜<rt>よる</rt></ruby>",
          "<ruby>昼間<rt>ひるま</rt></ruby>",
          "<ruby>朝<rt>あさ</rt></ruby>",
          "<ruby>日曜日<rt>にちようび</rt></ruby>"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Xác định thời gian tổ chức]\n• Dịch nghĩa: Trung tâm Văn hóa Mirai mở lớp học khi nào? - Buổi tối.\n• Quy tắc & Loại trừ: Đoạn văn nêu rõ 「夜にさまざまな教室を開きます」. Do đó 「夜」 là đáp án chính xác, loại trừ các mốc thời gian khác."
      },
      {
        "id": "dk27-2",
        "question": "<ruby>日本語<rt>にほんご</rt></ruby> <ruby>教室<rt>きょうしつ</rt></ruby>では <ruby>何<rt>なに</rt></ruby>が できますか。",
        "options": [
          "<ruby>海<rt>うみ</rt></ruby>が <ruby>見<rt>み</rt></ruby>える",
          "<ruby>本棚<rt>ほんだな</rt></ruby>が つくれる",
          "<ruby>上手<rt>じょうず</rt></ruby>に <ruby>話<rt>はな</rt></ruby>せる",
          "いろいろな <ruby>料理<rt>りょうり</rt></ruby>が つくれる"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nội dung chi tiết | Độ khó: Trung bình | Trọng tâm: Mục đích lớp tiếng Nhật]\n• Dịch nghĩa: Ở lớp học tiếng Nhật thì có thể làm được gì? - Có thể nói chuyện giỏi.\n• Quy tắc & Loại trừ: Dữ liệu bài đọc ghi 「日本語教室では、外国人が生活の会話を上手に話すことができます」. Các phương án khác thuộc lớp nấu ăn hoặc cảnh quan xung quanh."
      },
      {
        "id": "dk27-3",
        "question": "<ruby>建物<rt>たてもの</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>から <ruby>何<rt>なん</rt></ruby>が <ruby>見<rt>み</rt></ruby>えますか。",
        "options": [
          "<ruby>自動販売機<rt>じどうはんばいき</rt></ruby>",
          "<ruby>海<rt>うみ</rt></ruby>",
          "<ruby>花火<rt>はなび</rt></ruby>",
          "<ruby>山<rt>やま</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cảnh quan | Độ khó: Dễ | Trọng tâm: Tìm vị trí quan sát]\n• Dịch nghĩa: Từ trước tòa nhà có thể nhìn thấy gì? - Biển.\n• Quy tắc & Loại trừ: Câu văn trong bài 「建物の前から海がよく見えます」 chỉ rõ đối tượng là 「海」. Các phương án núi, máy bán hàng, pháo hoa không xuất hiện ở vị trí này."
      },
      {
        "id": "dk27-4",
        "question": "<ruby>未来<rt>みらい</rt></ruby> <ruby>文化<rt>ぶんか</rt></ruby>センターの <ruby>教室<rt>きょうしつ</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>仕事<rt>しごと</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に <ruby>勉強<rt>べんきょう</rt></ruby>が できます",
          "<ruby>日曜日<rt>にちようび</rt></ruby>の <ruby>朝<rt>あさ</rt></ruby>だけ <ruby>開<rt>ひら</rt></ruby>きます",
          "<ruby>料理<rt>りょうり</rt></ruby><ruby>教室<rt>きょうしつ</rt></ruby>では <ruby>日本語<rt>にほんご</rt></ruby>を <ruby>話<rt>はな</rt></ruby>します",
          "<ruby>平日<rt>へいじつ</rt></ruby>の <ruby>夜<rt>よる</rt></ruby>は <ruby>毎日<rt>まいにち</rt></ruby> <ruby>教室<rt>きょうしつ</rt></ruby>が <ruby>開<rt>ひら</rt></ruby>きます"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định nội dung | Độ khó: Trung bình | Trọng tâm: Khớp thông tin toàn bài]\n• Dịch nghĩa: Phương án nào khớp với nội dung bài đọc? - Buổi tối các ngày trong tuần lớp học mở cửa mỗi ngày.\n• Quy tắc & Loại trừ: Bài đọc ghi 「平日の夜は毎日開きますから」 hoàn toàn khớp với phương án đầu. Các phương án còn lại sai lệch về thời gian hoặc nội dung lớp học."
      },
      {
        "id": "dk27-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>を <ruby>読<rt>よ</rt></ruby>んだ <ruby>人<rt>ひと</rt></ruby>は、いつ センターの <ruby>教室<rt>きょうしつ</rt></ruby>へ <ruby>来<rt>く</rt></ruby>ることが できますか。",
        "options": [
          "<ruby>朝<rt>あさ</rt></ruby>だけ",
          "<ruby>日曜日<rt>にちようび</rt></ruby>だけ",
          "いつでも",
          "<ruby>昼間<rt>ひるま</rt></ruby>だけ"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính và suy luận | Độ khó: Trung bình | Trọng tâm: Khả năng tham gia thời gian]\n• Dịch nghĩa: Có thể đến lớp học của trung tâm này vào lúc nào? - Bất cứ lúc nào.\n• Quy tắc & Loại trừ: Bài đọc nêu rõ 「いつでも来ることができます」 vì mở cửa mỗi tối trong tuần. Các phương án giới hạn thời gian đều trái ngược với nội dung."
      }
    ],
    "translation": "Tại Trung tâm Văn hóa Mirai, chúng tôi tổ chức nhiều lớp học khác nhau vào buổi tối. Sau khi công việc kết thúc, bạn có thể học tập sở thích của bản thân. Tại lớp học tiếng Nhật, người nước ngoài có thể nói tốt các đoạn hội thoại đời sống. Tại lớp học nấu ăn, bạn có thể làm các món ăn ngon của nhiều quốc gia. Vì các buổi tối ngày thường mở cửa mỗi ngày nên bạn lúc nào cũng có thể đến. Trung tâm rất gần nhà ga, và từ phía trước tòa nhà có thể nhìn thấy biển rất rõ. Vào giờ nghỉ giải lao, tại sảnh bạn có thể uống đồ uống ngon và nghe thấy tiếng sóng biển. Xin hãy tham gia nhé.",
    "intro": {
      "id": "dokkai-27-start",
      "lessonId": "bai-27",
      "title": "Đọc hiểu · Bài 27 · Cơ bản",
      "subTitle": "Mượn ô",
      "passage": "駅の入り口には<ruby>自由<rt>じゆう</rt></ruby>に使える青いかさがあります。雨の日に持って帰ってもいいですが、次に駅に来たとき、<ruby>改札<rt>かいさつ</rt></ruby>の横にある箱に戻してください。ぬれていたら、箱の前に広げておいてください。駅が開いている間はいつでも借りられます。",
      "questions": [
        {
          "id": "dk27-start-1",
          "question": "かさは<ruby>何色<rt>なにいろ</rt></ruby>ですか。",
          "options": [
            "白",
            "青",
            "赤",
            "黒"
          ],
          "correctIdx": 1,
          "explanation": "Cụm 青いかさ cho biết ô màu xanh."
        },
        {
          "id": "dk27-start-2",
          "question": "今朝借りたかさが<ruby>夕方<rt>ゆうがた</rt></ruby>まだぬれています。駅でどうしますか。",
          "options": [
            "箱に入れる",
            "箱の前で開く",
            "入り口で借り直す",
            "<ruby>改札<rt>かいさつ</rt></ruby>で<ruby>駅員<rt>えきいん</rt></ruby>に渡す"
          ],
          "correctIdx": 1,
          "explanation": "Ô ướt là ngoại lệ, phải mở trước hộp."
        }
      ],
      "translation": "Ở lối vào ga có ô xanh ai cũng được dùng. Ngày mưa bạn có thể mang về. Lần sau đến ga, hãy trả ô vào thùng cạnh cổng soát vé. Nếu ô còn ướt, hãy mở ra để trước thùng. Có thể mượn bất cứ lúc nào ga còn mở."
    },
    "challenge": {
      "id": "dokkai-27-plus",
      "lessonId": "bai-27",
      "title": "Đọc hiểu · Bài 27 · Nâng cao",
      "subTitle": "Chọn phòng học phù hợp để tự học",
      "passage": "<ruby>来月<rt>らいげつ</rt></ruby>の<ruby>大切<rt>たいせつ</rt></ruby>なテストのために、<ruby>今週<rt>こんしゅう</rt></ruby>から<ruby>大学<rt>だいがく</rt></ruby>の中にある<ruby>自習室<rt>じしゅうしつ</rt></ruby>を使って<ruby>勉強<rt>べんきょう</rt></ruby>することにしました。この<ruby>大学<rt>だいがく</rt></ruby>には<ruby>学生<rt>がくせい</rt></ruby>がインターネットで<ruby>予約<rt>よやく</rt></ruby>して使える<ruby>部屋<rt>へや</rt></ruby>がいくつかあり、私は昨日二つの<ruby>部屋<rt>へや</rt></ruby>を比べてみました。<ruby>一階<rt>いっかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>は<ruby>学校<rt>がっこう</rt></ruby>の<ruby>入口<rt>いりぐち</rt></ruby>から近く、窓から大きな桜の木が見えるので、とても<ruby>気持<rt>きも</rt></ruby>ちがいいです。\nそれに、<ruby>友達<rt>ともだち</rt></ruby>と声を出して話せるし、お茶やコーヒーを飲みながら休むこともできます。でも、外を歩く人の姿がよく見えるうえに話し声も聞こえるので、私には少し<ruby>集中<rt>しゅうちゅう</rt></ruby>しにくそうでした。<ruby>一方<rt>いっぽう</rt></ruby>、<ruby>四階<rt>よんかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>は少し遠いですが、高い窓から遠くの青い山が見えて静かです。\nこの<ruby>部屋<rt>へや</rt></ruby>は<ruby>一人<rt>ひとり</rt></ruby>で静かに<ruby>勉強<rt>べんきょう</rt></ruby>するための<ruby>場所<rt>ばしょ</rt></ruby>で、<ruby>会話<rt>かいわ</rt></ruby>はできませんが、<ruby>専門<rt>せんもん</rt></ruby>の<ruby>辞書<rt>じしょ</rt></ruby>も<ruby>自由<rt>じゆう</rt></ruby>に借りられます。また、パソコンが使える机も多く、暗い<ruby>夕方<rt>ゆうがた</rt></ruby>でも明るい<ruby>電気<rt>でんき</rt></ruby>の下で<ruby>文字<rt>もじ</rt></ruby>がはっきり見えます。今の私には<ruby>一人<rt>ひとり</rt></ruby>で<ruby>集中<rt>しゅうちゅう</rt></ruby>して<ruby>問題<rt>もんだい</rt></ruby>を解ける<ruby>環境<rt>かんきょう</rt></ruby>が一番大切なので、<ruby>四階<rt>よんかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>を選びました。テストが終わったら、<ruby>今度<rt>こんど</rt></ruby>は<ruby>一階<rt>いっかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>で<ruby>友達<rt>ともだち</rt></ruby>と飲み物を飲みながら話したいです。",
      "questions": [
        {
          "id": "dk27-plus-1",
          "question": "「私」が<ruby>四階<rt>よんかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>を選んだ<ruby>一番<rt>いちばん</rt></ruby>の<ruby>理由<rt>りゆう</rt></ruby>は何ですか。",
          "options": [
            "静かで<ruby>辞書<rt>じしょ</rt></ruby>やパソコンが使え、<ruby>一人<rt>ひとり</rt></ruby>で<ruby>問題<rt>もんだい</rt></ruby>に<ruby>集中<rt>しゅうちゅう</rt></ruby>できるから",
            "<ruby>学校<rt>がっこう</rt></ruby>の<ruby>入口<rt>いりぐち</rt></ruby>から近く、大きな桜の木がよく見えるから",
            "<ruby>一階<rt>いっかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>はインターネットで<ruby>予約<rt>よやく</rt></ruby>ができなかったから",
            "<ruby>友達<rt>ともだち</rt></ruby>と話しながらコーヒーを飲んで<ruby>休憩<rt>きゅうけい</rt></ruby>できるから"
          ],
          "correctIdx": 0,
          "explanation": "Phòng tầng một thấy người đi lại và tiếng nói chuyện nên khó tập trung, còn tầng bốn yên tĩnh, mượn được từ điển và dùng được máy tính giúp tác giả tập trung giải đề một mình."
        },
        {
          "id": "dk27-plus-2",
          "question": "<ruby>文章<rt>ぶんしょう</rt></ruby>から分かることとして、正しいのはどれですか。",
          "options": [
            "<ruby>四階<rt>よんかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>では、小さな声なら<ruby>友達<rt>ともだち</rt></ruby>と<ruby>相談<rt>そうだん</rt></ruby>することができる",
            "テスト前もテスト後も、<ruby>一階<rt>いっかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>はもう使わないつもりだ",
            "テストのあと、<ruby>目的<rt>もくてき</rt></ruby>によって<ruby>一階<rt>いっかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>も<ruby>利用<rt>りよう</rt></ruby>するかもしれない",
            "<ruby>四階<rt>よんかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>は暗いので、<ruby>夕方<rt>ゆうがた</rt></ruby>になると<ruby>文字<rt>もじ</rt></ruby>が見えにくくなる"
          ],
          "correctIdx": 2,
          "explanation": "Phòng tầng bốn đèn sáng vẫn nhìn rõ chữ buổi tối nhưng cấm trò chuyện. Sau khi thi xong, tác giả dự định sẽ sang phòng tầng một để uống nước và nói chuyện cùng bạn."
        },
        {
          "id": "dk27-plus-3",
          "question": "一階の部屋で、勉強のじゃまになりそうなのは何ですか。",
          "options": [
            "暗くて読めない<ruby>辞書<rt>じしょ</rt></ruby>",
            "パソコンの大きな音",
            "遠くに見える青い山",
            "外を歩く人の姿や話し声"
          ],
          "correctIdx": 3,
          "explanation": "Ở tầng một người kể nhìn thấy người qua lại và nghe tiếng trò chuyện, dễ bị mất tập trung."
        },
        {
          "id": "dk27-plus-4",
          "question": "<ruby>四階<rt>よんかい</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>でできないことはどれですか。",
          "options": [
            "パソコンを使うこと",
            "<ruby>専門<rt>せんもん</rt></ruby>の<ruby>辞書<rt>じしょ</rt></ruby>を借りること",
            "<ruby>夕方<rt>ゆうがた</rt></ruby>に本を読むこと",
            "<ruby>友達<rt>ともだち</rt></ruby>と声を出して<ruby>問題<rt>もんだい</rt></ruby>を<ruby>相談<rt>そうだん</rt></ruby>すること"
          ],
          "correctIdx": 3,
          "explanation": "Phòng tầng bốn dành cho tự học yên tĩnh, vì vậy không được trò chuyện dù có thể dùng từ điển và máy tính."
        },
        {
          "id": "dk27-plus-5",
          "question": "<ruby>部屋<rt>へや</rt></ruby>を比べた日とテストの時期はいつですか。",
          "options": [
            "比べたのは<ruby>先月<rt>せんげつ</rt></ruby>で、テストは<ruby>今週<rt>こんしゅう</rt></ruby>",
            "比べたのは<ruby>今日<rt>きょう</rt></ruby>で、テストは<ruby>明日<rt>あした</rt></ruby>",
            "比べたのは<ruby>昨日<rt>きのう</rt></ruby>で、テストは<ruby>今月<rt>こんげつ</rt></ruby>",
            "比べたのは<ruby>昨日<rt>きのう</rt></ruby>で、テストは<ruby>来月<rt>らいげつ</rt></ruby>"
          ],
          "correctIdx": 3,
          "explanation": "昨日 là hôm so sánh hai phòng. 来月 chỉ kỳ kiểm tra mà người kể đang chuẩn bị."
        }
      ],
      "translation": "Để chuẩn bị cho kỳ thi quan trọng vào tháng sau, từ tuần này tôi quyết định dùng phòng tự học trong trường đại học để ôn bài. Ở trường này có mấy căn phòng sinh viên có thể đặt trước qua mạng để sử dụng, nên hôm qua tôi đã đi so sánh hai phòng. Phòng ở tầng một gần cổng trường, từ cửa sổ nhìn thấy cây hoa anh đào lớn nên cảm giác rất dễ chịu. Hơn nữa, ở đó có thể nói chuyện thành tiếng với bạn bè và vừa uống trà hay cà phê vừa nghỉ ngơi. Thế nhưng, từ cửa sổ lại nhìn rõ dáng người đi bộ bên ngoài và nghe thấy cả tiếng nói chuyện, nên với tôi có vẻ hơi khó tập trung. Ngược lại, phòng ở tầng bốn tuy hơi xa một chút nhưng yên tĩnh và từ khung cửa cao nhìn thấy ngọn núi xanh đằng xa. Căn phòng này là nơi để một mình học tập yên tĩnh, tuy không thể trò chuyện nhưng lại mượn được từ điển chuyên ngành thoải mái. Ngoài ra còn có nhiều bàn dùng được máy tính, và dù vào buổi chiều tối trời sẩm lại thì dưới ánh đèn sáng vẫn nhìn rõ chữ. Với tôi lúc này, môi trường có thể tập trung một mình giải đề là quan trọng nhất nên tôi đã chọn phòng tầng bốn. Sau khi thi xong, lần tới tôi muốn vừa uống nước vừa trò chuyện cùng bạn bè ở phòng tầng một."
    }
  },
  {
    "id": "dokkai-28",
    "lessonId": "bai-28",
    "title": "Bài Đọc Hiểu - Bài 28 Minna",
    "subTitle": "Bài review đánh giá quán cà phê / siêu thị địa phương (Local shop/cafe review)",
    "description": "Đọc đoạn văn về một quán cà phê địa phương và trả lời các câu hỏi về thói quen, lý do và đặc điểm của quán.",
    "passage": "わたしは <ruby>毎日<rt>まいにち</rt></ruby> <ruby>駅<rt>えき</rt></ruby>の <ruby>近<rt>ちか</rt></ruby>くの <ruby>喫茶店<rt>きっさてん</rt></ruby>に <ruby>通<rt>かよ</rt></ruby>って います。この <ruby>店<rt>みせ</rt></ruby>は いつも お<ruby>客<rt>きゃく</rt></ruby>さんが <ruby>多<rt>おお</rt></ruby>くて <ruby>人気<rt>にんき</rt></ruby>が あります。コーヒーの <ruby>味<rt>あじ</rt></ruby>も いいし、<ruby>店<rt>みせ</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>も <ruby>親切<rt>しんせつ</rt></ruby>ですから。それに、ケーキも パンも とても おいしいです。わたしは いつも <ruby>音楽<rt>おんがく</rt></ruby>を <ruby>聞<rt>き</rt></ruby>きながら、<ruby>小説<rt>しょうせつ</rt></ruby>を <ruby>読<rt>よ</rt></ruby>んで います。この <ruby>店<rt>みせ</rt></ruby>は <ruby>値段<rt>ねだん</rt></ruby>も <ruby>安<rt>やす</rt></ruby>いし、<ruby>静<rt>しず</rt></ruby>かですから、とても <ruby>勉強<rt>べんきょう</rt></ruby>に <ruby>便利<rt>べんり</rt></ruby>です。<ruby>家<rt>いえ</rt></ruby>からも <ruby>歩<rt>ある</rt></ruby>いて ５<ruby>分<rt>ふん</rt></ruby>ぐらいですから、とても <ruby>近<rt>ちか</rt></ruby>いです。それで、これからも <ruby>毎日<rt>まいにち</rt></ruby> この <ruby>店<rt>みせ</rt></ruby>に <ruby>来<rt>き</rt></ruby>たいと <ruby>思<rt>おも</rt></ruby>って います。この <ruby>店<rt>みせ</rt></ruby>は <ruby>私<rt>わたし</rt></ruby>の <ruby>生活<rt>せいかつ</rt></ruby>に <ruby>大切<rt>たいせつ</rt></ruby>な <ruby>場所<rt>ばしょ</rt></ruby>です。",
    "questions": [
      {
        "id": "dk28-1",
        "question": "<ruby>私<rt>わたし</rt></ruby>は <ruby>喫茶店<rt>きっさてん</rt></ruby>で <ruby>何<rt>なに</rt></ruby>を して いますか。",
        "options": [
          "コーヒーを <ruby>飲<rt>の</rt></ruby>みながら <ruby>小説<rt>しょうせつ</rt></ruby>を <ruby>読<rt>よ</rt></ruby>んで います。",
          "<ruby>店<rt>みせ</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>と <ruby>話<rt>はなし</rt></ruby>して います。",
          "<ruby>音楽<rt>おんがく</rt></ruby>を <ruby>聞<rt>き</rt></ruby>きながら <ruby>勉強<rt>べんきょう</rt></ruby>して います。",
          "<ruby>音楽<rt>おんがく</rt></ruby>を <ruby>聞<rt>き</rt></ruby>きながら <ruby>小説<rt>しょうせつ</rt></ruby>を <ruby>読<rt>よ</rt></ruby>んで います。"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: V-ながら]\n• Dịch nghĩa: Tôi làm gì ở quán cà phê? - Tôi vừa nghe nhạc vừa đọc tiểu thuyết.\n• Quy tắc & Loại trừ: Thông tin nằm ở câu 「音楽を聴きながら、小説を読んでいます」."
      },
      {
        "id": "dk28-2",
        "question": "この <ruby>店<rt>みせ</rt></ruby>が <ruby>人気<rt>にんき</rt></ruby>が ある <ruby>理由<rt>りゆう</rt></ruby>は <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "<ruby>値段<rt>ねだん</rt></ruby>が <ruby>安<rt>やす</rt></ruby>いし、<ruby>静<rt>しず</rt></ruby>かだからです。",
          "コーヒーの <ruby>味<rt>あじ</rt></ruby>が いいし、<ruby>店<rt>みせ</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>が <ruby>親切<rt>しんせつ</rt></ruby>だからです。",
          "<ruby>音楽<rt>おんがく</rt></ruby>が <ruby>聞<rt>き</rt></ruby>けるし、<ruby>勉強<rt>べんきょう</rt></ruby>できるからです。",
          "<ruby>駅<rt>えき</rt></ruby>の <ruby>近<rt>ちか</rt></ruby>くにあるし、<ruby>便利<rt>べんり</rt></ruby>だからです。"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Lý do | Độ khó: Trung bình | Trọng tâm: Liệt kê lý do ～し]\n• Dịch nghĩa: Lý do quán này nổi tiếng là gì? - Vì vị cà phê ngon và nhân viên thân thiện.\n• Quy tắc & Loại trừ: Đoạn văn ghi rõ 「コーヒーの味もいいし、店の人も親切ですから」."
      },
      {
        "id": "dk28-3",
        "question": "<ruby>私<rt>わたし</rt></ruby>が この <ruby>店<rt>みせ</rt></ruby>で <ruby>勉強<rt>べんきょう</rt></ruby>する <ruby>理由<rt>りゆう</rt></ruby>は <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "<ruby>値段<rt>ねだん</rt></ruby>が <ruby>安<rt>やす</rt></ruby>いし、<ruby>静<rt>しず</rt></ruby>かだからです。",
          "<ruby>店<rt>みせ</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>が <ruby>親切<rt>しんせつ</rt></ruby>だし、<ruby>近<rt>ちか</rt></ruby>いからです。",
          "コーヒーが <ruby>美味<rt>おい</rt></ruby>しいし、<ruby>音楽<rt>おんがく</rt></ruby>が <ruby>好<rt>す</rt></ruby>きだからです。",
          "<ruby>小説<rt>しょうせつ</rt></ruby>が <ruby>多<rt>おお</rt></ruby>いし、<ruby>便利<rt>べんり</rt></ruby>だからです。"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Lý do | Độ khó: Trung bình | Trọng tâm: Liệt kê lý do ～し]\n• Dịch nghĩa: Lý do tôi học bài ở quán này là gì? - Vì giá rẻ và yên tĩnh.\n• Quy tắc & Loại trừ: Đoạn văn ghi rõ 「値段も安いし、静かですから、とても勉強に便利です」."
      },
      {
        "id": "dk28-4",
        "question": "<ruby>駅<rt>えき</rt></ruby>の <ruby>近<rt>ちか</rt></ruby>くの <ruby>喫茶店<rt>きっさてん</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>私<rt>わたし</rt></ruby>は <ruby>店<rt>みせ</rt></ruby>で <ruby>音楽<rt>おんがく</rt></ruby>を <ruby>歌<rt>うた</rt></ruby>って います。",
          "<ruby>私<rt>わたし</rt></ruby>は <ruby>店<rt>みせ</rt></ruby>で コーヒーを <ruby>作<rt>つく</rt></ruby>って います。",
          "<ruby>私<rt>わたし</rt></ruby>は <ruby>時々<rt>ときどき</rt></ruby> この <ruby>店<rt>みせ</rt></ruby>に <ruby>行<rt>い</rt></ruby>きます。",
          "<ruby>私<rt>わたし</rt></ruby>は <ruby>毎日<rt>まいにち</rt></ruby> この <ruby>店<rt>みせ</rt></ruby>に <ruby>通<rt>かよ</rt></ruby>って います。"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nội dung | Độ khó: Trung bình | Trọng tâm: Thói quen]\n• Dịch nghĩa: Câu nào đúng với nội dung bài? - Tôi hằng ngày đều lui tới quán này.\n• Quy tắc & Loại trừ: Câu đầu tiên của bài là 「私は毎日駅の近くの喫茶店に通っています」."
      },
      {
        "id": "dk28-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>を <ruby>書<rt>か</rt></ruby>いた <ruby>人<rt>ひと</rt></ruby>は、これから どう しますか。",
        "options": [
          "<ruby>時々<rt>ときどき</rt></ruby> <ruby>通<rt>かよ</rt></ruby>いたいと <ruby>思<rt>おも</rt></ruby>って います。",
          "もう <ruby>通<rt>かよ</rt></ruby>いません。",
          "<ruby>毎日<rt>まいにち</rt></ruby> <ruby>通<rt>かよ</rt></ruby>いたいと <ruby>思<rt>おも</rt></ruby>って います。",
          "<ruby>他<rt>ほか</rt></ruby>の <ruby>店<rt>みせ</rt></ruby>に <ruby>行<rt>い</rt></ruby>きます。"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Mong muốn tương lai]\n• Dịch nghĩa: Tôi sẽ làm gì từ bây giờ? - Tôi muốn tiếp tục lui tới hằng ngày.\n• Quy tắc & Loại trừ: Cuối bài ghi rõ 「これからも毎日この店に来たいと思っています」."
      }
    ],
    "translation": "Tôi hằng ngày đều lui tới quán cà phê gần nhà ga. Quán này lúc nào cũng đông khách và rất được yêu thích. Bởi vì vị cà phê ngon, nhân viên lại thân thiện nữa. Thêm vào đó, cả bánh ngọt và bánh mì đều rất ngon. Tôi luôn vừa nghe nhạc vừa đọc tiểu thuyết ở đó. Quán này giá rẻ, lại yên tĩnh nên rất tiện cho việc học tập. Từ nhà tôi đi bộ cũng chỉ mất khoảng 5 phút nên rất gần. Vì vậy, từ nay về sau tôi cũng muốn đến quán này mỗi ngày. Quán này là nơi quan trọng trong cuộc sống của tôi.",
    "intro": {
      "id": "dokkai-28-start",
      "lessonId": "bai-28",
      "title": "Đọc hiểu · Bài 28 · Cơ bản",
      "subTitle": "Học nhạc",
      "passage": "ピアノを毎日一時間練習すると決めましたが、<ruby>仕事<rt>しごと</rt></ruby>が忙しくて三日しか続きませんでした。それで、一日十分でもいいから、<ruby>朝食<rt>ちょうしょく</rt></ruby>の後で必ず弾くことにしました。もう二か月、<ruby>一日<rt>いちにち</rt></ruby>も休んでいません。今は<ruby>家族<rt>かぞく</rt></ruby>の歌を聞きながら弾いています。",
      "questions": [
        {
          "id": "dk28-start-1",
          "question": "今はいつピアノを弾きますか。",
          "options": [
            "<ruby>朝食<rt>ちょうしょく</rt></ruby>の前",
            "<ruby>仕事<rt>しごと</rt></ruby>の前の晩",
            "<ruby>朝食<rt>ちょうしょく</rt></ruby>の後",
            "<ruby>夕食<rt>ゆうしょく</rt></ruby>の後"
          ],
          "correctIdx": 2,
          "explanation": "Thời điểm cố định là sau bữa sáng."
        },
        {
          "id": "dk28-start-2",
          "question": "続けられた<ruby>理由<rt>りゆう</rt></ruby>は？",
          "options": [
            "<ruby>仕事<rt>しごと</rt></ruby>をやめた",
            "夜だけ<ruby>練習<rt>れんしゅう</rt></ruby>した",
            "短くして<ruby>時間<rt>じかん</rt></ruby>を決めた",
            "一時間以上弾いた"
          ],
          "correctIdx": 2,
          "explanation": "Chuyển sang thời lượng ngắn sau bữa sáng."
        }
      ],
      "translation": "Tôi định tập đàn một tiếng mỗi ngày nhưng bận việc nên chỉ duy trì được ba ngày. Sau đó tôi quyết định dù chỉ mười phút cũng nhất định chơi sau bữa sáng. Hai tháng nay tôi chưa nghỉ ngày nào. Giờ tôi vừa đàn vừa nghe gia đình hát."
    },
    "challenge": {
      "id": "dokkai-28-plus",
      "lessonId": "bai-28",
      "title": "Đọc hiểu · Bài 28 · Nâng cao",
      "subTitle": "Lựa chọn việc làm thêm phù hợp",
      "passage": "大学二年生になって少し<ruby>生活<rt>せいかつ</rt></ruby>に慣れてきたので、<ruby>今月<rt>こんげつ</rt></ruby>から新しいアルバイトを始めることにしました。<ruby>先月<rt>せんげつ</rt></ruby>まで<ruby>駅前<rt>えきまえ</rt></ruby>の大きなスーパーと<ruby>大学<rt>だいがく</rt></ruby>の近くの静かなカフェの二つで迷っていました。スーパーは<ruby>時給<rt>じきゅう</rt></ruby>が少し高いし、家から歩いて五分で行けるし、とても<ruby>便利<rt>べんり</rt></ruby>そうでした。\nしかし、夜は<ruby>十時<rt>じゅうじ</rt></ruby>まで働かなければならないし、重い箱を運ぶ<ruby>仕事<rt>しごと</rt></ruby>も多いと聞きました。<ruby>一方<rt>いっぽう</rt></ruby>、カフェは<ruby>大学<rt>だいがく</rt></ruby>と駅の間にあるので、<ruby>学校<rt>がっこう</rt></ruby>へ通いながら働くのにちょうどいい<ruby>場所<rt>ばしょ</rt></ruby>です。それに、お客さんと<ruby>笑顔<rt>えがお</rt></ruby>で話しながら<ruby>注文<rt>ちゅうもん</rt></ruby>を受ける<ruby>仕事<rt>しごと</rt></ruby>は楽しそうだし、コーヒーの入れ方も覚えられます。\n<ruby>先週<rt>せんしゅう</rt></ruby>、<ruby>両方<rt>りょうほう</rt></ruby>のお店の<ruby>店長<rt>てんちょう</rt></ruby>に話を聞いたあと、私はカフェを選ぶことにしました。今は<ruby>授業<rt>じゅぎょう</rt></ruby>が終わってから夕方五時まで働き、<ruby>音楽<rt>おんがく</rt></ruby>を聞きながらカップを拭いたり、パンを並べたりしています。帰りが遅くならないので<ruby>自分<rt>じぶん</rt></ruby>の<ruby>勉強時間<rt>べんきょうじかん</rt></ruby>も十分あるし、<ruby>店長<rt>てんちょう</rt></ruby>も優しくて働きやすいです。これから<ruby>無理<rt>むり</rt></ruby>をしないでバイト代をためながら、来年海外へ<ruby>旅行<rt>りょこう</rt></ruby>する<ruby>準備<rt>じゅんび</rt></ruby>をしたいと思っています。",
      "questions": [
        {
          "id": "dk28-plus-1",
          "question": "なぜカフェで働くことにしましたか。",
          "options": [
            "重い物を運ぶ<ruby>仕事<rt>しごと</rt></ruby>が好きだから",
            "家から一番近く、<ruby>時給<rt>じきゅう</rt></ruby>が高いから",
            "夜遅くまで働いてお金をためたいから",
            "<ruby>勉強<rt>べんきょう</rt></ruby>する<ruby>時間<rt>じかん</rt></ruby>も取れて、<ruby>仕事<rt>しごと</rt></ruby>も楽しそうだから"
          ],
          "correctIdx": 3,
          "explanation": "Quán vừa có công việc thú vị vừa giúp người kể còn thời gian tự học. Lương cao và gần nhà là ưu điểm của siêu thị."
        },
        {
          "id": "dk28-plus-2",
          "question": "<ruby>来年<rt>らいねん</rt></ruby>のために、今何をしていますか。",
          "options": [
            "<ruby>旅行<rt>りょこう</rt></ruby>をやめてスーパーで<ruby>仕事<rt>しごと</rt></ruby>を探している",
            "<ruby>授業<rt>じゅぎょう</rt></ruby>の後で働いて<ruby>旅行<rt>りょこう</rt></ruby>のお金をためている",
            "<ruby>外国<rt>がいこく</rt></ruby>の<ruby>大学<rt>だいがく</rt></ruby>に行くために夜も<ruby>勉強<rt>べんきょう</rt></ruby>している",
            "<ruby>自分<rt>じぶん</rt></ruby>の店を開くために<ruby>注文<rt>ちゅうもん</rt></ruby>を受けている"
          ],
          "correctIdx": 1,
          "explanation": "Đọc câu cuối cùng với giờ làm sau buổi học để nhận ra mục đích tiết kiệm."
        },
        {
          "id": "dk28-plus-3",
          "question": "スーパーのほうがよかった点は何ですか。",
          "options": [
            "<ruby>大学<rt>だいがく</rt></ruby>と駅の間にあること",
            "家から近くて、一時間にもらえるお金が多いこと",
            "<ruby>音楽<rt>おんがく</rt></ruby>を聞きながら働けること",
            "夕方五時に帰れて<ruby>勉強<rt>べんきょう</rt></ruby>できること"
          ],
          "correctIdx": 1,
          "explanation": "Siêu thị chỉ cách nhà năm phút đi bộ và trả lương giờ cao hơn một chút."
        },
        {
          "id": "dk28-plus-4",
          "question": "スーパーで働くと、夜の<ruby>生活<rt>せいかつ</rt></ruby>はどう変わりそうですか。",
          "options": [
            "夕方五時に<ruby>仕事<rt>しごと</rt></ruby>が終わるので<ruby>時間<rt>じかん</rt></ruby>が増えそうだ",
            "朝だけ働くので夜の<ruby>予定<rt>よてい</rt></ruby>は変わらない",
            "夜十時まで働くので家で<ruby>勉強<rt>べんきょう</rt></ruby>する<ruby>時間<rt>じかん</rt></ruby>が減りそうだ",
            "<ruby>授業<rt>じゅぎょう</rt></ruby>が終わる前に帰れそうだ"
          ],
          "correctIdx": 2,
          "explanation": "Ở quán, người kể tan làm lúc năm giờ và có thời gian học. Ca siêu thị kéo dài đến mười giờ tối."
        },
        {
          "id": "dk28-plus-5",
          "question": "今、<ruby>音楽<rt>おんがく</rt></ruby>を聞きながらしている<ruby>仕事<rt>しごと</rt></ruby>はどれですか。",
          "options": [
            "重い箱を運んでスーパーの棚に置く",
            "カップをふいたりパンを並べたりする",
            "お客さんにコーヒーの入れ方を教える",
            "<ruby>大学<rt>だいがく</rt></ruby>の<ruby>教室<rt>きょうしつ</rt></ruby>で<ruby>注文<rt>ちゅうもん</rt></ruby>を取る"
          ],
          "correctIdx": 1,
          "explanation": "Đoạn cuối mô tả hai việc đang làm ở quán là lau cốc và xếp bánh."
        }
      ],
      "translation": "Vì đã lên năm hai đại học và quen dần với cuộc sống, từ tháng này tôi quyết định bắt đầu một công việc làm thêm mới. Cho đến tháng trước tôi vẫn phân vân giữa hai nơi là siêu thị lớn trước ga và quán cà phê yên tĩnh gần trường đại học. Siêu thị lương theo giờ cao hơn một chút, từ nhà đi bộ 5 phút là tới nên trông rất tiện. Tuy nhiên, tôi nghe nói ở đó phải làm đến 10 giờ tối và cũng nhiều việc khuân thùng nặng. Ngược lại, quán cà phê nằm giữa trường và nhà ga nên là nơi vừa đi học vừa đi làm rất hợp lý. Hơn nữa, công việc vừa mỉm cười trò chuyện với khách vừa nhận gọi món trông có vẻ vui, lại học được cả cách pha cà phê. Tuần trước, sau khi nghe trao đổi với cửa hàng trưởng của cả hai nơi, tôi đã quyết định chọn quán cà phê. Bây giờ sau khi tan học tôi làm đến 5 giờ chiều, vừa nghe nhạc vừa lau cốc và xếp bánh mì. Vì không phải về muộn nên tôi vẫn đủ thời gian tự học, cửa hàng trưởng lại hiền và dễ làm việc. Từ nay tôi muốn vừa tiết kiệm tiền làm thêm một cách thoải mái vừa chuẩn bị cho chuyến du lịch nước ngoài vào năm sau."
    }
  },
  {
    "id": "dokkai-29",
    "lessonId": "bai-29",
    "title": "Bài Đọc Hiểu - Bài 29 Minna",
    "subTitle": "Tin nhắn LINE báo sự cố quên đồ / hỏng thiết bị (Lost-item / equipment issue LINE chat)",
    "description": "Đọc đoạn tin nhắn ngắn giữa các đồng nghiệp về sự cố để quên đồ và thiết bị bị hỏng ở văn phòng, sau đó trả lời các câu hỏi kiểm tra độ hiểu văn bản.",
    "passage": "ミラーさん：<ruby>皆<rt>みな</rt></ruby>さん、おはようございます。<ruby>今朝<rt>けさ</rt></ruby> <ruby>会社<rt>かいしゃ</rt></ruby>に <ruby>来<rt>き</rt></ruby>たら、<ruby>会議室<rt>かいぎしつ</rt></ruby>の <ruby>窓<rt>まど</rt></ruby>が <ruby>開<rt>あ</rt></ruby>いて いましたよ。<ruby>風<rt>かぜ</rt></ruby>が <ruby>強<rt>つよ</rt></ruby>いですから、<ruby>閉<rt>し</rt></ruby>めましょうか。\nサントスさん：あ、それは <ruby>私<rt>わたし</rt></ruby>が さっき <ruby>部屋<rt>へや</rt></ruby>が <ruby>暑<rt>あつ</rt></ruby>かったですから <ruby>開<rt>あ</rt></ruby>けました。すぐ <ruby>閉<rt>し</rt></ruby>めます。\nカリナさん：それから、<ruby>会議室<rt>かいぎしつ</rt></ruby>の テーブルの <ruby>上<rt>うえ</rt></ruby>に <ruby>白<rt>しろ</rt></ruby>い <ruby>封筒<rt>ふうとう</rt></ruby>が <ruby>乗<rt>の</rt></ruby>って います。<ruby>誰<rt>だれ</rt></ruby>の <ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>ですか。\nミラーさん：あ、それは <ruby>私<rt>わたし</rt></ruby>の <ruby>書類<rt>しょるい</rt></ruby>です。<ruby>昨日<rt>きのう</rt></ruby>の <ruby>夜<rt>よる</rt></ruby>、<ruby>机<rt>つくえ</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>に <ruby>置<rt>お</rt></ruby>いて <ruby>忘<rt>わす</rt></ruby>れて しまいました。\nワットさん：ミラーさん、その <ruby>書類<rt>しょるい</rt></ruby>は <ruby>私<rt>わたし</rt></ruby>が さっき コピー<ruby>機<rt>き</rt></ruby>の そばに きれいに <ruby>片<rt>かた</rt></ruby>づけましたよ。\nミラーさん：あ、そうですか。ありがとうございます！<ruby>助<rt>たす</rt></ruby>かりました。",
    "questions": [
      {
        "id": "dk29-1",
        "question": "<ruby>会議室<rt>かいぎしつ</rt></ruby>の <ruby>窓<rt>まど</rt></ruby>は どうなって いましたか。",
        "options": [
          "こわれていました",
          "しまっていました",
          "よごれていました",
          "あいていました"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Tìm thông tin trực tiếp trong bài]\n• Dịch nghĩa: Cửa sổ phòng họp đã thế nào?\n• Quy tắc & Loại trừ: Dựa vào câu đầu tiên của Miller 「会議室の窓が開いていましたよ」, đáp án đúng là cửa đang mở 「あいていました」. Các phương án đóng, hỏng hay bẩn không khớp với văn bản."
      },
      {
        "id": "dk29-2",
        "question": "サントスさんは どうして <ruby>窓<rt>まど</rt></ruby>を <ruby>開<rt>あ</rt></ruby>けましたか。",
        "options": [
          "<ruby>部屋<rt>へや</rt></ruby>が <ruby>暑<rt>あつ</rt></ruby>かったからです",
          "<ruby>雨<rt>あめ</rt></ruby>が <ruby>降<rt>ふ</rt></ruby>ったからです",
          "<ruby>書類<rt>しょるい</rt></ruby>を <ruby>探<rt>さが</rt></ruby>したからです",
          "<ruby>掃除<rt>そうじ</rt></ruby>を したかったからです"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Lý do hành động | Độ khó: Trung bình | Trọng tâm: Xác định nguyên nhân do nhân vật nêu ra]\n• Dịch nghĩa: Tại sao anh Santos lại mở cửa sổ?\n• Quy tắc & Loại trừ: Santos trả lời 「部屋が暑かったですから開けました」 (vì phòng nóng nên đã mở). Các phương án khác không đúng với lý do trong bài."
      },
      {
        "id": "dk29-3",
        "question": "<ruby>白<rt>しろ</rt></ruby>い <ruby>封筒<rt>ふうとう</rt></ruby>は だれの <ruby>物<rt>もの</rt></ruby>ですか。",
        "options": [
          "ワットさんの メモです",
          "カリナさんの ファイルです",
          "ミラーさんの <ruby>書類<rt>しょるい</rt></ruby>です",
          "サントスさんの <ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>です"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết đối tượng | Độ khó: Trung bình | Trọng tâm: Liên kết câu hỏi của Karina và câu trả lời của Miller]\n• Dịch nghĩa: Phong bì màu trắng là của ai?\n• Quy tắc & Loại trừ: Karina hỏi về phong bì trên bàn, Miller đáp 「それは私の書類です」 (đó là tài liệu của tôi). Do đó đáp án chính xác là tài liệu của Miller."
      },
      {
        "id": "dk29-4",
        "question": "<ruby>会議室<rt>かいぎしつ</rt></ruby>の <ruby>窓<rt>まど</rt></ruby>や <ruby>封筒<rt>ふうとう</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "ワットさんが ミラーさんの <ruby>書類<rt>しょるい</rt></ruby>を コピー<ruby>機<rt>き</rt></ruby>の そばに <ruby>片<rt>かた</rt></ruby>づけました",
          "サントスさんが コピー<ruby>機<rt>き</rt></ruby>の そばを <ruby>掃除<rt>そうじ</rt></ruby>しました",
          "ミラーさんが <ruby>自分<rt>じぶん</rt></ruby>で <ruby>会議室<rt>かいぎしつ</rt></ruby>の <ruby>窓<rt>まど</rt></ruby>を <ruby>閉<rt>し</rt></ruby>めました",
          "カリナさんが <ruby>白<rt>しろ</rt></ruby>い <ruby>封筒<rt>ふうとう</rt></ruby>を なくして しまいました"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định nội dung | Độ khó: Trung bình | Trọng tâm: Đối chiếu toàn bài đọc]\n• Dịch nghĩa: Phương án nào khớp với nội dung bài đọc?\n• Quy tắc & Loại trừ: Watt nói 「私がさっきコピー機のそばにきれいに片づけましたよ」 nên phương án đầu tiên hoàn toàn chính xác. Các phương án còn lại sai chủ ngữ hoặc nội dung sự việc."
      },
      {
        "id": "dk29-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>から、サントスさんは すぐ どう しますか。",
        "options": [
          "<ruby>書類<rt>しょるい</rt></ruby>を コピーします",
          "<ruby>窓<rt>まど</rt></ruby>を <ruby>閉<rt>し</rt></ruby>めます",
          "<ruby>部屋<rt>へや</rt></ruby>を <ruby>掃除<rt>そうじ</rt></ruby>します",
          "<ruby>封筒<rt>ふうとう</rt></ruby>を <ruby>捨<rt>す</rt></ruby>てます"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Hành động tiếp theo | Độ khó: Dễ | Trọng tâm: Suy luận hành động kế tiếp của nhân vật]\n• Dịch nghĩa: Sau đoạn hội thoại này, anh Santos sẽ làm gì ngay?\n• Quy tắc & Loại trừ: Santos nói 「すぐ閉めます」 (tôi sẽ đóng ngay đây) sau khi Miller nhắc nhở về cửa sổ mở. Do đó đáp án đúng là đóng cửa sổ."
      }
    ],
    "translation": "Miller: Chào buổi sáng mọi người. Sáng nay đến công ty thì thấy cửa sổ phòng họp đang mở đấy. Gió mạnh nên chúng ta đóng lại nhé?\nSantos: À, cái đó lúc nãy vì phòng nóng nên tôi mở. Tôi sẽ đóng lại ngay đây.\nKarina: Hơn nữa, trên bàn phòng họp có một phong bì màu trắng đang nằm ở đó. Đó là đồ bỏ quên của ai vậy?\nMiller: À, đó là tài liệu của tôi. Tối hôm qua tôi lỡ để trên bàn rồi quên mất.\nWatt: Anh Miller, tài liệu đó lúc nãy tôi đã dọn dẹp gọn gàng ở cạnh máy photo rồi đấy.\nMiller: À, thế à. Cảm ơn anh nhé! Tôi được giúp đỡ nhiều rồi.",
    "intro": {
      "id": "dokkai-29-start",
      "lessonId": "bai-29",
      "title": "Đọc hiểu · Bài 29 · Cơ bản",
      "subTitle": "Nút áo",
      "passage": "お気に入りのシャツのボタンが一つ取れてなくなりました。同じ色の物を店で探しましたがありません。ところがシャツの<ruby>内側<rt>うちがわ</rt></ruby>を見ると、買ったときから<ruby>予備<rt>よび</rt></ruby>が一つ付いていました。母に針と糸を借りました。今日中に直してしまいたいです。",
      "questions": [
        {
          "id": "dk29-start-1",
          "question": "<ruby>予備<rt>よび</rt></ruby>のボタンはどこにありましたか。",
          "options": [
            "店の<ruby>入口<rt>いりぐち</rt></ruby>",
            "机の上",
            "母のかばん",
            "シャツの<ruby>内側<rt>うちがわ</rt></ruby>"
          ],
          "correctIdx": 3,
          "explanation": "Cúc dự phòng được đính bên trong áo."
        },
        {
          "id": "dk29-start-2",
          "question": "これから何をするでしょうか。",
          "options": [
            "新しい服を買う",
            "色を変える",
            "<ruby>内側<rt>うちがわ</rt></ruby>のボタンを使って直す",
            "店に返す"
          ],
          "correctIdx": 2,
          "explanation": "Áo có sẵn nút dự phòng và người kể đã mượn kim chỉ."
        }
      ],
      "translation": "Một chiếc cúc áo sơ mi tôi thích bị tuột mất. Tôi tìm ở cửa hàng nhưng không có cúc cùng màu. Nhìn mặt trong áo, tôi thấy đã có sẵn một chiếc dự phòng từ lúc mua. Tôi mượn mẹ kim chỉ, muốn sửa xong trong hôm nay."
    },
    "challenge": {
      "id": "dokkai-29-plus",
      "lessonId": "bai-29",
      "title": "Đọc hiểu · Bài 29 · Nâng cao",
      "subTitle": "Làm ướt quyển sách mượn của bạn",
      "passage": "<ruby>先週<rt>せんしゅう</rt></ruby>、友だちの<ruby>佐藤<rt>さとう</rt></ruby>さんから借りた<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>小説<rt>しょうせつ</rt></ruby>を、私がうっかりして濡らしてしまいました。その日の<ruby>午後<rt>ごご</rt></ruby>、机の上に本を開いたまま置いて、少しだけ買い物に出かけてしまったのです。そのあいだに急に強い雨が降り出し、窓が開いていたせいで、机の上が水でびっしょりになっていました。\n帰ってすぐ<ruby>確認<rt>かくにん</rt></ruby>すると、本の<ruby>半分<rt>はんぶん</rt></ruby>くらいのページがひどく濡れていて、<ruby>文字<rt>もじ</rt></ruby>のインクも少し消えていました。急いでタオルでふいて乾かしてみましたが、紙が曲がっているうえに、<ruby>表紙<rt>ひょうし</rt></ruby>の角も少し破れてしまいました。私はとても申し訳ない<ruby>気持<rt>きも</rt></ruby>ちになり、傷んだ本をそのまま返すわけにはいかないと思いました。\nそこで<ruby>駅前<rt>えきまえ</rt></ruby>の大きい<ruby>本屋<rt>ほんや</rt></ruby>へ行って同じ新しい本を買い直し、昨日佐藤さんに会いに行きました。<ruby>正直<rt>しょうじき</rt></ruby>に<ruby>理由<rt>りゆう</rt></ruby>を話して謝ると、<ruby>佐藤<rt>さとう</rt></ruby>さんは「わざわざ新しいのを買ってくれたの？気にしなくていいのに」と優しく言ってくれました。これからは人から借りた物をすぐかばんにしまい、家を出る前に窓が閉まっているかも必ず確かめようと思います。",
      "questions": [
        {
          "id": "dk29-plus-1",
          "question": "「私」が新しい本を買い直した<ruby>一番<rt>いちばん</rt></ruby>の<ruby>理由<rt>りゆう</rt></ruby>は何ですか。",
          "options": [
            "<ruby>佐藤<rt>さとう</rt></ruby>さんから「同じ新しい本を買って返してほしい」と頼まれたから",
            "買い物から帰ったあと、タオルでふいたら<ruby>文字<rt>もじ</rt></ruby>が全部消えてしまったから",
            "<ruby>留守中<rt>るすちゅう</rt></ruby>に雨が吹き込んで本が濡れたり破れたりして、そのまま返せなかったから",
            "窓が閉まっていたのに、机の上のコップの水をこぼしてしまったから"
          ],
          "correctIdx": 2,
          "explanation": "Tác giả để sách mở trên bàn lúc cửa sổ đang mở, gặp mưa to làm nửa số trang ướt nhòe mực, lau khô xong giấy vẫn cong và rách bìa nên không thể trả nguyên trạng."
        },
        {
          "id": "dk29-plus-2",
          "question": "この<ruby>出来事<rt>できごと</rt></ruby>から分かることとして、正しいのはどれですか。",
          "options": [
            "「私」はもう友だちから本を借りないほうがいいと決めた",
            "<ruby>佐藤<rt>さとう</rt></ruby>さんは本が破れているのを見て怒り、あまり話してくれなかった",
            "<ruby>駅前<rt>えきまえ</rt></ruby>の<ruby>本屋<rt>ほんや</rt></ruby>に同じ本がなかったため、返すのに<ruby>一週間<rt>いっしゅうかん</rt></ruby>かかった",
            "<ruby>佐藤<rt>さとう</rt></ruby>さんは<ruby>親切<rt>しんせつ</rt></ruby>に許してくれたが、「私」は<ruby>今後<rt>こんご</rt></ruby>の<ruby>管理<rt>かんり</rt></ruby>に気をつけることにした"
          ],
          "correctIdx": 3,
          "explanation": "Dù bạn Sato thông cảm và bảo không cần bận tâm, tác giả vẫn tự rút kinh nghiệm cất kỹ đồ mượn và luôn kiểm tra đóng cửa sổ trước khi ra ngoài."
        },
        {
          "id": "dk29-plus-3",
          "question": "本が濡れたとき、<ruby>部屋<rt>へや</rt></ruby>はどんな状態でしたか。",
          "options": [
            "窓は閉まっていて、本はかばんの中だった",
            "本はタオルで包んであった",
            "窓も本も開いたままだった",
            "本は閉じてあり、机の上に水はなかった"
          ],
          "correctIdx": 2,
          "explanation": "Người kể để sách mở trên bàn và cửa sổ cũng mở nên mưa tạt vào."
        },
        {
          "id": "dk29-plus-4",
          "question": "<ruby>本屋<rt>ほんや</rt></ruby>へ行く前に、何をしてみましたか。",
          "options": [
            "タオルで本をふいて乾かした",
            "本をかばんに入れて返しに行った",
            "破れた<ruby>表紙<rt>ひょうし</rt></ruby>を新しく作った",
            "<ruby>佐藤<rt>さとう</rt></ruby>さんに新しい本を借りた"
          ],
          "correctIdx": 0,
          "explanation": "Người kể thử lau và làm khô sách trước, thấy sách vẫn hư mới đi mua cuốn khác."
        },
        {
          "id": "dk29-plus-5",
          "question": "これから出かけるとき、同じ<ruby>失敗<rt>しっぱい</rt></ruby>をしないために何をしますか。",
          "options": [
            "借りた物をしまい、窓を確かめる",
            "雨の日だけ<ruby>友達<rt>ともだち</rt></ruby>から本を借りる",
            "先に同じ本を二冊買っておく",
            "机の上に本を開いておく"
          ],
          "correctIdx": 0,
          "explanation": "Bài học rút ra gồm cất đồ mượn ngay vào túi và kiểm tra cửa sổ trước khi đi."
        }
      ],
      "translation": "Tuần trước, tôi đã lỡ tay làm ướt cuốn tiểu thuyết quý mượn của bạn Sato. Chiều hôm đó, tôi để sách mở trên bàn rồi lỡ đi mua đồ một lát. Trong lúc ấy trời bất ngờ đổ mưa to, mà vì cửa sổ đang mở nên mặt bàn bị ướt sũng nước. Về nhà kiểm tra ngay thì thấy khoảng một nửa số trang sách bị ướt nặng, mực chữ cũng bị nhòe mất một ít. Tôi vội dùng khăn lau và hong khô thử, nhưng giấy đã bị cong lên, lại thêm góc bìa cũng bị rách mất một chút. Tôi cảm thấy vô cùng áy náy và nghĩ không thể cứ thế trả lại cuốn sách bị hỏng được. Vì vậy, tôi đã ra hiệu sách lớn trước nhà ga mua lại một cuốn mới giống hệt rồi hôm qua mang đến gặp Sato. Khi tôi thành thật kể rõ lý do và xin lỗi, Sato dịu dàng bảo: \"Cậu cất công mua hẳn cuốn mới à? Đáng ra không cần bận tâm thế đâu\". Từ nay về sau, đồ mượn của người khác tôi sẽ cất ngay vào túi, và trước khi ra khỏi nhà cũng sẽ nhớ kiểm tra xem cửa sổ đã đóng chưa."
    }
  },
  {
    "id": "dokkai-30",
    "lessonId": "bai-30",
    "title": "Bài Đọc Hiểu - Bài 30 Minna",
    "subTitle": "Memo dặn dò chuẩn bị trước chuyến đi / sự kiện lớp (Pre-event preparation checklist memo)",
    "description": "Đọc hiểu đoạn ghi chú ngắn về việc chuẩn bị cho chuyến dã ngoại của lớp, ôn tập các mẫu câu trạng thái có chủ đích và chuẩn bị trước.",
    "passage": "<ruby>来週<rt>らいしゅう</rt></ruby>の <ruby>日曜日<rt>にちようび</rt></ruby>、クラスの <ruby>皆<rt>みな</rt></ruby>で <ruby>山<rt>やま</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます。<ruby>前<rt>まえ</rt></ruby>に <ruby>先生<rt>せんせい</rt></ruby>と <ruby>相談<rt>そうだん</rt></ruby>して、<ruby>色々<rt>いろいろ</rt></ruby>な <ruby>準備<rt>じゅんび</rt></ruby>を してあります。\nまず、<ruby>切符<rt>きっぷ</rt></ruby>は もう <ruby>買<rt>か</rt></ruby>って あります。<ruby>地図<rt>ちず</rt></ruby>も コピーして、クラスの <ruby>人<rt>ひと</rt></ruby>に <ruby>配<rt>くば</rt></ruby>って あります。お<ruby>弁当<rt>べんとう</rt></ruby>の <ruby>予約<rt>よやく</rt></ruby>も してありますから、<ruby>安心<rt>あんしん</rt></ruby>してください。\nでも、まだ カメラの <ruby>電池<rt>でんち</rt></ruby>は <ruby>買<rt>か</rt></ruby>って いません。<ruby>明日<rt>あした</rt></ruby>、コンビニで <ruby>買<rt>か</rt></ruby>って おきます。\nそれから、<ruby>天気<rt>てんき</rt></ruby>が <ruby>悪<rt>わる</rt></ruby>い ときは、<ruby>部屋<rt>へや</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で ゲームを します。その <ruby>道具<rt>どうぐ</rt></ruby>も もう <ruby>机<rt>つくえ</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>に <ruby>置<rt>お</rt></ruby>いて あります。<ruby>当日<rt>とうじつ</rt></ruby>は <ruby>朝<rt>あさ</rt></ruby> ８<ruby>時<rt>じ</rt></ruby>に <ruby>駅<rt>えき</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に <ruby>集<rt>あつ</rt></ruby>まりましょう。",
    "questions": [
      {
        "id": "dk30-1",
        "question": "<ruby>切符<rt>きっぷ</rt></ruby>はもうどうなっていますか。",
        "options": [
          "<ruby>先生<rt>せんせい</rt></ruby>が<ruby>買<rt>か</rt></ruby>います",
          "もう<ruby>買<rt>か</rt></ruby>ってあります",
          "まだ<ruby>買<rt>か</rt></ruby>っていません",
          "<ruby>明日<rt>あした</rt></ruby><ruby>買<rt>か</rt></ruby>います"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Tìm thông tin trong bài]\n• Dịch nghĩa: Vé xe đã ở trạng thái như thế nào rồi?\n• Quy tắc & Loại trừ: Dựa vào câu 「まず、切符はもう買ってあります。」 trong đoạn văn, đáp án chính xác là đã được mua sẵn 「もう買ってあります」. Các phương án về chưa mua hoặc ngày mai mua đều sai lệch với thông tin thực tế."
      },
      {
        "id": "dk30-2",
        "question": "カメラの<ruby>電池<rt>でんち</rt></ruby>はいつ<ruby>買<rt>か</rt></ruby>いますか。",
        "options": [
          "<ruby>先週<rt>せんしゅう</rt></ruby><ruby>買<rt>か</rt></ruby>いました",
          "<ruby>買<rt>か</rt></ruby>いません",
          "<ruby>日曜日<rt>にちようび</rt></ruby><ruby>買<rt>か</rt></ruby>います",
          "<ruby>明日<rt>あした</rt></ruby><ruby>買<rt>か</rt></ruby>います"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Thời gian hành động | Độ khó: Dễ | Trọng tâm: Trạng thái chưa làm và kế hoạch làm trước ~ておく]\n• Dịch nghĩa: Pin máy ảnh khi nào sẽ được mua?\n• Quy tắc & Loại trừ: Đoạn văn viết 「明日、コンビニで買っておきます。」 nên ngày mai sẽ mua. Các phương án khác như mua vào chủ nhật, tuần trước hay không mua đều trái với nội dung bài đọc."
      },
      {
        "id": "dk30-3",
        "question": "<ruby>文<rt>ぶん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>で、まだしていないことはどれですか。",
        "options": [
          "お<ruby>弁当<rt>べんとう</rt></ruby>を <ruby>予約<rt>よやく</rt></ruby>すること",
          "カメラの <ruby>電池<rt>でんち</rt></ruby>を <ruby>買<rt>か</rt></ruby>うこと",
          "<ruby>切符<rt>きっぷ</rt></ruby>を <ruby>買<rt>か</rt></ruby>うこと",
          "<ruby>地図<rt>ちず</rt></ruby>を <ruby>配<rt>くば</rt></ruby>ること"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Bẫy phủ định / ngoại lệ | Độ khó: Trung bình | Trọng tâm: Phân biệt việc đã hoàn thành và chưa hoàn thành]\n• Dịch nghĩa: Trong bài, việc nào vẫn chưa được làm?\n• Quy tắc & Loại trừ: Đoạn văn nêu rõ 「でも、まだカメラの電池は買っていません。」 (vẫn chưa mua pin máy ảnh). Các việc mua vé, phát bản đồ, đặt cơm đều đã hoàn thành từ trước."
      },
      {
        "id": "dk30-4",
        "question": "<ruby>山<rt>やま</rt></ruby>への <ruby>旅行<rt>りょこう</rt></ruby>の <ruby>準備<rt>じゅんび</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>天気<rt>てんき</rt></ruby>が <ruby>悪<rt>わる</rt></ruby>い ときは <ruby>山<rt>やま</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます。",
          "お<ruby>弁当<rt>べんとう</rt></ruby>の <ruby>予約<rt>よやく</rt></ruby>は <ruby>明日<rt>あした</rt></ruby>します。",
          "ゲームの <ruby>道具<rt>どうぐ</rt></ruby>は もう <ruby>机<rt>つくえ</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>に <ruby>置<rt>お</rt></ruby>いてあります。",
          "<ruby>切符<rt>きっぷ</rt></ruby>は まだ <ruby>買<rt>か</rt></ruby>ってありません。"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định khớp nội dung | Độ khó: Khó | Trọng tâm: Đối chiếu toàn bài]\n• Dịch nghĩa: Phương án nào khớp với nội dung bài văn?\n• Quy tắc & Loại trừ: Câu 「その道具ももう机の上に置いてあります。」 khớp hoàn toàn với phương án đầu tiên. Các phương án còn lại mâu thuẫn với thông tin trong bài (như vé đã mua, đặt cơm đã xong, trời xấu thì chơi trong phòng)."
      },
      {
        "id": "dk30-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>を <ruby>書<rt>か</rt></ruby>いた <ruby>目的<rt>もくてき</rt></ruby>は <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "クラスの <ruby>山<rt>やま</rt></ruby>への <ruby>旅行<rt>りょこう</rt></ruby>の <ruby>準備<rt>じゅんび</rt></ruby>について <ruby>知<rt>し</rt></ruby>らせること",
          "コンビニの <ruby>電池<rt>でんち</rt></ruby>を <ruby>紹介<rt>しょうかい</rt></ruby>すること",
          "<ruby>新<rt>あたら</rt></ruby>しい ゲームの <ruby>道具<rt>どうぐ</rt></ruby>を <ruby>売<rt>う</rt></ruby>ること",
          "<ruby>先生<rt>せんせい</rt></ruby>と <ruby>相談<rt>そうだん</rt></ruby>することについて <ruby>話<rt>はな</rt></ruby>すこと"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính bài đọc | Độ khó: Trung bình | Trọng tâm: Xác định chủ đề và mục đích văn bản]\n• Dịch nghĩa: Mục đích của đoạn văn này là gì?\n• Quy tắc & Loại trừ: Đoạn văn liệt kê các công việc chuẩn bị cho chuyến đi núi của lớp nhằm thông báo tình hình chuẩn bị. Do đó phương án nói về việc thông báo chuẩn bị cho chuyến du lịch núi của lớp là chính xác. Các ý còn lại không phải chủ đề chính."
      }
    ],
    "translation": "Chủ nhật tuần sau, mọi người trong lớp sẽ đi núi. Trước đó tôi đã bàn bạc với giáo viên và làm sẵn nhiều sự chuẩn bị.\nĐầu tiên, vé đã được mua sẵn rồi. Bản đồ cũng đã được photo và phân phát cho mọi người trong lớp. Việc đặt trước cơm hộp cũng đã xong nên hãy yên tâm nhé.\nTuy nhiên, pin máy ảnh thì vẫn chưa mua. Ngày mai tôi sẽ mua sẵn ở cửa hàng tiện lợi.\nSau đó, khi thời tiết xấu, chúng ta sẽ chơi trò chơi trong phòng. Dụng cụ cho việc đó cũng đã được đặt sẵn ở trên bàn rồi. Ngày hôm đó chúng ta hãy tập trung trước nhà ga lúc 8 giờ sáng nhé.",
    "intro": {
      "id": "dokkai-30-start",
      "lessonId": "bai-30",
      "title": "Đọc hiểu · Bài 30 · Cơ bản",
      "subTitle": "Trông cây",
      "passage": "<ruby>旅行中<rt>りょこうちゅう</rt></ruby>、窓のそばの花に毎朝水をお願いします。<ruby>台所<rt>だいどころ</rt></ruby>の小さな木には、土が乾いたときだけでいいです。ベランダの<ruby>野菜<rt>やさい</rt></ruby>は父が<ruby>仕事<rt>しごと</rt></ruby>の帰りに<ruby>世話<rt>せわ</rt></ruby>をしますから、何もしなくて<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>です。<ruby>台所<rt>だいどころ</rt></ruby>に水の入ったびんが置いてあります。",
      "questions": [
        {
          "id": "dk30-start-1",
          "question": "ベランダの<ruby>野菜<rt>やさい</rt></ruby>はだれが<ruby>世話<rt>せわ</rt></ruby>をしますか。",
          "options": [
            "私",
            "弟",
            "母",
            "父"
          ],
          "correctIdx": 3,
          "explanation": "Bố chăm rau khi đi làm về."
        },
        {
          "id": "dk30-start-2",
          "question": "<ruby>台所<rt>だいどころ</rt></ruby>の土がぬれている朝は、何に水をやりますか。",
          "options": [
            "<ruby>全部<rt>ぜんぶ</rt></ruby>",
            "<ruby>台所<rt>だいどころ</rt></ruby>の木だけ",
            "<ruby>野菜<rt>やさい</rt></ruby>だけ",
            "窓のそばの花だけ"
          ],
          "correctIdx": 3,
          "explanation": "Cây bếp chưa khô, còn rau do bố chăm."
        }
      ],
      "translation": "Trong khi tôi đi du lịch, nhờ bạn tưới hoa cạnh cửa sổ mỗi sáng. Cây nhỏ trong bếp chỉ tưới khi đất khô. Rau ngoài ban công bố tôi sẽ chăm lúc đi làm về nên bạn không cần làm gì. Trong bếp có để sẵn chai nước."
    },
    "challenge": {
      "id": "dokkai-30-plus",
      "lessonId": "bai-30",
      "title": "Đọc hiểu · Bài 30 · Nâng cao",
      "subTitle": "Chuẩn bị cho triển lãm ảnh ở trung tâm văn hóa",
      "passage": "<ruby>明日<rt>あした</rt></ruby>から<ruby>三日間<rt>みっかかん</rt></ruby>、駅に近い<ruby>市民<rt>しみん</rt></ruby>センターの<ruby>二階<rt>にかい</rt></ruby>で私たち<ruby>写真<rt>しゃしん</rt></ruby>クラブの<ruby>展示会<rt>てんじかい</rt></ruby>が開かれます。<ruby>今日<rt>きょう</rt></ruby>は<ruby>前日<rt>ぜんじつ</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>をするために、クラブのメンバー六人で朝から<ruby>会場<rt>かいじょう</rt></ruby>に集まりました。<ruby>部屋<rt>へや</rt></ruby>に入ると、センターの人がすでに大きなテーブルと<ruby>椅子<rt>いす</rt></ruby>をきれいに並べておいてくれました。\n壁には<ruby>写真<rt>しゃしん</rt></ruby>を掛けるための白い板が貼ってあり、上のライトも明るくつけてありました。私は三十枚の<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>季節<rt>きせつ</rt></ruby>ごとに並べて、下には撮った<ruby>場所<rt>ばしょ</rt></ruby>の<ruby>説明<rt>せつめい</rt></ruby>カードも貼っておきました。また、<ruby>一階<rt>いっかい</rt></ruby>の<ruby>入口<rt>いりぐち</rt></ruby>の横には<ruby>案内<rt>あんない</rt></ruby>ポスターが貼ってあるので、初めて来る人も迷わずに着けるはずです。\nさらに、お客さんが<ruby>感想<rt>かんそう</rt></ruby>を書けるノートも机の上に<ruby>用意<rt>ようい</rt></ruby>してあり、ペンも三本置いてあります。夕方五時前にもう一度部屋全体を見回って、曲がっている<ruby>写真<rt>しゃしん</rt></ruby>がないか<ruby>確認<rt>かくにん</rt></ruby>しておきました。<ruby>明日<rt>あした</rt></ruby>は朝九時に始まるので、<ruby>今夜<rt>こんや</rt></ruby>は早く休んで、<ruby>明日<rt>あした</rt></ruby>の朝は少し早めに<ruby>会場<rt>かいじょう</rt></ruby>へ行ってドアを開けておきます。<ruby>明日<rt>あした</rt></ruby>から<ruby>三日間<rt>みっかかん</rt></ruby>、<ruby>地域<rt>ちいき</rt></ruby>のたくさんの人が<ruby>写真<rt>しゃしん</rt></ruby>を楽しんでくれたら<ruby>本当<rt>ほんとう</rt></ruby>にうれしいです。",
      "questions": [
        {
          "id": "dk30-plus-1",
          "question": "<ruby>今日<rt>きょう</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>について、<ruby>文章<rt>ぶんしょう</rt></ruby>と合っているのはどれですか。",
          "options": [
            "<ruby>案内<rt>あんない</rt></ruby>ポスターは<ruby>二階<rt>にかい</rt></ruby>のドアの横にだけ貼っておくことにした",
            "お客さんが書くノートは<ruby>明日<rt>あした</rt></ruby>の朝九時に持って行く<ruby>予定<rt>よてい</rt></ruby>だ",
            "センターの人が机を並べ、クラブの人が<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>季節<rt>きせつ</rt></ruby>ごとに貼って整えた",
            "<ruby>市民<rt>しみん</rt></ruby>センターの人が三十枚の<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>季節<rt>きせつ</rt></ruby>ごとに分けて貼ってくれた"
          ],
          "correctIdx": 2,
          "explanation": "Nhân viên trung tâm đã kê sẵn bàn ghế, dán bảng trắng và bật đèn. Còn thành viên câu lạc bộ sắp ảnh theo mùa, dán thẻ giải thích, chuẩn bị sổ bút và kiểm tra lại phòng."
        },
        {
          "id": "dk30-plus-2",
          "question": "<ruby>展示会<rt>てんじかい</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>で、初めて来る人のために<ruby>工夫<rt>くふう</rt></ruby>したことは何ですか。",
          "options": [
            "<ruby>市民<rt>しみん</rt></ruby>センターの<ruby>二階<rt>にかい</rt></ruby>ではなく、駅の前に大きなテーブルを並べておいた",
            "<ruby>一階<rt>いっかい</rt></ruby>の入口近くに<ruby>案内<rt>あんない</rt></ruby>ポスターを貼り、<ruby>写真<rt>しゃしん</rt></ruby>の下に<ruby>撮影場所<rt>さつえいばしょ</rt></ruby>の<ruby>説明<rt>せつめい</rt></ruby>をつけた",
            "<ruby>感想<rt>かんそう</rt></ruby>ノートにメンバー六人の<ruby>名前<rt>なまえ</rt></ruby>と<ruby>住所<rt>じゅうしょ</rt></ruby>をすべて書いておいた",
            "夕方五時前に<ruby>部屋<rt>へや</rt></ruby>の<ruby>電気<rt>でんき</rt></ruby>を全部消して、<ruby>明日<rt>あした</rt></ruby>の朝まで待つことにした"
          ],
          "correctIdx": 1,
          "explanation": "Áp phích ở lối vào tầng một giúp người mới đến không bị lạc lên tầng hai, đồng thời mỗi bức ảnh đều có thẻ ghi địa điểm chụp để người xem dễ theo dõi."
        },
        {
          "id": "dk30-plus-3",
          "question": "<ruby>展示会<rt>てんじかい</rt></ruby>が始まる前の<ruby>夕方<rt>ゆうがた</rt></ruby>、何を確かめましたか。",
          "options": [
            "<ruby>入口<rt>いりぐち</rt></ruby>のドアが開いているか",
            "まっすぐに貼っていない<ruby>写真<rt>しゃしん</rt></ruby>がないか",
            "六人全員が<ruby>感想<rt>かんそう</rt></ruby>を書いたか",
            "<ruby>写真<rt>しゃしん</rt></ruby>が<ruby>三枚<rt>さんまい</rt></ruby>ずつあるか"
          ],
          "correctIdx": 1,
          "explanation": "Trước năm giờ chiều người kể đi quanh phòng để xem có ảnh nào bị lệch không."
        },
        {
          "id": "dk30-plus-4",
          "question": "お客さんが<ruby>展示会<rt>てんじかい</rt></ruby>について思ったことを伝えたいとき、何を使えますか。",
          "options": [
            "机に<ruby>用意<rt>ようい</rt></ruby>してあるノートとペン",
            "<ruby>写真<rt>しゃしん</rt></ruby>の下に貼ったカード",
            "<ruby>入口<rt>いりぐち</rt></ruby>にある<ruby>案内<rt>あんない</rt></ruby>ポスター",
            "壁に貼った白い板"
          ],
          "correctIdx": 0,
          "explanation": "Thẻ dưới ảnh ghi nơi chụp. Để viết cảm tưởng, khách dùng sổ và bút trên bàn."
        },
        {
          "id": "dk30-plus-5",
          "question": "<ruby>明日<rt>あした</rt></ruby>の朝、どうして少し早く<ruby>会場<rt>かいじょう</rt></ruby>へ行きますか。",
          "options": [
            "センターの人に机を借りるため",
            "<ruby>一階<rt>いっかい</rt></ruby>から<ruby>二階<rt>にかい</rt></ruby>へ<ruby>写真<rt>しゃしん</rt></ruby>を運ぶため",
            "<ruby>九時<rt>くじ</rt></ruby>までに三十枚の<ruby>写真<rt>しゃしん</rt></ruby>を撮るため",
            "<ruby>九時<rt>くじ</rt></ruby>に始まる前にドアを開けておくため"
          ],
          "correctIdx": 3,
          "explanation": "Triển lãm bắt đầu lúc chín giờ, người kể muốn mở cửa sẵn trước khi khách đến."
        }
      ],
      "translation": "Trong ba ngày bắt đầu từ ngày mai, triển lãm của câu lạc bộ nhiếp ảnh chúng tôi sẽ được tổ chức ở tầng hai trung tâm văn hóa gần ga. Hôm nay, để chuẩn bị trước một ngày, sáu thành viên trong câu lạc bộ đã tập trung ở địa điểm tổ chức từ sáng. Khi bước vào phòng, nhân viên trung tâm đã xếp sẵn bàn lớn và ghế rất gọn gàng giúp chúng tôi rồi. Trên tường đã dán sẵn những tấm bảng trắng để treo ảnh, và đèn phía trên cũng được bật sáng sẵn. Tôi sắp xếp ba mươi bức ảnh theo từng mùa, và ở bên dưới cũng dán sẵn cả thẻ giải thích địa điểm chụp. Ngoài ra, bên cạnh lối vào ở tầng một có dán sẵn áp phích hướng dẫn nên những người lần đầu tới chắc chắn sẽ đến được mà không bị lạc. Hơn nữa, trên bàn cũng đã chuẩn bị sẵn quyển sổ để khách viết cảm tưởng và đặt sẵn ba cây bút. Trước 5 giờ chiều, tôi đi nhìn lại toàn bộ căn phòng một lần nữa và kiểm tra trước xem có bức ảnh nào bị lệch không. Vì ngày mai triển lãm bắt đầu lúc 9 giờ sáng, tối nay tôi sẽ nghỉ sớm và sáng mai đến mở cửa phòng trước một chút. Nếu có nhiều người dân địa phương thích thú xem ảnh trong ba ngày tới thì tôi sẽ rất vui."
    }
  },
  {
    "id": "dokkai-31",
    "lessonId": "bai-31",
    "title": "Bài Đọc Hiểu - Bài 31 Minna",
    "subTitle": "Kế hoạch mục tiêu học tập & dự định năm mới (New Year study/career plan)",
    "description": "Đọc đoạn văn ngắn về kế hoạch học tập và dự định trong năm mới của một học viên tiếng Nhật, rèn luyện kỹ năng đọc hiểu ngữ pháp Bài 31.",
    "passage": "<ruby>私<rt>わたし</rt></ruby>は<ruby>来年<rt>らいねん</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>の<ruby>大学院<rt>だいがくいん</rt></ruby>へ<ruby>入学<rt>にゅうがく</rt></ruby>しようと<ruby>思<rt>おも</rt></ruby>っています。ですから、<ruby>今年<rt>ことし</rt></ruby>の<ruby>七月<rt>しちがつ</rt></ruby>の<ruby>試験<rt>しけん</rt></ruby>を<ruby>受<rt>う</rt></ruby>けるつもりです。いま、<ruby>毎日<rt>まいにち</rt></ruby>２<ruby>時間<rt>じかん</rt></ruby>ぐらい<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>しています。<ruby>難<rt>むずか</rt></ruby>しい<ruby>漢字<rt>かんじ</rt></ruby>も<ruby>多<rt>おお</rt></ruby>いですが、<ruby>毎日<rt>まいにち</rt></ruby><ruby>少<rt>すこ</rt></ruby>しずつ<ruby>覚<rt>おぼ</rt></ruby>えるつもりです。<ruby>会社<rt>かいしゃ</rt></ruby>のスケジュールでは、<ruby>来月<rt>らいげつ</rt></ruby>から<ruby>大阪<rt>おおさか</rt></ruby>の<ruby>支店<rt>してん</rt></ruby>へ<ruby>出張<rt>しゅっちょう</rt></ruby>する<ruby>予定<rt>よてい</rt></ruby>です。<ruby>出張<rt>しゅっちょう</rt></ruby>は<ruby>一週間<rt>いっしゅうかん</rt></ruby>ぐらいですが、まだ<ruby>切符<rt>きっぷ</rt></ruby>を<ruby>買<rt>か</rt></ruby>っていません。<ruby>出張<rt>しゅっちょう</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に、しっかりと<ruby>試験<rt>しけん</rt></ruby>の<ruby>申<rt>もう</rt></ruby>し<ruby>込<rt>こ</rt></ruby>みをしようと<ruby>思<rt>おも</rt></ruby>います。そして、<ruby>試験<rt>しけん</rt></ruby>が<ruby>終<rt>お</rt></ruby>わったら、<ruby>大学<rt>だいがく</rt></ruby>の<ruby>先生<rt>せんせい</rt></ruby>に<ruby>挨拶<rt>あいさつ</rt></ruby>に<ruby>行<rt>い</rt></ruby>く<ruby>予定<rt>よてい</rt></ruby>です。<ruby>将来<rt>しょうらい</rt></ruby>は、<ruby>日本<rt>にほん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>くつもりです。",
    "questions": [
      {
        "id": "dk31-1",
        "question": "<ruby>私<rt>わたし</rt></ruby>は<ruby>来年<rt>らいねん</rt></ruby>、どうしようと<ruby>思<rt>おも</rt></ruby>っていますか。",
        "options": [
          "<ruby>日本<rt>にほん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>をやめようと<ruby>思<rt>おも</rt></ruby>っている",
          "<ruby>七月<rt>しちがつ</rt></ruby>に<ruby>国<rt>くに</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>ろうと<ruby>思<rt>おも</rt></ruby>っている",
          "<ruby>大阪<rt>おおさか</rt></ruby>の<ruby>支店<rt>してん</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>こうと<ruby>思<rt>おも</rt></ruby>っている",
          "<ruby>日本<rt>にほん</rt></ruby>の<ruby>大学院<rt>だいがくいん</rt></ruby>へ<ruby>入学<rt>にゅうがく</rt></ruby>しようと<ruby>思<rt>おも</rt></ruby>っている"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Tìm ý định năm sau]\n• Dịch nghĩa: Tôi dự định năm sau sẽ làm gì?\n• Quy tắc & Loại trừ: Dựa vào câu đầu tiên của đoạn văn 「私は来年、日本の大学院へ入学しようと思っています」, đáp án chính xác là 「日本の大学院へ入学しようと思っている」. Các phương án khác không khớp với nội dung bài đọc."
      },
      {
        "id": "dk31-2",
        "question": "<ruby>私<rt>わたし</rt></ruby>は<ruby>今<rt>いま</rt></ruby>、<ruby>毎日<rt>まいにち</rt></ruby>どのくらい<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>していますか。",
        "options": [
          "<ruby>毎日<rt>まいにち</rt></ruby><ruby>勉強<rt>べんきょう</rt></ruby>していない",
          "<ruby>毎日<rt>まいにち</rt></ruby>1<ruby>時間<rt>じかん</rt></ruby>ぐらい",
          "<ruby>毎日<rt>まいにち</rt></ruby>2<ruby>時間<rt>じかん</rt></ruby>ぐらい",
          "<ruby>毎日<rt>まいにち</rt></ruby>3<ruby>時間<rt>じかん</rt></ruby>ぐらい"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Thông tin chi tiết | Độ khó: Dễ | Trọng tâm: Thời gian học tiếng Nhật hằng ngày]\n• Dịch nghĩa: Hiện tại tôi học tiếng Nhật mỗi ngày khoảng bao lâu?\n• Quy tắc & Loại trừ: Đoạn văn nêu rõ 「いま、毎日２時間ぐらい日本語を勉強しています」, suy ra đáp án đúng là 「毎日2時間ぐらい」. Các phương án khác sai về thời gian."
      },
      {
        "id": "dk31-3",
        "question": "<ruby>大阪<rt>おおさか</rt></ruby>への<ruby>出張<rt>しゅっちょう</rt></ruby>について、<ruby>私<rt>わたし</rt></ruby>はもう<ruby>何<rt>なに</rt></ruby>をしていませんか。",
        "options": [
          "<ruby>支<rt>し</rt></ruby><ruby>店<rt>みせ</rt></ruby>へ<ruby>連絡<rt>れんらく</rt></ruby>していない",
          "<ruby>切符<rt>きっぷ</rt></ruby>を<ruby>買<rt>か</rt></ruby>っていない",
          "ホテルを<ruby>予約<rt>よやく</rt></ruby>していない",
          "<ruby>予定<rt>よてい</rt></ruby>を<ruby>決<rt>き</rt></ruby>めていない"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Bẫy phủ định / Ngoại lệ | Độ khó: Trung bình | Trọng tâm: Trạng thái chưa hoàn thành]\n• Dịch nghĩa: Về chuyến công tác Osaka, tôi vẫn chưa làm điều gì?\n• Quy tắc & Loại trừ: Bài đọc ghi rõ 「まだ切符を買っていません」 (vẫn chưa mua vé). Do đó 「切符を買っていない」 là đáp án chính xác."
      },
      {
        "id": "dk31-4",
        "question": "<ruby>私<rt>わたし</rt></ruby>の<ruby>出張<rt>しゅっちょう</rt></ruby>と<ruby>試験<rt>しけん</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の<ruby>内容<rt>ないよう</rt></ruby>と<ruby>合<rt>あ</rt></ruby>っているものはどれですか。",
        "options": [
          "<ruby>来年<rt>らいねん</rt></ruby>から<ruby>大阪<rt>おおさか</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>くつもりだ",
          "<ruby>今年<rt>ことし</rt></ruby>の<ruby>七月<rt>しちがつ</rt></ruby>に<ruby>大学院<rt>だいがくいん</rt></ruby>へ<ruby>入学<rt>にゅうがく</rt></ruby>する",
          "<ruby>出張<rt>しゅっちょう</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>試験<rt>しけん</rt></ruby>の<ruby>申<rt>もう</rt></ruby>し<ruby>込<rt>こ</rt></ruby>みをしようと<ruby>思<rt>おも</rt></ruby>っている",
          "<ruby>試験<rt>しけん</rt></ruby>の<ruby>申<rt>もう</rt></ruby>し<ruby>込<rt>こ</rt></ruby>みはもう<ruby>終<rt>お</rt></ruby>わった"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định khớp nội dung | Độ khó: Khó | Trọng tâm: Đối chiếu toàn bài]\n• Dịch nghĩa: Câu nào sau đây khớp với nội dung bài đọc?\n• Quy tắc & Loại trừ: Trong bài có câu 「しゅっちょうの前に、しっかりと試験の申し込みをしようと思います」, hoàn toàn khớp với phương án 「出張の前に試験の申し込みをしようと思っている」. Các phương án khác mâu thuẫn với thời gian hoặc sự kiện trong bài."
      },
      {
        "id": "dk31-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>で、<ruby>私<rt>わたし</rt></ruby>の <ruby>将来<rt>しょうらい</rt></ruby>の <ruby>予定<rt>よてい</rt></ruby>について <ruby>正<rt>ただ</rt></ruby>しい ものは どれですか。",
        "options": [
          "<ruby>日本<rt>にほん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>くつもりだ",
          "<ruby>会社<rt>かいしゃ</rt></ruby>をやめて<ruby>留学生<rt>りゅうがくせい</rt></ruby>になるよていだ",
          "<ruby>大阪<rt>おおさか</rt></ruby>の<ruby>支店<rt>してん</rt></ruby>の<ruby>社長<rt>しゃちょう</rt></ruby>になる",
          "<ruby>国<rt>くに</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>って<ruby>仕事<rt>しごと</rt></ruby>をするつもりだ"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính / hành động cần làm | Độ khó: Trung bình | Trọng tâm: Dự định tương lai]\n• Dịch nghĩa: Điều nào đúng về dự định tương lai của tôi?\n• Quy tắc & Loại trừ: Câu cuối cùng của bài khẳng định 「将来は、日本の会社で働くつもりです」, do đó 「日本の会社で働くつもりだ」 là đáp án đúng duy nhất."
      }
    ],
    "translation": "Tôi dự định năm sau sẽ vào học cao học ở Nhật Bản. Vì vậy, tôi có ý định sẽ dự thi kỳ thi vào tháng 7 năm nay. Hiện tại, mỗi ngày tôi học tiếng Nhật khoảng 2 tiếng. Dù có nhiều chữ Hán khó nhưng tôi dự định mỗi ngày sẽ nhớ từng chút một. Theo lịch trình của công ty, từ tháng sau tôi dự kiến đi công tác ở chi nhánh Osaka. Chuyến công tác kéo dài khoảng một tuần, nhưng tôi vẫn chưa mua vé. Trước khi đi công tác, tôi nghĩ mình sẽ đăng ký dự thi một cách cẩn thận. Và sau khi thi xong, tôi có kế hoạch đi chào hỏi thầy giáo ở trường đại học. Tương lai tôi dự định sẽ làm việc ở công ty Nhật.",
    "intro": {
      "id": "dokkai-31-start",
      "lessonId": "bai-31",
      "title": "Đọc hiểu · Bài 31 · Cơ bản",
      "subTitle": "Lịch giặt đồ",
      "passage": "寮の<ruby>洗濯機<rt>せんたくき</rt></ruby>は朝七時から夜九時まで使えます。<ruby>洗濯<rt>せんたく</rt></ruby>には<ruby>四十分<rt>よんじゅっぷん</rt></ruby>かかります。<ruby>九時<rt>くじ</rt></ruby>には<ruby>電気<rt>でんき</rt></ruby>が切れますから、その前に服を出してください。<ruby>今夜<rt>こんや</rt></ruby>は八時半に帰る<ruby>予定<rt>よてい</rt></ruby>なので、<ruby>明日<rt>あした</rt></ruby>の朝洗うことにしました。朝は<ruby>七時<rt>しちじ</rt></ruby>に起きようと思っています。",
      "questions": [
        {
          "id": "dk31-start-1",
          "question": "<ruby>洗濯<rt>せんたく</rt></ruby>にどのくらいかかりますか。",
          "options": [
            "一時間",
            "十五分",
            "<ruby>三十分<rt>さんじゅっぷん</rt></ruby>",
            "<ruby>四十分<rt>よんじゅっぷん</rt></ruby>"
          ],
          "correctIdx": 3,
          "explanation": "Thời gian một lần giặt là 四十分."
        },
        {
          "id": "dk31-start-2",
          "question": "なぜ<ruby>今夜<rt>こんや</rt></ruby>は洗いませんか。",
          "options": [
            "<ruby>明日<rt>あした</rt></ruby>は<ruby>無料<rt>むりょう</rt></ruby>だから",
            "<ruby>洗濯機<rt>せんたくき</rt></ruby>が壊れたから",
            "終わる前に<ruby>電気<rt>でんき</rt></ruby>が切れるから",
            "<ruby>七時<rt>しちじ</rt></ruby>までに帰れるから"
          ],
          "correctIdx": 2,
          "explanation": "Bắt đầu lúc 20 giờ 30 thì đến 21 giờ 10 mới giặt xong."
        }
      ],
      "translation": "Máy giặt ký túc xá dùng được từ bảy giờ sáng đến chín giờ tối. Giặt mất bốn mươi phút. Chín giờ sẽ ngắt điện nên phải lấy quần áo ra trước đó. Tối nay tôi định tám rưỡi mới về nên quyết định sáng mai giặt. Tôi định dậy lúc bảy giờ."
    },
    "challenge": {
      "id": "dokkai-31-plus",
      "lessonId": "bai-31",
      "title": "Đọc hiểu · Bài 31 · Nâng cao",
      "subTitle": "Dự định mở tiệm bánh nhỏ của riêng mình",
      "passage": "<ruby>来年<rt>らいねん</rt></ruby>、今働いている<ruby>会社<rt>かいしゃ</rt></ruby>を辞めて、<ruby>自分<rt>じぶん</rt></ruby>の小さなパン屋を開こうと思っています。子どものころから家でパンを焼くのが好きで、<ruby>大人<rt>おとな</rt></ruby>になったら<ruby>自分<rt>じぶん</rt></ruby>のお店を持つのが夢でした。そのために、五年前から毎月少しずつ<ruby>貯金<rt>ちょきん</rt></ruby>を続けていて、<ruby>今年<rt>ことし</rt></ruby>いっぱいで<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>資金<rt>しきん</rt></ruby>をためるつもりです。\n店を開く<ruby>場所<rt>ばしょ</rt></ruby>は、大きな駅の近くではなく、静かな<ruby>住宅街<rt>じゅうたくがい</rt></ruby>の中を探そうと思います。お店の<ruby>家賃<rt>やちん</rt></ruby>をできるだけ安くして、<ruby>近所<rt>きんじょ</rt></ruby>の人たちが毎日買いに来られる店にしたいからです。<ruby>最初<rt>さいしょ</rt></ruby>は<ruby>一人<rt>ひとり</rt></ruby>で始めるつもりなので、<ruby>無理<rt>むり</rt></ruby>のないようにパンの<ruby>種類<rt>しゅるい</rt></ruby>は十種類くらいに決めようと思います。\nそのかわり、<ruby>地元<rt>じもと</rt></ruby>の<ruby>新鮮<rt>しんせん</rt></ruby>な<ruby>野菜<rt>やさい</rt></ruby>や<ruby>果物<rt>くだもの</rt></ruby>を使った<ruby>季節<rt>きせつ</rt></ruby>のパンを毎月一つずつ作ろうと考えています。また、<ruby>会社<rt>かいしゃ</rt></ruby>を辞める前の半年間は、<ruby>週末<rt>しゅうまつ</rt></ruby>に知り合いのパン屋で<ruby>手伝<rt>てつだ</rt></ruby>いをしながらお店の<ruby>仕事<rt>しごと</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>するつもりです。<ruby>家族<rt>かぞく</rt></ruby>は<ruby>最初<rt>さいしょ</rt></ruby>「<ruby>大変<rt>たいへん</rt></ruby>な<ruby>仕事<rt>しごと</rt></ruby>だから<ruby>心配<rt>しんぱい</rt></ruby>だ」と言いましたが、私の<ruby>計画<rt>けいかく</rt></ruby>を聞いて<ruby>応援<rt>おうえん</rt></ruby>してくれています。まだやることは多いですが、<ruby>来年<rt>らいねん</rt></ruby>の秋には温かいパンの香りで店をいっぱいにしようと思います。",
      "questions": [
        {
          "id": "dk31-plus-1",
          "question": "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>仕事<rt>しごと</rt></ruby>を続けるために何を考えていますか。",
          "options": [
            "駅の近くで<ruby>家賃<rt>やちん</rt></ruby>の高い店を借りる",
            "<ruby>野菜<rt>やさい</rt></ruby>や<ruby>果物<rt>くだもの</rt></ruby>を使わない",
            "作るパンの<ruby>種類<rt>しゅるい</rt></ruby>を多くしない",
            "<ruby>週末<rt>しゅうまつ</rt></ruby>だけ店を開く"
          ],
          "correctIdx": 2,
          "explanation": "Người kể giới hạn khoảng mười loại để một người làm vừa sức, vẫn có bánh theo mùa."
        },
        {
          "id": "dk31-plus-2",
          "question": "<ruby>会社<rt>かいしゃ</rt></ruby>を辞める前にすることはどれですか。",
          "options": [
            "お金をためながら、休みの日に店の<ruby>仕事<rt>しごと</rt></ruby>を習う",
            "知り合いの店を買って<ruby>家族<rt>かぞく</rt></ruby>と働く",
            "<ruby>会社<rt>かいしゃ</rt></ruby>の近くで店を探す",
            "毎朝自分の店でパンを売る"
          ],
          "correctIdx": 0,
          "explanation": "Ghép kế hoạch tiết kiệm mỗi tháng với thời gian học việc cuối tuần trong sáu tháng trước khi nghỉ."
        },
        {
          "id": "dk31-plus-3",
          "question": "大きな駅の近くを選ばないのは、どんな店にしたいからですか。",
          "options": [
            "<ruby>旅行<rt>りょこう</rt></ruby>の<ruby>途中<rt>とちゅう</rt></ruby>で<ruby>一度<rt>いちど</rt></ruby>だけ立ち寄る店",
            "駅を<ruby>利用<rt>りよう</rt></ruby>する人だけが買える店",
            "広い<ruby>場所<rt>ばしょ</rt></ruby>で家族全員が働く店",
            "<ruby>家賃<rt>やちん</rt></ruby>をおさえて、<ruby>近所<rt>きんじょ</rt></ruby>の人が毎日通える店"
          ],
          "correctIdx": 3,
          "explanation": "Người kể muốn giảm tiền thuê và hướng tới khách trong khu dân cư mua bánh hằng ngày."
        },
        {
          "id": "dk31-plus-4",
          "question": "<ruby>毎月<rt>まいつき</rt></ruby>、どんな<ruby>工夫<rt>くふう</rt></ruby>をするつもりですか。",
          "options": [
            "知り合いと<ruby>交代<rt>こうたい</rt></ruby>で一か月ずつ働く",
            "<ruby>地元<rt>じもと</rt></ruby>の<ruby>野菜<rt>やさい</rt></ruby>や<ruby>果物<rt>くだもの</rt></ruby>で<ruby>季節<rt>きせつ</rt></ruby>のパンを一つ作る",
            "店を開く<ruby>場所<rt>ばしょ</rt></ruby>を毎月変える",
            "パンの<ruby>種類<rt>しゅるい</rt></ruby>を毎月十種類ずつ増やす"
          ],
          "correctIdx": 1,
          "explanation": "Tổng số loại bánh dự kiến khoảng mười. Mỗi tháng sẽ có một món theo mùa dùng nguyên liệu địa phương."
        },
        {
          "id": "dk31-plus-5",
          "question": "<ruby>家族<rt>かぞく</rt></ruby>の<ruby>気持<rt>きも</rt></ruby>ちはどのように変わりましたか。",
          "options": [
            "初めは<ruby>心配<rt>しんぱい</rt></ruby>していたが、話を聞いて<ruby>応援<rt>おうえん</rt></ruby>するようになった",
            "<ruby>最初<rt>さいしょ</rt></ruby>は<ruby>賛成<rt>さんせい</rt></ruby>したが、<ruby>会社<rt>かいしゃ</rt></ruby>を辞めると聞いて<ruby>反対<rt>はんたい</rt></ruby>した",
            "<ruby>計画<rt>けいかく</rt></ruby>を聞いたあともずっと<ruby>反対<rt>はんたい</rt></ruby>している",
            "<ruby>一緒<rt>いっしょ</rt></ruby>に店を開くつもりだったが、働くのをやめた"
          ],
          "correctIdx": 0,
          "explanation": "Gia đình từng lo nghề làm bánh vất vả, sau khi nghe kế hoạch thì chuyển sang ủng hộ."
        }
      ],
      "translation": "Năm sau, tôi định nghỉ việc ở công ty hiện đang làm để mở một tiệm bánh mì nhỏ của riêng mình. Từ hồi nhỏ tôi đã thích nướng bánh ở nhà, và lớn lên ước mơ của tôi là có một cửa hàng của riêng mình. Vì vậy, tôi đã tiết kiệm tiền từ năm năm trước và dự định trong hết năm nay sẽ tích đủ số vốn cần thiết. Về địa điểm mở tiệm, tôi tính tìm ở trong khu dân cư yên tĩnh chứ không phải gần nhà ga lớn. Bởi vì tôi muốn giữ tiền thuê cửa hàng rẻ hết mức có thể và biến nơi đó thành tiệm mà người dân quanh vùng có thể ghé mua mỗi ngày. Ban đầu tôi dự định làm một mình, nên để không bị quá sức tôi định chọn chỉ làm khoảng mười loại bánh. Đổi lại, tôi nghĩ mỗi tháng sẽ sáng tạo một loại bánh theo mùa dùng rau củ và trái cây tươi của địa phương. Ngoài ra, trong nửa năm trước khi nghỉ công ty, cuối tuần tôi dự định đi phụ việc ở tiệm bánh của người quen để vừa làm vừa học cách vận hành cửa hàng. Ban đầu gia đình bảo \"Công việc vất vả nên bố mẹ lo lắm\", nhưng sau khi nghe kế hoạch của tôi thì mọi người đều ủng hộ. Tuy vẫn còn nhiều việc phải làm, tôi mong đến mùa thu năm sau sẽ lấp đầy tiệm bằng hương thơm của những chiếc bánh nóng hổi."
    }
  },
  {
    "id": "dokkai-32",
    "lessonId": "bai-32",
    "title": "Bài Đọc Hiểu - Bài 32 Minna",
    "subTitle": "Bản tin dự báo thời tiết & khuyến cáo sức khỏe (Weather forecast & health advisory)",
    "description": "Đọc bản tin thời tiết và các lời khuyên về sức khỏe để trả lời câu hỏi đọc hiểu.",
    "passage": "<ruby>皆様<rt>みなさま</rt></ruby>、<ruby>今日<rt>きょう</rt></ruby>の<ruby>天気<rt>てんき</rt></ruby>と<ruby>健康<rt>けんこう</rt></ruby>についてお<ruby>知<rt>し</rt></ruby>らせします。<ruby>午前中<rt>ごぜんちゅう</rt></ruby>はよく<ruby>晴<rt>は</rt></ruby>れていい<ruby>天気<rt>てんき</rt></ruby>ですが、<ruby>午後<rt>ごご</rt></ruby>から<ruby>北<rt>きた</rt></ruby>の<ruby>方<rt>ほう</rt></ruby>から<ruby>厚<rt>あつ</rt></ruby>い<ruby>雲<rt>くも</rt></ruby>が<ruby>出<rt>で</rt></ruby>て、<ruby>夜<rt>よる</rt></ruby>には<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>るかもしれません。<ruby>風<rt>かぜ</rt></ruby>も<ruby>強<rt>つよ</rt></ruby>くなるでしょうから、<ruby>出<rt>で</rt></ruby>かける<ruby>時<rt>とき</rt></ruby>は<ruby>傘<rt>かさ</rt></ruby>を<ruby>持<rt>も</rt></ruby>って<ruby>出<rt>で</rt></ruby>かけたほうがいいです。<ruby>最近<rt>さいきん</rt></ruby>インフルエンザが<ruby>流行<rt>りゅうこう</rt></ruby>していますから、<ruby>外<rt>そと</rt></ruby>から<ruby>帰<rt>かえ</rt></ruby>ったら、すぐ<ruby>石鹸<rt>せっけん</rt></ruby>で<ruby>手<rt>て</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>ったほうがいいです。また、<ruby>暖<rt>あたた</rt></ruby>かい<ruby>服<rt>ふく</rt></ruby>を<ruby>着<rt>き</rt></ruby>て、<ruby>栄養<rt>えいよう</rt></ruby>がある<ruby>食事<rt>しょくじ</rt></ruby>をしましょう。<ruby>夜<rt>よる</rt></ruby>は<ruby>無理<rt>むり</rt></ruby>をしないで、<ruby>早<rt>はや</rt></ruby>く<ruby>寝<rt>ね</rt></ruby>たほうがいいですよ。",
    "questions": [
      {
        "id": "dk32-1",
        "question": "<ruby>夜<rt>よる</rt></ruby>の<ruby>天気<rt>てんき</rt></ruby>はどうなるかもしれませんか。",
        "options": [
          "<ruby>天気<rt>てんき</rt></ruby>がよくなるかもしれない",
          "<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>るかもしれない",
          "<ruby>雪<rt>ゆき</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>るかもしれない",
          "<ruby>太陽<rt>たいよう</rt></ruby>が<ruby>出<rt>で</rt></ruby>るかもしれない"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Đọc hiểu thông tin thời tiết trong bài]\n• Dịch nghĩa: Thời tiết buổi tối có thể sẽ thế nào? -> Có lẽ trời sẽ mưa.\n• Quy tắc & Loại trừ: Dựa vào câu 「夜には雨が降るかもしれません」 trong bài, đáp án đúng là 「雨が降るかもしれない」. Các phương án còn lại (tuyết rơi, trời đẹp hơn, mặt trời mọc) sai với văn bản."
      },
      {
        "id": "dk32-2",
        "question": "<ruby>外<rt>そと</rt></ruby>から<ruby>帰<rt>かえ</rt></ruby>ったら、どうしたほうがいいですか。",
        "options": [
          "すぐ<ruby>薬<rt>くすり</rt></ruby>を<ruby>飲<rt>の</rt></ruby>んだほうがいい",
          "すぐ<ruby>運動<rt>うんどう</rt></ruby>したほうがいい",
          "すぐ<ruby>寝<rt>ね</rt></ruby>たほうがいい",
          "すぐ<ruby>手<rt>て</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>ったほうがいい"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Đọc hiểu lời khuyên sức khỏe]\n• Dịch nghĩa: Khi từ ngoài về thì nên làm thế nào? -> Nên rửa tay ngay.\n• Quy tắc & Loại trừ: Văn bản nêu rõ 「外から帰ったら、すぐ手を洗ったほうがいいです」. Do đó 「すぐ手を洗ったほうがいい」 là đáp án chính xác. Các phương án khác không được đề cập hoặc sai lệch."
      },
      {
        "id": "dk32-3",
        "question": "<ruby>午前中<rt>ごぜんちゅう</rt></ruby>の<ruby>天気<rt>てんき</rt></ruby>は、どんな<ruby>天気<rt>てんき</rt></ruby>ですか。",
        "options": [
          "<ruby>雪<rt>ゆき</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>っています",
          "<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>っています",
          "いい<ruby>天気<rt>てんき</rt></ruby>です",
          "<ruby>風<rt>かぜ</rt></ruby>がとても<ruby>強<rt>つよ</rt></ruby>いです"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Đọc hiểu thời tiết buổi sáng]\n• Dịch nghĩa: Thời tiết buổi sáng như thế nào? -> Trời đẹp.\n• Quy tắc & Loại trừ: Văn bản ghi 「午前中はよく晴れていい天気ですが」, khớp với 「いい天気です」. Các phương án mưa, tuyết, gió mạnh sai lệch với buổi sáng."
      },
      {
        "id": "dk32-4",
        "question": "<ruby>今日<rt>きょう</rt></ruby>の<ruby>天気<rt>てんき</rt></ruby>と<ruby>健康<rt>けんこう</rt></ruby>のアドバイスについて、<ruby>本文<rt>ほんぶん</rt></ruby>と<ruby>合<rt>あ</rt></ruby>っているものはどれですか。",
        "options": [
          "<ruby>夜<rt>よる</rt></ruby>には<ruby>風<rt>かぜ</rt></ruby>が<ruby>弱<rt>よわ</rt></ruby>くなる",
          "<ruby>午前中<rt>ごぜんちゅう</rt></ruby>からずっと<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>っている",
          "インフルエンザはもう<ruby>流行<rt>りゅうこう</rt></ruby>していない",
          "<ruby>夜<rt>よる</rt></ruby>は<ruby>無理<rt>むり</rt></ruby>をしないで<ruby>早<rt>はや</rt></ruby>く<ruby>寝<rt>ね</rt></ruby>たほうがいい"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Khớp nội dung | Độ khó: Trung bình | Trọng tâm: Đánh giá toàn văn bản]\n• Dịch nghĩa: Câu nào dưới đây khớp với nội dung bài đọc? -> Buổi tối không nên làm quá sức và nên đi ngủ sớm.\n• Quy tắc & Loại trừ: Câu 「夜は無理をしないで、早く寝たほうがいいですよ」 hoàn toàn khớp với phương án đúng. Các phương án khác mâu thuẫn với nội dung văn bản."
      },
      {
        "id": "dk32-5",
        "question": "この<ruby>文章<rt>ぶんしょう</rt></ruby>の<ruby>主<rt>おも</rt></ruby>な<ruby>内容<rt>ないよう</rt></ruby>はどれですか。",
        "options": [
          "<ruby>天気<rt>てんき</rt></ruby>の<ruby>予想<rt>よそう</rt></ruby>と<ruby>健康<rt>けんこう</rt></ruby>のためのアドバイス",
          "<ruby>病院<rt>びょういん</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>のやり<ruby>方<rt>かた</rt></ruby>",
          "<ruby>旅行<rt>りょこう</rt></ruby>の<ruby>計画<rt>けいかく</rt></ruby>と<ruby>切符<rt>きっぷ</rt></ruby>の<ruby>買<rt>か</rt></ruby>い<ruby>方<rt>かた</rt></ruby>",
          "<ruby>仕事<rt>しごと</rt></ruby>の<ruby>成功<rt>せいこう</rt></ruby>のしかた"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính bài đọc | Độ khó: Trung bình | Trọng tâm: Nắm bắt chủ đề chính]\n• Dịch nghĩa: Nội dung chính của bài văn này là gì? -> Dự báo thời tiết và lời khuyên cho sức khỏe.\n• Quy tắc & Loại trừ: Bài viết nói về thời tiết (mưa, gió) và sức khỏe (cúm, ngủ sớm, rửa tay), nên đáp án 「天気の予想と健康のためのアドバイス」 là chính xác nhất. Các ý về du lịch, bệnh viện, công việc là sai."
      }
    ],
    "translation": "Kính thưa quý vị, tôi xin thông báo về thời tiết và sức khỏe hôm nay. Buổi sáng trời nắng đẹp, nhưng từ chiều mây dày xuất hiện từ phía bắc và đêm có lẽ trời sẽ mưa. Gió cũng sẽ mạnh lên nên khi ra ngoài các bạn nên mang theo ô. Dạo gần đây cúm đang lây lan nên khi từ ngoài về, các bạn nên rửa tay ngay bằng xà phòng. Ngoài ra, hãy mặc quần áo ấm và ăn bữa ăn đầy đủ dinh dưỡng. Buổi tối không nên làm việc quá sức mà nên đi ngủ sớm nhé.",
    "intro": {
      "id": "dokkai-32-start",
      "lessonId": "bai-32",
      "title": "Đọc hiểu · Bài 32 · Cơ bản",
      "subTitle": "Giày đi bộ",
      "passage": "新しい靴で山に行ったとき、<ruby>途中<rt>とちゅう</rt></ruby>で足が痛くなりました。店で大きさを確かめたので<ruby>安心<rt>あんしん</rt></ruby>していたのです。次の<ruby>旅行<rt>りょこう</rt></ruby>の前には、<ruby>一週間<rt>いっしゅうかん</rt></ruby>ぐらい<ruby>近所<rt>きんじょ</rt></ruby>を歩いて、足に合うかどうか調べておくつもりです。<ruby>友達<rt>ともだち</rt></ruby>にも、少し歩いてみたほうがいいと言われました。",
      "questions": [
        {
          "id": "dk32-start-1",
          "question": "どこで足が痛くなりましたか。",
          "options": [
            "靴の店の中",
            "家の庭",
            "駅のホーム",
            "山へ行ったときの道の<ruby>途中<rt>とちゅう</rt></ruby>"
          ],
          "correctIdx": 3,
          "explanation": "Người kể đau chân giữa đường khi đi núi."
        },
        {
          "id": "dk32-start-2",
          "question": "次はどうしますか。",
          "options": [
            "<ruby>旅行前<rt>りょこうまえ</rt></ruby>に<ruby>何度<rt>なんど</rt></ruby>か履いてみる",
            "山まで車で行く",
            "<ruby>旅行<rt>りょこう</rt></ruby>の後で靴を買う",
            "店でだけ履いてみる"
          ],
          "correctIdx": 0,
          "explanation": "Đi thử quanh nhà trước chuyến đi."
        }
      ],
      "translation": "Lần mang giày mới đi núi, tôi bị đau chân giữa đường. Tôi cứ yên tâm vì đã kiểm tra cỡ ở tiệm. Trước chuyến tới tôi định đi quanh nhà khoảng một tuần để xem giày có vừa chân không. Bạn tôi cũng khuyên nên đi thử một chút."
    },
    "challenge": {
      "id": "dokkai-32-plus",
      "lessonId": "bai-32",
      "title": "Đọc hiểu · Bài 32 · Nâng cao",
      "subTitle": "Lời khuyên chăm sóc sức khỏe mùa đông",
      "passage": "ここ<ruby>一週間<rt>いっしゅうかん</rt></ruby>ほど、朝起きても体がだるく、のども少し痛い日が続いています。<ruby>昨日<rt>きのう</rt></ruby>、<ruby>看護師<rt>かんごし</rt></ruby>をしている姉に<ruby>電話<rt>でんわ</rt></ruby>で話すと、「軽い<ruby>風邪<rt>かぜ</rt></ruby>をひいたのかもしれないよ」と言われました。また、最近残業が続いて寝るのが遅いため、疲れがたまっているのかもしれないとも言われました。\n姉は「薬を飲む前に、まず<ruby>生活<rt>せいかつ</rt></ruby>を見直したほうがいいよ」とアドバイスをしてくれました。<ruby>具体的<rt>ぐたいてき</rt></ruby>には、<ruby>今週<rt>こんしゅう</rt></ruby>は<ruby>無理<rt>むり</rt></ruby>に<ruby>残業<rt>ざんぎょう</rt></ruby>をしないで、毎日七時間は寝たほうがいいそうです。さらに「夜遅くに冷たい飲み物を飲んだり、おふろに入らずに寝たりしないほうがいい」と<ruby>注意<rt>ちゅうい</rt></ruby>されました。\n<ruby>部屋<rt>へや</rt></ruby>の<ruby>空気<rt>くうき</rt></ruby>が乾いていると朝起きたときのどが痛くなりやすいので、濡れたタオルを掛けておくといいかもしれません。<ruby>今週末<rt>こんしゅうまつ</rt></ruby>に<ruby>友達<rt>ともだち</rt></ruby>と<ruby>旅行<rt>りょこう</rt></ruby>に行く<ruby>約束<rt>やくそく</rt></ruby>をしているのですが、このままでは行けなくなるかもしれません。<ruby>今日<rt>きょう</rt></ruby>は<ruby>会社<rt>かいしゃ</rt></ruby>からまっすぐ帰り、温かいスープを食べて早く休んだほうがいいと思いました。<ruby>明日<rt>あした</rt></ruby>になって熱が出たり痛みが強くなったりしたら、<ruby>病院<rt>びょういん</rt></ruby>へ行ったほうがよさそうです。",
      "questions": [
        {
          "id": "dk32-plus-1",
          "question": "姉のアドバイスによると、「私」は<ruby>今夜<rt>こんや</rt></ruby>どんなことに気をつけたほうがいいですか。",
          "options": [
            "のどが痛いときは、冷たい飲み物をたくさん飲んで体を冷やすこと",
            "まず薬をすぐ飲んでから、夜遅くまで<ruby>残業<rt>ざんぎょう</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>を終わらせること",
            "<ruby>部屋<rt>へや</rt></ruby>の<ruby>空気<rt>くうき</rt></ruby>が乾くように、濡れたタオルは外に干しておくこと",
            "<ruby>無理<rt>むり</rt></ruby>に<ruby>残業<rt>ざんぎょう</rt></ruby>をせず、おふろに入って七時間は寝ること"
          ],
          "correctIdx": 3,
          "explanation": "Theo lời chị gái trong bài, người kể nên tránh làm thêm quá sức, tắm trước khi ngủ và ngủ ít nhất bảy tiếng."
        },
        {
          "id": "dk32-plus-2",
          "question": "この<ruby>文章<rt>ぶんしょう</rt></ruby>から分かることとして、正しいのはどれですか。",
          "options": [
            "<ruby>一週間<rt>いっしゅうかん</rt></ruby>ほど前から毎日七時間寝ているのに、体がだるいままだった",
            "<ruby>看護師<rt>かんごし</rt></ruby>の姉が今日家に来て、温かいスープを作ってくれる<ruby>予定<rt>よてい</rt></ruby>だ",
            "もうすでに高い熱が出ているため、<ruby>今週末<rt>こんしゅうまつ</rt></ruby>の<ruby>旅行<rt>りょこう</rt></ruby>は<ruby>中止<rt>ちゅうし</rt></ruby>にした",
            "<ruby>明日<rt>あした</rt></ruby>になって熱が出たら、<ruby>病院<rt>びょういん</rt></ruby>に行こうと考えている"
          ],
          "correctIdx": 3,
          "explanation": "Chuyến đi cuối tuần vẫn chưa bị hủy. Người kể cân nhắc đi khám nếu hôm sau sốt hoặc đau hơn."
        },
        {
          "id": "dk32-plus-3",
          "question": "姉は、かぜのほかにどんな<ruby>原因<rt>げんいん</rt></ruby>を考えましたか。",
          "options": [
            "毎朝冷たいスープを飲んだこと",
            "<ruby>残業<rt>ざんぎょう</rt></ruby>で寝るのが遅くなり、疲れがたまったこと",
            "休みの日に長く寝すぎたこと",
            "<ruby>旅行中<rt>りょこうちゅう</rt></ruby>に歩きすぎたこと"
          ],
          "correctIdx": 1,
          "explanation": "Ngoài khả năng bị cảm nhẹ, chị còn nghĩ đến việc làm thêm liên tục dẫn đến ngủ muộn và mệt mỏi."
        },
        {
          "id": "dk32-plus-4",
          "question": "<ruby>部屋<rt>へや</rt></ruby>に濡れたタオルを掛けるのは何のためですか。",
          "options": [
            "夜に<ruby>部屋<rt>へや</rt></ruby>をもっと冷たくするため",
            "朝すぐに顔をふくため",
            "<ruby>部屋<rt>へや</rt></ruby>の<ruby>空気<rt>くうき</rt></ruby>が乾きすぎないようにするため",
            "<ruby>旅行<rt>りょこう</rt></ruby>に持っていく物を乾かすため"
          ],
          "correctIdx": 2,
          "explanation": "Theo đoạn văn, không khí trong phòng khô dễ làm người kể đau họng khi thức dậy."
        },
        {
          "id": "dk32-plus-5",
          "question": "このまま体の<ruby>調子<rt>ちょうし</rt></ruby>がよくならないと、何ができなくなるかもしれませんか。",
          "options": [
            "<ruby>今夜<rt>こんや</rt></ruby>、<ruby>会社<rt>かいしゃ</rt></ruby>から直接帰ること",
            "<ruby>今日<rt>きょう</rt></ruby>、家でスープを食べること",
            "<ruby>昨日<rt>きのう</rt></ruby>、姉に<ruby>電話<rt>でんわ</rt></ruby>すること",
            "<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>友達<rt>ともだち</rt></ruby>と<ruby>旅行<rt>りょこう</rt></ruby>すること"
          ],
          "correctIdx": 3,
          "explanation": "Cuối tuần đã có hẹn đi chơi với bạn. Người kể lo rằng nếu cứ mệt thế này thì có thể không đi được."
        }
      ],
      "translation": "Khoảng một tuần nay, sáng dậy tôi cứ thấy người uể oải và cổ họng cũng hơi đau kéo dài. Hôm qua khi gọi điện kể với chị gái đang làm y tá, tôi được chị bảo rằng: \"Có lẽ em bị cảm nhẹ rồi đấy\". Chị cũng nói thêm vì dạo này tôi làm thêm giờ liên tục và ngủ muộn nên có lẽ mệt mỏi đang tích tụ lại. Chị khuyên tôi: \"Trước khi uống thuốc, trước hết em nên xem lại sinh hoạt đi\". Cụ thể, nghe nói tuần này tôi không nên cố làm thêm giờ mà nên ngủ đủ bảy tiếng mỗi ngày. Hơn nữa chị còn dặn: \"Buổi tối muộn không nên uống đồ lạnh hoặc đi ngủ mà chưa tắm\". Khi không khí trong phòng khô thì sáng dậy cổ họng dễ bị đau, nên có lẽ treo sẵn một chiếc khăn ướt cũng tốt. Cuối tuần này tôi có hẹn đi du lịch cùng bạn bè, nhưng cứ thế này thì có lẽ sẽ không đi được mất. Tôi nghĩ hôm nay mình nên từ công ty về thẳng nhà, ăn bát súp nóng rồi nghỉ ngơi sớm. Nếu sang ngày mai mà bị sốt hoặc đau nặng hơn thì có lẽ tôi nên đi bệnh viện."
    }
  },
  {
    "id": "dokkai-33",
    "lessonId": "bai-33",
    "title": "Bài Đọc Hiểu - Bài 33 Minna",
    "subTitle": "Biển cảnh báo an toàn công trường / quy định phòng thí nghiệm (Safety & prohibition signage)",
    "description": "Đọc hiểu các quy định an toàn tại công trường và phòng thí nghiệm để nắm bắt các mệnh lệnh và cấm chỉ.",
    "passage": "ここは <ruby>実験室<rt>じっけんしつ</rt></ruby>です。この <ruby>部屋<rt>へや</rt></ruby>には <ruby>大切<rt>たいせつ</rt></ruby>な <ruby>規則<rt>きそく</rt></ruby>が あります。<ruby>皆<rt>みな</rt></ruby>さん、かならず <ruby>守<rt>まも</rt></ruby>って ください。<ruby>第一<rt>だいいち</rt></ruby>に、<ruby>先生<rt>せんせい</rt></ruby>は <ruby>実験<rt>じっけん</rt></ruby>の <ruby>時<rt>とき</rt></ruby>は <ruby>騒<rt>さわ</rt></ruby>ぐなと <ruby>言<rt>い</rt></ruby>っていました。とても <ruby>危<rt>あぶ</rt></ruby>ないからです。<ruby>第二<rt>だいに</rt></ruby>に、<ruby>機械<rt>きかい</rt></ruby>を <ruby>使<rt>つか</rt></ruby>う <ruby>時<rt>とき</rt></ruby>は よく <ruby>注意<rt>ちゅうい</rt></ruby>して ください。<ruby>壁<rt>かべ</rt></ruby>の <ruby>貼<rt>は</rt></ruby>り<ruby>紙<rt>がみ</rt></ruby>に、<ruby>使用中<rt>しようちゅう</rt></ruby>の <ruby>機械<rt>きかい</rt></ruby>には <ruby>触<rt>さわ</rt></ruby>るなと <ruby>書<rt>か</rt></ruby>いて あります。<ruby>第三<rt>だいさん</rt></ruby>に、<ruby>非常口<rt>ひじょうぐち</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に <ruby>荷物<rt>にもつ</rt></ruby>を <ruby>置<rt>お</rt></ruby>くのは <ruby>禁止<rt>きんし</rt></ruby>です。<ruby>火事<rt>かじ</rt></ruby>の <ruby>時<rt>とき</rt></ruby>に みんなが ここから <ruby>外<rt>そと</rt></ruby>へ <ruby>逃<rt>に</rt></ruby>げますから、<ruby>何<rt>なに</rt></ruby>も <ruby>置<rt>お</rt></ruby>かないで ください。<ruby>何<rt>なに</rt></ruby>か あったら、<ruby>先生<rt>せんせい</rt></ruby>に <ruby>伝<rt>つた</rt></ruby>えて いただけませんか。この <ruby>規則<rt>きそく</rt></ruby>を <ruby>守<rt>まも</rt></ruby>って、<ruby>安全<rt>あんぜん</rt></ruby>に <ruby>実験<rt>じっけん</rt></ruby>を してください。",
    "questions": [
      {
        "id": "dk33-1",
        "question": "<ruby>実験<rt>じっけん</rt></ruby>の <ruby>時<rt>とき</rt></ruby>、どうして <ruby>騒<rt>さわ</rt></ruby>いでは いけませんか。",
        "options": [
          "<ruby>規則<rt>きそく</rt></ruby>が ないからです",
          "とても <ruby>危<rt>あぶ</rt></ruby>ないからです",
          "<ruby>先生<rt>せんせい</rt></ruby>が <ruby>怒<rt>おこ</rt></ruby>るからです",
          "<ruby>機械<rt>きかい</rt></ruby>が <ruby>壊<rt>こわ</rt></ruby>れるからです"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Tìm thông tin trong bài]\n• Dịch nghĩa: Tại sao khi làm thí nghiệm không được làm ồn?\n• Quy tắc & Loại trừ: Bài viết ghi rõ 「とても危ないからです」."
      },
      {
        "id": "dk33-2",
        "question": "<ruby>使用中<rt>しようちゅう</rt></ruby>の <ruby>機械<rt>きかい</rt></ruby>に ついて、<ruby>何<rt>なん</rt></ruby>と <ruby>書<rt>か</rt></ruby>いて ありますか。",
        "options": [
          "<ruby>触<rt>さわ</rt></ruby>るなと <ruby>書<rt>か</rt></ruby>いて あります",
          "<ruby>守<rt>まも</rt></ruby>れと <ruby>書<rt>か</rt></ruby>いて あります",
          "<ruby>注意<rt>ちゅうい</rt></ruby>しろと <ruby>書<rt>か</rt></ruby>いて あります",
          "<ruby>使<rt>つか</rt></ruby>うなと <ruby>書<rt>か</rt></ruby>いて あります"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Trung bình | Trọng tâm: Trích dẫn]\n• Dịch nghĩa: Về máy móc đang sử dụng, có viết gì?\n• Quy tắc & Loại trừ: Bài viết ghi 「使用中の機械には触るなと書いてあります」."
      },
      {
        "id": "dk33-3",
        "question": "<ruby>非常口<rt>ひじょうぐち</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に <ruby>何<rt>なん</rt></ruby>を しては いけませんか。",
        "options": [
          "<ruby>触<rt>さわ</rt></ruby>っては いけません",
          "<ruby>機械<rt>きかい</rt></ruby>を <ruby>使<rt>つか</rt></ruby>っては いけません",
          "<ruby>騒<rt>さわ</rt></ruby>いでは いけません",
          "<ruby>荷物<rt>にもつ</rt></ruby>を <ruby>置<rt>お</rt></ruby>いては いけません"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Cấm chỉ]\n• Dịch nghĩa: Không được làm gì trước cửa thoát hiểm?\n• Quy tắc & Loại trừ: Bài viết ghi 「非常口の前に荷物を置くのは禁止です」."
      },
      {
        "id": "dk33-4",
        "question": "<ruby>実験室<rt>じっけんしつ</rt></ruby>の <ruby>規則<rt>きそく</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>先生<rt>せんせい</rt></ruby>に <ruby>伝<rt>つた</rt></ruby>えては いけません",
          "<ruby>騒<rt>さわ</rt></ruby>いでも いいです",
          "<ruby>実験室<rt>じっけんしつ</rt></ruby>には <ruby>規則<rt>きそく</rt></ruby>が あります",
          "<ruby>機械<rt>きかい</rt></ruby>は <ruby>触<rt>さわ</rt></ruby>っても いいです"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Hiểu nội dung]\n• Dịch nghĩa: Câu nào đúng với nội dung bài?\n• Quy tắc & Loại trừ: 「実験室には規則があります」 là câu đúng ngay đầu bài."
      },
      {
        "id": "dk33-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>を <ruby>読<rt>よ</rt></ruby>んだ <ruby>人<rt>ひと</rt></ruby>は、<ruby>何<rt>なに</rt></ruby>か あったら どう しますか。",
        "options": [
          "<ruby>先生<rt>せんせい</rt></ruby>に <ruby>伝<rt>つた</rt></ruby>えます",
          "<ruby>荷物<rt>にもつ</rt></ruby>を <ruby>置<rt>お</rt></ruby>きます",
          "<ruby>騒<rt>さわ</rt></ruby>ぎます",
          "<ruby>機械<rt>きかい</rt></ruby>を <ruby>使<rt>つか</rt></ruby>います"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Hành động | Độ khó: Trung bình | Trọng tâm: Xử lý tình huống]\n• Dịch nghĩa: Nếu có chuyện gì thì làm thế nào?\n• Quy tắc & Loại trừ: Bài viết ghi 「何かあったら、先生に伝えていただけませんか」."
      }
    ],
    "translation": "Đây là phòng thí nghiệm. Trong phòng này có các quy tắc quan trọng. Mọi người nhất định hãy tuân thủ nhé. Thứ nhất, thầy giáo đã nói rằng khi làm thí nghiệm đừng làm ồn. Vì nó rất nguy hiểm. Thứ hai, khi sử dụng máy móc hãy chú ý kỹ. Trên tờ giấy dán tường có viết là đừng chạm vào máy đang sử dụng. Thứ ba, cấm đặt hành lý trước cửa thoát hiểm. Vì khi có hỏa hoạn mọi người sẽ chạy thoát ra ngoài từ đây nên xin đừng đặt gì cả. Nếu có chuyện gì, làm ơn hãy nhắn lại giúp tôi cho giáo viên. Hãy tuân thủ các quy tắc này và làm thí nghiệm an toàn nhé.",
    "intro": {
      "id": "dokkai-33-start",
      "lessonId": "bai-33",
      "title": "Đọc hiểu · Bài 33 · Cơ bản",
      "subTitle": "Buổi hòa nhạc",
      "passage": "<ruby>会場<rt>かいじょう</rt></ruby>での<ruby>写真<rt>しゃしん</rt></ruby>は、<ruby>演奏<rt>えんそう</rt></ruby>が始まる前と、<ruby>全部<rt>ぜんぶ</rt></ruby>の曲が終わってからだけ撮れます。休み<ruby>時間<rt>じかん</rt></ruby>にも<ruby>楽器<rt>がっき</rt></ruby>を<ruby>準備<rt>じゅんび</rt></ruby>している人がいますので、カメラは使わないでください。音を録ることは一日中禁止です。<ruby>入口<rt>いりぐち</rt></ruby>に「<ruby>録音禁止<rt>ろくおんきんし</rt></ruby>」と書いてあります。",
      "questions": [
        {
          "id": "dk33-start-1",
          "question": "「<ruby>録音禁止<rt>ろくおんきんし</rt></ruby>」はどういう<ruby>意味<rt>いみ</rt></ruby>ですか。",
          "options": [
            "<ruby>音楽<rt>おんがく</rt></ruby>を聞かないでください",
            "<ruby>楽器<rt>がっき</rt></ruby>を置いてください",
            "音を録ってはいけません",
            "<ruby>写真<rt>しゃしん</rt></ruby>を撮ってください"
          ],
          "correctIdx": 2,
          "explanation": "禁止 nghĩa là cấm, 録音 là ghi âm."
        },
        {
          "id": "dk33-start-2",
          "question": "何をしてもいいですか。",
          "options": [
            "<ruby>開演前<rt>かいえんまえ</rt></ruby>に音を録る",
            "<ruby>最初<rt>さいしょ</rt></ruby>の曲を録る",
            "<ruby>最後<rt>さいご</rt></ruby>の曲の後で<ruby>写真<rt>しゃしん</rt></ruby>を撮る",
            "休みに<ruby>写真<rt>しゃしん</rt></ruby>を撮る"
          ],
          "correctIdx": 2,
          "explanation": "Chỉ chụp trước hoặc sau toàn bộ buổi diễn."
        }
      ],
      "translation": "Ở hội trường chỉ được chụp hình trước khi biểu diễn và sau khi tất cả các bản nhạc kết thúc. Giờ nghỉ vẫn có người chuẩn bị nhạc cụ nên xin đừng dùng máy ảnh. Cấm ghi âm cả ngày. Cửa vào có ghi “Cấm ghi âm”."
    },
    "challenge": {
      "id": "dokkai-33-plus",
      "lessonId": "bai-33",
      "title": "Đọc hiểu · Bài 33 · Nâng cao",
      "subTitle": "Nội quy an toàn tại khu cắm trại",
      "passage": "<ruby>来週<rt>らいしゅう</rt></ruby>、<ruby>大学<rt>だいがく</rt></ruby>の友だち<ruby>五人<rt>ごにん</rt></ruby>で山のキャンプ場へ行くので、<ruby>昨日<rt>きのう</rt></ruby>キャンプ場のホームページの<ruby>案内<rt>あんない</rt></ruby>を読みました。そこには、<ruby>安全<rt>あんぜん</rt></ruby>に楽しむための<ruby>大切<rt>たいせつ</rt></ruby>なルールや<ruby>看板<rt>かんばん</rt></ruby>の<ruby>意味<rt>いみ</rt></ruby>が詳しく書いてありました。特に<ruby>漢字<rt>かんじ</rt></ruby>の<ruby>看板<rt>かんばん</rt></ruby>が多いので、<ruby>留学生<rt>りゅうがくせい</rt></ruby>の友だちにも分かりやすいように<ruby>今日<rt>きょう</rt></ruby>メッセージで伝えることにしました。\nまず、川の近くの「<ruby>立入禁止<rt>たちいりきんし</rt></ruby>」という<ruby>看板<rt>かんばん</rt></ruby>は、危ないから「ここに入るな」という<ruby>意味<rt>いみ</rt></ruby>です。また、森の中の「<ruby>火気厳禁<rt>かきげんきん</rt></ruby>」は、「火を使うな」という<ruby>意味<rt>いみ</rt></ruby>で、決められた<ruby>場所<rt>ばしょ</rt></ruby>の外では<ruby>料理<rt>りょうり</rt></ruby>ができません。さらに「<ruby>自然<rt>しぜん</rt></ruby>を守れ」や「ごみは必ず持ち帰れ」と強く書いてあり、<ruby>動物<rt>どうぶつ</rt></ruby>に食べ物をあげるなという<ruby>注意<rt>ちゅうい</rt></ruby>もありました。\n夜十時を過ぎたら「静かにしろ」という決まりもあり、大きな声を出したり<ruby>音楽<rt>おんがく</rt></ruby>を鳴らしたりしてはいけません。あと、<ruby>看板<rt>かんばん</rt></ruby>の「<ruby>消灯<rt>しょうとう</rt></ruby>」は「二十二時に明かりを消せ」という<ruby>意味<rt>いみ</rt></ruby>だと教えました。友だちからは「<ruby>漢字<rt>かんじ</rt></ruby>の<ruby>意味<rt>いみ</rt></ruby>がよく分かって助かったよ。ルールを忘れるな、だね」と<ruby>返事<rt>へんじ</rt></ruby>が来ました。みんなできまりを守って、楽しい<ruby>旅行<rt>りょこう</rt></ruby>にしたいです。",
      "questions": [
        {
          "id": "dk33-plus-1",
          "question": "「私」が今日友だちにメッセージを送ったのはどうしてですか。",
          "options": [
            "<ruby>留学生<rt>りゅうがくせい</rt></ruby>の友だちが<ruby>看板<rt>かんばん</rt></ruby>の<ruby>漢字<rt>かんじ</rt></ruby>の<ruby>意味<rt>いみ</rt></ruby>やルールを<ruby>間違<rt>まちが</rt></ruby>えないようにするため",
            "キャンプ場のホームページを友だちに代わりに読んでもらうため",
            "<ruby>動物<rt>どうぶつ</rt></ruby>にあげる食べ物や<ruby>料理<rt>りょうり</rt></ruby>の<ruby>道具<rt>どうぐ</rt></ruby>を友だちに持ってきてもらうため",
            "<ruby>来週<rt>らいしゅう</rt></ruby>のキャンプを<ruby>中止<rt>ちゅうし</rt></ruby>して、別の<ruby>場所<rt>ばしょ</rt></ruby>へ行くことを知らせるため"
          ],
          "correctIdx": 0,
          "explanation": "Khu cắm trại có nhiều biển chữ Hán nên tác giả đọc trước trang web rồi nhắn giải thích rõ ý nghĩa biển báo và nội quy để các bạn du học sinh không hiểu nhầm."
        },
        {
          "id": "dk33-plus-2",
          "question": "このキャンプ場で許されていることはどれですか。",
          "options": [
            "決められた<ruby>場所<rt>ばしょ</rt></ruby>を使って、夜十時前に<ruby>料理<rt>りょうり</rt></ruby>を作ること",
            "川の近くにある「<ruby>立入禁止<rt>たちいりきんし</rt></ruby>」の<ruby>場所<rt>ばしょ</rt></ruby>へ入って<ruby>写真<rt>しゃしん</rt></ruby>を撮ること",
            "夜十時を過ぎてから、みんなで大きな声で歌ったり<ruby>音楽<rt>おんがく</rt></ruby>を流したりすること",
            "残った食べ物をごみ箱に捨てたり、森の<ruby>動物<rt>どうぶつ</rt></ruby>にあげたりすること"
          ],
          "correctIdx": 0,
          "explanation": "Biển cấm lửa chỉ cấm dùng lửa ngoài khu vực quy định nên trong khu vực cho phép trước 22h vẫn nấu nướng được. Các hành vi kia đều bị cấm."
        },
        {
          "id": "dk33-plus-3",
          "question": "川の近くにある<ruby>看板<rt>かんばん</rt></ruby>を見たら、どうしなければなりませんか。",
          "options": [
            "その<ruby>場所<rt>ばしょ</rt></ruby>でだけ火を使う",
            "その先へ入ってはいけない",
            "夜十時までなら中に入ってもいい",
            "川の近くにごみを集める"
          ],
          "correctIdx": 1,
          "explanation": "立入禁止 nghĩa là cấm vào. Quy định này không phụ thuộc giờ tắt đèn."
        },
        {
          "id": "dk33-plus-4",
          "question": "夜十時になりました。二つの決まりを守るにはどうしますか。",
          "options": [
            "外へ出て<ruby>音楽<rt>おんがく</rt></ruby>を鳴らす",
            "<ruby>音楽<rt>おんがく</rt></ruby>を止めて明かりは朝までつける",
            "明かりを消して静かにする",
            "明かりを消して大きな声で歌う"
          ],
          "correctIdx": 2,
          "explanation": "Cùng lúc phải hiểu 消灯 là tắt đèn và 静かにしろ là giữ yên lặng."
        },
        {
          "id": "dk33-plus-5",
          "question": "食べ物が残り、ごみも出ました。どの<ruby>行動<rt>こうどう</rt></ruby>が正しいですか。",
          "options": [
            "<ruby>動物<rt>どうぶつ</rt></ruby>に食べ物をやらず、ごみを持って帰る",
            "<ruby>動物<rt>どうぶつ</rt></ruby>に食べ物をやり、ごみだけ持ち帰る",
            "食べ物もごみも森に置いて帰る",
            "川のそばにごみを置き、<ruby>動物<rt>どうぶつ</rt></ruby>に食べ物をやる"
          ],
          "correctIdx": 0,
          "explanation": "Bài nêu cả hai điều là không cho động vật ăn và phải mang rác về."
        }
      ],
      "translation": "Tuần sau, tôi sẽ cùng năm người bạn đại học đi khu cắm trại trên núi, nên hôm qua tôi đã đọc hướng dẫn trên trang web của khu cắm trại. Ở đó có viết chi tiết các nội quy quan trọng để vui chơi an toàn và ý nghĩa của những tấm biển chỉ dẫn. Vì ở đó có nhiều biển chữ Hán, hôm nay tôi quyết định nhắn tin truyền đạt lại cho các bạn du học sinh để mọi người dễ hiểu. Trước hết, biển \"Cấm vào\" (Tachiiri Kinshi) ở gần sông có nghĩa là \"Không được vào đây\" vì nguy hiểm. Ngoài ra, biển \"Nghiêm cấm lửa\" (Kaki Genkin) trong rừng có nghĩa là \"Không được dùng lửa\", ngoài khu vực quy định thì không thể nấu nướng. Thêm nữa, trên trang còn nhấn mạnh \"Hãy bảo vệ thiên nhiên\" và \"Nhất định phải mang rác về\", cùng lưu ý không được cho động vật ăn. Sau 10 giờ tối còn có quy định \"Hãy giữ yên lặng\", không được nói to hay bật nhạc. Cuối cùng, tôi giải thích rằng biển \"Tắt đèn\" (Shoto) có nghĩa là \"Phải tắt đèn lúc 22 giờ\". Các bạn nhắn lại cho tôi rằng: \"Nhờ cậu mà bọn mình hiểu rõ nghĩa chữ Hán rồi, đúng là không được quên nội quy nhỉ\". Cả nhóm muốn cùng nhau giữ đúng quy định để có một chuyến đi thật vui."
    }
  },
  {
    "id": "dokkai-34",
    "lessonId": "bai-34",
    "title": "Bài Đọc Hiểu - Bài 34 Minna",
    "subTitle": "Hướng dẫn sử dụng thiết bị gia dụng / nấu ăn theo bước (Appliance / recipe instructions)",
    "description": "Đọc đoạn văn hướng dẫn cách nấu món ăn Nhật Bản và thao tác thiết bị theo đúng các bước trình tự và chỉ dẫn.",
    "passage": "<ruby>料理<rt>りょうり</rt></ruby>を <ruby>作<rt>つく</rt></ruby>る <ruby>前<rt>まえ</rt></ruby>に、<ruby>必<rt>かなら</rt></ruby>ず<ruby>説明書<rt>せつめいしょ</rt></ruby>を <ruby>読<rt>よ</rt></ruby>んでください。<ruby>材料<rt>ざいりょう</rt></ruby>を<ruby>準備<rt>じゅんび</rt></ruby>したあとで、<ruby>鍋<rt>なべ</rt></ruby>に <ruby>水<rt>みず</rt></ruby>を <ruby>入<rt>い</rt></ruby>れます。<ruby>次<rt>つぎ</rt></ruby>に、<ruby>野菜<rt>やさい</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>ってから、きれいに<ruby>切<rt>き</rt></ruby>ります。ピーマンは<ruby>細<rt>ほそ</rt></ruby>く<ruby>切<rt>き</rt></ruby>ってください。ニンジンは<ruby>図<rt>ず</rt></ruby>の<ruby>通<rt>とお</rt></ruby>りに<ruby>切<rt>き</rt></ruby>ります。<ruby>調味料<rt>ちょうみりょう</rt></ruby>を<ruby>分量<rt>ぶんりょう</rt></ruby>の<ruby>通<rt>とお</rt></ruby>りに<ruby>入<rt>い</rt></ruby>れたあとで、<ruby>火<rt>ひ</rt></ruby>にかけてください。２０<ruby>分<rt>ぷん</rt></ruby>ぐらい<ruby>煮<rt>に</rt></ruby>てから、<ruby>一度<rt>いちど</rt></ruby> <ruby>味<rt>あじ</rt></ruby>を <ruby>見<rt>み</rt></ruby>ます。<ruby>味<rt>あじ</rt></ruby>を<ruby>見<rt>み</rt></ruby>ないで<ruby>料理<rt>りょうり</rt></ruby>をすると、<ruby>失敗<rt>しっぱい</rt></ruby>しますから、<ruby>気<rt>き</rt></ruby>をつけてください。もし <ruby>薄<rt>うす</rt></ruby>いときは、<ruby>醤油<rt>しょうゆ</rt></ruby>や <ruby>塩<rt>しお</rt></ruby>を <ruby>少<rt>すこ</rt></ruby>し <ruby>足<rt>た</rt></ruby>したほうが いいです。<ruby>最後<rt>さいご</rt></ruby>に、お<ruby>皿<rt>さら</rt></ruby>にのせて<ruby>完成<rt>かんせい</rt></ruby>です。",
    "questions": [
      {
        "id": "dk34-1",
        "question": "<ruby>料理<rt>りょうり</rt></ruby>を <ruby>作<rt>つく</rt></ruby>る <ruby>前<rt>まえ</rt></ruby>に、まず <ruby>何<rt>なん</rt></ruby>を <ruby>読<rt>よ</rt></ruby>まなければなりませんか。",
        "options": [
          "<ruby>新聞<rt>しんぶん</rt></ruby>",
          "<ruby>地図<rt>ちず</rt></ruby>",
          "<ruby>説明書<rt>せつめいしょ</rt></ruby>",
          "<ruby>雑誌<rt>ざっし</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Đọc hiểu thông tin trực tiếp]\n• Dịch nghĩa: Trước khi nấu ăn, trước tiên phải đọc cái gì?\n• Quy tắc & Loại trừ: Dựa vào câu đầu tiên trong bài 「料理を作る前に、必ず説明書を読んでください」, đáp án đúng là 「説明書」. Các phương án 「新聞」, 「地図」 và 「雑誌」 không được đề cập đến trong ngữ cảnh này."
      },
      {
        "id": "dk34-2",
        "question": "ニンジンは どのように <ruby>切<rt>き</rt></ruby>りますか。",
        "options": [
          "<ruby>切<rt>き</rt></ruby>らないで<ruby>入<rt>い</rt></ruby>れます",
          "<ruby>図<rt>ず</rt></ruby>の<ruby>通<rt>とお</rt></ruby>りに<ruby>切<rt>き</rt></ruby>ります",
          "<ruby>大<rt>おお</rt></ruby>きく<ruby>切<rt>き</rt></ruby>ります",
          "<ruby>細<rt>ほそ</rt></ruby>く<ruby>切<rt>き</rt></ruby>ります"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Trung bình | Trọng tâm: Đối chiếu thông tin chi tiết]\n• Dịch nghĩa: Cắt cà rốt như thế nào?\n• Quy tắc & Loại trừ: Đoạn văn viết 「ニンジンは図の通りに切ります」, do đó chọn 「図の通りに切ります」. Phương án 「細く切ります」 dùng cho ớt chuông (ピーマン), còn 「切らないで入れます」 và 「大きく切ります」 sai lệch với văn bản."
      },
      {
        "id": "dk34-3",
        "question": "<ruby>料理<rt>りょうり</rt></ruby>で <ruby>失敗<rt>しっぱい</rt></ruby>しないときは、どんなことに <ruby>気<rt>き</rt></ruby>をつけなければなりませんか。",
        "options": [
          "<ruby>味<rt>あじ</rt></ruby>を<ruby>見<rt>み</rt></ruby>ます",
          "<ruby>水<rt>みず</rt></ruby>を<ruby>入<rt>い</rt></ruby>れません",
          "<ruby>味<rt>あじ</rt></ruby>を<ruby>見<rt>み</rt></ruby>ないで<ruby>料理<rt>りょうり</rt></ruby>します",
          "<ruby>火<rt>ひ</rt></ruby>にかけません"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Bẫy phủ định | Độ khó: Trung bình | Trọng tâm: Hiểu rõ cấu trúc phủ định và lời khuyên]\n• Dịch nghĩa: Khi muốn không thất bại trong nấu ăn, phải chú ý điều gì?\n• Quy tắc & Loại trừ: Văn bản nêu rõ 「味を見ないで料理をすると、失敗しますから、気をつけてください」 (Nếu nấu mà không nếm thử vị sẽ thất bại). Do đó, phải nếm thử vị 「味を見ます」. Các phương án khác gây thất bại hoặc sai nội dung."
      },
      {
        "id": "dk34-4",
        "question": "<ruby>料理<rt>りょうり</rt></ruby>の <ruby>作<rt>つく</rt></ruby>り<ruby>方<rt>かた</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>材料<rt>ざいりょう</rt></ruby>を<ruby>準備<rt>じゅんび</rt></ruby>する<ruby>前<rt>まえ</rt></ruby>に、<ruby>火<rt>ひ</rt></ruby>にかけます",
          "<ruby>説明書<rt>せつめいしょ</rt></ruby>を<ruby>読<rt>よ</rt></ruby>まないで<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作<rt>つく</rt></ruby>ります",
          "ピーマンを<ruby>図<rt>ず</rt></ruby>の<ruby>通<rt>とお</rt></ruby>りに<ruby>切<rt>き</rt></ruby>ります",
          "<ruby>調味料<rt>ちょうみりょう</rt></ruby>を<ruby>入<rt>い</rt></ruby>れたあとで、<ruby>火<rt>ひ</rt></ruby>にかけます"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Khớp nội dung toàn bài | Độ khó: Khó | Trọng tâm: Đánh giá đúng sai toàn văn bản]\n• Dịch nghĩa: Câu nào sau đây khớp với nội dung bài đọc?\n• Quy tắc & Loại trừ: Đoạn văn có câu 「調味料を入れたあとで、火にかけてください」, hoàn toàn khớp với 「調味料を入れたあとで、火にかけます」. Phương án 「材料を準備する前に...」 sai trình tự thời gian; 「ピーマンを図の通りに」 sai vì ớt chuông cắt nhỏ (細く); 「説明書を読まないで」 mâu thuẫn với câu đầu tiên."
      },
      {
        "id": "dk34-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>では、<ruby>料理<rt>りょうり</rt></ruby>の <ruby>最後<rt>さいご</rt></ruby>の <ruby>作業<rt>さぎょう</rt></ruby>は <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "<ruby>火<rt>ひ</rt></ruby>にかけることです",
          "お<ruby>皿<rt>さら</rt></ruby>にのせることです",
          "<ruby>野菜<rt>やさい</rt></ruby>を<ruby>切<rt>き</rt></ruby>ることです",
          "<ruby>水<rt>みず</rt></ruby>を<ruby>抜<rt>ぬ</rt></ruby>くことです"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính và kết luận | Độ khó: Dễ | Trọng tâm: Tổng kết bước cuối cùng]\n• Dịch nghĩa: Thao tác cuối cùng của món ăn này là gì?\n• Quy tắc & Loại trừ: Câu cuối cùng của bài viết 「最後に、お皿にのせて完成です」 xác định rõ bước cuối là đặt lên đĩa 「お皿にのせることです」. Các phương án còn lại là các bước thực hiện ở phần đầu hoặc giữa."
      }
    ],
    "translation": "Trước khi nấu ăn, nhất định hãy đọc sách hướng dẫn. Sau khi chuẩn bị nguyên liệu, cho nước vào nồi. Tiếp theo, rửa rau củ rồi cắt gọn gàng. Hãy cắt ớt chuông thành dải nhỏ. Cắt cà rốt đúng theo hình vẽ minh họa. Sau khi cho gia vị vào đúng theo phân lượng, hãy bắc lên bếp đun. Ninh khoảng 20 phút rồi nếm thử vị một lần. Nếu nấu ăn mà không nếm thử vị thì sẽ thất bại, vì vậy hãy chú ý nhé. Nếu vị nhạt, bạn nên thêm một chút nước tương hoặc muối. Cuối cùng, đặt lên đĩa là hoàn thành.",
    "intro": {
      "id": "dokkai-34-start",
      "lessonId": "bai-34",
      "title": "Đọc hiểu · Bài 34 · Cơ bản",
      "subTitle": "Công thức nấu ăn",
      "passage": "<ruby>祖母<rt>そぼ</rt></ruby>に教わったスープを作りました。<ruby>野菜<rt>やさい</rt></ruby>を切って、やわらかくなるまで煮ます。<ruby>祖母<rt>そぼ</rt></ruby>は火を止める<ruby>直前<rt>ちょくぜん</rt></ruby>に<ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>を入れますが、私は妹が<ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>を飲めないので、代わりに<ruby>豆乳<rt>とうにゅう</rt></ruby>を使いました。妹はおかわりしました。それ<ruby>以外<rt>いがい</rt></ruby>は<ruby>祖母<rt>そぼ</rt></ruby>に教わったとおりに作りました。",
      "questions": [
        {
          "id": "dk34-start-1",
          "question": "<ruby>野菜<rt>やさい</rt></ruby>はいつまで煮ますか。",
          "options": [
            "冷たくなるまで",
            "水がなくなるまで",
            "やわらかくなるまで",
            "黒くなるまで"
          ],
          "correctIdx": 2,
          "explanation": "やわらかくなるまで nghĩa là đến khi mềm."
        },
        {
          "id": "dk34-start-2",
          "question": "<ruby>祖母<rt>そぼ</rt></ruby>の作り方と違ったのは何ですか。",
          "options": [
            "食べる<ruby>時間<rt>じかん</rt></ruby>",
            "<ruby>最後<rt>さいご</rt></ruby>に入れる物",
            "なべの大きさ",
            "<ruby>野菜<rt>やさい</rt></ruby>の切り方"
          ],
          "correctIdx": 1,
          "explanation": "Thay sữa bò bằng sữa đậu nành."
        }
      ],
      "translation": "Tôi nấu món súp bà dạy. Cắt rau rồi ninh đến mềm. Bà cho sữa bò vào ngay trước khi tắt bếp. Vì em gái không uống được sữa bò, tôi dùng sữa đậu nành thay thế. Em ăn thêm một phần. Những bước khác tôi làm đúng như bà dạy."
    },
    "challenge": {
      "id": "dokkai-34-plus",
      "lessonId": "bai-34",
      "title": "Đọc hiểu · Bài 34 · Nâng cao",
      "subTitle": "Làm hộp đựng bút bằng gỗ theo hướng dẫn",
      "passage": "<ruby>先月<rt>せんげつ</rt></ruby>の休みの日に、インターネットで見つけた<ruby>動画<rt>どうが</rt></ruby>を見ながら、木で小さなペン立てを作ってみました。<ruby>材料<rt>ざいりょう</rt></ruby>や<ruby>道具<rt>どうぐ</rt></ruby>は、<ruby>動画<rt>どうが</rt></ruby>の<ruby>説明<rt>せつめい</rt></ruby>のとおりに<ruby>近所<rt>きんじょ</rt></ruby>の<ruby>百円<rt>ひゃくえん</rt></ruby>ショップとホームセンターでそろえました。「すぐ木を切らないで、まず<ruby>定規<rt>じょうぎ</rt></ruby>を使ってしっかり線を引きましょう」と<ruby>先生<rt>せんせい</rt></ruby>が言ったとおりに<ruby>準備<rt>じゅんび</rt></ruby>を始めました。\n実は<ruby>去年<rt>きょねん</rt></ruby>、<ruby>説明書<rt>せつめいしょ</rt></ruby>を読まないで箱を作ろうとして、<ruby>部品<rt>ぶひん</rt></ruby>の長さが合わずに<ruby>失敗<rt>しっぱい</rt></ruby>したことがあるのです。だから<ruby>今回<rt>こんかい</rt></ruby>はあわてないで、<ruby>動画<rt>どうが</rt></ruby>を<ruby>何度<rt>なんど</rt></ruby>も止めながら一つ一つの動きを見ました。そして、<ruby>先生<rt>せんせい</rt></ruby>がやったとおりに板の角をきれいに削ってから、<ruby>専用<rt>せんよう</rt></ruby>ののりで貼り合わせました。\nのりが<ruby>完全<rt>かんぜん</rt></ruby>に乾くまでは触らないで、<ruby>一晩<rt>ひとばん</rt></ruby>そのまま机の上に置いておきました。次の朝、きれいな薄い<ruby>茶色<rt>ちゃいろ</rt></ruby>のペンキを塗ると、思っていたとおりの<ruby>素敵<rt>すてき</rt></ruby>なペン立てが<ruby>完成<rt>かんせい</rt></ruby>しました。今は机の上に置いて毎日使っていますが、<ruby>自分<rt>じぶん</rt></ruby>で作った物があると<ruby>勉強<rt>べんきょう</rt></ruby>する<ruby>時間<rt>じかん</rt></ruby>も楽しくなります。<ruby>今度<rt>こんど</rt></ruby>は同じ<ruby>先生<rt>せんせい</rt></ruby>の別の<ruby>動画<rt>どうが</rt></ruby>を見て、小さな<ruby>本棚<rt>ほんだな</rt></ruby>も<ruby>順番<rt>じゅんばん</rt></ruby>を<ruby>間違<rt>まちが</rt></ruby>えないで作ってみたいです。",
      "questions": [
        {
          "id": "dk34-plus-1",
          "question": "<ruby>今回<rt>こんかい</rt></ruby>はどうしてうまくできましたか。",
          "options": [
            "線を引かないですぐに木を切ったから",
            "前の<ruby>失敗<rt>しっぱい</rt></ruby>を考えて、作り方を<ruby>何度<rt>なんど</rt></ruby>も確かめたから",
            "<ruby>去年<rt>きょねん</rt></ruby>と同じ箱をもう一度作ったから",
            "<ruby>先生<rt>せんせい</rt></ruby>が家に来て、木を切ってくれたから"
          ],
          "correctIdx": 1,
          "explanation": "Lần trước các bộ phận lệch độ dài vì bỏ qua hướng dẫn. Lần này người kể dừng video nhiều lần để làm đúng."
        },
        {
          "id": "dk34-plus-2",
          "question": "色を塗る前に何をしましたか。",
          "options": [
            "ペンを入れて長さを調べた",
            "板を貼り合わせて、朝まで待った",
            "木を切らずに一晩置いた",
            "<ruby>本棚<rt>ほんだな</rt></ruby>を作って<ruby>先生<rt>せんせい</rt></ruby>に見せた"
          ],
          "correctIdx": 1,
          "explanation": "Sau khi dán gỗ, người kể để qua đêm cho keo khô rồi mới sơn."
        },
        {
          "id": "dk34-plus-3",
          "question": "去年作ろうとした物は、どうしてできませんでしたか。",
          "options": [
            "のりが乾く前に色を塗ったから",
            "木を売っている店がなかったから",
            "<ruby>本棚<rt>ほんだな</rt></ruby>を作る<ruby>道具<rt>どうぐ</rt></ruby>をなくしたから",
            "<ruby>説明書<rt>せつめいしょ</rt></ruby>を読まず、<ruby>部品<rt>ぶひん</rt></ruby>の長さが合わなかったから"
          ],
          "correctIdx": 3,
          "explanation": "Năm ngoái người kể định làm hộp mà không đọc hướng dẫn nên độ dài các bộ phận không khớp."
        },
        {
          "id": "dk34-plus-4",
          "question": "木を切る前に、<ruby>先生<rt>せんせい</rt></ruby>は何をするように言いましたか。",
          "options": [
            "板をのりで貼る",
            "<ruby>茶色<rt>ちゃいろ</rt></ruby>のペンキを塗る",
            "板の角を削る",
            "<ruby>定規<rt>じょうぎ</rt></ruby>で線を引く"
          ],
          "correctIdx": 3,
          "explanation": "Người hướng dẫn dặn đừng cắt ngay, trước tiên cần dùng thước kẻ đường đánh dấu."
        },
        {
          "id": "dk34-plus-5",
          "question": "次に作ってみたい物と、その作り方はどれですか。",
          "options": [
            "同じ<ruby>先生<rt>せんせい</rt></ruby>の別の<ruby>動画<rt>どうが</rt></ruby>を見て<ruby>本棚<rt>ほんだな</rt></ruby>を作る",
            "<ruby>去年<rt>きょねん</rt></ruby>の<ruby>説明書<rt>せつめいしょ</rt></ruby>を見て机を作る",
            "別の<ruby>先生<rt>せんせい</rt></ruby>に習って大きい箱を作る",
            "<ruby>動画<rt>どうが</rt></ruby>を見ないでもう一つペン立てを作る"
          ],
          "correctIdx": 0,
          "explanation": "Người kể sẽ xem video khác của cùng người hướng dẫn để thử làm giá sách nhỏ."
        }
      ],
      "translation": "Vào ngày nghỉ tháng trước, tôi đã vừa xem video tìm được trên mạng vừa thử làm một chiếc ống cắm bút nhỏ bằng gỗ. Nguyên liệu và dụng cụ thì tôi chuẩn bị đúng như phần giải thích trong video tại cửa hàng 100 yên và tiệm đồ gia dụng gần nhà. Tôi bắt đầu chuẩn bị đúng theo lời thầy giáo hướng dẫn: \"Đừng cắt gỗ ngay mà trước hết hãy dùng thước kẻ vạch thật kỹ\". Thật ra năm ngoái tôi từng không đọc bản hướng dẫn mà định làm chiếc hộp, nên kích thước các mảnh không khớp nhau và bị thất bại. Vì vậy lần này tôi không vội vàng, vừa nhiều lần bấm dừng video vừa xem từng động tác một. Rồi tôi gọt gọn các góc tấm gỗ đúng như thầy làm, sau đó dán ghép lại bằng keo chuyên dụng. Tôi không chạm vào cho đến khi keo khô hẳn, cứ để nguyên trên bàn suốt một đêm. Sáng hôm sau, khi sơn màu nâu nhạt đẹp mắt lên thì một chiếc ống cắm bút xinh xắn đúng như tôi mong muốn đã hoàn thành. Bây giờ tôi đặt trên bàn dùng mỗi ngày, có đồ vật tự tay làm nên giờ học cũng trở nên vui hơn. Lần tới tôi muốn xem một video khác của cùng thầy giáo ấy để làm thử cả giá sách nhỏ mà không nhầm thứ tự nữa."
    }
  },
  {
    "id": "dokkai-35",
    "lessonId": "bai-35",
    "title": "Bài Đọc Hiểu - Bài 35 Minna",
    "subTitle": "Cẩm nang tư vấn chọn địa điểm du lịch theo điều kiện (Travel condition guide)",
    "description": "Bài đọc hiểu ngắn hướng dẫn cách lựa chọn địa điểm du lịch phù hợp với sở thích, thời gian và điều kiện thời tiết dựa trên các cấu trúc ngữ pháp bài 35.",
    "passage": "<ruby>旅行<rt>りょこう</rt></ruby>へ <ruby>行<rt>い</rt></ruby>くなら、<ruby>目的<rt>もくてき</rt></ruby>や <ruby>予算<rt>よさん</rt></ruby>に <ruby>合<rt>あ</rt></ruby>わせて <ruby>選<rt>えら</rt></ruby>ぶことが <ruby>大切<rt>たいせつ</rt></ruby>です。<ruby>海<rt>うみ</rt></ruby>が <ruby>好<rt>す</rt></ruby>きなら、きれいな <ruby>島<rt>しま</rt></ruby>へ <ruby>行<rt>い</rt></ruby>くと いいです。<ruby>夏<rt>なつ</rt></ruby>なら <ruby>泳<rt>およ</rt></ruby>ぐことも できます。<ruby>時間<rt>じかん</rt></ruby>が あればあるほど、<ruby>遠<rt>とお</rt></ruby>い <ruby>所<rt>ところ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>くことが できます。<ruby>歴史<rt>れきし</rt></ruby>を <ruby>知<rt>し</rt></ruby>りたいなら、<ruby>古<rt>ふる</rt></ruby>い <ruby>町<rt>まち</rt></ruby>へ <ruby>行<rt>い</rt></ruby>けば、いろいろな <ruby>建物<rt>たてもの</rt></ruby>や お<ruby>寺<rt>てら</rt></ruby>を <ruby>見<rt>み</rt></ruby>ることができます。<ruby>季節<rt>きせつ</rt></ruby>が <ruby>変<rt>か</rt></ruby>われば、<ruby>景色<rt>けしき</rt></ruby>も <ruby>変<rt>か</rt></ruby>わります。<ruby>天気<rt>てんき</rt></ruby>が よければ、<ruby>山登<rt>やまのぼ</rt></ruby>りも <ruby>楽<rt>たの</rt></ruby>しいです。<ruby>荷物<rt>にもつ</rt></ruby>は <ruby>少<rt>すく</rt></ruby>なければ <ruby>少<rt>すく</rt></ruby>ないほど、<ruby>楽<rt>らく</rt></ruby>に <ruby>歩<rt>ある</rt></ruby>けます。<ruby>旅行<rt>りょこう</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に しっかり <ruby>計画<rt>けいかく</rt></ruby>を <ruby>立<rt>た</rt></ruby>てれば、<ruby>旅行<rt>りょこう</rt></ruby>は もっと おもしろくなります。",
    "questions": [
      {
        "id": "dk35-1",
        "question": "<ruby>海<rt>うみ</rt></ruby>が <ruby>好き<rt>すき</rt></ruby>な <ruby>人<rt>ひと</rt></ruby>は どこへ <ruby>行<rt>い</rt></ruby>くと いいと <ruby>書<rt>か</rt></ruby>いて ありますか。",
        "options": [
          "きれいな <ruby>島<rt>しま</rt></ruby>",
          "<ruby>高<rt>たか</rt></ruby>い <ruby>山<rt>やま</rt></ruby>",
          "<ruby>古<rt>ふる</rt></ruby>い <ruby>町<rt>まち</rt></ruby>",
          "<ruby>大<rt>おお</rt></ruby>きな <ruby>港<rt>みなと</rt></ruby>"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Khớp thông tin trong bài]\n• Dịch nghĩa: Bài viết viết người thích biển nên đi đâu?\n• Quy tắc & Loại trừ: Dựa vào câu 「海が好きなら、きれいな島へ行くといいです」, đáp án chính xác là 「きれいな島」. Các phương án khác không khớp với địa điểm dành cho người thích biển trong đoạn văn."
      },
      {
        "id": "dk35-2",
        "question": "<ruby>時間<rt>じかん</rt></ruby>が たくさん あれば、どうなりますか。",
        "options": [
          "<ruby>山<rt>やま</rt></ruby><ruby>登<rt>のぼ</rt></ruby>りが とても <ruby>楽<rt>らく</rt></ruby>になる",
          "<ruby>新<rt>あたら</rt></ruby>しい <ruby>計画<rt>けいかく</rt></ruby>を <ruby>立<rt>た</rt></ruby>てることが できない",
          "<ruby>遠<rt>とお</rt></ruby>い <ruby>所<rt>ところ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>くことが できる",
          "<ruby>日本<rt>にほん</rt></ruby>の <ruby>歴史<rt>れきし</rt></ruby>が よくわかる"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Quan hệ nhân quả | Độ khó: Trung bình | Trọng tâm: Hiểu ý nghĩa cấu trúc tương quan]\n• Dịch nghĩa: Nếu có nhiều thời gian thì sẽ thế nào?\n• Quy tắc & Loại trừ: Câu văn chỉ rõ 「時間があればあるほど、遠いところへ行くことができます」. Phương án 「遠いところへ行くことができる」 phản ánh chính xác kết quả này. Các ý khác nói về lịch sử hay leo núi không đúng ngữ cảnh thời gian."
      },
      {
        "id": "dk35-3",
        "question": "<ruby>歴史<rt>れきし</rt></ruby>を <ruby>知<rt>し</rt></ruby>りたいときは、どこへ <ruby>行<rt>い</rt></ruby>けば いいですか。",
        "options": [
          "きれいな <ruby>島<rt>しま</rt></ruby>",
          "<ruby>古<rt>ふる</rt></ruby>い <ruby>町<rt>まち</rt></ruby>",
          "<ruby>高<rt>たか</rt></ruby>い <ruby>山<rt>やま</rt></ruby>",
          "<ruby>新<rt>あたら</rt></ruby>しい <ruby>建物<rt>たてもの</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết mục đích | Độ khó: Dễ | Trọng tâm: Tra cứu thông tin theo điều kiện]\n• Dịch nghĩa: Khi muốn biết về lịch sử thì nên đi đâu?\n• Quy tắc & Loại trừ: Đoạn văn nêu rõ 「歴史を知りたいなら、古い町へ行けば...」. Do đó đáp án là 「古い町」. Các phương án khác không khớp với mục đích tìm hiểu lịch sử."
      },
      {
        "id": "dk35-4",
        "question": "<ruby>旅行<rt>りょこう</rt></ruby>の <ruby>選<rt>えら</rt></ruby>び<ruby>方<rt>かた</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>予算<rt>よさん</rt></ruby>は <ruby>旅行<rt>りょこう</rt></ruby>に あまり <ruby>関係<rt>かんけい</rt></ruby>がない",
          "<ruby>遠<rt>とお</rt></ruby>い <ruby>所<rt>ところ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>くには <ruby>時間<rt>じかん</rt></ruby>が いらない",
          "<ruby>雨<rt>あめ</rt></ruby>が <ruby>降<rt>ふ</rt></ruby>れば、<ruby>山<rt>やま</rt></ruby><ruby>登<rt>のぼ</rt></ruby>りが とても <ruby>楽<rt>たの</rt></ruby>しくなる",
          "<ruby>計画<rt>けいかく</rt></ruby>を <ruby>立<rt>た</rt></ruby>てれば、<ruby>旅行<rt>りょこう</rt></ruby>が もっと おもしろくなる"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Khớp nội dung toàn bài | Độ khó: Khó | Trọng tâm: Đánh giá tổng hợp thông tin văn bản]\n• Dịch nghĩa: Câu nào khớp với nội dung bài đọc?\n• Quy tắc & Loại trừ: Câu cuối bài khẳng định 「計画を立てれば、旅行はもっとおもしろくなります」 nên phương án đầu tiên chính xác. Các phương án còn lại bóp méo hoặc mâu thuẫn với nội dung đoạn văn."
      },
      {
        "id": "dk35-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>の <ruby>一番<rt>いちばん</rt></ruby> <ruby>言<rt>い</rt></ruby>いたい ことは <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "<ruby>天気<rt>てんき</rt></ruby>が <ruby>悪<rt>わる</rt></ruby>ければ <ruby>絶対<rt>ぜったい</rt></ruby>に <ruby>旅行<rt>りょこう</rt></ruby>しては いけない",
          "いつでも <ruby>海<rt>うみ</rt></ruby>の <ruby>近所<rt>きんじょ</rt></ruby>へ <ruby>旅行<rt>りょこう</rt></ruby>したほうが いい",
          "<ruby>目的<rt>もくてき</rt></ruby>や <ruby>条件<rt>じょうけん</rt></ruby>に <ruby>合<rt>あ</rt></ruby>わせて <ruby>旅行<rt>りょこう</rt></ruby>の <ruby>計画<rt>けいかく</rt></ruby>を <ruby>立<rt>た</rt></ruby>てることが <ruby>大切<rt>たいせつ</rt></ruby>だ",
          "<ruby>遠<rt>とお</rt></ruby>い <ruby>島<rt>しま</rt></ruby>へ <ruby>行<rt>い</rt></ruby>くことだけが <ruby>旅行<rt>りょこう</rt></ruby>の <ruby>目的<rt>もくてき</rt></ruby>だ"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính bài đọc | Độ khó: Khó | Trọng tâm: Tổng kết chủ đề văn bản]\n• Dịch nghĩa: Điều muốn truyền tải nhất của bài viết này là gì?\n• Quy tắc & Loại trừ: Câu mở đầu nhấn mạnh việc chọn lựa phù hợp mục đích và ngân sách là quan trọng, và bài viết triển khai các điều kiện du lịch khác nhau. Phương án 「目的や条件に合わせて旅行の計画を立てることが大切だ」 tóm tắt chính xác toàn bài. Các phương án khác diễn giải sai lệch."
      }
    ],
    "translation": "Nếu đi du lịch, việc lựa chọn cho phù hợp với mục đích và ngân sách là rất quan trọng. Nếu thích biển, bạn nên đi đến một hòn đảo đẹp. Nếu là mùa hè thì cũng có thể bơi nữa. Càng có nhiều thời gian, bạn càng có thể đi đến những nơi xa. Nếu muốn biết về lịch sử, nếu đi đến những thị trấn cổ, bạn có thể nhìn ngắm nhiều tòa nhà và ngôi chùa khác nhau. Nếu mùa thay đổi thì phong cảnh cũng thay đổi theo. Nếu thời tiết tốt, việc leo núi cũng rất vui. Hành lý càng ít thì bạn càng đi bộ thoải mái. Nếu lập kế hoạch kỹ trước chuyến đi, chuyến du lịch sẽ trở nên thú vị hơn nữa.",
    "intro": {
      "id": "dokkai-35-start",
      "lessonId": "bai-35",
      "title": "Đọc hiểu · Bài 35 · Cơ bản",
      "subTitle": "Bữa sáng",
      "passage": "ホテルでは朝七時から<ruby>九時<rt>くじ</rt></ruby>まで<ruby>食堂<rt>しょくどう</rt></ruby>でパンとコーヒーが出ます。<ruby>七時<rt>しちじ</rt></ruby>より前に<ruby>出発<rt>しゅっぱつ</rt></ruby>する方には、<ruby>前日<rt>ぜんじつ</rt></ruby>の夜九時までに<ruby>受付<rt>うけつけ</rt></ruby>で頼めば、朝六時からおにぎりをお渡しします。<ruby>料金<rt>りょうきん</rt></ruby>は<ruby>部屋代<rt>へやだい</rt></ruby>に入っています。",
      "questions": [
        {
          "id": "dk35-start-1",
          "question": "<ruby>食堂<rt>しょくどう</rt></ruby>で出る飲み物は何ですか。",
          "options": [
            "コーヒー",
            "お茶",
            "ジュース",
            "<ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>"
          ],
          "correctIdx": 0,
          "explanation": "Đồ uống kèm bánh mì là cà phê."
        },
        {
          "id": "dk35-start-2",
          "question": "朝六時半に<ruby>出発<rt>しゅっぱつ</rt></ruby>する人が<ruby>朝食<rt>ちょうしょく</rt></ruby>を<ruby>希望<rt>きぼう</rt></ruby>しています。どうしますか。",
          "options": [
            "朝七時に<ruby>食堂<rt>しょくどう</rt></ruby>へ行く",
            "前の晩に<ruby>受付<rt>うけつけ</rt></ruby>で頼む",
            "<ruby>六時半<rt>ろくじはん</rt></ruby>に初めて<ruby>注文<rt>ちゅうもん</rt></ruby>する",
            "別にお金を払う"
          ],
          "correctIdx": 1,
          "explanation": "Sáng đi sớm cần nhờ lễ tân từ tối trước."
        }
      ],
      "translation": "Từ bảy đến chín giờ sáng, khách sạn phục vụ bánh mì và cà phê ở phòng ăn. Khách đi trước bảy giờ có thể nhận cơm nắm từ sáu giờ nếu đặt ở lễ tân trước hoặc đúng chín giờ tối hôm trước. Tiền ăn đã gồm trong giá phòng."
    },
    "challenge": {
      "id": "dokkai-35-plus",
      "lessonId": "bai-35",
      "title": "Đọc hiểu · Bài 35 · Nâng cao",
      "subTitle": "Điều kiện chọn gia đình homestay",
      "passage": "<ruby>来月<rt>らいげつ</rt></ruby>から半年間の<ruby>留学<rt>りゅうがく</rt></ruby>で、<ruby>日本人<rt>にほんじん</rt></ruby>の<ruby>家庭<rt>かてい</rt></ruby>で暮らすホームステイをしようと思っています。一人暮らしも考えましたが、<ruby>毎日<rt>まいにち</rt></ruby>の会話力を伸ばしたいなら、ホームステイのほうがいいと思いました。<ruby>昨日<rt>きのう</rt></ruby>、<ruby>留学<rt>りゅうがく</rt></ruby>センターの<ruby>担当<rt>たんとう</rt></ruby>の<ruby>先生<rt>せんせい</rt></ruby>に「どんな家が<ruby>希望<rt>きぼう</rt></ruby>ですか」と聞かれ、<ruby>大事<rt>だいじ</rt></ruby>な<ruby>条件<rt>じょうけん</rt></ruby>を<ruby>相談<rt>そうだん</rt></ruby>しました。\nまず、最寄りの駅から歩いて十分以内なら、<ruby>通学<rt>つうがく</rt></ruby>に<ruby>時間<rt>じかん</rt></ruby>がかからず朝の<ruby>勉強時間<rt>べんきょうじかん</rt></ruby>も増やせます。また、私は猫や犬に少しアレルギーがあるので、ペットがいない家なら<ruby>安心<rt>あんしん</rt></ruby>です。さらに、<ruby>家族<rt>かぞく</rt></ruby>の<ruby>人数<rt>にんずう</rt></ruby>が多ければ、晩ごはんのときにいろいろな話ができて楽しそうです。\nただ、<ruby>自分<rt>じぶん</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>が一つあれば、夜遅くに<ruby>一人<rt>ひとり</rt></ruby>で<ruby>宿題<rt>しゅくだい</rt></ruby>をするときも困りません。<ruby>先生<rt>せんせい</rt></ruby>によると、「<ruby>郊外<rt>こうがい</rt></ruby>の家なら<ruby>部屋<rt>へや</rt></ruby>が広くて、<ruby>家族<rt>かぞく</rt></ruby>も優しい<ruby>家庭<rt>かてい</rt></ruby>が多いですよ」とのことでした。<ruby>学校<rt>がっこう</rt></ruby>まで少し遠くても、バスの便が良ければ<ruby>問題<rt>もんだい</rt></ruby>ないので、来週紹介される家の中から決めるつもりです。優しい<ruby>家族<rt>かぞく</rt></ruby>とお互いの<ruby>文化<rt>ぶんか</rt></ruby>を教え合えば、きっと忘れられない良い思い出が作れると楽しみにしています。",
      "questions": [
        {
          "id": "dk35-plus-1",
          "question": "「私」がホームステイ先を選ぶときに<ruby>重視<rt>じゅうし</rt></ruby>している<ruby>条件<rt>じょうけん</rt></ruby>はどれですか。",
          "options": [
            "一人暮らしのように静かで、<ruby>家族<rt>かぞく</rt></ruby>の<ruby>人数<rt>にんずう</rt></ruby>がなるべく少ない家",
            "<ruby>動物<rt>どうぶつ</rt></ruby>がおらず、駅やバスの便が良くて<ruby>自分<rt>じぶん</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>もある家",
            "犬や猫と遊べるような、<ruby>学校<rt>がっこう</rt></ruby>のすぐ隣にある広い家",
            "駅に近ければ、<ruby>自分<rt>じぶん</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>がなくてみんなで使ってもよい家"
          ],
          "correctIdx": 1,
          "explanation": "Tác giả bị dị ứng chó mèo nên cần nhà không nuôi thú cưng, giao thông gần ga hay xe buýt thuận tiện, gia đình đông vui nhưng vẫn có phòng riêng để tối làm bài."
        },
        {
          "id": "dk35-plus-2",
          "question": "<ruby>先生<rt>せんせい</rt></ruby>と<ruby>相談<rt>そうだん</rt></ruby>したあと、「私」は家の<ruby>場所<rt>ばしょ</rt></ruby>についてどう考えましたか。",
          "options": [
            "<ruby>来週<rt>らいしゅう</rt></ruby>まで待てないため、<ruby>今日<rt>きょう</rt></ruby>すぐ<ruby>自分<rt>じぶん</rt></ruby>でアパートを探す",
            "<ruby>学校<rt>がっこう</rt></ruby>から少し離れていても、<ruby>交通<rt>こうつう</rt></ruby>が<ruby>便利<rt>べんり</rt></ruby>なら<ruby>郊外<rt>こうがい</rt></ruby>の家でもよい",
            "<ruby>通学<rt>つうがく</rt></ruby>に<ruby>時間<rt>じかん</rt></ruby>がかかる家は避けて、<ruby>電車<rt>でんしゃ</rt></ruby>に乗らない所を選ぶ",
            "<ruby>郊外<rt>こうがい</rt></ruby>の家は<ruby>部屋<rt>へや</rt></ruby>が狭いので、やはり<ruby>学校<rt>がっこう</rt></ruby>の近くの家にする"
          ],
          "correctIdx": 1,
          "explanation": "Khi nghe thầy nói nhà ngoại ô phòng rộng và gia đình hiền hậu, tác giả thấy dù xa trường một chút nhưng nếu xe buýt tiện thì vẫn ổn."
        },
        {
          "id": "dk35-plus-3",
          "question": "一人暮らしよりホームステイがいいと思ったのはなぜですか。",
          "options": [
            "<ruby>学校<rt>がっこう</rt></ruby>の近くで犬を飼いたいから",
            "<ruby>家族<rt>かぞく</rt></ruby>と毎日話して<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>会話<rt>かいわ</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>になりたいから",
            "<ruby>自分<rt>じぶん</rt></ruby>で<ruby>食事<rt>しょくじ</rt></ruby>を作る<ruby>練習<rt>れんしゅう</rt></ruby>だけをしたいから",
            "一日中一人で静かに過ごしたいから"
          ],
          "correctIdx": 1,
          "explanation": "Mục đích ban đầu là nâng khả năng giao tiếp qua hội thoại hằng ngày với gia đình bản xứ."
        },
        {
          "id": "dk35-plus-4",
          "question": "<ruby>家族<rt>かぞく</rt></ruby>が多い家なら、何が楽しそうだと思っていますか。",
          "options": [
            "<ruby>夕食<rt>ゆうしょく</rt></ruby>のときにいろいろな話ができること",
            "家族全員と同じ<ruby>部屋<rt>へや</rt></ruby>で<ruby>宿題<rt>しゅくだい</rt></ruby>をすること",
            "朝早く<ruby>全員<rt>ぜんいん</rt></ruby>で駅まで歩けること",
            "<ruby>一人<rt>ひとり</rt></ruby>ずつ違う<ruby>学校<rt>がっこう</rt></ruby>へ通えること"
          ],
          "correctIdx": 0,
          "explanation": "Người kể hình dung gia đình đông người sẽ có nhiều chuyện để nói khi ăn tối."
        },
        {
          "id": "dk35-plus-5",
          "question": "家を決めるのはいつですか。",
          "options": [
            "<ruby>来月<rt>らいげつ</rt></ruby>、<ruby>半年<rt>はんとし</rt></ruby>の<ruby>留学<rt>りゅうがく</rt></ruby>が終わってから",
            "<ruby>昨日<rt>きのう</rt></ruby>、<ruby>先生<rt>せんせい</rt></ruby>に会う前",
            "<ruby>来週<rt>らいしゅう</rt></ruby>、いくつかの家を<ruby>紹介<rt>しょうかい</rt></ruby>してもらってから",
            "<ruby>今朝<rt>けさ</rt></ruby>、駅から歩いてみたあと"
          ],
          "correctIdx": 2,
          "explanation": "Buổi gặp hôm qua là để trao đổi nguyện vọng. Người kể sẽ chọn trong số các nhà được giới thiệu tuần tới."
        }
      ],
      "translation": "Trong kỳ du học nửa năm bắt đầu từ tháng sau, tôi định chọn hình thức homestay sống cùng một gia đình người Nhật. Tôi cũng từng nghĩ đến việc sống một mình, nhưng nếu muốn nâng cao khả năng hội thoại hằng ngày thì ở homestay sẽ tốt hơn. Hôm qua, khi được thầy phụ trách của trung tâm du học hỏi \"Em mong muốn ngôi nhà như thế nào?\", tôi đã trao đổi về các điều kiện quan trọng. Trước hết, nếu trong vòng mười phút đi bộ từ nhà ga gần nhất thì sẽ không mất nhiều thời gian đi học và tôi có thể tăng thêm thời gian học buổi sáng. Ngoài ra, vì tôi hơi bị dị ứng với chó mèo nên nếu là nhà không nuôi thú cưng thì tôi sẽ yên tâm. Thêm nữa, nếu gia đình đông người thì lúc ăn tối có vẻ sẽ trò chuyện được nhiều điều rất vui. Tuy vậy, nếu có một phòng riêng của mình thì khi một mình làm bài tập vào tối muộn cũng không gặp bất tiện. Theo thầy giáo, \"Nếu là nhà ở vùng ngoại ô thì phòng rộng và nhiều gia đình cũng hiền hậu lắm\". Dù có hơi xa trường một chút nhưng nếu chuyến xe buýt thuận tiện thì không thành vấn đề, nên tuần sau tôi dự định sẽ chọn trong số các gia đình được giới thiệu. Tôi rất mong chờ rằng nếu cùng gia đình tốt bụng chia sẻ văn hóa của nhau, chắc chắn tôi sẽ tạo được những kỷ niệm đẹp khó quên."
    }
  },
  {
    "id": "dokkai-36",
    "lessonId": "bai-36",
    "title": "Bài Đọc Hiểu - Bài 36 Minna",
    "subTitle": "Nhật ký rèn luyện thói quen sức khỏe & tiết kiệm (Habit-building progress journal)",
    "description": "Đọc đoạn văn về quá trình thay đổi thói quen của một người và trả lời câu hỏi.",
    "passage": "このごろ、<ruby>健康<rt>けんこう</rt></ruby>に <ruby>気<rt>き</rt></ruby>をつけて <ruby>生活<rt>せいかつ</rt></ruby>を <ruby>変<rt>か</rt></ruby>えました。<ruby>前<rt>まえ</rt></ruby>は <ruby>夜<rt>よる</rt></ruby> <ruby>遅<rt>おそ</rt></ruby>くまで <ruby>起<rt>お</rt></ruby>きていましたが、<ruby>今<rt>いま</rt></ruby>は <ruby>早<rt>はや</rt></ruby>く <ruby>寝<rt>ね</rt></ruby>るように しています。<ruby>毎日<rt>まいにち</rt></ruby> 30<ruby>分<rt>ぷん</rt></ruby>くらい <ruby>歩<rt>ある</rt></ruby>くように して、<ruby>野菜<rt>やさい</rt></ruby>も たくさん <ruby>食<rt>た</rt></ruby>べるように しています。そのおかげで、<ruby>体<rt>からだ</rt></ruby>の <ruby>調子<rt>ちょうし</rt></ruby>が とても <ruby>良<rt>よ</rt></ruby>くなりました。<ruby>毎日<rt>まいにち</rt></ruby> <ruby>元気<rt>げんき</rt></ruby>に <ruby>仕事<rt>しごと</rt></ruby>が できるようになりました。<ruby>貯金<rt>ちょきん</rt></ruby>も <ruby>始<rt>はじ</rt></ruby>めました。<ruby>毎月<rt>まいつき</rt></ruby> <ruby>給料<rt>きゅうりょう</rt></ruby>の 10パーセントを <ruby>貯金<rt>ちょきん</rt></ruby>するように しています。<ruby>将来<rt>しょうらい</rt></ruby>を <ruby>考<rt>かんが</rt></ruby>えて、<ruby>無駄<rt>むだ</rt></ruby>な <ruby>物<rt>もの</rt></ruby>を <ruby>買<rt>か</rt></ruby>わないように しています。また、<ruby>外<rt>そと</rt></ruby>で <ruby>高<rt>たか</rt></ruby>い <ruby>料理<rt>りょうり</rt></ruby>を <ruby>食<rt>た</rt></ruby>べないで、<ruby>自分<rt>じぶん</rt></ruby>で <ruby>作<rt>つく</rt></ruby>るように しています。やっと この <ruby>新<rt>あたら</rt></ruby>しい <ruby>生活<rt>せいかつ</rt></ruby>に <ruby>慣<rt>な</rt></ruby>れました。",
    "questions": [
      {
        "id": "dk36-1",
        "question": "<ruby>毎日<rt>まいにち</rt></ruby> <ruby>元気<rt>げんき</rt></ruby>に <ruby>過<rt>す</rt></ruby>ごせるように、<ruby>筆者<rt>ひっしゃ</rt></ruby>は <ruby>何<rt>なに</rt></ruby>を していますか。",
        "options": [
          "<ruby>野菜<rt>やさい</rt></ruby>を <ruby>食<rt>た</rt></ruby>べないように する",
          "<ruby>夜<rt>よる</rt></ruby> <ruby>遅<rt>おそ</rt></ruby>くまで <ruby>起<rt>お</rt></ruby>きて、<ruby>歩<rt>ある</rt></ruby>く",
          "<ruby>早<rt>はや</rt></ruby>く <ruby>寝<rt>ね</rt></ruby>て、<ruby>歩<rt>ある</rt></ruby>いて、<ruby>肉<rt>にく</rt></ruby>を<ruby>食<rt>た</rt></ruby>べる",
          "<ruby>早<rt>はや</rt></ruby>く <ruby>寝<rt>ね</rt></ruby>て、<ruby>歩<rt>ある</rt></ruby>いて、<ruby>野菜<rt>やさい</rt></ruby>を<ruby>食<rt>た</rt></ruby>べる"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Đọc hiểu thông tin]\n• Dịch nghĩa: Để sống khỏe mạnh mỗi ngày, tác giả đang làm gì? Tôi đang cố gắng đi ngủ sớm, đi bộ và ăn rau.\n• Quy tắc & Loại trừ: Thông tin nằm ở câu 2 và 3 của đoạn văn. Các phương án khác sai lệch về hành động."
      },
      {
        "id": "dk36-2",
        "question": "<ruby>貯金<rt>ちょきん</rt></ruby>は <ruby>毎月<rt>まいつき</rt></ruby> いくら していますか。",
        "options": [
          "<ruby>給料<rt>きゅうりょう</rt></ruby>の 10パーセント",
          "<ruby>給料<rt>きゅうりょう</rt></ruby>の 100パーセント",
          "<ruby>給料<rt>きゅうりょう</rt></ruby>の 1パーセント",
          "<ruby>給料<rt>きゅうりょう</rt></ruby>の 5パーセント"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Đọc hiểu số liệu]\n• Dịch nghĩa: Bạn tiết kiệm bao nhiêu tiền mỗi tháng? 10% tiền lương.\n• Quy tắc & Loại trừ: Thông tin nằm ở câu 7 của đoạn văn. Các phương án khác sai con số."
      },
      {
        "id": "dk36-3",
        "question": "<ruby>将来<rt>しょうらい</rt></ruby>を <ruby>考<rt>かんが</rt></ruby>えて、<ruby>筆者<rt>ひっしゃ</rt></ruby>は <ruby>何<rt>なに</rt></ruby>を しないように していますか。",
        "options": [
          "<ruby>野菜<rt>やさい</rt></ruby>を <ruby>買<rt>か</rt></ruby>わない",
          "<ruby>無駄<rt>むだ</rt></ruby>な <ruby>物<rt>もの</rt></ruby>を <ruby>買<rt>か</rt></ruby>う",
          "<ruby>無駄<rt>むだ</rt></ruby>な <ruby>物<rt>もの</rt></ruby>を <ruby>買<rt>か</rt></ruby>わないように する",
          "<ruby>給料<rt>きゅうりょう</rt></ruby>を <ruby>全部<rt>ぜんぶ</rt></ruby> <ruby>使<rt>つか</rt></ruby>う"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Trung bình | Trọng tâm: Đọc hiểu mục đích]\n• Dịch nghĩa: Nghĩ đến tương lai, tác giả cố gắng không làm gì? Tôi đang cố gắng không mua những thứ lãng phí.\n• Quy tắc & Loại trừ: Thông tin nằm ở câu 8 của đoạn văn. Các phương án khác trái ngược hoặc sai nội dung."
      },
      {
        "id": "dk36-4",
        "question": "<ruby>筆者<rt>ひっしゃ</rt></ruby>の <ruby>生活<rt>せいかつ</rt></ruby>の <ruby>変化<rt>へんか</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>体調<rt>たいちょう</rt></ruby>は <ruby>悪<rt>わる</rt></ruby>くなりました",
          "<ruby>前<rt>まえ</rt></ruby>は <ruby>早<rt>はや</rt></ruby>く <ruby>寝<rt>ね</rt></ruby>ていました",
          "<ruby>今<rt>いま</rt></ruby>は <ruby>生活<rt>せいかつ</rt></ruby>に <ruby>慣<rt>な</rt></ruby>れていません",
          "<ruby>今<rt>いま</rt></ruby>は <ruby>早<rt>はや</rt></ruby>く <ruby>寝<rt>ね</rt></ruby>るように しています"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Câu nào đúng về sự thay đổi cuộc sống của tác giả? Bây giờ tôi đang cố gắng đi ngủ sớm.\n• Quy tắc & Loại trừ: Câu 2 của bài xác nhận việc này. Các câu khác sai về thời gian hoặc trạng thái."
      },
      {
        "id": "dk36-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>を <ruby>書<rt>か</rt></ruby>いた <ruby>人<rt>ひと</rt></ruby>は、<ruby>今<rt>いま</rt></ruby> どうですか。",
        "options": [
          "まだ <ruby>慣<rt>な</rt></ruby>れるように しています",
          "<ruby>生活<rt>せいかつ</rt></ruby>に <ruby>慣<rt>な</rt></ruby>れました",
          "<ruby>生活<rt>せいかつ</rt></ruby>に <ruby>慣<rt>な</rt></ruby>れていません",
          "<ruby>生活<rt>せいかつ</rt></ruby>を <ruby>変<rt>か</rt></ruby>える <ruby>予定<rt>よてい</rt></ruby>です"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Trung bình | Trọng tâm: Kết luận]\n• Dịch nghĩa: Hiện tại tác giả thế nào? Đã quen với cuộc sống.\n• Quy tắc & Loại trừ: Câu cuối cùng của bài khẳng định việc đã quen với cuộc sống. Các phương án khác sai về thì hoặc trạng thái."
      }
    ],
    "translation": "Dạo gần đây, tôi đã chú ý đến sức khỏe và thay đổi lối sống. Trước đây tôi thường thức khuya, nhưng bây giờ tôi đang cố gắng đi ngủ sớm. Tôi cố gắng đi bộ khoảng 30 phút mỗi ngày và ăn thật nhiều rau. Nhờ đó, tình trạng cơ thể tôi đã trở nên rất tốt. Tôi đã có thể làm việc khỏe mạnh mỗi ngày. Tôi cũng đã bắt đầu tiết kiệm tiền. Tôi đang cố gắng tiết kiệm 10% tiền lương mỗi tháng. Nghĩ đến tương lai, tôi đang cố gắng không mua những thứ lãng phí. Ngoài ra, tôi không ăn món đắt tiền ở ngoài mà cố gắng tự nấu ăn. Cuối cùng thì tôi cũng đã quen với cuộc sống mới này.",
    "intro": {
      "id": "dokkai-36-start",
      "lessonId": "bai-36",
      "title": "Đọc hiểu · Bài 36 · Cơ bản",
      "subTitle": "Bài thuyết trình",
      "passage": "<ruby>日本語<rt>にほんご</rt></ruby>で<ruby>発表<rt>はっぴょう</rt></ruby>するとき、前は全部紙に書いて読んでいました。しかし、聞く人の顔が見えませんでした。<ruby>先生<rt>せんせい</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>し、今は<ruby>大事<rt>だいじ</rt></ruby>な<ruby>言葉<rt>ことば</rt></ruby>だけ小さな紙に書き、なるべく前を向いて話すようにしています。",
      "questions": [
        {
          "id": "dk36-start-1",
          "question": "だれに<ruby>相談<rt>そうだん</rt></ruby>しましたか。",
          "options": [
            "<ruby>友達<rt>ともだち</rt></ruby>",
            "父",
            "<ruby>先生<rt>せんせい</rt></ruby>",
            "<ruby>店員<rt>てんいん</rt></ruby>"
          ],
          "correctIdx": 2,
          "explanation": "先生に相談し chỉ người được hỏi ý kiến."
        },
        {
          "id": "dk36-start-2",
          "question": "今はどんな<ruby>工夫<rt>くふう</rt></ruby>をしていますか。",
          "options": [
            "<ruby>全文<rt>ぜんぶん</rt></ruby>を読む",
            "目を閉じる",
            "紙を全く使わない",
            "短いメモを使う"
          ],
          "correctIdx": 3,
          "explanation": "Chỉ ghi từ khóa để có thể nhìn người nghe."
        }
      ],
      "translation": "Trước đây khi thuyết trình bằng tiếng Nhật tôi viết ra giấy rồi đọc toàn bộ, nên không thấy mặt người nghe. Sau khi hỏi ý kiến thầy, giờ tôi chỉ ghi từ quan trọng lên mảnh giấy nhỏ và cố nhìn về phía trước khi nói."
    },
    "challenge": {
      "id": "dokkai-36-plus",
      "lessonId": "bai-36",
      "title": "Đọc hiểu · Bài 36 · Nâng cao",
      "subTitle": "Hành trình tự học nấu ăn khi sống một mình",
      "passage": "春から大学進学のために一人暮らしを始めましたが、<ruby>最初<rt>さいしょ</rt></ruby>は<ruby>料理<rt>りょうり</rt></ruby>がまったくできませんでした。<ruby>実家<rt>じっか</rt></ruby>にいたころは全部母が作っていたため、<ruby>毎日<rt>まいにち</rt></ruby>コンビニの<ruby>弁当<rt>べんとう</rt></ruby>ばかり買うようになってしまったのです。しかし、<ruby>食費<rt>しょくひ</rt></ruby>がかかるうえに<ruby>野菜<rt>やさい</rt></ruby>も足りないので、<ruby>先月<rt>せんげつ</rt></ruby>から<ruby>自分<rt>じぶん</rt></ruby>で少しずつ作るようにしました。\nまず、<ruby>週末<rt>しゅうまつ</rt></ruby>に安いスーパーへ行って、<ruby>季節<rt>きせつ</rt></ruby>の<ruby>野菜<rt>やさい</rt></ruby>と肉をまとめ買いするようにしています。また、難しい<ruby>料理<rt>りょうり</rt></ruby>は選ばず、インターネットで<ruby>簡単<rt>かんたん</rt></ruby>なレシピを調べてから作るようにしています。<ruby>最初<rt>さいしょ</rt></ruby>のころは<ruby>野菜<rt>やさい</rt></ruby>を焦がしたり味が薄すぎたりしましたが、今では早くきれいに切れるようになりました。\nさらに、みそ汁や肉じゃがなど、<ruby>日本<rt>にほん</rt></ruby>の<ruby>家庭料理<rt>かていりょうり</rt></ruby>も<ruby>美味<rt>おい</rt></ruby>しく作れるようになったのです。<ruby>最近<rt>さいきん</rt></ruby>は<ruby>外食<rt>がいしょく</rt></ruby>をほとんどしないようにしているので、<ruby>毎月<rt>まいつき</rt></ruby>のお金も<ruby>以前<rt>いぜん</rt></ruby>よりずっと残るようになりました。<ruby>時々<rt>ときどき</rt></ruby>、母に<ruby>電話<rt>でんわ</rt></ruby>で味のつけ方を聞くと、とても喜んで教えてくれます。これからも<ruby>元気<rt>げんき</rt></ruby>でいられるように、毎日野菜をたくさん食べる<ruby>工夫<rt>くふう</rt></ruby>を続けたいです。",
      "questions": [
        {
          "id": "dk36-plus-1",
          "question": "「私」が<ruby>先月<rt>せんげつ</rt></ruby>から<ruby>自分<rt>じぶん</rt></ruby>で<ruby>料理<rt>りょうり</rt></ruby>を作るようになった<ruby>理由<rt>りゆう</rt></ruby>は何ですか。",
          "options": [
            "<ruby>近所<rt>きんじょ</rt></ruby>のコンビニが閉まって<ruby>弁当<rt>べんとう</rt></ruby>を買えなくなったから",
            "<ruby>弁当<rt>べんとう</rt></ruby>ばかり買っていたらお金がかかるうえに、<ruby>栄養<rt>えいよう</rt></ruby>も足りなかったから",
            "一人暮らしを始めてすぐのころから<ruby>料理<rt>りょうり</rt></ruby>が<ruby>得意<rt>とくい</rt></ruby>だったから",
            "<ruby>実家<rt>じっか</rt></ruby>の母に「毎日料理の<ruby>練習<rt>れんしゅう</rt></ruby>をしなさい」と頼まれたから"
          ],
          "correctIdx": 1,
          "explanation": "Lúc mới sống một mình tác giả toàn mua cơm hộp tiện lợi dẫn đến tốn tiền ăn và thiếu rau, nên từ tháng trước cố gắng tự nấu."
        },
        {
          "id": "dk36-plus-2",
          "question": "<ruby>最近<rt>さいきん</rt></ruby>の「私」の<ruby>生活<rt>せいかつ</rt></ruby>について、正しいのはどれですか。",
          "options": [
            "<ruby>外食<rt>がいしょく</rt></ruby>を減らしてお金が残るようになり、母に味のつけ方も聞いている",
            "まだみそ汁しか作れず、いつも味が薄くなってしまう",
            "毎日高いスーパーへ行くため、<ruby>以前<rt>いぜん</rt></ruby>よりお金が残らない",
            "難しい<ruby>料理<rt>りょうり</rt></ruby>ばかり作っているので、<ruby>時間<rt>じかん</rt></ruby>がかかりすぎる"
          ],
          "correctIdx": 0,
          "explanation": "Hiện nay tác giả nấu được các món gia đình Nhật ngon, hạn chế ăn ngoài nên tiết kiệm được tiền hơn trước và hay gọi điện hỏi mẹ cách nêm gia vị."
        },
        {
          "id": "dk36-plus-3",
          "question": "買い物について、どんなことをするようにしていますか。",
          "options": [
            "<ruby>毎朝<rt>まいあさ</rt></ruby>コンビニで肉だけを買う",
            "一か月分の<ruby>弁当<rt>べんとう</rt></ruby>を<ruby>一度<rt>いちど</rt></ruby>に買う",
            "<ruby>週末<rt>しゅうまつ</rt></ruby>に安い店で肉と<ruby>季節<rt>きせつ</rt></ruby>の<ruby>野菜<rt>やさい</rt></ruby>をまとめて買う",
            "母と毎日高い店へ行く"
          ],
          "correctIdx": 2,
          "explanation": "Người kể chọn siêu thị rẻ và mua gộp thịt cùng rau đúng mùa vào cuối tuần."
        },
        {
          "id": "dk36-plus-4",
          "question": "今、<ruby>料理<rt>りょうり</rt></ruby>を作る前にどんな<ruby>準備<rt>じゅんび</rt></ruby>をしますか。",
          "options": [
            "まず難しい<ruby>家庭料理<rt>かていりょうり</rt></ruby>を選ぶ",
            "外で同じ<ruby>料理<rt>りょうり</rt></ruby>を食べてくる",
            "母に全部作ってもらう",
            "ネットで<ruby>簡単<rt>かんたん</rt></ruby>な作り方を調べる"
          ],
          "correctIdx": 3,
          "explanation": "Người kể tránh món khó, chọn công thức đơn giản rồi tìm hiểu trên mạng trước khi nấu."
        },
        {
          "id": "dk36-plus-5",
          "question": "<ruby>料理<rt>りょうり</rt></ruby>を始めたころと比べて、何ができるようになりましたか。",
          "options": [
            "<ruby>野菜<rt>やさい</rt></ruby>を早くきれいに切り、<ruby>家庭料理<rt>かていりょうり</rt></ruby>も<ruby>上手<rt>じょうず</rt></ruby>に作れる",
            "肉を買わずに毎日弁当だけで<ruby>生活<rt>せいかつ</rt></ruby>できる",
            "母に代わって<ruby>実家<rt>じっか</rt></ruby>の<ruby>食事<rt>しょくじ</rt></ruby>を毎日作れる",
            "難しい<ruby>料理<rt>りょうり</rt></ruby>を調べないで全部作れる"
          ],
          "correctIdx": 0,
          "explanation": "Ban đầu rau bị cháy hoặc món bị nhạt. Bây giờ người kể đã cắt rau khéo và nấu được cả những món gia đình Nhật."
        }
      ],
      "translation": "Từ mùa xuân tôi bắt đầu sống một mình để lên đại học, nhưng ban đầu tôi hoàn toàn không biết nấu ăn. Hồi còn ở nhà bố mẹ thì mọi thứ đều do mẹ nấu, nên tôi đã trở thành thói quen suốt ngày chỉ mua cơm hộp ở cửa hàng tiện lợi. Tuy nhiên, vừa tốn tiền ăn lại vừa thiếu rau nên từ tháng trước tôi cố gắng tự nấu dần dần. Trước hết, cuối tuần tôi cố gắng đi siêu thị giá rẻ mua gộp một thể các loại rau theo mùa và thịt. Ngoài ra, tôi không chọn món khó mà tập thói quen tìm công thức đơn giản trên mạng trước khi nấu. Thời gian đầu tôi hay làm cháy rau hoặc nêm quá nhạt, nhưng bây giờ tôi đã cắt thái nhanh và đẹp được rồi. Hơn nữa, tôi cũng đã có thể nấu ngon các món ăn gia đình Nhật như canh miso hay thịt kho khoai tây. Dạo này tôi cố gắng hầu như không đi ăn ngoài nên tiền hằng tháng cũng dư ra hơn trước nhiều. Thỉnh thoảng gọi điện hỏi mẹ cách nêm nếm gia vị, mẹ rất vui vẻ chỉ cho tôi. Từ nay về sau, để luôn khỏe mạnh, tôi muốn tiếp tục tìm cách ăn thật nhiều rau mỗi ngày."
    }
  },
  {
    "id": "dokkai-37",
    "lessonId": "bai-37",
    "title": "Bài Đọc Hiểu - Bài 37 Minna",
    "subTitle": "Tin tức ngắn về sự kiện cộng đồng / công trình địa phương (Local community news brief)",
    "description": "Đọc đoạn văn ngắn về một dự án xây dựng công viên mới tại địa phương và trả lời các câu hỏi liên quan đến thể bị động.",
    "passage": "<ruby>来月<rt>らいげつ</rt></ruby>、この<ruby>町<rt>まち</rt></ruby>に<ruby>新<rt>あたら</rt></ruby>しい<ruby>公園<rt>こうえん</rt></ruby>が<ruby>作<rt>つく</rt></ruby>られます。この<ruby>公園<rt>こうえん</rt></ruby>は<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>建築家<rt>けんちくか</rt></ruby>によって<ruby>設計<rt>せっけい</rt></ruby>されました。たくさんの<ruby>木<rt>き</rt></ruby>が<ruby>植<rt>う</rt></ruby>えられますから、<ruby>夏<rt>なつ</rt></ruby>でも<ruby>涼<rt>すず</rt></ruby>しいです。<ruby>公園<rt>こうえん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>には、<ruby>子供<rt>こども</rt></ruby>たちが<ruby>遊<rt>あそ</rt></ruby>べる<ruby>場所<rt>ばしょ</rt></ruby>も<ruby>作<rt>つく</rt></ruby>られます。<ruby>広<rt>ひろ</rt></ruby>い<ruby>広場<rt>ひろば</rt></ruby>では、<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>様々<rt>さまざま</rt></ruby>な<ruby>音楽<rt>おんがく</rt></ruby><ruby>会<rt>かい</rt></ruby>や<ruby>展示<rt>てんじ</rt></ruby>が<ruby>行<rt>おこな</rt></ruby>われる<ruby>予定<rt>よてい</rt></ruby>です。また、<ruby>夜<rt>よる</rt></ruby>は<ruby>美<rt>うつく</rt></ruby>しい<ruby>電気<rt>でんき</rt></ruby>が<ruby>点<rt>つ</rt></ruby>けられますから、<ruby>散歩<rt>さんぽ</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>も<ruby>安心<rt>あんしん</rt></ruby>です。この<ruby>公園<rt>こうえん</rt></ruby>は、<ruby>町<rt>まち</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>たちに<ruby>愛<rt>あい</rt></ruby>される<ruby>場所<rt>ばしょ</rt></ruby>にしたいと<ruby>思<rt>おも</rt></ruby>われています。<ruby>開園<rt>かいえん</rt></ruby>したら、ぜひ<ruby>家族<rt>かぞく</rt></ruby>と<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>遊<rt>あそ</rt></ruby>びに<ruby>行<rt>い</rt></ruby>ってください。",
    "questions": [
      {
        "id": "dk37-1",
        "question": "この<ruby>公園<rt>こうえん</rt></ruby>は だれに <ruby>設計<rt>せっけい</rt></ruby>されましたか。",
        "options": [
          "<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>建築家<rt>けんちくか</rt></ruby>",
          "<ruby>子供<rt>こども</rt></ruby>たち",
          "<ruby>町<rt>まち</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>たち",
          "<ruby>家族<rt>かぞく</rt></ruby>"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Xác định tác nhân bị động]\n• Dịch nghĩa: Công viên này được thiết kế bởi ai?\n• Quy tắc & Loại trừ: Dựa vào câu 「この公園は有名な建築家によって設計されました」, chọn phương án 「有名な建築家」."
      },
      {
        "id": "dk37-2",
        "question": "<ruby>夏<rt>なつ</rt></ruby>でも <ruby>涼<rt>すず</rt></ruby>しい <ruby>理由<rt>りゆう</rt></ruby>は <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "<ruby>子供<rt>こども</rt></ruby>たちが<ruby>遊<rt>あそ</rt></ruby>べるから",
          "<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>建築家<rt>けんちくか</rt></ruby>が<ruby>設計<rt>せっけい</rt></ruby>したから",
          "<ruby>夜<rt>よる</rt></ruby>に<ruby>電気<rt>でんき</rt></ruby>があるから",
          "たくさんの<ruby>木<rt>き</rt></ruby>が<ruby>植<rt>う</rt></ruby>えられるから"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Lý do | Độ khó: Trung bình | Trọng tâm: Liên kết nguyên nhân kết quả]\n• Dịch nghĩa: Tại sao mùa hè vẫn mát mẻ?\n• Quy tắc & Loại trừ: Dựa vào câu 「たくさんの木が植えられますから、夏でも涼しいです」, chọn phương án 「たくさんの木が植えられるから」."
      },
      {
        "id": "dk37-3",
        "question": "<ruby>本文<rt>ほんぶん</rt></ruby>に <ruby>書<rt>か</rt></ruby>いていないことは <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "<ruby>公園<rt>こうえん</rt></ruby>は<ruby>来月<rt>らいげつ</rt></ruby><ruby>作<rt>つく</rt></ruby>られる",
          "<ruby>公園<rt>こうえん</rt></ruby>で<ruby>料理<rt>りょうり</rt></ruby>が<ruby>作<rt>つく</rt></ruby>られる",
          "<ruby>公園<rt>こうえん</rt></ruby>に<ruby>木<rt>き</rt></ruby>が<ruby>植<rt>う</rt></ruby>えられる",
          "<ruby>公園<rt>こうえん</rt></ruby>に<ruby>子供<rt>こども</rt></ruby>の<ruby>遊<rt>あそ</rt></ruby>び<ruby>場<rt>じょう</rt></ruby>がある"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Phủ định | Độ khó: Trung bình | Trọng tâm: Loại trừ thông tin sai]\n• Dịch nghĩa: Điều gì không được viết trong bài?\n• Quy tắc & Loại trừ: Bài không nhắc đến việc nấu ăn trong công viên, các thông tin khác đều có trong bài."
      },
      {
        "id": "dk37-4",
        "question": "<ruby>新<rt>あたら</rt></ruby>しい <ruby>公園<rt>こうえん</rt></ruby>についての <ruby>説明<rt>せつめい</rt></ruby>で、<ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>公園<rt>こうえん</rt></ruby>は<ruby>町<rt>まち</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>に<ruby>愛<rt>あい</rt></ruby>される<ruby>場所<rt>ばしょ</rt></ruby>になる<ruby>予定<rt>よてい</rt></ruby>です",
          "<ruby>公園<rt>こうえん</rt></ruby>はもう<ruby>完成<rt>かんせい</rt></ruby>しました",
          "<ruby>夜<rt>よる</rt></ruby>は<ruby>暗<rt>くら</rt></ruby>い<ruby>公園<rt>こうえん</rt></ruby>です",
          "<ruby>公園<rt>こうえん</rt></ruby>は<ruby>冬<rt>ふゆ</rt></ruby>だけ<ruby>涼<rt>すず</rt></ruby>しいです"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Hiểu nội dung tổng quát]\n• Dịch nghĩa: Câu nào đúng về công viên mới?\n• Quy tắc & Loại trừ: Dựa vào câu 「町の人たちに愛される場所にしたいと思われています」, chọn phương án 「公園は町の人に愛される場所になる予定です」."
      },
      {
        "id": "dk37-5",
        "question": "この<ruby>公園<rt>こうえん</rt></ruby>について、<ruby>何<rt>なに</rt></ruby>が <ruby>言<rt>い</rt></ruby>われていますか。",
        "options": [
          "<ruby>夜<rt>よる</rt></ruby>は<ruby>行<rt>い</rt></ruby>かないほうがいいです",
          "<ruby>木<rt>き</rt></ruby>は<ruby>植<rt>う</rt></ruby>えられません",
          "<ruby>家族<rt>かぞく</rt></ruby>と<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>行<rt>い</rt></ruby>くといいです",
          "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>行<rt>い</rt></ruby>くべきです"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Lời khuyên trong bài]\n• Dịch nghĩa: Điều gì được nói về công viên này?\n• Quy tắc & Loại trừ: Dựa vào câu cuối 「ぜひ家族と一緒に遊びに行ってください」, chọn phương án 「家族と一緒に行くといいです」."
      }
    ],
    "translation": "Tháng sau, một công viên mới sẽ được xây dựng tại thị trấn này. Công viên này được thiết kế bởi một kiến trúc sư nổi tiếng. Vì nhiều cây xanh sẽ được trồng nên dù là mùa hè cũng rất mát mẻ. Bên trong công viên cũng sẽ được xây dựng nơi để trẻ em vui chơi. Tại quảng trường rộng lớn, nhiều buổi hòa nhạc và triển lãm dự kiến sẽ được tổ chức vào cuối tuần. Ngoài ra, vào ban đêm những ánh đèn đẹp sẽ được thắp sáng nên người đi dạo cũng rất yên tâm. Công viên này được mong đợi sẽ trở thành một nơi được người dân thị trấn yêu mến. Khi công viên mở cửa, nhất định hãy đi chơi cùng với gia đình nhé.",
    "intro": {
      "id": "dokkai-37-start",
      "lessonId": "bai-37",
      "title": "Đọc hiểu · Bài 37 · Cơ bản",
      "subTitle": "Đặt chỗ",
      "passage": "川のそばの席をお願いしたら、店の人に「窓の近くは<ruby>二人<rt>ふたり</rt></ruby>までです。三人以上なら奥の席になります」と言われました。<ruby>当日<rt>とうじつ</rt></ruby>、<ruby>友達<rt>ともだち</rt></ruby>が一人来られなくなって<ruby>二人<rt>ふたり</rt></ruby>になったので、空いていた窓の近くに変えてもらいました。",
      "questions": [
        {
          "id": "dk37-start-1",
          "question": "窓の近くには<ruby>何人<rt>なんにん</rt></ruby>まで座れますか。",
          "options": [
            "<ruby>三人<rt>さんにん</rt></ruby>",
            "<ruby>二人<rt>ふたり</rt></ruby>",
            "<ruby>一人<rt>ひとり</rt></ruby>",
            "<ruby>四人<rt>よにん</rt></ruby>"
          ],
          "correctIdx": 1,
          "explanation": "二人まで là tối đa hai người."
        },
        {
          "id": "dk37-start-2",
          "question": "<ruby>最初<rt>さいしょ</rt></ruby>は<ruby>何人<rt>なんにん</rt></ruby>で行く<ruby>予定<rt>よてい</rt></ruby>でしたか。",
          "options": [
            "<ruby>三人<rt>さんにん</rt></ruby>",
            "<ruby>二人<rt>ふたり</rt></ruby>",
            "<ruby>四人<rt>よにん</rt></ruby>",
            "<ruby>一人<rt>ひとり</rt></ruby>"
          ],
          "correctIdx": 0,
          "explanation": "Còn hai sau khi một người hủy, ban đầu là ba."
        }
      ],
      "translation": "Tôi xin chỗ gần sông thì nhân viên nói bàn cạnh cửa sổ chỉ dành cho tối đa hai người, từ ba người phải ngồi phía trong. Hôm đó một người bạn không đến được nên chỉ còn hai người. Tôi nhờ đổi sang chỗ trống cạnh cửa sổ."
    },
    "challenge": {
      "id": "dokkai-37-plus",
      "lessonId": "bai-37",
      "title": "Đọc hiểu · Bài 37 · Nâng cao",
      "subTitle": "Con phố cũ trở thành phố đi bộ xanh mát",
      "passage": "私が住んでいる駅の<ruby>南側<rt>みなみがわ</rt></ruby>には、<ruby>最近<rt>さいきん</rt></ruby>とてもきれいになった「緑の通り」という<ruby>散歩道<rt>さんぽみち</rt></ruby>があります。<ruby>数年前<rt>すうねんまえ</rt></ruby>まで、この通りは車がたくさん通っていたため、いつも大きな音と悪い<ruby>空気<rt>くうき</rt></ruby>に悩まされていました。道も狭く、歩いている人が<ruby>自転車<rt>じてんしゃ</rt></ruby>とぶつかりそうになることもあったそうです。\nそこで二年前、市と町の人たちの<ruby>会議<rt>かいぎ</rt></ruby>で新しい<ruby>計画<rt>けいかく</rt></ruby>が決められ、この道は車が入らない歩く人だけの<ruby>安全<rt>あんぜん</rt></ruby>な道に変えられました。道の<ruby>両側<rt>りょうがわ</rt></ruby>には桜の木が植えられ、ところどころに休むための木のベンチも置かれました。今では、<ruby>会社<rt>かいしゃ</rt></ruby>からの帰りの人や小さな子ども連れの<ruby>家族<rt>かぞく</rt></ruby>に<ruby>毎日<rt>まいにち</rt></ruby>のように<ruby>利用<rt>りよう</rt></ruby>されています。\n<ruby>週末<rt>しゅうまつ</rt></ruby>には通りの<ruby>広場<rt>ひろば</rt></ruby>で<ruby>音楽会<rt>おんがくかい</rt></ruby>や<ruby>野菜<rt>やさい</rt></ruby>の<ruby>市場<rt>いちば</rt></ruby>が開かれ、とてもにぎやかです。この<ruby>変化<rt>へんか</rt></ruby>はテレビのニュースでも<ruby>紹介<rt>しょうかい</rt></ruby>され、今では他の町からもたくさんの人が見に来るほどです。<ruby>先日<rt>せんじつ</rt></ruby>、この通りにある<ruby>喫茶店<rt>きっさてん</rt></ruby>の<ruby>主人<rt>しゅじん</rt></ruby>から「お客さんが増えて<ruby>本当<rt>ほんとう</rt></ruby>に助かっている」という話を聞きました。<ruby>地域<rt>ちいき</rt></ruby>のみんなに愛されているこの通りを、私も<ruby>毎朝<rt>まいあさ</rt></ruby>や<ruby>夕方<rt>ゆうがた</rt></ruby>に<ruby>散歩<rt>さんぽ</rt></ruby>するのが楽しみです。",
      "questions": [
        {
          "id": "dk37-plus-1",
          "question": "どうして道を変えることになりましたか。",
          "options": [
            "テレビで町を<ruby>紹介<rt>しょうかい</rt></ruby>したかったから",
            "桜が多くて車が通れなかったから",
            "音や<ruby>空気<rt>くうき</rt></ruby>の<ruby>問題<rt>もんだい</rt></ruby>があり、歩く人にも危なかったから",
            "<ruby>広場<rt>ひろば</rt></ruby>の<ruby>音楽会<rt>おんがくかい</rt></ruby>がうるさかったから"
          ],
          "correctIdx": 2,
          "explanation": "Xe cộ gây tiếng ồn và ô nhiễm, đường hẹp khiến người đi bộ dễ va chạm."
        },
        {
          "id": "dk37-plus-2",
          "question": "<ruby>喫茶店<rt>きっさてん</rt></ruby>の<ruby>主人<rt>しゅじん</rt></ruby>にとってよかったことは何ですか。",
          "options": [
            "車で店の前まで来られるようになったこと",
            "人が少なくなり、<ruby>仕事<rt>しごと</rt></ruby>が楽になったこと",
            "店で毎日音楽会が開かれるようになったこと",
            "通りが<ruby>人気<rt>にんき</rt></ruby>になって、店に来る人も増えたこと"
          ],
          "correctIdx": 3,
          "explanation": "Sau khi phố đi bộ thu hút nhiều người, chủ quán vui vì có thêm khách."
        },
        {
          "id": "dk37-plus-3",
          "question": "新しい道の<ruby>計画<rt>けいかく</rt></ruby>はいつ、だれが決めましたか。",
          "options": [
            "<ruby>数年前<rt>すうねんまえ</rt></ruby>、<ruby>自転車<rt>じてんしゃ</rt></ruby>に乗る人だけで決めた",
            "二年前、市と町の人たちが話し合って決めた",
            "<ruby>先週<rt>せんしゅう</rt></ruby>、<ruby>喫茶店<rt>きっさてん</rt></ruby>の<ruby>主人<rt>しゅじん</rt></ruby>が<ruby>一人<rt>ひとり</rt></ruby>で決めた",
            "テレビのニュースを見た人が昨日決めた"
          ],
          "correctIdx": 1,
          "explanation": "Kế hoạch được thống nhất trong cuộc họp giữa chính quyền thành phố và cư dân hai năm trước."
        },
        {
          "id": "dk37-plus-4",
          "question": "歩いていて少し休みたい人に<ruby>便利<rt>べんり</rt></ruby>になった点はどれですか。",
          "options": [
            "道の真ん中まで車で入れる",
            "道のあちこちに木のベンチがある",
            "駅の北側に新しい道ができた",
            "<ruby>広場<rt>ひろば</rt></ruby>に毎朝市場が開かれる"
          ],
          "correctIdx": 1,
          "explanation": "Những băng ghế gỗ được đặt rải rác dọc đường để người đi bộ có thể nghỉ."
        },
        {
          "id": "dk37-plus-5",
          "question": "<ruby>音楽<rt>おんがく</rt></ruby>を楽しんだり、<ruby>野菜<rt>やさい</rt></ruby>を買ったりしたい人はいつ、どこへ行けばいいですか。",
          "options": [
            "<ruby>毎晩<rt>まいばん</rt></ruby>、<ruby>喫茶店<rt>きっさてん</rt></ruby>の中へ",
            "<ruby>週末<rt>しゅうまつ</rt></ruby>に市の<ruby>会議室<rt>かいぎしつ</rt></ruby>へ",
            "<ruby>平日<rt>へいじつ</rt></ruby>の朝に駅の<ruby>北口<rt>きたぐち</rt></ruby>へ",
            "<ruby>週末<rt>しゅうまつ</rt></ruby>に通りの<ruby>広場<rt>ひろば</rt></ruby>へ"
          ],
          "correctIdx": 3,
          "explanation": "Buổi hòa nhạc và chợ rau đều diễn ra ở quảng trường trên phố vào cuối tuần."
        }
      ],
      "translation": "Ở phía nam nhà ga nơi tôi sống có một con đường dạo bộ tên là \"Phố Xanh\" mới trở nên rất đẹp gần đây. Cho đến vài năm trước, vì có rất nhiều ô tô chạy qua con phố này nên người dân luôn bị làm phiền bởi tiếng ồn lớn và không khí ô nhiễm. Nghe nói đường cũng hẹp nên có lúc người đi bộ suýt va chạm với xe đạp. Thế rồi hai năm trước, trong cuộc họp giữa chính quyền thành phố và người dân thị trấn, một kế hoạch mới đã được quyết định, và con đường này được chuyển thành con đường an toàn chỉ dành cho người đi bộ không có ô tô đi vào. Hai bên đường được trồng cây anh đào, và rải rác cũng được đặt những chiếc ghế gỗ để nghỉ chân. Hiện nay, con phố được những người đi làm về và các gia đình có con nhỏ sử dụng gần như mỗi ngày. Cuối tuần tại quảng trường của phố còn có buổi hòa nhạc và chợ rau được tổ chức nên rất nhộn nhịp. Sự thay đổi này cũng được giới thiệu trên bản tin truyền hình, đến mức hiện nay có rất nhiều người từ các thị trấn khác cũng đến xem. Hôm trước tôi nghe ông chủ quán cà phê trên con phố này kể rằng: \"Khách tăng lên nên thật sự đỡ lắm\". Tôi cũng rất thích đi dạo mỗi sáng và chiều tối trên con phố được mọi người trong khu vực yêu mến này."
    }
  },
  {
    "id": "dokkai-38",
    "lessonId": "bai-38",
    "title": "Bài Đọc Hiểu - Bài 38 Minna",
    "subTitle": "Bài chia sẻ kinh nghiệm học tiếng Nhật trên blog (Japanese study blog post)",
    "description": "Đọc đoạn văn về kinh nghiệm học tiếng Nhật và trả lời các câu hỏi liên quan đến cấu trúc danh từ hóa động từ.",
    "passage": "みなさん、こんにちは。わたしは <ruby>日本語<rt>にほんご</rt></ruby>を <ruby>勉強<rt>べんきょう</rt></ruby>するのが <ruby>好<rt>す</rt></ruby>きです。<ruby>毎日<rt>まいにち</rt></ruby> <ruby>漢字<rt>かんじ</rt></ruby>を <ruby>覚<rt>おぼ</rt></ruby>えるのは <ruby>大変<rt>たいへん</rt></ruby>ですが、<ruby>新<rt>あたら</rt></ruby>しい <ruby>言葉<rt>ことば</rt></ruby>を <ruby>使<rt>つか</rt></ruby>うのは とても <ruby>楽<rt>たの</rt></ruby>しいです。<ruby>先週<rt>せんしゅう</rt></ruby>、<ruby>本屋<rt>ほんや</rt></ruby>で <ruby>新<rt>あたら</rt></ruby>しい <ruby>辞書<rt>じしょ</rt></ruby>を <ruby>買<rt>か</rt></ruby>うのを <ruby>忘<rt>わす</rt></ruby>れましたから、<ruby>明日<rt>あした</rt></ruby>は <ruby>必<rt>かなら</rt></ruby>ず <ruby>買<rt>か</rt></ruby>うように します。<ruby>日本語<rt>にほんご</rt></ruby>で <ruby>話<rt>はな</rt></ruby>すのは まだ <ruby>下手<rt>へた</rt></ruby>ですが、<ruby>毎日<rt>まいにち</rt></ruby> <ruby>声<rt>こえ</rt></ruby>を <ruby>出<rt>だ</rt></ruby>して <ruby>練習<rt>れんしゅう</rt></ruby>するのを <ruby>忘<rt>わす</rt></ruby>れません。わたしが <ruby>日本<rt>にほん</rt></ruby>へ <ruby>来<rt>き</rt></ruby>てから ずっと <ruby>勉強<rt>べんきょう</rt></ruby>しているのを <ruby>知<rt>し</rt></ruby>っている <ruby>友達<rt>ともだち</rt></ruby>が、よく <ruby>会話<rt>かいわ</rt></ruby>の <ruby>練習<rt>れんしゅう</rt></ruby>を <ruby>手伝<rt>てつだ</rt></ruby>ってくれます。<ruby>親切<rt>しんせつ</rt></ruby>な <ruby>友達<rt>ともだち</rt></ruby>に <ruby>本当<rt>ほんとう</rt></ruby>に <ruby>感謝<rt>かんしゃ</rt></ruby>しています。",
    "questions": [
      {
        "id": "dk38-1",
        "question": "この <ruby>人<rt>ひと</rt></ruby>は <ruby>何<rt>なに</rt></ruby>を <ruby>忘<rt>わす</rt></ruby>れましたか。",
        "options": [
          "<ruby>漢字<rt>かんじ</rt></ruby>を <ruby>覚<rt>おぼ</rt></ruby>えること",
          "<ruby>練習<rt>れんしゅう</rt></ruby>すること",
          "<ruby>日本語<rt>にほんご</rt></ruby>を <ruby>勉強<rt>べんきょう</rt></ruby>すること",
          "<ruby>新<rt>あたら</rt></ruby>しい <ruby>辞書<rt>じしょ</rt></ruby>を <ruby>買<rt>か</rt></ruby>うこと"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: V-るのを忘れる]\n• Dịch nghĩa: Người này đã quên việc gì?\n• Quy tắc & Loại trừ: Trong bài có câu 「先週、新しい辞書を買うのを忘れました」, nên đáp án là mua từ điển."
      },
      {
        "id": "dk38-2",
        "question": "<ruby>明日<rt>あした</rt></ruby>、この <ruby>人<rt>ひと</rt></ruby>は <ruby>何<rt>なに</rt></ruby>を しますか。",
        "options": [
          "<ruby>漢字<rt>かんじ</rt></ruby>を <ruby>覚<rt>おぼ</rt></ruby>えます",
          "<ruby>辞書<rt>じしょ</rt></ruby>を <ruby>買<rt>か</rt></ruby>います",
          "<ruby>日本語<rt>にほんご</rt></ruby>を <ruby>練習<rt>れんしゅう</rt></ruby>します",
          "<ruby>友達<rt>ともだち</rt></ruby>と <ruby>話<rt>はな</rt></ruby>します"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Trình tự | Độ khó: Trung bình | Trọng tâm: V-るようにします]\n• Dịch nghĩa: Ngày mai người này sẽ làm gì?\n• Quy tắc & Loại trừ: Bài viết nói 「明日は買うようにします」 (Ngày mai tôi sẽ cố gắng mua), ám chỉ việc mua từ điển."
      },
      {
        "id": "dk38-3",
        "question": "この <ruby>人<rt>ひと</rt></ruby>の <ruby>日本語<rt>にほんご</rt></ruby>の <ruby>話<rt>はな</rt></ruby>す <ruby>力<rt>ちから</rt></ruby>は どうですか。",
        "options": [
          "まだ <ruby>下手<rt>へた</rt></ruby>です",
          "<ruby>全然<rt>ぜんぜん</rt></ruby> <ruby>話<rt>はな</rt></ruby>せません",
          "<ruby>毎日<rt>まいにち</rt></ruby> <ruby>練習<rt>れんしゅう</rt></ruby>して <ruby>上手<rt>じょうず</rt></ruby>になりました",
          "とても <ruby>上手<rt>じょうず</rt></ruby>です"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Bẫy phủ định | Độ khó: Dễ | Trọng tâm: Tính từ chỉ năng lực]\n• Dịch nghĩa: Khả năng nói tiếng Nhật của người này thế nào?\n• Quy tắc & Loại trừ: Bài viết ghi rõ 「日本語で話すのはまだ下手です」, nên đáp án là vẫn còn kém."
      },
      {
        "id": "dk38-4",
        "question": "<ruby>筆者<rt>ひっしゃ</rt></ruby>の <ruby>日本語<rt>にほんご</rt></ruby>の <ruby>勉強<rt>べんきょう</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>毎日<rt>まいにち</rt></ruby> <ruby>練習<rt>れんしゅう</rt></ruby>するのを <ruby>忘<rt>わす</rt></ruby>れます",
          "<ruby>友達<rt>ともだち</rt></ruby>は <ruby>日本語<rt>にほんご</rt></ruby>を <ruby>勉強<rt>べんきょう</rt></ruby>していません",
          "<ruby>漢字<rt>かんじ</rt></ruby>を <ruby>覚<rt>おぼ</rt></ruby>えるのは <ruby>楽<rt>たの</rt></ruby>しいですが、<ruby>大変<rt>たいへん</rt></ruby>です",
          "<ruby>辞書<rt>じしょ</rt></ruby>は <ruby>先週<rt>せんしゅう</rt></ruby> <ruby>買<rt>か</rt></ruby>いました"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Nội dung nào đúng với bài đọc?\n• Quy tắc & Loại trừ: Câu đầu tiên khớp với 「毎日漢字を覚えるのは大変ですが、楽しいです」, các câu khác đều sai thông tin."
      },
      {
        "id": "dk38-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>を <ruby>書<rt>か</rt></ruby>いた <ruby>人<rt>ひと</rt></ruby>は、<ruby>何<rt>なに</rt></ruby>を <ruby>忘<rt>わす</rt></ruby>れませんか。",
        "options": [
          "<ruby>漢字<rt>かんじ</rt></ruby>を <ruby>覚<rt>おぼ</rt></ruby>えること",
          "<ruby>日本語<rt>にほんご</rt></ruby>を <ruby>練習<rt>れんしゅう</rt></ruby>すること",
          "<ruby>辞書<rt>じしょ</rt></ruby>を <ruby>買<rt>か</rt></ruby>うこと",
          "<ruby>友達<rt>ともだち</rt></ruby>に <ruby>感謝<rt>かんしゃ</rt></ruby>すること"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Trung bình | Trọng tâm: Phủ định của quên]\n• Dịch nghĩa: Người này không quên việc gì?\n• Quy tắc & Loại trừ: Bài viết nói 「毎日練習するのを忘れません」, nên đáp án là việc luyện tập mỗi ngày."
      }
    ],
    "translation": "Chào mọi người. Tôi thích học tiếng Nhật. Mỗi ngày việc nhớ Kanji tuy vất vả nhưng việc sử dụng từ mới rất vui. Tuần trước, tôi đã quên mua từ điển mới ở hiệu sách, nên ngày mai tôi nhất định sẽ cố gắng mua. Việc nói tiếng Nhật tôi vẫn còn kém, nhưng tôi không quên việc phát âm thành tiếng và luyện tập mỗi ngày. Những người bạn biết tôi đã luôn học từ khi đến Nhật thường giúp tôi luyện tập hội thoại. Tôi thực sự rất cảm ơn những người bạn tốt bụng ấy.",
    "intro": {
      "id": "dokkai-38-start",
      "lessonId": "bai-38",
      "title": "Đọc hiểu · Bài 38 · Cơ bản",
      "subTitle": "Nhóm học",
      "passage": "<ruby>勉強会<rt>べんきょうかい</rt></ruby>では<ruby>一人<rt>ひとり</rt></ruby>ずつ<ruby>問題<rt>もんだい</rt></ruby>を作って、ほかの人に答えてもらいます。正しい答えを言うだけではなく、<ruby>間違<rt>まちが</rt></ruby>った答えがなぜだめかも<ruby>説明<rt>せつめい</rt></ruby>します。人に教えるために調べると、<ruby>自分<rt>じぶん</rt></ruby>の分からない所がよく分かります。<ruby>説明<rt>せつめい</rt></ruby>するのは<ruby>大変<rt>たいへん</rt></ruby>ですが、楽しいです。",
      "questions": [
        {
          "id": "dk38-start-1",
          "question": "<ruby>問題<rt>もんだい</rt></ruby>を作るのはだれですか。",
          "options": [
            "答えを<ruby>間違<rt>まちが</rt></ruby>えた人だけ",
            "<ruby>勉強会<rt>べんきょうかい</rt></ruby>の人が<ruby>一人<rt>ひとり</rt></ruby>ずつ",
            "初めて来た人だけ",
            "先生一人だけ"
          ],
          "correctIdx": 1,
          "explanation": "一人ずつ cho biết từng thành viên lần lượt ra đề."
        },
        {
          "id": "dk38-start-2",
          "question": "<ruby>問題<rt>もんだい</rt></ruby>を作る人にも役に立つのはなぜですか。",
          "options": [
            "<ruby>自分<rt>じぶん</rt></ruby>の弱い所に気づくから",
            "<ruby>一人<rt>ひとり</rt></ruby>で休めるから",
            "答えを覚えなくていいから",
            "<ruby>説明<rt>せつめい</rt></ruby>しなくていいから"
          ],
          "correctIdx": 0,
          "explanation": "Khi giải thích cho người khác sẽ phát hiện phần mình chưa hiểu."
        }
      ],
      "translation": "Ở nhóm học, từng người ra câu hỏi để những người khác trả lời. Ngoài nêu đáp án đúng, chúng tôi còn giải thích vì sao đáp án sai không phù hợp. Tra cứu để dạy người khác giúp mình nhận rõ những chỗ mình chưa hiểu. Giải thích tuy vất vả nhưng vui."
    },
    "challenge": {
      "id": "dokkai-38-plus",
      "lessonId": "bai-38",
      "title": "Đọc hiểu · Bài 38 · Nâng cao",
      "subTitle": "Trải nghiệm dạy em nhỏ đọc sách",
      "passage": "<ruby>先月<rt>せんげつ</rt></ruby>から、毎週土曜日におばの家へ行って、六歳のいとこの健ちゃんが本を読むのを<ruby>手伝<rt>てつだ</rt></ruby>っています。健ちゃんは<ruby>来年<rt>らいねん</rt></ruby>の春に<ruby>小学校<rt>しょうがっこう</rt></ruby>へ入りますが、まだひらがなを読むのが<ruby>苦手<rt>にがて</rt></ruby>なのです。<ruby>最初<rt>さいしょ</rt></ruby>、私は机に向かって<ruby>文字<rt>もじ</rt></ruby>を教えるのは<ruby>簡単<rt>かんたん</rt></ruby>だと思っていましたが、<ruby>実際<rt>じっさい</rt></ruby>は違いました。\n小さな子どもが同じ<ruby>部屋<rt>へや</rt></ruby>にずっと座っているのはとても難しいことだったのです。健ちゃんは絵を見たり描いたりするのが<ruby>大好<rt>だいす</rt></ruby>きなので、私は<ruby>図書館<rt>としょかん</rt></ruby>から<ruby>動物<rt>どうぶつ</rt></ruby>の絵がきれいな<ruby>絵本<rt>えほん</rt></ruby>を借りてくることにしました。また、私が全部読むのをやめて、一ページずつ<ruby>交代<rt>こうたい</rt></ruby>で声に出して読むことにしました。\nすると、健ちゃんは<ruby>自分<rt>じぶん</rt></ruby>の番が来るのを楽しみに待つようになり、<ruby>間違<rt>まちが</rt></ruby>えても<ruby>笑顔<rt>えがお</rt></ruby>で読み続けました。<ruby>先週<rt>せんしゅう</rt></ruby>、健ちゃんが初めて<ruby>一人<rt>ひとり</rt></ruby>で短いページを<ruby>最後<rt>さいご</rt></ruby>まで読めたのを聞いて、おばも私も<ruby>本当<rt>ほんとう</rt></ruby>に驚きました。子どもに何かを教えるのには<ruby>時間<rt>じかん</rt></ruby>がかかりますが、少しずつできるようになる姿を見るのはうれしいものです。これからも毎週土曜日に、新しい<ruby>絵本<rt>えほん</rt></ruby>を<ruby>一緒<rt>いっしょ</rt></ruby>に読むのが楽しみです。",
      "questions": [
        {
          "id": "dk38-plus-1",
          "question": "健ちゃんが本を読むのを続けられるように、「私」はどう<ruby>工夫<rt>くふう</rt></ruby>しましたか。",
          "options": [
            "<ruby>間違<rt>まちが</rt></ruby>えてはいけないので、短いページを<ruby>一人<rt>ひとり</rt></ruby>で読ませるのをやめた",
            "健ちゃんが好きな絵のある本を選び、<ruby>交代<rt>こうたい</rt></ruby>で一ページずつ読むようにした",
            "健ちゃんに全部読ませるのはやめて、「私」が<ruby>最後<rt>さいご</rt></ruby>まで読んで聞かせた",
            "<ruby>小学校<rt>しょうがっこう</rt></ruby>へ入る前なので、机にずっと座って<ruby>文字<rt>もじ</rt></ruby>を<ruby>何度<rt>なんど</rt></ruby>も書かせた"
          ],
          "correctIdx": 1,
          "explanation": "Nhận thấy bé thích tranh vẽ nhưng khó ngồi yên học chữ khô khan, tác giả mượn sách tranh động vật đẹp và đổi sang đọc luân phiên từng trang để bé háo hức chờ đến lượt."
        },
        {
          "id": "dk38-plus-2",
          "question": "<ruby>最初<rt>さいしょ</rt></ruby>のころと<ruby>先週<rt>せんしゅう</rt></ruby>を比べて、どんな<ruby>変化<rt>へんか</rt></ruby>がありましたか。",
          "options": [
            "おばが本を借りてくるようになり、「私」は<ruby>土曜日<rt>どようび</rt></ruby>に<ruby>手伝<rt>てつだ</rt></ruby>いに行かなくなった",
            "健ちゃんは絵を描くのが嫌いになり、<ruby>文字<rt>もじ</rt></ruby>だけの本を読むようになった",
            "ひらがなを読むのが<ruby>苦手<rt>にがて</rt></ruby>だった健ちゃんが、<ruby>一人<rt>ひとり</rt></ruby>で短いページを読めるようになった",
            "「私」は子どもに教えるのはやはり<ruby>簡単<rt>かんたん</rt></ruby>だと考えるようになった"
          ],
          "correctIdx": 2,
          "explanation": "Lúc đầu Ken-chan còn đọc yếu hiragana và khó ngồi yên, nhưng tuần trước bé đã lần đầu tự đọc hết được một trang ngắn khiến cả dì và tác giả bất ngờ."
        },
        {
          "id": "dk38-plus-3",
          "question": "子どもに字を教えてみて、どんなことに気づきましたか。",
          "options": [
            "健ちゃんは絵を見るのが嫌いなこと",
            "子どもは<ruby>一人<rt>ひとり</rt></ruby>で<ruby>勉強<rt>べんきょう</rt></ruby>するほうが好きなこと",
            "健ちゃんは長い文をすぐ読めること",
            "小さい子は同じ<ruby>場所<rt>ばしょ</rt></ruby>に長く座っているのが難しいこと"
          ],
          "correctIdx": 3,
          "explanation": "Người kể từng nghĩ dạy chữ tại bàn rất dễ, nhưng trẻ nhỏ khó ngồi yên lâu."
        },
        {
          "id": "dk38-plus-4",
          "question": "健ちゃんはいつ<ruby>小学校<rt>しょうがっこう</rt></ruby>に入りますか。",
          "options": [
            "<ruby>今年<rt>ことし</rt></ruby>の秋",
            "<ruby>先月<rt>せんげつ</rt></ruby>の<ruby>土曜日<rt>どようび</rt></ruby>",
            "<ruby>来週<rt>らいしゅう</rt></ruby>の<ruby>土曜日<rt>どようび</rt></ruby>",
            "<ruby>来年<rt>らいねん</rt></ruby>の春"
          ],
          "correctIdx": 3,
          "explanation": "Tháng trước là lúc hai người bắt đầu tập đọc, còn mùa xuân năm sau mới là lúc Ken vào tiểu học."
        },
        {
          "id": "dk38-plus-5",
          "question": "読み方を変えたあと、健ちゃんは字を<ruby>間違<rt>まちが</rt></ruby>えるとどうしましたか。",
          "options": [
            "すぐに本を閉じて帰った",
            "おばに<ruby>最後<rt>さいご</rt></ruby>まで読んでもらった",
            "<ruby>笑顔<rt>えがお</rt></ruby>でそのまま読み続けた",
            "もう<ruby>自分<rt>じぶん</rt></ruby>の番は来ないように頼んだ"
          ],
          "correctIdx": 2,
          "explanation": "Ken bắt đầu mong đến lượt mình và vẫn vui vẻ đọc tiếp ngay cả khi đọc sai."
        }
      ],
      "translation": "Từ tháng trước, cứ mỗi thứ Bảy tôi lại sang nhà dì giúp em họ sáu tuổi tên Ken-chan tập đọc sách. Mùa xuân năm sau Ken-chan sẽ vào tiểu học, nhưng em vẫn chưa đọc giỏi chữ hiragana. Ban đầu tôi nghĩ ngồi vào bàn dạy chữ là việc đơn giản, nhưng thực tế lại khác hẳn. Việc một đứa trẻ nhỏ ngồi yên mãi trong cùng một căn phòng hóa ra rất khó. Vì Ken-chan rất thích xem tranh và vẽ tranh, tôi quyết định mượn ở thư viện những cuốn sách tranh có hình động vật thật đẹp. Ngoài ra, tôi thôi không đọc hết một mình mà đổi sang luân phiên đọc thành tiếng từng trang một. Thế là Ken-chan bắt đầu háo hức chờ đến lượt mình, và dù đọc nhầm em vẫn mỉm cười đọc tiếp. Tuần trước, nghe thấy Ken-chan lần đầu tự mình đọc hết được một trang ngắn, cả dì và tôi đều thực sự ngạc nhiên. Dạy trẻ nhỏ một điều gì đó tuy tốn thời gian, nhưng nhìn dáng vẻ em dần làm được khiến tôi rất vui. Từ nay trở đi, mỗi thứ Bảy tôi đều rất mong được cùng em đọc những cuốn sách tranh mới."
    }
  },
  {
    "id": "dokkai-39",
    "lessonId": "bai-39",
    "title": "Bài Đọc Hiểu - Bài 39 Minna",
    "subTitle": "Email xin phép đi muộn / nghỉ làm vì lý do cá nhân (Workplace absence/lateness email)",
    "description": "Đọc email xin phép nghỉ làm và trả lời các câu hỏi liên quan đến lý do và nội dung công việc.",
    "passage": "<ruby>佐藤<rt>さとう</rt></ruby><ruby>様<rt>さま</rt></ruby>、お<ruby>疲<rt>つか</rt></ruby>れ<ruby>様<rt>さま</rt></ruby>です。<ruby>山田<rt>やまだ</rt></ruby>です。<ruby>朝<rt>あさ</rt></ruby><ruby>早<rt>はや</rt></ruby>くにメールを<ruby>送<rt>おく</rt></ruby>ってすみません。<ruby>今日<rt>きょう</rt></ruby>は<ruby>急<rt>きゅう</rt></ruby>な<ruby>用事<rt>ようじ</rt></ruby>ができたので、<ruby>会社<rt>かいしゃ</rt></ruby>を<ruby>休<rt>やす</rt></ruby>みます。<ruby>昨日<rt>きのう</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>、<ruby>家族<rt>かぞく</rt></ruby>が<ruby>家<rt>いえ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>で<ruby>急<rt>きゅう</rt></ruby>に<ruby>倒<rt>たお</rt></ruby>れて、<ruby>救急車<rt>きゅうきゅうしゃ</rt></ruby>で<ruby>病院<rt>びょういん</rt></ruby>へ<ruby>連<rt>つ</rt></ruby>れて<ruby>行<rt>い</rt></ruby>かなければなりませんでした。<ruby>今<rt>いま</rt></ruby>は<ruby>落<rt>お</rt></ruby>ち<ruby>着<rt>つ</rt></ruby>いて<ruby>安心<rt>あんしん</rt></ruby>しましたが、<ruby>今日<rt>きょう</rt></ruby>も<ruby>午前中<rt>ごぜんちゅう</rt></ruby>に<ruby>病院<rt>びょういん</rt></ruby>で<ruby>診察<rt>しんさつ</rt></ruby>を<ruby>受<rt>う</rt></ruby>けて、<ruby>先生<rt>せんせい</rt></ruby>の<ruby>話<rt>はなし</rt></ruby>を<ruby>聞<rt>き</rt></ruby>かなければなりません。そのため、<ruby>今日<rt>きょう</rt></ruby>の<ruby>午後<rt>ごご</rt></ruby>の<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>出<rt>で</rt></ruby>ることができません。<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>会議<rt>かいぎ</rt></ruby>なので、とても<ruby>残念<rt>ざんねん</rt></ruby>です。<ruby>会議<rt>かいぎ</rt></ruby>の<ruby>資料<rt>しりょう</rt></ruby>は<ruby>昨日<rt>きのう</rt></ruby>のうちに<ruby>整理<rt>せいり</rt></ruby>して、<ruby>私<rt>わたし</rt></ruby>の<ruby>机<rt>つくえ</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>に<ruby>置<rt>お</rt></ruby>いてあります。お<ruby>手数<rt>てすう</rt></ruby>ですが、<ruby>田中<rt>たなか</rt></ruby>さんに<ruby>見<rt>み</rt></ruby>せてください。<ruby>明日<rt>あした</rt></ruby>の<ruby>朝<rt>あさ</rt></ruby>は<ruby>必<rt>かなら</rt></ruby>ず<ruby>出社<rt>しゅっしゃ</rt></ruby>する<ruby>予定<rt>よてい</rt></ruby>です。ご<ruby>迷惑<rt>めいわく</rt></ruby>をかけて、<ruby>本当<rt>ほんとう</rt></ruby>にすみません。よろしくお<ruby>願<rt>ねが</rt></ruby>いします。",
    "questions": [
      {
        "id": "dk39-1",
        "question": "<ruby>山田<rt>やまだ</rt></ruby>さんはどうして<ruby>会社<rt>かいしゃ</rt></ruby>を<ruby>休<rt>やす</rt></ruby>みますか。",
        "options": [
          "<ruby>家族<rt>かぞく</rt></ruby>が<ruby>倒<rt>たお</rt></ruby>れたから",
          "<ruby>会議<rt>かいぎ</rt></ruby>が<ruby>嫌<rt>いや</rt></ruby>だから",
          "<ruby>自分<rt>じぶん</rt></ruby>が<ruby>病気<rt>びょうき</rt></ruby>だから",
          "<ruby>田中<rt>たなか</rt></ruby>さんと<ruby>喧嘩<rt>けんか</rt></ruby>したから"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Tìm lý do trong văn bản]\n• Dịch nghĩa: Tại sao anh Yamada nghỉ làm? - Vì người nhà bị ngã bệnh.\n• Quy tắc & Loại trừ: Văn bản ghi rõ 「家族が急に倒れて」, các phương án khác không khớp nội dung."
      },
      {
        "id": "dk39-2",
        "question": "<ruby>会議<rt>かいぎ</rt></ruby>の<ruby>資料<rt>しりょう</rt></ruby>はどこにありますか。",
        "options": [
          "<ruby>田中<rt>たなか</rt></ruby>さんの<ruby>机<rt>つくえ</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>",
          "<ruby>山田<rt>やまだ</rt></ruby>さんの<ruby>机<rt>つくえ</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>",
          "<ruby>病院<rt>びょういん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>",
          "<ruby>佐藤<rt>さとう</rt></ruby>さんの<ruby>机<rt>つくえ</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Xác định vị trí]\n• Dịch nghĩa: Tài liệu cuộc họp ở đâu? - Trên bàn của anh Yamada.\n• Quy tắc & Loại trừ: Văn bản ghi 「机の上に置いてあります」, ngầm hiểu là bàn của người viết (Yamada)."
      },
      {
        "id": "dk39-3",
        "question": "<ruby>山田<rt>やまだ</rt></ruby>さんは<ruby>明日<rt>あした</rt></ruby>どうしますか。",
        "options": [
          "また<ruby>休<rt>やす</rt></ruby>みます",
          "<ruby>病院<rt>びょういん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます",
          "<ruby>出社<rt>しゅっしゃ</rt></ruby>します",
          "<ruby>会議<rt>かいぎ</rt></ruby>をします"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Xác định kế hoạch]\n• Dịch nghĩa: Ngày mai anh Yamada sẽ làm gì? - Anh ấy sẽ đi làm.\n• Quy tắc & Loại trừ: Văn bản ghi 「明日は出社する予定です」, khớp với phương án đi làm."
      },
      {
        "id": "dk39-4",
        "question": "<ruby>山田<rt>やまだ</rt></ruby>さんの <ruby>連絡<rt>れんらく</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>田中<rt>たなか</rt></ruby>さんが<ruby>資料<rt>しりょう</rt></ruby>を<ruby>作<rt>つく</rt></ruby>りました",
          "<ruby>佐藤<rt>さとう</rt></ruby>さんが<ruby>倒<rt>たお</rt></ruby>れました",
          "<ruby>山田<rt>やまだ</rt></ruby>さんは<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>出<rt>で</rt></ruby>ます",
          "<ruby>山田<rt>やまだ</rt></ruby>さんは<ruby>今日<rt>きょう</rt></ruby>の<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>出<rt>で</rt></ruby>られません"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Câu nào đúng với nội dung bài? - Anh Yamada không thể tham gia cuộc họp hôm nay.\n• Quy tắc & Loại trừ: Văn bản ghi 「今日の会議に出ることができません」, các phương án khác sai sự thật."
      },
      {
        "id": "dk39-5",
        "question": "<ruby>山田<rt>やまだ</rt></ruby>さんは<ruby>誰<rt>だれ</rt></ruby>に<ruby>資料<rt>しりょう</rt></ruby>を<ruby>見<rt>み</rt></ruby>せてほしいと<ruby>言<rt>い</rt></ruby>っていますか。",
        "options": [
          "<ruby>家族<rt>かぞく</rt></ruby>",
          "<ruby>佐藤<rt>さとう</rt></ruby>さん",
          "<ruby>田中<rt>たなか</rt></ruby>さん",
          "<ruby>病院<rt>びょういん</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Xác định đối tượng]\n• Dịch nghĩa: Anh Yamada muốn ai xem tài liệu? - Anh Tanaka.\n• Quy tắc & Loại trừ: Văn bản ghi 「田中さんに見せてください」, khớp với phương án."
      }
    ],
    "translation": "Gửi anh Sato, anh vất vả rồi. Tôi là Yamada. Xin lỗi vì đã gửi email vào sáng sớm. Hôm nay vì có việc đột xuất nên tôi xin phép nghỉ làm. Tối qua, người nhà tôi đột nhiên ngã trong nhà nên tôi đã phải đưa bằng xe cấp cứu đến bệnh viện. Bây giờ tình hình đã ổn định nên tôi cũng yên tâm hơn rồi, nhưng sáng nay vẫn phải đi khám ở bệnh viện và nghe bác sĩ trao đổi. Vì vậy, tôi không thể tham dự cuộc họp chiều nay. Vì là cuộc họp quan trọng nên tôi rất tiếc. Tài liệu cuộc họp tôi đã sắp xếp từ hôm qua và để sẵn trên bàn của mình. Phiền anh đưa cho anh Tanaka xem giúp tôi nhé. Sáng mai tôi nhất định sẽ đi làm. Thành thật xin lỗi vì đã gây phiền phức cho anh. Rất mong anh giúp đỡ.",
    "intro": {
      "id": "dokkai-39-start",
      "lessonId": "bai-39",
      "title": "Đọc hiểu · Bài 39 · Cơ bản",
      "subTitle": "Chuyến tàu",
      "passage": "<ruby>普通電車<rt>ふつうでんしゃ</rt></ruby>なら座れますが、<ruby>会社<rt>かいしゃ</rt></ruby>まで<ruby>四十分<rt>よんじゅっぷん</rt></ruby>かかります。<ruby>急行<rt>きゅうこう</rt></ruby>は十五分早く着きますが、いつも込んでいます。<ruby>今日<rt>きょう</rt></ruby>は朝の<ruby>会議<rt>かいぎ</rt></ruby>がなくなりました。<ruby>昨日<rt>きのう</rt></ruby>から足が痛いので、<ruby>時間<rt>じかん</rt></ruby>がかかるほうを選びました。足が痛くて、長く立っていられないのです。",
      "questions": [
        {
          "id": "dk39-start-1",
          "question": "<ruby>普通電車<rt>ふつうでんしゃ</rt></ruby>で<ruby>会社<rt>かいしゃ</rt></ruby>まで<ruby>何分<rt>なんぷん</rt></ruby>かかりますか。",
          "options": [
            "<ruby>四十分<rt>よんじゅっぷん</rt></ruby>",
            "十五分",
            "二十五分",
            "五十五分"
          ],
          "correctIdx": 0,
          "explanation": "Bốn mươi phút là thời gian đi tàu thường."
        },
        {
          "id": "dk39-start-2",
          "question": "<ruby>今日<rt>きょう</rt></ruby>は何を<ruby>大切<rt>たいせつ</rt></ruby>にしましたか。",
          "options": [
            "早く着くこと",
            "座って行けること",
            "<ruby>料金<rt>りょうきん</rt></ruby>が安いこと",
            "<ruby>会議<rt>かいぎ</rt></ruby>に出ること"
          ],
          "correctIdx": 1,
          "explanation": "Đau chân và không còn họp sáng nên ưu tiên được ngồi."
        }
      ],
      "translation": "Đi tàu thường có chỗ ngồi nhưng đến công ty mất bốn mươi phút. Tàu tốc hành đến sớm hơn mười lăm phút nhưng luôn đông. Hôm nay cuộc họp sáng bị hủy. Vì đau chân từ hôm qua nên tôi chọn chuyến lâu hơn. Đau chân khiến tôi không đứng lâu được."
    },
    "challenge": {
      "id": "dokkai-39-plus",
      "lessonId": "bai-39",
      "title": "Đọc hiểu · Bài 39 · Nâng cao",
      "subTitle": "Lời xin lỗi vì đến trễ buổi hẹn",
      "passage": "<ruby>昨日<rt>きのう</rt></ruby>の<ruby>夕方<rt>ゆうがた</rt></ruby>、友だちのユキさんと<ruby>駅前<rt>えきまえ</rt></ruby>の<ruby>喫茶店<rt>きっさてん</rt></ruby>で<ruby>五時<rt>ごじ</rt></ruby>に会う<ruby>約束<rt>やくそく</rt></ruby>をしていました。私は<ruby>余裕<rt>よゆう</rt></ruby>を持って四時半前に家を出たのですが、<ruby>途中<rt>とちゅう</rt></ruby>で思わぬことが起きて二十分も遅れてしまいました。まず、駅へ行く<ruby>途中<rt>とちゅう</rt></ruby>で雨が強く降ってきたので、一度家へ傘を取りに戻ったのです。\nさらに、やっと乗った<ruby>電車<rt>でんしゃ</rt></ruby>が強い風の<ruby>影響<rt>えいきょう</rt></ruby>で<ruby>途中<rt>とちゅう</rt></ruby>の駅に止まって、十分以上動かなくなってしまいました。<ruby>携帯電話<rt>けいたいでんわ</rt></ruby>の<ruby>電池<rt>でんち</rt></ruby>もちょうど切れてしまったので、ユキさんに<ruby>連絡<rt>れんらく</rt></ruby>できなくて<ruby>本当<rt>ほんとう</rt></ruby>に困りました。<ruby>電車<rt>でんしゃ</rt></ruby>がやっと動いて駅に着くと、私は急いで<ruby>喫茶店<rt>きっさてん</rt></ruby>まで走りました。\n店に入ると、ユキさんが窓の近くの席で本を読みながら待っていてくれたので、ほっとしました。私がすぐ「遅れてすみません」と謝り、傘や<ruby>電車<rt>でんしゃ</rt></ruby>や<ruby>電池<rt>でんち</rt></ruby>のことを<ruby>正直<rt>しょうじき</rt></ruby>に<ruby>説明<rt>せつめい</rt></ruby>しました。するとユキさんは「雨がひどいから<ruby>心配<rt>しんぱい</rt></ruby>だったよ。\n<ruby>無事<rt>ぶじ</rt></ruby>でよかった」と笑って許してくれました。待ってくれたユキさんに<ruby>感謝<rt>かんしゃ</rt></ruby>していたので、コーヒーをごちそうしました。これからは<ruby>天気<rt>てんき</rt></ruby>や<ruby>充電<rt>じゅうでん</rt></ruby>も出かける前に確かめます。",
      "questions": [
        {
          "id": "dk39-plus-1",
          "question": "「私」が遅れてしまい、<ruby>連絡<rt>れんらく</rt></ruby>もできなかった<ruby>理由<rt>りゆう</rt></ruby>の正しい組み合わせはどれですか。",
          "options": [
            "傘を取りに戻ったうえに<ruby>電車<rt>でんしゃ</rt></ruby>も止まり、<ruby>携帯<rt>けいたい</rt></ruby>の<ruby>電池<rt>でんち</rt></ruby>も切れていたから",
            "駅の近くで本を買っていて、<ruby>五時<rt>ごじ</rt></ruby>を過ぎたことに気づかなかったから",
            "雨が強くて<ruby>電車<rt>でんしゃ</rt></ruby>が止まったが、<ruby>携帯<rt>けいたい</rt></ruby>は持っていくのを忘れていたから",
            "四時半を過ぎてから家を出たうえに、<ruby>喫茶店<rt>きっさてん</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>を<ruby>間違<rt>まちが</rt></ruby>えたから"
          ],
          "correctIdx": 0,
          "explanation": "Tác giả ra sớm nhưng phải quay về lấy ô vì mưa to, tàu lại dừng hơn 10 phút do gió mạnh và điện thoại hết pin đúng lúc đó nên không báo trước được."
        },
        {
          "id": "dk39-plus-2",
          "question": "この<ruby>出来事<rt>できごと</rt></ruby>から分かることとして、正しいのはどれですか。",
          "options": [
            "ユキさんは怒らずに待っていてくれて、「私」は<ruby>準備<rt>じゅんび</rt></ruby>の<ruby>大切<rt>たいせつ</rt></ruby>さを学んだ",
            "ユキさんは二十分待って怒り、コーヒーを飲まずに帰ってしまった",
            "「私」は五時十分前に<ruby>喫茶店<rt>きっさてん</rt></ruby>へ着いたが、ユキさんがまだ来ていなかった",
            "<ruby>携帯<rt>けいたい</rt></ruby>の<ruby>充電<rt>じゅうでん</rt></ruby>ができなかったので、<ruby>駅前<rt>えきまえ</rt></ruby>の店で新しい<ruby>電池<rt>でんち</rt></ruby>を買った"
          ],
          "correctIdx": 0,
          "explanation": "Yuki không giận mà còn lo cho bạn. Tác giả cảm ơn mời Yuki cà phê và rút kinh nghiệm kiểm tra thời tiết lẫn pin điện thoại trước khi ra khỏi nhà."
        },
        {
          "id": "dk39-plus-3",
          "question": "<ruby>約束<rt>やくそく</rt></ruby>の<ruby>時間<rt>じかん</rt></ruby>と、<ruby>実際<rt>じっさい</rt></ruby>に会えた<ruby>時間<rt>じかん</rt></ruby>はどれですか。",
          "options": [
            "五時半の<ruby>約束<rt>やくそく</rt></ruby>で、五時五十分に会った",
            "<ruby>五時<rt>ごじ</rt></ruby>の<ruby>約束<rt>やくそく</rt></ruby>で、五時十分に会った",
            "<ruby>五時<rt>ごじ</rt></ruby>の<ruby>約束<rt>やくそく</rt></ruby>で、五時二十分ごろに会った",
            "四時半の<ruby>約束<rt>やくそく</rt></ruby>で、<ruby>五時<rt>ごじ</rt></ruby>に会った"
          ],
          "correctIdx": 2,
          "explanation": "Giờ hẹn là năm giờ. Người kể đến muộn hai mươi phút nên gặp bạn khoảng năm giờ hai mươi."
        },
        {
          "id": "dk39-plus-4",
          "question": "<ruby>喫茶店<rt>きっさてん</rt></ruby>に着いたとき、ユキさんは何をしていましたか。",
          "options": [
            "店の外で傘を買っていた",
            "駅で<ruby>電車<rt>でんしゃ</rt></ruby>を待っていた",
            "窓のそばの席で本を読んでいた",
            "<ruby>電話<rt>でんわ</rt></ruby>で店の人に道を聞いていた"
          ],
          "correctIdx": 2,
          "explanation": "Khi người kể chạy đến quán, Yuki đang ngồi đọc sách cạnh cửa sổ."
        },
        {
          "id": "dk39-plus-5",
          "question": "コーヒーのお金を「私」が払ったのはどうしてですか。",
          "options": [
            "<ruby>友達<rt>ともだち</rt></ruby>が<ruby>財布<rt>さいふ</rt></ruby>を家に忘れてきたから",
            "待ってくれた<ruby>友達<rt>ともだち</rt></ruby>にお礼をしたかったから",
            "駅まで迎えに来てもらったから",
            "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>電話<rt>でんわ</rt></ruby>を貸してもらったから"
          ],
          "correctIdx": 1,
          "explanation": "ごちそうしました nghĩa là đã mời bạn. Người kể muốn cảm ơn Yuki đã chờ mình."
        }
      ],
      "translation": "Chiều tối hôm qua, tôi có hẹn gặp bạn Yuki lúc năm giờ tại quán cà phê trước nhà ga. Tôi đã trừ hao thời gian ra khỏi nhà từ trước bốn giờ rưỡi, nhưng giữa đường lại xảy ra chuyện bất ngờ nên bị trễ mất tận hai mươi phút. Đầu tiên, trên đường ra ga trời bất ngờ đổ mưa lớn nên tôi đã quay về nhà lấy ô một lần. Hơn nữa, chuyến tàu mãi mới lên được lại bị dừng ở một ga giữa đường do ảnh hưởng của gió mạnh và đứng yên hơn mười phút. Pin điện thoại di động cũng vừa đúng lúc hết sạch nên tôi không thể liên lạc cho Yuki được, thật sự rất bối rối. Khi tàu cuối cùng cũng chạy và tới ga, tôi vội vàng chạy thật nhanh đến quán cà phê. Vừa bước vào quán, thấy Yuki vẫn đang ngồi ở chỗ gần cửa sổ vừa đọc sách vừa chờ mình nên tôi thở phào nhẹ nhõm. Tôi lập tức xin lỗi \"Xin lỗi vì tớ đến muộn\", rồi thành thật giải thích chuyện ô, tàu điện và pin điện thoại. Nghe vậy Yuki mỉm cười tha thứ cho tôi: \"Vì mưa to nên tớ lo lắm đấy. Cậu bình an là tốt rồi\". Vì rất biết ơn Yuki đã chờ mình, tôi đã mời bạn ấy uống cà phê. Từ nay về sau, trước khi ra ngoài tôi nhất định sẽ kiểm tra kỹ cả thời tiết lẫn pin điện thoại."
    }
  },
  {
    "id": "dokkai-40",
    "lessonId": "bai-40",
    "title": "Bài Đọc Hiểu - Bài 40 Minna",
    "subTitle": "Thông báo xác nhận lịch trình chuyến bay & đoàn tham quan (Flight & tour confirmation notice)",
    "description": "Đọc thông báo về lịch trình chuyến bay và tour du lịch để xác nhận thông tin chi tiết.",
    "passage": "みなさま、<ruby>明日<rt>あした</rt></ruby>の<ruby>出発<rt>しゅっぱつ</rt></ruby>について<ruby>連絡<rt>れんらく</rt></ruby>します。<ruby>飛行機<rt>ひこうき</rt></ruby>の<ruby>便<rt>びん</rt></ruby>は<ruby>八百二<rt>はっぴゃくに</rt></ruby><ruby>号<rt>ごう</rt></ruby>です。<ruby>空港<rt>くうこう</rt></ruby>の<ruby>出発<rt>しゅっぱつ</rt></ruby>ロビーには<ruby>朝<rt>あさ</rt></ruby>の<ruby>八時<rt>はちじ</rt></ruby>までに<ruby>到着<rt>とうちゃく</rt></ruby>してください。<ruby>荷物<rt>にもつ</rt></ruby>の<ruby>数<rt>かず</rt></ruby>を<ruby>数<rt>かぞ</rt></ruby>えて、<ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>がないかどうか、<ruby>家<rt>いえ</rt></ruby>を<ruby>出<rt>で</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に<ruby>確<rt>たし</rt></ruby>かめておいてください。<ruby>重<rt>おも</rt></ruby>い<ruby>荷物<rt>にもつ</rt></ruby>がある<ruby>方<rt>かた</rt></ruby>は、<ruby>早<rt>はや</rt></ruby>めに<ruby>空港<rt>くうこう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>って、<ruby>荷物<rt>にもつ</rt></ruby>の<ruby>重<rt>おも</rt></ruby>さを<ruby>量<rt>はか</rt></ruby>ってみてください。<ruby>今回<rt>こんかい</rt></ruby>の<ruby>旅行<rt>りょこう</rt></ruby>では、<ruby>北海道<rt>ほっかいどう</rt></ruby>の<ruby>雪<rt>ゆき</rt></ruby><ruby>祭<rt>まつ</rt></ruby>りにも<ruby>行<rt>い</rt></ruby>きます。<ruby>雪<rt>ゆき</rt></ruby><ruby>祭<rt>まつ</rt></ruby>りの<ruby>会場<rt>かいじょう</rt></ruby>はとても<ruby>広<rt>ひろ</rt></ruby>いですから、<ruby>地図<rt>ちず</rt></ruby>を<ruby>見<rt>み</rt></ruby>て、どこへ<ruby>行<rt>い</rt></ruby>くか<ruby>決<rt>き</rt></ruby>めておいてください。<ruby>夜<rt>よる</rt></ruby>はホテルの<ruby>近<rt>ちか</rt></ruby>くの<ruby>店<rt>みせ</rt></ruby>で<ruby>二次会<rt>にじかい</rt></ruby>も<ruby>予定<rt>よてい</rt></ruby>しています。<ruby>参加<rt>さんか</rt></ruby>するかどうかは、<ruby>今日<rt>きょう</rt></ruby>のうちに<ruby>私<rt>わたし</rt></ruby>に<ruby>教<rt>おし</rt></ruby>えてください。<ruby>天気<rt>てんき</rt></ruby>が<ruby>寒<rt>さむ</rt></ruby>いので、<ruby>暖<rt>あたた</rt></ruby>かい<ruby>服<rt>ふく</rt></ruby>も<ruby>忘<rt>わす</rt></ruby>れないでください。<ruby>何<rt>なに</rt></ruby>か<ruby>質問<rt>しつもん</rt></ruby>があれば、<ruby>遠慮<rt>えんりょ</rt></ruby>なく<ruby>私<rt>わたし</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>してください。みんなで<ruby>楽<rt>たの</rt></ruby>しい<ruby>旅行<rt>りょこう</rt></ruby>にしましょう。",
    "questions": [
      {
        "id": "dk40-1",
        "question": "<ruby>飛行機<rt>ひこうき</rt></ruby>の<ruby>便<rt>びん</rt></ruby>は<ruby>何<rt>なん</rt></ruby><ruby>号<rt>ごう</rt></ruby>ですか。",
        "options": [
          "<ruby>八百二<rt>はっぴゃくに</rt></ruby><ruby>便<rt>びん</rt></ruby>",
          "<ruby>八百二<rt>はっぴゃくに</rt></ruby><ruby>号<rt>ごう</rt></ruby>",
          "<ruby>八時<rt>はちじ</rt></ruby><ruby>号<rt>ごう</rt></ruby>",
          "<ruby>八百<rt>はっぴゃく</rt></ruby><ruby>号<rt>ごう</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Đọc hiểu thông tin số liệu]\n• Dịch nghĩa: Chuyến bay là số mấy?\n• Quy tắc & Loại trừ: Trong bài ghi rõ 「飛行機の便は八百二号です」, nên chọn phương án tương ứng."
      },
      {
        "id": "dk40-2",
        "question": "<ruby>荷物<rt>にもつ</rt></ruby>が<ruby>重<rt>おも</rt></ruby>い<ruby>人<rt>ひと</rt></ruby>は、どうしなければなりませんか。",
        "options": [
          "<ruby>早<rt>はや</rt></ruby>めに<ruby>空港<rt>くうこう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>って、<ruby>重<rt>おも</rt></ruby>さを<ruby>量<rt>はか</rt></ruby>る",
          "<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>少<rt>すく</rt></ruby>なくする",
          "<ruby>私<rt>わたし</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>する",
          "<ruby>地図<rt>ちず</rt></ruby>を<ruby>見<rt>み</rt></ruby>て<ruby>決<rt>き</rt></ruby>める"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Trình tự hành động | Độ khó: Trung bình | Trọng tâm: V-てみる]\n• Dịch nghĩa: Người có hành lý nặng phải làm gì?\n• Quy tắc & Loại trừ: Bài viết hướng dẫn 「早めに空港へ行って、荷物の重さを量ってみてください」, khớp với phương án đầu tiên."
      },
      {
        "id": "dk40-3",
        "question": "<ruby>二次会<rt>にじかい</rt></ruby>について、<ruby>何<rt>なに</rt></ruby>をしなければなりませんか。",
        "options": [
          "<ruby>何人<rt>なんにん</rt></ruby><ruby>参加<rt>さんか</rt></ruby>するか<ruby>決<rt>き</rt></ruby>める",
          "<ruby>夜<rt>よる</rt></ruby>の<ruby>八時<rt>はちじ</rt></ruby>までに<ruby>行<rt>い</rt></ruby>く",
          "<ruby>地図<rt>ちず</rt></ruby>を<ruby>見<rt>み</rt></ruby>て<ruby>場所<rt>ばしょ</rt></ruby>を<ruby>確<rt>たし</rt></ruby>かめる",
          "<ruby>今日<rt>きょう</rt></ruby>のうちに<ruby>参加<rt>さんか</rt></ruby>するかどうか<ruby>教<rt>おし</rt></ruby>える"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Trung bình | Trọng tâm: Câu hỏi Yes/No lồng câu]\n• Dịch nghĩa: Về tăng hai, phải làm gì?\n• Quy tắc & Loại trừ: Bài viết ghi 「参加するかどうかは、今日のうちに教えてください」, khớp với phương án thứ hai."
      },
      {
        "id": "dk40-4",
        "question": "<ruby>明日<rt>あした</rt></ruby>の <ruby>旅行<rt>りょこう</rt></ruby>についての <ruby>案内<rt>あんない</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>雪<rt>ゆき</rt></ruby><ruby>祭<rt>まつ</rt></ruby>りの<ruby>会場<rt>かいじょう</rt></ruby>は<ruby>狭<rt>せま</rt></ruby>いので、<ruby>地図<rt>ちず</rt></ruby>は<ruby>必要<rt>ひつよう</rt></ruby>ありません",
          "<ruby>質問<rt>しつもん</rt></ruby>がある<ruby>人<rt>ひと</rt></ruby>は、<ruby>明日<rt>あした</rt></ruby><ruby>空港<rt>くうこう</rt></ruby>で<ruby>聞<rt>き</rt></ruby>いてください",
          "<ruby>雪<rt>ゆき</rt></ruby><ruby>祭<rt>まつ</rt></ruby>りの<ruby>会場<rt>かいじょう</rt></ruby>では、どこへ<ruby>行<rt>い</rt></ruby>くか<ruby>決<rt>き</rt></ruby>めておく<ruby>必要<rt>ひつよう</rt></ruby>があります",
          "<ruby>空港<rt>くうこう</rt></ruby>には<ruby>八時<rt>はちじ</rt></ruby><ruby>過<rt>す</rt></ruby>ぎに<ruby>到着<rt>とうちゃく</rt></ruby>すればいいです"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định nội dung | Độ khó: Trung bình | Trọng tâm: Đọc hiểu chi tiết]\n• Dịch nghĩa: Câu nào đúng với nội dung bài?\n• Quy tắc & Loại trừ: Bài viết nói hội trường rộng nên cần xem bản đồ và quyết định trước, phương án 3 đúng. Các phương án khác sai về thông tin (hội trường rộng, phải đến trước 8h, liên lạc trước)."
      },
      {
        "id": "dk40-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>に <ruby>書<rt>か</rt></ruby>いて ある <ruby>旅行<rt>りょこう</rt></ruby>の <ruby>目的<rt>もくてき</rt></ruby>は <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "<ruby>空港<rt>くうこう</rt></ruby>で<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>量<rt>はか</rt></ruby>ること",
          "<ruby>飛行機<rt>ひこうき</rt></ruby>の<ruby>便<rt>びん</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>すること",
          "<ruby>二次会<rt>にじかい</rt></ruby>の<ruby>計画<rt>けいかく</rt></ruby>を<ruby>立<rt>た</rt></ruby>てること",
          "<ruby>雪<rt>ゆき</rt></ruby><ruby>祭<rt>まつ</rt></ruby>りに<ruby>行<rt>い</rt></ruby>って<ruby>楽<rt>たの</rt></ruby>しむこと"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Hiểu mục đích chuyến đi]\n• Dịch nghĩa: Mục đích của chuyến đi này là gì?\n• Quy tắc & Loại trừ: Bài viết đề cập đến việc đi lễ hội tuyết và kết thúc bằng câu chúc chuyến đi vui vẻ, nên mục đích chính là đi lễ hội tuyết."
      }
    ],
    "translation": "Chào mọi người, tôi xin thông báo về việc xuất phát ngày mai. Chuyến bay là số 802. Hãy đến sảnh khởi hành của sân bay trước 8 giờ sáng. Trước khi ra khỏi nhà, hãy đếm số hành lý và kiểm tra xem có bỏ quên đồ gì không nhé. Những ai có hành lý nặng, hãy đến sân bay sớm và thử cân trọng lượng hành lý. Trong chuyến đi lần này, chúng ta cũng sẽ đi lễ hội tuyết ở Hokkaido. Vì hội trường lễ hội tuyết rất rộng, hãy xem bản đồ và quyết định trước xem sẽ đi đâu. Buổi tối chúng ta cũng dự định tổ chức tăng hai ở quán gần khách sạn. Hãy cho tôi biết trong ngày hôm nay xem bạn có tham gia hay không. Vì thời tiết lạnh nên đừng quên mang theo quần áo ấm nhé. Nếu có câu hỏi gì, đừng ngại liên lạc với tôi. Chúng ta hãy cùng nhau tạo nên một chuyến đi vui vẻ nhé.",
    "intro": {
      "id": "dokkai-40-start",
      "lessonId": "bai-40",
      "title": "Đọc hiểu · Bài 40 · Cơ bản",
      "subTitle": "Thư mời",
      "passage": "<ruby>日曜日<rt>にちようび</rt></ruby>の<ruby>山登<rt>やまのぼ</rt></ruby>りは、<ruby>当日<rt>とうじつ</rt></ruby>の朝六時に雨が降っていたら<ruby>中止<rt>ちゅうし</rt></ruby>です。<ruby>天気予報<rt>てんきよほう</rt></ruby>が雨でも、その<ruby>時間<rt>じかん</rt></ruby>に晴れていたら行きます。<ruby>中止<rt>ちゅうし</rt></ruby>のときだけ<ruby>六時半<rt>ろくじはん</rt></ruby>までに<ruby>連絡<rt>れんらく</rt></ruby>します。駅には<ruby>八時<rt>はちじ</rt></ruby>に集まってください。出かける前に、<ruby>連絡<rt>れんらく</rt></ruby>が来ていないかどうか確かめてください。",
      "questions": [
        {
          "id": "dk40-start-1",
          "question": "<ruby>天気<rt>てんき</rt></ruby>を見て決めるのは<ruby>何時<rt>なんじ</rt></ruby>ですか。",
          "options": [
            "夜六時",
            "朝六時",
            "朝八時",
            "朝六時半"
          ],
          "correctIdx": 1,
          "explanation": "Mốc quyết định là sáu giờ sáng, khác giờ thông báo."
        },
        {
          "id": "dk40-start-2",
          "question": "<ruby>六時半<rt>ろくじはん</rt></ruby>を過ぎても<ruby>連絡<rt>れんらく</rt></ruby>がありません。どうしますか。",
          "options": [
            "家で一日待つ",
            "<ruby>六時<rt>ろくじ</rt></ruby>に駅に行く",
            "<ruby>八時<rt>はちじ</rt></ruby>に駅に行く",
            "山へ直接行く"
          ],
          "correctIdx": 2,
          "explanation": "Chỉ báo khi hủy, không có tin nghĩa là vẫn đi."
        }
      ],
      "translation": "Chuyến leo núi Chủ nhật sẽ bị hủy nếu lúc sáu giờ sáng hôm đó trời mưa. Dù dự báo mưa, nếu lúc đó trời nắng vẫn đi. Chỉ khi hủy mới báo trước hoặc đúng sáu rưỡi. Hãy tập trung ở ga lúc tám giờ. Trước khi đi hãy kiểm tra xem có thông báo không."
    },
    "challenge": {
      "id": "dokkai-40-plus",
      "lessonId": "bai-40",
      "title": "Đọc hiểu · Bài 40 · Nâng cao",
      "subTitle": "Xác nhận kết quả đăng ký lớp nấu ăn",
      "passage": "<ruby>先週<rt>せんしゅう</rt></ruby>、<ruby>市役所<rt>しやくしょ</rt></ruby>の<ruby>料理教室<rt>りょうりきょうしつ</rt></ruby>に申し込みましたが、<ruby>参加<rt>さんか</rt></ruby>できるかどうか<ruby>昨日<rt>きのう</rt></ruby>の夜まで分かりませんでした。とても<ruby>人気<rt>にんき</rt></ruby>がある<ruby>教室<rt>きょうしつ</rt></ruby>なので、<ruby>定員<rt>ていいん</rt></ruby>の二十人に入れたかどうかずっと<ruby>心配<rt>しんぱい</rt></ruby>だったのです。<ruby>発表<rt>はっぴょう</rt></ruby>は<ruby>昨日<rt>きのう</rt></ruby>のはずでしたが、夜になってもメールが届かないので、一度自分で<ruby>確認<rt>かくにん</rt></ruby>してみることにしました。\n<ruby>今朝<rt>けさ</rt></ruby>、まずインターネットのページを開いて、<ruby>自分<rt>じぶん</rt></ruby>の<ruby>番号<rt>ばんごう</rt></ruby>が載っているかどうか探してみました。しかし、ホームページにはまだ新しいお知らせが出ていなかったので、<ruby>市役所<rt>しやくしょ</rt></ruby>へ<ruby>電話<rt>でんわ</rt></ruby>をかけてみることにしました。係の人に<ruby>名前<rt>なまえ</rt></ruby>を伝えて調べてもらうと、「はい、<ruby>登録<rt>とうろく</rt></ruby>されていますよ」と教えてくれたので<ruby>安心<rt>あんしん</rt></ruby>しました。\nメールが届かなかったのは、私が申し込むときにアドレスを一文字間違えて書いたからだったそうです。さらに、<ruby>初日<rt>しょにち</rt></ruby>にエプロンを持って行く<ruby>必要<rt>ひつよう</rt></ruby>があるかどうかも聞いて、正しいアドレスに直してもらいました。<ruby>来週<rt>らいしゅう</rt></ruby>から始まる<ruby>教室<rt>きょうしつ</rt></ruby>で、今まで作ったことのない<ruby>和食<rt>わしょく</rt></ruby>にも<ruby>挑戦<rt>ちょうせん</rt></ruby>してみようと思います。<ruby>今度<rt>こんど</rt></ruby>は申し込みのときに<ruby>文字<rt>もじ</rt></ruby>を<ruby>間違<rt>まちが</rt></ruby>えないよう気をつけます。",
      "questions": [
        {
          "id": "dk40-plus-1",
          "question": "いつ<ruby>参加<rt>さんか</rt></ruby>できると分かりましたか。",
          "options": [
            "ページに<ruby>自分<rt>じぶん</rt></ruby>の<ruby>番号<rt>ばんごう</rt></ruby>を見つけたとき",
            "係の人が<ruby>電話<rt>でんわ</rt></ruby>で<ruby>名前<rt>なまえ</rt></ruby>を調べてくれたとき",
            "初めて<ruby>教室<rt>きょうしつ</rt></ruby>に行ったとき",
            "夜に<ruby>結果<rt>けっか</rt></ruby>のメールを読んだとき"
          ],
          "correctIdx": 1,
          "explanation": "Trang web chưa cập nhật và thư không tới. Nhân viên kiểm tra tên khi người kể gọi điện."
        },
        {
          "id": "dk40-plus-2",
          "question": "次に申し込むとき何を特に確かめるでしょうか。",
          "options": [
            "<ruby>教室<rt>きょうしつ</rt></ruby>にある<ruby>道具<rt>どうぐ</rt></ruby>の数",
            "<ruby>自分<rt>じぶん</rt></ruby>が書いた<ruby>連絡先<rt>れんらくさき</rt></ruby>",
            "<ruby>料理<rt>りょうり</rt></ruby>の味",
            "<ruby>先生<rt>せんせい</rt></ruby>が来る<ruby>時間<rt>じかん</rt></ruby>"
          ],
          "correctIdx": 1,
          "explanation": "Lỗi một ký tự trong địa chỉ thư là nguyên nhân khiến người kể không nhận được thông báo."
        },
        {
          "id": "dk40-plus-3",
          "question": "<ruby>結果<rt>けっか</rt></ruby>を知る前に、どうしてずっと<ruby>心配<rt>しんぱい</rt></ruby>していましたか。",
          "options": [
            "<ruby>料理教室<rt>りょうりきょうしつ</rt></ruby>が<ruby>今日<rt>きょう</rt></ruby>で終わるから",
            "<ruby>人気<rt>にんき</rt></ruby>のある<ruby>教室<rt>きょうしつ</rt></ruby>で、二十人しか入れないから",
            "二十人分の<ruby>料理<rt>りょうり</rt></ruby>を<ruby>一人<rt>ひとり</rt></ruby>で作るから",
            "<ruby>電話<rt>でんわ</rt></ruby>をかけるお金がなかったから"
          ],
          "correctIdx": 1,
          "explanation": "Lớp học được nhiều người quan tâm nhưng chỉ nhận hai mươi học viên."
        },
        {
          "id": "dk40-plus-4",
          "question": "<ruby>電話<rt>でんわ</rt></ruby>をする前にホームページで何を探しましたか。",
          "options": [
            "<ruby>先生<rt>せんせい</rt></ruby>のメールアドレス",
            "<ruby>自分<rt>じぶん</rt></ruby>の申し込み<ruby>番号<rt>ばんごう</rt></ruby>",
            "エプロンの<ruby>値段<rt>ねだん</rt></ruby>",
            "<ruby>日本料理<rt>にほんりょうり</rt></ruby>の作り方"
          ],
          "correctIdx": 1,
          "explanation": "Người kể định tìm số đăng ký của mình, nhưng trang web chưa có thông báo mới."
        },
        {
          "id": "dk40-plus-5",
          "question": "<ruby>参加<rt>さんか</rt></ruby>できると分かったあと、係の人に何を<ruby>質問<rt>しつもん</rt></ruby>しましたか。",
          "options": [
            "参加者が二十人より多いかどうか",
            "ホームページを作ってもいいかどうか",
            "<ruby>初日<rt>しょにち</rt></ruby>にエプロンがいるかどうか",
            "<ruby>教室<rt>きょうしつ</rt></ruby>で<ruby>先生<rt>せんせい</rt></ruby>になれるかどうか"
          ],
          "correctIdx": 2,
          "explanation": "Sau khi biết mình đã được nhận, người kể hỏi có cần mang tạp dề buổi đầu hay không. Bài không nêu câu trả lời."
        }
      ],
      "translation": "Tuần trước tôi đã đăng ký lớp học nấu ăn của tòa thị chính, nhưng cho đến tối hôm qua vẫn chưa biết mình có tham gia được hay không. Vì đó là lớp rất được yêu thích nên tôi cứ lo mãi không biết mình có lọt vào danh sách hai mươi người theo chỉ tiêu hay không. Đáng lẽ hôm qua có thông báo kết quả, nhưng đến tối vẫn không thấy email gửi tới nên tôi quyết định tự kiểm tra thử một lần. Sáng nay, trước tiên tôi mở trang web ra tìm thử xem có đăng số thứ tự của mình không. Tuy nhiên, trên trang chủ vẫn chưa thấy thông báo mới nào nên tôi quyết định gọi điện thử tới tòa thị chính. Khi tôi báo tên để nhân viên phụ trách kiểm tra giúp, họ cho biết: \"Vâng, anh đã được đăng ký rồi đấy\", nên tôi thấy nhẹ nhõm hẳn. Nghe nói lý do không nhận được email là vì khi đăng ký tôi đã viết nhầm một ký tự trong địa chỉ email. Hơn nữa, tôi cũng hỏi luôn xem buổi đầu tiên có cần mang tạp dề hay không và nhờ sửa lại đúng địa chỉ email. Tại lớp học bắt đầu từ tuần sau, tôi định sẽ thử làm cả những món ăn Nhật mà trước giờ mình chưa từng nấu. Lần sau khi điền đơn đăng ký, tôi sẽ chú ý để không viết sai chữ nữa."
    }
  },
  {
    "id": "dokkai-41",
    "lessonId": "bai-41",
    "title": "Bài Đọc Hiểu - Bài 41 Minna",
    "subTitle": "Thư cảm ơn đối tác / cấp trên đã hỗ trợ dự án (Formal gift/support thank-you letter)",
    "description": "Đọc thư cảm ơn và trả lời câu hỏi về nội dung hỗ trợ và quà tặng.",
    "passage": "<ruby>田中<rt>たなか</rt></ruby><ruby>部長<rt>ぶちょう</rt></ruby>へ\n\n<ruby>先日<rt>せんじつ</rt></ruby>は、お<ruby>忙<rt>いそが</rt></ruby>しいところ<ruby>新<rt>あたら</rt></ruby>しいプロジェクトの<ruby>資料<rt>しりょう</rt></ruby><ruby>作成<rt>さくせい</rt></ruby>を<ruby>手伝<rt>てつだ</rt></ruby>ってくださって、<ruby>本当<rt>ほんとう</rt></ruby>にありがとうございました。<ruby>部長<rt>ぶちょう</rt></ruby>の<ruby>親切<rt>しんせつ</rt></ruby>な<ruby>助言<rt>じょげん</rt></ruby>のおかげで、<ruby>昨日<rt>きのう</rt></ruby>の<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>会議<rt>かいぎ</rt></ruby>を<ruby>無事<rt>ぶじ</rt></ruby>に<ruby>終<rt>お</rt></ruby>えることができました。\n\n<ruby>私<rt>わたし</rt></ruby>はもともと<ruby>文法<rt>ぶんぽう</rt></ruby>や<ruby>情報<rt>じょうほう</rt></ruby>の<ruby>整理<rt>せいり</rt></ruby>が<ruby>少<rt>すこ</rt></ruby>し<ruby>苦手<rt>にがて</rt></ruby>ですが、<ruby>部長<rt>ぶちょう</rt></ruby>に<ruby>最初<rt>さいしょ</rt></ruby>から<ruby>最後<rt>さいご</rt></ruby>まで<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>教<rt>おし</rt></ruby>えていただいて、とても<ruby>勉強<rt>べんきょう</rt></ruby>になりました。また、<ruby>会議<rt>かいぎ</rt></ruby>の<ruby>後<rt>あと</rt></ruby>で<ruby>私<rt>わたし</rt></ruby>が<ruby>作<rt>つく</rt></ruby>った<ruby>表<rt>ひょう</rt></ruby>も<ruby>見<rt>み</rt></ruby>てくださり、<ruby>本当<rt>ほんとう</rt></ruby>に<ruby>感謝<rt>かんしゃ</rt></ruby>しています。<ruby>部長<rt>ぶちょう</rt></ruby>から<ruby>学<rt>まな</rt></ruby>んだことを<ruby>生<rt>い</rt></ruby>かして、<ruby>今度<rt>こんど</rt></ruby>は<ruby>私<rt>わたし</rt></ruby>も<ruby>後輩<rt>こうはい</rt></ruby>の<ruby>社員<rt>しゃいん</rt></ruby>を<ruby>手伝<rt>てつだ</rt></ruby>ってやりたいと<ruby>思<rt>おも</rt></ruby>います。\n\n<ruby>感謝<rt>かんしゃ</rt></ruby>の<ruby>気持<rt>きも</rt></ruby>ちとして、<ruby>先日<rt>せんじつ</rt></ruby><ruby>京都<rt>きょうと</rt></ruby>へ<ruby>旅行<rt>りょこう</rt></ruby>した<ruby>時<rt>とき</rt></ruby>に<ruby>見<rt>み</rt></ruby>つけた<ruby>珍<rt>めずら</rt></ruby>しい<ruby>絵葉書<rt>えはがき</rt></ruby>を<ruby>贈<rt>おく</rt></ruby>ります。お<ruby>時間<rt>じかん</rt></ruby>がある<ruby>時<rt>とき</rt></ruby>にぜひ<ruby>見<rt>み</rt></ruby>てください。これから<ruby>寒<rt>さむ</rt></ruby>くなりますので、どうぞお<ruby>体<rt>からだ</rt></ruby>に<ruby>気<rt>き</rt></ruby>をつけてください。<ruby>今後<rt>こんご</rt></ruby>とも、どうぞよろしくお<ruby>願<rt>ねが</rt></ruby>いします。\n\n<ruby>佐藤<rt>さとう</rt></ruby>",
    "questions": [
      {
        "id": "dk41-1",
        "question": "<ruby>佐藤<rt>さとう</rt></ruby>さんは<ruby>何<rt>なに</rt></ruby>を<ruby>手伝<rt>てつだ</rt></ruby>ってもらいましたか。",
        "options": [
          "<ruby>旅行<rt>りょこう</rt></ruby>の<ruby>計画<rt>けいかく</rt></ruby>",
          "<ruby>会議<rt>かいぎ</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>",
          "<ruby>資料<rt>しりょう</rt></ruby>の<ruby>作成<rt>さくせい</rt></ruby>",
          "<ruby>絵葉書<rt>えはがき</rt></ruby>の<ruby>選<rt>えら</rt></ruby>び"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Tìm thông tin trong văn bản]\n• Dịch nghĩa: Sato đã được giúp đỡ việc gì? - Việc làm tài liệu.\n• Quy tắc & Loại trừ: Văn bản ghi rõ 「資料作成を手伝ってくださって」 nên 「資料の作成」 là đáp án đúng."
      },
      {
        "id": "dk41-2",
        "question": "<ruby>佐藤<rt>さとう</rt></ruby>さんは<ruby>何<rt>なに</rt></ruby>を<ruby>贈<rt>おく</rt></ruby>りましたか。",
        "options": [
          "<ruby>珍<rt>めずら</rt></ruby>しい<ruby>絵葉書<rt>えはがき</rt></ruby>",
          "<ruby>新<rt>あたら</rt></ruby>しい<ruby>資料<rt>しりょう</rt></ruby>",
          "<ruby>文法<rt>ぶんぽう</rt></ruby>の<ruby>本<rt>ほん</rt></ruby>",
          "<ruby>旅行<rt>りょこう</rt></ruby>の<ruby>土産<rt>みやげ</rt></ruby>"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Tìm thông tin]\n• Dịch nghĩa: Sato đã tặng quà gì? - Tặng bưu ảnh quý hiếm.\n• Quy tắc & Loại trừ: Văn bản ghi 「珍しい絵葉書を贈ります」 nên 「珍しい絵葉書」 là đáp án đúng."
      },
      {
        "id": "dk41-3",
        "question": "<ruby>佐藤<rt>さとう</rt></ruby>さんは<ruby>何<rt>なに</rt></ruby>が<ruby>苦手<rt>にがて</rt></ruby>ですか。",
        "options": [
          "<ruby>資料<rt>しりょう</rt></ruby>と<ruby>絵葉書<rt>えはがき</rt></ruby>",
          "<ruby>助言<rt>じょげん</rt></ruby>と<ruby>感謝<rt>かんしゃ</rt></ruby>",
          "<ruby>会議<rt>かいぎ</rt></ruby>と<ruby>旅行<rt>りょこう</rt></ruby>",
          "<ruby>文法<rt>ぶんぽう</rt></ruby>と<ruby>情報<rt>じょうほう</rt></ruby>の<ruby>整理<rt>せいり</rt></ruby>"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Trung bình | Trọng tâm: Hiểu nội dung]\n• Dịch nghĩa: Sato không giỏi việc gì? - Ngữ pháp và sắp xếp thông tin.\n• Quy tắc & Loại trừ: Văn bản ghi 「文法や情報の整理が苦手ですが」 nên đáp án là 「文法と情報の整理」."
      },
      {
        "id": "dk41-4",
        "question": "<ruby>田中<rt>たなか</rt></ruby><ruby>部長<rt>ぶちょう</rt></ruby>の <ruby>助言<rt>じょげん</rt></ruby>と <ruby>絵葉書<rt>えはがき</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>部長<rt>ぶちょう</rt></ruby>が<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>きました。",
          "<ruby>佐藤<rt>さとう</rt></ruby>さんは<ruby>部長<rt>ぶちょう</rt></ruby>に<ruby>資料<rt>しりょう</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えてもらいました。",
          "<ruby>佐藤<rt>さとう</rt></ruby>さんは<ruby>部長<rt>ぶちょう</rt></ruby>に<ruby>絵葉書<rt>えはがき</rt></ruby>を<ruby>買<rt>か</rt></ruby>ってもらいました。",
          "<ruby>会議<rt>かいぎ</rt></ruby>は<ruby>失敗<rt>しっぱい</rt></ruby>しました。"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Hiểu nội dung tổng quát]\n• Dịch nghĩa: Câu nào đúng với nội dung bài? - Sato được trưởng phòng chỉ dạy tài liệu.\n• Quy tắc & Loại trừ: Các phương án khác sai sự thật: họp thành công, Sato đi du lịch, Sato tự mua bưu ảnh."
      },
      {
        "id": "dk41-5",
        "question": "<ruby>佐藤<rt>さとう</rt></ruby>さんは<ruby>今後<rt>こんご</rt></ruby>どうしたいと<ruby>言<rt>い</rt></ruby>っていますか。",
        "options": [
          "<ruby>今後<rt>こんご</rt></ruby>も<ruby>部長<rt>ぶちょう</rt></ruby>と<ruby>協力<rt>きょうりょく</rt></ruby>したいです。",
          "<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>きたいです。",
          "<ruby>部長<rt>ぶちょう</rt></ruby>に<ruby>助言<rt>じょげん</rt></ruby>をしたいです。",
          "<ruby>会議<rt>かいぎ</rt></ruby>を<ruby>終<rt>お</rt></ruby>えたいです。"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Trung bình | Trọng tâm: Hiểu mục đích thư]\n• Dịch nghĩa: Sato muốn làm gì trong tương lai? - Muốn tiếp tục hợp tác với trưởng phòng.\n• Quy tắc & Loại trừ: Câu cuối thư 「今後とも、どうぞよろしくお願いいたします」 thể hiện mong muốn tiếp tục giữ mối quan hệ công việc tốt đẹp."
      }
    ],
    "translation": "Gửi Trưởng phòng Tanaka. Hôm trước, dù đang bận rộn nhưng ông đã giúp tôi làm tài liệu cho dự án mới, tôi xin cảm ơn ông rất nhiều. Nhờ có lời khuyên tận tình của ông mà tôi đã có thể kết thúc cuộc họp quan trọng ngày hôm qua một cách suôn sẻ. Tôi vốn hơi không giỏi về ngữ pháp và sắp xếp thông tin, nhưng nhờ được ông hướng dẫn cẩn thận từ đầu đến cuối nên tôi đã học hỏi được rất nhiều. Ngoài ra, sau cuộc họp ông còn xem giúp bảng biểu tôi làm, tôi thực sự rất biết ơn. Vận dụng những điều đã học từ ông, lần tới tôi cũng muốn giúp đỡ các nhân viên mới. Để bày tỏ lòng biết ơn, tôi xin gửi tặng ông tấm bưu ảnh quý hiếm mà tôi tìm thấy khi đi du lịch Kyoto hôm trước. Khi có thời gian ông hãy xem nhé. Sắp tới trời sẽ lạnh hơn nên mong ông giữ gìn sức khỏe. Rất mong tiếp tục nhận được sự giúp đỡ của ông trong thời gian tới. Sato.",
    "intro": {
      "id": "dokkai-41-start",
      "lessonId": "bai-41",
      "title": "Đọc hiểu · Bài 41 · Cơ bản",
      "subTitle": "Nấu cơm chung",
      "passage": "<ruby>明日<rt>あした</rt></ruby>の<ruby>夕食会<rt>ゆうしょくかい</rt></ruby>は六人です。私は米を持っていき、姉が<ruby>野菜<rt>やさい</rt></ruby>を買います。肉はもう<ruby>冷蔵庫<rt>れいぞうこ</rt></ruby>にあります。飲み物だけまだありません。駅の店でお茶を二本買ってきてくれませんか。水は家にあります。<ruby>先生<rt>せんせい</rt></ruby>がお<ruby>菓子<rt>かし</rt></ruby>をくださいました。",
      "questions": [
        {
          "id": "dk41-start-1",
          "question": "<ruby>野菜<rt>やさい</rt></ruby>を買うのはだれですか。",
          "options": [
            "私",
            "<ruby>先生<rt>せんせい</rt></ruby>",
            "母",
            "姉"
          ],
          "correctIdx": 3,
          "explanation": "姉が野菜を買います chỉ rõ chị gái mua rau."
        },
        {
          "id": "dk41-start-2",
          "question": "頼まれた人が買うのは？",
          "options": [
            "水",
            "肉",
            "お茶",
            "<ruby>野菜<rt>やさい</rt></ruby>"
          ],
          "correctIdx": 2,
          "explanation": "Người viết chỉ nhờ mua hai chai trà."
        }
      ],
      "translation": "Bữa tối mai có sáu người. Tôi mang gạo còn chị mua rau. Trong tủ lạnh đã có thịt. Chỉ còn thiếu đồ uống. Bạn mua giúp hai chai trà ở cửa hàng tại ga được không? Ở nhà có nước lọc rồi. Thầy đã cho chúng tôi bánh kẹo."
    },
    "challenge": {
      "id": "dokkai-41-plus",
      "lessonId": "bai-41",
      "title": "Đọc hiểu · Bài 41 · Nâng cao",
      "subTitle": "Nhận được nhiều giúp đỡ tại nơi thực tập",
      "passage": "<ruby>先月<rt>せんげつ</rt></ruby>、<ruby>大学<rt>だいがく</rt></ruby>の<ruby>二週間<rt>にしゅうかん</rt></ruby>の<ruby>職場体験<rt>しょくばたいけん</rt></ruby>で、<ruby>駅前<rt>えきまえ</rt></ruby>にある大きな食品会社で働かせていただきました。<ruby>初日<rt>しょにち</rt></ruby>の朝はとても<ruby>緊張<rt>きんちょう</rt></ruby>していましたが、<ruby>課長<rt>かちょう</rt></ruby>の<ruby>木村<rt>きむら</rt></ruby>さんが<ruby>笑顔<rt>えがお</rt></ruby>で<ruby>会社<rt>かいしゃ</rt></ruby>の中を<ruby>案内<rt>あんない</rt></ruby>してくださいました。また、パソコンの使い方や<ruby>電話<rt>でんわ</rt></ruby>での話し方についても、<ruby>先輩<rt>せんぱい</rt></ruby>の<ruby>社員<rt>しゃいん</rt></ruby>が分かりやすく教えてくださいました。\n<ruby>昼休<rt>ひるやす</rt></ruby>みには、同じチームのみなさんが近くの<ruby>食堂<rt>しょくどう</rt></ruby>へ連れて行ってくださり、<ruby>緊張<rt>きんちょう</rt></ruby>がなくなりました。二週目には、<ruby>商品<rt>しょうひん</rt></ruby>の<ruby>紹介<rt>しょうかい</rt></ruby>カードを作る<ruby>仕事<rt>しごと</rt></ruby>を任せていただき、一生懸命文章を考えました。書いたあとは<ruby>木村<rt>きむら</rt></ruby>さんに<ruby>何度<rt>なんど</rt></ruby>も読んでいただき、より<ruby>丁寧<rt>ていねい</rt></ruby>な<ruby>表現<rt>ひょうげん</rt></ruby>に直していただきました。\nさらに、<ruby>会議<rt>かいぎ</rt></ruby>にも一度参加させていただき、<ruby>社員<rt>しゃいん</rt></ruby>の人たちが<ruby>意見<rt>いけん</rt></ruby>を出し合う<ruby>様子<rt>ようす</rt></ruby>を見ることができました。<ruby>最終日<rt>さいしゅうび</rt></ruby>には<ruby>会社<rt>かいしゃ</rt></ruby>のみなさんがお別れの会を開いてくださり、温かい<ruby>言葉<rt>ことば</rt></ruby>をかけてくださいました。多くの人に助けていただいたおかげで、<ruby>二週間<rt>にしゅうかん</rt></ruby>の<ruby>体験<rt>たいけん</rt></ruby>を<ruby>無事<rt>ぶじ</rt></ruby>に終えることができました。<ruby>昨日<rt>きのう</rt></ruby>、お<ruby>世話<rt>せわ</rt></ruby>になった<ruby>木村<rt>きむら</rt></ruby>さんたちに<ruby>感謝<rt>かんしゃ</rt></ruby>の<ruby>気持<rt>きも</rt></ruby>ちを伝えるために、<ruby>丁寧<rt>ていねい</rt></ruby>にお礼の<ruby>手紙<rt>てがみ</rt></ruby>を書きました。",
      "questions": [
        {
          "id": "dk41-plus-1",
          "question": "<ruby>職場体験<rt>しょくばたいけん</rt></ruby>のあいだ、<ruby>会社<rt>かいしゃ</rt></ruby>の人たちは「私」にどんなことをしてくれましたか。",
          "options": [
            "<ruby>二週間<rt>にしゅうかん</rt></ruby>の<ruby>体験<rt>たいけん</rt></ruby>が終わったあと、<ruby>全員<rt>ぜんいん</rt></ruby>でお礼の<ruby>手紙<rt>てがみ</rt></ruby>を「私」に送ってくれた",
            "忙しい<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>参加<rt>さんか</rt></ruby>する代わりに、<ruby>自分<rt>じぶん</rt></ruby>の席で<ruby>電話<rt>でんわ</rt></ruby>に出る<ruby>練習<rt>れんしゅう</rt></ruby>だけをさせた",
            "社内案内や<ruby>仕事<rt>しごと</rt></ruby>の<ruby>指導<rt>しどう</rt></ruby>だけでなく、<ruby>食事<rt>しょくじ</rt></ruby>や<ruby>送別会<rt>そうべつかい</rt></ruby>でも温かく迎えてくれた",
            "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>紹介<rt>しょうかい</rt></ruby>カードを作れるように、<ruby>文章<rt>ぶんしょう</rt></ruby>はまったく直さなかった"
          ],
          "correctIdx": 2,
          "explanation": "Trưởng phòng Kimura dẫn đi xem công ty và sửa câu chữ trên thẻ giới thiệu, các nhân viên dạy dùng máy tính, điện thoại, mời đi ăn trưa, cho dự họp và mở tiệc chia tay."
        },
        {
          "id": "dk41-plus-2",
          "question": "この<ruby>文章<rt>ぶんしょう</rt></ruby>から分かることとして、正しいのはどれですか。",
          "options": [
            "<ruby>会社<rt>かいしゃ</rt></ruby>の<ruby>人々<rt>ひとびと</rt></ruby>の<ruby>親切<rt>しんせつ</rt></ruby>に<ruby>感謝<rt>かんしゃ</rt></ruby>しており、すでに<ruby>体験<rt>たいけん</rt></ruby>を終えてお礼の<ruby>手紙<rt>てがみ</rt></ruby>を書いた",
            "<ruby>緊張<rt>きんちょう</rt></ruby>が<ruby>最後<rt>さいご</rt></ruby>まで取れなかったため、<ruby>昼休<rt>ひるやす</rt></ruby>みは<ruby>一人<rt>ひとり</rt></ruby>で<ruby>食堂<rt>しょくどう</rt></ruby>へ行っていた",
            "<ruby>会議<rt>かいぎ</rt></ruby>では「私」がたくさん<ruby>意見<rt>いけん</rt></ruby>を出して、<ruby>課長<rt>かちょう</rt></ruby>にほめられた",
            "今もまだ食品会社で働いており、<ruby>来週<rt>らいしゅう</rt></ruby>から新しいカードを作る<ruby>予定<rt>よてい</rt></ruby>だ"
          ],
          "correctIdx": 0,
          "explanation": "Kỳ thực tập hai tuần từ tháng trước đã kết thúc tốt đẹp với tiệc chia tay vào ngày cuối, và hôm qua tác giả đã viết thư cảm ơn gửi anh Kimura cùng mọi người."
        },
        {
          "id": "dk41-plus-3",
          "question": "<ruby>初日<rt>しょにち</rt></ruby>の朝、<ruby>木村<rt>きむら</rt></ruby>さんが「私」にしてくださったのは何ですか。",
          "options": [
            "<ruby>商品<rt>しょうひん</rt></ruby>のカードを<ruby>一人<rt>ひとり</rt></ruby>で作らせた",
            "<ruby>笑顔<rt>えがお</rt></ruby>で<ruby>会社<rt>かいしゃ</rt></ruby>の中を<ruby>案内<rt>あんない</rt></ruby>した",
            "お別れの会を開いた",
            "<ruby>会議<rt>かいぎ</rt></ruby>で<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>意見<rt>いけん</rt></ruby>を言わせた"
          ],
          "correctIdx": 1,
          "explanation": "Ngay buổi sáng đầu tiên, trưởng phòng Kimura tươi cười dẫn người kể đi xem công ty."
        },
        {
          "id": "dk41-plus-4",
          "question": "<ruby>商品<rt>しょうひん</rt></ruby>を<ruby>紹介<rt>しょうかい</rt></ruby>する<ruby>文章<rt>ぶんしょう</rt></ruby>を書いたあと、どうしましたか。",
          "options": [
            "<ruby>木村<rt>きむら</rt></ruby>さんに<ruby>何度<rt>なんど</rt></ruby>も読んで、<ruby>言葉<rt>ことば</rt></ruby>を直していただいた",
            "<ruby>自分<rt>じぶん</rt></ruby>で全部消して<ruby>先輩<rt>せんぱい</rt></ruby>に書いてもらった",
            "すぐにお客さんへ送ってしまった",
            "<ruby>学校<rt>がっこう</rt></ruby>の<ruby>先生<rt>せんせい</rt></ruby>に<ruby>電話<rt>でんわ</rt></ruby>で読んであげた"
          ],
          "correctIdx": 0,
          "explanation": "Người kể tự soạn nội dung rồi nhờ Kimura đọc nhiều lần và chỉnh cách diễn đạt cho lịch sự hơn."
        },
        {
          "id": "dk41-plus-5",
          "question": "一度参加させてもらった<ruby>会議<rt>かいぎ</rt></ruby>では、何を見ることができましたか。",
          "options": [
            "お客さんが<ruby>商品<rt>しょうひん</rt></ruby>を買う<ruby>様子<rt>ようす</rt></ruby>",
            "<ruby>社員<rt>しゃいん</rt></ruby>がお互いに<ruby>意見<rt>いけん</rt></ruby>を出す<ruby>様子<rt>ようす</rt></ruby>",
            "<ruby>学生<rt>がくせい</rt></ruby>が新しい<ruby>会社<rt>かいしゃ</rt></ruby>を<ruby>紹介<rt>しょうかい</rt></ruby>する<ruby>様子<rt>ようす</rt></ruby>",
            "<ruby>課長<rt>かちょう</rt></ruby>が<ruby>料理<rt>りょうり</rt></ruby>を作る<ruby>様子<rt>ようす</rt></ruby>"
          ],
          "correctIdx": 1,
          "explanation": "Bài viết nói đến việc quan sát nhân viên trao đổi ý kiến trong cuộc họp."
        }
      ],
      "translation": "Tháng trước, trong kỳ trải nghiệm môi trường làm việc hai tuần của trường đại học, tôi đã được nhận vào làm thử tại một công ty thực phẩm lớn ở trước nhà ga. Sáng ngày đầu tiên tôi rất căng thẳng, nhưng trưởng phòng Kimura đã mỉm cười dẫn tôi đi giới thiệu khắp công ty. Ngoài ra, các anh chị nhân viên đi trước cũng đã chỉ bảo rất dễ hiểu cho tôi về cách dùng máy tính và cách nói chuyện qua điện thoại. Vào giờ nghỉ trưa, mọi người trong cùng nhóm còn dẫn tôi đi ăn ở nhà ăn gần đó, giúp tôi hết hẳn cảm giác hồi hộp. Sang tuần thứ hai, tôi được giao cho công việc làm thẻ giới thiệu sản phẩm và đã cố gắng hết sức suy nghĩ câu chữ. Sau khi viết xong, tôi đã được anh Kimura đọc giúp nhiều lần và sửa lại thành những cách diễn đạt lịch sự hơn. Hơn nữa, tôi còn được tham dự một buổi họp và có thể quan sát cảnh các nhân viên cùng nhau đóng góp ý kiến. Vào ngày cuối cùng, mọi người ở công ty đã tổ chức tiệc chia tay và dành cho tôi những lời động viên ấm áp. Nhờ được nhiều người giúp đỡ như vậy mà tôi đã có thể hoàn thành suôn sẻ hai tuần trải nghiệm. Hôm qua, để gửi lời cảm ơn đến anh Kimura và mọi người đã quan tâm giúp đỡ, tôi đã viết một bức thư cảm ơn thật trang trọng."
    }
  },
  {
    "id": "dokkai-42",
    "lessonId": "bai-42",
    "title": "Bài Đọc Hiểu - Bài 42 Minna",
    "subTitle": "Bản tin giới thiệu sản phẩm tiện ích & mục đích sử dụng (Product utility feature article)",
    "description": "Học viên đọc bản tin giới thiệu công dụng và mục đích sử dụng của khăn Furoshiki trong đời sống hiện đại để nắm bắt thông tin chi tiết và ý chính.",
    "passage": "「ふろしき」は <ruby>昔<rt>むかし</rt></ruby>から <ruby>日本<rt>にほん</rt></ruby>で <ruby>使<rt>つか</rt></ruby>われている <ruby>四角<rt>しかく</rt></ruby>い <ruby>布<rt>ぬの</rt></ruby>です。<ruby>昔<rt>むかし</rt></ruby>は <ruby>主<rt>おも</rt></ruby>に <ruby>荷物<rt>にもつ</rt></ruby>を <ruby>包<rt>つつ</rt></ruby>んで <ruby>運<rt>はこ</rt></ruby>ぶために <ruby>使<rt>つか</rt></ruby>われていましたが、<ruby>最近<rt>さいきん</rt></ruby>は <ruby>新<rt>あたら</rt></ruby>しい <ruby>使<rt>つか</rt></ruby>い<ruby>方<rt>かた</rt></ruby>が <ruby>人気<rt>にんき</rt></ruby>です。<ruby>大<rt>おお</rt></ruby>きさや デザインも いろいろ ありますから、<ruby>目的<rt>もくてき</rt></ruby>に <ruby>合<rt>あ</rt></ruby>わせて <ruby>選<rt>えら</rt></ruby>ぶことが できます。\n\nたとえば、<ruby>大切<rt>たいせつ</rt></ruby>な <ruby>人<rt>ひと</rt></ruby>への プレゼントや お<ruby>祝<rt>いわ</rt></ruby>いの <ruby>品<rt>しな</rt></ruby>を <ruby>綺麗<rt>きれい</rt></ruby>に <ruby>包<rt>つつ</rt></ruby>むのに<ruby>使<rt>つか</rt></ruby>う <ruby>人<rt>ひと</rt></ruby>が <ruby>増<rt>ふ</rt></ruby>えました。また、スーパーへ <ruby>買<rt>か</rt></ruby>い<ruby>物<rt>もの</rt></ruby>に <ruby>行<rt>い</rt></ruby>くとき、エコバッグとして <ruby>使<rt>つか</rt></ruby>うことも できます。とても <ruby>丈夫<rt>じょうぶ</rt></ruby>な <ruby>布<rt>ぬの</rt></ruby>で <ruby>作<rt>つく</rt></ruby>られているので、<ruby>重<rt>おも</rt></ruby>い ワインの <ruby>瓶<rt>びん</rt></ruby>や <ruby>缶詰<rt>かんづめ</rt></ruby>、<ruby>厚<rt>あつ</rt></ruby>い <ruby>本<rt>ほん</rt></ruby>などを <ruby>運<rt>はこ</rt></ruby>ぶのにも<ruby>大変<rt>たいへん</rt></ruby> <ruby>便利<rt>べんり</rt></ruby>です。\n\nさらに、<ruby>使<rt>つか</rt></ruby>わないときは <ruby>小<rt>ちい</rt></ruby>さく たたんで かばんに <ruby>入<rt>い</rt></ruby>れることが できるので、<ruby>旅行<rt>りょこう</rt></ruby>の <ruby>荷物<rt>にもつ</rt></ruby>を <ruby>整理<rt>せいり</rt></ruby>するのにも<ruby>役<rt>やく</rt></ruby>に <ruby>立<rt>た</rt></ruby>ちます。プラスチックの <ruby>袋<rt>ふくろ</rt></ruby>を <ruby>減<rt>へ</rt></ruby>らして <ruby>地球<rt>ちきゅう</rt></ruby>の <ruby>環境<rt>かんきょう</rt></ruby>を <ruby>守<rt>まも</rt></ruby>るためにも、<ruby>毎日<rt>まいにち</rt></ruby>の <ruby>生活<rt>せいかつ</rt></ruby>で ふろしきを <ruby>使<rt>つか</rt></ruby>ってみませんか。",
    "questions": [
      {
        "id": "dk42-1",
        "question": "ふろしきは <ruby>昔<rt>むかし</rt></ruby>、<ruby>主<rt>おも</rt></ruby>に <ruby>何<rt>なに</rt></ruby>の ために <ruby>使<rt>つか</rt></ruby>われていましたか。",
        "options": [
          "<ruby>部屋<rt>へや</rt></ruby>を <ruby>掃除<rt>そうじ</rt></ruby>するため",
          "<ruby>時間<rt>じかん</rt></ruby>を <ruby>計算<rt>けいさん</rt></ruby>するため",
          "お<ruby>茶<rt>ちゃ</rt></ruby>や お<ruby>湯<rt>ゆ</rt></ruby>を <ruby>沸<rt>わ</rt></ruby>かすため",
          "<ruby>荷物<rt>にもつ</rt></ruby>を <ruby>包<rt>つつ</rt></ruby>んで <ruby>運<rt>はこ</rt></ruby>ぶため"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Công dụng truyền thống]\n• Dịch nghĩa: Ngày xưa, khăn Furoshiki chủ yếu được dùng để làm gì?\n• Quy tắc & Loại trừ: Đoạn 1 ghi rõ 「昔は主に荷物を包んで運ぶために使われていました」 (Ngày xưa chủ yếu được dùng để gói và mang hành lý). Các công dụng đun nước, tính toán, dọn dẹp không có trong bài."
      },
      {
        "id": "dk42-2",
        "question": "どうして ふろしきは <ruby>重<rt>おも</rt></ruby>い <ruby>物<rt>もの</rt></ruby>を <ruby>運<rt>はこ</rt></ruby>ぶのに<ruby>便利<rt>べんり</rt></ruby>ですか。",
        "options": [
          "<ruby>四角<rt>しかく</rt></ruby>い <ruby>形<rt>かたち</rt></ruby>だから",
          "とても <ruby>丈夫<rt>じょうぶ</rt></ruby>な <ruby>布<rt>ぬの</rt></ruby>で <ruby>作<rt>つく</rt></ruby>られているから",
          "<ruby>小<rt>ちい</rt></ruby>さく たためるから",
          "<ruby>昔<rt>むかし</rt></ruby>から <ruby>日本<rt>にほん</rt></ruby>に あるから"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Lý do / Nguyên nhân | Độ khó: Dễ | Trọng tâm: Đặc tính bền chắc]\n• Dịch nghĩa: Tại sao khăn Furoshiki lại tiện lợi để mang vật nặng?\n• Quy tắc & Loại trừ: Đoạn 2 viết 「とても丈夫な布で作られているので、重いワインの瓶や缶詰、厚い本などを運ぶのにも大変便利です」 (Vì được làm từ vải rất bền nên rất tiện mang đồ nặng). Các lý do còn lại không giải thích khả năng chịu nặng."
      },
      {
        "id": "dk42-3",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>に <ruby>書<rt>か</rt></ruby>いていない ふろしきの <ruby>使<rt>つか</rt></ruby>い<ruby>方<rt>かた</rt></ruby>は どれですか。",
        "options": [
          "<ruby>冬<rt>ふゆ</rt></ruby>に コートとして <ruby>着<rt>き</rt></ruby>る。",
          "エコバッグとして <ruby>使<rt>つか</rt></ruby>う。",
          "<ruby>旅行<rt>りょこう</rt></ruby>の <ruby>荷物<rt>にもつ</rt></ruby>を <ruby>整理<rt>せいり</rt></ruby>するのに<ruby>使<rt>つか</rt></ruby>う。",
          "プレゼントを <ruby>包<rt>つつ</rt></ruby>むのに<ruby>使<rt>つか</rt></ruby>う。"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Bẫy phủ định / Ngoại lệ | Độ khó: Trung bình | Trọng tâm: Nhận diện thông tin không có]\n• Dịch nghĩa: Cách dùng khăn Furoshiki nào KHÔNG được viết trong bài văn này?\n• Quy tắc & Loại trừ: Bài viết đề cập dùng làm túi sinh thái (エコバッグ), gói quà (プレゼントを包む), và sắp xếp hành lý du lịch (旅行の荷物を整理する). Việc mặc như áo khoác vào mùa đông không hề được nhắc đến."
      },
      {
        "id": "dk42-4",
        "question": "ふろしきの <ruby>特徴<rt>とくちょう</rt></ruby>として、<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "ふろしきは <ruby>一<rt>ひと</rt></ruby>つの <ruby>大<rt>おお</rt></ruby>きさしか <ruby>売<rt>う</rt></ruby>られていません。",
          "ふろしきは <ruby>目的<rt>もくてき</rt></ruby>に <ruby>合<rt>あ</rt></ruby>わせて <ruby>選<rt>えら</rt></ruby>ぶことが できます。",
          "ふろしきは <ruby>軽<rt>かる</rt></ruby>い <ruby>物<rt>もの</rt></ruby>しか <ruby>運<rt>はこ</rt></ruby>ぶことが できません。",
          "ふろしきは <ruby>使<rt>つか</rt></ruby>わないときも <ruby>場所<rt>ばしょ</rt></ruby>を とります。"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Xác nhận nội dung | Độ khó: Trung bình | Trọng tâm: Đọc hiểu tổng quát]\n• Dịch nghĩa: Câu nào đúng với nội dung bài văn?\n• Quy tắc & Loại trừ: Đoạn 1 viết 「大きさやデザインもいろいろありますから、目的に合わせて選ぶことができます」. Ba phương án còn lại đều trái ngược hoàn toàn với bài đọc (có nhiều cỡ, gấp nhỏ gọn được, mang được vật nặng)."
      },
      {
        "id": "dk42-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>を <ruby>書<rt>か</rt></ruby>いた <ruby>人<rt>ひと</rt></ruby>が <ruby>一番<rt>いちばん</rt></ruby> <ruby>言<rt>い</rt></ruby>いたい ことは <ruby>何<rt>なに</rt></ruby>ですか。",
        "options": [
          "スーパーへ <ruby>行<rt>い</rt></ruby>くときは プラスチックの <ruby>袋<rt>ふくろ</rt></ruby>を たくさん もらうべきだ。",
          "<ruby>昔<rt>むかし</rt></ruby>の <ruby>日本<rt>にほん</rt></ruby>の <ruby>布<rt>ぬの</rt></ruby>は とても <ruby>高<rt>たか</rt></ruby>いので <ruby>大切<rt>たいせつ</rt></ruby>に してほしい。",
          "<ruby>環境<rt>かんきょう</rt></ruby>を <ruby>守<rt>まも</rt></ruby>るためにも、<ruby>毎日<rt>まいにち</rt></ruby>の <ruby>生活<rt>せいかつ</rt></ruby>で ふろしきを <ruby>使<rt>つか</rt></ruby>ってほしい。",
          "<ruby>旅行<rt>りょこう</rt></ruby>に <ruby>行<rt>い</rt></ruby>くときは <ruby>大<rt>おお</rt></ruby>きい かばんを <ruby>買<rt>か</rt></ruby>うほうが いい。"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính / Thông điệp | Độ khó: Dễ | Trọng tâm: Câu kết bài]\n• Dịch nghĩa: Điều người viết bài văn này muốn nói nhất là gì?\n• Quy tắc & Loại trừ: Câu cuối bài kêu gọi 「プラスチックの袋を減らして地球の環境を守るためにも、毎日の生活でふろしきを使ってみませんか」 (Hãy thử dùng Furoshiki để giảm túi nhựa và bảo vệ môi trường). Các phương án khác sai lệch nội dung."
      }
    ],
    "translation": "\"Furoshiki\" là một tấm vải hình vuông được sử dụng ở Nhật Bản từ ngày xưa. Trước đây, nó chủ yếu được dùng để gói và mang hành lý, nhưng gần đây những cách sử dụng mới đang rất được ưa chuộng. Vì có nhiều kích cỡ và thiết kế đa dạng nên bạn có thể lựa chọn phù hợp với mục đích.\n\nVí dụ, ngày càng có nhiều người dùng để gói đẹp những món quà hoặc đồ chúc mừng gửi đến người quan trọng. Ngoài ra, khi đi mua sắm ở siêu thị, bạn cũng có thể dùng nó như một chiếc túi sinh thái. Vì được làm từ loại vải rất bền chắc nên nó cũng rất tiện lợi để mang những vật nặng như chai rượu vang, đồ hộp hay sách dày.\n\nHơn nữa, khi không sử dụng bạn có thể gấp nhỏ lại và cho vào cặp, nên nó cũng giúp ích cho việc sắp xếp hành lý khi đi du lịch. Để giảm túi nhựa và bảo vệ môi trường Trái Đất, bạn hãy thử sử dụng Furoshiki trong cuộc sống hàng ngày nhé?",
    "intro": {
      "id": "dokkai-42-start",
      "lessonId": "bai-42",
      "title": "Đọc hiểu · Bài 42 · Cơ bản",
      "subTitle": "Mũ bảo hiểm",
      "passage": "弟は<ruby>自転車<rt>じてんしゃ</rt></ruby>を買うために二万円ためました。店にはちょうど二万円の青い<ruby>自転車<rt>じてんしゃ</rt></ruby>もありましたが、ヘルメットを持っていません。三千円のヘルメットも<ruby>一緒<rt>いっしょ</rt></ruby>に買えるように、少し安い白い<ruby>自転車<rt>じてんしゃ</rt></ruby>にしました。",
      "questions": [
        {
          "id": "dk42-start-1",
          "question": "ヘルメットはいくらですか。",
          "options": [
            "二千円",
            "一万七千円",
            "三千円",
            "二万円"
          ],
          "correctIdx": 2,
          "explanation": "三千円 là giá chiếc mũ."
        },
        {
          "id": "dk42-start-2",
          "question": "どうして白いほうにしましたか。",
          "options": [
            "二万円以上持っていたから",
            "<ruby>安全<rt>あんぜん</rt></ruby>のための物も買いたかったから",
            "白が一番好きだから",
            "青い物が売れたから"
          ],
          "correctIdx": 1,
          "explanation": "Em dành lại tiền mua mũ bảo hiểm."
        }
      ],
      "translation": "Em trai tôi tiết kiệm hai vạn yên để mua xe đạp. Tiệm có xe xanh đúng hai vạn yên nhưng em chưa có mũ bảo hiểm. Để mua được cả chiếc mũ ba nghìn yên, em chọn xe trắng rẻ hơn một chút."
    },
    "challenge": {
      "id": "dokkai-42-plus",
      "lessonId": "bai-42",
      "title": "Đọc hiểu · Bài 42 · Nâng cao",
      "subTitle": "Sáng kiến tái sử dụng đồ cũ trong gia đình",
      "passage": "<ruby>最近<rt>さいきん</rt></ruby>、家のごみを減らして<ruby>環境<rt>かんきょう</rt></ruby>を守るために、使わなくなった古い物を別の形で生かしています。<ruby>先月<rt>せんげつ</rt></ruby>は、小さくなって着られなくなった弟のシャツを新しいバッグに作り変えてみました。<ruby>丈夫<rt>じょうぶ</rt></ruby>で厚い布でできているので、重い本やノートを運ぶのにちょうどいいのです。\nまた、お<ruby>菓子<rt>かし</rt></ruby>のきれいな紙の空き箱は捨てるのがもったいないため、机の上の<ruby>小物<rt>こもの</rt></ruby>を<ruby>整理<rt>せいり</rt></ruby>するのに使っています。消しゴムやクリップなど小さな<ruby>文房具<rt>ぶんぼうぐ</rt></ruby>を入れておくのにとても<ruby>便利<rt>べんり</rt></ruby>で、机が片づきました。さらに<ruby>先週<rt>せんしゅう</rt></ruby>は、ペットボトルの上を切って底に穴を開け、花を育てるための鉢も作りました。\n中が見えるので水や根の<ruby>様子<rt>ようす</rt></ruby>が分かりやすく、弟が<ruby>植物<rt>しょくぶつ</rt></ruby>の<ruby>世話<rt>せわ</rt></ruby>を覚えるのにも役立っています。こうした<ruby>工夫<rt>くふう</rt></ruby>はお金を<ruby>節約<rt>せつやく</rt></ruby>するためだけでなく、<ruby>家族<rt>かぞく</rt></ruby>の<ruby>会話<rt>かいわ</rt></ruby>が増えるきっかけにもなりました。休みの日には「次は何を作ろうか」と、母や弟と<ruby>一緒<rt>いっしょ</rt></ruby>にアイデアを出し合っています。これからも新しい物を買う前に、家にある物を別の<ruby>目的<rt>もくてき</rt></ruby>のために使えないか考えてみるつもりです。",
      "questions": [
        {
          "id": "dk42-plus-1",
          "question": "古い物を直して作ったものについて、<ruby>文章<rt>ぶんしょう</rt></ruby>と合っているのはどれですか。",
          "options": [
            "お<ruby>菓子<rt>かし</rt></ruby>の空き箱に穴を開けて、花を育てる鉢として使っている",
            "ペットボトルは重いノートを運ぶのに<ruby>便利<rt>べんり</rt></ruby>なのでカバンにした",
            "弟のシャツを切って、机の上の<ruby>小物<rt>こもの</rt></ruby>を<ruby>整理<rt>せいり</rt></ruby>する箱を作った",
            "弟のシャツは本を運ぶバッグに、ペットボトルは花の鉢に変えた"
          ],
          "correctIdx": 3,
          "explanation": "Áo sơ mi cũ của em trai được may thành túi đựng sách vở nặng, hộp bánh kẹo dùng đựng đồ văn phòng phẩm nhỏ, còn chai nhựa cắt phần trên đục lỗ đáy làm chậu hoa."
        },
        {
          "id": "dk42-plus-2",
          "question": "この<ruby>工夫<rt>くふう</rt></ruby>を続けて、<ruby>家族<rt>かぞく</rt></ruby>や「私」の考え方はどう変わりましたか。",
          "options": [
            "母が<ruby>一人<rt>ひとり</rt></ruby>で次のアイデアを考え、「私」は<ruby>手伝<rt>てつだ</rt></ruby>わないことにした",
            "ごみ<ruby>減量<rt>げんりょう</rt></ruby>や<ruby>節約<rt>せつやく</rt></ruby>だけでなく<ruby>家族<rt>かぞく</rt></ruby>の<ruby>会話<rt>かいわ</rt></ruby>も増え、すぐ買わずに<ruby>工夫<rt>くふう</rt></ruby>するようになった",
            "<ruby>植物<rt>しょくぶつ</rt></ruby>を育てるのが難しいため、弟が<ruby>世話<rt>せわ</rt></ruby>をやめてしまった",
            "手作りは<ruby>時間<rt>じかん</rt></ruby>がかかりすぎるので、新しい物を買ったほうが安いと思った"
          ],
          "correctIdx": 1,
          "explanation": "Việc tái dùng giúp giảm rác, tiết kiệm tiền, tăng trò chuyện giữa các thành viên và tập thói quen nghĩ cách dùng lại đồ cũ trước khi mua mới."
        },
        {
          "id": "dk42-plus-3",
          "question": "弟のシャツのどんなところが、バッグを作るのによかったですか。",
          "options": [
            "サイズが大きくなったところ",
            "小さな穴がたくさんあるところ",
            "布が薄くて中が見えるところ",
            "布が厚くて<ruby>丈夫<rt>じょうぶ</rt></ruby>なところ"
          ],
          "correctIdx": 3,
          "explanation": "Vải áo dày và bền, phù hợp để mang sách vở nặng."
        },
        {
          "id": "dk42-plus-4",
          "question": "机の上が片づいたのは、何をしたからですか。",
          "options": [
            "消しゴムやクリップを全部捨てたから",
            "お<ruby>菓子<rt>かし</rt></ruby>の箱に小さい<ruby>文房具<rt>ぶんぼうぐ</rt></ruby>を入れたから",
            "古いシャツで机をふいたから",
            "新しい机を買ったから"
          ],
          "correctIdx": 1,
          "explanation": "Hộp bánh được tận dụng để đựng các đồ nhỏ như tẩy và kẹp giấy."
        },
        {
          "id": "dk42-plus-5",
          "question": "弟が<ruby>植物<rt>しょくぶつ</rt></ruby>の<ruby>世話<rt>せわ</rt></ruby>を覚えるのに、どんな点が役立っていますか。",
          "options": [
            "花をかばんで<ruby>学校<rt>がっこう</rt></ruby>へ運べること",
            "母が<ruby>一人<rt>ひとり</rt></ruby>で全部育ててくれること",
            "毎日水をやらなくてもいいこと",
            "外から水や根の<ruby>様子<rt>ようす</rt></ruby>が見えること"
          ],
          "correctIdx": 3,
          "explanation": "Chai nhựa trong suốt cho phép quan sát nước và rễ cây, giúp em học cách chăm cây."
        }
      ],
      "translation": "Gần đây, để giảm rác thải trong nhà và bảo vệ môi trường, tôi đang tận dụng những đồ vật cũ không còn dùng nữa dưới một hình thức khác. Tháng trước, tôi đã thử biến chiếc áo sơ mi của em trai bị chật không mặc được nữa thành một chiếc túi mới. Vì được làm từ loại vải dày và bền nên nó rất vừa vặn để đựng mang những cuốn sách hay vở nặng. Ngoài ra, vì những chiếc hộp giấy đựng bánh kẹo xinh xắn bỏ đi rất phí nên tôi dùng để sắp xếp các đồ vật nhỏ trên bàn. Nó rất tiện để đựng sẵn những đồ văn phòng phẩm nhỏ như cục tẩy hay kẹp giấy, nhờ vậy bàn học đã gọn gàng hẳn. Thêm vào đó, tuần trước tôi cắt phần trên của chai nhựa rồi đục lỗ ở đáy để làm chậu trồng hoa. Vì nhìn thấy được bên trong nên rất dễ quan sát tình trạng nước và rễ cây, giúp ích cả cho việc em trai tôi tập cách chăm sóc cây cối. Những cách làm sáng tạo như thế không chỉ để tiết kiệm tiền mà còn trở thành dịp giúp gia đình trò chuyện nhiều hơn. Vào ngày nghỉ, tôi cùng mẹ và em trai bàn xem \"Lần tới làm gì nhỉ?\". Từ nay về sau, trước khi mua đồ mới, tôi dự định sẽ thử suy nghĩ xem đồ có sẵn trong nhà có thể dùng cho mục đích khác được hay không."
    }
  },
  {
    "id": "dokkai-43",
    "lessonId": "bai-43",
    "title": "Bài Đọc Hiểu - Bài 43 Minna",
    "subTitle": "Báo cáo nhanh tình hình biến động số liệu và hàng hóa tại cửa hàng",
    "description": "Đọc báo cáo nhanh tình hình hàng hóa, giá cả tại cửa hàng và trả lời câu hỏi.",
    "passage": "<ruby>今月<rt>こんげつ</rt></ruby>の <ruby>店<rt>みせ</rt></ruby>の <ruby>商品<rt>しょうひん</rt></ruby>に ついて <ruby>報告<rt>ほうこく</rt></ruby>します。<ruby>最近<rt>さいきん</rt></ruby>、ガソリンの <ruby>値段<rt>ねだん</rt></ruby>が <ruby>上<rt>あ</rt></ruby>がって いるので、<ruby>野菜<rt>やさい</rt></ruby>や <ruby>果物<rt>くだもの</rt></ruby>の <ruby>値段<rt>ねだん</rt></ruby>も <ruby>少<rt>すこ</rt></ruby>しずつ <ruby>上<rt>あ</rt></ruby>がりそうです。しかし、<ruby>冷房<rt>れいぼう</rt></ruby>や <ruby>暖房<rt>だんぼう</rt></ruby>の <ruby>季節<rt>きせつ</rt></ruby>が <ruby>近<rt>ちか</rt></ruby>づいて いるため、<ruby>電気製品<rt>でんきせいひん</rt></ruby>の <ruby>注文<rt>ちゅうもん</rt></ruby>は <ruby>先月<rt>せんげつ</rt></ruby>より <ruby>増<rt>ふ</rt></ruby>えて います。<ruby>特<rt>とく</rt></ruby>に、<ruby>使<rt>つか</rt></ruby>い<ruby>方<rt>かた</rt></ruby>が <ruby>楽<rt>らく</rt></ruby>で センスが いい <ruby>商品<rt>しょうひん</rt></ruby>は、すぐに なくなりそうです。<ruby>一方<rt>いっぽう</rt></ruby>、<ruby>古<rt>ふる</rt></ruby>い モデルの テレビは <ruby>値段<rt>ねだん</rt></ruby>が <ruby>下<rt>さ</rt></ruby>がって いますが、まだ あまり <ruby>売<rt>う</rt></ruby>れそうに ありません。それから、<ruby>今朝<rt>けさ</rt></ruby> <ruby>倉庫<rt>そうこ</rt></ruby>で <ruby>大<rt>おお</rt></ruby>きい <ruby>箱<rt>はこ</rt></ruby>の ひもが <ruby>切<rt>き</rt></ruby>れて、<ruby>荷物<rt>にもつ</rt></ruby>が <ruby>下<rt>した</rt></ruby>に <ruby>落<rt>お</rt></ruby>ちました。<ruby>箱<rt>はこ</rt></ruby>の <ruby>中<rt>なか</rt></ruby>の お<ruby>皿<rt>さら</rt></ruby>は <ruby>壊<rt>こわ</rt></ruby>れて いませんでしたが、<ruby>機械<rt>きかい</rt></ruby>の ほうから <ruby>少<rt>すこ</rt></ruby>し <ruby>変<rt>へん</rt></ruby>な <ruby>音<rt>おと</rt></ruby>が <ruby>聞<rt>き</rt></ruby>こえました。<ruby>午後<rt>ごご</rt></ruby>は、<ruby>新<rt>あたら</rt></ruby>しい ひもと テープを <ruby>店<rt>みせ</rt></ruby>で <ruby>急<rt>いそ</rt></ruby>いで <ruby>買<rt>か</rt></ruby>って <ruby>来<rt>き</rt></ruby>ます。<ruby>来月<rt>らいげつ</rt></ruby>から <ruby>新<rt>あたら</rt></ruby>しい <ruby>会員<rt>かいいん</rt></ruby>の <ruby>数<rt>かず</rt></ruby>も さらに <ruby>増<rt>ふ</rt></ruby>えそうなので、みんなで <ruby>店<rt>みせ</rt></ruby>の <ruby>準備<rt>じゅんび</rt></ruby>を しっかり <ruby>進<rt>すす</rt></ruby>めましょう。",
    "questions": [
      {
        "id": "dk43-1",
        "question": "どうして <ruby>野菜<rt>やさい</rt></ruby>や <ruby>果物<rt>くだもの</rt></ruby>の <ruby>値段<rt>ねだん</rt></ruby>が <ruby>上<rt>あ</rt></ruby>がりそうですか。",
        "options": [
          "ガソリンの <ruby>値段<rt>ねだん</rt></ruby>が <ruby>上<rt>あ</rt></ruby>がって いるからです。",
          "<ruby>会員<rt>かいいん</rt></ruby>の <ruby>数<rt>かず</rt></ruby>が <ruby>減<rt>へ</rt></ruby>って いるからです。",
          "<ruby>倉庫<rt>そうこ</rt></ruby>で <ruby>荷物<rt>にもつ</rt></ruby>が <ruby>落<rt>お</rt></ruby>ちたからです。",
          "<ruby>電気製品<rt>でんきせいひん</rt></ruby>の <ruby>注文<rt>ちゅうもん</rt></ruby>が <ruby>増<rt>ふ</rt></ruby>えたからです。"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nguyên nhân | Độ khó: Dễ | Trọng tâm: Tìm thông tin trực tiếp]\n• Dịch nghĩa: Tại sao giá rau củ và trái cây trông có vẻ sắp tăng? - Vì giá xăng đang tăng.\n• Quy tắc & Loại trừ: Đoạn văn ghi rõ 「ガソリンの値段が上がっているので、野菜や果物の値段も少しずつ上がりそうです」. Các phương án khác không phải nguyên nhân."
      },
      {
        "id": "dk43-2",
        "question": "どんな <ruby>商品<rt>しょうひん</rt></ruby>が すぐに なくなりそうですか。",
        "options": [
          "<ruby>少<rt>すこ</rt></ruby>し <ruby>変<rt>へん</rt></ruby>な <ruby>音<rt>おと</rt></ruby>が する <ruby>機械<rt>きかい</rt></ruby>",
          "<ruby>値段<rt>ねだん</rt></ruby>が <ruby>下<rt>さ</rt></ruby>がった <ruby>古<rt>ふる</rt></ruby>い テレビ",
          "<ruby>使<rt>つか</rt></ruby>い<ruby>方<rt>かた</rt></ruby>が <ruby>楽<rt>らく</rt></ruby>で センスが いい <ruby>商品<rt>しょうひん</rt></ruby>",
          "<ruby>倉庫<rt>そうこ</rt></ruby>に ある <ruby>大<rt>おお</rt></ruby>きい <ruby>箱<rt>はこ</rt></ruby>の お<ruby>皿<rt>さら</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Định vị thông tin]\n• Dịch nghĩa: Sản phẩm như thế nào trông sắp hết hàng ngay? - Sản phẩm dễ dùng và có gu thẩm mỹ.\n• Quy tắc & Loại trừ: Bài đọc nêu 「使い方が楽でセンスがいい商品は、すぐなくなりそうです」. Tivi cũ bán chậm, còn đĩa và máy là đồ trong kho."
      },
      {
        "id": "dk43-3",
        "question": "<ruby>今朝<rt>けさ</rt></ruby>、<ruby>倉庫<rt>そうこ</rt></ruby>で <ruby>何<rt>なに</rt></ruby>が ありましたか。",
        "options": [
          "テレビの <ruby>注文<rt>ちゅうもん</rt></ruby>が たくさん <ruby>来<rt>き</rt></ruby>ました。",
          "<ruby>箱<rt>はこ</rt></ruby>の ひもが <ruby>切<rt>き</rt></ruby>れて、<ruby>荷物<rt>にもつ</rt></ruby>が <ruby>落<rt>お</rt></ruby>ちました。",
          "<ruby>新<rt>あたら</rt></ruby>しい <ruby>会員<rt>かいいん</rt></ruby>が <ruby>急<rt>きゅう</rt></ruby>に <ruby>増<rt>ふ</rt></ruby>えました。",
          "<ruby>箱<rt>はこ</rt></ruby>の <ruby>中<rt>なか</rt></ruby>の お<ruby>皿<rt>さら</rt></ruby>が <ruby>全部<rt>ぜんぶ</rt></ruby> <ruby>壊<rt>こわ</rt></ruby>れました。"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Sự việc | Độ khó: Dễ | Trọng tâm: Nắm bắt chi tiết sự cố]\n• Dịch nghĩa: Sáng nay trong kho đã xảy ra chuyện gì? - Dây thùng bị đứt và hành lý rơi xuống.\n• Quy tắc & Loại trừ: Văn bản ghi 「今朝倉庫で大きい箱のひもが切れて、荷物が下に落ちました」 và khẳng định đĩa không bị vỡ."
      },
      {
        "id": "dk43-4",
        "question": "<ruby>店<rt>みせ</rt></ruby>の <ruby>今後<rt>こんご</rt></ruby>の <ruby>予定<rt>よてい</rt></ruby>や <ruby>売<rt>う</rt></ruby>れ<ruby>行<rt>ゆ</rt></ruby>きについて <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>来月<rt>らいげつ</rt></ruby>から <ruby>会員<rt>かいいん</rt></ruby>の <ruby>数<rt>かず</rt></ruby>が <ruby>減<rt>へ</rt></ruby>りそうです。",
          "<ruby>電気製品<rt>でんきせいひん</rt></ruby>の <ruby>注文<rt>ちゅうもん</rt></ruby>は <ruby>先月<rt>せんげつ</rt></ruby>より <ruby>減<rt>へ</rt></ruby>って います。",
          "<ruby>古<rt>ふる</rt></ruby>い テレビは <ruby>値段<rt>ねだん</rt></ruby>が <ruby>下<rt>さ</rt></ruby>がって、とても よく <ruby>売<rt>う</rt></ruby>れて います。",
          "<ruby>午後<rt>ごご</rt></ruby>、<ruby>新<rt>あたら</rt></ruby>しい ひもと テープを <ruby>買<rt>か</rt></ruby>って <ruby>来<rt>き</rt></ruby>ます。"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Đúng/Sai | Độ khó: Trung bình | Trọng tâm: Đối chiếu thông tin]\n• Dịch nghĩa: Câu nào khớp với nội dung bài đọc? - Buổi chiều sẽ đi mua dây buộc và băng dính mới về.\n• Quy tắc & Loại trừ: Bài viết ghi rõ 「午後は、新しいひもとテープを店で急いで買って来ます」. Ba phương án còn lại đều đảo ngược thông tin trong bài."
      },
      {
        "id": "dk43-5",
        "question": "この <ruby>報告<rt>ほうこく</rt></ruby>を <ruby>書<rt>か</rt></ruby>いた <ruby>人<rt>ひと</rt></ruby>は、<ruby>最後<rt>さいご</rt></ruby>に スタッフへ <ruby>何<rt>なに</rt></ruby>を <ruby>呼<rt>よ</rt></ruby>びかけて いますか。",
        "options": [
          "<ruby>冷房<rt>れいぼう</rt></ruby>と <ruby>暖房<rt>だんぼう</rt></ruby>を <ruby>全部<rt>ぜんぶ</rt></ruby> <ruby>止<rt>と</rt></ruby>めること",
          "<ruby>古<rt>ふる</rt></ruby>い テレビを <ruby>倉庫<rt>そうこ</rt></ruby>から <ruby>捨<rt>す</rt></ruby>てること",
          "<ruby>店<rt>みせ</rt></ruby>の <ruby>準備<rt>じゅんび</rt></ruby>を みんなで しっかり <ruby>進<rt>すす</rt></ruby>めること",
          "<ruby>野菜<rt>やさい</rt></ruby>と <ruby>果物<rt>くだもの</rt></ruby>の <ruby>値段<rt>ねだん</rt></ruby>を すぐ <ruby>下<rt>さ</rt></ruby>げること"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Trung bình | Trọng tâm: Thông điệp kết bài]\n• Dịch nghĩa: Người viết báo cáo này cuối bài kêu gọi nhân viên làm gì? - Mọi người cùng chuẩn bị cửa hàng thật chu đáo.\n• Quy tắc & Loại trừ: Câu cuối cùng ghi 「みんなで店の準備をしっかり進めましょう」. Các hành động còn lại không có trong bài."
      }
    ],
    "translation": "Tôi xin báo cáo về hàng hóa của cửa hàng trong tháng này. Gần đây, vì giá xăng đang tăng nên giá rau củ và trái cây có vẻ cũng sẽ tăng dần từng chút một. Tuy nhiên, do mùa dùng máy lạnh và máy sưởi đang đến gần nên đơn đặt hàng các thiết bị điện đang tăng hơn so với tháng trước. Đặc biệt, những sản phẩm có cách sử dụng nhẹ nhàng và thiết kế có gu thẩm mỹ có vẻ sẽ hết hàng ngay lập tức. Mặt khác, tivi mẫu cũ dù giá đã giảm xuống nhưng vẫn chưa có vẻ bán chạy lắm. Ngoài ra, sáng nay trong kho dây buộc của một chiếc thùng lớn bị đứt khiến hành lý rơi xuống dưới. Đĩa bên trong thùng không bị vỡ, nhưng từ phía máy móc nghe thấy tiếng động hơi kỳ lạ. Buổi chiều, tôi sẽ vội đi mua dây buộc và băng dính mới ở cửa hàng mang về. Từ tháng sau số lượng hội viên mới có vẻ cũng sẽ tăng thêm nữa nên mọi người hãy cùng nhau chuẩn bị cửa hàng thật chu đáo nhé.",
    "intro": {
      "id": "dokkai-43-start",
      "lessonId": "bai-43",
      "title": "Đọc hiểu · Bài 43 · Cơ bản",
      "subTitle": "Sân bóng",
      "passage": "日が短くなったので、<ruby>今月<rt>こんげつ</rt></ruby>から<ruby>練習<rt>れんしゅう</rt></ruby>を三十分早く終えます。今までは<ruby>四時<rt>よじ</rt></ruby>から<ruby>六時<rt>ろくじ</rt></ruby>まででした。<ruby>練習<rt>れんしゅう</rt></ruby>の長さを変えないため、始める<ruby>時間<rt>じかん</rt></ruby>も早くします。<ruby>準備<rt>じゅんび</rt></ruby>は<ruby>練習<rt>れんしゅう</rt></ruby>が始まる十分前までに終えてください。五時半にはもう暗くなりそうです。",
      "questions": [
        {
          "id": "dk43-start-1",
          "question": "今までの<ruby>練習<rt>れんしゅう</rt></ruby>は<ruby>何時間<rt>なんじかん</rt></ruby>でしたか。",
          "options": [
            "一時間",
            "一時間半",
            "三時間",
            "<ruby>二時間<rt>にじかん</rt></ruby>"
          ],
          "correctIdx": 3,
          "explanation": "Từ bốn đến sáu giờ là hai tiếng."
        },
        {
          "id": "dk43-start-2",
          "question": "<ruby>準備<rt>じゅんび</rt></ruby>は<ruby>何時<rt>なんじ</rt></ruby>までですか。",
          "options": [
            "三時半",
            "三時二十分",
            "三時五十分",
            "五時半"
          ],
          "correctIdx": 1,
          "explanation": "Bắt đầu 15 giờ 30 nên phải chuẩn bị xong lúc 15 giờ 20."
        }
      ],
      "translation": "Ngày ngắn lại nên từ tháng này sẽ kết thúc buổi tập sớm hơn ba mươi phút. Trước đây tập từ bốn đến sáu giờ. Để giữ nguyên thời lượng, giờ bắt đầu cũng được đẩy sớm lên. Hãy chuẩn bị xong muộn nhất mười phút trước buổi tập. Có vẻ năm rưỡi trời đã tối."
    },
    "challenge": {
      "id": "dokkai-43-plus",
      "lessonId": "bai-43",
      "title": "Đọc hiểu · Bài 43 · Nâng cao",
      "subTitle": "Xử lý cơn mưa bất ngờ khi biểu diễn ngoài trời",
      "passage": "<ruby>先週<rt>せんしゅう</rt></ruby>の<ruby>日曜日<rt>にちようび</rt></ruby>、私は入っている<ruby>音楽<rt>おんがく</rt></ruby>サークルの<ruby>仲間<rt>なかま</rt></ruby>と、<ruby>公園<rt>こうえん</rt></ruby>の<ruby>広場<rt>ひろば</rt></ruby>で小さな<ruby>演奏会<rt>えんそうかい</rt></ruby>を開きました。<ruby>午前中<rt>ごぜんちゅう</rt></ruby>はよく晴れていましたが、始まる三十分前の午後一時ごろから急に空が暗くなってきました。見上げると黒い雲がどんどん増えてきて、冷たい風も強く吹いてきました。\n<ruby>仲間<rt>なかま</rt></ruby>の<ruby>一人<rt>ひとり</rt></ruby>が空を見て、「これはすぐにでも雨が降りそうだね」と言いました。<ruby>楽譜<rt>がくふ</rt></ruby>が今にも風で飛ばされそうだったので、私たちはあわててクリップで止めました。さらに、このまま外で<ruby>演奏<rt>えんそう</rt></ruby>すると、<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>楽器<rt>がっき</rt></ruby>が濡れて壊れそうでした。\nそこへ<ruby>公園<rt>こうえん</rt></ruby>の係の人が来て、「隣に<ruby>屋根<rt>やね</rt></ruby>のある<ruby>建物<rt>たてもの</rt></ruby>があるから、そちらへ移ったほうがいいですよ」と教えてくれました。私たちは急いで<ruby>椅子<rt>いす</rt></ruby>や<ruby>楽器<rt>がっき</rt></ruby>を運び、ちょうど雨が降ってきたときに<ruby>屋根<rt>やね</rt></ruby>の下へ入ることができました。雨の音で<ruby>演奏<rt>えんそう</rt></ruby>が聞こえなくなるかと<ruby>心配<rt>しんぱい</rt></ruby>しましたが、お客さんもたくさん集まってきて楽しそうに聴いてくれました。<ruby>一時<rt>いちじ</rt></ruby>はどうなるかと思いましたが、<ruby>予定<rt>よてい</rt></ruby>どおり<ruby>最後<rt>さいご</rt></ruby>まで<ruby>演奏<rt>えんそう</rt></ruby>できて<ruby>本当<rt>ほんとう</rt></ruby>によかったです。",
      "questions": [
        {
          "id": "dk43-plus-1",
          "question": "<ruby>場所<rt>ばしょ</rt></ruby>を変えた<ruby>一番<rt>いちばん</rt></ruby>の<ruby>理由<rt>りゆう</rt></ruby>は何ですか。",
          "options": [
            "お客さんが雨の音を聞きたかったから",
            "<ruby>広場<rt>ひろば</rt></ruby>にいすを置けなかったから",
            "雨で<ruby>楽器<rt>がっき</rt></ruby>が使えなくなるかもしれなかったから",
            "朝から強い雨が降っていたから"
          ],
          "correctIdx": 2,
          "explanation": "Mây đen và gió mạnh báo hiệu mưa, nhạc cụ có nguy cơ bị hỏng nếu bị ướt."
        },
        {
          "id": "dk43-plus-2",
          "question": "<ruby>心配<rt>しんぱい</rt></ruby>していたことと<ruby>実際<rt>じっさい</rt></ruby>の<ruby>結果<rt>けっか</rt></ruby>はどう違いましたか。",
          "options": [
            "風が<ruby>心配<rt>しんぱい</rt></ruby>だったが、雨は降らなかった",
            "雨の音が<ruby>心配<rt>しんぱい</rt></ruby>だったが、客は楽しみ、<ruby>最後<rt>さいご</rt></ruby>まで弾けた",
            "客が来ないと思ったので、始める前に<ruby>中止<rt>ちゅうし</rt></ruby>した",
            "<ruby>楽譜<rt>がくふ</rt></ruby>をなくしたので、<ruby>演奏<rt>えんそう</rt></ruby>を<ruby>途中<rt>とちゅう</rt></ruby>でやめた"
          ],
          "correctIdx": 1,
          "explanation": "Dù lo tiếng mưa át nhạc, nhóm vẫn biểu diễn trọn chương trình và khán giả có vẻ thích thú."
        },
        {
          "id": "dk43-plus-3",
          "question": "空が暗くなったのは午後一時ごろです。<ruby>演奏会<rt>えんそうかい</rt></ruby>は<ruby>何時<rt>なんじ</rt></ruby>に始まる<ruby>予定<rt>よてい</rt></ruby>でしたか。",
          "options": [
            "午後二時半ごろ",
            "午後一時半ごろ",
            "午後一時ごろ",
            "午後十二時半ごろ"
          ],
          "correctIdx": 1,
          "explanation": "Trời tối sầm khoảng một giờ, tức ba mươi phút trước giờ diễn dự kiến."
        },
        {
          "id": "dk43-plus-4",
          "question": "<ruby>楽譜<rt>がくふ</rt></ruby>が飛ばされそうになったとき、すぐに何をしましたか。",
          "options": [
            "クリップで<ruby>楽譜<rt>がくふ</rt></ruby>を留めた",
            "いすの下に<ruby>楽器<rt>がっき</rt></ruby>を置いた",
            "<ruby>演奏会<rt>えんそうかい</rt></ruby>をやめた",
            "お客さんに<ruby>楽譜<rt>がくふ</rt></ruby>を配った"
          ],
          "correctIdx": 0,
          "explanation": "Nhóm dùng kẹp giữ bản nhạc ngay khi gió mạnh, trước lúc di chuyển."
        },
        {
          "id": "dk43-plus-5",
          "question": "雨が降り始めたとき、どこまで<ruby>準備<rt>じゅんび</rt></ruby>ができていましたか。",
          "options": [
            "まだ<ruby>広場<rt>ひろば</rt></ruby>で<ruby>楽器<rt>がっき</rt></ruby>を出し始めたところだった",
            "<ruby>公園<rt>こうえん</rt></ruby>に着く前でまだ家にいた",
            "いすや<ruby>楽器<rt>がっき</rt></ruby>を運んで<ruby>屋根<rt>やね</rt></ruby>の下に入ったところだった",
            "<ruby>演奏会<rt>えんそうかい</rt></ruby>が終わって全員帰ったところだった"
          ],
          "correctIdx": 2,
          "explanation": "Nhóm vừa kịp chuyển ghế và nhạc cụ vào chỗ có mái che đúng lúc mưa bắt đầu."
        }
      ],
      "translation": "Chủ nhật tuần trước, tôi cùng các bạn trong câu lạc bộ âm nhạc mình tham gia đã tổ chức một buổi hòa nhạc nhỏ tại quảng trường công viên. Buổi sáng trời nắng đẹp, nhưng từ khoảng một giờ chiều, ba mươi phút trước khi bắt đầu, bầu trời đột nhiên tối sầm lại. Ngước nhìn lên thì thấy mây đen kéo đến ngày càng nhiều, gió lạnh cũng thổi tới mạnh hơn. Một người bạn nhìn lên trời và nói: \"Trông thế này thì trời sắp mưa đến nơi rồi đấy\". Vì bản nhạc suýt nữa bị gió thổi bay mất nên chúng tôi vội vàng dùng kẹp giữ lại. Hơn nữa, nếu cứ biểu diễn ở ngoài trời như vậy thì nhạc cụ quý có vẻ sẽ bị ướt và hỏng mất. Đúng lúc đó nhân viên công viên đi tới bảo chúng tôi: \"Ở ngay bên cạnh có tòa nhà có mái che đấy, các bạn nên chuyển sang bên đó thì hơn\". Chúng tôi vội vã khiêng ghế và nhạc cụ đi, và vừa đúng lúc trời bắt đầu đổ mưa thì cả nhóm kịp vào dưới mái che. Tuy đã lo tiếng mưa sẽ làm khó nghe tiếng đàn hát, nhưng rất đông khán giả cũng kéo tới và lắng nghe với vẻ thích thú. Có lúc tưởng không biết sự việc sẽ ra sao, nhưng thật may là chúng tôi đã biểu diễn trọn vẹn theo kế hoạch."
    }
  },
  {
    "id": "dokkai-44",
    "lessonId": "bai-44",
    "title": "Bài Đọc Hiểu - Bài 44 Minna",
    "subTitle": "Tổng hợp phản hồi khách hàng & hướng dẫn chọn sản phẩm (Customer product feedback summary)",
    "description": "Đọc báo cáo phản hồi khách hàng về máy pha trà mới và trả lời các câu hỏi về cải tiến, tính năng và cách chọn mua.",
    "passage": "お<ruby>茶<rt>ちゃ</rt></ruby>メーカーについてのアンケートと<ruby>選<rt>えら</rt></ruby>び<ruby>方<rt>かた</rt></ruby>\n\n<ruby>先月<rt>せんげつ</rt></ruby>、お<ruby>茶<rt>ちゃ</rt></ruby>メーカーを<ruby>買<rt>か</rt></ruby>った<ruby>人<rt>ひと</rt></ruby>にアンケートをしました。<ruby>前<rt>まえ</rt></ruby>の<ruby>商品<rt>しょうひん</rt></ruby>は、お<ruby>湯<rt>ゆ</rt></ruby>が<ruby>熱<rt>あつ</rt></ruby>すぎることや、ボタンが<ruby>小<rt>ちい</rt></ruby>さくて<ruby>押<rt>お</rt></ruby>しにくいことなどの<ruby>意見<rt>いけん</rt></ruby>がありました。また、<ruby>一度<rt>いちど</rt></ruby>に<ruby>作<rt>つく</rt></ruby>る<ruby>量<rt>りょう</rt></ruby>が<ruby>多<rt>おお</rt></ruby>すぎるという<ruby>声<rt>こえ</rt></ruby>もありました。\n\nそこで、<ruby>今月<rt>こんげつ</rt></ruby>から<ruby>売<rt>う</rt></ruby>る<ruby>新<rt>あたら</rt></ruby>しい<ruby>商品<rt>しょうひん</rt></ruby>は、いろいろな<ruby>点<rt>てん</rt></ruby>を<ruby>直<rt>なお</rt></ruby>しました。まず、やけどをしないように、もっと<ruby>安全<rt>あんぜん</rt></ruby>にしました。また、ボタンを<ruby>大<rt>おお</rt></ruby>きくして、お<ruby>年寄<rt>としよ</rt></ruby>りにも<ruby>使<rt>つか</rt></ruby>いやすくしました。お<ruby>茶<rt>ちゃ</rt></ruby>の<ruby>濃<rt>こ</rt></ruby>さも<ruby>自分<rt>じぶん</rt></ruby>で<ruby>調節<rt>ちょうせつ</rt></ruby>できますから、<ruby>濃<rt>こ</rt></ruby>いお<ruby>茶<rt>ちゃ</rt></ruby>が<ruby>好<rt>す</rt></ruby>きな<ruby>人<rt>ひと</rt></ruby>も<ruby>薄<rt>うす</rt></ruby>いお<ruby>茶<rt>ちゃ</rt></ruby>が<ruby>好<rt>す</rt></ruby>きな<ruby>人<rt>ひと</rt></ruby>も、おいしく<ruby>飲<rt>の</rt></ruby>めます。\n\nサイズは<ruby>二<rt>ふた</rt></ruby>つあります。<ruby>一人<rt>ひとり</rt></ruby>で<ruby>使<rt>つか</rt></ruby>う<ruby>人<rt>ひと</rt></ruby>は<ruby>小<rt>ちい</rt></ruby>さいタイプにすると<ruby>便利<rt>べんり</rt></ruby>です。<ruby>家族<rt>かぞく</rt></ruby>で<ruby>使<rt>つか</rt></ruby>う<ruby>人<rt>ひと</rt></ruby>は、<ruby>量<rt>りょう</rt></ruby>が<ruby>二倍<rt>にばい</rt></ruby>の<ruby>大<rt>おお</rt></ruby>きいタイプにするといいでしょう。",
    "questions": [
      {
        "id": "dk44-1",
        "question": "<ruby>前<rt>まえ</rt></ruby>の<ruby>商品<rt>しょうひん</rt></ruby>について、どんな<ruby>意見<rt>いけん</rt></ruby>がありましたか。",
        "options": [
          "お<ruby>湯<rt>ゆ</rt></ruby>がぬるすぎること",
          "<ruby>量<rt>りょう</rt></ruby>が<ruby>少<rt>すく</rt></ruby>なすぎること",
          "<ruby>味<rt>あじ</rt></ruby>が<ruby>薄<rt>うす</rt></ruby>すぎること",
          "ボタンが<ruby>押<rt>お</rt></ruby>しにくいこと"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Khai thác ý kiến phản hồi]\n• Dịch nghĩa: Về sản phẩm trước đây, đã có ý kiến như thế nào?\n• Quy tắc & Loại trừ: Đoạn 1 nêu rõ 「ボタンが小さくて押しにくいことなどの意見がありました」. Các chi tiết vị nhạt quá, lượng ít quá hay nước nguội quá đều trái với bài."
      },
      {
        "id": "dk44-2",
        "question": "お<ruby>年寄<rt>としよ</rt></ruby>りにも<ruby>使<rt>つか</rt></ruby>いやすくするために、<ruby>何<rt>なに</rt></ruby>を<ruby>直<rt>なお</rt></ruby>しましたか。",
        "options": [
          "お<ruby>茶<rt>ちゃ</rt></ruby>の<ruby>量<rt>りょう</rt></ruby>を<ruby>二倍<rt>にばい</rt></ruby>にしました",
          "ボタンを<ruby>小<rt>ちい</rt></ruby>さくしました",
          "ボタンを<ruby>大<rt>おお</rt></ruby>きくしました",
          "サイズを<ruby>一<rt>ひと</rt></ruby>つにしました"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Cải tiến | Độ khó: Dễ | Trọng tâm: Nắm bắt điểm sửa đổi]\n• Dịch nghĩa: Để người lớn tuổi cũng dễ sử dụng, người ta đã sửa điểm nào?\n• Quy tắc & Loại trừ: Đoạn 2 ghi 「ボタンを大きくして、お年寄りにも使いやすくしました」. Các phương án thu nhỏ nút, tăng gấp đôi lượng trà hay chỉ làm một kích cỡ đều sai."
      },
      {
        "id": "dk44-3",
        "question": "<ruby>新<rt>あたら</rt></ruby>しい<ruby>商品<rt>しょうひん</rt></ruby>で、<ruby>自分<rt>じぶん</rt></ruby>で<ruby>調節<rt>ちょうせつ</rt></ruby>できるものは<ruby>何<rt>なに</rt></ruby>ですか。",
        "options": [
          "<ruby>商品<rt>しょうひん</rt></ruby>の<ruby>値段<rt>ねだん</rt></ruby>",
          "ボタンの<ruby>大<rt>おお</rt></ruby>きさ",
          "カップの<ruby>数<rt>かず</rt></ruby>",
          "お<ruby>茶<rt>ちゃ</rt></ruby>の<ruby>濃<rt>こ</rt></ruby>さ"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chức năng | Độ khó: Dễ | Trọng tâm: Tính năng mới]\n• Dịch nghĩa: Ở sản phẩm mới, thứ có thể tự điều chỉnh là gì?\n• Quy tắc & Loại trừ: Đoạn 2 nêu 「お茶の濃さも自分で調節できます」. Kích thước nút, số lượng cốc và giá cả không phải là thứ người dùng tự điều chỉnh."
      },
      {
        "id": "dk44-4",
        "question": "<ruby>新<rt>あたら</rt></ruby>しいお<ruby>茶<rt>ちゃ</rt></ruby>メーカーの<ruby>改善点<rt>かいぜんてん</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>新<rt>あたら</rt></ruby>しい<ruby>商品<rt>しょうひん</rt></ruby>のサイズは<ruby>三<rt>みっ</rt></ruby>つあります",
          "<ruby>新<rt>あたら</rt></ruby>しい<ruby>商品<rt>しょうひん</rt></ruby>は<ruby>前<rt>まえ</rt></ruby>より<ruby>安全<rt>あんぜん</rt></ruby>になりました",
          "<ruby>前<rt>まえ</rt></ruby>の<ruby>商品<rt>しょうひん</rt></ruby>はやけどをしにくかったです",
          "<ruby>新<rt>あたら</rt></ruby>しい<ruby>商品<rt>しょうひん</rt></ruby>は<ruby>薄<rt>うす</rt></ruby>いお<ruby>茶<rt>ちゃ</rt></ruby>しか<ruby>作<rt>つく</rt></ruby>れません"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Đối chiếu thông tin đúng sai]\n• Dịch nghĩa: Nội dung nào phù hợp với bài đọc?\n• Quy tắc & Loại trừ: Bài đọc ghi rõ sản phẩm mới đã làm cho an toàn hơn để tránh bị bỏng (もっと安全にしました). Ba nhận định còn lại đều mâu thuẫn với thông tin trong bài."
      },
      {
        "id": "dk44-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>を <ruby>読<rt>よ</rt></ruby>んだ <ruby>人<rt>ひと</rt></ruby>のうち、<ruby>家族<rt>かぞく</rt></ruby>で <ruby>使<rt>つか</rt></ruby>う <ruby>人<rt>ひと</rt></ruby>は どんな タイプに したら いいですか。",
        "options": [
          "<ruby>量<rt>りょう</rt></ruby>が<ruby>二倍<rt>にばい</rt></ruby>の<ruby>大<rt>おお</rt></ruby>きいタイプ",
          "<ruby>前<rt>まえ</rt></ruby>に<ruby>売<rt>う</rt></ruby>っていたタイプ",
          "<ruby>量<rt>りょう</rt></ruby>が<ruby>半分<rt>はんぶん</rt></ruby>の<ruby>小<rt>ちい</rt></ruby>さいタイプ",
          "ボタンがないタイプ"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Lựa chọn | Độ khó: Dễ | Trọng tâm: Hướng dẫn chọn sản phẩm]\n• Dịch nghĩa: Người dùng cho gia đình thì nên chọn loại như thế nào?\n• Quy tắc & Loại trừ: Đoạn cuối khuyên rõ 「家族で使う人は、量が二倍の大きいタイプにするといいでしょう」. Loại nhỏ dành cho một người, còn hai phương án còn lại không có trong hướng dẫn."
      }
    ],
    "translation": "Khảo sát và cách chọn máy pha trà.\n\nTháng trước, chúng tôi đã thực hiện khảo sát đối với những người đã mua máy pha trà. Về sản phẩm trước đây, có các ý kiến như nước nóng quá mức hay nút bấm nhỏ nên khó ấn. Ngoài ra, cũng có ý kiến cho rằng lượng trà pha một lần nhiều quá mức.\n\nVì vậy, sản phẩm mới được bán từ tháng này đã sửa lại nhiều điểm. Trước tiên, để không bị bỏng, chúng tôi đã làm cho máy an toàn hơn. Tiếp theo, chúng tôi đã làm nút bấm to hơn để người lớn tuổi cũng dễ sử dụng. Độ đậm của trà cũng có thể tự điều chỉnh, nên dù là người thích trà đậm hay người thích trà nhạt đều có thể uống ngon.\n\nMáy có hai kích cỡ. Người dùng một mình chọn loại nhỏ sẽ rất tiện lợi. Còn người dùng cho gia đình thì nên chọn loại lớn có dung tích gấp đôi.",
    "intro": {
      "id": "dokkai-44-start",
      "lessonId": "bai-44",
      "title": "Đọc hiểu · Bài 44 · Cơ bản",
      "subTitle": "Điện thoại mới",
      "passage": "父に新しい<ruby>携帯電話<rt>けいたいでんわ</rt></ruby>を買いました。前の<ruby>電話<rt>でんわ</rt></ruby>は字が小さくて読みづらかったそうです。<ruby>写真<rt>しゃしん</rt></ruby>がきれいに撮れる物もありましたが、父は<ruby>電話<rt>でんわ</rt></ruby>とメールしか使いません。字の大きさをすぐ変えられる物にしました。",
      "questions": [
        {
          "id": "dk44-start-1",
          "question": "前の<ruby>電話<rt>でんわ</rt></ruby>は何が小さかったですか。",
          "options": [
            "音",
            "字",
            "<ruby>画面<rt>がめん</rt></ruby>の傷",
            "ボタン"
          ],
          "correctIdx": 1,
          "explanation": "字が小さくて nói về cỡ chữ."
        },
        {
          "id": "dk44-start-2",
          "question": "何を一番考えて選びましたか。",
          "options": [
            "<ruby>写真<rt>しゃしん</rt></ruby>の美しさ",
            "字の読みやすさ",
            "色の多さ",
            "<ruby>音楽<rt>おんがく</rt></ruby>の<ruby>種類<rt>しゅるい</rt></ruby>"
          ],
          "correctIdx": 1,
          "explanation": "Bố cần đọc dễ dàng hơn."
        }
      ],
      "translation": "Tôi mua điện thoại mới cho bố. Nghe nói điện thoại cũ chữ nhỏ, khó đọc. Có cả loại chụp ảnh đẹp nhưng bố chỉ gọi và gửi thư điện tử. Tôi chọn chiếc có thể đổi cỡ chữ ngay."
    },
    "challenge": {
      "id": "dokkai-44-plus",
      "lessonId": "bai-44",
      "title": "Đọc hiểu · Bài 44 · Nâng cao",
      "subTitle": "Thiết kế lại biển chỉ đường trong bệnh viện",
      "passage": "私がときどき通っている<ruby>駅前<rt>えきまえ</rt></ruby>の大きな<ruby>病院<rt>びょういん</rt></ruby>で、<ruby>先月<rt>せんげつ</rt></ruby>から<ruby>廊下<rt>ろうか</rt></ruby>の<ruby>案内板<rt>あんないばん</rt></ruby>が新しくなりました。これまでの<ruby>案内板<rt>あんないばん</rt></ruby>は、<ruby>漢字<rt>かんじ</rt></ruby>が多すぎるうえに<ruby>文字<rt>もじ</rt></ruby>も小さすぎて、お<ruby>年寄<rt>としよ</rt></ruby>りや<ruby>外国人<rt>がいこくじん</rt></ruby>にはとても読みにくかったのです。また、壁の色と似た色を使っていたため、遠くから見にくいという<ruby>意見<rt>いけん</rt></ruby>もたくさんありました。\nそこで、<ruby>病院<rt>びょういん</rt></ruby>の<ruby>職員<rt>しょくいん</rt></ruby>が話し合い、誰にでも分かりやすいデザインに変えることにしたそうです。新しい<ruby>案内板<rt>あんないばん</rt></ruby>は、<ruby>文字<rt>もじ</rt></ruby>が大きくて読みやすくなり、<ruby>漢字<rt>かんじ</rt></ruby>の上にはひらがなも書かれています。さらに、行き先ごとに床の色も変えたので、<ruby>言葉<rt>ことば</rt></ruby>が分からなくても道を<ruby>間違<rt>まちが</rt></ruby>いにくくなりました。\n例えば、青い線に沿って歩けば<ruby>薬局<rt>やっきょく</rt></ruby>へ、緑の線なら会計の<ruby>窓口<rt>まどぐち</rt></ruby>へ行けるように<ruby>工夫<rt>くふう</rt></ruby>してあります。前は<ruby>文章<rt>ぶんしょう</rt></ruby>が長すぎて<ruby>意味<rt>いみ</rt></ruby>が分かりにくかったのですが、今は絵も入っていて<ruby>内容<rt>ないよう</rt></ruby>が覚えやすいです。<ruby>受付<rt>うけつけ</rt></ruby>の人に<ruby>何度<rt>なんど</rt></ruby>も道を聞かなくても、<ruby>自分<rt>じぶん</rt></ruby>で迷わずに歩いて行けるのでとても助かります。駅や<ruby>市役所<rt>しやくしょ</rt></ruby>でも、このように見やすい<ruby>案内<rt>あんない</rt></ruby>が増えるといいと思います。",
      "questions": [
        {
          "id": "dk44-plus-1",
          "question": "新しい<ruby>案内板<rt>あんないばん</rt></ruby>について、変えられた点として正しいのはどれですか。",
          "options": [
            "<ruby>文字<rt>もじ</rt></ruby>や色が<ruby>工夫<rt>くふう</rt></ruby>されたうえ、ひらがなや絵、床の色分けも使われている",
            "<ruby>漢字<rt>かんじ</rt></ruby>をすべてなくし、<ruby>外国語<rt>がいこくご</rt></ruby>と長い<ruby>文章<rt>ぶんしょう</rt></ruby>だけで書くようにした",
            "<ruby>薬局<rt>やっきょく</rt></ruby>へ行くための<ruby>案内板<rt>あんないばん</rt></ruby>だけ大きくして、会計のほうは小さくした",
            "壁と同じ色の板を使って、落ち着いた感じのデザインにした"
          ],
          "correctIdx": 0,
          "explanation": "Bảng mới làm chữ to, gắn hiragana trên chữ Hán, thêm hình minh họa cho dễ nhớ và kẻ màu trên sàn phân biệt lối tới hiệu thuốc và quầy thanh toán."
        },
        {
          "id": "dk44-plus-2",
          "question": "<ruby>案内<rt>あんない</rt></ruby>が新しくなって、<ruby>病院<rt>びょういん</rt></ruby>を<ruby>利用<rt>りよう</rt></ruby>する人はどうなりましたか。",
          "options": [
            "遠くから見やすいが、近くへ行くと<ruby>文字<rt>もじ</rt></ruby>が小さすぎて読めない",
            "床の色が全部同じなので、<ruby>言葉<rt>ことば</rt></ruby>を覚えないと歩けなくなった",
            "<ruby>職員<rt>しょくいん</rt></ruby>に<ruby>何度<rt>なんど</rt></ruby>も<ruby>確認<rt>かくにん</rt></ruby>しなくても、<ruby>自分<rt>じぶん</rt></ruby>の力で迷わず<ruby>目的地<rt>もくてきち</rt></ruby>へ行けるようになった",
            "<ruby>受付<rt>うけつけ</rt></ruby>の人に道の聞き方を教える<ruby>必要<rt>ひつよう</rt></ruby>が出てきた"
          ],
          "correctIdx": 2,
          "explanation": "Nhờ bảng chỉ dẫn dễ nhìn và đường kẻ màu trên sàn, bệnh nhân không cần hỏi nhân viên quầy tiếp tân nhiều lần mà tự đi đúng nơi dễ dàng."
        },
        {
          "id": "dk44-plus-3",
          "question": "前の<ruby>案内板<rt>あんないばん</rt></ruby>が遠くから見えにくかったのは、<ruby>文字<rt>もじ</rt></ruby>の大きさのほかにどんな<ruby>理由<rt>りゆう</rt></ruby>がありましたか。",
          "options": [
            "床の線が多すぎたから",
            "大きな絵で<ruby>文字<rt>もじ</rt></ruby>が隠れていたから",
            "<ruby>案内板<rt>あんないばん</rt></ruby>の色が壁の色と似ていたから",
            "ひらがなだけで書いてあったから"
          ],
          "correctIdx": 2,
          "explanation": "Màu biển gần giống màu tường nên người ở xa khó nhận ra, bên cạnh vấn đề cỡ chữ nhỏ."
        },
        {
          "id": "dk44-plus-4",
          "question": "薬を受け取りに行く人と、お金を払う人は、それぞれ<ruby>何色<rt>なにいろ</rt></ruby>の線を使いますか。",
          "options": [
            "どちらも青",
            "どちらも緑",
            "薬は青、会計は緑",
            "薬は緑、会計は青"
          ],
          "correctIdx": 2,
          "explanation": "Đường xanh dương dẫn đến nhà thuốc, còn xanh lá dẫn tới quầy thanh toán."
        },
        {
          "id": "dk44-plus-5",
          "question": "「私」はこれからどんなことを願っていますか。",
          "options": [
            "毎月病院の床の色を変えること",
            "病院以外の駅や<ruby>市役所<rt>しやくしょ</rt></ruby>でも分かりやすい<ruby>案内<rt>あんない</rt></ruby>が増えること",
            "<ruby>受付<rt>うけつけ</rt></ruby>で必ず道を聞く決まりを作ること",
            "<ruby>病院<rt>びょういん</rt></ruby>の<ruby>案内<rt>あんない</rt></ruby>を全部漢字だけに戻すこと"
          ],
          "correctIdx": 1,
          "explanation": "Câu cuối mở rộng mong muốn sang cả nhà ga và tòa thị chính."
        }
      ],
      "translation": "Tại bệnh viện lớn trước nhà ga mà tôi thỉnh thoảng đi khám, từ tháng trước các bảng chỉ dẫn ở hành lang đã được làm mới. Bảng chỉ dẫn trước đây vừa quá nhiều chữ Hán lại vừa quá nhỏ, nên đối với người cao tuổi và người nước ngoài rất khó đọc. Hơn nữa, vì sử dụng màu giống với màu tường nên cũng có nhiều ý kiến cho rằng khó nhìn từ đằng xa. Vì vậy, nghe nói nhân viên bệnh viện đã bàn bạc và quyết định đổi sang thiết kế dễ hiểu với tất cả mọi người. Bảng chỉ dẫn mới chữ to dễ đọc hơn, và phía trên chữ Hán cũng được ghi thêm hiragana. Thêm vào đó, tùy theo điểm đến mà màu sắc trên sàn nhà cũng được thay đổi, nên dù không hiểu ngôn ngữ cũng khó bị nhầm đường hơn. Ví dụ, người ta thiết kế sao cho nếu đi dọc theo đường kẻ màu xanh dương sẽ tới hiệu thuốc, còn đường kẻ màu xanh lá sẽ đi tới quầy thanh toán. Trước đây câu văn quá dài nên khó hiểu ý nghĩa, nhưng bây giờ có thêm cả hình minh họa nên rất dễ nhớ nội dung. Không cần phải hỏi đường nhân viên quầy tiếp tân nhiều lần mà vẫn tự đi bộ không bị lạc tới nơi được nên thật sự rất tiện. Tôi mong ở các nhà ga hay tòa thị chính cũng sẽ có thêm nhiều bảng chỉ dẫn dễ nhìn như thế này."
    }
  },
  {
    "id": "dokkai-45",
    "lessonId": "bai-45",
    "title": "Bài Đọc Hiểu - Bài 45 Minna",
    "subTitle": "Quy trình xử lý tình huống khẩn cấp tại tòa nhà / nơi làm việc (Emergency response procedure)",
    "description": "Đọc hiểu quy trình xử lý tình huống khẩn cấp tại nơi làm việc để nắm bắt các bước cần thực hiện.",
    "passage": "<ruby>会社<rt>かいしゃ</rt></ruby>で <ruby>火事<rt>かじ</rt></ruby>や <ruby>地震<rt>じしん</rt></ruby>が <ruby>起<rt>お</rt></ruby>きた <ruby>場合<rt>ばあい</rt></ruby>、<ruby>次<rt>つぎ</rt></ruby>の <ruby>手順<rt>てじゅん</rt></ruby>で <ruby>落<rt>お</rt></ruby>ち<ruby>着<rt>つ</rt></ruby>いて <ruby>行動<rt>こうどう</rt></ruby>して ください。まず、<ruby>非常<rt>ひじょう</rt></ruby>ベルが <ruby>鳴<rt>な</rt></ruby>ったら、すぐに <ruby>係員<rt>かかりいん</rt></ruby>の <ruby>指示<rt>しじ</rt></ruby>を <ruby>聞<rt>き</rt></ruby>いて ください。<ruby>火事<rt>かじ</rt></ruby>の <ruby>場合<rt>ばあい</rt></ruby>は <ruby>煙<rt>けむり</rt></ruby>が <ruby>多<rt>おお</rt></ruby>い ので、ハンカチで <ruby>口<rt>くち</rt></ruby>と <ruby>鼻<rt>はな</rt></ruby>を <ruby>押<rt>お</rt></ruby>さえて ください。エレベーターは <ruby>使<rt>つか</rt></ruby>ってはいけません。<ruby>途中<rt>とちゅう</rt></ruby>で <ruby>止<rt>と</rt></ruby>まる ことが あるからです。<ruby>必<rt>かなら</rt></ruby>ず <ruby>階段<rt>かいだん</rt></ruby>を <ruby>使<rt>つか</rt></ruby>って <ruby>外<rt>そと</rt></ruby>へ <ruby>避難<rt>ひなん</rt></ruby>して ください。また、<ruby>荷物<rt>にもつ</rt></ruby>を <ruby>持<rt>も</rt></ruby>ってはいけません。とても <ruby>危<rt>あぶ</rt></ruby>ないからです。<ruby>避難<rt>ひなん</rt></ruby>する <ruby>場合<rt>ばあい</rt></ruby>は、<ruby>走<rt>はし</rt></ruby>らないで ください。<ruby>前<rt>まえ</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>を <ruby>押<rt>お</rt></ruby>さないで ください。<ruby>非常口<rt>ひじょうぐち</rt></ruby>から <ruby>外<rt>そと</rt></ruby>へ <ruby>出<rt>で</rt></ruby>たら、<ruby>近<rt>ちか</rt></ruby>くの <ruby>広<rt>ひろ</rt></ruby>い <ruby>場所<rt>ばしょ</rt></ruby>に <ruby>集<rt>あつ</rt></ruby>まって ください。<ruby>自分<rt>じぶん</rt></ruby>の <ruby>身<rt>み</rt></ruby>を <ruby>守<rt>まも</rt></ruby>る ことが <ruby>一番<rt>いちばん</rt></ruby> <ruby>大切<rt>たいせつ</rt></ruby>です。もし <ruby>怪我<rt>けが</rt></ruby>を している <ruby>人<rt>ひと</rt></ruby>が いたら、すぐに <ruby>係員<rt>かかりいん</rt></ruby>に <ruby>知<rt>し</rt></ruby>らせて ください。<ruby>毎月<rt>まいつき</rt></ruby> <ruby>練習<rt>れんしゅう</rt></ruby>を しているのに、<ruby>本当<rt>ほんとう</rt></ruby>に <ruby>事故<rt>じこ</rt></ruby>が <ruby>起<rt>お</rt></ruby>きた <ruby>時<rt>とき</rt></ruby>は <ruby>慌<rt>あわ</rt></ruby>てて しまう <ruby>人<rt>ひと</rt></ruby>が <ruby>多<rt>おお</rt></ruby>いです。この ルールを しっかり <ruby>守<rt>まも</rt></ruby>って、<ruby>安全<rt>あんぜん</rt></ruby>に <ruby>避難<rt>ひなん</rt></ruby>して ください。",
    "questions": [
      {
        "id": "dk45-1",
        "question": "<ruby>火事<rt>かじ</rt></ruby>の <ruby>場合<rt>ばあい</rt></ruby>、<ruby>何<rt>なに</rt></ruby>を <ruby>使<rt>つか</rt></ruby>ってはいけませんか。",
        "options": [
          "<ruby>階段<rt>かいだん</rt></ruby>",
          "<ruby>非<rt>ひ</rt></ruby><ruby>常<rt>じょう</rt></ruby><ruby>口<rt>くち</rt></ruby>",
          "エレベーター",
          "<ruby>非<rt>ひ</rt></ruby><ruby>常<rt>じょう</rt></ruby>ベル"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Thông tin cụ thể]\n• Dịch nghĩa: Trong trường hợp hỏa hoạn, không được sử dụng cái gì?\n• Quy tắc & Loại trừ: Văn bản ghi rõ 「エレベーターは使ってはいけません」, nên chọn 「エレベーター」."
      },
      {
        "id": "dk45-2",
        "question": "<ruby>荷物<rt>にもつ</rt></ruby>を <ruby>持<rt>も</rt></ruby>ってはいけない <ruby>理由<rt>りゆう</rt></ruby>は <ruby>何<rt>なに</rt></ruby>ですか。",
        "options": [
          "<ruby>危<rt>あぶ</rt></ruby>ないからです",
          "<ruby>邪魔<rt>じゃま</rt></ruby>だからです",
          "<ruby>遅<rt>おそ</rt></ruby>くなるからです",
          "<ruby>重<rt>おも</rt></ruby>いからです"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Lý do | Độ khó: Dễ | Trọng tâm: Tìm lý do]\n• Dịch nghĩa: Lý do không được mang theo hành lý là gì?\n• Quy tắc & Loại trừ: Văn bản ghi 「荷物を持ってはいけません。危ないからです」, nên chọn 「危ないからです」."
      },
      {
        "id": "dk45-3",
        "question": "<ruby>避難<rt>ひなん</rt></ruby>する <ruby>場合<rt>ばあい</rt></ruby>、してはいけない <ruby>行動<rt>こうどう</rt></ruby>は どれですか。",
        "options": [
          "<ruby>指示<rt>しじ</rt></ruby>を<ruby>聞<rt>き</rt></ruby>くこと",
          "<ruby>走<rt>はし</rt></ruby>ること",
          "<ruby>集<rt>あつ</rt></ruby>まること",
          "<ruby>歩<rt>ある</rt></ruby>くこと"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Phủ định | Độ khó: Dễ | Trọng tâm: Loại trừ hành động sai]\n• Dịch nghĩa: Trong trường hợp sơ tán, hành động nào không được phép làm?\n• Quy tắc & Loại trừ: Văn bản ghi 「避難する場合、走らないでください」, nên chọn 「走ること」."
      },
      {
        "id": "dk45-4",
        "question": "<ruby>避難<rt>ひなん</rt></ruby>する <ruby>際<rt>さい</rt></ruby>の ルールについて、<ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>避難<rt>ひなん</rt></ruby>する<ruby>時<rt>とき</rt></ruby>は<ruby>階段<rt>かいだん</rt></ruby>を<ruby>使<rt>つか</rt></ruby>います",
          "<ruby>怪我<rt>けが</rt></ruby>をした<ruby>人<rt>ひと</rt></ruby>は<ruby>自分<rt>じぶん</rt></ruby>で<ruby>病院<rt>びょういん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます",
          "<ruby>非常<rt>ひじょう</rt></ruby>ベルが<ruby>鳴<rt>な</rt></ruby>ったら<ruby>走<rt>はし</rt></ruby>って<ruby>逃<rt>に</rt></ruby>げます",
          "<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>持<rt>も</rt></ruby>って<ruby>避難<rt>ひなん</rt></ruby>します"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Khớp nội dung]\n• Dịch nghĩa: Nội dung nào đúng với bài đọc?\n• Quy tắc & Loại trừ: Văn bản ghi 「階段を使って外へ避難してください」, nên chọn 「避難する時は階段を使います」."
      },
      {
        "id": "dk45-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>では、<ruby>怪我<rt>けが</rt></ruby>を して いる <ruby>人<rt>ひと</rt></ruby>が いたら どう しますか。",
        "options": [
          "<ruby>無視<rt>むし</rt></ruby>します",
          "<ruby>階段<rt>かいだん</rt></ruby>へ<ruby>連<rt>つ</rt></ruby>れて<ruby>行<rt>い</rt></ruby>きます",
          "<ruby>自分<rt>じぶん</rt></ruby>で<ruby>助<rt>たす</rt></ruby>けます",
          "<ruby>係員<rt>かかりいん</rt></ruby>に<ruby>知<rt>し</rt></ruby>らせます"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Hành động | Độ khó: Dễ | Trọng tâm: Xử lý tình huống]\n• Dịch nghĩa: Nếu có người bị thương thì làm thế nào?\n• Quy tắc & Loại trừ: Văn bản ghi 「もし怪我をしている人がいたら、すぐに係員に知らせてください」, nên chọn 「係員に知らせます」."
      }
    ],
    "translation": "Trong trường hợp xảy ra hỏa hoạn hoặc động đất tại công ty, hãy bình tĩnh hành động theo các bước sau. Trước tiên, khi chuông báo động vang lên, hãy nghe theo chỉ dẫn của nhân viên phụ trách ngay lập tức. Trong trường hợp hỏa hoạn có nhiều khói nên hãy dùng khăn tay bịt miệng và mũi. Không được sử dụng thang máy vì có thể bị dừng giữa chừng. Nhất định phải sử dụng cầu thang bộ để sơ tán ra bên ngoài. Ngoài ra, không được mang theo hành lý vì rất nguy hiểm. Trong trường hợp sơ tán, không được chạy và không được xô đẩy người phía trước. Sau khi ra khỏi cửa thoát hiểm, hãy tập trung tại nơi rộng rãi gần đó. Bảo vệ bản thân là điều quan trọng nhất. Nếu có người bị thương, hãy thông báo ngay cho nhân viên phụ trách. Mặc dù hàng tháng đều luyện tập, nhưng khi sự cố thực sự xảy ra vẫn có nhiều người hoảng loạn. Hãy tuân thủ nghiêm ngặt quy tắc này và sơ tán an toàn.",
    "intro": {
      "id": "dokkai-45-start",
      "lessonId": "bai-45",
      "title": "Đọc hiểu · Bài 45 · Cơ bản",
      "subTitle": "Đổi món",
      "passage": "昼の<ruby>定食<rt>ていしょく</rt></ruby>には魚とご飯とみそ汁がつきます。ご飯をパンに変えるのは<ruby>無料<rt>むりょう</rt></ruby>ですが、その<ruby>場合<rt>ばあい</rt></ruby>みそ汁の代わりにスープが出ます。飲み物は<ruby>別料金<rt>べつりょうきん</rt></ruby>です。私はパンを頼んで、水だけ飲みました。",
      "questions": [
        {
          "id": "dk45-start-1",
          "question": "パンに変えるとき、いくら払いますか。",
          "options": [
            "五百円です",
            "<ruby>百円<rt>ひゃくえん</rt></ruby>です",
            "<ruby>無料<rt>むりょう</rt></ruby>です",
            "<ruby>二百円<rt>にひゃくえん</rt></ruby>です"
          ],
          "correctIdx": 2,
          "explanation": "無料 nghĩa là không phải trả thêm tiền."
        },
        {
          "id": "dk45-start-2",
          "question": "何が出ましたか。",
          "options": [
            "魚とご飯とスープ",
            "魚とパンとスープ",
            "ご飯とみそ汁だけ",
            "パンとみそ汁"
          ],
          "correctIdx": 1,
          "explanation": "Đổi sang bánh mì thì súp cũng đổi theo."
        }
      ],
      "translation": "Suất trưa có cá, cơm và canh miso. Đổi cơm sang bánh mì miễn phí, khi đó súp sẽ thay cho canh miso. Đồ uống tính riêng. Tôi gọi bánh mì và chỉ uống nước lọc."
    },
    "challenge": {
      "id": "dokkai-45-plus",
      "lessonId": "bai-45",
      "title": "Đọc hiểu · Bài 45 · Nâng cao",
      "subTitle": "Quy trình xử lý khi thất lạc hành lý ở sân bay",
      "passage": "<ruby>先月<rt>せんげつ</rt></ruby>、<ruby>旅行<rt>りょこう</rt></ruby>から戻って<ruby>空港<rt>くうこう</rt></ruby>で<ruby>荷物<rt>にもつ</rt></ruby>を受け取る<ruby>場所<rt>ばしょ</rt></ruby>へ行ったのに、私のスーツケースが出てきませんでした。同じ<ruby>飛行機<rt>ひこうき</rt></ruby>に乗っていた人の<ruby>荷物<rt>にもつ</rt></ruby>はほとんど出たのに、<ruby>最後<rt>さいご</rt></ruby>まで私のものだけ見つかりませんでした。「<ruby>荷物<rt>にもつ</rt></ruby>が届かない<ruby>場合<rt>ばあい</rt></ruby>は、すぐ近くの<ruby>係員<rt>かかりいん</rt></ruby>に声をかけてください」という<ruby>表示<rt>ひょうじ</rt></ruby>が見えたので、急いで<ruby>窓口<rt>まどぐち</rt></ruby>へ行きました。\n係の人によると、<ruby>荷物<rt>にもつ</rt></ruby>が見つからない<ruby>場合<rt>ばあい</rt></ruby>は、まず預けたときにもらった<ruby>番号<rt>ばんごう</rt></ruby>の紙を見せる<ruby>必要<rt>ひつよう</rt></ruby>があるそうです。私は<ruby>財布<rt>さいふ</rt></ruby>に<ruby>大切<rt>たいせつ</rt></ruby>に入れておいたのに、あわてていたせいでなかなか見つけられず、とても焦りました。次に、スーツケースの色や形、大きさなどを<ruby>書類<rt>しょるい</rt></ruby>に書き、見つかった<ruby>場合<rt>ばあい</rt></ruby>の<ruby>連絡先<rt>れんらくさき</rt></ruby>も書きました。\n調べてもらうと、<ruby>出発<rt>しゅっぱつ</rt></ruby>の一時間前には預けたのに、乗る<ruby>飛行機<rt>ひこうき</rt></ruby>に積まれていなかったことが分かりました。<ruby>航空会社<rt>こうくうがいしゃ</rt></ruby>の人がすぐ<ruby>連絡<rt>れんらく</rt></ruby>してくれ、「明日届くので家まで送ります」と<ruby>説明<rt>せつめい</rt></ruby>してくれました。<ruby>荷物<rt>にもつ</rt></ruby>が遅れる<ruby>場合<rt>ばあい</rt></ruby>は、一、二日分の着替えを<ruby>手荷物<rt>てにもつ</rt></ruby>に入れておくと<ruby>安心<rt>あんしん</rt></ruby>だと分かりました。次の日の夜には<ruby>無事<rt>ぶじ</rt></ruby>に届いたので、ほっとしました。",
      "questions": [
        {
          "id": "dk45-plus-1",
          "question": "スーツケースが出てこなかったとき、「私」が<ruby>最初<rt>さいしょ</rt></ruby>にしたことや<ruby>原因<rt>げんいん</rt></ruby>について正しいのはどれですか。",
          "options": [
            "同じ<ruby>飛行機<rt>ひこうき</rt></ruby>の人と<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>間違<rt>まちが</rt></ruby>えて持っていってしまい、後で気づいた",
            "<ruby>番号<rt>ばんごう</rt></ruby>の紙をなくしてしまったため、<ruby>窓口<rt>まどぐち</rt></ruby>で<ruby>荷物<rt>にもつ</rt></ruby>を調べてもらえなかった",
            "<ruby>番号<rt>ばんごう</rt></ruby>の紙を見せて<ruby>書類<rt>しょるい</rt></ruby>に<ruby>特徴<rt>とくちょう</rt></ruby>を書き、<ruby>飛行機<rt>ひこうき</rt></ruby>に積まれなかったと分かった",
            "<ruby>出発<rt>しゅっぱつ</rt></ruby>の<ruby>直前<rt>ちょくぜん</rt></ruby>に<ruby>荷物<rt>にもつ</rt></ruby>を預けたせいで、スーツケースが壊れてしまった"
          ],
          "correctIdx": 2,
          "explanation": "Tác giả đưa tờ giấy mã số trong ví cho nhân viên, ghi đặc điểm vali vào giấy khai báo và biết được vali bị sót chưa chất lên máy bay dù gửi trước 1 tiếng."
        },
        {
          "id": "dk45-plus-2",
          "question": "この<ruby>経験<rt>けいけん</rt></ruby>について、<ruby>文章<rt>ぶんしょう</rt></ruby>と合っているのはどれですか。",
          "options": [
            "<ruby>空港<rt>くうこう</rt></ruby>の<ruby>係員<rt>かかりいん</rt></ruby>に「<ruby>手荷物<rt>てにもつ</rt></ruby>は預けないでください」と<ruby>注意<rt>ちゅうい</rt></ruby>された",
            "<ruby>出発<rt>しゅっぱつ</rt></ruby>の前に預けた<ruby>荷物<rt>にもつ</rt></ruby>が届くまで、<ruby>一週間<rt>いっしゅうかん</rt></ruby>ほど待つ<ruby>必要<rt>ひつよう</rt></ruby>があった",
            "<ruby>荷物<rt>にもつ</rt></ruby>は次の日に家へ届き、<ruby>今後<rt>こんご</rt></ruby>は着替えを<ruby>手荷物<rt>てにもつ</rt></ruby>に入れようと思った",
            "<ruby>荷物<rt>にもつ</rt></ruby>を取りに行くため、次の日の夜にもう一度空港へ行くことになった"
          ],
          "correctIdx": 2,
          "explanation": "Hôm sau vali được gửi về tận nhà an toàn, và từ trải nghiệm này tác giả rút ra nên để sẵn quần áo thay cho 1-2 ngày trong hành lý xách tay."
        },
        {
          "id": "dk45-plus-3",
          "question": "<ruby>番号<rt>ばんごう</rt></ruby>の紙をすぐに出せなかったのはどうしてですか。",
          "options": [
            "<ruby>係員<rt>かかりいん</rt></ruby>から紙をもらっていなかったから",
            "<ruby>財布<rt>さいふ</rt></ruby>に入れてあったが、あわてていたから",
            "スーツケースの中に入れて預けたから",
            "家に<ruby>財布<rt>さいふ</rt></ruby>を忘れてきたから"
          ],
          "correctIdx": 1,
          "explanation": "Phiếu được cất cẩn thận trong ví nhưng vì cuống lên nên người kể chưa tìm thấy ngay."
        },
        {
          "id": "dk45-plus-4",
          "question": "色や形、大きさのほかに、<ruby>書類<rt>しょるい</rt></ruby>に何を書きましたか。",
          "options": [
            "次の<ruby>旅行<rt>りょこう</rt></ruby>で買いたい物",
            "<ruby>飛行機<rt>ひこうき</rt></ruby>の中で食べた物",
            "同じ<ruby>飛行機<rt>ひこうき</rt></ruby>に乗った人の<ruby>名前<rt>なまえ</rt></ruby>",
            "<ruby>荷物<rt>にもつ</rt></ruby>が見つかったときに知らせてもらう<ruby>連絡先<rt>れんらくさき</rt></ruby>"
          ],
          "correctIdx": 3,
          "explanation": "Thông tin mô tả giúp nhận diện hành lý. Thông tin liên lạc dùng để báo khi tìm thấy."
        },
        {
          "id": "dk45-plus-5",
          "question": "<ruby>荷物<rt>にもつ</rt></ruby>を預けた<ruby>時間<rt>じかん</rt></ruby>について、何が意外でしたか。",
          "options": [
            "<ruby>出発<rt>しゅっぱつ</rt></ruby>の一時間前に預けても<ruby>飛行機<rt>ひこうき</rt></ruby>に載っていなかったこと",
            "前の日に預けたのに<ruby>番号<rt>ばんごう</rt></ruby>の紙がなかったこと",
            "<ruby>出発<rt>しゅっぱつ</rt></ruby>してから預けても間に合ったこと",
            "<ruby>空港<rt>くうこう</rt></ruby>へ着く前に<ruby>荷物<rt>にもつ</rt></ruby>が家に届いたこと"
          ],
          "correctIdx": 0,
          "explanation": "のに diễn tả điều trái dự đoán. Hành lý đã gửi từ một giờ trước lúc khởi hành mà vẫn chưa được đưa lên máy bay."
        }
      ],
      "translation": "Tháng trước, khi từ chuyến du lịch trở về và đến khu vực nhận hành lý ở sân bay, thế mà chiếc vali của tôi lại không chạy ra. Hành lý của những người đi cùng chuyến bay hầu hết đều đã ra, vậy mà đến tận cuối vẫn không thấy chiếc của mình đâu. Thấy tấm biển ghi \"Trường hợp hành lý chưa tới, xin hãy báo ngay cho nhân viên ở gần đó\", tôi vội vàng tới quầy hỗ trợ. Theo lời nhân viên phụ trách, trường hợp không tìm thấy hành lý, trước hết cần phải đưa ra tờ giấy ghi số nhận được lúc gửi đồ. Dù tôi đã cất cẩn thận trong ví rồi nhưng vì đang cuống nên mãi mới tìm thấy, thật sự rất hồi hộp. Tiếp theo, tôi viết vào giấy các thông tin như màu sắc, hình dáng, kích cỡ của vali và ghi cả thông tin liên lạc trong trường hợp tìm thấy. Khi nhờ kiểm tra giúp, tôi được biết dù mình đã gửi đồ từ một tiếng trước giờ bay, vali lại chưa được chất lên chuyến bay tôi đi. Nhân viên hãng hàng không đã liên lạc ngay và giải thích: \"Ngày mai hành lý sẽ tới nên chúng tôi sẽ gửi thẳng về tận nhà cho anh\". Tôi nhận ra rằng trường hợp hành lý bị trễ, để sẵn một hai ngày quần áo thay trong hành lý xách tay sẽ yên tâm hơn. Tối hôm sau vali đã được giao về nhà an toàn nên tôi thở phào nhẹ nhõm."
    }
  },
  {
    "id": "dokkai-46",
    "lessonId": "bai-46",
    "title": "Bài Đọc Hiểu - Bài 46 Minna",
    "subTitle": "Thông báo xác nhận giao hàng & thời gian kỹ thuật viên tới (Delivery & technician arrival notice)",
    "description": "Đọc thông báo về việc giao hàng và lịch hẹn kỹ thuật viên để trả lời các câu hỏi về thời gian và hành động.",
    "passage": "お<ruby>客<rt>きゃく</rt></ruby><ruby>様<rt>さま</rt></ruby>へ。\nいつも <ruby>当店<rt>とうてん</rt></ruby>を <ruby>利用<rt>りよう</rt></ruby>して いただき、ありがとうございます。<ruby>注文<rt>ちゅうもん</rt></ruby>された <ruby>商品<rt>しょうひん</rt></ruby>は、<ruby>明日<rt>あした</rt></ruby>の <ruby>午前<rt>ごぜん</rt></ruby> １０<ruby>時<rt>じ</rt></ruby>に <ruby>届<rt>とど</rt></ruby>く <ruby>予定<rt>よてい</rt></ruby>です。<ruby>宅配便<rt>たくはいびん</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>が お<ruby>宅<rt>たく</rt></ruby>まで <ruby>持<rt>も</rt></ruby>って <ruby>来<rt>き</rt></ruby>ます。<ruby>荷物<rt>にもつ</rt></ruby>は たった <ruby>今<rt>いま</rt></ruby> <ruby>店<rt>みせ</rt></ruby>を <ruby>出<rt>で</rt></ruby>た ばかりですので、<ruby>時間<rt>じかん</rt></ruby>どおりに <ruby>着<rt>つ</rt></ruby>く はずです。<ruby>配達<rt>はいたつ</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に もう<ruby>一度<rt>いちど</rt></ruby> <ruby>電話<rt>でんわ</rt></ruby>します。\n<ruby>商品<rt>しょうひん</rt></ruby>が <ruby>届<rt>とど</rt></ruby>いた <ruby>後<rt>あと</rt></ruby>、<ruby>午後<rt>ごご</rt></ruby> ２<ruby>時<rt>じ</rt></ruby>に <ruby>修理<rt>しゅうり</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>が <ruby>向<rt>む</rt></ruby>かいます。<ruby>修理<rt>しゅうり</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>は ガスレンジの <ruby>具合<rt>ぐあい</rt></ruby>を <ruby>見<rt>み</rt></ruby>て、<ruby>故障<rt>こしょう</rt></ruby>の <ruby>原因<rt>げんいん</rt></ruby>を <ruby>調<rt>しら</rt></ruby>べます。<ruby>修理<rt>しゅうり</rt></ruby>の <ruby>時間<rt>じかん</rt></ruby>は ３０<ruby>分<rt>ぷん</rt></ruby>ぐらいです。<ruby>修理<rt>しゅうり</rt></ruby>が <ruby>終<rt>お</rt></ruby>わったら、すぐ <ruby>使<rt>つか</rt></ruby>うことが できる はずです。なお、<ruby>商品<rt>しょうひん</rt></ruby>の <ruby>代金<rt>だいきん</rt></ruby>は <ruby>宅配便<rt>たくはいびん</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>に <ruby>払<rt>はら</rt></ruby>って ください。もし <ruby>留守<rt>るす</rt></ruby>の <ruby>場合<rt>ばあい</rt></ruby>は、<ruby>昼<rt>ひる</rt></ruby>の １２<ruby>時<rt>じ</rt></ruby>までに <ruby>電話<rt>でんわ</rt></ruby>で <ruby>連絡<rt>れんらく</rt></ruby>して ください。<ruby>修理<rt>しゅうり</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>は <ruby>今日<rt>きょう</rt></ruby> <ruby>出発<rt>しゅっぱつ</rt></ruby>した ばかりで、<ruby>今<rt>いま</rt></ruby> こちらへ <ruby>向<rt>む</rt></ruby>かっている ところです。どうぞ よろしく お<ruby>願<rt>ねが</rt></ruby>いします。",
    "questions": [
      {
        "id": "dk46-1",
        "question": "<ruby>商品<rt>しょうひん</rt></ruby>は いつ <ruby>届<rt>とど</rt></ruby>きますか。",
        "options": [
          "<ruby>午後<rt>ごご</rt></ruby>",
          "<ruby>明日<rt>あした</rt></ruby>",
          "<ruby>今日<rt>きょう</rt></ruby>",
          "<ruby>明後日<rt>あさって</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Thông tin thời gian]\n• Dịch nghĩa: Sản phẩm khi nào đến? - Ngày mai.\n• Quy tắc & Loại trừ: Trong văn bản ghi rõ 「明日の午前１０時に届く予定です」."
      },
      {
        "id": "dk46-2",
        "question": "<ruby>修理<rt>しゅうり</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>は <ruby>何<rt>なん</rt></ruby>を <ruby>見<rt>み</rt></ruby>ますか。",
        "options": [
          "<ruby>荷物<rt>にもつ</rt></ruby>",
          "<ruby>電話<rt>でんわ</rt></ruby>",
          "<ruby>商<rt>しょう</rt></ruby><ruby>品<rt>ひん</rt></ruby>",
          "ガスレンジ"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Dễ | Trọng tâm: Nội dung công việc]\n• Dịch nghĩa: Người sửa chữa sẽ xem cái gì? - Bếp gas.\n• Quy tắc & Loại trừ: Văn bản ghi 「修理の人はガスレンジの具合を見ます」."
      },
      {
        "id": "dk46-3",
        "question": "<ruby>留守<rt>るす</rt></ruby>の <ruby>場合<rt>ばあい</rt></ruby>、どうしますか。",
        "options": [
          "<ruby>電話<rt>でんわ</rt></ruby>で<ruby>連絡<rt>れんらく</rt></ruby>します",
          "<ruby>修理<rt>しゅうり</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>を<ruby>待<rt>ま</rt></ruby>ちます",
          "<ruby>宅配便<rt>たくはいびん</rt></ruby>を<ruby>待<rt>ま</rt></ruby>ちます",
          "<ruby>待<rt>ま</rt></ruby>っています"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Xử lý tình huống | Độ khó: Trung bình | Trọng tâm: Hành động cần làm]\n• Dịch nghĩa: Trường hợp vắng nhà thì làm thế nào? - Liên lạc qua điện thoại.\n• Quy tắc & Loại trừ: Văn bản ghi 「もし留守の場合は、電話で連絡してください」."
      },
      {
        "id": "dk46-4",
        "question": "<ruby>本文<rt>ほんぶん</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>修理<rt>しゅうり</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>は<ruby>午前<rt>ごぜん</rt></ruby>１０<ruby>時<rt>じ</rt></ruby>に<ruby>来<rt>き</rt></ruby>ます",
          "<ruby>修理<rt>しゅうり</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>は<ruby>午後<rt>ごご</rt></ruby>２<ruby>時<rt>じ</rt></ruby>に<ruby>来<rt>き</rt></ruby>ます",
          "<ruby>商<rt>しょう</rt></ruby><ruby>品<rt>ひん</rt></ruby>は<ruby>今日<rt>きょう</rt></ruby><ruby>届<rt>とど</rt></ruby>きます",
          "<ruby>修理<rt>しゅうり</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>はまだ<ruby>出<rt>だ</rt></ruby><ruby>発<rt>はつ</rt></ruby>していません"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định | Độ khó: Trung bình | Trọng tâm: Đối chiếu thông tin]\n• Dịch nghĩa: Nội dung nào đúng? - Người sửa chữa đến lúc 2 giờ chiều.\n• Quy tắc & Loại trừ: Văn bản ghi 「午後２時に修理の人が向かいます」, các phương án khác sai về thời gian hoặc trạng thái."
      },
      {
        "id": "dk46-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>では、<ruby>修理<rt>しゅうり</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>は いつ <ruby>出発<rt>しゅっぱつ</rt></ruby>しましたか。",
        "options": [
          "<ruby>先月<rt>せんげつ</rt></ruby>",
          "<ruby>明日<rt>あした</rt></ruby>",
          "<ruby>今日<rt>きょう</rt></ruby>",
          "<ruby>昨日<rt>きのう</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết | Độ khó: Trung bình | Trọng tâm: Thời điểm hành động]\n• Dịch nghĩa: Người sửa chữa đã xuất phát khi nào? - Hôm nay.\n• Quy tắc & Loại trừ: Văn bản ghi 「修理の人は今日出発したばかりです」."
      }
    ],
    "translation": "Kính gửi quý khách hàng. Cảm ơn quý khách đã luôn sử dụng dịch vụ của cửa hàng chúng tôi. Sản phẩm quý khách đã đặt dự kiến sẽ được giao đến vào 10 giờ sáng mai. Nhân viên chuyển phát nhanh sẽ mang đến tận nhà quý khách. Hàng hóa vừa mới rời khỏi cửa hàng ngay lúc này, nên chắc chắn sẽ đến đúng giờ. Trước khi giao hàng, chúng tôi sẽ gọi điện lại một lần nữa. Sau khi sản phẩm được giao đến, vào lúc 2 giờ chiều, nhân viên kỹ thuật sẽ đến. Nhân viên kỹ thuật sẽ kiểm tra tình trạng của bếp gas và điều tra nguyên nhân hỏng hóc. Thời gian sửa chữa mất khoảng 30 phút. Sau khi sửa xong, chắc chắn quý khách sẽ có thể sử dụng được ngay. Ngoài ra, xin quý khách vui lòng thanh toán tiền hàng cho nhân viên chuyển phát nhanh. Nếu quý khách vắng nhà, xin hãy liên lạc qua điện thoại trước 12 giờ trưa. Nhân viên kỹ thuật vừa mới xuất phát hôm nay và hiện đang trên đường tới đây. Rất mong nhận được sự hợp tác của quý khách.",
    "intro": {
      "id": "dokkai-46-start",
      "lessonId": "bai-46",
      "title": "Đọc hiểu · Bài 46 · Cơ bản",
      "subTitle": "Hẹn lấy bánh",
      "passage": "ケーキができました。<ruby>今日<rt>きょう</rt></ruby>の<ruby>営業時間<rt>えいぎょうじかん</rt></ruby>は<ruby>六時<rt>ろくじ</rt></ruby>までですが、<ruby>予約<rt>よやく</rt></ruby>した方には<ruby>七時<rt>しちじ</rt></ruby>まで<ruby>裏口<rt>うらぐち</rt></ruby>でお渡しします。<ruby>六時<rt>ろくじ</rt></ruby>を過ぎたら、店の前のベルは鳴らさないでください。<ruby>裏口<rt>うらぐち</rt></ruby>に着いたら<ruby>電話<rt>でんわ</rt></ruby>をお願いします。今ちょうど箱に入れたところです。",
      "questions": [
        {
          "id": "dk46-start-1",
          "question": "店の<ruby>営業時間<rt>えいぎょうじかん</rt></ruby>は<ruby>何時<rt>なんじ</rt></ruby>までですか。",
          "options": [
            "<ruby>六時<rt>ろくじ</rt></ruby>",
            "<ruby>七時<rt>しちじ</rt></ruby>",
            "<ruby>八時<rt>はちじ</rt></ruby>",
            "<ruby>五時<rt>ごじ</rt></ruby>"
          ],
          "correctIdx": 0,
          "explanation": "Tiệm mở đến sáu giờ, bảy giờ là hạn nhận bánh đặt trước."
        },
        {
          "id": "dk46-start-2",
          "question": "<ruby>予約<rt>よやく</rt></ruby>した人が<ruby>六時半<rt>ろくじはん</rt></ruby>に着いたら、どうしますか。",
          "options": [
            "店の前でベルを鳴らす",
            "<ruby>裏口<rt>うらぐち</rt></ruby>から<ruby>電話<rt>でんわ</rt></ruby>する",
            "<ruby>明日<rt>あした</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>をする",
            "表のドアを開ける"
          ],
          "correctIdx": 1,
          "explanation": "Khách đặt trước được lấy tới 19 giờ qua cửa sau và phải gọi điện."
        }
      ],
      "translation": "Bánh đã làm xong. Hôm nay tiệm mở đến sáu giờ nhưng sẽ giao bánh ở cửa sau cho khách đã đặt đến bảy giờ. Sau sáu giờ đừng bấm chuông trước tiệm. Khi đến cửa sau vui lòng gọi điện. Chúng tôi vừa cho bánh vào hộp."
    },
    "challenge": {
      "id": "dokkai-46-plus",
      "lessonId": "bai-46",
      "title": "Đọc hiểu · Bài 46 · Nâng cao",
      "subTitle": "Lỡ chuyến xe buýt và cách về nhà buổi tối",
      "passage": "<ruby>先週<rt>せんしゅう</rt></ruby>の<ruby>金曜日<rt>きんようび</rt></ruby>、友だちの家で晩ごはんを食べて帰ろうとしたところ、<ruby>最後<rt>さいご</rt></ruby>のバスに乗り遅れてしまいました。先月調べたときは十時半まであるはずだったのに、<ruby>今月<rt>こんげつ</rt></ruby>から<ruby>時間<rt>じかん</rt></ruby>が変わっていたのです。私がバス停に着いたとき、ちょうど十時十分のバスが出たばかりで、明かりが見えなくなるところでした。\nこの<ruby>時間<rt>じかん</rt></ruby>はタクシーも通るはずがないので困っているところに、さっき別れたばかりの友だちから<ruby>電話<rt>でんわ</rt></ruby>がかかってきました。<ruby>事情<rt>じじょう</rt></ruby>を話すと、「歩いて十五分の駅へ行けばまだ<ruby>電車<rt>でんしゃ</rt></ruby>に乗れるはずだよ」と教えてくれたのです。少し暗くて<ruby>不安<rt>ふあん</rt></ruby>でしたが、<ruby>地図<rt>ちず</rt></ruby>を見ながら<ruby>早足<rt>はやあし</rt></ruby>で駅へ向かいました。\n急いで駅に着いたところ、ちょうどあと五分で<ruby>出発<rt>しゅっぱつ</rt></ruby>する<ruby>最終電車<rt>さいしゅうでんしゃ</rt></ruby>に乗ることができました。私は友だちにお礼のメッセージを送ってから、<ruby>電車<rt>でんしゃ</rt></ruby>の中でやっと<ruby>安心<rt>あんしん</rt></ruby>しました。先月買ったばかりの<ruby>運動靴<rt>うんどうぐつ</rt></ruby>をはいていたので、十五分歩いても足は痛くなりませんでした。これからは夜に出かけるときも、その日に新しい<ruby>時刻表<rt>じこくひょう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>するようにします。",
      "questions": [
        {
          "id": "dk46-plus-1",
          "question": "どうしてバスに乗れなかったのですか。",
          "options": [
            "十時半のバスが<ruby>事故<rt>じこ</rt></ruby>で来なかったから",
            "<ruby>最初<rt>さいしょ</rt></ruby>から駅へ歩いて行ったから",
            "友だちと<ruby>電話<rt>でんわ</rt></ruby>していてバスが見えなかったから",
            "前に調べた<ruby>時刻<rt>じこく</rt></ruby>より早く出るようになったから"
          ],
          "correctIdx": 3,
          "explanation": "Lịch cũ là 22 giờ 30. Từ tháng này chuyến cuối đổi sang 22 giờ 10 nên người kể vừa lỡ xe."
        },
        {
          "id": "dk46-plus-2",
          "question": "友だちの<ruby>電話<rt>でんわ</rt></ruby>の後、どうやって帰りましたか。",
          "options": [
            "<ruby>地図<rt>ちず</rt></ruby>を見て急いで駅へ行き、<ruby>電車<rt>でんしゃ</rt></ruby>に乗った",
            "タクシーを呼んで駅まで行った",
            "次のバスを十五分待った",
            "友だちの車で家まで送ってもらった"
          ],
          "correctIdx": 0,
          "explanation": "Bạn chỉ cách ra ga. Người kể đi nhanh và kịp chuyến tàu cuối còn năm phút nữa khởi hành."
        },
        {
          "id": "dk46-plus-3",
          "question": "<ruby>以前<rt>いぜん</rt></ruby>の<ruby>予定<rt>よてい</rt></ruby>と比べて、<ruby>今月<rt>こんげつ</rt></ruby>の最終バスは何分早く出ますか。",
          "options": [
            "十分",
            "<ruby>三十分<rt>さんじゅっぷん</rt></ruby>",
            "十五分",
            "二十分"
          ],
          "correctIdx": 3,
          "explanation": "Theo lịch cũ chuyến cuối chạy lúc 22 giờ 30. Lịch mới là 22 giờ 10, sớm hơn hai mươi phút."
        },
        {
          "id": "dk46-plus-4",
          "question": "駅まで歩いても足が痛くならなかったのはどうしてですか。",
          "options": [
            "先月買った<ruby>運動靴<rt>うんどうぐつ</rt></ruby>をはいていたから",
            "半分以上タクシーで行ったから",
            "駅がバス停のすぐ隣だったから",
            "<ruby>途中<rt>とちゅう</rt></ruby>で<ruby>友達<rt>ともだち</rt></ruby>に靴を借りたから"
          ],
          "correctIdx": 0,
          "explanation": "Người kể đi bộ mười lăm phút nhưng không đau chân nhờ đôi giày thể thao mới mua tháng trước."
        },
        {
          "id": "dk46-plus-5",
          "question": "今度夜に出かけるとき、同じ<ruby>失敗<rt>しっぱい</rt></ruby>をしないために何をしますか。",
          "options": [
            "出かける日に最新の<ruby>時刻表<rt>じこくひょう</rt></ruby>を見る",
            "一か月前の<ruby>時刻表<rt>じこくひょう</rt></ruby>だけを見る",
            "十時半にバス停に着くようにする",
            "必ず<ruby>友達<rt>ともだち</rt></ruby>の家で朝まで待つ"
          ],
          "correctIdx": 0,
          "explanation": "Thời gian chạy xe có thể thay đổi nên người kể sẽ kiểm tra lại lịch đúng hôm đi."
        }
      ],
      "translation": "Thứ Sáu tuần trước, sau khi ăn tối ở nhà bạn và chuẩn bị ra về, tôi đã bị lỡ mất chuyến xe buýt cuối cùng. Lúc tôi tra lịch tháng trước thì lẽ ra phải có xe đến tận mười giờ rưỡi, thế nhưng từ tháng này giờ chạy đã thay đổi. Khi tôi tới trạm xe buýt thì chuyến xe lúc mười giờ mười vừa mới rời bến, đèn xe cũng sắp khuất khỏi tầm mắt. Giờ này chắc chắn không có taxi chạy qua nên đang lúc bối rối thì người bạn mà tôi vừa mới chia tay lúc nãy gọi điện tới. Khi tôi kể sự tình, bạn ấy chỉ cho rằng: \"Nếu đi bộ ra nhà ga cách mười lăm phút thì chắc chắn vẫn kịp đi tàu đấy\". Tuy trời hơi tối và hơi lo lắng, tôi vẫn vừa xem bản đồ vừa đi bộ thật nhanh hướng về nhà ga. Khi tôi vội vã tới được nhà ga thì vừa hay đi kịp chuyến tàu cuối cùng chỉ còn năm phút nữa là xuất phát. Tôi nhắn tin cảm ơn bạn rồi mới thở phào yên tâm trên tàu. Vì đang đi đôi giày thể thao mới mua tháng trước nên dù đi bộ mười lăm phút chân cũng không bị đau. Từ nay về sau, khi đi chơi buổi tối, tôi sẽ kiểm tra lại bảng giờ tàu xe mới ngay trong ngày hôm đó."
    }
  },
  {
    "id": "dokkai-47",
    "lessonId": "bai-47",
    "title": "Bài Đọc Hiểu - Bài 47 Minna",
    "subTitle": "Bản tin tổng hợp khảo sát ý kiến & tin đồn thị trường (Survey & news-source digest)",
    "description": "Đọc đoạn văn về kết quả khảo sát và tin đồn liên quan đến thói quen sống và sức khỏe, sau đó trả lời câu hỏi.",
    "passage": "<ruby>最近<rt>さいきん</rt></ruby>の<ruby>調査<rt>ちょうさ</rt></ruby>によると、<ruby>日本<rt>にほん</rt></ruby>の<ruby>平均寿命<rt>へいきんじゅみょう</rt></ruby>は<ruby>長<rt>なが</rt></ruby>くなっているそうです。<ruby>特<rt>とく</rt></ruby>に<ruby>女性<rt>じょせい</rt></ruby>の<ruby>寿命<rt>じゅみょう</rt></ruby>は<ruby>男性<rt>だんせい</rt></ruby>より<ruby>長<rt>なが</rt></ruby>いようです。<ruby>専門家<rt>せんもんか</rt></ruby>の<ruby>話<rt>はなし</rt></ruby>では、<ruby>健康<rt>けんこう</rt></ruby>に<ruby>気<rt>き</rt></ruby>を<ruby>使<rt>つか</rt></ruby>う<ruby>人<rt>ひと</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えているそうです。<ruby>毎日<rt>まいにち</rt></ruby><ruby>野菜<rt>やさい</rt></ruby>を<ruby>食<rt>た</rt></ruby>べたり、<ruby>運動<rt>うんどう</rt></ruby>したりする<ruby>人<rt>ひと</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いようです。また、テレビのニュースによると、<ruby>早寝<rt>はやね</rt></ruby><ruby>早起<rt>はやお</rt></ruby>きをする<ruby>人<rt>ひと</rt></ruby>も<ruby>多<rt>おお</rt></ruby>くなったそうです。<ruby>朝<rt>あさ</rt></ruby>の<ruby>公園<rt>こうえん</rt></ruby>を<ruby>歩<rt>ある</rt></ruby>くと、とてもいい<ruby>気分<rt>きぶん</rt></ruby>がします。<ruby>街<rt>まち</rt></ruby>では、<ruby>新<rt>あたら</rt></ruby>しい<ruby>健康<rt>けんこう</rt></ruby>ドリンクが<ruby>人気<rt>にんき</rt></ruby>だそうです。このドリンクを<ruby>飲<rt>の</rt></ruby>むと、<ruby>元気<rt>げんき</rt></ruby>になるようです。<ruby>私<rt>わたし</rt></ruby>も<ruby>昨日<rt>きのう</rt></ruby><ruby>飲<rt>の</rt></ruby>んでみました。<ruby>少<rt>すこ</rt></ruby>し<ruby>苦<rt>にが</rt></ruby>い<ruby>味<rt>あじ</rt></ruby>がしましたが、<ruby>体<rt>からだ</rt></ruby>に<ruby>良<rt>よ</rt></ruby>さそうです。<ruby>友達<rt>ともだち</rt></ruby>の<ruby>話<rt>はなし</rt></ruby>では、ちょっと<ruby>高<rt>たか</rt></ruby>いですが、<ruby>毎日<rt>まいにち</rt></ruby><ruby>飲<rt>の</rt></ruby>んでいる<ruby>人<rt>ひと</rt></ruby>もいるそうです。<ruby>今後<rt>こんご</rt></ruby>も<ruby>健康<rt>けんこう</rt></ruby>に<ruby>気<rt>き</rt></ruby>をつけて、<ruby>長生き<rt>ながいき</rt></ruby>したいと<ruby>思<rt>おも</rt></ruby>います。",
    "questions": [
      {
        "id": "dk47-1",
        "question": "<ruby>日本<rt>にほん</rt></ruby>の<ruby>平均寿命<rt>へいきんじゅみょう</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>ではどう<ruby>言<rt>い</rt></ruby>っていますか。",
        "options": [
          "<ruby>長<rt>なが</rt></ruby>くなっているそうです",
          "<ruby>変<rt>か</rt></ruby>わらないそうです",
          "<ruby>短<rt>みじか</rt></ruby>くなっているそうです",
          "<ruby>男性<rt>だんせい</rt></ruby>のほうが<ruby>長<rt>なが</rt></ruby>いそうです"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Mẫu câu 〜そうです]\n• Dịch nghĩa: Bài viết nói gì về tuổi thọ trung bình của người Nhật?\n• Quy tắc & Loại trừ: Câu đầu tiên của bài viết khẳng định 「平均寿命は長くなっているそうです」."
      },
      {
        "id": "dk47-2",
        "question": "<ruby>健康<rt>けんこう</rt></ruby>ドリンクを<ruby>飲<rt>の</rt></ruby>んだとき、どんな<ruby>味<rt>あじ</rt></ruby>がしましたか。",
        "options": [
          "とても<ruby>甘<rt>あま</rt></ruby>い<ruby>味<rt>あじ</rt></ruby>",
          "<ruby>変<rt>へん</rt></ruby>な<ruby>味<rt>あじ</rt></ruby>",
          "<ruby>苦<rt>にが</rt></ruby>い<ruby>味<rt>あじ</rt></ruby>",
          "<ruby>酸<rt>す</rt></ruby>っぱい<ruby>味<rt>あじ</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Mẫu câu 〜がします]\n• Dịch nghĩa: Khi uống đồ uống sức khỏe, bạn cảm thấy vị như thế nào?\n• Quy tắc & Loại trừ: Bài viết ghi rõ 「少し苦い味がしましたが」, nên đáp án là vị đắng."
      },
      {
        "id": "dk47-3",
        "question": "<ruby>寿命<rt>じゅみょう</rt></ruby>や <ruby>健康<rt>けんこう</rt></ruby>ドリンクの <ruby>話<rt>はなし</rt></ruby>で、<ruby>正<rt>ただ</rt></ruby>しい ものは どれですか。",
        "options": [
          "<ruby>女性<rt>じょせい</rt></ruby>の<ruby>寿命<rt>じゅみょう</rt></ruby>は<ruby>男性<rt>だんせい</rt></ruby>より<ruby>短<rt>みじか</rt></ruby>いようです",
          "<ruby>健康<rt>けんこう</rt></ruby>ドリンクは<ruby>人気<rt>にんき</rt></ruby>がありません",
          "<ruby>私<rt>わたし</rt></ruby>は<ruby>健康<rt>けんこう</rt></ruby>ドリンクを<ruby>飲<rt>の</rt></ruby>んだことがありません",
          "<ruby>毎日<rt>まいにち</rt></ruby><ruby>運動<rt>うんどう</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いようです"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Nhận định nội dung | Độ khó: Trung bình | Trọng tâm: Mẫu câu 〜ようです]\n• Dịch nghĩa: Câu nào đúng với nội dung bài viết?\n• Quy tắc & Loại trừ: Bài viết nói 「毎日運動したりする人が多いようです」, khớp với phương án 3."
      },
      {
        "id": "dk47-4",
        "question": "<ruby>専門家<rt>せんもんか</rt></ruby>の <ruby>話<rt>はなし</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>平均寿命<rt>へいきんじゅみょう</rt></ruby>の<ruby>計算<rt>けいさん</rt></ruby>",
          "<ruby>新<rt>あたら</rt></ruby>しい<ruby>科学<rt>かがく</rt></ruby>の<ruby>実験<rt>じっけん</rt></ruby>",
          "<ruby>健康<rt>けんこう</rt></ruby>に<ruby>気<rt>き</rt></ruby>を<ruby>使<rt>つか</rt></ruby>う<ruby>人<rt>ひと</rt></ruby>",
          "<ruby>日本<rt>にほん</rt></ruby>の<ruby>人口<rt>じんこう</rt></ruby>"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Trung bình | Trọng tâm: Mẫu câu 〜そうです]\n• Dịch nghĩa: Chuyên gia đang nói về điều gì?\n• Quy tắc & Loại trừ: Bài viết ghi 「専門家の話では、健康に気を使う人が増えているそうです」."
      },
      {
        "id": "dk47-5",
        "question": "<ruby>私<rt>わたし</rt></ruby>は<ruby>今後<rt>こんご</rt></ruby>どうしたいと<ruby>思<rt>おも</rt></ruby>っていますか。",
        "options": [
          "<ruby>健康<rt>けんこう</rt></ruby>ドリンクを<ruby>売<rt>う</rt></ruby>りたい",
          "<ruby>健康<rt>けんこう</rt></ruby>に<ruby>気<rt>き</rt></ruby>をつけて<ruby>長生き<rt>ながいき</rt></ruby>したい",
          "<ruby>運動<rt>うんどう</rt></ruby>を<ruby>止<rt>や</rt></ruby>めたい",
          "<ruby>野菜<rt>やさい</rt></ruby>を<ruby>食<rt>た</rt></ruby>べるのをやめたい"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Ý chính | Độ khó: Dễ | Trọng tâm: Mẫu câu 〜たい]\n• Dịch nghĩa: Tác giả muốn làm gì trong tương lai?\n• Quy tắc & Loại trừ: Câu cuối bài viết là 「今後も健康に気をつけて、長生きしたいと思います」."
      }
    ],
    "translation": "Theo khảo sát gần đây, nghe nói tuổi thọ trung bình của người Nhật đang tăng lên. Đặc biệt, tuổi thọ của phụ nữ dường như dài hơn nam giới. Theo lời các chuyên gia, nghe nói số người chú ý đến sức khỏe đang tăng lên. Có vẻ như có nhiều người ăn rau và tập thể dục hàng ngày. Ngoài ra, theo tin tức trên tivi, nghe nói người ngủ sớm dậy sớm cũng nhiều hơn. Khi đi bộ trong công viên buổi sáng sẽ có cảm giác rất dễ chịu. Trên phố, nghe nói một loại đồ uống sức khỏe mới đang rất phổ biến. Hình như uống loại này vào sẽ thấy khỏe khoắn hơn. Tôi cũng đã thử uống vào hôm qua. Nó có vị hơi đắng nhưng có vẻ tốt cho cơ thể. Theo lời bạn tôi, tuy hơi đắt một chút nhưng nghe nói có cả những người uống mỗi ngày. Từ nay về sau tôi cũng muốn chú ý đến sức khỏe và sống thọ.",
    "intro": {
      "id": "dokkai-47-start",
      "lessonId": "bai-47",
      "title": "Đọc hiểu · Bài 47 · Cơ bản",
      "subTitle": "Bức ảnh",
      "passage": "妹が送ってくれた<ruby>写真<rt>しゃしん</rt></ruby>には、<ruby>家族<rt>かぞく</rt></ruby>が海で遊んでいる<ruby>様子<rt>ようす</rt></ruby>が写っています。父も母も弟もいます。しかし妹はいません。母に聞いたら、その日は妹が新しいカメラを持ってみんなを撮っていたそうです。",
      "questions": [
        {
          "id": "dk47-start-1",
          "question": "<ruby>写真<rt>しゃしん</rt></ruby>はどこで撮りましたか。",
          "options": [
            "<ruby>学校<rt>がっこう</rt></ruby>",
            "庭",
            "山",
            "海"
          ],
          "correctIdx": 3,
          "explanation": "海で遊んでいる cho biết gia đình đang ở biển."
        },
        {
          "id": "dk47-start-2",
          "question": "妹が写っていないのはなぜですか。",
          "options": [
            "海に行かなかったから",
            "<ruby>写真<rt>しゃしん</rt></ruby>を撮る側だったから",
            "カメラが壊れたから",
            "家にいたから"
          ],
          "correctIdx": 1,
          "explanation": "Em gái chính là người chụp."
        }
      ],
      "translation": "Ảnh em gái gửi cho tôi chụp cảnh gia đình chơi ở biển. Có cả bố, mẹ và em trai nhưng không thấy em gái. Hỏi mẹ mới biết hôm ấy em gái cầm máy ảnh mới chụp mọi người."
    },
    "challenge": {
      "id": "dokkai-47-plus",
      "lessonId": "bai-47",
      "title": "Đọc hiểu · Bài 47 · Nâng cao",
      "subTitle": "Xác minh tin đồn đóng cửa khu chợ cũ",
      "passage": "<ruby>昨日<rt>きのう</rt></ruby>、<ruby>近所<rt>きんじょ</rt></ruby>の友だちから「<ruby>駅前<rt>えきまえ</rt></ruby>の古い<ruby>市場<rt>いちば</rt></ruby>が<ruby>来月<rt>らいげつ</rt></ruby>で閉まるそうだ」という話を聞きました。友だちの話によると、<ruby>建物<rt>たてもの</rt></ruby>が古くなりすぎて<ruby>安全<rt>あんぜん</rt></ruby>のために壊すことになったそうです。その<ruby>市場<rt>いちば</rt></ruby>は安くて<ruby>新鮮<rt>しんせん</rt></ruby>な<ruby>野菜<rt>やさい</rt></ruby>が買えるので、<ruby>本当<rt>ほんとう</rt></ruby>ならとても<ruby>残念<rt>ざんねん</rt></ruby>なことだと思い、今日自分で確かめに行きました。\n<ruby>市場<rt>いちば</rt></ruby>へ行ってみると、いつもと同じようにたくさんのお客さんで混んでいて、特に変わった<ruby>様子<rt>ようす</rt></ruby>はないようでした。しかし、<ruby>入口<rt>いりぐち</rt></ruby>に貼ってあった市の<ruby>案内<rt>あんない</rt></ruby>によると、やはり<ruby>来月<rt>らいげつ</rt></ruby>から三か月間工事のためにお休みになるそうです。ただ、壊すのではなく、<ruby>屋根<rt>やね</rt></ruby>や床を新しく直してから秋にはまた開くようだということが分かりました。\nさらに、いつも買い物をする<ruby>八百屋<rt>やおや</rt></ruby>のおばさんによると、<ruby>工事<rt>こうじ</rt></ruby>のあいだは近くの<ruby>公園<rt>こうえん</rt></ruby>で<ruby>週末<rt>しゅうまつ</rt></ruby>だけ売るそうです。友だちは誰かから聞いて、少し違う<ruby>意味<rt>いみ</rt></ruby>で覚えてしまったようですね。<ruby>市場<rt>いちば</rt></ruby>が<ruby>完全<rt>かんぜん</rt></ruby>になくなるわけではないと知り、<ruby>本当<rt>ほんとう</rt></ruby>にほっとしました。あとで友だちにも正しいことを教えてあげようと思います。",
      "questions": [
        {
          "id": "dk47-plus-1",
          "question": "<ruby>市場<rt>いちば</rt></ruby>について、<ruby>今日<rt>きょう</rt></ruby>「私」が確かめた<ruby>本当<rt>ほんとう</rt></ruby>のことはどれですか。",
          "options": [
            "<ruby>安全<rt>あんぜん</rt></ruby>のため<ruby>来月<rt>らいげつ</rt></ruby>で<ruby>完全<rt>かんぜん</rt></ruby>に閉まり、<ruby>二度<rt>にど</rt></ruby>と開かなくなること",
            "<ruby>工事<rt>こうじ</rt></ruby>のあいだも<ruby>毎日<rt>まいにち</rt></ruby>、近くの<ruby>公園<rt>こうえん</rt></ruby>で<ruby>野菜<rt>やさい</rt></ruby>が買えるようになること",
            "<ruby>工事<rt>こうじ</rt></ruby>は行われず、<ruby>来月<rt>らいげつ</rt></ruby>もいつもどおり同じ<ruby>建物<rt>たてもの</rt></ruby>で買い物が<ruby>出来<rt>でき</rt></ruby>ること",
            "壊されるのではなく、三か月間修理したあと秋にまた開くこと"
          ],
          "correctIdx": 3,
          "explanation": "Tin đồn nói chợ bị phá bỏ hoàn toàn, nhưng thông báo ghi chỉ nghỉ 3 tháng sửa mái và sàn rồi mùa thu mở lại, còn quầy rau chỉ bán ở công viên vào cuối tuần."
        },
        {
          "id": "dk47-plus-2",
          "question": "友だちの話と<ruby>実際<rt>じっさい</rt></ruby>が違っていたことについて、正しいのはどれですか。",
          "options": [
            "友だちは話を<ruby>誤解<rt>ごかい</rt></ruby>していたようだが、<ruby>市場<rt>いちば</rt></ruby>は残ると分かって<ruby>安心<rt>あんしん</rt></ruby>した",
            "<ruby>市場<rt>いちば</rt></ruby>へ行ったらお客さんが<ruby>一人<rt>ひとり</rt></ruby>もおらず、閉まる<ruby>準備<rt>じゅんび</rt></ruby>をしていたようだ",
            "<ruby>八百屋<rt>やおや</rt></ruby>のおばさんが<ruby>来月<rt>らいげつ</rt></ruby>から別の町へ引っ越すことになったようだ",
            "友だちはわざとうそをついて、「私」を驚かせようとしたようだ"
          ],
          "correctIdx": 0,
          "explanation": "Có vẻ bạn hàng xóm nghe từ người khác nên hiểu nhầm. Khi tự đi xác minh, tác giả yên tâm vì chợ vẫn còn và sẽ báo lại cho bạn."
        },
        {
          "id": "dk47-plus-3",
          "question": "どうして「私」は古い<ruby>市場<rt>いちば</rt></ruby>がなくなると<ruby>残念<rt>ざんねん</rt></ruby>だと思ったのですか。",
          "options": [
            "駅の近くに<ruby>公園<rt>こうえん</rt></ruby>がないから",
            "<ruby>毎日<rt>まいにち</rt></ruby>そこで<ruby>友達<rt>ともだち</rt></ruby>と<ruby>運動<rt>うんどう</rt></ruby>するから",
            "<ruby>新鮮<rt>しんせん</rt></ruby>な<ruby>野菜<rt>やさい</rt></ruby>を安く買える<ruby>場所<rt>ばしょ</rt></ruby>だから",
            "<ruby>家族<rt>かぞく</rt></ruby>がそこで働いているから"
          ],
          "correctIdx": 2,
          "explanation": "Giá rẻ và rau tươi là hai điểm người kể quý ở khu chợ."
        },
        {
          "id": "dk47-plus-4",
          "question": "<ruby>市場<rt>いちば</rt></ruby>の<ruby>工事<rt>こうじ</rt></ruby>では、どこを直す<ruby>予定<rt>よてい</rt></ruby>ですか。",
          "options": [
            "<ruby>野菜<rt>やさい</rt></ruby>を売る店の窓だけ",
            "<ruby>入口<rt>いりぐち</rt></ruby>の<ruby>看板<rt>かんばん</rt></ruby>だけ",
            "近くの<ruby>公園<rt>こうえん</rt></ruby>と駅",
            "<ruby>屋根<rt>やね</rt></ruby>と床"
          ],
          "correctIdx": 3,
          "explanation": "Thông báo của thành phố cho biết sẽ sửa mái và sàn, không phá dỡ cả chợ."
        },
        {
          "id": "dk47-plus-5",
          "question": "<ruby>工事<rt>こうじ</rt></ruby>の間もいつもの<ruby>八百屋<rt>やおや</rt></ruby>で買い物をしたい人は、どうすればいいですか。",
          "options": [
            "<ruby>月曜日<rt>げつようび</rt></ruby>に<ruby>市役所<rt>しやくしょ</rt></ruby>へ<ruby>注文<rt>ちゅうもん</rt></ruby>する",
            "毎朝市場の<ruby>入口<rt>いりぐち</rt></ruby>で待つ",
            "<ruby>平日<rt>へいじつ</rt></ruby>に駅の中へ行く",
            "<ruby>週末<rt>しゅうまつ</rt></ruby>に近くの<ruby>公園<rt>こうえん</rt></ruby>へ行く"
          ],
          "correctIdx": 3,
          "explanation": "Người bán rau cho biết trong thời gian sửa chợ chỉ bán ở công viên gần đó vào cuối tuần."
        }
      ],
      "translation": "Hôm qua, tôi nghe một người bạn hàng xóm kể rằng: \"Nghe nói khu chợ cũ trước nhà ga sang tháng sẽ đóng cửa đấy\". Theo lời bạn ấy, nghe nói vì tòa nhà quá cũ nên người ta quyết định phá bỏ để đảm bảo an toàn. Vì ở khu chợ đó có thể mua được rau củ rẻ và tươi nên tôi nghĩ nếu thật vậy thì rất đáng tiếc, hôm nay tôi đã tự mình đi xác minh lại. Khi tới khu chợ, thấy vẫn đông khách như mọi khi và dường như không có biểu hiện gì khác lạ. Thế nhưng, theo tờ thông báo của thành phố dán ở lối vào, quả thực từ tháng sau chợ sẽ tạm nghỉ ba tháng để thi công. Tuy nhiên, tôi biết được rằng không phải phá bỏ mà dường như sau khi sửa mới lại mái và sàn thì mùa thu chợ sẽ mở cửa trở lại. Thêm vào đó, theo lời cô bán rau mà tôi hay mua, trong thời gian sửa chữa cô ấy sẽ bán hàng vào cuối tuần tại công viên gần đó. Có vẻ như bạn tôi nghe từ ai đó rồi nhớ nhầm sang một nghĩa hơi khác. Biết được khu chợ không phải biến mất hoàn toàn, tôi thật sự thở phào nhẹ nhõm. Lát nữa tôi định sẽ báo lại thông tin đúng cho bạn ấy biết."
    }
  },
  {
    "id": "dokkai-48",
    "lessonId": "bai-48",
    "title": "Bài Đọc Hiểu - Bài 48 Minna",
    "subTitle": "Thông báo phân công nhiệm vụ thực tập sinh / nhân sự mới (Task delegation & training memo)",
    "description": "Đọc thông báo phân công công việc cho nhân viên mới sử dụng thể sai khiến và trả lời các câu hỏi bên dưới.",
    "passage": "<ruby>新入社員<rt>しんにゅうしゃいん</rt></ruby>の みなさんへ\n\n<ruby>来週<rt>らいしゅう</rt></ruby>から <ruby>新<rt>あたら</rt></ruby>しい <ruby>仕事<rt>しごと</rt></ruby>が <ruby>始<rt>はじ</rt></ruby>まります。<ruby>最初<rt>さいしょ</rt></ruby>の <ruby>二週間<rt>にしゅうかん</rt></ruby>は、みなさんに いろいろな <ruby>仕事<rt>しごと</rt></ruby>を <ruby>経験<rt>けいけん</rt></ruby>させます。\nまず、<ruby>月曜日<rt>げつようび</rt></ruby>は <ruby>田中<rt>たなか</rt></ruby>さんに <ruby>営業<rt>えいぎょう</rt></ruby>の <ruby>会議<rt>かいぎ</rt></ruby>を <ruby>録音<rt>ろくおん</rt></ruby>させます。<ruby>火曜日<rt>かようび</rt></ruby>は <ruby>鈴木<rt>すずき</rt></ruby>さんに <ruby>新<rt>あたら</rt></ruby>しい <ruby>製品<rt>せいひん</rt></ruby>の <ruby>資料<rt>しりょう</rt></ruby>を <ruby>作<rt>つく</rt></ruby>らせて、<ruby>駅前<rt>えきまえ</rt></ruby>の <ruby>会社<rt>かいしゃ</rt></ruby>へ <ruby>届<rt>とど</rt></ruby>けさせます。<ruby>水曜日<rt>すいようび</rt></ruby>は <ruby>林<rt>はやし</rt></ruby>さんに <ruby>車<rt>くるま</rt></ruby>の <ruby>荷物<rt>にもつ</rt></ruby>を <ruby>降<rt>お</rt></ruby>ろさせて、<ruby>佐藤<rt>さとう</rt></ruby>さんを <ruby>大阪<rt>おおさか</rt></ruby>の <ruby>工場<rt>こうじょう</rt></ruby>へ <ruby>行<rt>い</rt></ruby>かせます。<ruby>木曜日<rt>もくようび</rt></ruby>と <ruby>金曜日<rt>きんようび</rt></ruby>は、みなさんに ほかの <ruby>部署<rt>ぶしょ</rt></ruby>を <ruby>自由<rt>じゆう</rt></ruby>に <ruby>見学<rt>けんがく</rt></ruby>させます。それまでに <ruby>分<rt>わ</rt></ruby>からないことが あったら、<ruby>先輩<rt>せんぱい</rt></ruby>に <ruby>聞<rt>き</rt></ruby>いて ください。\n<ruby>少<rt>すこ</rt></ruby>し <ruby>厳<rt>きび</rt></ruby>しい スケジュールですが、みなさんに <ruby>早<rt>はや</rt></ruby>く <ruby>仕事<rt>しごと</rt></ruby>を <ruby>覚<rt>おぼ</rt></ruby>えさせたいと <ruby>思<rt>おも</rt></ruby>います。\nまた、<ruby>病院<rt>びょういん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>く ために <ruby>早<rt>はや</rt></ruby>く <ruby>帰<rt>かえ</rt></ruby>りたい ときは、「<ruby>早<rt>はや</rt></ruby>く <ruby>帰<rt>かえ</rt></ruby>らせて いただけませんか」と <ruby>前<rt>まえ</rt></ruby>の <ruby>日<rt>ひ</rt></ruby>までに <ruby>言<rt>い</rt></ruby>って ください。<ruby>理由<rt>りゆう</rt></ruby>が あれば かまいません。\nみんなで <ruby>仕事<rt>しごと</rt></ruby>を <ruby>楽<rt>たの</rt></ruby>しんで、がんばりましょう。\n\n<ruby>営業部長<rt>えいぎょうぶちょう</rt></ruby> <ruby>山田<rt>やまだ</rt></ruby>",
    "questions": [
      {
        "id": "dk48-1",
        "question": "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>月曜日<rt>げつようび</rt></ruby>に <ruby>何<rt>なに</rt></ruby>を しますか。",
        "options": [
          "<ruby>大阪<rt>おおさか</rt></ruby>の <ruby>工場<rt>こうじょう</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます",
          "<ruby>車<rt>くるま</rt></ruby>の <ruby>荷物<rt>にもつ</rt></ruby>を <ruby>降<rt>お</rt></ruby>ろします",
          "<ruby>資料<rt>しりょう</rt></ruby>を <ruby>駅前<rt>えきまえ</rt></ruby>の <ruby>会社<rt>かいしゃ</rt></ruby>へ <ruby>届<rt>とど</rt></ruby>けます",
          "<ruby>営業<rt>えいぎょう</rt></ruby>の <ruby>会議<rt>かいぎ</rt></ruby>を <ruby>録音<rt>ろくおん</rt></ruby>します"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Phân công ngày thứ Hai]\n• Dịch nghĩa: Anh Tanaka sẽ làm gì vào thứ Hai?\n• Quy tắc & Loại trừ: Đoạn văn ghi rõ 「月曜日は田中さんに営業の会議を録音させます」, tức là anh Tanaka sẽ ghi âm cuộc họp kinh doanh; các việc khác thuộc về Suzuki, Hayashi và Sato."
      },
      {
        "id": "dk48-2",
        "question": "<ruby>鈴木<rt>すずき</rt></ruby>さんは <ruby>火曜日<rt>かようび</rt></ruby>に どこへ <ruby>資料<rt>しりょう</rt></ruby>を <ruby>届<rt>とど</rt></ruby>けますか。",
        "options": [
          "ほかの <ruby>部署<rt>ぶしょ</rt></ruby>",
          "<ruby>駅前<rt>えきまえ</rt></ruby>の <ruby>会社<rt>かいしゃ</rt></ruby>",
          "<ruby>病院<rt>びょういん</rt></ruby>",
          "<ruby>大阪<rt>おおさか</rt></ruby>の <ruby>工場<rt>こうじょう</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Địa điểm giao tài liệu]\n• Dịch nghĩa: Chị Suzuki sẽ giao tài liệu đến đâu vào thứ Ba?\n• Quy tắc & Loại trừ: Bài viết ghi 「火曜日は鈴木さんに新しい製品の資料を作らせて、駅前の会社へ届けさせます」, nên địa điểm là công ty trước nhà ga."
      },
      {
        "id": "dk48-3",
        "question": "<ruby>早<rt>はや</rt></ruby>く <ruby>帰<rt>かえ</rt></ruby>りたい ときは、いつまでに <ruby>言<rt>い</rt></ruby>わなければ なりませんか。",
        "options": [
          "<ruby>金曜日<rt>きんようび</rt></ruby>まで",
          "<ruby>月曜日<rt>げつようび</rt></ruby>まで",
          "<ruby>前<rt>まえ</rt></ruby>の <ruby>日<rt>ひ</rt></ruby>まで",
          "<ruby>二週間後<rt>にしゅうかんご</rt></ruby>まで"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Quy định thời hạn | Độ khó: Dễ | Trọng tâm: Hạn báo cáo xin về sớm]\n• Dịch nghĩa: Khi muốn về sớm, phải báo trước chậm nhất là khi nào?\n• Quy tắc & Loại trừ: Đoạn văn quy định 「前の日までに言ってください」, tức là phải báo trước đó một ngày; các mốc thời gian khác không có trong quy định này."
      },
      {
        "id": "dk48-4",
        "question": "<ruby>新入社員<rt>しんにゅうしゃいん</rt></ruby>の <ruby>二週間<rt>にしゅうかん</rt></ruby>の <ruby>予定<rt>よてい</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>理由<rt>りゆう</rt></ruby>が あっても <ruby>早<rt>はや</rt></ruby>く <ruby>帰<rt>かえ</rt></ruby>ることが できません。",
          "<ruby>木曜日<rt>もくようび</rt></ruby>に <ruby>車<rt>くるま</rt></ruby>の <ruby>荷物<rt>にもつ</rt></ruby>を <ruby>降<rt>お</rt></ruby>ろします。",
          "<ruby>林<rt>はやし</rt></ruby>さんは <ruby>大阪<rt>おおさか</rt></ruby>の <ruby>工場<rt>こうじょう</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます。",
          "<ruby>木曜日<rt>もくようび</rt></ruby>と <ruby>金曜日<rt>きんようび</rt></ruby>に ほかの <ruby>部署<rt>ぶしょ</rt></ruby>を <ruby>見学<rt>けんがく</rt></ruby>します。"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Xác nhận nội dung | Độ khó: Trung bình | Trọng tâm: Đối chiếu chi tiết toàn bài]\n• Dịch nghĩa: Câu nào đúng với nội dung bài đọc?\n• Quy tắc & Loại trừ: Bài đọc nêu rõ 「木曜日と金曜日は、みなさんにほかの部署を自由に見学させます」. Người đi nhà máy Osaka là Sato, dỡ hàng là vào thứ Tư, và nếu có lý do thì vẫn được về sớm."
      },
      {
        "id": "dk48-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>の <ruby>内容<rt>ないよう</rt></ruby>では、<ruby>山田<rt>やまだ</rt></ruby><ruby>部長<rt>ぶちょう</rt></ruby>は なぜ みなさんに いろいろな <ruby>仕事<rt>しごと</rt></ruby>を <ruby>経験<rt>けいけん</rt></ruby>させますか。",
        "options": [
          "<ruby>早<rt>はや</rt></ruby>く <ruby>仕事<rt>しごと</rt></ruby>を <ruby>覚<rt>おぼ</rt></ruby>えさせたい からです。",
          "<ruby>病院<rt>びょういん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>かせたい からです。",
          "<ruby>新<rt>あたら</rt></ruby>しい <ruby>製品<rt>せいひん</rt></ruby>を <ruby>売<rt>う</rt></ruby>りたい からです。",
          "<ruby>先輩<rt>せんぱい</rt></ruby>が <ruby>休<rt>やす</rt></ruby>みだからです。"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Lý do / Mục đích | Độ khó: Trung bình | Trọng tâm: Mục đích của lịch trình đào tạo]\n• Dịch nghĩa: Tại sao trưởng phòng Yamada lại cho mọi người trải nghiệm nhiều công việc khác nhau?\n• Quy tắc & Loại trừ: Đoạn văn giải thích rõ 「みなさんに早く仕事を覚えさせたいと思います」 (muốn giúp mọi người nhanh chóng ghi nhớ công việc); các phương án còn lại đều sai lý do."
      }
    ],
    "translation": "Gửi các nhân viên mới,\n\nTừ tuần sau công việc mới sẽ bắt đầu. Trong hai tuần đầu tiên, tôi sẽ cho mọi người trải nghiệm nhiều công việc khác nhau.\nTrước hết, thứ Hai tôi sẽ cho anh Tanaka ghi âm cuộc họp kinh doanh. Thứ Ba tôi sẽ cho chị Suzuki làm tài liệu sản phẩm mới và mang đến công ty trước nhà ga. Thứ Tư tôi sẽ cho anh Hayashi dỡ hàng hóa trên xe xuống và cử anh Sato đi đến nhà máy ở Osaka. Thứ Năm và thứ Sáu tôi sẽ cho mọi người tự do tham quan các bộ phận khác. Trước lúc đó, nếu có điều gì chưa hiểu, hãy hỏi các anh chị khóa trước.\nĐây là một lịch trình hơi nghiêm khắc một chút, nhưng tôi muốn giúp mọi người nhanh chóng ghi nhớ công việc.\nNgoài ra, khi muốn về sớm để đi bệnh viện, hãy nói trước hôm đó một ngày rằng: \"Cho phép tôi về sớm có được không ạ?\". Nếu có lý do thì không sao cả.\nChúng ta hãy cùng nhau tận hưởng công việc và cố gắng nhé.\n\nTrưởng phòng kinh doanh Yamada",
    "intro": {
      "id": "dokkai-48-start",
      "lessonId": "bai-48",
      "title": "Đọc hiểu · Bài 48 · Cơ bản",
      "subTitle": "Lớp bơi",
      "passage": "<ruby>水泳教室<rt>すいえいきょうしつ</rt></ruby>で初めて泳ぐ子は赤い<ruby>帽子<rt>ぼうし</rt></ruby>を、二十五メートル泳げる子は青い<ruby>帽子<rt>ぼうし</rt></ruby>を使います。<ruby>帽子<rt>ぼうし</rt></ruby>は<ruby>無料<rt>むりょう</rt></ruby>で貸します。<ruby>水着<rt>みずぎ</rt></ruby>とタオルは<ruby>自分<rt>じぶん</rt></ruby>で<ruby>用意<rt>ようい</rt></ruby>します。<ruby>水着<rt>みずぎ</rt></ruby>に<ruby>名前<rt>なまえ</rt></ruby>を書くのを忘れないでください。<ruby>保護者<rt>ほごしゃ</rt></ruby>の方は、お子さんに<ruby>自分<rt>じぶん</rt></ruby>の<ruby>帽子<rt>ぼうし</rt></ruby>の色を覚えさせてください。",
      "questions": [
        {
          "id": "dk48-start-1",
          "question": "初めて泳ぐ子の<ruby>帽子<rt>ぼうし</rt></ruby>は<ruby>何色<rt>なにいろ</rt></ruby>ですか。",
          "options": [
            "白",
            "青",
            "緑",
            "赤"
          ],
          "correctIdx": 3,
          "explanation": "Trẻ mới tập dùng mũ đỏ, 赤い帽子."
        },
        {
          "id": "dk48-start-2",
          "question": "初めて泳ぐ子が持っていく物は？",
          "options": [
            "赤い<ruby>帽子<rt>ぼうし</rt></ruby>とお金",
            "<ruby>名前<rt>なまえ</rt></ruby>を書いた<ruby>水着<rt>みずぎ</rt></ruby>とタオル",
            "青い<ruby>帽子<rt>ぼうし</rt></ruby>だけ",
            "タオルだけ"
          ],
          "correctIdx": 1,
          "explanation": "Mũ được cho mượn, tự mang áo bơi ghi tên và khăn."
        }
      ],
      "translation": "Ở lớp bơi, trẻ mới bơi lần đầu dùng mũ đỏ, trẻ bơi được 25 mét dùng mũ xanh. Mũ được cho mượn miễn phí. Tự chuẩn bị đồ bơi và khăn. Đừng quên viết tên lên đồ bơi. Phụ huynh hãy cho trẻ ghi nhớ màu mũ của mình."
    },
    "challenge": {
      "id": "dokkai-48-plus",
      "lessonId": "bai-48",
      "title": "Đọc hiểu · Bài 48 · Nâng cao",
      "subTitle": "Xin thử sức ở quầy lễ tân khách sạn",
      "passage": "私は半年前から、駅に近いホテルのレストランでアルバイトをしています。これまでの<ruby>仕事<rt>しごと</rt></ruby>は朝ごはんの片づけが<ruby>中心<rt>ちゅうしん</rt></ruby>でしたが、<ruby>最近<rt>さいきん</rt></ruby>フロントの<ruby>仕事<rt>しごと</rt></ruby>にも<ruby>興味<rt>きょうみ</rt></ruby>を持ち始めました。ホテルには<ruby>外国<rt>がいこく</rt></ruby>からのお客さんが増えているので、<ruby>自分<rt>じぶん</rt></ruby>の<ruby>英語<rt>えいご</rt></ruby>と<ruby>日本語<rt>にほんご</rt></ruby>を使って働きたいと思ったのです。\n<ruby>昨日<rt>きのう</rt></ruby>、私はマネージャーに会いに行って、「<ruby>来月<rt>らいげつ</rt></ruby>からフロントの<ruby>仕事<rt>しごと</rt></ruby>をさせていただけませんか」とお願いしました。さらに、「まずは<ruby>案内<rt>あんない</rt></ruby>や<ruby>荷物<rt>にもつ</rt></ruby>のお<ruby>手伝<rt>てつだ</rt></ruby>いだけでもやらせていただけませんか」と続けました。するとマネージャーは、「ホテルの<ruby>受付<rt>うけつけ</rt></ruby>は<ruby>丁寧<rt>ていねい</rt></ruby>な<ruby>敬語<rt>けいご</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>だから、すぐには任せられないよ」と言いました。\nしかし、私の<ruby>熱心<rt>ねっしん</rt></ruby>な<ruby>気持<rt>きも</rt></ruby>ちを聞いて考え直し、「じゃあ、<ruby>週末<rt>しゅうまつ</rt></ruby>の<ruby>昼間<rt>ひるま</rt></ruby>だけ、<ruby>先輩<rt>せんぱい</rt></ruby>と<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>練習<rt>れんしゅう</rt></ruby>してみようか」と答えてくれたのです。また、「<ruby>外国人<rt>がいこくじん</rt></ruby>のお客さんの<ruby>案内<rt>あんない</rt></ruby>も<ruby>手伝<rt>てつだ</rt></ruby>わせてください」という頼みにも「いいよ」と言ってくれました。\n新しい<ruby>仕事<rt>しごと</rt></ruby>をやらせてくれることになり、<ruby>本当<rt>ほんとう</rt></ruby>に<ruby>感謝<rt>かんしゃ</rt></ruby>しています。<ruby>来月<rt>らいげつ</rt></ruby>までに<ruby>敬語<rt>けいご</rt></ruby>のテキストを<ruby>復習<rt>ふくしゅう</rt></ruby>して、しっかり<ruby>準備<rt>じゅんび</rt></ruby>しておきます。",
      "questions": [
        {
          "id": "dk48-plus-1",
          "question": "マネージャーが<ruby>最初<rt>さいしょ</rt></ruby>はすぐフロントの<ruby>仕事<rt>しごと</rt></ruby>を任せられないと言った<ruby>理由<rt>りゆう</rt></ruby>は何ですか。",
          "options": [
            "レストランの朝ごはんの片づけをする人がほかにいなかったから",
            "<ruby>受付<rt>うけつけ</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>には正しい<ruby>敬語<rt>けいご</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>で、まだ<ruby>経験<rt>けいけん</rt></ruby>が足りないと考えたから",
            "<ruby>週末<rt>しゅうまつ</rt></ruby>の<ruby>昼間<rt>ひるま</rt></ruby>はお<ruby>客様<rt>きゃくさま</rt></ruby>が少なくて、<ruby>手伝<rt>てつだ</rt></ruby>いの<ruby>必要<rt>ひつよう</rt></ruby>がなかったから",
            "「私」が<ruby>外国<rt>がいこく</rt></ruby>からのお客さんと<ruby>英語<rt>えいご</rt></ruby>で話すことができなかったから"
          ],
          "correctIdx": 1,
          "explanation": "Dù tác giả biết tiếng Anh và tiếng Nhật, lễ tân đòi hỏi kính ngữ chuẩn mực nên quản lý chưa giao ngay mà chỉ đồng ý cho tập cùng tiền bối vào ban ngày cuối tuần."
        },
        {
          "id": "dk48-plus-2",
          "question": "<ruby>来月<rt>らいげつ</rt></ruby>から、「私」はホテルでどのような働き方をする<ruby>予定<rt>よてい</rt></ruby>ですか。",
          "options": [
            "<ruby>明日<rt>あした</rt></ruby>すぐレストランを辞めて、毎日朝から晩までフロントに立つ",
            "レストランの片づけをしながら、<ruby>外国人<rt>がいこくじん</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>を作る<ruby>仕事<rt>しごと</rt></ruby>もする",
            "<ruby>敬語<rt>けいご</rt></ruby>のテストに<ruby>合格<rt>ごうかく</rt></ruby>するまで、荷物運びのアルバイトだけをする",
            "<ruby>週末<rt>しゅうまつ</rt></ruby>の<ruby>昼間<rt>ひるま</rt></ruby>に<ruby>先輩<rt>せんぱい</rt></ruby>と<ruby>練習<rt>れんしゅう</rt></ruby>しながら、<ruby>外国人<rt>がいこくじん</rt></ruby>の<ruby>案内<rt>あんない</rt></ruby>などを<ruby>手伝<rt>てつだ</rt></ruby>う"
          ],
          "correctIdx": 3,
          "explanation": "Quản lý đồng ý cho tác giả tập làm lễ tân cùng tiền bối vào ban ngày cuối tuần từ tháng sau và phụ hướng dẫn khách nước ngoài. Trước đó tác giả sẽ ôn lại kính ngữ."
        },
        {
          "id": "dk48-plus-3",
          "question": "今のアルバイトを始めたのはいつで、主な<ruby>仕事<rt>しごと</rt></ruby>は何でしたか。",
          "options": [
            "<ruby>先月<rt>せんげつ</rt></ruby>で、お客さんの<ruby>受付<rt>うけつけ</rt></ruby>",
            "半年前で、<ruby>朝食<rt>ちょうしょく</rt></ruby>の片づけ",
            "<ruby>先週<rt>せんしゅう</rt></ruby>で、<ruby>夕食<rt>ゆうしょく</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>",
            "一年前で、<ruby>荷物<rt>にもつ</rt></ruby>の<ruby>案内<rt>あんない</rt></ruby>"
          ],
          "correctIdx": 1,
          "explanation": "Người kể làm ở nhà hàng của khách sạn được nửa năm, công việc chính là dọn sau bữa sáng."
        },
        {
          "id": "dk48-plus-4",
          "question": "なぜ「私」はフロントで働きたいと思うようになりましたか。",
          "options": [
            "朝ごはんの<ruby>時間<rt>じかん</rt></ruby>が早すぎて困っているから",
            "<ruby>外国<rt>がいこく</rt></ruby>からの客が増え、<ruby>英語<rt>えいご</rt></ruby>と<ruby>日本語<rt>にほんご</rt></ruby>を生かしたいから",
            "レストランで<ruby>敬語<rt>けいご</rt></ruby>を使ってはいけないから",
            "<ruby>来月<rt>らいげつ</rt></ruby>から<ruby>外国<rt>がいこく</rt></ruby>で働くことになったから"
          ],
          "correctIdx": 1,
          "explanation": "Số khách nước ngoài tăng khiến người kể muốn tận dụng cả tiếng Anh lẫn tiếng Nhật."
        },
        {
          "id": "dk48-plus-5",
          "question": "新しい<ruby>仕事<rt>しごと</rt></ruby>が始まるまでに、<ruby>自分<rt>じぶん</rt></ruby>でどんな<ruby>準備<rt>じゅんび</rt></ruby>をするつもりですか。",
          "options": [
            "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>受付<rt>うけつけ</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>を始める",
            "ホテルの近くに引っ越す",
            "<ruby>敬語<rt>けいご</rt></ruby>の本をもう一度勉強する",
            "<ruby>毎晩<rt>まいばん</rt></ruby>レストランで<ruby>料理<rt>りょうり</rt></ruby>を習う"
          ],
          "correctIdx": 2,
          "explanation": "Câu cuối cho biết người kể sẽ ôn lại giáo trình kính ngữ trước tháng sau."
        }
      ],
      "translation": "Từ nửa năm trước, tôi đã làm thêm tại nhà hàng của một khách sạn gần ga. Trước giờ công việc của tôi chủ yếu là dọn dẹp bữa sáng, nhưng gần đây tôi bắt đầu thấy hứng thú với cả công việc ở quầy lễ tân. Vì lượng khách nước ngoài đến khách sạn ngày càng tăng, tôi nghĩ mình muốn dùng vốn tiếng Anh và tiếng Nhật của bản thân để làm việc. Hôm qua tôi đã đi gặp quản lý và xin phép: \"Từ tháng sau, anh cho phép tôi làm công việc ở quầy lễ tân được không ạ?\". Tôi nói tiếp thêm: \"Trước mắt chỉ làm việc hướng dẫn hoặc phụ giúp hành lý thôi cũng cho tôi làm được không ạ?\". Nghe vậy, anh quản lý nói: \"Lễ tân khách sạn cần kính ngữ lịch sự nên chưa thể giao ngay cho cậu đâu\". Tuy nhiên, thấy sự nhiệt tình của tôi, anh suy nghĩ lại và trả lời: \"Chỉ vào ban ngày cuối tuần thôi, để tôi thử cho cậu tập cùng tiền bối xem sao\". Anh ấy cũng đồng ý với lời đề nghị của tôi là: \"Cho phép tôi phụ giúp cả việc hướng dẫn khách nước ngoài nữa nhé\". Vì được tạo điều kiện cho làm công việc mới, tôi thật sự rất biết ơn. Từ nay đến tháng sau tôi sẽ ôn lại sách kính ngữ để chuẩn bị thật tốt."
    }
  },
  {
    "id": "dokkai-49",
    "lessonId": "bai-49",
    "title": "Bài Đọc Hiểu - Bài 49 Minna",
    "subTitle": "Phỏng vấn tác giả đạt giải thưởng văn học (Respectful interview article with Keigo)",
    "description": "Đọc bài phỏng vấn ngắn nhà văn Nakamura sử dụng tôn kính ngữ và trả lời các câu hỏi về thói quen, công việc và thông điệp của ông.",
    "passage": "きょうは、<ruby>今年<rt>ことし</rt></ruby><ruby>大<rt>おお</rt></ruby>きな<ruby>賞<rt>しょう</rt></ruby>を<ruby>受賞<rt>じゅしょう</rt></ruby>された<ruby>作家<rt>さっか</rt></ruby>の<ruby>中村<rt>なかむら</rt></ruby><ruby>先生<rt>せんせい</rt></ruby>にお<ruby>話<rt>はなし</rt></ruby>を<ruby>聞<rt>き</rt></ruby>きます。\n<ruby>記者<rt>きしゃ</rt></ruby>：「<ruby>先生<rt>せんせい</rt></ruby>、<ruby>多<rt>おお</rt></ruby>くの<ruby>人<rt>ひと</rt></ruby>が<ruby>先生<rt>せんせい</rt></ruby>の<ruby>作品<rt>さくひん</rt></ruby>をご<ruby>存<rt>ぞん</rt></ruby>じですね。<ruby>毎日<rt>まいにち</rt></ruby>どんなふうに<ruby>時間<rt>じかん</rt></ruby>を<ruby>過<rt>す</rt></ruby>ごされますか。」\n<ruby>中村<rt>なかむら</rt></ruby>：「<ruby>大変<rt>たいへん</rt></ruby>うれしいです。<ruby>毎朝<rt>まいあさ</rt></ruby><ruby>六時<rt>ろくじ</rt></ruby>に<ruby>起<rt>お</rt></ruby>きて、<ruby>午前中<rt>ごぜんちゅう</rt></ruby>に<ruby>小説<rt>しょうせつ</rt></ruby>を<ruby>書<rt>か</rt></ruby>きます。<ruby>私<rt>わたし</rt></ruby>は<ruby>目<rt>め</rt></ruby>に<ruby>障害<rt>しょうがい</rt></ruby>がありますが、<ruby>音声<rt>おんせい</rt></ruby>ソフトを<ruby>利用<rt>りよう</rt></ruby>して<ruby>仕事<rt>しごと</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けています。」\n<ruby>記者<rt>きしゃ</rt></ruby>：「お<ruby>忙<rt>いそが</rt></ruby>しい<ruby>毎日<rt>まいにち</rt></ruby>ですね。<ruby>午後<rt>ごご</rt></ruby>や<ruby>休日<rt>きゅうじつ</rt></ruby>には<ruby>何<rt>なに</rt></ruby>をなさいますか。」\n<ruby>中村<rt>なかむら</rt></ruby>：「<ruby>午後<rt>ごご</rt></ruby>は<ruby>大学<rt>だいがく</rt></ruby>の<ruby>講師<rt>こうし</rt></ruby>として<ruby>学生<rt>がくせい</rt></ruby>に<ruby>教<rt>おし</rt></ruby>えています。<ruby>休日<rt>きゅうじつ</rt></ruby>は<ruby>家族<rt>かぞく</rt></ruby>と<ruby>温泉<rt>おんせん</rt></ruby>の<ruby>旅館<rt>りょかん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>くこともあります。」\n<ruby>記者<rt>きしゃ</rt></ruby>：「<ruby>先生<rt>せんせい</rt></ruby>は<ruby>甘<rt>あま</rt></ruby>い<ruby>物<rt>もの</rt></ruby>をよく<ruby>召<rt>め</rt></ruby>し<ruby>上<rt>あ</rt></ruby>がるとおっしゃいましたが、<ruby>本当<rt>ほんとう</rt></ruby>ですか。」\n<ruby>中村<rt>なかむら</rt></ruby>：「ええ、<ruby>仕事<rt>しごと</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>にケーキを<ruby>食<rt>た</rt></ruby>べるのが<ruby>楽<rt>たの</rt></ruby>しみです。」\n<ruby>記者<rt>きしゃ</rt></ruby>：「<ruby>最後<rt>さいご</rt></ruby>に、このインタビューをご<ruby>覧<rt>らん</rt></ruby>になる<ruby>読者<rt>どくしゃ</rt></ruby>にひとことお<ruby>願<rt>ねが</rt></ruby>いします。」\n<ruby>中村<rt>なかむら</rt></ruby>：「<ruby>皆<rt>みな</rt></ruby>さんも<ruby>自分<rt>じぶん</rt></ruby>の<ruby>才能<rt>さいのう</rt></ruby>を<ruby>発揮<rt>はっき</rt></ruby>して、<ruby>毎日<rt>まいにち</rt></ruby>を<ruby>大切<rt>たいせつ</rt></ruby>にしてください。」",
    "questions": [
      {
        "id": "dk49-1",
        "question": "<ruby>中村<rt>なかむら</rt></ruby><ruby>先生<rt>せんせい</rt></ruby>は <ruby>午前中<rt>ごぜんちゅう</rt></ruby>に <ruby>何<rt>なに</rt></ruby>を なさいますか。",
        "options": [
          "<ruby>新聞<rt>しんぶん</rt></ruby>を <ruby>読<rt>よ</rt></ruby>みます",
          "<ruby>旅館<rt>りょかん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます",
          "<ruby>小説<rt>しょうせつ</rt></ruby>を <ruby>書<rt>か</rt></ruby>きます",
          "<ruby>大学<rt>だいがく</rt></ruby>で <ruby>教<rt>おし</rt></ruby>えます"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết công việc | Độ khó: Dễ | Trọng tâm: Hoạt động buổi sáng của nhân vật]\n• Dịch nghĩa: Thầy Nakamura làm gì vào buổi sáng?\n• Quy tắc & Loại trừ: Trong bài thầy trả lời 「毎朝六時に起きて、午前中に小説を書きます」, các hoạt động giảng dạy ở đại học diễn ra vào buổi chiều và đi quán trọ vào ngày nghỉ."
      },
      {
        "id": "dk49-2",
        "question": "<ruby>中村<rt>なかむら</rt></ruby><ruby>先生<rt>せんせい</rt></ruby>は どうやって <ruby>仕事<rt>しごと</rt></ruby>を <ruby>続<rt>つづ</rt></ruby>けて いらっしゃいますか。",
        "options": [
          "<ruby>午後<rt>ごご</rt></ruby>だけ <ruby>仕事<rt>しごと</rt></ruby>を します",
          "<ruby>学生<rt>がくせい</rt></ruby>に <ruby>書<rt>か</rt></ruby>いて もらいます",
          "<ruby>家族<rt>かぞく</rt></ruby>に <ruby>読<rt>よ</rt></ruby>んで もらいます",
          "<ruby>音声<rt>おんせい</rt></ruby>ソフトを <ruby>利用<rt>りよう</rt></ruby>します"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Phương thức làm việc | Độ khó: Dễ | Trọng tâm: Thông tin về 利用します]\n• Dịch nghĩa: Thầy Nakamura tiếp tục công việc bằng cách nào?\n• Quy tắc & Loại trừ: Bài viết nêu rõ 「音声ソフトを利用して仕事を続けています」 (sử dụng phần mềm giọng nói); không nhắc đến việc nhờ sinh viên viết hộ hay chỉ làm buổi chiều."
      },
      {
        "id": "dk49-3",
        "question": "<ruby>仕事<rt>しごと</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>の <ruby>先生<rt>せんせい</rt></ruby>の <ruby>楽<rt>たの</rt></ruby>しみは <ruby>何<rt>なん</rt></ruby>ですか。",
        "options": [
          "ケーキを <ruby>食<rt>た</rt></ruby>べること",
          "インタビューを <ruby>見<rt>み</rt></ruby>ること",
          "<ruby>温泉<rt>おんせん</rt></ruby>に <ruby>入<rt>はい</rt></ruby>ること",
          "<ruby>学生<rt>がくせい</rt></ruby>と <ruby>話<rt>はな</rt></ruby>すこと"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết sở thích | Độ khó: Dễ | Trọng tâm: Thông tin về 召し上がります]\n• Dịch nghĩa: Niềm vui của thầy trước khi làm việc là gì?\n• Quy tắc & Loại trừ: Thầy nói 「仕事の前にケーキを食べるのが楽しみです」 (ăn bánh ngọt trước khi làm việc); suối nước nóng là hoạt động vào ngày nghỉ."
      },
      {
        "id": "dk49-4",
        "question": "<ruby>中村<rt>なかむら</rt></ruby><ruby>先生<rt>せんせい</rt></ruby>の <ruby>仕事<rt>しごと</rt></ruby>や <ruby>生活<rt>せいかつ</rt></ruby>について、<ruby>本文<rt>ほんぶん</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "<ruby>先生<rt>せんせい</rt></ruby>は <ruby>去年<rt>きょねん</rt></ruby> <ruby>賞<rt>しょう</rt></ruby>を <ruby>受賞<rt>じゅしょう</rt></ruby>しました",
          "<ruby>先生<rt>せんせい</rt></ruby>は <ruby>休日<rt>きゅうじつ</rt></ruby>に <ruby>旅館<rt>りょかん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>くことが あります",
          "<ruby>先生<rt>せんせい</rt></ruby>は <ruby>甘<rt>あま</rt></ruby>い <ruby>物<rt>もの</rt></ruby>が きらいです",
          "<ruby>先生<rt>せんせい</rt></ruby>は <ruby>午前中<rt>ごぜんちゅう</rt></ruby>に <ruby>大学<rt>だいがく</rt></ruby>で <ruby>教<rt>おし</rt></ruby>えます"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Đối chiếu nội dung | Độ khó: Trung bình | Trọng tâm: Khẳng định đúng với bài đọc]\n• Dịch nghĩa: Câu nào phù hợp với nội dung bài viết?\n• Quy tắc & Loại trừ: Đoạn văn ghi rõ 「休日は家族と温泉の旅館へ行くこともあります」; các phương án còn lại sai buổi dạy (chiều chứ không phải sáng), sai năm (năm nay chứ không phải năm ngoái) và sai sở thích."
      },
      {
        "id": "dk49-5",
        "question": "<ruby>中村<rt>なかむら</rt></ruby><ruby>先生<rt>せんせい</rt></ruby>は <ruby>読者<rt>どくしゃ</rt></ruby>に <ruby>何<rt>なに</rt></ruby>と おっしゃいましたか。",
        "options": [
          "<ruby>才能<rt>さいのう</rt></ruby>を <ruby>発揮<rt>はっき</rt></ruby>して <ruby>毎日<rt>まいにち</rt></ruby>を <ruby>大切<rt>たいせつ</rt></ruby>にして ほしい",
          "<ruby>温泉<rt>おんせん</rt></ruby>の <ruby>旅館<rt>りょかん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>って ほしい",
          "<ruby>大学<rt>だいがく</rt></ruby>の <ruby>講師<rt>こうし</rt></ruby>に なって ほしい",
          "<ruby>毎日<rt>まいにち</rt></ruby> <ruby>小説<rt>しょうせつ</rt></ruby>を <ruby>書<rt>か</rt></ruby>いて ほしい"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Thông điệp kết bài | Độ khó: Trung bình | Trọng tâm: Lời nhắn gửi của nhân vật]\n• Dịch nghĩa: Thầy Nakamura đã nhắn nhủ điều gì với độc giả?\n• Quy tắc & Loại trừ: Câu cuối cùng thầy nhắn 「皆さんも自分の才能を発揮して、毎日を大切にしてください」 (hãy phát huy tài năng của bản thân và trân trọng từng ngày)."
      }
    ],
    "translation": "Hôm nay chúng ta sẽ trò chuyện với nhà văn Nakamura, người đã nhận giải thưởng lớn trong năm nay. Phóng viên: \"Thưa thầy, rất nhiều người biết đến tác phẩm của thầy. Hằng ngày thầy dành thời gian như thế nào ạ?\" Nakamura: \"Tôi rất vui ạ. Sáng nào tôi cũng dậy lúc 6 giờ và viết tiểu thuyết vào buổi sáng. Tôi bị khiếm thị ở mắt nhưng vẫn sử dụng phần mềm giọng nói để tiếp tục công việc.\" Phóng viên: \"Ngày nào thầy cũng bận rộn nhỉ. Buổi chiều và ngày nghỉ thầy làm gì ạ?\" Nakamura: \"Buổi chiều tôi dạy sinh viên với tư cách là giảng viên đại học. Ngày nghỉ thỉnh thoảng tôi cũng đi quán trọ suối nước nóng cùng gia đình.\" Phóng viên: \"Nghe thầy nói thầy hay ăn đồ ngọt, có đúng không ạ?\" Nakamura: \"Vâng, việc ăn bánh ngọt trước khi làm việc là niềm vui của tôi.\" Phóng viên: \"Cuối cùng, xin thầy gửi một lời tới các độc giả đang xem buổi phỏng vấn này.\" Nakamura: \"Các bạn cũng hãy phát huy tài năng của bản thân và trân trọng từng ngày nhé.\"",
    "intro": {
      "id": "dokkai-49-start",
      "lessonId": "bai-49",
      "title": "Đọc hiểu · Bài 49 · Cơ bản",
      "subTitle": "Nhận bưu kiện",
      "passage": "<ruby>荷物<rt>にもつ</rt></ruby>を届けに来ましたが、ご<ruby>留守<rt>るす</rt></ruby>でした。<ruby>明日<rt>あした</rt></ruby>の<ruby>午前中<rt>ごぜんちゅう</rt></ruby>にもう<ruby>一度<rt>いちど</rt></ruby>お届けします。<ruby>時間<rt>じかん</rt></ruby>を変えたい方だけ、今夜八時までにお<ruby>電話<rt>でんわ</rt></ruby>ください。<ruby>駅前<rt>えきまえ</rt></ruby>の店で受け取る<ruby>場合<rt>ばあい</rt></ruby>は、先にインターネットでお申し込みください。",
      "questions": [
        {
          "id": "dk49-start-1",
          "question": "<ruby>時間<rt>じかん</rt></ruby>を変える人はいつまでに<ruby>電話<rt>でんわ</rt></ruby>しますか。",
          "options": [
            "今夜九時まで",
            "<ruby>明日<rt>あした</rt></ruby>の昼まで",
            "<ruby>明日<rt>あした</rt></ruby>の朝八時まで",
            "今夜八時まで"
          ],
          "correctIdx": 3,
          "explanation": "Hạn gọi điện là 今夜八時まで."
        },
        {
          "id": "dk49-start-2",
          "question": "<ruby>明日<rt>あした</rt></ruby>の朝、家で待てる人は何をしますか。",
          "options": [
            "<ruby>電話<rt>でんわ</rt></ruby>で断る",
            "何もしない",
            "ネットで申し込む",
            "店に行く"
          ],
          "correctIdx": 1,
          "explanation": "Chỉ cần liên hệ khi thay đổi."
        }
      ],
      "translation": "Chúng tôi đến giao hàng nhưng quý khách đi vắng. Sáng mai chúng tôi sẽ giao lại. Chỉ khách muốn đổi giờ mới cần gọi trước hoặc đúng tám giờ tối nay. Nếu muốn nhận ở cửa hàng trước ga, xin đăng ký trước qua mạng."
    },
    "challenge": {
      "id": "dokkai-49-plus",
      "lessonId": "bai-49",
      "title": "Đọc hiểu · Bài 49 · Nâng cao",
      "subTitle": "Phỏng vấn nghệ nhân làm gốm địa phương",
      "passage": "<ruby>先週<rt>せんしゅう</rt></ruby>、<ruby>大学<rt>だいがく</rt></ruby>の<ruby>授業<rt>じゅぎょう</rt></ruby>の<ruby>課題<rt>かだい</rt></ruby>で、この町に昔からあるお<ruby>茶碗<rt>ちゃわん</rt></ruby>の<ruby>工房<rt>こうぼう</rt></ruby>を訪ねて<ruby>山本先生<rt>やまもとせんせい</rt></ruby>にお話を伺いました。<ruby>山本先生<rt>やまもとせんせい</rt></ruby>は今年七十五歳でいらっしゃいますが、<ruby>毎日<rt>まいにち</rt></ruby>とてもお<ruby>元気<rt>げんき</rt></ruby>に<ruby>仕事<rt>しごと</rt></ruby>をなさっています。まず、<ruby>先生<rt>せんせい</rt></ruby>がお作りになった美しいお<ruby>茶碗<rt>ちゃわん</rt></ruby>を見せていただき、色の出し方について<ruby>質問<rt>しつもん</rt></ruby>しました。\n<ruby>先生<rt>せんせい</rt></ruby>は「この町の土と水を使うから、温かい色が出るんだよ」と優しくおっしゃいました。また、私が持って行ったノートをご覧になって、「そんなに<ruby>熱心<rt>ねっしん</rt></ruby>にメモを取っているの」と<ruby>感心<rt>かんしん</rt></ruby>してくださいました。さらに、<ruby>先生<rt>せんせい</rt></ruby>は<ruby>地元<rt>じもと</rt></ruby>の<ruby>小学校<rt>しょうがっこう</rt></ruby>へもお出かけになり、子どもたちに作り方を教えていらっしゃるそうです。\n「若い人が<ruby>伝統<rt>でんとう</rt></ruby>を知ってくれるのが<ruby>一番<rt>いちばん</rt></ruby>うれしい」とお話しになったときの<ruby>笑顔<rt>えがお</rt></ruby>がとても心に残りました。<ruby>最後<rt>さいご</rt></ruby>には、<ruby>奥様<rt>おくさま</rt></ruby>が入れてくださった<ruby>抹茶<rt>まっちゃ</rt></ruby>と甘いお<ruby>菓子<rt>かし</rt></ruby>をごちそうになりました。<ruby>先生<rt>せんせい</rt></ruby>が五十年以上続けていらっしゃった<ruby>仕事<rt>しごと</rt></ruby>の<ruby>大切<rt>たいせつ</rt></ruby>さを知ることができ、レポートもしっかり書けそうです。お<ruby>礼状<rt>れいじょう</rt></ruby>と<ruby>一緒<rt>いっしょ</rt></ruby>に、<ruby>完成<rt>かんせい</rt></ruby>したレポートも<ruby>先生<rt>せんせい</rt></ruby>にお送りしようと思っています。",
      "questions": [
        {
          "id": "dk49-plus-1",
          "question": "<ruby>先生<rt>せんせい</rt></ruby>が<ruby>小学校<rt>しょうがっこう</rt></ruby>へいらっしゃるのはなぜでしょうか。",
          "options": [
            "お茶の入れ方を習いたいから",
            "子どもに土と水を買ってもらいたいから",
            "子どもたちにも町の<ruby>伝統<rt>でんとう</rt></ruby>を知ってほしいから",
            "<ruby>大学<rt>だいがく</rt></ruby>のレポートを読みたいから"
          ],
          "correctIdx": 2,
          "explanation": "Nối việc dạy ở trường với niềm vui khi thế hệ trẻ biết đến nghề truyền thống."
        },
        {
          "id": "dk49-plus-2",
          "question": "「私」は<ruby>訪問<rt>ほうもん</rt></ruby>の後、どうするつもりですか。",
          "options": [
            "話をまとめて、お礼の<ruby>手紙<rt>てがみ</rt></ruby>と<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>先生<rt>せんせい</rt></ruby>に送る",
            "<ruby>先生<rt>せんせい</rt></ruby>にレポートを書いていただく",
            "<ruby>奥様<rt>おくさま</rt></ruby>に<ruby>抹茶<rt>まっちゃ</rt></ruby>とお<ruby>菓子<rt>かし</rt></ruby>を送る",
            "<ruby>自分<rt>じぶん</rt></ruby>で作ったお<ruby>茶碗<rt>ちゃわん</rt></ruby>を<ruby>大学<rt>だいがく</rt></ruby>に送る"
          ],
          "correctIdx": 0,
          "explanation": "Người viết định tổng hợp nội dung phỏng vấn thành báo cáo và gửi kèm thư cảm ơn."
        },
        {
          "id": "dk49-plus-3",
          "question": "お<ruby>茶碗<rt>ちゃわん</rt></ruby>の温かい色は何から生まれると<ruby>先生<rt>せんせい</rt></ruby>はおっしゃいましたか。",
          "options": [
            "<ruby>外国<rt>がいこく</rt></ruby>から買った絵の具",
            "<ruby>工房<rt>こうぼう</rt></ruby>の近くのお茶",
            "この町の土と水",
            "古いお<ruby>茶碗<rt>ちゃわん</rt></ruby>の形"
          ],
          "correctIdx": 2,
          "explanation": "Nghệ nhân lý giải sắc màu ấm bằng đất và nước của địa phương."
        },
        {
          "id": "dk49-plus-4",
          "question": "<ruby>先生<rt>せんせい</rt></ruby>がノートをご覧になって、<ruby>感心<rt>かんしん</rt></ruby>なさったのはどんなことですか。",
          "options": [
            "<ruby>学生<rt>がくせい</rt></ruby>が<ruby>小学校<rt>しょうがっこう</rt></ruby>で教えたこと",
            "<ruby>学生<rt>がくせい</rt></ruby>がお<ruby>茶碗<rt>ちゃわん</rt></ruby>を作ったこと",
            "<ruby>学生<rt>がくせい</rt></ruby>がもうレポートを書き終えたこと",
            "<ruby>学生<rt>がくせい</rt></ruby>が<ruby>熱心<rt>ねっしん</rt></ruby>に話をメモしていたこと"
          ],
          "correctIdx": 3,
          "explanation": "Thầy nhìn sổ và nhận xét người phỏng vấn rất chăm chú ghi chép."
        },
        {
          "id": "dk49-plus-5",
          "question": "工房を出る前に、だれが何をしてくださいましたか。",
          "options": [
            "<ruby>先生<rt>せんせい</rt></ruby>の<ruby>奥様<rt>おくさま</rt></ruby>がお茶を入れてくださった",
            "<ruby>大学<rt>だいがく</rt></ruby>の<ruby>先生<rt>せんせい</rt></ruby>がお<ruby>菓子<rt>かし</rt></ruby>を作ってくださった",
            "<ruby>小学生<rt>しょうがくせい</rt></ruby>がお<ruby>茶碗<rt>ちゃわん</rt></ruby>をくださった",
            "<ruby>先生<rt>せんせい</rt></ruby>が<ruby>大学<rt>だいがく</rt></ruby>まで送ってくださった"
          ],
          "correctIdx": 0,
          "explanation": "Cụm 奥様が入れてくださった抹茶 xác định chính vợ của nghệ nhân pha trà mời khách."
        }
      ],
      "translation": "Tuần trước, để làm bài tập cho môn học ở đại học, tôi đã đến thăm xưởng làm chén gốm lâu đời ở thị trấn này và phỏng vấn nghệ nhân Yamamoto. Nghệ nhân Yamamoto năm nay đã 75 tuổi nhưng mỗi ngày ông vẫn làm việc rất khỏe mạnh. Trước tiên, tôi được xem những chiếc chén trà tuyệt đẹp do ông làm ra và đặt câu hỏi về cách tạo màu sắc. Ông dịu dàng nói rằng: \"Vì dùng đất và nước của thị trấn này nên mới ra được màu sắc ấm áp đấy\". Ngoài ra, khi xem cuốn sổ tay tôi mang theo, ông đã khen ngợi: \"Cháu ghi chép chăm chỉ thế này cơ à\". Hơn nữa, nghe nói ông còn đến cả trường tiểu học địa phương để dạy cách nặn gốm cho các em nhỏ. Nụ cười của ông khi nói: \"Thầy vui nhất là khi các bạn trẻ hiểu và biết đến truyền thống\" đã đọng lại sâu sắc trong lòng tôi. Cuối buổi, tôi còn được thưởng thức trà matcha và bánh ngọt do phu nhân của ông pha mời. Nhờ hiểu được giá trị công việc mà ông đã bền bỉ theo đuổi hơn năm mươi năm qua, có lẽ tôi sẽ viết được bản báo cáo thật tốt. Cùng với thư cảm ơn, tôi dự định sẽ gửi cả bản báo cáo hoàn thành cho ông xem."
    }
  },
  {
    "id": "dokkai-50",
    "lessonId": "bai-50",
    "title": "Bài Đọc Hiểu - Bài 50 Minna",
    "subTitle": "Email xin hẹn gặp & báo cáo kết quả thăm khách hàng đối tác (Business client visit email with Kenjougo)",
    "description": "Học viên đọc email công việc sử dụng khiêm nhường ngữ để nắm bắt thông tin về thời gian, mục đích và hành động của người gửi đối với đối tác.",
    "passage": "ABC<ruby>株式会社<rt>かぶしきがいしゃ</rt></ruby>\n<ruby>田中<rt>たなか</rt></ruby><ruby>様<rt>さま</rt></ruby>\n\nいつも お<ruby>世話<rt>せわ</rt></ruby>に なって おります。\nIMCの ミラーで ございます。\n\n<ruby>先日<rt>せんじつ</rt></ruby>は お<ruby>忙<rt>いそが</rt></ruby>しいところ、お<ruby>時間<rt>じかん</rt></ruby>を いただき、<ruby>誠<rt>まこと</rt></ruby>に ありがとうございました。\n<ruby>田中<rt>たなか</rt></ruby><ruby>様<rt>さま</rt></ruby>に お<ruby>目<rt>め</rt></ruby>に かかることが できて、<ruby>大変<rt>たいへん</rt></ruby> <ruby>嬉<rt>うれ</rt></ruby>しく <ruby>存<rt>ぞん</rt></ruby>じます。\nお<ruby>話<rt>はなし</rt></ruby>した <ruby>新<rt>あたら</rt></ruby>しい <ruby>機械<rt>きかい</rt></ruby>について、<ruby>社<rt>しゃ</rt></ruby>に <ruby>帰<rt>かえ</rt></ruby>って <ruby>部長<rt>ぶちょう</rt></ruby>に <ruby>報告<rt>ほうこく</rt></ruby>いたしました。\n\nさて、さ<ruby>来週<rt>らいしゅう</rt></ruby>の <ruby>月曜日<rt>げつようび</rt></ruby>に また そちらへ <ruby>伺<rt>うかが</rt></ruby>いたいと <ruby>思<rt>おも</rt></ruby>っております。\n<ruby>新<rt>あたら</rt></ruby>しい <ruby>製品<rt>せいひん</rt></ruby>の カタログを お<ruby>持<rt>も</rt></ruby>ちいたします。\nまた、<ruby>先日<rt>せんじつ</rt></ruby> お<ruby>借<rt>か</rt></ruby>りした <ruby>資料<rt>しりょう</rt></ruby>も <ruby>拝見<rt>はいけん</rt></ruby>いたしましたので、そのとき お<ruby>返<rt>かえ</rt></ruby>しいたします。\n14<ruby>時<rt>じ</rt></ruby>ごろは よろしいでしょうか。\nもし ご<ruby>都合<rt>つごう</rt></ruby>が <ruby>悪<rt>わる</rt></ruby>ければ、ほかの <ruby>日<rt>ひ</rt></ruby>に <ruby>参<rt>まい</rt></ruby>ります。\n\nメールか お<ruby>電話<rt>でんわ</rt></ruby>で お<ruby>返事<rt>へんじ</rt></ruby>を お<ruby>待<rt>ま</rt></ruby>ち しております。\nどうぞ よろしく お<ruby>願<rt>ねが</rt></ruby>い いたします。\n\nミラーより",
    "questions": [
      {
        "id": "dk50-1",
        "question": "ミラーさんは いつ <ruby>田中<rt>たなか</rt></ruby>さんに <ruby>会<rt>あ</rt></ruby>いに <ruby>行<rt>い</rt></ruby>きたいと <ruby>言<rt>い</rt></ruby>っていますか。",
        "options": [
          "<ruby>今日<rt>きょう</rt></ruby>の 14<ruby>時<rt>じ</rt></ruby>",
          "さ<ruby>来週<rt>らいしゅう</rt></ruby>の <ruby>月曜日<rt>げつようび</rt></ruby>",
          "<ruby>先週<rt>せんしゅう</rt></ruby>の <ruby>月曜日<rt>げつようび</rt></ruby>",
          "<ruby>来週<rt>らいしゅう</rt></ruby>の <ruby>月曜日<rt>げつようび</rt></ruby>"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Chi tiết cụ thể | Độ khó: Dễ | Trọng tâm: Thời gian]\n• Dịch nghĩa: Miller nói muốn đi gặp ông Tanaka vào khi nào?\n• Quy tắc & Loại trừ: Trong bài viết 「さ来週の月曜日にまたそちらへ伺いたい」 (Tôi muốn đến đó vào thứ Hai tuần sau nữa). Do đó 「さ来週の月曜日」 là đáp án đúng."
      },
      {
        "id": "dk50-2",
        "question": "ミラーさんは <ruby>何<rt>なに</rt></ruby>を するために <ruby>行<rt>い</rt></ruby>きますか。",
        "options": [
          "<ruby>新<rt>あたら</rt></ruby>しい カタログを <ruby>届<rt>とど</rt></ruby>けるため",
          "<ruby>製品<rt>せいひん</rt></ruby>を <ruby>買<rt>か</rt></ruby>うため",
          "<ruby>工場<rt>こうじょう</rt></ruby>を <ruby>見学<rt>けんがく</rt></ruby>するため",
          "お<ruby>礼<rt>れい</rt></ruby>を <ruby>言<rt>い</rt></ruby>うため"
        ],
        "correctIdx": 0,
        "explanation": "[Kỹ năng Đọc hiểu • Lý do / Mục đích | Độ khó: Trung bình | Trọng tâm: Mục đích hành động]\n• Dịch nghĩa: Miller đi để làm gì?\n• Quy tắc & Loại trừ: Bài viết có câu 「新しい製品のカタログをお持ちいたします」 (Tôi xin phép mang catalogue sản phẩm mới đến). 「お持ちする」 tương đương với việc mang đến/gửi đến (届ける)."
      },
      {
        "id": "dk50-3",
        "question": "「お<ruby>目<rt>め</rt></ruby>に かかる」とは どういう <ruby>意味<rt>いみ</rt></ruby>ですか。",
        "options": [
          "<ruby>見<rt>み</rt></ruby>る",
          "<ruby>会<rt>あ</rt></ruby>う",
          "<ruby>行<rt>い</rt></ruby>く",
          "<ruby>聞<rt>き</rt></ruby>く"
        ],
        "correctIdx": 1,
        "explanation": "[Kỹ năng Đọc hiểu • Từ vựng kính ngữ | Độ khó: Dễ | Trọng tâm: Nghĩa của khiêm nhường ngữ]\n• Dịch nghĩa: 「お目にかかる」 có nghĩa là gì?\n• Quy tắc & Loại trừ: Đây là khiêm nhường ngữ đặc biệt của động từ 「会う」 (Gặp mặt). 「見る」 là 「拝見する」, 「聞く」 là 「伺う」, 「行く」 là 「参る/伺う」."
      },
      {
        "id": "dk50-4",
        "question": "ミラーさんの メールの <ruby>内容<rt>ないよう</rt></ruby>と <ruby>合<rt>あ</rt></ruby>っている ものは どれですか。",
        "options": [
          "ミラーさんは もう カタログを <ruby>送<rt>おく</rt></ruby>った。",
          "ミラーさんは <ruby>来週<rt>らいしゅう</rt></ruby>の <ruby>月曜日<rt>げつようび</rt></ruby>に <ruby>行<rt>い</rt></ruby>く。",
          "ミラーさんは <ruby>田中<rt>たなか</rt></ruby>さんの <ruby>家<rt>いえ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きたい。",
          "ミラーさんは <ruby>前<rt>まえ</rt></ruby>にも <ruby>田中<rt>たなか</rt></ruby>さんに <ruby>会<rt>あ</rt></ruby>ったことが ある。"
        ],
        "correctIdx": 3,
        "explanation": "[Kỹ năng Đọc hiểu • Xác nhận nội dung | Độ khó: Trung bình | Trọng tâm: Đọc hiểu tổng quát]\n• Dịch nghĩa: Câu nào đúng với nội dung bài văn?\n• Quy tắc & Loại trừ: Câu đầu 「先日...お時間をいただき」 cho thấy họ đã gặp nhau trước đó. Phương án 「来週」 sai vì bài nói 「さ来週」. Phương án 「家」 sai vì đây là email công việc gửi đến công ty. Phương án 「もう送った」 sai vì Miller định mang đến vào tuần sau nữa."
      },
      {
        "id": "dk50-5",
        "question": "この <ruby>文章<rt>ぶんしょう</rt></ruby>を <ruby>読<rt>よ</rt></ruby>んだ ミラーさんは、メールの <ruby>後<rt>あと</rt></ruby>で <ruby>何<rt>なに</rt></ruby>を しますか。",
        "options": [
          "すぐに <ruby>田中<rt>たなか</rt></ruby>さんの <ruby>所<rt>ところ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>く。",
          "<ruby>新<rt>あたら</rt></ruby>しい カタログを <ruby>作<rt>つく</rt></ruby>る。",
          "<ruby>田中<rt>たなか</rt></ruby>さんの <ruby>返事<rt>へんじ</rt></ruby>を <ruby>待<rt>ま</rt></ruby>つ。",
          "<ruby>電話<rt>でんわ</rt></ruby>で <ruby>田中<rt>たなか</rt></ruby>さんと <ruby>話<rt>はな</rt></ruby>す。"
        ],
        "correctIdx": 2,
        "explanation": "[Kỹ năng Đọc hiểu • Hành động tiếp theo | Độ khó: Dễ | Trọng tâm: Kết thúc email]\n• Dịch nghĩa: Miller sẽ làm gì sau email này?\n• Quy tắc & Loại trừ: Cuối email Miller viết 「お返事をお待ちしております」 (Tôi đang đợi phản hồi của ông). Vì vậy hành động tiếp theo là chờ đợi câu trả lời về lịch hẹn."
      }
    ],
    "translation": "Kính gửi ông Tanaka, công ty cổ phần ABC.\n\nCảm ơn ông đã luôn giúp đỡ chúng tôi.\nTôi là Miller đến từ công ty IMC.\n\nCảm ơn ông rất nhiều vì đã dành thời gian cho tôi dù bận rộn vào ngày hôm trước.\nTôi cảm thấy rất vui khi được gặp mặt ông Tanaka.\nVề chiếc máy mới mà chúng ta đã trao đổi, sau khi về công ty tôi đã báo cáo lại với trưởng phòng.\n\nVề việc tiếp theo, tôi dự định sẽ đến thăm quý công ty vào thứ Hai tuần sau nữa.\nTôi xin phép mang theo danh mục sản phẩm mới đến.\nNgoài ra, tôi cũng đã xem qua tài liệu mượn hôm trước nên lúc đó xin phép gửi trả lại ông.\nKhoảng 14 giờ có được không ạ?\nNếu không tiện cho ông thì tôi sẽ đến vào ngày khác.\n\nTôi xin đợi phản hồi qua email hoặc điện thoại của ông.\nTrân trọng cảm ơn ông.\n\nTừ Miller",
    "intro": {
      "id": "dokkai-50-start",
      "lessonId": "bai-50",
      "title": "Đọc hiểu · Bài 50 · Cơ bản",
      "subTitle": "Thang máy",
      "passage": "<ruby>火曜日<rt>かようび</rt></ruby>の午前十時から午後三時まで、東のエレベーターを調べます。その間、西のエレベーターをご<ruby>利用<rt>りよう</rt></ruby>ください。ただし西は<ruby>四階<rt>よんかい</rt></ruby>に止まりません。<ruby>四階<rt>よんかい</rt></ruby>へは五階から<ruby>階段<rt>かいだん</rt></ruby>で一階分下りると<ruby>便利<rt>べんり</rt></ruby>です。ご<ruby>不便<rt>ふべん</rt></ruby>をおかけいたします。",
      "questions": [
        {
          "id": "dk50-start-1",
          "question": "東のエレベーターを調べるのは<ruby>何曜日<rt>なんようび</rt></ruby>ですか。",
          "options": [
            "<ruby>木曜日<rt>もくようび</rt></ruby>",
            "<ruby>月曜日<rt>げつようび</rt></ruby>",
            "<ruby>水曜日<rt>すいようび</rt></ruby>",
            "<ruby>火曜日<rt>かようび</rt></ruby>"
          ],
          "correctIdx": 3,
          "explanation": "火曜日 là thứ Ba."
        },
        {
          "id": "dk50-start-2",
          "question": "<ruby>火曜日<rt>かようび</rt></ruby>の<ruby>正午<rt>しょうご</rt></ruby>に<ruby>四階<rt>よんかい</rt></ruby>へ行く<ruby>方法<rt>ほうほう</rt></ruby>は？",
          "options": [
            "西で五階へ行き、一階分下りる",
            "東で五階へ行く",
            "東で<ruby>四階<rt>よんかい</rt></ruby>へ行く",
            "西で<ruby>四階<rt>よんかい</rt></ruby>に止まる"
          ],
          "correctIdx": 0,
          "explanation": "Thang phía tây không dừng tầng bốn."
        }
      ],
      "translation": "Thứ Ba từ mười giờ sáng đến ba giờ chiều, thang máy phía đông được kiểm tra. Trong thời gian này xin dùng thang phía tây. Thang phía tây không dừng ở tầng bốn. Muốn đến tầng bốn thì tiện nhất là từ tầng năm đi thang bộ xuống một tầng. Xin lỗi vì sự bất tiện này."
    },
    "challenge": {
      "id": "dokkai-50-plus",
      "lessonId": "bai-50",
      "title": "Đọc hiểu · Bài 50 · Nâng cao",
      "subTitle": "Lời nhắn của ban tổ chức buổi giao lưu",
      "passage": "<ruby>山田先生<rt>やまだせんせい</rt></ruby>、<ruby>来月<rt>らいげつ</rt></ruby>の<ruby>交流会<rt>こうりゅうかい</rt></ruby>を<ruby>担当<rt>たんとう</rt></ruby>しております、<ruby>留学生<rt>りゅうがくせい</rt></ruby>のリンと申します。<ruby>先日<rt>せんじつ</rt></ruby>はお忙しい中、<ruby>学生<rt>がくせい</rt></ruby>の<ruby>質問<rt>しつもん</rt></ruby>にお答えくださり、ありがとうございました。<ruby>今日<rt>きょう</rt></ruby>は<ruby>交流会<rt>こうりゅうかい</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>について二つご<ruby>相談<rt>そうだん</rt></ruby>したいことがあり、メールを差し上げました。\n<ruby>先生<rt>せんせい</rt></ruby>からお借りした昔の町の<ruby>写真<rt>しゃしん</rt></ruby>を、<ruby>会場<rt>かいじょう</rt></ruby>の入り口に飾りたいと考えております。<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>写真<rt>しゃしん</rt></ruby>ですから、<ruby>原本<rt>げんぽん</rt></ruby>は使わず、コピーを<ruby>展示<rt>てんじ</rt></ruby>してもよろしいでしょうか。お許しをいただければ、今週中に<ruby>学校<rt>がっこう</rt></ruby>でコピーを取り、<ruby>金曜日<rt>きんようび</rt></ruby>の<ruby>午後<rt>ごご</rt></ruby>に<ruby>原本<rt>げんぽん</rt></ruby>を<ruby>研究室<rt>けんきゅうしつ</rt></ruby>までお返しに伺います。\nもう一つは、<ruby>当日<rt>とうじつ</rt></ruby>のお迎えについてです。<ruby>先日<rt>せんじつ</rt></ruby>、駅から<ruby>会場<rt>かいじょう</rt></ruby>まで歩いていらっしゃると伺いましたが、駅の<ruby>南口<rt>みなみぐち</rt></ruby>は今、<ruby>工事中<rt>こうじちゅう</rt></ruby>です。遠くまで回らなければなりませんので、私が車で<ruby>北口<rt>きたぐち</rt></ruby>までお迎えに参ります。<ruby>九時<rt>くじ</rt></ruby>の<ruby>電車<rt>でんしゃ</rt></ruby>でいらっしゃる<ruby>場合<rt>ばあい</rt></ruby>は、<ruby>改札<rt>かいさつ</rt></ruby>を出たところでお待ちしております。\n別の<ruby>電車<rt>でんしゃ</rt></ruby>になりましたら、<ruby>前日<rt>ぜんじつ</rt></ruby>までに着く<ruby>時間<rt>じかん</rt></ruby>をお知らせいただけると助かります。<ruby>写真<rt>しゃしん</rt></ruby>の件だけは、<ruby>準備<rt>じゅんび</rt></ruby>のため、<ruby>水曜日<rt>すいようび</rt></ruby>までにお<ruby>返事<rt>へんじ</rt></ruby>をいただけませんか。どうぞよろしくお願いいたします。",
      "questions": [
        {
          "id": "dk50-plus-1",
          "question": "<ruby>先生<rt>せんせい</rt></ruby>が<ruby>水曜日<rt>すいようび</rt></ruby>までに<ruby>返事<rt>へんじ</rt></ruby>をする<ruby>必要<rt>ひつよう</rt></ruby>があるのは、何についてですか。",
          "options": [
            "<ruby>金曜日<rt>きんようび</rt></ruby>に<ruby>会場<rt>かいじょう</rt></ruby>まで歩いて行けるかどうか",
            "<ruby>写真<rt>しゃしん</rt></ruby>のコピーを<ruby>会場<rt>かいじょう</rt></ruby>に飾ってもいいかどうか",
            "<ruby>原本<rt>げんぽん</rt></ruby>を入り口に置く<ruby>時間<rt>じかん</rt></ruby>",
            "<ruby>交流会<rt>こうりゅうかい</rt></ruby>の日にどの<ruby>電車<rt>でんしゃ</rt></ruby>に乗るか"
          ],
          "correctIdx": 1,
          "explanation": "Hạn thứ Tư chỉ dành cho việc xin phép trưng bản sao. Thời hạn báo thay đổi chuyến tàu muộn hơn."
        },
        {
          "id": "dk50-plus-2",
          "question": "<ruby>先生<rt>せんせい</rt></ruby>が<ruby>予定<rt>よてい</rt></ruby>どおり<ruby>九時<rt>くじ</rt></ruby>の<ruby>電車<rt>でんしゃ</rt></ruby>で来る<ruby>場合<rt>ばあい</rt></ruby>、リンさんはどうしますか。",
          "options": [
            "<ruby>北口<rt>きたぐち</rt></ruby>の<ruby>改札<rt>かいさつ</rt></ruby>の外で<ruby>先生<rt>せんせい</rt></ruby>を待ち、車で<ruby>会場<rt>かいじょう</rt></ruby>へ行く",
            "<ruby>南口<rt>みなみぐち</rt></ruby>で<ruby>先生<rt>せんせい</rt></ruby>と会い、歩いて<ruby>会場<rt>かいじょう</rt></ruby>まで<ruby>案内<rt>あんない</rt></ruby>する",
            "<ruby>会場<rt>かいじょう</rt></ruby>の入り口で<ruby>写真<rt>しゃしん</rt></ruby>を持って<ruby>先生<rt>せんせい</rt></ruby>を待つ",
            "車を<ruby>研究室<rt>けんきゅうしつ</rt></ruby>に置いて<ruby>先生<rt>せんせい</rt></ruby>と<ruby>電車<rt>でんしゃ</rt></ruby>で行く"
          ],
          "correctIdx": 0,
          "explanation": "Cửa nam đang thi công nên Linh đề nghị đón ở cửa bắc. Với chuyến chín giờ, Linh sẽ đợi ngoài cổng soát vé rồi chở thầy bằng ô tô."
        },
        {
          "id": "dk50-plus-3",
          "question": "<ruby>先生<rt>せんせい</rt></ruby>のお許しをいただいた<ruby>場合<rt>ばあい</rt></ruby>、<ruby>写真<rt>しゃしん</rt></ruby>の<ruby>原本<rt>げんぽん</rt></ruby>はどうしますか。",
          "options": [
            "<ruby>当日<rt>とうじつ</rt></ruby>まで<ruby>会場<rt>かいじょう</rt></ruby>の入り口に飾っておく",
            "<ruby>来月<rt>らいげつ</rt></ruby>の<ruby>交流会<rt>こうりゅうかい</rt></ruby>のあとで郵便で送る",
            "<ruby>水曜日<rt>すいようび</rt></ruby>までに駅の<ruby>北口<rt>きたぐち</rt></ruby>に持って行く",
            "<ruby>学校<rt>がっこう</rt></ruby>でコピーを取って、<ruby>金曜日<rt>きんようび</rt></ruby>の<ruby>午後<rt>ごご</rt></ruby>に<ruby>研究室<rt>けんきゅうしつ</rt></ruby>へ返しに行く"
          ],
          "correctIdx": 3,
          "explanation": "Nếu được đồng ý, Linh sẽ sao ảnh trong tuần và trực tiếp trả bản gốc tại phòng nghiên cứu vào chiều thứ Sáu."
        },
        {
          "id": "dk50-plus-4",
          "question": "リンさんが駅まで迎えに行くと申し出たのはなぜですか。",
          "options": [
            "<ruby>先生<rt>せんせい</rt></ruby>が初めてこの町にいらっしゃるから",
            "<ruby>先生<rt>せんせい</rt></ruby>に<ruby>写真<rt>しゃしん</rt></ruby>を運んでいただくから",
            "<ruby>南口<rt>みなみぐち</rt></ruby>の<ruby>工事<rt>こうじ</rt></ruby>で歩くと遠回りになるから",
            "<ruby>九時<rt>くじ</rt></ruby>の<ruby>電車<rt>でんしゃ</rt></ruby>がなくなったから"
          ],
          "correctIdx": 2,
          "explanation": "Thầy dự định đi bộ nhưng cửa nam đang thi công, khiến lộ trình dài hơn nên Linh đề nghị đón."
        },
        {
          "id": "dk50-plus-5",
          "question": "<ruby>先生<rt>せんせい</rt></ruby>が<ruby>九時<rt>くじ</rt></ruby>の<ruby>電車<rt>でんしゃ</rt></ruby>に乗らない<ruby>場合<rt>ばあい</rt></ruby>、何をいつまでに知らせますか。",
          "options": [
            "<ruby>交流会<rt>こうりゅうかい</rt></ruby>の<ruby>前日<rt>ぜんじつ</rt></ruby>までに駅に着く<ruby>時間<rt>じかん</rt></ruby>を知らせる",
            "<ruby>金曜日<rt>きんようび</rt></ruby>の<ruby>午後<rt>ごご</rt></ruby>に<ruby>研究室<rt>けんきゅうしつ</rt></ruby>を出る<ruby>時間<rt>じかん</rt></ruby>を知らせる",
            "<ruby>水曜日<rt>すいようび</rt></ruby>までに駅を出る<ruby>時間<rt>じかん</rt></ruby>を知らせる",
            "<ruby>当日<rt>とうじつ</rt></ruby>、<ruby>会場<rt>かいじょう</rt></ruby>に着いてから<ruby>電車<rt>でんしゃ</rt></ruby>の<ruby>番号<rt>ばんごう</rt></ruby>を知らせる"
          ],
          "correctIdx": 0,
          "explanation": "Nếu đổi chuyến thì cần báo giờ tàu đến muộn nhất hôm trước buổi giao lưu. Hạn thứ Tư dành cho việc xin phép trưng ảnh."
        }
      ],
      "translation": "Thưa thầy Yamada, em là Linh, du học sinh phụ trách buổi giao lưu tháng tới. Em cảm ơn thầy đã dành thời gian trả lời câu hỏi của sinh viên hôm trước. Em xin phép trao đổi hai việc liên quan đến khâu chuẩn bị. Chúng em muốn trưng ảnh phố xưa mượn của thầy ở lối vào hội trường. Vì ảnh quý nên chúng em có thể trưng bản sao thay cho bản gốc được không ạ? Nếu được thầy đồng ý, em sẽ sao ảnh tại trường trong tuần này rồi đến phòng nghiên cứu trả bản gốc vào chiều thứ Sáu. Việc thứ hai là đón thầy hôm giao lưu. Em nghe thầy nói sẽ đi bộ từ ga, nhưng cửa nam đang thi công nên sẽ phải đi vòng xa. Em sẽ lái xe đến đón thầy ở cửa bắc. Nếu thầy đi chuyến chín giờ, em sẽ chờ ngay ngoài cổng soát vé. Nếu đi chuyến khác, mong thầy báo giờ đến muộn nhất là hôm trước. Riêng việc ảnh, để kịp chuẩn bị, xin thầy trả lời muộn nhất thứ Tư. Em cảm ơn thầy."
    }
  }
];

/**
 * CONTEXTUAL JAPANESE-VIETNAMESE PHRASEBOOK (N5-N4)
 * data/phrasebook_data.js
 * --------------------------------------------------------------------------
 * Từ điển cụm giao tiếp ngữ cảnh chuẩn Nhật - Việt (0ms offline lookup):
 * - Chỉnh sửa các cụm giao tiếp cố định & kính ngữ hay bị dịch máy sai sắc thái
 * - Chống bẫy dịch bắc cầu qua tiếng Anh (False Friends: "học sinh" -> 学生, "ăn cơm", "không có gì"...)
 * - Phục vụ tra cứu song ngữ Nhật <-> Việt <-> Romaji trong Quick Search & Mazii Studio
 */
(function (root) {
  'use strict';

  const PHRASEBOOK_DATA = [
    // 1. Chào hỏi, Xã giao & Kính ngữ công sở
    {
      ja: 'お先に失礼します',
      kana: 'おさきにしつれいします',
      romaji: 'osaki ni shitsurei shimasu',
      vi: 'Tôi xin phép về trước ạ',
      aliasesJa: ['お先に失礼いたします', 'お先に', 'おさきに'],
      aliasesVi: ['xin phép về trước', 'tôi về trước nhé', 'về trước đây'],
      nuance: 'Lịch sự (công sở) • Nói với đồng nghiệp/cấp trên khi tan làm về trước',
      level: 'N4'
    },
    {
      ja: 'お疲れ様です',
      kana: 'おつかれさまです',
      romaji: 'otsukaresama desu',
      vi: 'Anh/chị đã vất vả rồi ạ (Lời chào đồng nghiệp)',
      aliasesJa: ['お疲れ様でした', 'お疲れ様', 'おつかれさまでした'],
      aliasesVi: ['bạn đã vất vả rồi', 'cảm ơn đã vất vả'],
      nuance: 'Xã giao công sở • Dùng khi chào hỏi đồng nghiệp trong ngày hoặc lúc tan làm',
      level: 'N5'
    },
    {
      ja: 'よろしくお願いします',
      kana: 'よろしくおねがいします',
      romaji: 'yoroshiku onegaishimasu',
      vi: 'Rất mong được anh/chị giúp đỡ ạ',
      aliasesJa: ['どうぞよろしくお願いします', 'よろしくお願いいたします', 'よろしくおねがいいたします', 'よろしく'],
      aliasesVi: ['rất mong được giúp đỡ', 'mong được giúp đỡ', 'xin nhờ anh chị', 'rất hân hạnh được làm quen'],
      nuance: 'Lịch sự • Dùng khi tự giới thiệu, bắt đầu công việc hoặc nhờ vả',
      level: 'N5'
    },
    {
      ja: 'お世話になっております',
      kana: 'おせわになっております',
      romaji: 'osewa ni natte orimasu',
      vi: 'Cảm ơn anh/chị đã luôn hỗ trợ chúng tôi ạ',
      aliasesJa: ['お世話になります', 'いつもお世話になっております'],
      aliasesVi: ['cảm ơn đã luôn giúp đỡ'],
      nuance: 'Kính ngữ giao dịch/email • Câu mở đầu chuẩn khi gọi điện hoặc viết email công việc',
      level: 'N4'
    },
    {
      ja: 'どういたしまして',
      kana: 'どういたしまして',
      romaji: 'dou itashimashite',
      vi: 'Không có gì ạ / Đừng khách sáo',
      aliasesJa: ['いえいえ', 'とんでもないです'],
      aliasesVi: ['không có gì', 'không có chi', 'đừng khách sáo'],
      nuance: 'Lịch sự • Đáp lại lời cảm ơn (tránh nhầm với 何もない = không có đồ vật gì)',
      level: 'N5'
    },
    {
      ja: 'おはようございます',
      kana: 'おはようございます',
      romaji: 'ohayou gozaimasu',
      vi: 'Chào buổi sáng ạ',
      aliasesJa: ['おはよう'],
      aliasesVi: ['chào buổi sáng'],
      nuance: 'Lịch sự (thân mật: おはよう) • Dùng vào buổi sáng hoặc lời chào đầu ca làm',
      level: 'N5'
    },
    {
      ja: 'こんにちは',
      kana: 'こんにちは',
      romaji: 'konnichiwa',
      vi: 'Xin chào (buổi trưa / ban ngày)',
      aliasesJa: ['こんにちわ'],
      aliasesVi: ['xin chào', 'chào bạn'],
      nuance: 'Lịch sự thông dụng • Dùng từ khoảng trưa đến chiều tối',
      level: 'N5'
    },
    {
      ja: 'こんばんは',
      kana: 'こんばんは',
      romaji: 'konbanwa',
      vi: 'Chào buổi tối',
      aliasesJa: [],
      aliasesVi: ['chào buổi tối'],
      nuance: 'Lịch sự thông dụng • Dùng từ khi trời tối',
      level: 'N5'
    },
    {
      ja: 'おやすみなさい',
      kana: 'おやすみなさい',
      romaji: 'oyasuminasai',
      vi: 'Chúc ngủ ngon ạ',
      aliasesJa: ['おやすみ'],
      aliasesVi: ['chúc ngủ ngon', 'ngủ ngon nhé'],
      nuance: 'Lịch sự • Dạng thân mật với bạn bè/người nhà là おやすみ',
      level: 'N5'
    },
    {
      ja: '行ってきます',
      kana: 'いってきます',
      romaji: 'ittekimasu',
      vi: 'Con/tôi đi đây ạ (ra khỏi nhà)',
      aliasesJa: ['いってきます', '行ってまいります'],
      aliasesVi: ['tôi đi đây', 'con đi học đây', 'em đi làm đây'],
      nuance: 'Giao tiếp gia đình • Nói khi bước ra khỏi nhà đi học, đi làm',
      level: 'N5'
    },
    {
      ja: '行ってらっしゃい',
      kana: 'いってらっしゃい',
      romaji: 'itterasshai',
      vi: 'Đi cẩn thận nhé / Thượng lộ bình an',
      aliasesJa: ['いってらっしゃい'],
      aliasesVi: ['đi cẩn thận nhé', 'về sớm nhé'],
      nuance: 'Giao tiếp gia đình • Người ở nhà đáp lại lời いってきます',
      level: 'N5'
    },
    {
      ja: 'ただいま',
      kana: 'ただいま',
      romaji: 'tadaima',
      vi: 'Con/tôi đã về rồi ạ',
      aliasesJa: ['ただいま帰りました'],
      aliasesVi: ['tôi về rồi', 'con về rồi ạ'],
      nuance: 'Giao tiếp gia đình • Nói khi vừa bước vào nhà',
      level: 'N5'
    },
    {
      ja: 'おかえりなさい',
      kana: 'おかえりなさい',
      romaji: 'okaerinasai',
      vi: 'Mừng bạn/con đã về nhà',
      aliasesJa: ['おかえり', 'お帰りなさい'],
      aliasesVi: ['mừng bạn đã về', 'mừng về nhà'],
      nuance: 'Giao tiếp gia đình • Người ở nhà đón người vừa về (thân mật: おかえり)',
      level: 'N5'
    },
    {
      ja: 'いただきます',
      kana: 'いただきます',
      romaji: 'itadakimasu',
      vi: 'Xin phép mời cả nhà dùng bữa / Chúc ngon miệng',
      aliasesJa: [],
      aliasesVi: ['xin phép ăn cơm', 'mời cả nhà ăn cơm'],
      nuance: 'Văn hóa ăn uống • Chắp tay nói trước khi bắt đầu bữa ăn để cảm ơn',
      level: 'N5'
    },
    {
      ja: 'ごちそうさまでした',
      kana: 'ごちそうさまでした',
      romaji: 'gochisousama deshita',
      vi: 'Cảm ơn vì bữa ăn rất ngon ạ',
      aliasesJa: ['ご馳走様でした', 'ごちそうさま'],
      aliasesVi: ['cảm ơn vì bữa ăn ngon', 'bữa ăn rất ngon'],
      nuance: 'Văn hóa ăn uống • Nói sau khi ăn xong với người nấu hoặc chủ quán',
      level: 'N5'
    },
    {
      ja: 'お邪魔します',
      kana: 'おじゃまします',
      romaji: 'ojama shimasu',
      vi: 'Xin phép làm phiền ạ (khi bước vào nhà/phòng người khác)',
      aliasesJa: ['おじゃまします', 'お邪魔しました'],
      aliasesVi: ['xin phép làm phiền', 'xin phép vào nhà'],
      nuance: 'Lịch sự • Nói lúc bước vào nhà người khác (lúc ra về nói お邪魔しました)',
      level: 'N5'
    },
    {
      ja: '失礼します',
      kana: 'しつれいします',
      romaji: 'shitsurei shimasu',
      vi: 'Xin lỗi / Xin phép (khi vào phòng, gác máy, rời đi)',
      aliasesJa: ['失礼しました', '失礼いたします'],
      aliasesVi: ['xin phép', 'xin lỗi làm phiền'],
      nuance: 'Lịch sự • Dùng rất phổ biến khi vào phòng họp, ngắt lời hoặc kết thúc cuộc gọi',
      level: 'N5'
    },
    {
      ja: 'かしこまりました',
      kana: 'かしこまりました',
      romaji: 'kashikomarimashita',
      vi: 'Dạ, tôi đã rõ và xin tuân lệnh ạ',
      aliasesJa: ['承知しました', '承知いたしました'],
      aliasesVi: ['tôi đã rõ ạ', 'vâng tôi hiểu rồi ạ'],
      nuance: 'Kính ngữ phục vụ/công sở • Nhân viên hoặc cấp dưới đáp lời khách hàng/sếp',
      level: 'N4'
    },
    {
      ja: '申し訳ありません',
      kana: 'もうしわけありません',
      romaji: 'moushiwake arimasen',
      vi: 'Tôi thành thật xin lỗi ạ',
      aliasesJa: ['申し訳ございません', '大変申し訳ありません'],
      aliasesVi: ['thành thật xin lỗi', 'vô cùng xin lỗi'],
      nuance: 'Kính ngữ xin lỗi trang trọng • Dùng khi mắc lỗi nghiêm trọng hoặc với khách hàng',
      level: 'N4'
    },
    {
      ja: 'すみません',
      kana: 'すみません',
      romaji: 'sumimasen',
      vi: 'Xin lỗi / Làm phiền anh chị một chút / Cảm ơn ạ',
      aliasesJa: ['すみませんでした'],
      aliasesVi: ['tôi xin lỗi', 'làm phiền chút ạ'],
      nuance: 'Đa dụng lịch sự • Vừa dùng để xin lỗi nhẹ, gọi nhân viên, vừa thay lời cảm ơn',
      level: 'N5'
    },
    {
      ja: 'ごめんなさい',
      kana: 'ごめんなさい',
      romaji: 'gomennasai',
      vi: 'Mình xin lỗi nhé / Xin lỗi nha',
      aliasesJa: ['ごめん', 'ごめんね'],
      aliasesVi: ['xin lỗi nhé', 'mình xin lỗi'],
      nuance: 'Thân mật • Dùng với bạn bè, người thân (không dùng với cấp trên/khách hàng)',
      level: 'N5'
    },
    {
      ja: 'お久しぶりです',
      kana: 'おひさしぶりです',
      romaji: 'ohisashiburi desu',
      vi: 'Lâu rồi không gặp ạ!',
      aliasesJa: ['久しぶり', 'ひさしぶり'],
      aliasesVi: ['lâu rồi không gặp', 'lâu lắm rồi mới gặp'],
      nuance: 'Lịch sự (thân mật: 久しぶり) • Dùng khi gặp lại người quen sau thời gian dài',
      level: 'N5'
    },
    {
      ja: 'お元気ですか',
      kana: 'おげんきですか',
      romaji: 'ogenki desu ka',
      vi: 'Dạo này bạn/anh chị có khỏe không ạ?',
      aliasesJa: ['元気ですか'],
      aliasesVi: ['bạn có khỏe không', 'anh chị có khỏe không'],
      nuance: 'Thân thiện • Thường dùng khi lâu ngày không gặp lại',
      level: 'N5'
    },
    {
      ja: 'お大事に',
      kana: 'おだいじに',
      romaji: 'odaiji ni',
      vi: 'Chúc bạn mau khỏe / Hãy giữ gìn sức khỏe nhé',
      aliasesJa: ['お大事になさってください'],
      aliasesVi: ['chúc mau khỏe', 'giữ gìn sức khỏe nhé', 'mau bình phục nhé'],
      nuance: 'Quan tâm • Nói với người đang bị ốm, cảm hoặc bị thương',
      level: 'N5'
    },
    {
      ja: '頑張ってください',
      kana: 'がんばってください',
      romaji: 'ganbatte kudasai',
      vi: 'Hãy cố gắng lên nhé!',
      aliasesJa: ['頑張って', 'がんばって', '頑張ります'],
      aliasesVi: ['cố lên', 'cố gắng lên nhé', 'hãy cố lên'],
      nuance: 'Động viên • Dùng khích lệ trước kỳ thi, công việc (tránh dùng với cấp trên)',
      level: 'N5'
    },
    {
      ja: '気をつけて',
      kana: 'きをつけて',
      romaji: 'ki o tsukete',
      vi: 'Hãy cẩn thận nhé (đi đường bình an)',
      aliasesJa: ['気をつけてください', 'お気をつけて'],
      aliasesVi: ['cẩn thận nhé', 'đi đường cẩn thận'],
      nuance: 'Dặn dò • Thường nói khi tiễn ai đó ra về hoặc đi công tác',
      level: 'N5'
    },
    {
      ja: 'おめでとうございます',
      kana: 'おめでとうございます',
      romaji: 'omedetou gozaimasu',
      vi: 'Xin chúc mừng ạ!',
      aliasesJa: ['おめでとう', 'お誕生日おめでとうございます'],
      aliasesVi: ['chúc mừng', 'xin chúc mừng', 'chúc mừng sinh nhật'],
      nuance: 'Lịch sự (thân mật: おめでとう) • Dùng cho mọi dịp vui: sinh nhật, đỗ đạt, năm mới',
      level: 'N5'
    },
    {
      ja: 'はじめまして',
      kana: 'はじめまして',
      romaji: 'hajimemashite',
      vi: 'Rất hân hạnh được gặp bạn (lần đầu)',
      aliasesJa: ['初めまして'],
      aliasesVi: ['rất vui được làm quen', 'hân hạnh được gặp'],
      nuance: 'Mở đầu giới thiệu bản thân khi gặp ai đó lần đầu tiên',
      level: 'N5'
    },
    {
      ja: 'また会いましょう',
      kana: 'またあいましょう',
      romaji: 'mata aimashou',
      vi: 'Hẹn gặp lại nhé!',
      aliasesJa: ['じゃ、また', 'またね', 'またあした'],
      aliasesVi: ['hẹn gặp lại', 'tạm biệt nhé', 'hẹn gặp lại ngày mai'],
      nuance: 'Lịch sự (thân mật: またね / じゃ、また)',
      level: 'N5'
    },
    {
      ja: 'お先にどうぞ',
      kana: 'おさきにどうぞ',
      romaji: 'osaki ni douzo',
      vi: 'Xin mời anh/chị đi trước ạ',
      aliasesJa: ['どうぞお先に'],
      aliasesVi: ['mời đi trước', 'xin mời trước'],
      nuance: 'Nhường nhịn lịch sự • Khi nhường thang máy, xếp hàng hoặc cửa ra vào',
      level: 'N5'
    },
    {
      ja: 'ちょっと待ってください',
      kana: 'ちょっとまってください',
      romaji: 'chotto matte kudasai',
      vi: 'Xin vui lòng đợi một chút ạ',
      aliasesJa: ['少々お待ちください', 'ちょっと待って'],
      aliasesVi: ['đợi một chút', 'chờ một chút nhé', 'vui lòng đợi một chút'],
      nuance: 'Lịch sự (kính ngữ trang trọng: 少々お待ちください; thân mật: ちょっと待って)',
      level: 'N5'
    },
    {
      ja: 'もう一度お願いします',
      kana: 'もういちどおねがいします',
      romaji: 'mou ichido onegaishimasu',
      vi: 'Làm ơn nói lại một lần nữa ạ',
      aliasesJa: ['すみません、もう一度お願いします'],
      aliasesVi: ['làm ơn nhắc lại', 'nói lại một lần nữa'],
      nuance: 'Giao tiếp hữu ích • Dùng khi chưa nghe rõ câu nói của đối phương',
      level: 'N5'
    },
    {
      ja: 'ゆっくり話してください',
      kana: 'ゆっくりはなしてください',
      romaji: 'yukkuri hanashite kudasai',
      vi: 'Xin hãy nói chậm một chút ạ',
      aliasesJa: ['もう少しゆっくり話してください'],
      aliasesVi: ['hãy nói chậm lại', 'nói chậm hơn một chút'],
      nuance: 'Lịch sự • Nhờ người Nhật giảm tốc độ nói để dễ nghe hiểu',
      level: 'N5'
    },
    {
      ja: 'わかりました',
      kana: 'わかりました',
      romaji: 'wakarimashita',
      vi: 'Tôi đã hiểu rồi ạ',
      aliasesJa: ['分かりました', 'わかった'],
      aliasesVi: ['tôi hiểu rồi', 'hiểu rồi'],
      nuance: 'Lịch sự (thân mật: わかった) • Xác nhận đã nắm được thông tin',
      level: 'N5'
    },
    {
      ja: 'わかりません',
      kana: 'わかりません',
      romaji: 'wakarimasen',
      vi: 'Tôi không hiểu / Tôi không biết ạ',
      aliasesJa: ['分かりません', 'よくわかりません', 'わからない'],
      aliasesVi: ['tôi không hiểu', 'tôi không biết'],
      nuance: 'Lịch sự (thân mật: わからない)',
      level: 'N5'
    },
    {
      ja: '大丈夫です',
      kana: 'だいじょうぶです',
      romaji: 'daijoubu desu',
      vi: 'Không sao đâu ạ / Tôi ổn / Đủ rồi ạ',
      aliasesJa: ['大丈夫', 'だいじょうぶ'],
      aliasesVi: ['không sao đâu', 'tôi ổn', 'ổn rồi'],
      nuance: 'Đa nghĩa theo ngữ cảnh • Có thể dùng trấn an hoặc từ chối khéo',
      level: 'N5'
    },
    {
      ja: 'いいえ、結構です',
      kana: 'いいえ、けっこうです',
      romaji: 'iie, kekkou desu',
      vi: 'Dạ thôi, tôi đủ rồi ạ (Từ chối lịch sự)',
      aliasesJa: ['結構です'],
      aliasesVi: ['thôi đủ rồi', 'không cần đâu ạ'],
      nuance: 'Từ chối lịch sự • Dùng khi từ chối mời đồ ăn, túi nilon hoặc đề nghị',
      level: 'N5'
    },
    {
      ja: 'ありがとうございます',
      kana: 'ありがとうございます',
      romaji: 'arigatou gozaimasu',
      vi: 'Xin chân thành cảm ơn ạ',
      aliasesJa: ['どうもありがとうございます', 'ありがとう', 'ありがとうございました'],
      aliasesVi: ['cảm ơn', 'cảm ơn nhiều', 'cảm ơn rất nhiều'],
      nuance: 'Lịch sự (thân mật: ありがとう; cảm ơn việc đã xong: ありがとうございました)',
      level: 'N5'
    },
    {
      ja: 'どうしましたか',
      kana: 'どうしましたか',
      romaji: 'dou shimashita ka',
      vi: 'Có chuyện gì vậy ạ? / Bạn bị làm sao thế?',
      aliasesJa: ['どうしたの'],
      aliasesVi: ['có chuyện gì vậy', 'bị làm sao thế'],
      nuance: 'Hỏi thăm khi thấy ai đó có vẻ mệt, buồn hoặc gặp sự cố',
      level: 'N5'
    },

    // 2. Bẫy dịch máy (False Friends & Từ ghép Việt-Nhật dễ bị dịch sai qua tiếng Anh)
    {
      ja: '学生',
      kana: 'がくせい',
      romaji: 'gakusei',
      vi: 'Học sinh, sinh viên',
      aliasesJa: [],
      aliasesVi: ['học sinh'],
      nuance: 'Danh từ N5 • Chỉ học sinh/sinh viên nói chung (tránh dịch nhầm sang 瞳 = con ngươi)',
      level: 'N5'
    },
    {
      ja: '大学生',
      kana: 'だいがくせい',
      romaji: 'daigakusei',
      vi: 'Sinh viên đại học',
      aliasesJa: [],
      aliasesVi: ['sinh viên'],
      nuance: 'Danh từ N5 • Chỉ sinh viên bậc đại học',
      level: 'N5'
    },
    {
      ja: 'ご飯を食べる',
      kana: 'ごはんをたべる',
      romaji: 'gohan o taberu',
      vi: 'Ăn cơm / Dùng bữa',
      aliasesJa: ['ご飯を食べます'],
      aliasesVi: ['ăn cơm'],
      nuance: 'Cụm động từ N5 • ご飯 vừa là cơm vừa có nghĩa là bữa ăn',
      level: 'N5'
    },
    {
      ja: 'もうご飯を食べましたか',
      kana: 'もうごはんをたべましたか',
      romaji: 'mou gohan o tabemashita ka',
      vi: 'Bạn đã ăn cơm chưa?',
      aliasesJa: ['もう食べましたか'],
      aliasesVi: ['ăn cơm chưa', 'bạn ăn cơm chưa'],
      nuance: 'Câu hỏi thăm quen thuộc hằng ngày',
      level: 'N5'
    },
    {
      ja: '仕事から帰る',
      kana: 'しごとからかえる',
      romaji: 'shigoto kara kaeru',
      vi: 'Đi làm về / Tan làm về nhà',
      aliasesJa: ['仕事から帰ります'],
      aliasesVi: ['đi làm về', 'tan làm về'],
      nuance: 'Cụm động từ N5 • Dùng 帰る cho hành động trở về nhà/nước',
      level: 'N5'
    },
    {
      ja: 'トイレはどこですか',
      kana: 'といれはどこですか',
      romaji: 'toire wa doko desu ka',
      vi: 'Nhà vệ sinh ở đâu ạ?',
      aliasesJa: ['お手洗いはどこですか'],
      aliasesVi: ['nhà vệ sinh ở đâu', 'phòng vệ sinh ở đâu'],
      nuance: 'Lịch sự (lịch sự hơn nữa dùng お手洗い = otearai)',
      level: 'N5'
    },
    {
      ja: '心配しないでください',
      kana: 'しんぱいしないでください',
      romaji: 'shinpai shinaide kudasai',
      vi: 'Xin đừng lo lắng nhé',
      aliasesJa: ['心配しないで'],
      aliasesVi: ['đừng lo lắng', 'đừng lo nhé'],
      nuance: 'Trấn an lịch sự (thân mật: 心配しないで)',
      level: 'N5'
    },
    {
      ja: 'そんなことをしないでください',
      kana: 'そんなことをしないでください',
      romaji: 'sonna koto o shinaide kudasai',
      vi: 'Xin đừng làm như thế',
      aliasesJa: ['そんなことしないで'],
      aliasesVi: ['đừng làm thế', 'đừng làm như vậy'],
      nuance: 'Nhắc nhở lịch sự • Tránh hành động không nên làm',
      level: 'N5'
    },
    {
      ja: '今日はいい天気ですね',
      kana: 'きょうはいいてんきですね',
      romaji: 'kyou wa ii tenki desu ne',
      vi: 'Hôm nay trời đẹp quá nhỉ!',
      aliasesJa: ['今日はとてもいい天気ですね'],
      aliasesVi: ['hôm nay trời đẹp quá', 'hôm nay thời tiết đẹp quá'],
      nuance: 'Bắt chuyện xã giao tự nhiên kiểu Nhật (trợ từ ね tìm sự đồng cảm)',
      level: 'N5'
    },
    {
      ja: 'どうぞ召し上がれ',
      kana: 'どうぞめしあがれ',
      romaji: 'douzo meshiagare',
      vi: 'Chúc bạn ăn ngon miệng / Xin mời dùng bữa ạ',
      aliasesJa: ['どうぞ召し上がってください'],
      aliasesVi: ['chúc ngon miệng', 'chúc ăn ngon miệng'],
      nuance: 'Kính ngữ ăn uống • Chủ nhà/người mời nói với khách trước khi ăn',
      level: 'N4'
    },
    {
      ja: 'お会いできて嬉しいです',
      kana: 'おあいできてうれしいです',
      romaji: 'oai dekite ureshii desu',
      vi: 'Rất vui được gặp bạn ạ',
      aliasesJa: ['会えて嬉しいです'],
      aliasesVi: ['rất vui được gặp bạn', 'vui được gặp bạn'],
      nuance: 'Lịch sự ấm áp • Dùng khi gặp trực tiếp',
      level: 'N4'
    },
    {
      ja: '私はベトナム人です',
      kana: 'わたしはべとなむじんです',
      romaji: 'watashi wa betonamujin desu',
      vi: 'Tôi là người Việt Nam',
      aliasesJa: [],
      aliasesVi: ['tôi là người việt nam'],
      nuance: 'Mẫu câu giới thiệu quốc tịch (Minna Bài 1)',
      level: 'N5'
    },
    {
      ja: '私は学生です',
      kana: 'わたしはがくせいです',
      romaji: 'watashi wa gakusei desu',
      vi: 'Tôi là học sinh / sinh viên',
      aliasesJa: [],
      aliasesVi: ['tôi là học sinh'],
      nuance: 'Mẫu câu giới thiệu nghề nghiệp (Minna Bài 1)',
      level: 'N5'
    },
    {
      ja: '私は大学生です',
      kana: 'わたしはだいがくせいです',
      romaji: 'watashi wa daigakusei desu',
      vi: 'Tôi là sinh viên đại học',
      aliasesJa: [],
      aliasesVi: ['tôi là sinh viên'],
      nuance: 'Mẫu câu giới thiệu nghề nghiệp (Minna Bài 1)',
      level: 'N5'
    },
    {
      ja: '日本語が好きです',
      kana: 'にほんごがすきです',
      romaji: 'nihongo ga suki desu',
      vi: 'Tôi thích tiếng Nhật',
      aliasesJa: [],
      aliasesVi: ['tôi thích tiếng nhật'],
      nuance: 'Chú ý dùng trợ từ が trước 好き (Minna Bài 9)',
      level: 'N5'
    },

    // 3. Giao tiếp Đời sống, Hỏi đường, Mua sắm, Nhà hàng & Du lịch
    {
      ja: '今何時ですか',
      kana: 'いまなんじですか',
      romaji: 'ima nanji desu ka',
      vi: 'Bây giờ là mấy giờ rồi ạ?',
      aliasesJa: ['何時ですか'],
      aliasesVi: ['bây giờ là mấy giờ', 'mấy giờ rồi'],
      nuance: 'Câu hỏi thời gian cơ bản (Minna Bài 4)',
      level: 'N5'
    },
    {
      ja: 'いくらですか',
      kana: 'いくらですか',
      romaji: 'ikura desu ka',
      vi: 'Cái này bao nhiêu tiền ạ?',
      aliasesJa: ['これはいくらですか'],
      aliasesVi: ['bao nhiêu tiền', 'cái này bao nhiêu tiền'],
      nuance: 'Mua sắm cơ bản (Minna Bài 3)',
      level: 'N5'
    },
    {
      ja: 'これをください',
      kana: 'これをください',
      romaji: 'kore o kudasai',
      vi: 'Cho tôi lấy cái này ạ',
      aliasesJa: ['それをお願いします'],
      aliasesVi: ['cho tôi cái này', 'lấy cho tôi cái này'],
      nuance: 'Mua sắm / Gọi món lịch sự',
      level: 'N5'
    },
    {
      ja: '見せてください',
      kana: 'みせてください',
      romaji: 'misete kudasai',
      vi: 'Làm ơn cho tôi xem thử với ạ',
      aliasesJa: ['これを見せてください'],
      aliasesVi: ['cho tôi xem', 'làm ơn cho xem'],
      nuance: 'Mua sắm • Yêu cầu lịch sự khi muốn xem món đồ',
      level: 'N5'
    },
    {
      ja: 'お会計お願いします',
      kana: 'おかいけいおねがいします',
      romaji: 'okaikei onegaishimasu',
      vi: 'Làm ơn tính tiền giúp tôi ạ',
      aliasesJa: ['お勘定お願いします', 'チェックお願いします'],
      aliasesVi: ['tính tiền giúp tôi', 'cho tôi thanh toán', 'tính tiền'],
      nuance: 'Nhà hàng • Câu chuẩn khi muốn thanh toán tại Nhật',
      level: 'N4'
    },
    {
      ja: 'メニューをください',
      kana: 'めにゅーをください',
      romaji: 'menyuu o kudasai',
      vi: 'Làm ơn cho tôi xin thực đơn ạ',
      aliasesJa: ['メニューをお願いします'],
      aliasesVi: ['cho xin thực đơn', 'cho tôi xem menu'],
      nuance: 'Nhà hàng • Lịch sự khi gọi phục vụ',
      level: 'N5'
    },
    {
      ja: 'お水をください',
      kana: 'おみずをください',
      romaji: 'omizu o kudasai',
      vi: 'Làm ơn cho tôi xin một ly nước lọc ạ',
      aliasesJa: ['お水をお願いします'],
      aliasesVi: ['cho tôi xin nước lọc', 'cho xin nước uống'],
      nuance: 'Nhà hàng • Tại Nhật nước lọc thường được phục vụ miễn phí',
      level: 'N5'
    },
    {
      ja: 'とてもおいしいです',
      kana: 'とてもおいしいです',
      romaji: 'totemo oishii desu',
      vi: 'Rất là ngon ạ!',
      aliasesJa: ['おいしいですね', 'すごくおいしい'],
      aliasesVi: ['ngon quá', 'rất ngon'],
      nuance: 'Khen món ăn tự nhiên',
      level: 'N5'
    },
    {
      ja: '駅はどこですか',
      kana: 'えきはどこですか',
      romaji: 'eki wa doko desu ka',
      vi: 'Nhà ga ở đâu vậy ạ?',
      aliasesJa: ['すみません、駅はどこですか'],
      aliasesVi: ['nhà ga ở đâu', 'ga tàu ở đâu'],
      nuance: 'Hỏi đường • Nên thêm すみません ở đầu câu để lịch sự',
      level: 'N5'
    },
    {
      ja: 'どう行きますか',
      kana: 'どういきますか',
      romaji: 'dou ikimasu ka',
      vi: 'Đi đến đó bằng cách nào ạ?',
      aliasesJa: ['どうやって行きますか'],
      aliasesVi: ['đi như thế nào', 'làm sao để đi đến đó'],
      nuance: 'Hỏi phương tiện hoặc đường đi',
      level: 'N5'
    },
    {
      ja: 'まっすぐ行ってください',
      kana: 'まっすぐいってください',
      romaji: 'massugu itte kudasai',
      vi: 'Xin hãy đi thẳng ạ',
      aliasesJa: [],
      aliasesVi: ['hãy đi thẳng', 'đi thẳng'],
      nuance: 'Chỉ đường cơ bản',
      level: 'N5'
    },
    {
      ja: '右に曲がってください',
      kana: 'みぎにまがってください',
      romaji: 'migi ni magatte kudasai',
      vi: 'Xin hãy rẽ phải ạ',
      aliasesJa: [],
      aliasesVi: ['rẽ phải', 'quẹo phải'],
      nuance: 'Chỉ đường cơ bản',
      level: 'N5'
    },
    {
      ja: '左に曲がってください',
      kana: 'ひだりにまがってください',
      romaji: 'hidari ni magatte kudasai',
      vi: 'Xin hãy rẽ trái ạ',
      aliasesJa: [],
      aliasesVi: ['rẽ trái', 'quẹo trái'],
      nuance: 'Chỉ đường cơ bản',
      level: 'N5'
    },
    {
      ja: '手伝っていただけますか',
      kana: 'てつだっていただけますか',
      romaji: 'tetsudatte itadakemasu ka',
      vi: 'Anh/chị có thể giúp tôi một tay được không ạ?',
      aliasesJa: ['手伝ってください', '助けてください'],
      aliasesVi: ['giúp tôi với', 'bạn giúp tôi được không'],
      nuance: 'Kính ngữ nhờ vả lịch sự (thân mật hơn dùng 手伝ってください)',
      level: 'N4'
    },
    {
      ja: '写真を撮ってもいいですか',
      kana: 'しゃしんをとってもいいですか',
      romaji: 'shashin o totte mo ii desu ka',
      vi: 'Tôi chụp ảnh ở đây có được không ạ?',
      aliasesJa: ['写真撮ってもいいですか'],
      aliasesVi: ['chụp ảnh được không', 'tôi chụp hình được không'],
      nuance: 'Xin phép lịch sự với mẫu 〜てもいいですか (Minna Bài 15)',
      level: 'N5'
    },
    {
      ja: 'ここに座ってもいいですか',
      kana: 'ここにすわってもいいですか',
      romaji: 'koko ni suwatte mo ii desu ka',
      vi: 'Tôi ngồi ở đây có được không ạ?',
      aliasesJa: [],
      aliasesVi: ['tôi ngồi đây được không', 'ngồi đây được không'],
      nuance: 'Xin phép ngồi khi đi tàu, quán ăn',
      level: 'N5'
    },
    {
      ja: '日本語がわかりません',
      kana: 'にほんごがわかりません',
      romaji: 'nihongo ga wakarimasen',
      vi: 'Tôi không hiểu tiếng Nhật ạ',
      aliasesJa: ['日本語があまりわかりません'],
      aliasesVi: ['tôi không biết tiếng nhật', 'không hiểu tiếng nhật'],
      nuance: 'Hữu ích khi mới học tiếng Nhật hoặc đi du lịch',
      level: 'N5'
    },
    {
      ja: '日本語が少し話せます',
      kana: 'にほんごがすこしはなせます',
      romaji: 'nihongo ga sukoshi hanasemasu',
      vi: 'Tôi có thể nói một chút tiếng Nhật',
      aliasesJa: ['日本語が少しわかります'],
      aliasesVi: ['tôi nói được một chút tiếng nhật'],
      nuance: 'Khiêm tốn khi giao tiếp bằng tiếng Nhật',
      level: 'N4'
    },
    {
      ja: 'これは日本語で何と言いますか',
      kana: 'これはにほんごでなんといいますか',
      romaji: 'kore wa nihongo de nan to iimasu ka',
      vi: 'Cái này trong tiếng Nhật gọi là gì ạ?',
      aliasesJa: ['日本語で何ですか'],
      aliasesVi: ['tiếng nhật gọi là gì', 'cái này tiếng nhật nói sao'],
      nuance: 'Câu hỏi vàng giúp mở rộng vốn từ khi nói chuyện với người Nhật',
      level: 'N5'
    },
    {
      ja: 'どういう意味ですか',
      kana: 'どういういみですか',
      romaji: 'dou iu imi desu ka',
      vi: 'Câu/từ đó có nghĩa là gì ạ?',
      aliasesJa: ['何の意味ですか'],
      aliasesVi: ['nghĩa là gì', 'có nghĩa là gì'],
      nuance: 'Hỏi giải thích ý nghĩa từ vựng hoặc tình huống',
      level: 'N4'
    },
    {
      ja: 'お名前は何ですか',
      kana: 'おなまえはなんですか',
      romaji: 'onamae wa nan desu ka',
      vi: 'Xin hỏi tên anh/chị là gì ạ?',
      aliasesJa: ['失礼ですが、お名前は'],
      aliasesVi: ['tên bạn là gì', 'anh chị tên là gì'],
      nuance: 'Lịch sự (thêm お trước 名前 để tôn trọng người nghe)',
      level: 'N5'
    },
    {
      ja: 'おいくつですか',
      kana: 'おいくつですか',
      romaji: 'oikutsu desu ka',
      vi: 'Anh/chị bao nhiêu tuổi rồi ạ?',
      aliasesJa: ['何歳ですか'],
      aliasesVi: ['bạn bao nhiêu tuổi', 'mấy tuổi rồi'],
      nuance: 'Hỏi tuổi lịch sự (dạng thông thường là 何歳ですか)',
      level: 'N5'
    },
    {
      ja: 'どこから来ましたか',
      kana: 'どこからきましたか',
      romaji: 'doko kara kimashita ka',
      vi: 'Bạn đến từ đâu vậy?',
      aliasesJa: ['お国はどちらですか'],
      aliasesVi: ['bạn đến từ đâu', 'quê bạn ở đâu'],
      nuance: 'Lịch sự hơn dùng お国はどちらですか (Quý quốc/quê ở đâu ạ?)',
      level: 'N5'
    },
    {
      ja: '趣味は何ですか',
      kana: 'しゅみはなんですか',
      romaji: 'shumi wa nan desu ka',
      vi: 'Sở thích của bạn là gì?',
      aliasesJa: [],
      aliasesVi: ['sở thích của bạn là gì', 'bạn thích làm gì'],
      nuance: 'Câu hỏi làm quen (Minna Bài 18)',
      level: 'N5'
    },
    {
      ja: '電話番号を教えてください',
      kana: 'でんわばんごうをおしえてください',
      romaji: 'denwa bangou o oshiete kudasai',
      vi: 'Cho tôi xin số điện thoại của bạn được không?',
      aliasesJa: ['連絡先を教えてください'],
      aliasesVi: ['cho xin số điện thoại', 'cho tôi số điện thoại'],
      nuance: 'Xin thông tin liên lạc lịch sự',
      level: 'N5'
    },
    {
      ja: 'お腹がすきました',
      kana: 'おなかがすきました',
      romaji: 'onaka ga sukimashita',
      vi: 'Tôi đói bụng rồi',
      aliasesJa: ['お腹すいた'],
      aliasesVi: ['đói bụng rồi', 'tôi đói quá'],
      nuance: 'Thường ngày (thân mật: お腹すいた)',
      level: 'N5'
    },
    {
      ja: 'のどが渇きました',
      kana: 'のかかわきました',
      romaji: 'nodo ga kawakimashita',
      vi: 'Tôi khát nước rồi',
      aliasesJa: ['喉が渇いた'],
      aliasesVi: ['khát nước quá', 'tôi khát nước'],
      nuance: 'Thường ngày (Minna Bài 13/từ vựng mở rộng)',
      level: 'N5'
    },
    {
      ja: '頭が痛いです',
      kana: 'あたまがいたいです',
      romaji: 'atama ga itai desu',
      vi: 'Tôi bị đau đầu',
      aliasesJa: [],
      aliasesVi: ['tôi bị đau đầu', 'đau đầu quá'],
      nuance: 'Mô tả triệu chứng sức khỏe (Minna Bài 9/17)',
      level: 'N5'
    },
    {
      ja: '風邪を引きました',
      kana: 'かぜをひきました',
      romaji: 'kaze o hikimashita',
      vi: 'Tôi bị cảm rồi',
      aliasesJa: ['風邪ひいた'],
      aliasesVi: ['tôi bị cảm', 'bị cảm lạnh rồi'],
      nuance: 'Dùng động từ 引く (hiku) với 風邪 (cảm cúm)',
      level: 'N5'
    },
    {
      ja: '具合が悪いです',
      kana: 'ぐあいがわるいです',
      romaji: 'guai ga warui desu',
      vi: 'Tôi thấy trong người không được khỏe',
      aliasesJa: ['体調が悪いです'],
      aliasesVi: ['tôi không khỏe', 'trong người không khỏe'],
      nuance: 'Lịch sự • Dùng khi xin nghỉ ốm hoặc báo tình trạng sức khỏe',
      level: 'N4'
    },
    {
      ja: '雨が降っています',
      kana: 'あめがふっています',
      romaji: 'ame ga futte imasu',
      vi: 'Trời đang mưa',
      aliasesJa: [],
      aliasesVi: ['trời đang mưa'],
      nuance: 'Hiện tại tiếp diễn tự nhiên (Minna Bài 14)',
      level: 'N5'
    },
    {
      ja: '今日はとても暑いです',
      kana: 'きょうはとてもあついです',
      romaji: 'kyou wa totemo atsui desu',
      vi: 'Hôm nay trời nóng quá',
      aliasesJa: ['暑いですね'],
      aliasesVi: ['hôm nay nóng quá', 'trời nóng quá'],
      nuance: 'Tính từ 暑い dùng cho thời tiết (còn đồ vật nóng dùng 熱い)',
      level: 'N5'
    },
    {
      ja: '今日はとても寒いです',
      kana: 'きょうはとてもさむいです',
      romaji: 'kyou wa totemo samui desu',
      vi: 'Hôm nay trời lạnh quá',
      aliasesJa: ['寒いですね'],
      aliasesVi: ['hôm nay lạnh quá', 'trời lạnh quá'],
      nuance: 'Tính từ 寒い dùng cho thời tiết (đồ vật lạnh dùng 冷たい)',
      level: 'N5'
    },
    {
      ja: 'お待たせしました',
      kana: 'おまたせしました',
      romaji: 'omatase shimashita',
      vi: 'Xin lỗi đã để anh/chị phải đợi lâu ạ',
      aliasesJa: ['お待たせいたしました'],
      aliasesVi: ['xin lỗi đã để đợi lâu', 'để bạn đợi lâu rồi'],
      nuance: 'Lịch sự • Dùng khi đến muộn cuộc hẹn hoặc mang món/tài liệu ra cho khách',
      level: 'N4'
    },
    {
      ja: '遅れてすみません',
      kana: 'おくれてすみません',
      romaji: 'okurete sumimasen',
      vi: 'Xin lỗi vì tôi đến muộn ạ',
      aliasesJa: ['遅くなってすみません'],
      aliasesVi: ['xin lỗi vì đến muộn', 'xin lỗi tôi tới trễ'],
      nuance: 'Xin lỗi khi trễ hẹn hoặc trễ giờ làm',
      level: 'N4'
    },
    {
      ja: '問題ありません',
      kana: 'もんだいありません',
      romaji: 'mondai arimasen',
      vi: 'Không có vấn đề gì đâu ạ',
      aliasesJa: ['大丈夫、問題ありません'],
      aliasesVi: ['không có vấn đề gì', 'không vấn đề gì'],
      nuance: 'Công sở / Kỹ thuật • Xác nhận mọi thứ đều ổn',
      level: 'N4'
    },
    {
      ja: '気をつけて帰ってください',
      kana: 'きをつけてかえってください',
      romaji: 'ki o tsukete kaette kudasai',
      vi: 'Anh/chị về cẩn thận nhé ạ',
      aliasesJa: [],
      aliasesVi: ['về cẩn thận nhé', 'về nhà an toàn nhé'],
      nuance: 'Tiễn khách hoặc đồng nghiệp ra về',
      level: 'N5'
    },
    {
      ja: 'いつでもいいですよ',
      kana: 'いつでもいいですよ',
      romaji: 'itsu demo ii desu yo',
      vi: 'Lúc nào cũng được ạ',
      aliasesJa: ['いつでも大丈夫です'],
      aliasesVi: ['lúc nào cũng được', 'khi nào cũng được'],
      nuance: 'Thân thiện • Khi hẹn lịch mà bạn linh hoạt thời gian',
      level: 'N4'
    },
    {
      ja: 'お任せします',
      kana: 'おまかせします',
      romaji: 'omakase shimasu',
      vi: 'Tôi xin giao phó / tùy anh chị quyết định ạ',
      aliasesJa: ['おまかせします'],
      aliasesVi: ['tùy bạn quyết định', 'giao cho bạn đấy'],
      nuance: 'Lịch sự • Tin tưởng để đối phương chọn (món ăn, phương án...)',
      level: 'N4'
    },
    {
      ja: '本当に助かりました',
      kana: 'ほんとうにたすかりました',
      romaji: 'hontou ni tasukarimashita',
      vi: 'Thật sự nhờ bạn giúp đỡ rất nhiều / Cứu tinh của tôi đây rồi',
      aliasesJa: ['助かりました'],
      aliasesVi: ['cảm ơn đã giúp đỡ', 'nhờ bạn giúp nhiều quá'],
      nuance: 'Biết ơn chân thành • Tự nhiên hơn ありがとう khi được giải quyết khó khăn',
      level: 'N4'
    },
    {
      ja: 'お気遣いありがとうございます',
      kana: 'おきづかいありがとうございます',
      romaji: 'okizukai arigatou gozaimasu',
      vi: 'Cảm ơn anh/chị đã quan tâm chu đáo ạ',
      aliasesJa: [],
      aliasesVi: ['cảm ơn đã quan tâm'],
      nuance: 'Kính ngữ • Khi nhận được sự hỏi thăm hoặc quà nhỏ từ người khác',
      level: 'N4'
    },
    {
      ja: 'ご迷惑をおかけしました',
      kana: 'ごめいわくをおかけしました',
      romaji: 'gomeiwaku o okake shimashita',
      vi: 'Thành thật xin lỗi vì đã gây phiền phức cho anh/chị ạ',
      aliasesJa: ['ご迷惑をおかけして申し訳ありません'],
      aliasesVi: ['xin lỗi vì đã làm phiền', 'xin lỗi vì gây phiền phức'],
      nuance: 'Kính ngữ công sở • Rất hay dùng trong văn hóa xin lỗi Nhật Bản',
      level: 'N4'
    },
    {
      ja: '確認します',
      kana: 'かくにんします',
      romaji: 'kakunin shimasu',
      vi: 'Để tôi kiểm tra/xác nhận lại ạ',
      aliasesJa: ['確認いたします', '確認してみます'],
      aliasesVi: ['để tôi kiểm tra lại', 'tôi sẽ xác nhận lại'],
      nuance: 'Công sở • Nói khi cần kiểm tra lại thông tin trước khi trả lời',
      level: 'N4'
    },
    {
      ja: 'すぐ戻ります',
      kana: 'すぐもどります',
      romaji: 'sugu modorimasu',
      vi: 'Tôi sẽ quay lại ngay ạ',
      aliasesJa: ['すぐ帰ります'],
      aliasesVi: ['tôi quay lại ngay', 'đợi chút tôi về ngay'],
      nuance: 'Lịch sự • Khi tạm rời chỗ ngồi hoặc ra ngoài chốc lát',
      level: 'N4'
    },
    {
      ja: '無理しないでください',
      kana: 'むりしないでください',
      romaji: 'muri shinaide kudasai',
      vi: 'Đừng cố quá sức nhé ạ',
      aliasesJa: ['無理しないで'],
      aliasesVi: ['đừng cố quá sức', 'đừng ép bản thân quá'],
      nuance: 'Quan tâm • Khuyên người khác nghỉ ngơi, không làm quá sức',
      level: 'N4'
    },
    {
      ja: '日本へ行きたいです',
      kana: 'にほんへいきたいです',
      romaji: 'nihon e ikitai desu',
      vi: 'Tôi muốn đi Nhật Bản',
      aliasesJa: [],
      aliasesVi: ['tôi muốn đi nhật', 'muốn đi nhật bản'],
      nuance: 'Mẫu mong muốn 〜たいです (Minna Bài 13)',
      level: 'N5'
    },
    {
      ja: '日本へ行ったことがあります',
      kana: 'にほんへいったことがあります',
      romaji: 'nihon e itta koto ga arimasu',
      vi: 'Tôi đã từng đi Nhật Bản rồi',
      aliasesJa: [],
      aliasesVi: ['tôi đã từng đi nhật'],
      nuance: 'Mẫu kinh nghiệm 〜たことがあります (Minna Bài 19)',
      level: 'N5'
    },
    {
      ja: '毎日日本語を勉強しています',
      kana: 'まいにちにほんごをべんきょうしています',
      romaji: 'mainichi nihongo o benkyou shite imasu',
      vi: 'Hằng ngày tôi đều đang học tiếng Nhật',
      aliasesJa: [],
      aliasesVi: ['mỗi ngày tôi đều học tiếng nhật'],
      nuance: 'Thói quen kéo dài dùng 〜ています (Minna Bài 15)',
      level: 'N5'
    },
    {
      ja: '英語が話せますか',
      kana: 'えいごがはなせますか',
      romaji: 'eigo ga hanasemasu ka',
      vi: 'Bạn có nói được tiếng Anh không?',
      aliasesJa: [],
      aliasesVi: ['bạn nói được tiếng anh không', 'có biết nói tiếng anh không'],
      nuance: 'Thể khả năng (Minna Bài 27)',
      level: 'N4'
    },
    {
      ja: 'カードで払えますか',
      kana: 'かーどではらえますか',
      romaji: 'kaado de haraemasu ka',
      vi: 'Tôi có thể thanh toán bằng thẻ được không ạ?',
      aliasesJa: ['クレジットカードは使えますか'],
      aliasesVi: ['thanh toán bằng thẻ được không', 'trả bằng thẻ được không'],
      nuance: 'Mua sắm / Nhà hàng • Rất thực tế khi đi Nhật',
      level: 'N4'
    },
    {
      ja: '袋はいりません',
      kana: 'ふくろはいりません',
      romaji: 'fukuro wa irimasen',
      vi: 'Tôi không cần túi đựng đâu ạ',
      aliasesJa: ['レジ袋はいりません'],
      aliasesVi: ['không cần túi đâu', 'tôi không lấy túi'],
      nuance: 'Cửa hàng tiện lợi / Siêu thị • Dùng khi thu ngân hỏi có lấy túi không',
      level: 'N4'
    },
    {
      ja: '温めますか',
      kana: 'あたためますか',
      romaji: 'atatamemasu ka',
      vi: 'Quý khách có muốn hâm nóng (đồ ăn) không ạ?',
      aliasesJa: ['お弁当温めますか'],
      aliasesVi: ['có hâm nóng không'],
      nuance: 'Cửa hàng tiện lợi (Combini) • Nhân viên thường hỏi khi mua cơm hộp (đáp: はい、お願いします / いいえ、大丈夫です)',
      level: 'N4'
    },
    {
      ja: 'おすすめは何ですか',
      kana: 'おすすめはなんですか',
      romaji: 'osusume wa nan desu ka',
      vi: 'Món đặc sản / gợi ý ở đây là gì ạ?',
      aliasesJa: ['おすすめを教えてください'],
      aliasesVi: ['món nào ngon nhất', 'gợi ý món nào'],
      nuance: 'Nhà hàng • Hỏi nhân viên món được ưa chuộng nhất',
      level: 'N4'
    },
    {
      ja: '辛くしないでください',
      kana: 'からくしないでください',
      romaji: 'karaku shinaide kudasai',
      vi: 'Làm ơn đừng cho cay nhé ạ',
      aliasesJa: ['辛くないのをお願いします'],
      aliasesVi: ['đừng làm cay', 'không cay nhé'],
      nuance: 'Đặt món ăn • Đổi tính từ い (辛い -> 辛くしないで)',
      level: 'N4'
    },
    {
      ja: 'お先に帰ります',
      kana: 'おさきにかえります',
      romaji: 'osaki ni kaerimasu',
      vi: 'Tôi xin phép về trước ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Thân mật hơn một chút so với お先に失礼します',
      level: 'N5'
    },
    {
      ja: 'また連絡します',
      kana: 'またれんらくします',
      romaji: 'mata renraku shimasu',
      vi: 'Tôi sẽ liên lạc lại sau nhé',
      aliasesJa: ['後で連絡します'],
      aliasesVi: ['sẽ liên lạc lại sau', 'nhắn lại sau nhé'],
      nuance: 'Kết thúc cuộc trò chuyện hoặc hẹn trao đổi lại',
      level: 'N4'
    },
    {
      ja: '今忙しいですか',
      kana: 'いまいそがしいですか',
      romaji: 'ima isogashii desu ka',
      vi: 'Bây giờ bạn có đang bận không?',
      aliasesJa: ['今お時間よろしいですか'],
      aliasesVi: ['bây giờ bạn có bận không', 'có rảnh không'],
      nuance: 'Hỏi trước khi nhờ (trong công việc nên dùng: 今お時間よろしいですか)',
      level: 'N5'
    },
    {
      ja: 'ちょっと用事があります',
      kana: 'ちょっとようじがあります',
      romaji: 'chotto youji ga arimasu',
      vi: 'Tôi có chút việc bận rồi ạ',
      aliasesJa: ['用事があって'],
      aliasesVi: ['tôi có việc bận', 'có chút việc bận'],
      nuance: 'Từ chối khéo lời rủ đi chơi (Minna Bài 9)',
      level: 'N5'
    },
    {
      ja: '残念ですが行けません',
      kana: 'ざんねんですがいけません',
      romaji: 'zannen desu ga ikemasen',
      vi: 'Tiếc quá nhưng tôi không thể đi được rồi',
      aliasesJa: ['すみません、ちょっと行けません'],
      aliasesVi: ['tiếc quá không đi được', 'tôi không đi được'],
      nuance: 'Từ chối lịch sự khi không tham gia được',
      level: 'N4'
    },
    {
      ja: 'どう思いますか',
      kana: 'どうおもいますか',
      romaji: 'dou omoimasu ka',
      vi: 'Bạn nghĩ sao về điều này?',
      aliasesJa: [],
      aliasesVi: ['bạn nghĩ sao', 'bạn thấy thế nào'],
      nuance: 'Hỏi ý kiến (Minna Bài 21)',
      level: 'N5'
    },
    {
      ja: 'いい考えですね',
      kana: 'いいかんがえですね',
      romaji: 'ii kangae desu ne',
      vi: 'Ý kiến hay đấy nhỉ!',
      aliasesJa: ['いいですね'],
      aliasesVi: ['ý kiến hay đấy', 'nghe hay đấy'],
      nuance: 'Tán thành ý tưởng của người khác',
      level: 'N4'
    },
    {
      ja: 'もちろんいいですよ',
      kana: 'もちろんいいですよ',
      romaji: 'mochiron ii desu yo',
      vi: 'Tất nhiên là được rồi ạ!',
      aliasesJa: ['もちろんです'],
      aliasesVi: ['tất nhiên rồi', 'đương nhiên là được'],
      nuance: 'Đồng ý nhiệt tình',
      level: 'N5'
    },
    {
      ja: 'お誕生日おめでとうございます',
      kana: 'おたんじょうびおめでとうございます',
      romaji: 'otanjoubi omedetou gozaimasu',
      vi: 'Chúc mừng sinh nhật bạn ạ!',
      aliasesJa: ['誕生日おめでとう'],
      aliasesVi: ['chúc mừng sinh nhật'],
      nuance: 'Lịch sự (thân mật với bạn bè: 誕生日おめでとう)',
      level: 'N5'
    },
    {
      ja: 'あけましておめでとうございます',
      kana: 'あけましておめでとうございます',
      romaji: 'akemashite omedetou gozaimasu',
      vi: 'Chúc mừng năm mới ạ!',
      aliasesJa: ['明けましておめでとうございます'],
      aliasesVi: ['chúc mừng năm mới'],
      nuance: 'Lời chúc Tết truyền thống từ mùng 1 đầu năm mới',
      level: 'N4'
    },
    {
      ja: 'よいお年を',
      kana: 'よいおとしを',
      romaji: 'yoi otoshi o',
      vi: 'Chúc bạn đón năm mới vui vẻ/an lành nhé',
      aliasesJa: ['良いお年をお迎えください'],
      aliasesVi: ['chúc đón năm mới vui vẻ'],
      nuance: 'Nói vào những ngày cuối năm cũ trước Giao thừa',
      level: 'N4'
    },
    {
      ja: 'お気になさらず',
      kana: 'おきになさらず',
      romaji: 'oki ni nasarazu',
      vi: 'Đừng bận tâm nhé / Không sao đâu ạ',
      aliasesJa: ['気にしないでください', '気にしないで'],
      aliasesVi: ['đừng bận tâm', 'đừng để bụng'],
      nuance: 'Lịch sự • Đáp lại khi người khác xin lỗi mình',
      level: 'N4'
    },
    {
      ja: '本当ですか',
      kana: 'ほんとうですか',
      romaji: 'hontou desu ka',
      vi: 'Thật vậy sao ạ?',
      aliasesJa: ['本当', 'ほんと', 'マジですか'],
      aliasesVi: ['thật không', 'thật vậy sao', 'có thật không'],
      nuance: 'Bày tỏ sự ngạc nhiên (thân mật: 本当に？)',
      level: 'N5'
    },
    {
      ja: 'すごいですね',
      kana: 'すごいですね',
      romaji: 'sugoi desu ne',
      vi: 'Tuyệt vời quá nhỉ / Giỏi quá!',
      aliasesJa: ['すごい'],
      aliasesVi: ['tuyệt quá', 'giỏi quá'],
      nuance: 'Khen ngợi thành tích hoặc điều ấn tượng',
      level: 'N5'
    },
    {
      ja: 'なるほど',
      kana: 'なるほど',
      romaji: 'naruhodo',
      vi: 'À, ra là vậy!',
      aliasesJa: ['なるほどですね', 'そういうことですか'],
      aliasesVi: ['ra là vậy', 'hiểu rồi ra thế'],
      nuance: 'Thán từ thể hiện sự vỡ lẽ (tránh dùng なるほど với cấp trên)',
      level: 'N4'
    },
    {
      ja: 'ちょっと難しいです',
      kana: 'ちょっとむずかしいです',
      romaji: 'chotto muzukashii desu',
      vi: 'Chuyện đó hơi khó một chút ạ (Từ chối khéo)',
      aliasesJa: ['それはちょっと'],
      aliasesVi: ['hơi khó một chút', 'việc này hơi khó'],
      nuance: 'Văn hóa từ chối gián tiếp kiểu Nhật thay cho nói thẳng "Không"',
      level: 'N4'
    },
    {
      ja: 'おっしゃる通りです',
      kana: 'おっしゃるとおりです',
      romaji: 'ossharu toori desu',
      vi: 'Đúng như lời anh/chị nói ạ',
      aliasesJa: ['その通りです'],
      aliasesVi: ['đúng như vậy', 'chính xác như bạn nói'],
      nuance: 'Kính ngữ đồng tình với ý kiến cấp trên/khách hàng',
      level: 'N4'
    },
    {
      ja: 'どちらでもいいです',
      kana: 'どちらでもいいです',
      romaji: 'dochira demo ii desu',
      vi: 'Cái nào cũng được ạ',
      aliasesJa: ['どっちでもいい'],
      aliasesVi: ['cái nào cũng được', 'bên nào cũng được'],
      nuance: 'Lựa chọn giữa 2 phương án (thân mật: どっちでもいい)',
      level: 'N5'
    },
    {
      ja: 'お邪魔しました',
      kana: 'おじゃましました',
      romaji: 'ojama shimashita',
      vi: 'Cảm ơn và xin phép ra về ạ (sau khi làm phiền)',
      aliasesJa: [],
      aliasesVi: ['xin phép ra về'],
      nuance: 'Nói khi bước ra khỏi nhà hoặc phòng của người khác',
      level: 'N5'
    },
    {
      ja: '気をつけてくださいね',
      kana: 'きをつけてくださいね',
      romaji: 'ki o tsukete kudasai ne',
      vi: 'Hãy giữ gìn và cẩn thận nhé ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Dặn dò thân thiện, lịch sự',
      level: 'N5'
    },
    {
      ja: '無理をなさらないでください',
      kana: 'むりをなさらないでください',
      romaji: 'muri o nasaranaide kudasai',
      vi: 'Xin anh/chị đừng làm việc quá sức ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ tôn trọng dùng với cấp trên, người lớn tuổi',
      level: 'N4'
    },
    {
      ja: 'ご苦労様です',
      kana: 'ごくろうさまです',
      romaji: 'gokurousama desu',
      vi: 'Anh/em đã vất vả rồi',
      aliasesJa: ['ご苦労様でした'],
      aliasesVi: [],
      nuance: 'Lưu ý: Chỉ dùng từ trên xuống dưới (sếp nói với nhân viên), KHÔNG dùng với cấp trên',
      level: 'N4'
    },
    {
      ja: 'もしもし',
      kana: 'もしもし',
      romaji: 'moshimoshi',
      vi: 'Alo (nghe điện thoại)',
      aliasesJa: [],
      aliasesVi: ['alo'],
      nuance: 'Dùng khi bắt đầu cuộc gọi cá nhân (gọi công ty nên xưng tên + はい)',
      level: 'N5'
    },
    {
      ja: 'お電話ありがとうございます',
      kana: 'おでんわありがとうございます',
      romaji: 'odenwa arigatou gozaimasu',
      vi: 'Cảm ơn quý khách đã gọi điện ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Câu chào trực điện thoại công ty',
      level: 'N4'
    },
    {
      ja: '折り返しお電話します',
      kana: 'おりかえしおでんわします',
      romaji: 'orikaeshi odenwa shimasu',
      vi: 'Tôi sẽ gọi lại ngay sau ít phút ạ',
      aliasesJa: ['後ほどお電話いたします'],
      aliasesVi: ['tôi sẽ gọi lại sau'],
      nuance: 'Lịch sự qua điện thoại',
      level: 'N4'
    },
    {
      ja: '道に迷いました',
      kana: 'みちにまよいました',
      romaji: 'michi ni mayoimashita',
      vi: 'Tôi bị lạc đường rồi ạ',
      aliasesJa: ['迷子になりました'],
      aliasesVi: ['tôi bị lạc đường', 'bị lạc đường rồi'],
      nuance: 'Hỏi giúp đỡ khi lạc đường ở Nhật',
      level: 'N4'
    },
    {
      ja: 'ここで降りてもいいですか',
      kana: 'ここでおろしてもらえますか',
      romaji: 'koko de orite mo ii desu ka',
      vi: 'Cho tôi xuống xe ở đây được không ạ?',
      aliasesJa: ['ここで降ります'],
      aliasesVi: ['cho tôi xuống ở đây'],
      nuance: 'Đi taxi / xe buýt',
      level: 'N4'
    },
    {
      ja: 'どのくらいかかりますか',
      kana: 'どのくらいかかりますか',
      romaji: 'dono kurai kakarimasu ka',
      vi: 'Mất khoảng bao lâu / bao nhiêu tiền ạ?',
      aliasesJa: ['時間どのくらいかかりますか'],
      aliasesVi: ['mất bao lâu', 'tốn khoảng bao lâu'],
      nuance: 'Hỏi thời gian di chuyển hoặc chi phí (Minna Bài 11)',
      level: 'N5'
    },
    {
      ja: '禁煙席をお願いします',
      kana: 'きんえんせきをおねがいします',
      romaji: 'kinenseki o onegaishimasu',
      vi: 'Cho tôi bàn khu vực không hút thuốc ạ',
      aliasesJa: [],
      aliasesVi: ['cho bàn không hút thuốc'],
      nuance: 'Đặt bàn nhà hàng / quán cà phê',
      level: 'N4'
    },
    {
      ja: '予約したいのですが',
      kana: 'よやくしたいのですが',
      romaji: 'yoyaku shitai no desu ga',
      vi: 'Tôi muốn đặt chỗ trước ạ...',
      aliasesJa: ['予約をお願いします'],
      aliasesVi: ['tôi muốn đặt bàn', 'tôi muốn đặt chỗ'],
      nuance: 'Đặt bàn/phòng lịch sự với 〜のですが để mở lời nhẹ nhàng',
      level: 'N4'
    },
    {
      ja: '写真を撮っていただけませんか',
      kana: 'しゃしんをとっていただけませんか',
      romaji: 'shashin o totte itadakemasen ka',
      vi: 'Anh/chị có thể chụp giúp tôi một tấm ảnh được không ạ?',
      aliasesJa: ['写真をお願いできますか'],
      aliasesVi: ['chụp giúp tôi tấm ảnh được không'],
      nuance: 'Nhờ người qua đường chụp ảnh hộ cực kỳ lịch sự',
      level: 'N4'
    },
    {
      ja: '忘れてしまいました',
      kana: 'わすれてしまいました',
      romaji: 'wasurete shimaimashita',
      vi: 'Tôi lỡ quên mất tiêu rồi!',
      aliasesJa: ['忘れちゃった', '忘れました'],
      aliasesVi: ['tôi quên mất rồi', 'lỡ quên mất'],
      nuance: 'Mẫu 〜てしまいました thể hiện sự tiếc nuối (Minna Bài 29)',
      level: 'N4'
    },
    {
      ja: '間に合いませんでした',
      kana: 'まにあいませんでした',
      romaji: 'maniaimasen deshita',
      vi: 'Tôi đã không kịp giờ rồi',
      aliasesJa: ['間に合わない'],
      aliasesVi: ['không kịp rồi', 'không kịp giờ'],
      nuance: 'Thể hiện bị trễ tàu, trễ hạn (Minna Bài 22/28)',
      level: 'N4'
    },
    {
      ja: '日本語が上手ですね',
      kana: 'にほんごがじょうずですね',
      romaji: 'nihongo ga jouzu desu ne',
      vi: 'Tiếng Nhật của bạn giỏi quá nhỉ!',
      aliasesJa: [],
      aliasesVi: ['tiếng nhật của bạn giỏi quá'],
      nuance: 'Lời khen xã giao phổ biến ở Nhật (đáp khiêm tốn: いいえ、まだまだです)',
      level: 'N5'
    },
    {
      ja: 'いいえ、まだまだです',
      kana: 'いいえ、まだまだです',
      romaji: 'iie, madamada desu',
      vi: 'Dạ không, tôi vẫn còn kém lắm ạ',
      aliasesJa: ['まだまだです'],
      aliasesVi: ['tôi vẫn còn kém lắm', 'chưa đâu ạ'],
      nuance: 'Câu đáp khiêm tốn chuẩn mực khi được người Nhật khen',
      level: 'N4'
    },
    {
      ja: 'お先にどうぞお召し上がりください',
      kana: 'おさきにどうぞおめしあがりください',
      romaji: 'osaki ni douzo omeshiagari kudasai',
      vi: 'Xin mời anh/chị dùng trước ạ',
      aliasesJa: [],
      aliasesVi: ['mời anh chị ăn trước'],
      nuance: 'Kính ngữ trên bàn ăn hoặc tiếp khách',
      level: 'N4'
    },
    {
      ja: 'ごゆっくりどうぞ',
      kana: 'ごゆっくりどうぞ',
      romaji: 'goyukkuri douzo',
      vi: 'Xin quý khách cứ tự nhiên / thong thả ạ',
      aliasesJa: ['ゆっくりしてください'],
      aliasesVi: ['cứ tự nhiên nhé', 'cứ thong thả'],
      nuance: 'Chủ nhà hoặc nhân viên nói với khách',
      level: 'N4'
    },
    {
      ja: 'お気をつけてお帰りください',
      kana: 'おきをつけておかえりください',
      romaji: 'oki o tsukete okaeri kudasai',
      vi: 'Xin anh/chị ra về bình an cẩn thận ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ tiễn khách/cấp trên ra về',
      level: 'N4'
    },
    {
      ja: '大変ですね',
      kana: 'たいへんですね',
      romaji: 'taihen desu ne',
      vi: 'Vất vả quá nhỉ! (Đồng cảm)',
      aliasesJa: [],
      aliasesVi: ['vất vả quá nhỉ'],
      nuance: 'Thể hiện sự cảm thông khi nghe ai đó kể về khối lượng công việc/học tập',
      level: 'N5'
    },
    {
      ja: '残念ですね',
      kana: 'ざんねんですね',
      romaji: 'zannen desu ne',
      vi: 'Đáng tiếc quá nhỉ!',
      aliasesJa: [],
      aliasesVi: ['tiếc quá nhỉ', 'đáng tiếc thật'],
      nuance: 'Chia sẻ sự tiếc nuối với người nghe (Minna Bài 9)',
      level: 'N5'
    },
    {
      ja: 'お変わりありませんか',
      kana: 'おかわりありませんか',
      romaji: 'okawari arimasen ka',
      vi: 'Dạo này mọi việc vẫn ổn chứ ạ?',
      aliasesJa: [],
      aliasesVi: ['dạo này vẫn ổn chứ'],
      nuance: 'Lời hỏi thăm trang trọng trong thư/email hoặc khi gặp lại',
      level: 'N4'
    },
    {
      ja: 'ご無沙汰しております',
      kana: 'ごぶさたしております',
      romaji: 'gobusata shite orimasu',
      vi: 'Đã lâu không liên lạc, xin lỗi anh/chị ạ',
      aliasesJa: ['ご無沙汰しています'],
      aliasesVi: ['đã lâu không liên lạc'],
      nuance: 'Kính ngữ trang trọng hơn お久しぶりです khi lâu ngày mới gặp cấp trên/đối tác',
      level: 'N4'
    },
    {
      ja: 'おかげさまで元気です',
      kana: 'おかげさまでげんきです',
      romaji: 'okagesama de genki desu',
      vi: 'Nhờ trời / Nhờ ơn anh chị mà tôi vẫn khỏe ạ',
      aliasesJa: ['おかげさまで'],
      aliasesVi: ['nhờ ơn bạn tôi vẫn khỏe'],
      nuance: 'Cách trả lời lịch sự, khiêm tốn khi được hỏi お元気ですか',
      level: 'N4'
    },
    {
      ja: 'おめでとう',
      kana: 'おめでとう',
      romaji: 'omedetou',
      vi: 'Chúc mừng nhé!',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Thân mật dùng với bạn bè, người nhỏ tuổi hơn',
      level: 'N5'
    },
    {
      ja: 'お疲れ',
      kana: 'おつかれ',
      romaji: 'otsukare',
      vi: 'Nghỉ ngơi nhé / Hôm nay mệt rồi nha',
      aliasesJa: ['お疲れ様'],
      aliasesVi: [],
      nuance: 'Thân mật giữa bạn bè/đồng nghiệp ngang hàng',
      level: 'N5'
    },
    {
      ja: 'しょうがない',
      kana: 'しょうがない',
      romaji: 'shou ga nai',
      vi: 'Đành chịu thôi / Hết cách rồi',
      aliasesJa: ['仕方がない', 'しかたがない'],
      aliasesVi: ['hết cách rồi', 'đành chịu thôi'],
      nuance: 'Khẩu ngữ rất phổ biến khi chấp nhận tình huống bất khả kháng',
      level: 'N4'
    },
    {
      ja: 'もったいない',
      kana: 'もったいない',
      romaji: 'mottainai',
      vi: 'Lãng phí quá / Phí phạm quá!',
      aliasesJa: ['もったいないですね'],
      aliasesVi: ['phí quá', 'lãng phí quá'],
      nuance: 'Văn hóa tiết kiệm Nhật Bản • Khi bỏ dở đồ ăn hoặc tài nguyên còn tốt',
      level: 'N4'
    },
    {
      ja: 'どうしよう',
      kana: 'どうしよう',
      romaji: 'dou shiyou',
      vi: 'Phải làm sao bây giờ?',
      aliasesJa: ['どうしましょう'],
      aliasesVi: ['làm sao bây giờ', 'phải làm thế nào đây'],
      nuance: 'Bối rối khi gặp tình huống bất ngờ (lịch sự: どうしましょう)',
      level: 'N4'
    },
    {
      ja: 'ちょっと待って',
      kana: 'ちょっとまって',
      romaji: 'chotto matte',
      vi: 'Đợi chút nha!',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Thân mật với bạn bè, gia đình',
      level: 'N5'
    },
    {
      ja: 'お待たせ',
      kana: 'おまたせ',
      romaji: 'omatase',
      vi: 'Để bạn đợi lâu rồi nha!',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Thân mật của お待たせしました',
      level: 'N5'
    },
    {
      ja: '気をつけてね',
      kana: 'きをつけてね',
      romaji: 'ki o tsukete ne',
      vi: 'Đi cẩn thận nha!',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Thân mật, ấm áp',
      level: 'N5'
    },
    {
      ja: 'お邪魔しましたか',
      kana: 'おじゃましましたか',
      romaji: 'ojama shimashita ka',
      vi: 'Tôi có làm phiền anh/chị không ạ?',
      aliasesJa: [],
      aliasesVi: ['tôi có làm phiền không'],
      nuance: 'Lịch sự hỏi thăm trước khi trao đổi',
      level: 'N4'
    },
    {
      ja: 'すみません、通ります',
      kana: 'すみません、とおります',
      romaji: 'sumimasen, toorimasu',
      vi: 'Xin lỗi, cho tôi đi qua nhờ một chút ạ',
      aliasesJa: ['通ります', 'すみません、ちょっと通ります'],
      aliasesVi: ['cho tôi đi qua chút'],
      nuance: 'Rất hữu ích khi đi tàu điện đông người tại Nhật',
      level: 'N4'
    },
    {
      ja: 'これは何ですか',
      kana: 'これはなんですか',
      romaji: 'kore wa nan desu ka',
      vi: 'Cái này là cái gì vậy ạ?',
      aliasesJa: [],
      aliasesVi: ['cái này là gì'],
      nuance: 'Câu hỏi cơ bản Minna Bài 2',
      level: 'N5'
    },
    {
      ja: 'あれは何ですか',
      kana: 'あれはなんですか',
      romaji: 'are wa nan desu ka',
      vi: 'Cái kia là cái gì vậy ạ?',
      aliasesJa: [],
      aliasesVi: ['cái kia là gì'],
      nuance: 'Vật ở xa cả người nói và người nghe (Minna Bài 2)',
      level: 'N5'
    },
    {
      ja: 'どこに行きますか',
      kana: 'どこにいきますか',
      romaji: 'doko ni ikimasu ka',
      vi: 'Bạn đi đâu vậy?',
      aliasesJa: ['どこへ行きますか'],
      aliasesVi: ['bạn đi đâu vậy', 'đi đâu thế'],
      nuance: 'Hỏi điểm đến (Minna Bài 5)',
      level: 'N5'
    },
    {
      ja: 'いつ日本へ来ますか',
      kana: 'いつにほんへきますか',
      romaji: 'itsu nihon e kimasu ka',
      vi: 'Khi nào bạn sang Nhật?',
      aliasesJa: ['いつ日本に来ましたか'],
      aliasesVi: ['khi nào bạn đến nhật'],
      nuance: 'Hỏi thời điểm với いつ (không dùng に sau いつ)',
      level: 'N5'
    },
    {
      ja: '明日は休みです',
      kana: 'あしたはやすみです',
      romaji: 'ashita wa yasumi desu',
      vi: 'Ngày mai là ngày nghỉ',
      aliasesJa: [],
      aliasesVi: ['ngày mai được nghỉ', 'ngày mai nghỉ'],
      nuance: 'Thông báo lịch nghỉ (Minna Bài 4)',
      level: 'N5'
    },
    {
      ja: '一緒に昼ご飯を食べませんか',
      kana: 'いっしょにひるごはんをたべませんか',
      romaji: 'issho ni hirugohan o tabemasen ka',
      vi: 'Cùng ăn trưa với mình nhé?',
      aliasesJa: ['一緒に食べませんか'],
      aliasesVi: ['cùng đi ăn trưa nhé', 'ăn trưa cùng nhau nhé'],
      nuance: 'Lời mời lịch sự 〜ませんか (Minna Bài 6)',
      level: 'N5'
    },
    {
      ja: 'コーヒーを飲みましょう',
      kana: 'こーひーをのみましょう',
      romaji: 'koohii o nomimashou',
      vi: 'Chúng ta cùng uống cà phê đi!',
      aliasesJa: [],
      aliasesVi: ['cùng uống cà phê nhé'],
      nuance: 'Rủ rê 〜ましょう (Minna Bài 6)',
      level: 'N5'
    },
    {
      ja: '何時に起きますか',
      kana: 'なんじにおきますか',
      romaji: 'nanji ni okimasu ka',
      vi: 'Bạn thức dậy lúc mấy giờ?',
      aliasesJa: [],
      aliasesVi: ['mấy giờ bạn thức dậy'],
      nuance: 'Hỏi giờ giấc sinh hoạt (Minna Bài 4)',
      level: 'N5'
    },
    {
      ja: '何時に寝ますか',
      kana: 'なんじにねますか',
      romaji: 'nanji ni nemasu ka',
      vi: 'Bạn đi ngủ lúc mấy giờ?',
      aliasesJa: [],
      aliasesVi: ['mấy giờ bạn đi ngủ'],
      nuance: 'Hỏi giờ đi ngủ (Minna Bài 4)',
      level: 'N5'
    },
    {
      ja: 'ちょっと暑くないですか',
      kana: 'ちょっとあつくないですか',
      romaji: 'chotto atsukunai desu ka',
      vi: 'Trời/phòng có hơi nóng không ạ?',
      aliasesJa: [],
      aliasesVi: ['có hơi nóng không'],
      nuance: 'Hỏi thăm điều chỉnh điều hòa khéo léo',
      level: 'N5'
    },
    {
      ja: 'エアコンをつけてもいいですか',
      kana: 'えあこんをつけてもいいですか',
      romaji: 'eakon o tsukete mo ii desu ka',
      vi: 'Tôi bật điều hòa có được không ạ?',
      aliasesJa: [],
      aliasesVi: ['bật điều hòa được không'],
      nuance: 'Xin phép bật thiết bị điện (Minna Bài 14–15)',
      level: 'N5'
    },
    {
      ja: '窓を開けてもいいですか',
      kana: 'まどをあけてもいいですか',
      romaji: 'mado o akete mo ii desu ka',
      vi: 'Tôi mở cửa sổ được không ạ?',
      aliasesJa: [],
      aliasesVi: ['mở cửa sổ được không'],
      nuance: 'Xin phép lịch sự (Minna Bài 15)',
      level: 'N5'
    },
    {
      ja: 'ここでタバコを吸ってはいけません',
      kana: 'ここでたばこをすってはいけません',
      romaji: 'koko de tabako o sutte wa ikemasen',
      vi: 'Không được phép hút thuốc ở đây',
      aliasesJa: ['禁煙です'],
      aliasesVi: ['không được hút thuốc ở đây', 'cấm hút thuốc'],
      nuance: 'Mẫu cấm đoán 〜てはいけません (Minna Bài 15)',
      level: 'N5'
    },
    {
      ja: '早く帰らなければなりません',
      kana: 'はやくかえらなければなりません',
      romaji: 'hayaku kaeranakereba narimasen',
      vi: 'Tôi phải về sớm rồi ạ',
      aliasesJa: ['帰らなければなりません', 'もう帰らないといけません'],
      aliasesVi: ['tôi phải về rồi', 'phải về sớm thôi'],
      nuance: 'Mẫu nghĩa vụ 〜なければなりません (Minna Bài 17)',
      level: 'N5'
    },
    {
      ja: 'パスポートを見せなければなりません',
      kana: 'ぱすぽーとをみせなければなりません',
      romaji: 'pasupooto o misenakereba narimasen',
      vi: 'Tôi/bạn phải xuất trình hộ chiếu ạ',
      aliasesJa: ['パスポートを見せてください'],
      aliasesVi: ['vui lòng cho xem hộ chiếu'],
      nuance: 'Thủ tục sân bay / khách sạn (Minna Bài 17)',
      level: 'N5'
    },
    {
      ja: '明日は雨が降ると思います',
      kana: 'あしたはあめがふるとおもいます',
      romaji: 'ashita wa ame ga furu to omoimasu',
      vi: 'Tôi nghĩ ngày mai trời sẽ mưa',
      aliasesJa: [],
      aliasesVi: ['tôi nghĩ ngày mai trời mưa'],
      nuance: 'Dự đoán với 〜と思います (Minna Bài 21)',
      level: 'N5'
    },
    {
      ja: '日本語の勉強はどうですか',
      kana: 'にほんごのべんきょうはどうですか',
      romaji: 'nihongo no benkyou wa dou desu ka',
      vi: 'Việc học tiếng Nhật của bạn thế nào rồi?',
      aliasesJa: [],
      aliasesVi: ['học tiếng nhật thế nào rồi'],
      nuance: 'Hỏi thăm tình hình học tập (Minna Bài 8)',
      level: 'N5'
    },
    {
      ja: '難しいですが面白いです',
      kana: 'むずかしいですがおもしろいです',
      romaji: 'muzukashii desu ga omoshiroi desu',
      vi: 'Tuy khó nhưng mà rất thú vị ạ',
      aliasesJa: [],
      aliasesVi: ['khó nhưng thú vị'],
      nuance: 'Nối 2 tính từ trái nghĩa bằng 〜が (Minna Bài 8)',
      level: 'N5'
    },
    {
      ja: '時間がありません',
      kana: 'じかんがありません',
      romaji: 'jikan ga arimasen',
      vi: 'Tôi không có thời gian ạ',
      aliasesJa: ['時間がない'],
      aliasesVi: ['không có thời gian', 'tôi không có thời gian'],
      nuance: 'Minna Bài 9 (thân mật: 時間がない)',
      level: 'N5'
    },
    {
      ja: 'お金がありません',
      kana: 'おかねがありません',
      romaji: 'okane ga arimasen',
      vi: 'Tôi không có tiền ạ',
      aliasesJa: ['お金がない'],
      aliasesVi: ['không có tiền', 'hết tiền rồi'],
      nuance: 'Minna Bài 9 (thân mật: お金がない)',
      level: 'N5'
    },
    {
      ja: 'もうすぐ着きます',
      kana: 'もうすぐつきます',
      romaji: 'mou sugu tsukimasu',
      vi: 'Sắp đến nơi rồi ạ',
      aliasesJa: ['もうすぐ着く'],
      aliasesVi: ['sắp đến rồi', 'sắp tới nơi rồi'],
      nuance: 'Thông báo sắp tới điểm hẹn',
      level: 'N4'
    },
    {
      ja: '気をつけてお越しください',
      kana: 'きをつけておこしください',
      romaji: 'ki o tsukete okoshi kudasai',
      vi: 'Xin quý khách đi đường cẩn thận tới đây ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ đón khách sắp đến',
      level: 'N4'
    },
    {
      ja: 'お待ちしておりました',
      kana: 'おまちしておりました',
      romaji: 'omachi shite orimashita',
      vi: 'Chúng tôi đã chờ đón anh/chị ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ khiêm nhường đón khách hàng/đối tác',
      level: 'N4'
    },
    {
      ja: 'わざわざありがとうございます',
      kana: 'わざわざありがとうございます',
      romaji: 'wazawaza arigatou gozaimasu',
      vi: 'Cảm ơn bạn đã cất công (tới tận đây / làm giúp) ạ',
      aliasesJa: ['わざわざすみません'],
      aliasesVi: ['cảm ơn đã cất công'],
      nuance: 'Trân trọng công sức người khác bỏ ra vì mình',
      level: 'N4'
    },
    {
      ja: 'おかげさまで助かりました',
      kana: 'おかげさまでたすかりました',
      romaji: 'okagesama de tasukarimashita',
      vi: 'Nhờ có anh/chị mà mọi việc ổn thỏa rồi ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Lời cảm ơn lịch sự, tự nhiên sau khi nhận giúp đỡ',
      level: 'N4'
    },
    {
      ja: '恐れ入りますが',
      kana: 'おそれいりますが',
      romaji: 'osoreirimasu ga',
      vi: 'Xin lỗi làm phiền anh/chị một chút ạ...',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ mở đầu cực kỳ lịch sự trước khi nhờ vả hoặc hỏi thông tin',
      level: 'N4'
    },
    {
      ja: 'お先にごめんなさい',
      kana: 'おさきにごめんなさい',
      romaji: 'osaki ni gomennasai',
      vi: 'Xin lỗi mình về trước nha',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Thân mật giữa bạn bè thân thiết',
      level: 'N5'
    },
    {
      ja: '明日の朝早く起きなければなりません',
      kana: 'あしたのあさはやくおきなければなりません',
      romaji: 'ashita no asa hayaku okinakereba narimasen',
      vi: 'Sáng mai tôi phải dậy sớm',
      aliasesJa: [],
      aliasesVi: ['sáng mai tôi phải dậy sớm'],
      nuance: 'Minna Bài 17',
      level: 'N5'
    },
    {
      ja: '週末は何をしますか',
      kana: 'しゅうまつはなにをしますか',
      romaji: 'shuumatsu wa nani o shimasu ka',
      vi: 'Cuối tuần bạn định làm gì?',
      aliasesJa: ['休みの日は何をしますか'],
      aliasesVi: ['cuối tuần bạn làm gì'],
      nuance: 'Hỏi kế hoạch cuối tuần',
      level: 'N5'
    },
    {
      ja: '家でゆっくり休みます',
      kana: 'いえでゆっくりやすみます',
      romaji: 'ie de yukkuri yasumimasu',
      vi: 'Tôi ở nhà nghỉ ngơi thư giãn',
      aliasesJa: [],
      aliasesVi: ['ở nhà nghỉ ngơi'],
      nuance: 'Cách nói tự nhiên cho việc nghỉ ngơi ở nhà',
      level: 'N5'
    },
    {
      ja: '友達と買い物に行きます',
      kana: 'ともだちとかいものにいきます',
      romaji: 'tomodachi to kaimono ni ikimasu',
      vi: 'Tôi đi mua sắm cùng bạn bè',
      aliasesJa: [],
      aliasesVi: ['đi mua sắm với bạn'],
      nuance: 'Mẫu chỉ mục đích 〜に行きます (Minna Bài 13)',
      level: 'N5'
    },
    {
      ja: '電車で行きます',
      kana: 'でんしゃでいきます',
      romaji: 'densha de ikimasu',
      vi: 'Tôi đi bằng tàu điện',
      aliasesJa: [],
      aliasesVi: ['đi bằng tàu điện'],
      nuance: 'Trợ từ で chỉ phương tiện (Minna Bài 5)',
      level: 'N5'
    },
    {
      ja: '歩いて帰ります',
      kana: 'あるいてかえります',
      romaji: 'aruite kaerimasu',
      vi: 'Tôi đi bộ về nhà',
      aliasesJa: [],
      aliasesVi: ['đi bộ về'],
      nuance: 'Lưu ý: 歩いて không đi kèm trợ từ で (Minna Bài 5)',
      level: 'N5'
    },
    {
      ja: '駅まで送りますよ',
      kana: 'えきまでおくりますよ',
      romaji: 'eki made okurimasu yo',
      vi: 'Để tôi tiễn/đưa bạn ra nhà ga nhé',
      aliasesJa: [],
      aliasesVi: ['tôi đưa bạn ra ga nhé'],
      nuance: 'Đề nghị giúp đỡ thân thiện (Minna Bài 24)',
      level: 'N5'
    },
    {
      ja: '荷物を持ちましょうか',
      kana: 'にもつをもちましょうか',
      romaji: 'nimotsu o mochimashou ka',
      vi: 'Để tôi xách giúp bạn hành lý nhé?',
      aliasesJa: [],
      aliasesVi: ['để tôi xách đồ giúp cho'],
      nuance: 'Mẫu đề nghị giúp đỡ 〜ましょうか (Minna Bài 14)',
      level: 'N5'
    },
    {
      ja: '傘を貸していただけませんか',
      kana: 'かさをかしていただけませんか',
      romaji: 'kasa o kashite itadakemasen ka',
      vi: 'Anh/chị có thể cho tôi mượn chiếc ô được không ạ?',
      aliasesJa: ['傘を貸してください'],
      aliasesVi: ['cho tôi mượn ô được không'],
      nuance: 'Nhờ vả lịch sự (Minna Bài 26/24)',
      level: 'N4'
    },
    {
      ja: 'よく眠れましたか',
      kana: 'よくねむれましたか',
      romaji: 'yoku nemuremashita ka',
      vi: 'Bạn có ngủ ngon giấc không?',
      aliasesJa: ['よく寝られましたか'],
      aliasesVi: ['ngủ có ngon không', 'tối qua ngủ ngon không'],
      nuance: 'Hỏi thăm buổi sáng',
      level: 'N4'
    },
    {
      ja: '元気を出してください',
      kana: 'げんきをだしてください',
      romaji: 'genki o dashite kudasai',
      vi: 'Hãy vui lên / phấn chấn lên nhé!',
      aliasesJa: ['元気出して'],
      aliasesVi: ['vui lên nhé', 'phấn chấn lên'],
      nuance: 'An ủi người đang buồn hoặc nản lòng',
      level: 'N4'
    },
    {
      ja: 'お口に合いますか',
      kana: 'おくちにあいますか',
      romaji: 'okuchi ni aimasu ka',
      vi: 'Món ăn có hợp khẩu vị của bạn không ạ?',
      aliasesJa: [],
      aliasesVi: ['có hợp khẩu vị không'],
      nuance: 'Lịch sự hỏi khách khi mời ăn món đặc sản',
      level: 'N4'
    },
    {
      ja: 'とても口に合います',
      kana: 'とてもくちにあいます',
      romaji: 'totemo kuchi ni aimasu',
      vi: 'Rất hợp khẩu vị của tôi ạ!',
      aliasesJa: [],
      aliasesVi: ['rất hợp khẩu vị'],
      nuance: 'Khen món ăn tinh tế',
      level: 'N4'
    },
    {
      ja: 'ご心配なく',
      kana: 'ごしんぱいなく',
      romaji: 'goshinpai naku',
      vi: 'Xin đừng lo lắng ạ',
      aliasesJa: ['ご心配なさらないでください'],
      aliasesVi: [],
      nuance: 'Lịch sự gọn gàng',
      level: 'N4'
    },
    {
      ja: 'お体にお気をつけて',
      kana: 'おからだにおきをつけて',
      romaji: 'okarada ni oki o tsukete',
      vi: 'Xin hãy giữ gìn sức khỏe nhé ạ',
      aliasesJa: ['体に気をつけてください'],
      aliasesVi: ['giữ gìn sức khỏe nhé'],
      nuance: 'Lời chúc sức khỏe ấm áp khi chia tay hoặc viết cuối thư',
      level: 'N4'
    },
    {
      ja: 'いつでも連絡してください',
      kana: 'いつでもれんらくしてください',
      romaji: 'itsu demo renraku shite kudasai',
      vi: 'Bất cứ lúc nào cần hãy liên lạc với tôi nhé',
      aliasesJa: [],
      aliasesVi: ['cần gì cứ liên lạc nhé'],
      nuance: 'Thân thiện, sẵn sàng hỗ trợ',
      level: 'N4'
    },
    {
      ja: 'お先にどうぞお入りください',
      kana: 'おさきにどうぞおはいりください',
      romaji: 'osaki ni douzo ohairi kudasai',
      vi: 'Xin mời anh/chị vào trước ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ nhường lối vào',
      level: 'N4'
    },
    {
      ja: 'お世話になりました',
      kana: 'おせわになりました',
      romaji: 'osewa ni narimashita',
      vi: 'Cảm ơn anh/chị đã giúp đỡ tôi suốt thời gian qua ạ',
      aliasesJa: ['大変お世話になりました'],
      aliasesVi: ['cảm ơn đã giúp đỡ thời gian qua'],
      nuance: 'Câu nói trang trọng khi kết thúc khóa học, dự án hoặc chuyển công tác',
      level: 'N4'
    },
    {
      ja: 'これからもよろしくお願いします',
      kana: 'これからもよろしくおねがいします',
      romaji: 'korekara mo yoroshiku onegaishimasu',
      vi: 'Từ nay về sau cũng rất mong được anh/chị giúp đỡ ạ',
      aliasesJa: ['今後ともよろしくお願いします'],
      aliasesVi: ['sau này mong tiếp tục giúp đỡ'],
      nuance: 'Dùng trong hợp tác lâu dài hoặc đầu năm mới',
      level: 'N4'
    },
    {
      ja: '大変申し訳ございません',
      kana: 'たいへんもうしわけございません',
      romaji: 'taihen moushiwake gozaimasen',
      vi: 'Tôi vô cùng xin lỗi quý khách/anh chị ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Mức độ xin lỗi trang trọng nhất trong kinh doanh',
      level: 'N4'
    },
    {
      ja: 'ご都合はいかがでしょうか',
      kana: 'ごつごうはいかがでしょうか',
      romaji: 'gotsugou wa ikaga deshou ka',
      vi: 'Lịch trình/thời gian của anh chị thế nào có tiện không ạ?',
      aliasesJa: ['都合はどうですか'],
      aliasesVi: ['bạn có tiện không', 'thời gian có tiện không'],
      nuance: 'Kính ngữ hẹn lịch làm việc',
      level: 'N4'
    },
    {
      ja: 'あいにくですが',
      kana: 'あいにくですが',
      romaji: 'ainiku desu ga',
      vi: 'Thật không may là...',
      aliasesJa: [],
      aliasesVi: ['thật đáng tiếc là'],
      nuance: 'Từ đệm lịch sự trước khi báo tin không như ý (hết hàng, vắng mặt)',
      level: 'N4'
    },
    {
      ja: 'お名前を伺ってもよろしいですか',
      kana: 'おなまえをうかがってもよろしいですか',
      romaji: 'onamae o ukagatte mo yoroshii desu ka',
      vi: 'Xin phép cho tôi hỏi tên của quý khách/anh chị được không ạ?',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ khiêm nhường (伺う = hỏi/nghe)',
      level: 'N4'
    },
    {
      ja: '日本語が上手になりたいです',
      kana: 'にほんごがじょうずになりたいです',
      romaji: 'nihongo ga jouzu ni naritai desu',
      vi: 'Tôi muốn trở nên giỏi tiếng Nhật',
      aliasesJa: [],
      aliasesVi: ['tôi muốn giỏi tiếng nhật'],
      nuance: 'Kết hợp biến đổi 〜になります + 〜たいです',
      level: 'N5'
    },
    {
      ja: '夢が叶いますように',
      kana: 'ゆめがかないますように',
      romaji: 'yume ga kanaimasu you ni',
      vi: 'Chúc ước mơ của bạn sẽ trở thành hiện thực',
      aliasesJa: [],
      aliasesVi: ['chúc ước mơ thành hiện thực'],
      nuance: 'Lời chúc tốt đẹp, tự nhiên',
      level: 'N4'
    },
    {
      ja: 'お気をつけて行ってらっしゃい',
      kana: 'おきをつけていってらっしゃい',
      romaji: 'oki o tsukete itterasshai',
      vi: 'Chúc bạn lên đường bình an và cẩn thận nhé!',
      aliasesJa: [],
      aliasesVi: ['lên đường bình an nhé', 'thượng lộ bình an'],
      nuance: 'Lời chúc khi tiễn người đi xa',
      level: 'N4'
    },
    {
      ja: 'すぐに行きます',
      kana: 'すぐにいきます',
      romaji: 'sugu ni ikimasu',
      vi: 'Tôi qua ngay đây ạ!',
      aliasesJa: ['今行きます'],
      aliasesVi: ['tôi đến ngay đây', 'tôi qua ngay'],
      nuance: 'Lưu ý: Trong tiếng Nhật, khi người kia gọi, đáp "Tôi đến ngay" dùng 行きます (ikimasu - hướng tới phía người nghe), không dùng 来ます',
      level: 'N5'
    },
    {
      ja: '今日はこれで失礼します',
      kana: 'きょうはこれでしつれいします',
      romaji: 'kyou wa kore de shitsurei shimasu',
      vi: 'Hôm nay tôi xin phép kết thúc/ra về tại đây ạ',
      aliasesJa: ['これで失礼します'],
      aliasesVi: ['hôm nay xin phép dừng ở đây'],
      nuance: 'Lịch sự khi kết thúc buổi gặp, buổi học hoặc tan ca',
      level: 'N4'
    },
    {
      ja: 'どうぞお座りください',
      kana: 'どうぞおすわりください',
      romaji: 'douzo osuwari kudasai',
      vi: 'Xin mời anh/chị ngồi ạ',
      aliasesJa: ['おかけください'],
      aliasesVi: ['xin mời ngồi', 'mời bạn ngồi'],
      nuance: 'Trang trọng hơn nữa dùng どうぞおかけください',
      level: 'N4'
    },
    {
      ja: 'お手伝いしましょうか',
      kana: 'おてつだいしましょうか',
      romaji: 'otetsudai shimashou ka',
      vi: 'Để tôi giúp anh/chị một tay nhé ạ?',
      aliasesJa: ['手伝いましょうか'],
      aliasesVi: ['tôi giúp bạn nhé'],
      nuance: 'Lịch sự đề nghị hỗ trợ',
      level: 'N4'
    },
    {
      ja: 'どちらにお住まいですか',
      kana: 'どちらにおすまいですか',
      romaji: 'dochira ni osumai desu ka',
      vi: 'Anh/chị đang sinh sống ở khu vực nào vậy ạ?',
      aliasesJa: ['どこに住んでいますか'],
      aliasesVi: ['bạn sống ở đâu'],
      nuance: 'Kính ngữ hỏi nơi ở (thông thường: どこに住んでいますか)',
      level: 'N4'
    },
    {
      ja: 'どちらへお出かけですか',
      kana: 'どちらへおでかけですか',
      romaji: 'dochira e odekake desu ka',
      vi: 'Anh/chị đang đi đâu thế ạ?',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Chào hỏi hàng xóm/người quen khi gặp trên đường',
      level: 'N4'
    },
    {
      ja: 'ちょっとそこまで',
      kana: 'ちょっとそこまで',
      romaji: 'chotto soko made',
      vi: 'Tôi ra đằng kia một chút thôi ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Câu đáp tự nhiên khi hàng xóm hỏi đi đâu thế',
      level: 'N4'
    },
    {
      ja: 'お先にお風呂に入ります',
      kana: 'おさきにおふろにはいります',
      romaji: 'osaki ni ofuro ni hairimasu',
      vi: 'Tôi xin phép đi tắm trước nhé',
      aliasesJa: [],
      aliasesVi: ['tôi đi tắm trước nhé'],
      nuance: 'Sinh hoạt gia đình / homestay tại Nhật',
      level: 'N5'
    },
    {
      ja: 'いいお天気ですね',
      kana: 'いいおてんきですね',
      romaji: 'ii otenki desu ne',
      vi: 'Thời tiết đẹp quá nhỉ!',
      aliasesJa: ['いい天気ですね'],
      aliasesVi: ['thời tiết đẹp quá'],
      nuance: 'Mở đầu câu chuyện tự nhiên',
      level: 'N5'
    },
    {
      ja: 'お気遣いなく',
      kana: 'おきづかいなく',
      romaji: 'okizukai naku',
      vi: 'Xin đừng khách sáo / đừng bận lòng ạ',
      aliasesJa: ['お構いなく'],
      aliasesVi: ['đừng khách sáo'],
      nuance: 'Khi chủ nhà định chuẩn bị trà bánh tiếp đón mình',
      level: 'N4'
    },
    {
      ja: 'お構いなく',
      kana: 'おかまいなく',
      romaji: 'okamai naku',
      vi: 'Xin đừng bận tâm tiếp đãi, cứ tự nhiên ạ',
      aliasesJa: ['どうかお構いなく'],
      aliasesVi: [],
      nuance: 'Khi đến nhà người khác chơi và bảo họ đừng quá bày vẽ',
      level: 'N4'
    },
    {
      ja: 'つまらないものですが',
      kana: 'つまらないものですが',
      romaji: 'tsumaranai mono desu ga',
      vi: 'Đây chỉ là chút quà mọn, xin gửi tặng anh/chị ạ',
      aliasesJa: ['ほんの気持ちですが'],
      aliasesVi: ['chút quà mọn', 'chút lòng thành'],
      nuance: 'Cách nói khiêm tốn truyền thống khi tặng quà (ngày nay hay dùng ほんの気持ちですが)',
      level: 'N4'
    },
    {
      ja: 'ありがとうございます、いただきます',
      kana: 'ありがとうございます、いただきます',
      romaji: 'arigatou gozaimasu, itadakimasu',
      vi: 'Xin cảm ơn, tôi xin phép nhận ạ!',
      aliasesJa: ['頂きます'],
      aliasesVi: [],
      nuance: 'Đáp lại khi được tặng quà hoặc mời món ăn',
      level: 'N5'
    },
    {
      ja: 'また機会があれば',
      kana: 'またきかいがあれば',
      romaji: 'mata kikai ga areba',
      vi: 'Nếu có dịp lần sau nhất định nhé ạ',
      aliasesJa: ['ぜひまた今度'],
      aliasesVi: ['hẹn dịp khác nhé', 'để lần sau nhé'],
      nuance: 'Từ chối nhẹ nhàng và mở ngỏ cho lần hẹn sau',
      level: 'N4'
    },
    {
      ja: 'よく頑張りましたね',
      kana: 'よくがんばりましたね',
      romaji: 'yoku ganbarimashita ne',
      vi: 'Bạn đã cố gắng rất tốt rồi đấy!',
      aliasesJa: ['よくできたね'],
      aliasesVi: ['bạn làm tốt lắm', 'giỏi lắm'],
      nuance: 'Khen ngợi nỗ lực của ai đó sau khi hoàn thành việc khó',
      level: 'N4'
    },
    {
      ja: 'お互いに頑張りましょう',
      kana: 'おたがいにがんばりましょう',
      romaji: 'otagai ni ganbarimashou',
      vi: 'Chúng ta hãy cùng nhau cố gắng nhé!',
      aliasesJa: ['一緒に頑張りましょう'],
      aliasesVi: ['cùng nhau cố gắng nhé'],
      nuance: 'Khích lệ tinh thần đồng đội',
      level: 'N4'
    },
    {
      ja: '大丈夫ですか',
      kana: 'だいじょうぶですか',
      romaji: 'daijoubu desu ka',
      vi: 'Bạn có sao không? / Có ổn không ạ?',
      aliasesJa: [],
      aliasesVi: ['bạn có sao không', 'ổn không vậy'],
      nuance: 'Hỏi thăm khi thấy ai bị vấp ngã, mệt hoặc gặp sự cố',
      level: 'N5'
    },
    {
      ja: 'お邪魔しております',
      kana: 'おじゃましております',
      romaji: 'ojama shite orimasu',
      vi: 'Xin phép được làm phiền anh/chị một chút ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ khi đang ở trong văn phòng/nhà đối tác',
      level: 'N4'
    },
    {
      ja: 'お待たせいたしました',
      kana: 'おまたせいたしました',
      romaji: 'omatase itashimashita',
      vi: 'Xin lỗi đã để quý khách phải chờ đợi ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ phục vụ khách hàng tại nhà hàng/cửa hàng',
      level: 'N4'
    },
    {
      ja: '少々お待ちくださいませ',
      kana: 'しょうしょうおまちくださいませ',
      romaji: 'shoushou omachi kudasaimase',
      vi: 'Xin quý khách vui lòng đợi trong giây lát ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ dịch vụ cao cấp',
      level: 'N4'
    },
    {
      ja: 'いらっしゃいませ',
      kana: 'いらっしゃいませ',
      romaji: 'irasshaimase',
      vi: 'Xin kính chào quý khách ạ!',
      aliasesJa: [],
      aliasesVi: ['chào mừng quý khách'],
      nuance: 'Câu chào đặc trưng khi bước vào bất kỳ cửa hàng/nhà hàng nào ở Nhật',
      level: 'N5'
    },
    {
      ja: 'ありがとうございました',
      kana: 'ありがとうございました',
      romaji: 'arigatou gozaimashita',
      vi: 'Xin chân thành cảm ơn ạ (sau khi xong việc)',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Thì quá khứ • Dùng khi thanh toán xong, kết thúc buổi học/cuộc họp',
      level: 'N5'
    },
    {
      ja: 'おやすみ',
      kana: 'おやすみ',
      romaji: 'oyasumi',
      vi: 'Ngủ ngon nha!',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Thân mật giữa người nhà/bạn bè (lịch sự: おやすみなさい)',
      level: 'N5'
    },
    {
      ja: 'バイバイ',
      kana: 'ばいばい',
      romaji: 'baibai',
      vi: 'Tạm biệt nha! (Bye bye)',
      aliasesJa: [],
      aliasesVi: ['tạm biệt'],
      nuance: 'Thân mật, thường dùng giữa bạn bè, trẻ em (không dùng với cấp trên)',
      level: 'N5'
    },
    {
      ja: 'さようなら',
      kana: 'さようなら',
      romaji: 'sayounara',
      vi: 'Tạm biệt (khi chia tay thời gian dài)',
      aliasesJa: ['さよなら'],
      aliasesVi: ['tạm biệt'],
      nuance: 'Lưu ý: Trong đời sống ít dùng cho chia tay hằng ngày (hay dùng またね / お先に失礼します)',
      level: 'N5'
    },
    {
      ja: 'おやすみなさいませ',
      kana: 'おやすみなさいませ',
      romaji: 'oyasuminasaimase',
      vi: 'Chúc quý khách ngủ ngon ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ trong khách sạn/ryokan',
      level: 'N4'
    },
    {
      ja: '気をつけてお過ごしください',
      kana: 'きをつけておすごしください',
      romaji: 'ki o tsukete osugoshi kudasai',
      vi: 'Xin hãy bảo trọng và giữ gìn sức khỏe nhé ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Lời chúc cuối email trong mùa dịch hoặc thời tiết khắc nghiệt',
      level: 'N4'
    },
    {
      ja: 'お力になれて嬉しいです',
      kana: 'おちからになれてうれしいです',
      romaji: 'ochikara ni narete ureshii desu',
      vi: 'Tôi rất vui vì đã giúp ích được cho anh/chị ạ',
      aliasesJa: [],
      aliasesVi: ['rất vui vì giúp được bạn'],
      nuance: 'Cách đáp lại lời cảm ơn lịch sự, ấm áp',
      level: 'N4'
    },
    {
      ja: 'どういたしまして、お役に立ててよかったです',
      kana: 'どういたしまして、おやくにたててよかったです',
      romaji: 'dou itashimashite, oyaku ni tatete yokatta desu',
      vi: 'Không có gì đâu ạ, giúp ích được cho bạn là tôi vui rồi',
      aliasesJa: ['お役に立ててよかったです'],
      aliasesVi: [],
      nuance: 'Đáp lại lời cảm ơn tự nhiên, tinh tế',
      level: 'N4'
    },
    {
      ja: '明日は何時に集合ですか',
      kana: 'あしたはなんじにしゅうごうですか',
      romaji: 'ashita wa nanji ni shuugou desu ka',
      vi: 'Ngày mai mấy giờ tập trung vậy ạ?',
      aliasesJa: [],
      aliasesVi: ['ngày mai mấy giờ tập trung'],
      nuance: 'Hỏi lịch hẹn nhóm/công ty',
      level: 'N4'
    },
    {
      ja: 'もうすぐ始まります',
      kana: 'もうすぐはじまります',
      romaji: 'mou sugu hajimarimasu',
      vi: 'Sắp bắt đầu rồi ạ',
      aliasesJa: [],
      aliasesVi: ['sắp bắt đầu rồi'],
      nuance: 'Thông báo trước cuộc họp/sự kiện',
      level: 'N4'
    },
    {
      ja: 'もう終わりました',
      kana: 'もうおわりました',
      romaji: 'mou owarimashita',
      vi: 'Đã xong hết rồi ạ',
      aliasesJa: ['終わりました'],
      aliasesVi: ['xong rồi', 'đã hoàn thành rồi'],
      nuance: 'Báo cáo hoàn tất công việc (Minna Bài 7)',
      level: 'N5'
    },
    {
      ja: 'まだ終わっていません',
      kana: 'まだおわっていません',
      romaji: 'mada owatte imasen',
      vi: 'Vẫn chưa xong ạ',
      aliasesJa: ['まだです'],
      aliasesVi: ['vẫn chưa xong', 'chưa xong ạ'],
      nuance: 'Phủ định hoàn thành dùng まだ〜ていません (tránh dùng まだ〜ませんでした)',
      level: 'N5'
    },
    {
      ja: '気を取り直して頑張りましょう',
      kana: 'きをとりなおしてがんばりましょう',
      romaji: 'ki o torinaoshite ganbarimashou',
      vi: 'Hãy lấy lại tinh thần và cùng cố gắng tiếp nhé!',
      aliasesJa: [],
      aliasesVi: ['lấy lại tinh thần nhé'],
      nuance: 'Động viên sau một thất bại nhỏ',
      level: 'N4'
    },
    {
      ja: 'お口に合うといいのですが',
      kana: 'おくちにあうといいのですが',
      romaji: 'okuchi ni au to ii no desu ga',
      vi: 'Hy vọng món này hợp khẩu vị của anh/chị ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Khiêm tốn khi biếu quà ẩm thực hoặc mời cơm',
      level: 'N4'
    },
    {
      ja: 'お腹がいっぱいです',
      kana: 'おなかがいっぱいです',
      romaji: 'onaka ga ippai desu',
      vi: 'Tôi ăn no căng bụng rồi ạ!',
      aliasesJa: ['お腹いっぱい'],
      aliasesVi: ['no rồi', 'tôi no quá rồi'],
      nuance: 'Bày tỏ đã no (Minna mở rộng)',
      level: 'N5'
    },
    {
      ja: 'とても楽しかったです',
      kana: 'とてもたのしかったです',
      romaji: 'totemo tanoshikatta desu',
      vi: 'Hôm nay thật sự rất vui ạ!',
      aliasesJa: ['楽しかった'],
      aliasesVi: ['rất vui', 'hôm nay vui quá'],
      nuance: 'Cảm ơn sau buổi đi chơi/tiệc (Minna Bài 12)',
      level: 'N5'
    },
    {
      ja: 'また遊びに来てください',
      kana: 'またあそびにきてください',
      romaji: 'mata asobi ni kite kudasai',
      vi: 'Lần sau lại sang chơi nữa nhé ạ!',
      aliasesJa: [],
      aliasesVi: ['lần sau lại đến chơi nhé'],
      nuance: 'Mời khách quay lại chơi',
      level: 'N5'
    },
    {
      ja: 'ぜひ一度日本へ来てください',
      kana: 'ぜひいちどにほんへきてください',
      romaji: 'zehi ichido nihon e kite kudasai',
      vi: 'Nhất định hãy đến Nhật Bản một lần nhé!',
      aliasesJa: [],
      aliasesVi: ['nhất định hãy đến nhật một lần'],
      nuance: 'Lời mời nhiệt tình với phó từ ぜひ',
      level: 'N5'
    },
    {
      ja: 'お先に失礼いたします',
      kana: 'おさきにしつれいいたします',
      romaji: 'osaki ni shitsurei itashimasu',
      vi: 'Tôi xin phép được về trước ạ (Rất trang trọng)',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Khiêm nhường ngữ trang trọng hơn của お先に失礼します',
      level: 'N4'
    },
    {
      ja: '申し訳ございません',
      kana: 'もうしわけございません',
      romaji: 'moushiwake gozaimasen',
      vi: 'Thành thật vô cùng xin lỗi quý khách/anh chị ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ xin lỗi mức độ cao nhất',
      level: 'N4'
    },
    {
      ja: 'お返事ありがとうございます',
      kana: 'おへんじありがとうございます',
      romaji: 'ohenji arigatou gozaimasu',
      vi: 'Cảm ơn bạn đã phản hồi/trả lời ạ',
      aliasesJa: ['ご返信ありがとうございます'],
      aliasesVi: ['cảm ơn đã phản hồi', 'cảm ơn đã trả lời'],
      nuance: 'Mở đầu tin nhắn/email đáp lại phản hồi',
      level: 'N4'
    },
    {
      ja: 'お返事が遅くなってすみません',
      kana: 'おへんじがおそくなってすみません',
      romaji: 'ohenji ga osoku natte sumimasen',
      vi: 'Xin lỗi vì đã trả lời tin nhắn/email muộn ạ',
      aliasesJa: ['返信が遅れてすみません'],
      aliasesVi: ['xin lỗi vì trả lời muộn'],
      nuance: 'Câu mở đầu rất hay dùng khi nhắn tin hoặc viết email trễ',
      level: 'N4'
    },
    {
      ja: '少し考えてみます',
      kana: 'すこしかんがえてみます',
      romaji: 'sukoshi kangaete mimasu',
      vi: 'Để tôi suy nghĩ thêm một chút xem sao ạ',
      aliasesJa: ['考えてみます'],
      aliasesVi: ['để tôi suy nghĩ thêm'],
      nuance: 'Trì hoãn quyết định lịch sự với mẫu 〜てみます (Minna Bài 40)',
      level: 'N4'
    },
    {
      ja: '頑張りましたね',
      kana: 'がんばりましたね',
      romaji: 'ganbarimashita ne',
      vi: 'Bạn đã nỗ lực hết mình rồi nhỉ!',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Ghi nhận sự cố gắng của người khác',
      level: 'N4'
    },
    {
      ja: 'お帰りなさいませ',
      kana: 'おかえりなさいませ',
      romaji: 'okaerinasaimase',
      vi: 'Chào mừng quý khách đã trở về ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ dịch vụ đón khách quay lại',
      level: 'N4'
    },
    {
      ja: 'どういたしまして、気になさらないでください',
      kana: 'どういたしまして、きになさらないでください',
      romaji: 'dou itashimashite, ki ni nasaranaide kudasai',
      vi: 'Không có gì đâu ạ, xin đừng bận tâm nhé',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Lịch sự trọn vẹn',
      level: 'N4'
    },
    {
      ja: 'お待たせしてすみません',
      kana: 'おまたせしてすみません',
      romaji: 'omatase shite sumimasen',
      vi: 'Xin lỗi vì đã để bạn đợi lâu ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Xin lỗi tự nhiên khi đến trễ hẹn',
      level: 'N4'
    },
    {
      ja: 'もう大丈夫です',
      kana: 'もうだいじょうぶです',
      romaji: 'mou daijoubu desu',
      vi: 'Bây giờ tôi ổn rồi ạ / Đủ rồi ạ',
      aliasesJa: [],
      aliasesVi: ['tôi ổn rồi', 'bây giờ ổn rồi'],
      nuance: 'Trấn an người hỏi thăm',
      level: 'N5'
    },
    {
      ja: 'おやすみなさい、いい夢を',
      kana: 'おやすみなさい、いいゆめを',
      romaji: 'oyasuminasai, ii yume o',
      vi: 'Chúc ngủ ngon và mơ đẹp nhé!',
      aliasesJa: ['いい夢を見てね'],
      aliasesVi: ['ngủ ngon mơ đẹp nhé'],
      nuance: 'Lời chúc ngủ ngon ấm áp, tự nhiên',
      level: 'N4'
    },
    {
      ja: '気をつけて行ってきてください',
      kana: 'きをつけていってきてください',
      romaji: 'ki o tsukete itte kite kudasai',
      vi: 'Hãy đi cẩn thận rồi về nhé ạ!',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Tiễn người đi công tác hoặc đi học xa',
      level: 'N4'
    },
    {
      ja: 'お気をつけてお出かけください',
      kana: 'おきをつけておでかけください',
      romaji: 'oki o tsukete odekake kudasai',
      vi: 'Chúc anh/chị ra ngoài thượng lộ bình an ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ tiễn khách/cấp trên đi ra ngoài',
      level: 'N4'
    },
    {
      ja: 'よろしくお願いしますね',
      kana: 'よろしくおねがいしますね',
      romaji: 'yoroshiku onegaishimasu ne',
      vi: 'Trăm sự nhờ bạn nhé!',
      aliasesJa: ['頼みましたよ'],
      aliasesVi: ['nhờ bạn nhé'],
      nuance: 'Thân thiện khi giao việc hoặc nhờ bạn bè giúp',
      level: 'N5'
    },
    {
      ja: 'かしこまりました、少々お待ちください',
      kana: 'かしこまりました、しょうしょうおまちください',
      romaji: 'kashikomarimashita, shoushou omachi kudasai',
      vi: 'Vâng tôi đã rõ, xin quý khách vui lòng đợi một chút ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Câu đáp chuẩn của nhân viên dịch vụ tại Nhật',
      level: 'N4'
    },
    {
      ja: 'すみません、ちょっとお聞きしたいのですが',
      kana: 'すみません、ちょっとおききしたいのですが',
      romaji: 'sumimasen, chotto okiki shitai no desu ga',
      vi: 'Xin lỗi, cho tôi hỏi thăm một chút được không ạ?',
      aliasesJa: ['ちょっとお聞きしてもいいですか'],
      aliasesVi: ['cho tôi hỏi một chút được không'],
      nuance: 'Mở đầu lịch sự khi muốn hỏi đường hoặc hỏi thông tin',
      level: 'N4'
    },
    {
      ja: 'この近くにコンビニはありますか',
      kana: 'このちかくにこんびにありますか',
      romaji: 'kono chikaku ni konbini wa arimasu ka',
      vi: 'Gần đây có cửa hàng tiện lợi nào không ạ?',
      aliasesJa: ['近くにコンビニがありますか'],
      aliasesVi: ['gần đây có cửa hàng tiện lợi không'],
      nuance: 'Minna Bài 10 • Rất hữu ích khi đi du lịch/sinh sống tại Nhật',
      level: 'N5'
    },
    {
      ja: '英語のメニューはありますか',
      kana: 'えいごのめにゅーはありますか',
      romaji: 'eigo no menyuu wa arimasu ka',
      vi: 'Quán có thực đơn tiếng Anh không ạ?',
      aliasesJa: [],
      aliasesVi: ['có menu tiếng anh không'],
      nuance: 'Nhà hàng',
      level: 'N5'
    },
    {
      ja: '別々に払ってもいいですか',
      kana: 'べつべつにはらってもいいですか',
      romaji: 'betsubetsu ni haratte mo ii desu ka',
      vi: 'Chúng tôi thanh toán tách riêng từng người được không ạ?',
      aliasesJa: ['別々にお願いします'],
      aliasesVi: ['tính tiền riêng được không', 'chia hóa đơn riêng'],
      nuance: 'Nhà hàng • Văn hóa chia tiền tại Nhật (割り勘)',
      level: 'N4'
    },
    {
      ja: '領収書をお願いします',
      kana: 'りょうしゅうしょをおねがいします',
      romaji: 'ryoushuusho o onegaishimasu',
      vi: 'Làm ơn xuất cho tôi hóa đơn thanh toán ạ',
      aliasesJa: ['レシートをお願いします'],
      aliasesVi: ['cho tôi xin hóa đơn'],
      nuance: 'Mua sắm / Công tác • 領収書 dùng thanh toán công ty, レシート là biên lai thường',
      level: 'N4'
    },
    {
      ja: '免税はできますか',
      kana: 'めんぜいはできますか',
      romaji: 'menzei wa dekimasu ka',
      vi: 'Cửa hàng có hỗ trợ miễn thuế (Tax-free) không ạ?',
      aliasesJa: [],
      aliasesVi: ['có miễn thuế không'],
      nuance: 'Mua sắm du lịch tại Nhật',
      level: 'N4'
    },
    {
      ja: '試着してもいいですか',
      kana: 'しちゃくしてもいいですか',
      romaji: 'shichaku shite mo ii desu ka',
      vi: 'Tôi mặc thử bộ này có được không ạ?',
      aliasesJa: [],
      aliasesVi: ['tôi mặc thử được không'],
      nuance: 'Cửa hàng quần áo',
      level: 'N4'
    },
    {
      ja: 'もっと大きいサイズはありますか',
      kana: 'もっとおおきいさいずはありますか',
      romaji: 'motto ookii saizu wa arimasu ka',
      vi: 'Có cỡ lớn hơn nữa không ạ?',
      aliasesJa: [],
      aliasesVi: ['có size lớn hơn không'],
      nuance: 'Mua sắm quần áo/giày dép',
      level: 'N5'
    },
    {
      ja: 'もっと小さいサイズはありますか',
      kana: 'もっとちいさいさいずはありますか',
      romaji: 'motto chiisai saizu wa arimasu ka',
      vi: 'Có cỡ nhỏ hơn nữa không ạ?',
      aliasesJa: [],
      aliasesVi: ['có size nhỏ hơn không'],
      nuance: 'Mua sắm quần áo/giày dép',
      level: 'N5'
    },
    {
      ja: 'この電車は東京に行きますか',
      kana: 'このでんしゃはとうきょうにいきますか',
      romaji: 'kono densha wa toukyou ni ikimasu ka',
      vi: 'Chuyến tàu này có đi đến Tokyo không ạ?',
      aliasesJa: [],
      aliasesVi: ['tàu này có đi tokyo không'],
      nuance: 'Hỏi xác nhận tuyến tàu trên sân ga',
      level: 'N5'
    },
    {
      ja: 'どこで乗り換えますか',
      kana: 'どこでのりかえますか',
      romaji: 'doko de norikaemasu ka',
      vi: 'Tôi phải chuyển tàu ở ga nào vậy ạ?',
      aliasesJa: [],
      aliasesVi: ['chuyển tàu ở đâu', 'đổi tàu ở đâu'],
      nuance: 'Đi tàu điện Nhật Bản (Minna Bài 16)',
      level: 'N5'
    },
    {
      ja: '次の駅で降ります',
      kana: 'つぎのえきでおります',
      romaji: 'tsugi no eki de orimasu',
      vi: 'Tôi sẽ xuống ở ga tiếp theo',
      aliasesJa: [],
      aliasesVi: ['tôi xuống ở ga tiếp theo'],
      nuance: 'Lưu ý trợ từ で trước 降ります (Minna Bài 16)',
      level: 'N5'
    },
    {
      ja: '遅れて申し訳ありません',
      kana: 'おくれてもうしわけありません',
      romaji: 'okurete moushiwake arimasen',
      vi: 'Thành thật xin lỗi vì tôi đã đến muộn ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ xin lỗi khi đi trễ cuộc họp/hẹn công việc',
      level: 'N4'
    },
    {
      ja: 'お先に失礼します、お疲れ様でした',
      kana: 'おさきにしつれいします、おつかれさまでした',
      romaji: 'osaki ni shitsurei shimasu, otsukaresama deshita',
      vi: 'Tôi xin phép về trước, hôm nay anh/chị đã vất vả rồi ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Câu chào tan làm chuẩn mực nhất trong văn phòng Nhật Bản',
      level: 'N4'
    },
    {
      ja: 'おやすみなさい、また明日',
      kana: 'おやすみなさい、またあした',
      romaji: 'oyasuminasai, mata ashita',
      vi: 'Chúc ngủ ngon, hẹn gặp lại ngày mai nhé!',
      aliasesJa: [],
      aliasesVi: ['chúc ngủ ngon hẹn gặp lại ngày mai'],
      nuance: 'Lời chào buổi tối ấm áp',
      level: 'N5'
    },
    {
      ja: 'どうぞお大事になさってください',
      kana: 'どうぞおだいじになさってください',
      romaji: 'douzo odaiji ni nasatte kudasai',
      vi: 'Xin anh/chị hãy giữ gìn sức khỏe và mau bình phục ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ hỏi thăm người bệnh lớn tuổi/cấp trên',
      level: 'N4'
    },
    {
      ja: 'ごちそうさまでした、とてもおいしかったです',
      kana: 'ごちそうさまでした、とてもおいしかったです',
      romaji: 'gochisousama deshita, totemo oishikatta desu',
      vi: 'Cảm ơn vì bữa ăn, món ăn rất ngon ạ!',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Khen món ăn sau khi dùng bữa rất được người Nhật trân trọng',
      level: 'N5'
    },
    {
      ja: 'こちらこそよろしくお願いします',
      kana: 'こちらこそよろしくおねがいします',
      romaji: 'kochirakoso yoroshiku onegaishimasu',
      vi: 'Chính tôi mới là người rất mong được anh/chị giúp đỡ ạ',
      aliasesJa: ['こちらこそ'],
      aliasesVi: ['chính tôi mới phải nhờ bạn', 'tôi cũng vậy'],
      nuance: 'Đáp lại lời chào よろしくお願いします một cách lịch sự',
      level: 'N5'
    },
    {
      ja: 'こちらこそありがとうございます',
      kana: 'こちらこそありがとうございます',
      romaji: 'kochirakoso arigatou gozaimasu',
      vi: 'Chính tôi mới phải cảm ơn anh/chị ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Đáp lại lời cảm ơn một cách khiêm nhường',
      level: 'N4'
    },
    {
      ja: 'おっしゃる通りだと思います',
      kana: 'おっしゃるとおりだとおもいます',
      romaji: 'ossharu toori da to omoimasu',
      vi: 'Tôi hoàn toàn đồng ý với điều anh/chị nói ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ tán thành quan điểm',
      level: 'N4'
    },
    {
      ja: 'ちょっと考えさせてください',
      kana: 'ちょっとかんがえさせてください',
      romaji: 'chotto kangaesasete kudasai',
      vi: 'Xin hãy cho tôi thêm chút thời gian suy nghĩ ạ',
      aliasesJa: [],
      aliasesVi: ['cho tôi suy nghĩ một chút'],
      nuance: 'Mẫu sai khiến xin phép 〜させてください (Minna Bài 48)',
      level: 'N4'
    },
    {
      ja: '頑張りましょう',
      kana: 'がんばりましょう',
      romaji: 'ganbarimashou',
      vi: 'Chúng ta cùng cố gắng nhé!',
      aliasesJa: [],
      aliasesVi: ['cùng cố gắng nhé'],
      nuance: 'Cổ vũ tinh thần chung',
      level: 'N5'
    },
    {
      ja: 'お疲れ様でした',
      kana: 'おつかれさまでした',
      romaji: 'otsukaresama deshita',
      vi: 'Hôm nay anh/chị đã vất vả rồi ạ!',
      aliasesJa: [],
      aliasesVi: ['hôm nay vất vả rồi'],
      nuance: 'Dùng sau khi kết thúc công việc, sự kiện hoặc lúc ra về',
      level: 'N5'
    },
    {
      ja: 'いいえ、どういたしまして',
      kana: 'いいえ、どういたしまして',
      romaji: 'iie, dou itashimashite',
      vi: 'Không có gì đâu ạ!',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Đáp lại lời cảm ơn đầy đủ và lịch sự',
      level: 'N5'
    },
    {
      ja: '気をつけて行ってらっしゃいませ',
      kana: 'きをつけていってらっしゃいませ',
      romaji: 'ki o tsukete itterasshaimase',
      vi: 'Chúc quý khách/anh chị đi đường thượng lộ bình an ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ tiễn khách lịch sự',
      level: 'N4'
    },
    {
      ja: 'ごめんなさい、もうしません',
      kana: 'ごめんなさい、もうしません',
      romaji: 'gomennasai, mou shimasen',
      vi: 'Xin lỗi nhé, lần sau mình không làm thế nữa đâu',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Xin lỗi thân mật kèm lời hứa không tái phạm',
      level: 'N5'
    },
    {
      ja: 'またいつか会いましょう',
      kana: 'またいつかあいましょう',
      romaji: 'mata itsuka aimashou',
      vi: 'Hẹn một ngày nào đó chúng ta gặp lại nhé!',
      aliasesJa: [],
      aliasesVi: ['hẹn ngày gặp lại'],
      nuance: 'Lời tạm biệt đầy thiện cảm',
      level: 'N4'
    },
    {
      ja: '今日も一日頑張りましょう',
      kana: 'きょうもいちにちがんばりましょう',
      romaji: 'kyou mo ichinichi ganbarimashou',
      vi: 'Hôm nay chúng ta lại cùng nhau cố gắng nhé!',
      aliasesJa: [],
      aliasesVi: ['chúc một ngày tốt lành'],
      nuance: 'Động viên đầu ngày làm việc',
      level: 'N4'
    },
    {
      ja: '明日は休みだから嬉しいです',
      kana: 'あしたはやすみだからうれしいです',
      romaji: 'ashita wa yasumi dakara ureshii desu',
      vi: 'Vì ngày mai được nghỉ nên tôi thấy vui quá',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Giải thích lý do với 〜だから (Minna Bài 9/20)',
      level: 'N5'
    },
    {
      ja: '日本語がもっと話せるようになりたいです',
      kana: 'にほんごがもっとはなせるようになりたいです',
      romaji: 'nihongo ga motto hanaseru you ni naritai desu',
      vi: 'Tôi muốn nói được tiếng Nhật giỏi hơn nữa',
      aliasesJa: [],
      aliasesVi: ['muốn nói tiếng nhật giỏi hơn'],
      nuance: 'Mẫu thay đổi năng lực 〜ようになる (Minna Bài 36)',
      level: 'N4'
    },
    {
      ja: '毎日練習しています',
      kana: 'まいにちれんしゅうしています',
      romaji: 'mainichi renshuu shite imasu',
      vi: 'Hằng ngày tôi đều đang luyện tập',
      aliasesJa: [],
      aliasesVi: ['tôi luyện tập mỗi ngày'],
      nuance: 'Minna Bài 15',
      level: 'N5'
    },
    {
      ja: 'もう少し安くしてもらえますか',
      kana: 'もうすこしやすくしてもらえますか',
      romaji: 'mou sukoshi yasuku shite moraemasu ka',
      vi: 'Anh/chị có thể giảm giá thêm một chút được không ạ?',
      aliasesJa: ['安くしてください'],
      aliasesVi: ['giảm giá một chút được không'],
      nuance: 'Mặc cả lịch sự (〜てもらえますか)',
      level: 'N4'
    },
    {
      ja: 'これで全部ですか',
      kana: 'これでぜんぶですか',
      romaji: 'kore de zenbu desu ka',
      vi: 'Tổng cộng tất cả chỉ có bấy nhiêu thôi ạ?',
      aliasesJa: ['全部でいくらですか'],
      aliasesVi: ['tổng cộng hết bao nhiêu'],
      nuance: 'Kiểm tra đồ hoặc hỏi tổng tiền khi mua sắm',
      level: 'N5'
    },
    {
      ja: 'お釣りを忘れずに',
      kana: 'おつりをわすれずに',
      romaji: 'otsuri o wasurezu ni',
      vi: 'Đừng quên lấy tiền thừa nhé',
      aliasesJa: ['お釣りです'],
      aliasesVi: ['tiền thừa của bạn'],
      nuance: 'Mua sắm • お釣り là tiền thối lại',
      level: 'N4'
    },
    {
      ja: '助けてくれてありがとう',
      kana: 'たすけてくれてありがとう',
      romaji: 'tasukete kurete arigatou',
      vi: 'Cảm ơn vì đã giúp đỡ mình nhé!',
      aliasesJa: ['手伝ってくれてありがとう'],
      aliasesVi: ['cảm ơn đã giúp mình'],
      nuance: 'Thân mật, chân thành (Minna Bài 24)',
      level: 'N5'
    },
    {
      ja: '教えてくれてありがとうございます',
      kana: 'おしえてくれてありがとうございます',
      romaji: 'oshiete kurete arigatou gozaimasu',
      vi: 'Cảm ơn anh/chị đã chỉ bảo cho tôi ạ',
      aliasesJa: ['教えていただきありがとうございます'],
      aliasesVi: ['cảm ơn đã chỉ bảo'],
      nuance: 'Lịch sự cảm ơn người hướng dẫn mình (Minna Bài 24)',
      level: 'N5'
    },
    {
      ja: 'お待たせして申し訳ありません',
      kana: 'おまたせしてもうしわけありません',
      romaji: 'omatase shite moushiwake arimasen',
      vi: 'Thành thật xin lỗi vì đã để anh/chị phải đợi lâu ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Kính ngữ xin lỗi khi trễ hẹn hoặc phản hồi chậm',
      level: 'N4'
    },
    {
      ja: 'お先にお疲れ様でした',
      kana: 'おさきにおつかれさまでした',
      romaji: 'osaki ni otsukaresama deshita',
      vi: 'Tôi về trước, anh/chị ở lại làm việc vất vả rồi ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Lời chào tan ca ngắn gọn',
      level: 'N4'
    },
    {
      ja: 'また電話しますね',
      kana: 'またでんわしますね',
      romaji: 'mata denwa shimasu ne',
      vi: 'Tôi sẽ gọi lại sau nhé!',
      aliasesJa: [],
      aliasesVi: ['sẽ gọi lại sau nhé'],
      nuance: 'Thân thiện khi kết thúc cuộc gọi',
      level: 'N5'
    },
    {
      ja: 'いい旅を',
      kana: 'いいたびを',
      romaji: 'ii tabi o',
      vi: 'Chúc bạn có chuyến đi thật vui vẻ!',
      aliasesJa: ['楽しい旅行を'],
      aliasesVi: ['chúc đi chơi vui vẻ', 'chúc chuyến đi vui vẻ'],
      nuance: 'Tiễn bạn đi du lịch',
      level: 'N4'
    },
    {
      ja: 'ごゆっくりお休みください',
      kana: 'ごゆっくりおやすみください',
      romaji: 'goyukkuri oyasumi kudasai',
      vi: 'Xin hãy nghỉ ngơi thật thoải mái ạ',
      aliasesJa: [],
      aliasesVi: ['nghỉ ngơi cho khỏe nhé'],
      nuance: 'Chúc ai đó nghỉ ngơi sau ngày dài hoặc khi đang ốm',
      level: 'N4'
    },
    {
      ja: 'どうぞよろしくお願いします',
      kana: 'どうぞよろしくおねがいします',
      romaji: 'douzo yoroshiku onegaishimasu',
      vi: 'Rất hân hạnh và mong nhận được sự giúp đỡ từ anh/chị ạ',
      aliasesJa: [],
      aliasesVi: [],
      nuance: 'Câu kết chuẩn mực trong bài tự giới thiệu (Minna Bài 1)',
      level: 'N5'
    }
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PHRASEBOOK_DATA;
  }
  if (root) {
    root.PHRASEBOOK_DATA = PHRASEBOOK_DATA;
  }
  if (typeof globalThis !== 'undefined') {
    globalThis.PHRASEBOOK_DATA = PHRASEBOOK_DATA;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : (typeof global !== 'undefined' ? global : this)));

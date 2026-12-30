# Tiếng Nhật Cùng Tôi — Nền Tảng Tự Học Minna no Nihongo & Luyện Thi JLPT N5–N4

> **Web App PWA Offline-First · Zero-Framework Vanilla ES6 · Kiến trúc tách rời dữ liệu & logic (Decoupled Data-Logic) · Lá chắn bảo mật đa tầng (Enterprise Defense & Audio Shield)**

**Tiếng Nhật Cùng Tôi** là nền tảng tự học tiếng Nhật toàn diện từ sơ cấp **N5** đến trung sơ cấp **N4** theo giáo trình chuẩn **Minna no Nihongo (50 bài)**, tích hợp luyện nghe **Kaiwa / Mondai**, thi thử **JLPT 50 đề**, phòng lab **Chia thể**, sổ tay ôn tập **SRS**, từ điển thông minh & nhận diện viết tay **AI**, cùng hệ thống đồng bộ tài khoản Google và bảo mật dữ liệu nhiều lớp.

* 🌐 **Tên miền sản xuất mặc định:** `https://tiengnhat-minna.pages.dev`
* 📦 **Kho mã nguồn:** [ngoducthangvna-ui/tiengnhatcungtoi](https://github.com/ngoducthangvna-ui/tiengnhatcungtoi)
* 📱 **Đa nền tảng:** Tối ưu Responsive Desktop & Mobile (`>= 44×44px` touch target), cài đặt được như ứng dụng **PWA Offline-First** (`manifest.json`, `sw.js`) và kèm vỏ đóng gói Android (`android/`).

---

## 1. Hệ Sinh Thái Tính Năng Chi Tiết

| Phân hệ | Quy mô dữ liệu đã kiểm chứng | Mô tả chức năng chính |
| :--- | :--- | :--- |
| **50 Bài Minna no Nihongo** | **50 bài** · `2.840` từ vựng · `2.841` câu ví dụ · `1.554` ví dụ Ngữ pháp V2 · `22` mẫu Ngữ pháp N4+ mở rộng | Đầy đủ Từ vựng (kèm Furigana/Romaji, loại từ, phát âm), Ngữ pháp giải thích chi tiết & đối thoại, Mẫu câu, luyện phản xạ và theo dõi tiến độ hoàn thành từng bài. |
| **Hội thoại (Kaiwa) & Mondai** | **50 bài Kaiwa** · Bài **1–25 Mondai** · `162` tệp MP3 gốc trong `audio/kaiwa/` | Trình phát Audio Sprite theo từng câu thoại đa nhân vật (Sato, Miller, Yamada, Karina, Maria, Santos...), đồ thị cao độ (Pitch Graph), chế độ Zen tối giản và phân tích âm học giọng nói ngoại tuyến (`src/acoustic_analyzer.js`) có ngưỡng im lặng 5 giây. |
| **Luyện thi JLPT N5 & N4** | **50 đề thi** (`25` đề N5 × `67` câu + `25` đề N4 × `70` câu) | Giao diện làm bài chia block thời gian chuẩn JLPT (Từ vựng, Ngữ pháp & Đọc hiểu), đồng hồ đếm ngược, tự động chuyển câu thông minh, khóa phiên chống gian lận khi thoát bài và chấm điểm chuẩn hóa phía máy chủ (`/api/exam/submit`). |
| **Kanji, 191 Bộ Thủ & Flashcard 3D** | **50 bài Kanji** (`1.825` chữ Hán + `1.825` câu ví dụ) · **191 bộ thủ** (`661` mục & ví dụ) | Tra cứu bộ thủ kèm mẹo nhớ, hoạt họa nét viết, thẻ lật 3D theo thuật toán lặp lại ngắt quãng (**Spaced Repetition — SRS**) và chế độ xáo trộn / đặt lại bộ thẻ. |
| **Đọc hiểu (Dokkai)** | **150 đoạn đọc** (50 bài × 3 mức) | Đoạn văn ngắn, trung bình và bảng biểu tìm kiếm thông tin kèm từ vựng trọng tâm, bản dịch đối chiếu và lưu kết quả tự động. |
| **Trắc nghiệm Phản xạ** | **3.500 câu hỏi** (50 bài × 70 câu) | Kết hợp thuật toán sinh phương án nhiễu thông minh (**Lookalike Kanji Distractors**), bài luyện phản xạ nhanh và kiểm tra chuyển đổi Romaji ↔ Kana. |
| **Từ điển Mazii V2 & Viết tay AI** | Tra cứu Việt–Nhật–Kanji + **Phrasebook** & **Reference Hub** | Tìm kiếm thông minh V2 có **tách hậu tố động từ đệ quy (Recursive De-inflection)**, dịch ngữ cảnh, tra cứu Mazii, vẽ chữ Hán trên Canvas nhận diện qua Google Handwriting AI và sổ câu giao tiếp (`data/phrasebook_data.js`, `data/reference_hub_data.js`). |
| **Master Suite V4** | Phòng Lab chia thể · Sổ tay SRS · Streak & Nhiệm vụ ngày | Luyện chia động từ/tính từ (`src/conjugation_engine.js`), ngân hàng lỗi sai & ghi chú cá nhân (`src/notebook_engine.js`), chuỗi ngày học (Daily Streak), bản đồ nhiệt (Heatmap) và nhiệm vụ hằng ngày (`src/analytics_streak_engine.js`). |
| **Tài khoản Google & Đồng bộ** | Google OAuth 2.0 + Gộp tiến độ thông minh | Lưu tiến độ học, lịch sử thi JLPT, từ vựng đã thuộc và ảnh đại diện trên máy chủ (`MINNA_USERS_KV` trên Cloudflare hoặc `MINNA_GOOGLE_DATA_DIR` trên Node.js), hỗ trợ gộp dữ liệu khách/hồ sơ cũ an toàn. |

---

## 2. Kiến Trúc Âm Thanh Đa Tầng (Audio Engine)

Ứng dụng sử dụng hai hệ thống phát âm thanh tách biệt để tối ưu độ tự nhiên, dung lượng tải và khả năng chạy ngoại tuyến:

1. **Âm thanh Hội thoại & Mondai (`audio/kaiwa/`, 162 tệp MP3):**
   - Hỗ trợ **HTTP `206 Partial Content` (`Accept-Ranges: bytes`)** ở cả Cloudflare Worker (`_worker.js`), Node.js (`server.js`) và Service Worker (`sw.js`) để tua chính xác từng mốc câu trên iOS Safari, Android và Desktop.
2. **Âm thanh Học liệu & Luyện tập (`audio/study/`, 82 gói MP3 · `19.483` mốc thời gian trong `data/study_audio_manifest.json`):**
   - Điều phối bởi `src/study_voice_engine.js` theo cơ chế **ưu tiên 3 tầng**:
     1. **Audio Sprite giọng nữ Gemini 3.8** (Web Audio API + LRU Cache tối đa 10 gói đã giải mã).
     2. **Web Speech API giọng nữ tiếng Nhật** (trên trình duyệt hỗ trợ).
     3. **Open JTalk WASM** chạy trực tiếp trong Web Worker (`src/study-voice/v1/synth-worker.js`).
   - Kết hợp `src/audio_engine.js` và `data/audio_prosody_rules.js` để loại bỏ thẻ `<ruby>/<rt>` khi đọc, chuẩn hóa số đếm/từ viết tắt Latinh và điều chỉnh ngữ điệu theo sắc thái câu.
3. **Secure Speech Proxy (`/api/speech`):**
   - Reverse proxy phía Edge/Node giúp tổng hợp giọng nói qua SpeechGen hoặc Edge Neural TTS mà không bao giờ lộ token bí mật ra trình duyệt.

---

## 3. Cấu Trúc Thư Mục Dự Án

```text
.
├── index.html                  # Vỏ ứng dụng chính (SPA Shell, Mobile-first, Cache-busting)
├── app.js                      # Bộ điều phối giao diện, tìm kiếm, điều hướng & lưu trữ
├── style.css                   # Hệ thống giao diện cốt lõi (Glassmorphism, Responsive, Dark/Light)
├── sw.js                       # Service Worker Offline-First (Stale-While-Revalidate + Range 206)
├── manifest.json               # Cấu hình PWA (biểu tượng, theme, standalone)
├── src/                        # 28 tệp engine & renderer tách rời theo domain
│   ├── security_engine.js      # Phòng thủ XSS, IDOR, CSPRNG, HMAC Attestation, AES-256-GCM, Rate Limiter
│   ├── storage_engine.js       # LocalStorage có checksum FNV-1a, chống Prototype Pollution, phân lập namespace
│   ├── auth_engine.js          # Quản lý tài khoản, huy hiệu, XP & đồng bộ tiến độ
│   ├── google_account_engine.js# Luồng đăng nhập & gộp tiến độ Google OAuth phía client
│   ├── audio_engine.js         # Chuẩn hóa văn bản đọc, hồ sơ giọng 25+ nhân vật & ngữ điệu
│   ├── study_voice_engine.js   # Bộ phát Audio Sprite 3 tầng (Sprite -> WebSpeech -> OpenJTalk WASM)
│   ├── study-voice/            # Runtime tổng hợp tiếng Nhật ngoại tuyến (WASM worker)
│   ├── kaiwa_engine.js         # Động cơ hội thoại & Mondai (được bảo vệ chỉ-đọc)
│   ├── exam_engine.js          # Động cơ thi thử JLPT N5-N4, khóa phiên & chấm điểm
│   ├── kanji_engine.js         # Logic Kanji, 191 bộ thủ & Flashcard 3D SRS
│   ├── conjugation_engine.js   # Phòng lab chia thể động từ & tính từ
│   ├── notebook_engine.js      # Sổ tay từ vựng SRS & ngân hàng lỗi sai
│   ├── analytics_streak_engine.js # Theo dõi Streak, Heatmap & Daily Quests
│   ├── dictionary_engine.js    # Từ điển tích hợp, tìm kiếm thông minh V2 & viết tay
│   ├── quick_search_engine.js  # Bộ tìm kiếm nhanh V2 (lịch sử, chấm điểm, DSL, voice header)
│   ├── n4_prep.js              # Phân hệ ôn tập N4 mở rộng (tích hợp StorageEngine & Cloud Sync)
│   ├── acoustic_analyzer.js    # Phân tích âm học phát âm ngoại tuyến
│   └── *_view_renderer.js      # Các bộ kết xuất giao diện tách biệt (Lesson, Kanji, Quiz/Dokkai, Mazii)
├── data/                       # Tệp dữ liệu giáo trình, 50 đề thi JLPT, N4 mở rộng (n4_extension.js), từ điển & audio manifest
├── audio/
│   ├── kaiwa/                  # 162 tệp MP3 hội thoại & Mondai (bảo vệ chỉ-đọc)
│   └── study/                  # 82 gói MP3 Audio Sprite giọng nữ cho học liệu
├── icons/                      # Bộ biểu tượng PWA & Favicon
├── android/                    # Dự án đóng gói ứng dụng Android
├── hidden-crawler-trap/        # Bẫy Honeypot tầng filesystem chống bot cào
├── _worker.js                  # Cloudflare Pages Worker (Edge Security Gateway & API)
├── server.js                   # Máy chủ Node.js độc lập (HTTP, API & Audio Shield)
├── google-account-api.mjs      # Xử lý Google OAuth & lưu trữ hồ sơ người dùng
├── _headers                    # Security & Cache headers cho Cloudflare Pages
├── _routes.json                # Điều phối định tuyến Cloudflare Pages Worker
├── robots.txt                  # Chặn lập chỉ mục /audio/, audio manifest, /api/ và AI crawlers
├── nginx.conf / Caddyfile / .htaccess # Cấu hình Reverse Proxy & Security Headers cho production
├── Dockerfile / docker-compose.yml / ecosystem.config.js # Đóng gói container & PM2
├── SECURITY.md                 # Chính sách an toàn thông tin hệ thống
└── INCIDENT_RESPONSE_RUNBOOK.md# Quy trình ứng phó sự cố an ninh
```

---

## 4. Kiến Trúc Bảo Mật & Lá Chắn Dữ Liệu Âm Thanh

Hệ thống áp dụng chiến lược phòng thủ theo chiều sâu (**Defense-in-Depth**) trên cả tầng ứng dụng, máy chủ Node.js (`server.js`) và Cloudflare Edge (`_worker.js`):

1. **9 HTTP Security Headers chuẩn OWASP / CIS Benchmarks:**
   - Áp dụng đồng nhất trên `_worker.js`, `server.js`, `_headers`, `nginx.conf`, `Caddyfile` và `.htaccess`: `Strict-Transport-Security` (2 năm Preload), `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, `Referrer-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `X-XSS-Protection`.
2. **Bảo vệ dữ liệu âm thanh & Audio Manifest (`/audio/**`, `*.mp3`, `study_audio_manifest.json`, `kaiwa_audio_manifest.json`):**
   - **Chặn tải/mở trực tiếp (`403`):** Từ chối các request mang ngữ cảnh điều hướng trực tiếp (`Sec-Fetch-Mode: navigate`, `Sec-Fetch-Dest: document`, `Sec-Fetch-Site: none`) hoặc thiếu ngữ cảnh ứng dụng hợp lệ.
   - **Kiểm tra `Referer` chặt chẽ:** Phân tích hostname qua `new URL()`, so khớp chính xác tên miền hợp lệ (loại bỏ hoàn toàn kỹ thuật giả mạo subdomain/query string).
   - **Cookie cổng Media ký số HMAC-SHA256 (`minna_media_gate`):** Tự động cấp cookie `HttpOnly; SameSite=Strict` (kèm `Secure` trên HTTPS) khi mở ứng dụng và xác thực hằng số thời gian khi truy xuất media (hỗ trợ bật chế độ bắt buộc cookie qua `REQUIRE_MEDIA_COOKIE=true`).
   - **Giới hạn tốc độ tải âm thanh (`429 Too Many Requests`):** Sliding-window Rate Limiter theo IP (`DEFAULT_AUDIO_RATE_LIMIT = 45` lượt/phút, tùy biến qua `AUDIO_RATE_LIMIT_PER_MIN`).
   - **Header chống lưu trữ công khai & chống lập chỉ mục:** Gắn `X-Robots-Tag: noindex, nofollow, noarchive`, `Content-Disposition: inline`, `Vary: Cookie, Sec-Fetch-Site`, `Cache-Control: private` cho toàn bộ phản hồi `200` và `206`, kết hợp [`robots.txt`](robots.txt).
3. **Bẫy Honeypot chủ động & Chặn Bot / Audio Ripper:**
   - Chặn các User-Agent công cụ tải/cào tự động (`curl`, `Wget`, `HTTrack`, `python-requests`, `Scrapy`, `HeadlessChrome`, `Playwright`, `Puppeteer`, `yt-dlp`, `ffmpeg`, `IDM`, `aria2`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Bytespider`, `CCBot`,...).
   - Bất kỳ IP ngoài nào chạm vào bẫy `/hidden-crawler-trap/` sẽ bị chặn chủ động (`403`, `x-crawler-blocked: true`) trong 1 giờ trên toàn bộ route, bao gồm cả tải âm thanh.
4. **An toàn dữ liệu phía Client (`src/security_engine.js`, `src/storage_engine.js`):**
   - Chống **XSS**, **Prototype Pollution**, **IDOR**, kiểm tra chữ ký nhị phân (Magic Bytes) tệp tải lên, checksum **FNV-1a** bảo vệ LocalStorage và mã hóa **AES-256-GCM**.
   - Chi tiết chính sách và quy trình xử lý sự cố xem tại [SECURITY.md](SECURITY.md) và [INCIDENT_RESPONSE_RUNBOOK.md](INCIDENT_RESPONSE_RUNBOOK.md).

---

## 5. Hướng Dẫn Khởi Chạy & Kiểm Thử

### Khởi chạy bằng Node.js (Khuyên dùng)
Hỗ trợ đầy đủ API chấm thi, Proxy giọng nói, HTTP 206 Byte-Range cho Audio Sprite và lá chắn bảo mật:
```bash
node server.js
# Mặc định lắng nghe tại http://0.0.0.0:3000
```

### Khởi chạy bằng Docker
```bash
docker compose up -d --build
```

### Chạy chỉ giao diện tĩnh cục bộ
```bash
npx serve .
# hoặc
python -m http.server 8080
```
> **Lưu ý:** Khi mở trực tiếp qua `file://`, trình duyệt chỉ hỗ trợ học cục bộ; các API (`/api/*`, đồng bộ Google OAuth, Service Worker) cần chạy qua HTTP/HTTPS server.

### Kiểm thử hồi quy tự động
Hệ thống có **37 bộ kiểm thử hồi quy tự động** (từ Suite 1 đến Suite 38, bao gồm dữ liệu giáo trình, 50 đề thi JLPT, Kaiwa, Acoustic DSP, Study Voice, Security Engine, Red Team Penetration Test, Edge Worker và Audio Data Security):
```bash
node scripts/run_all_regression_tests.js
```

---

## 6. Triển Khai Production & Biến Môi Trường

### Triển khai lên Cloudflare Pages
- Kết nối kho GitHub với Cloudflare Pages (thư mục gốc `/`, không cần bước build).
- `_worker.js` và `_routes.json` tự động xử lý bảo mật biên, HTTP 206 Byte-Range cho MP3, `/api/speech`, `/api/exam/*` và `/api/account/*`.
- Gắn binding KV namespace tên `MINNA_USERS_KV` để lưu trữ bền vững hồ sơ & tiến độ người dùng Google trên Edge.

### Triển khai trên VPS (Node.js + Nginx / Caddy / Apache)
- Chạy `server.js` bằng PM2 (`ecosystem.config.js`) hoặc Docker, đặt sau Reverse Proxy dùng cấu hình mẫu trong [`nginx.conf`](nginx.conf), [`Caddyfile`](Caddyfile) hoặc [`.htaccess`](.htaccess).

### Bảng biến môi trường

| Biến môi trường | Mục đích | Giá trị gợi ý / Ghi chú |
| :--- | :--- | :--- |
| `PORT` | Cổng lắng nghe của `server.js` | `3000` |
| `CANONICAL_DOMAIN` | Tên miền chính thức dùng cho redirect & kiểm tra Referer | `tiengnhat-minna.pages.dev` |
| `MEDIA_SIGNING_KEY` | Khóa ký HMAC-SHA256 cho cookie `minna_media_gate` | Chuỗi bí mật ngẫu nhiên $\ge 32$ ký tự |
| `REQUIRE_MEDIA_COOKIE` | Ép buộc có cookie `minna_media_gate` mới cho tải audio | `'true'` (tùy chọn bật nghiêm ngặt) |
| `AUDIO_RATE_LIMIT_PER_MIN` | Giới hạn số lượt tải audio/manifest mỗi phút / IP | `45` |
| `SPEECHGEN_TOKEN` / `SPEECHGEN_EMAIL` | Thông tin xác thực dịch vụ tổng hợp giọng nói cho `/api/speech` | Lấy từ tài khoản SpeechGen (tùy chọn) |
| `GOOGLE_CLIENT_ID` | OAuth Client ID (loại **Web application**) trên Google Cloud Console | Bắt buộc nếu bật đăng nhập Google |
| `GOOGLE_CLIENT_SECRET` | OAuth Client Secret | Bắt buộc nếu bật đăng nhập Google |
| `GOOGLE_REDIRECT_URI` | URI callback chính xác đã khai báo trên Google Cloud | Ví dụ: `https://ten-mien-cua-ban/api/account/google/callback` |
| `GOOGLE_SESSION_SECRET` | Khóa ký session đăng nhập Google | Chuỗi ngẫu nhiên $\ge 32$ ký tự |
| `MINNA_GOOGLE_DATA_DIR` | Thư mục lưu dữ liệu người dùng Google khi chạy `server.js` | Đường dẫn tuyệt đối có quyền ghi, nằm **ngoài** thư mục web |

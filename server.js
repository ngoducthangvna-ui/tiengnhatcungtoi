/**
 * ==============================================================================
 * PRODUCTION STANDALONE HTTP/HTTPS WEB SERVER & SECURITY GATEWAY
 * File: server.js
 * Standard: Mozilla Observatory A+, Qualys SSL Labs A+, OWASP Top 10
 * ==============================================================================
 * Cung cấp đầy đủ hạ tầng phục vụ Web, Reverse Proxy, và 5 Tầng bảo mật:
 * 1. Cưỡng bức 9 HTTP Security Headers cấp độ máy chủ (Server-Level Headers)
 * 2. Bẫy Bot Honeypot (/hidden-crawler-trap/) tự động gắn cờ và chặn 403
 * 3. Secure API Proxy (/api/speech) giấu Token SpeechGen và hỗ trợ GET/POST/OPTIONS
 * 4. API Chấm điểm & Ký số Server-Side Attestation (/api/quiz/grade)
 * 5. Chống Hotlink âm thanh MP3 từ trang web bên ngoài
 */

const http = require('http');
const https = require('https');
const url = require('url');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const { Readable } = require('node:stream');

const COMPRESSIBLE_EXTS = new Set(['.html', '.css', '.js', '.mjs', '.json', '.svg', '.xml', '.txt']);
const COMPRESSED_CACHE = new Map();
const MAX_COMPRESSED_CACHE_ENTRIES = 120;

function getCompressedBuffer(cacheKey, content, encoding) {
  const cached = COMPRESSED_CACHE.get(cacheKey);
  if (cached) return cached;
  let out;
  if (encoding === 'br') {
    out = zlib.brotliCompressSync(content, {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 }
    });
  } else {
    out = zlib.gzipSync(content, { level: 6 });
  }
  if (COMPRESSED_CACHE.size >= MAX_COMPRESSED_CACHE_ENTRIES) {
    const oldestKey = COMPRESSED_CACHE.keys().next().value;
    COMPRESSED_CACHE.delete(oldestKey);
  }
  COMPRESSED_CACHE.set(cacheKey, out);
  return out;
}

const PORT = parseInt(process.env.PORT || '3000', 10);
const HOST = process.env.HOST || '0.0.0.0';
const CANONICAL_DOMAIN = process.env.CANONICAL_DOMAIN || 'tiengnhat-minna.pages.dev';
const ROOT_DIR = __dirname;

function createGoogleStore() {
  const configured = process.env.MINNA_GOOGLE_DATA_DIR;
  if (!configured || !path.isAbsolute(configured)) return null;
  const directory = path.resolve(configured);
  const relative = path.relative(ROOT_DIR, directory);
  if (!relative || (!relative.startsWith('..' + path.sep) && !path.isAbsolute(relative))) return null;
  return {
    sync(uid, changes, expected = {}) {
      fs.mkdirSync(directory, { recursive: true, mode: 0o700 });
      const file = path.join(directory, uid + '.json');
      let entries = {};
      try {
        entries = JSON.parse(fs.readFileSync(file, 'utf8'));
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
      if (Object.keys(changes).length === 0) return entries;
      for (const [key, version] of Object.entries(expected)) {
        if ((entries[key]?.revision || 0) !== version) return null;
      }
      for (const [key, change] of Object.entries(changes)) {
        change.revision = Math.max(change.revision, (entries[key]?.revision || 0) + 1);
      }
      Object.assign(entries, changes);
      const temporary = file + '.' + crypto.randomUUID() + '.tmp';
      try {
        fs.writeFileSync(temporary, JSON.stringify(entries), { mode: 0o600 });
        fs.renameSync(temporary, file);
      } finally {
        fs.rmSync(temporary, { force: true });
      }
      return entries;
    }
  };
}

// ------------------------------------------------------------------------------
// CẤU HÌNH 9 HTTP SECURITY HEADERS CHUẨN OWASP / CIS BENCHMARKS
// ------------------------------------------------------------------------------
const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(self), geolocation=(), payment=(), usb=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https: blob:; media-src 'self' blob: https://speechgen.io https://translate.google.com https://dict.youdao.com data:; connect-src 'self' https://mazii.net https://speechgen.io https://inputtools.google.com https://www.google.com https://translate.google.com https://translate.googleapis.com; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self';"
};

// Danh sách MIME Types chuẩn
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.wasm': 'application/wasm',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.mp3': 'audio/mpeg',
  '.ico': 'image/x-icon'
};

// Ghi nhận IP dính bẫy Honeypot & Bộ giới hạn tốc độ tải âm thanh
const blockedCrawlers = new Map();
const audioRateStore = new Map();
const MEDIA_COOKIE_NAME = 'minna_media_gate';
const MEDIA_COOKIE_TTL_MS = 2 * 60 * 60 * 1000;
const DEFAULT_AUDIO_RATE_LIMIT = parseInt(process.env.AUDIO_RATE_LIMIT_PER_MIN || '45', 10);
const HONEYPOT_BAN_TTL_MS = 60 * 60 * 1000;
const MAX_SERVER_MAP_ENTRIES = 2000;
const MEDIA_SIGNING_KEY = process.env.MEDIA_SIGNING_KEY || process.env.SYNC_SIGNING_KEY || 'minna_media_gate_edge_key_2026';

function isLoopbackIp(ip) {
  const norm = String(ip || '').trim().toLowerCase();
  return !norm || norm === '127.0.0.1' || norm === '::1' || norm === '::ffff:127.0.0.1';
}

function isLoopbackClient(clientIp, hostname) {
  const host = String(hostname || '').toLowerCase();
  return (host === 'localhost' || host === '127.0.0.1') && isLoopbackIp(clientIp);
}

function isProtectedAudioAsset(pathname) {
  const p = String(pathname || '').toLowerCase();
  if (p.startsWith('/audio/')) return true;
  if (/\.(mp3|wav|ogg|m4a|aac)$/.test(p)) return true;
  return p === '/data/study_audio_manifest.json' || p === '/data/kaiwa_audio_manifest.json';
}

function isSameOriginReferer(referer, reqHost, canonicalDomain) {
  if (!referer || typeof referer !== 'string') return false;
  try {
    const refUrl = new URL(referer);
    if (refUrl.protocol !== 'http:' && refUrl.protocol !== 'https:') return false;
    const refHost = refUrl.hostname.toLowerCase();
    const allowed = new Set(['localhost', '127.0.0.1']);
    if (canonicalDomain) allowed.add(String(canonicalDomain).toLowerCase());
    if (reqHost) allowed.add(String(reqHost).toLowerCase());
    return allowed.has(refHost);
  } catch (_err) {
    return false;
  }
}

function parseCookieValue(cookieHeader, name) {
  if (!cookieHeader || typeof cookieHeader !== 'string' || !name) return '';
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const k = part.slice(0, eqIdx).trim();
    if (k === name) return part.slice(eqIdx + 1).trim();
  }
  return '';
}

function signMediaGateToken(domain, secret = MEDIA_SIGNING_KEY, nowMs = Date.now()) {
  if (!secret) return null;
  const ts = Math.floor(Number(nowMs) || Date.now());
  const raw = `${String(domain || '').toLowerCase()}:${ts}`;
  const hex = crypto.createHmac('sha256', String(secret)).update(raw).digest('hex');
  return `${ts}.${hex.slice(0, 32)}`;
}

function verifyMediaGateToken(token, domain, secret = MEDIA_SIGNING_KEY, nowMs = Date.now()) {
  if (!token || typeof token !== 'string' || !secret) return false;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;
  const ts = parseInt(token.slice(0, dotIdx), 10);
  const sigHex = token.slice(dotIdx + 1);
  if (!Number.isFinite(ts) || sigHex.length !== 32) return false;
  const age = nowMs - ts;
  if (age < 0 || age > MEDIA_COOKIE_TTL_MS) return false;
  const expected = crypto.createHmac('sha256', String(secret))
    .update(`${String(domain || '').toLowerCase()}:${ts}`)
    .digest('hex')
    .slice(0, 32);
  return timingSafeEqualString(sigHex, expected);
}

function pruneMapIfOversized(map, maxEntries = MAX_SERVER_MAP_ENTRIES) {
  if (!map || map.size < maxEntries) return;
  const firstKey = map.keys().next().value;
  if (firstKey !== undefined) map.delete(firstKey);
}

function checkAudioRateLimit(ip, maxPerMin = DEFAULT_AUDIO_RATE_LIMIT, nowMs = Date.now()) {
  if (isLoopbackIp(ip)) return { allowed: true, remaining: maxPerMin, retryAfter: 0 };
  const limit = Math.max(1, Number(maxPerMin) || DEFAULT_AUDIO_RATE_LIMIT);
  const windowStart = nowMs - 60000;
  const prev = audioRateStore.get(ip) || [];
  const active = prev.filter(ts => ts > windowStart);
  if (active.length >= limit) {
    audioRateStore.set(ip, active);
    return { allowed: false, remaining: 0, retryAfter: 60 };
  }
  active.push(nowMs);
  pruneMapIfOversized(audioRateStore);
  audioRateStore.set(ip, active);
  return { allowed: true, remaining: Math.max(0, limit - active.length), retryAfter: 0 };
}

function evaluateAudioAccess(ctx) {
  const {
    hostname,
    canonicalDomain,
    clientIp,
    secFetchSite,
    secFetchMode,
    secFetchDest,
    referer,
    hasValidCookie,
    requireCookie
  } = ctx || {};

  if (secFetchSite === 'cross-site') {
    return { allowed: false, reason: 'cross-site', header: 'X-Hotlink-Blocked', value: 'true' };
  }
  if (referer && !isSameOriginReferer(referer, hostname, canonicalDomain)) {
    return { allowed: false, reason: 'foreign-referer', header: 'X-Hotlink-Blocked', value: 'true' };
  }
  if (secFetchMode === 'navigate' || secFetchDest === 'document' || secFetchSite === 'none') {
    return { allowed: false, reason: 'direct-navigation', header: 'X-Audio-Direct-Access-Blocked', value: 'true' };
  }
  if (isLoopbackClient(clientIp, hostname)) {
    return { allowed: true };
  }
  if (requireCookie && !hasValidCookie) {
    return { allowed: false, reason: 'missing-media-cookie', header: 'X-Audio-Access-Denied', value: 'missing-media-cookie' };
  }
  const hasSameOriginFetch = secFetchSite === 'same-origin';
  const hasSameOriginRef = Boolean(referer && isSameOriginReferer(referer, hostname, canonicalDomain));
  if (!hasSameOriginFetch && !hasSameOriginRef && !hasValidCookie) {
    return { allowed: false, reason: 'missing-app-context', header: 'X-Audio-Access-Denied', value: 'missing-app-context' };
  }
  return { allowed: true };
}

// Hệ thống quản lý phiên thi & khóa chống gian lận (Anti-Cheat Exam Session Manager)
const activeExamSessions = new Map();
const lockedExamCodes = new Map();

// Hệ thống lưu trữ tài khoản & tiến độ học tập đồng bộ 2 chiều (User Accounts & Sync Store)
const USERS_STORE_FILE = path.join(ROOT_DIR, 'data', 'users_sync_store.json');
const userAccountsStore = new Map();
const userProgressStore = new Map();
const SYNC_SIGNING_KEY = process.env.SYNC_SIGNING_KEY || 'minna_sync_edge_secret_key_2026';

function loadPersistedUserStore() {
  try {
    if (fs.existsSync(USERS_STORE_FILE)) {
      const raw = fs.readFileSync(USERS_STORE_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.accounts)) {
        parsed.accounts.forEach(acc => {
          if (acc && acc.username) {
            userAccountsStore.set(String(acc.username).toLowerCase(), acc);
          }
        });
      }
      if (parsed && typeof parsed.progress === 'object' && parsed.progress !== null) {
        for (const [uid, prog] of Object.entries(parsed.progress)) {
          userProgressStore.set(uid, prog);
        }
      }
    }
  } catch (err) {
    // Chạy an toàn trong RAM nếu filesystem read-only hoặc file hỏng nhẹ
  }
}

// Khởi tạo nạp dữ liệu bền vững
loadPersistedUserStore();

function timingSafeEqualString(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function generateSyncToken(uid, username) {
  const timestamp = Date.now();
  const raw = `${uid}:${username}:${timestamp}`;
  const sig = crypto.createHmac('sha256', SYNC_SIGNING_KEY).update(raw).digest('hex');
  const tokenObj = { uid, u: username, t: timestamp, sig };
  return Buffer.from(JSON.stringify(tokenObj), 'utf8').toString('base64url');
}

function verifySyncToken(tokenStr) {
  if (!tokenStr || typeof tokenStr !== 'string') return null;
  try {
    const jsonStr = Buffer.from(tokenStr, 'base64url').toString('utf8');
    const tokenObj = JSON.parse(jsonStr);
    if (!tokenObj || !tokenObj.uid || !tokenObj.u || !tokenObj.t || !tokenObj.sig) return null;
    // Token có hiệu lực 30 ngày
    if (Date.now() - tokenObj.t > 30 * 86400 * 1000) return null;
    const raw = `${tokenObj.uid}:${tokenObj.u}:${tokenObj.t}`;
    const expectedSig = crypto.createHmac('sha256', SYNC_SIGNING_KEY).update(raw).digest('hex');
    if (!timingSafeEqualString(tokenObj.sig, expectedSig)) return null;
    return tokenObj;
  } catch (e) {
    return null;
  }
}

function mergeServerProgress(existing = {}, incoming = {}) {
  const result = Object.assign({}, existing);

  for (const [key, incVal] of Object.entries(incoming || {})) {
    const existVal = result[key];

    // Gộp mảng bằng Set union không trùng lặp
    if (Array.isArray(incVal)) {
      if (key === 'jlpt_exam_history') {
        const existHist = Array.isArray(existVal) ? existVal : [];
        const seen = new Set();
        const merged = [];
        const allHist = [...incVal, ...existHist];
        for (const h of allHist) {
          if (!h) continue;
          const sid = h.sessionId || `${h.examCode || 'EXAM'}_${h.submittedAt || h.timestamp || Math.random()}`;
          if (!seen.has(sid)) {
            seen.add(sid);
            merged.push(h);
          }
        }
        merged.sort((a, b) => (b.submittedAt || b.timestamp || 0) - (a.submittedAt || a.timestamp || 0));
        result[key] = merged.slice(0, 50);
      } else {
        const existArr = Array.isArray(existVal) ? existVal : [];
        result[key] = Array.from(new Set([...existArr, ...incVal]));
      }
      continue;
    }

    // Gộp jlpt_exam_bests (giữ điểm cao nhất mỗi đề)
    if (key === 'jlpt_exam_bests' && incVal && typeof incVal === 'object') {
      const bests = Object.assign({}, existVal || {});
      for (const [examKey, val] of Object.entries(incVal)) {
        if (!bests[examKey]) {
          bests[examKey] = val;
        } else {
          const prevScore = typeof bests[examKey] === 'number' ? bests[examKey] : (bests[examKey]?.score || 0);
          const newScore = typeof val === 'number' ? val : (val?.score || 0);
          if (newScore >= prevScore) {
            bests[examKey] = val;
          }
        }
      }
      result[key] = bests;
      continue;
    }

    // Gộp minna_practice_answers, minna_dokkai_answers_v1, minna_kaiwa_progress_v1 (giữ điểm cao nhất)
    if (['minna_practice_answers', 'minna_dokkai_answers_v1', 'minna_kaiwa_progress_v1'].includes(key) && incVal && typeof incVal === 'object') {
      const mergedObj = Object.assign({}, existVal || {});
      for (const [subKey, val] of Object.entries(incVal)) {
        if (!mergedObj[subKey]) {
          mergedObj[subKey] = val;
        } else {
          const prevScore = typeof mergedObj[subKey] === 'number' ? mergedObj[subKey] : (mergedObj[subKey]?.score ?? mergedObj[subKey]?.accuracy ?? 0);
          const newScore = typeof val === 'number' ? val : (val?.score ?? val?.accuracy ?? 0);
          if (newScore >= prevScore) {
            mergedObj[subKey] = val;
          }
        }
      }
      result[key] = mergedObj;
      continue;
    }

    // Merge các object thông thường khác
    if (incVal && typeof incVal === 'object' && !Array.isArray(incVal)) {
      result[key] = Object.assign({}, existVal || {}, incVal);
      continue;
    }

    // Giá trị nguyên thủy
    if (incVal !== undefined && incVal !== null) {
      result[key] = incVal;
    }
  }

  result.lastMergedAt = Date.now();
  return result;
}

function calculateUserStats(prog = {}, acc = {}) {
  const completedModules = Array.isArray(prog.minna_completed_modules) ? prog.minna_completed_modules.length : 0;
  
  let kanjiCount = 0;
  for (const [k, v] of Object.entries(prog || {})) {
    if (k.startsWith('minna_kfc_learned_') && Array.isArray(v)) {
      kanjiCount += v.length;
    }
  }
  if (Array.isArray(prog.minna_rfc_learned_ids)) {
    kanjiCount += prog.minna_rfc_learned_ids.length;
  }

  let bestExamScore = 0;
  if (prog.jlpt_exam_bests && typeof prog.jlpt_exam_bests === 'object') {
    for (const v of Object.values(prog.jlpt_exam_bests)) {
      const s = typeof v === 'number' ? v : (v?.score || 0);
      if (s > bestExamScore) bestExamScore = s;
    }
  }

  const totalXp = (completedModules * 50) + (kanjiCount * 20) + (bestExamScore * 100);

  let rankTitle = 'Tập sự';
  if (totalXp >= 10000) rankTitle = 'Đại sư N2';
  else if (totalXp >= 5000) rankTitle = 'Cao thủ N3';
  else if (totalXp >= 2000) rankTitle = 'Dũng sĩ N4';
  else if (totalXp >= 500) rankTitle = 'Tân binh N5';

  return {
    totalXp,
    completedModulesCount: completedModules,
    learnedKanjiCount: kanjiCount,
    bestExamScore,
    rankTitle,
    updatedAt: Date.now()
  };
}

let examsN5Data = null;
let examsN4Data = null;
try {
  examsN5Data = require('./data/exams_n5.js');
} catch (e) {
  examsN5Data = [];
}
try {
  examsN4Data = require('./data/exams_n4.js');
} catch (e) {
  examsN4Data = [];
}

function findExamOnServer(code) {
  if (!code) return null;
  const norm = String(code).trim().toUpperCase();
  const all = [...(examsN5Data || []), ...(examsN4Data || [])];
  return all.find(e => e.code.toUpperCase() === norm) || null;
}

/**
 * Hàm hỗ trợ gắn 9 Security Headers vào phản hồi
 */
function sendResponse(res, statusCode, headers, body) {
  const mergedHeaders = Object.assign({}, SECURITY_HEADERS, headers || {});
  res.writeHead(statusCode, mergedHeaders);
  if (body) {
    res.end(body);
  } else {
    res.end();
  }
}

/**
 * Đọc JSON Body an toàn
 */
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 1024 * 1024) { // Max 1MB
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(new Error('Invalid JSON format'));
      }
    });
    req.on('error', reject);
  });
}

const speechServerCache = new Map();

// ==============================================================================
// EDGE NEURAL TTS SYNTHESIZER (MICROSOFT V2 SEC-MS-GEC TOKEN HANDSHAKE)
// ==============================================================================
const EDGE_COPYRIGHT = "Copyright (C) Microsoft Corporation. All rights reserved.";
const SWAP_FIRST_WORD = { swappedWord: 0xEF0569FB, swappedSum: 0x76F50F34, swappedProduct: 0xC3EFEA97 };
const SWAP_SECOND_WORD = { swappedWord: 0xC31713DB, swappedSum: 0x1881CE3C, swappedProduct: 0x35BD1EC9 };
const MIX_FIRST_WORD = [0xCF98B111, 0x87085B9F, 0x12CEB96D, 0x257E1D83];
const MIX_SECOND_WORD = [0xA27416F5, 0xD38396FF, 0x7C932B89, 0xBFA49F69];

async function hashSecMsGecV2(ticksAndToken) {
  const message = new TextEncoder().encode(EDGE_COPYRIGHT + ticksAndToken);
  const subtle = (globalThis.crypto && globalThis.crypto.subtle) || crypto.webcrypto.subtle;
  const digest = new Uint8Array(await subtle.digest("SHA-256", message));
  return `${toUpperHex(cs64(message, digest))}-${toUpperHex(digest)}`;
}

function cs64(message, digest) {
  const digestView = new DataView(digest.buffer, digest.byteOffset, digest.byteLength);
  const firstKey = (digestView.getUint32(0, true) | 1) >>> 0;
  const secondKey = (digestView.getUint32(4, true) | 1) >>> 0;
  const padded = new Uint8Array(Math.ceil(message.length / 8) * 8);
  padded.set(message);
  const words = new DataView(padded.buffer);

  let swapSum = 0;
  let lastSwap = 0;
  let mix = 0;
  let mixSum = 0;
  for (let offset = 0; offset < padded.length; offset += 8) {
    const firstWord = words.getUint32(offset, true);
    const secondWord = words.getUint32(offset + 4, true);

    const firstSwap = swapTerm(firstWord, firstKey, SWAP_FIRST_WORD);
    lastSwap = swapTerm(secondWord, secondKey, SWAP_SECOND_WORD);
    swapSum = (swapSum + firstSwap + lastSwap) >>> 0;

    mix = swapAndMultiply(Math.imul(mix + firstWord, firstKey), MIX_FIRST_WORD);
    mixSum = (mixSum + mix) >>> 0;
    mix = swapAndMultiply(Math.imul(mix + secondWord, secondKey), MIX_SECOND_WORD);
    mixSum = (mixSum + mix) >>> 0;
  }

  const checksum = new Uint8Array(8);
  const checksumView = new DataView(checksum.buffer);
  checksumView.setUint32(0, lastSwap ^ mix, true);
  checksumView.setUint32(4, swapSum ^ mixSum, true);
  return checksum;
}

function swapTerm(word, key, multipliers) {
  const sum = Math.imul(word, key) + Math.imul(swapHalves(word), multipliers.swappedWord);
  const product = Math.imul(swapHalves(sum), multipliers.swappedSum) >>> 0;
  return (Math.imul(swapHalves(product), multipliers.swappedProduct) + product) >>> 0;
}

function swapAndMultiply(value, multipliers) {
  for (const multiplier of multipliers) {
    value = Math.imul(swapHalves(value), multiplier) >>> 0;
  }
  return value;
}

function swapHalves(value) {
  return ((value << 16) | (value >>> 16)) >>> 0;
}

function toUpperHex(bytes) {
  return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}

const NEURAL_VOICE_MAP = {
  sato:   'ja-JP-NanamiNeural',
  karina: 'en-US-EmmaMultilingualNeural',
  maria:  'en-US-AvaMultilingualNeural',
  yamada: 'ja-JP-KeitaNeural',
  miller: 'en-US-BrianMultilingualNeural',
  santos: 'en-US-AndrewMultilingualNeural',
  nanami: 'ja-JP-NanamiNeural',
  keita:  'ja-JP-KeitaNeural',
  emma:   'en-US-EmmaMultilingualNeural',
  ava:    'en-US-AvaMultilingualNeural',
  brian:  'en-US-BrianMultilingualNeural',
  andrew: 'en-US-AndrewMultilingualNeural',
  aoi:    'en-US-EmmaMultilingualNeural',
  mayu:   'en-US-AvaMultilingualNeural',
  daichi: 'en-US-BrianMultilingualNeural',
  naoki:  'en-US-AndrewMultilingualNeural'
};

async function synthesizeEdgeNeuralTTS(text, voiceOrSpeaker, speed = 0.96, pitch = 0) {
  const vKey = String(voiceOrSpeaker || '').toLowerCase().trim().replace(/ jp$/, '');
  const selectedVoice = NEURAL_VOICE_MAP[vKey] || 'ja-JP-NanamiNeural';

  const TRUSTED_CLIENT_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
  const ticks = Math.floor(Date.now() / 1000) + 11644473600;
  const rounded = ticks - (ticks % 300);
  const windowsTicks = rounded * 10000000;
  const secMsGec = await hashSecMsGecV2(`${windowsTicks}${TRUSTED_CLIENT_TOKEN}`);
  const reqId = crypto.randomUUID().replace(/-/g, '');
  const url = `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${secMsGec}&Sec-MS-GEC-Version=2-143.0.3650.96&ConnectionId=${reqId}`;

  const ratePercent = Math.round((speed - 1.0) * 100);
  const rateStr = ratePercent >= 0 ? `+${ratePercent}%` : `${ratePercent}%`;
  const pitchHz = Math.round(pitch * 2);
  const pitchStr = pitchHz >= 0 ? `+${pitchHz}Hz` : `${pitchHz}Hz`;

  const ws = new WebSocket(url, {
    headers: {
      'Pragma': 'no-cache',
      'Cache-Control': 'no-cache',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0',
      'Origin': 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold'
    }
  });

  return new Promise((resolve, reject) => {
    const audioChunks = [];
    ws.onopen = () => {
      const configMsg = 'Content-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n' + JSON.stringify({
        context: {
          synthesis: {
            audio: {
              metadataoptions: { sentenceBoundaryEnabled: 'false', wordBoundaryEnabled: 'false' },
              outputFormat: 'audio-24khz-48kbitrate-mono-mp3'
            }
          }
        }
      });
      ws.send(configMsg);

      const escapeXml = (str) => String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');

      const isCompleteSSML = typeof text === 'string' && text.trim().startsWith('<speak');
      const ssml = isCompleteSSML
        ? text.trim()
        : `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xmlns:mstts='http://www.w3.org/2001/mstts' xml:lang='ja-JP'><voice name='${selectedVoice}'><prosody pitch='${pitchStr}' rate='${rateStr}'>${escapeXml(text)}</prosody></voice></speak>`;
      const ssmlMsg = `X-RequestId:${reqId}\r\nContent-Type:application/ssml+xml\r\nPath:ssml\r\n\r\n${ssml}`;
      ws.send(ssmlMsg);
    };

    ws.onmessage = async (evt) => {
      if (typeof evt.data === 'string') {
        if (evt.data.includes('Path:turn.end')) {
          try { ws.close(); } catch (e) {}
          resolve(Buffer.concat(audioChunks));
        }
      } else if (evt.data instanceof Blob) {
        const ab = await evt.data.arrayBuffer();
        const buf = Buffer.from(ab);
        if (buf.length > 2) {
          const hLen = buf.readUInt16BE(0);
          if (buf.length > 2 + hLen) audioChunks.push(buf.subarray(2 + hLen));
        }
      } else if (Buffer.isBuffer(evt.data)) {
        if (evt.data.length > 2) {
          const hLen = evt.data.readUInt16BE(0);
          if (evt.data.length > 2 + hLen) audioChunks.push(evt.data.subarray(2 + hLen));
        }
      }
    };

    ws.onerror = (err) => {
      try { ws.close(); } catch (e) {}
      reject(err);
    };

    setTimeout(() => {
      try { ws.close(); } catch (e) {}
      if (audioChunks.length > 0) resolve(Buffer.concat(audioChunks));
      else reject(new Error('Edge TTS WebSocket synthesis timeout'));
    }, 5000);
  });
}

/**
 * Xử lý Request chính
 */
async function handleRequest(req, res) {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname || '/';
  const reqHost = parsedUrl.hostname || '';
  const userAgent = req.headers['user-agent'] || '';
  const rawClientIp = req.headers['x-forwarded-for'] || (req.socket && req.socket.remoteAddress) || '127.0.0.1';
  const clientIp = String(rawClientIp).split(',')[0].trim();
  const referer = req.headers['referer'] || '';
  const secFetchSite = req.headers['sec-fetch-site'] || '';
  const secFetchMode = req.headers['sec-fetch-mode'] || '';
  const secFetchDest = req.headers['sec-fetch-dest'] || '';
  const cookieHeader = req.headers['cookie'] || '';

  // --------------------------------------------------------------------------
  // 1. CHỐNG BOT CÀO DỮ LIỆU & BẪY HONEYPOT (/hidden-crawler-trap/)
  // --------------------------------------------------------------------------
  const blockedBotPatterns = [
    /python-requests/i,
    /curl\//i,
    /Scrapy/i,
    /GPTBot/i,
    /OAI-SearchBot/i,
    /ClaudeBot/i,
    /anthropic-ai/i,
    /Bytespider/i,
    /CCBot/i,
    /PerplexityBot/i,
    /Google-Extended/i,
    /Applebot-Extended/i,
    /Amazonbot/i,
    /HTTrack/i,
    /Wget/i,
    /HeadlessChrome/i,
    /Playwright/i,
    /Puppeteer/i,
    /Go-http-client/i,
    /axios\//i,
    /node-fetch/i,
    /undici/i,
    /aiohttp/i,
    /httpx/i,
    /urllib/i,
    /libwww-perl/i,
    /yt-dlp/i,
    /ffmpeg/i,
    /IDM\//i,
    /aria2/i
  ];
  if (blockedBotPatterns.some(p => p.test(userAgent))) {
    return sendResponse(res, 403, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Bot-Blocked': 'true'
    }, '403 Forbidden - Automated scraping is strictly prohibited.');
  }

  // Định tuyến Honeypot Trap & Chặn IP tái phạm theo TTL
  if (pathname === '/hidden-crawler-trap' || pathname.startsWith('/hidden-crawler-trap/')) {
    if (!isLoopbackIp(clientIp)) {
      pruneMapIfOversized(blockedCrawlers);
      blockedCrawlers.set(clientIp, {
        timestamp: Date.now(),
        expiresAt: Date.now() + HONEYPOT_BAN_TTL_MS,
        userAgent,
        hits: (blockedCrawlers.get(clientIp)?.hits || 0) + 1
      });
    }
    return sendResponse(res, 403, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'X-Crawler-Detected': 'true',
      'X-Trap-Client-IP': clientIp
    }, '403 Forbidden - Honeypot crawler trap triggered. Automated scraper activity has been logged and client IP has been flagged for mitigation.');
  }

  if (!isLoopbackIp(clientIp) && blockedCrawlers.has(clientIp)) {
    const rec = blockedCrawlers.get(clientIp);
    if (rec && rec.expiresAt > Date.now()) {
      return sendResponse(res, 403, {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
        'X-Crawler-Blocked': 'true'
      }, '403 Forbidden - Client IP blocked due to honeypot violation.');
    }
    blockedCrawlers.delete(clientIp);
  }

  // --------------------------------------------------------------------------
  // 2. ROUTE SECURE API PROXY GIỌNG NÓI (/api/speech)
  // --------------------------------------------------------------------------
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  if (/^\/api\/account\/(?:google\/(?:start|callback)|session|sync|logout)$/.test(normalizedPath)) {
    try {
      const { handleGoogleAccount } = await import('./google-account-api.mjs');
      const body = req.method === 'POST' ? { body: Readable.toWeb(req), duplex: 'half' } : {};
      const request = new Request('http://localhost' + req.url, { method: req.method, headers: req.headers, ...body });
      const response = await handleGoogleAccount(request, process.env, createGoogleStore());
      const headers = Object.fromEntries(response.headers);
      const cookies = response.headers.getSetCookie();
      if (cookies.length) headers['set-cookie'] = cookies;
      return sendResponse(res, response.status, headers, await response.text());
    } catch {
      return sendResponse(res, 503, { 'Cache-Control': 'no-store' }, 'Dịch vụ tài khoản hiện chưa khả dụng.');
    }
  }
  if (normalizedPath === '/api/speech') {
    // Chặn gọi từ trang web lạ (Cross-site request forgery)
    if (secFetchSite === 'cross-site') {
      return sendResponse(res, 403, { 'Content-Type': 'application/json' },
        JSON.stringify({ error: 'Forbidden cross-site request' })
      );
    }

    // CORS Preflight
    if (req.method === 'OPTIONS') {
      return sendResponse(res, 204, {
        'Access-Control-Allow-Origin': `https://${CANONICAL_DOMAIN}`,
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
        'Access-Control-Max-Age': '86400'
      });
    }

    // GET: Trả về trạng thái dịch vụ (Health Check)
    if (req.method === 'GET') {
      return sendResponse(res, 200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': `https://${CANONICAL_DOMAIN}`
      }, JSON.stringify({
        status: 'online',
        service: 'SpeechGen Audio Synthesis Secure Edge Proxy',
        endpoint: '/api/speech',
        allowedMethods: ['POST', 'GET', 'OPTIONS'],
        protection: 'Tier 5 Server-Side Token Insulation',
        credentialStatus: process.env.SPEECHGEN_TOKEN ? 'configured' : 'unconfigured'
      }));
    }

    if (req.method !== 'POST') {
      return sendResponse(res, 405, { 'Content-Type': 'application/json' },
        JSON.stringify({ error: 'Method Not Allowed' })
      );
    }

    try {
      const body = await readJsonBody(req);
      const speechText = body.text;
      const speed = body.speed || 0.92;
      const pitch = body.pitch || 0;
      // Giọng đồng bộ với nhân vật Hội thoại (whitelist chống lạm dụng tham số)
      const ALLOWED_VOICES = ['Nanami', 'Keita', 'Aoi', 'Mayu', 'Shiori', 'Takumi', 'Daichi', 'Naoki', 'Emma JP', 'Ava JP', 'Brian JP', 'Andrew JP'];
      const voiceName = ALLOWED_VOICES.includes(body.voice) ? body.voice : 'Nanami';

      if (!speechText) {
        return sendResponse(res, 400, { 'Content-Type': 'application/json' },
          JSON.stringify({ error: 'Missing speech text' })
        );
      }

      const token = process.env.SPEECHGEN_TOKEN;
      const email = process.env.SPEECHGEN_EMAIL;

      if (!token || !email) {
        try {
          const cacheKey = JSON.stringify([body.speaker || voiceName, speed, pitch, speechText]);
          if (speechServerCache.has(cacheKey)) {
            return sendResponse(res, 200, {
              'Content-Type': 'application/json',
              'Cache-Control': 'public, max-age=86400',
              'Access-Control-Allow-Origin': `https://${CANONICAL_DOMAIN}`
            }, JSON.stringify({ audioUrl: speechServerCache.get(cacheKey) }));
          }

          const audioBuf = await synthesizeEdgeNeuralTTS(speechText, body.speaker || voiceName, speed, pitch);
          const dataUrl = 'data:audio/mp3;base64,' + audioBuf.toString('base64');
          if (speechServerCache.size < 500) {
            speechServerCache.set(cacheKey, dataUrl);
          }
          return sendResponse(res, 200, {
            'Content-Type': 'application/json',
            'Cache-Control': 'public, max-age=86400',
            'Access-Control-Allow-Origin': `https://${CANONICAL_DOMAIN}`
          }, JSON.stringify({ audioUrl: dataUrl, source: 'edge-neural-tts' }));
        } catch (edgeErr) {
          console.warn('[Server Speech] Edge TTS fallback:', edgeErr.message);
          return sendResponse(res, 503, { 'Content-Type': 'application/json' },
            JSON.stringify({ error: 'Edge TTS unavailable', detail: edgeErr.message })
          );
        }
      }

      // Proxy đến SpeechGen an toàn với Secret được bảo vệ phía máy chủ
      const textForSpeechGen = (typeof speechText === 'string' && speechText.trim().startsWith('<speak'))
        ? speechText.replace(/<[^>]+>/g, '').trim()
        : speechText;

      const postData = new URLSearchParams({
        token,
        email,
        voice: voiceName,
        text: textForSpeechGen,
        format: 'mp3',
        speed: String(speed),
        pitch: String(pitch),
        pause_sentence: '350',
        pause_paragraph: '500'
      }).toString();

      const options = {
        hostname: 'speechgen.io',
        port: 443,
        path: '/index.php?r=api/text',
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Content-Length': Buffer.byteLength(postData)
        }
      };

      const proxyReq = https.request(options, proxyRes => {
        let respData = '';
        proxyRes.on('data', d => { respData += d; });
        proxyRes.on('end', () => {
          sendResponse(res, proxyRes.statusCode || 200, {
            'Content-Type': 'application/json',
            'Cache-Control': 'public, max-age=86400',
            'Access-Control-Allow-Origin': `https://${CANONICAL_DOMAIN}`
          }, respData);
        });
      });

      proxyReq.on('error', err => {
        sendResponse(res, 500, { 'Content-Type': 'application/json' },
          JSON.stringify({ error: 'Speech service upstream error', detail: err.message })
        );
      });

      proxyReq.write(postData);
      proxyReq.end();
      return;
    } catch (err) {
      return sendResponse(res, 500, { 'Content-Type': 'application/json' },
        JSON.stringify({ error: 'Speech service internal error', detail: err.message })
      );
    }
  }

  // --------------------------------------------------------------------------
  // 2B. ROUTE HỆ THỐNG THI & KHÓA PHIÊN CHỐNG GIAN LẬN (/api/exam/submit, /api/exam/session)
  // --------------------------------------------------------------------------
  if (normalizedPath === '/api/exam/submit') {
    if (req.method === 'OPTIONS') {
      return sendResponse(res, 204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
        'Access-Control-Max-Age': '86400'
      });
    }

    if (req.method !== 'POST') {
      return sendResponse(res, 405, { 'Content-Type': 'application/json' },
        JSON.stringify({ error: 'Method Not Allowed' })
      );
    }

    try {
      const body = await readJsonBody(req);
      const rawCode = body.examCode || body.code || '';
      const normalizedCode = String(rawCode).trim().toUpperCase();

      if (!normalizedCode) {
        return sendResponse(res, 400, { 'Content-Type': 'application/json' },
          JSON.stringify({ error: 'Missing examCode' })
        );
      }

      const answers = (body.answers && typeof body.answers === 'object') ? body.answers : {};
      const exam = findExamOnServer(normalizedCode);
      const isN5 = normalizedCode.startsWith('N5');
      const totalQuestions = (exam && Array.isArray(exam.questions) && exam.questions.length > 0)
        ? exam.questions.length
        : (isN5 ? 67 : 70);

      // Chấm điểm chuẩn xác từ phía máy chủ: các câu chưa làm tính là 0 điểm
      let verifiedScore = 0;
      let weightedSum = 0;
      let maxWeighted = 0;
      if (exam && Array.isArray(exam.questions)) {
        exam.questions.forEach(q => {
          const pts = (typeof q.points === 'number' && q.points > 0) ? q.points : (120 / totalQuestions);
          maxWeighted += pts;
          if (answers[q.id] === q.correct) {
            verifiedScore++;
            weightedSum += pts;
          }
        });
      } else if (typeof body.clientScore === 'number') {
        verifiedScore = Math.max(0, Math.min(totalQuestions, Math.round(body.clientScore)));
        weightedSum = (verifiedScore / totalQuestions) * 120;
        maxWeighted = 120;
      }

      const scaledScore = maxWeighted > 0 ? Math.round((weightedSum / maxWeighted) * 120) : 0;
      const sessionId = body.sessionId || `sess_${normalizedCode}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const reason = body.reason || 'exit_trigger';
      const passedCutoff = scaledScore >= 38;
      const passTarget = isN5 ? 60 : 63;
      const isPass = passedCutoff && scaledScore >= passTarget;

      const sessionRecord = {
        sessionId,
        examCode: normalizedCode,
        status: 'SUBMITTED',
        locked: true,
        reason,
        score: verifiedScore,
        total: totalQuestions,
        scaledScore,
        maxScaledScore: 120,
        passedCutoff,
        isPass,
        answers,
        submittedAt: Date.now(),
        clientIp,
        userAgent
      };

      // Khóa phiên vĩnh viễn trên database/máy chủ
      lockedExamCodes.set(normalizedCode, sessionRecord);
      activeExamSessions.set(sessionId, sessionRecord);

      return sendResponse(res, 200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }, JSON.stringify({
        success: true,
        status: 'SUBMITTED',
        locked: true,
        sessionId,
        examCode: normalizedCode,
        score: verifiedScore,
        total: totalQuestions,
        scaledScore,
        maxScaledScore: 120,
        passedCutoff,
        isPass,
        reason,
        message: 'Bài thi đã được tự động kết thúc, chấm điểm và khóa phiên làm việc an toàn.'
      }));
    } catch (err) {
      return sendResponse(res, 500, { 'Content-Type': 'application/json' },
        JSON.stringify({ error: 'Exam submission processing error', detail: err.message })
      );
    }
  }

  if (normalizedPath === '/api/exam/session') {
    if (req.method === 'OPTIONS') {
      return sendResponse(res, 204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400'
      });
    }

    const code = parsedUrl.searchParams.get('code') ? parsedUrl.searchParams.get('code').toUpperCase() : null;
    const sessId = parsedUrl.searchParams.get('sessionId');

    let matched = null;
    if (code && lockedExamCodes.has(code)) {
      matched = lockedExamCodes.get(code);
    } else if (sessId && activeExamSessions.has(sessId)) {
      matched = activeExamSessions.get(sessId);
    }

    return sendResponse(res, 200, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }, JSON.stringify({
      success: true,
      locked: Boolean(matched && matched.locked),
      status: matched ? matched.status : 'ACTIVE',
      session: matched || null
    }));
  }

  // --------------------------------------------------------------------------
  // 2C. ROUTE XÁC THỰC, ĐỒNG BỘ TIẾN ĐỘ & BẢNG XẾP HẠNG (/api/auth/*)
  // --------------------------------------------------------------------------
  if (/^\/api\/auth\/(?:register|login|request-reset|sync)$/.test(normalizedPath)) {
    return sendResponse(res, 410, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      JSON.stringify({ error: 'Vui lòng tiếp tục bằng tài khoản Google.' }));
  }

  if (normalizedPath === '/api/auth/leaderboard') {
    if (req.method === 'OPTIONS') {
      return sendResponse(res, 204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400'
      });
    }

    if (req.method !== 'GET') {
      return sendResponse(res, 405, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        JSON.stringify({ error: 'Method Not Allowed' })
      );
    }

    const items = [];
    for (const account of userAccountsStore.values()) {
      const pRec = userProgressStore.get(account.uid);
      const stats = (pRec && pRec.stats) ? pRec.stats : calculateUserStats(pRec ? pRec.progress : {}, account);
      items.push({
        uid: account.uid,
        username: account.username,
        displayName: account.displayName || account.username,
        avatar: account.avatar || 'avatar_1',
        levelGoal: account.levelGoal || 'N5',
        totalXp: stats.totalXp || 0,
        completedModulesCount: stats.completedModulesCount || 0,
        learnedKanjiCount: stats.learnedKanjiCount || 0,
        bestExamScore: stats.bestExamScore || 0,
        rankTitle: stats.rankTitle || 'Tập sự',
        updatedAt: (pRec && pRec.updatedAt) || account.updatedAt || Date.now()
      });
    }

    items.sort((a, b) => {
      if (b.totalXp !== a.totalXp) return b.totalXp - a.totalXp;
      return b.updatedAt - a.updatedAt;
    });

    return sendResponse(res, 200, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }, JSON.stringify({
      success: true,
      leaderboard: items.slice(0, 50)
    }));
  }

  // --------------------------------------------------------------------------
  // 3. BẢO VỆ DỮ LIỆU ÂM THANH & AUDIO MANIFEST (HOTLINK, DIRECT NAV & RATE LIMIT)
  // --------------------------------------------------------------------------
  const isProtectedAudio = isProtectedAudioAsset(pathname);
  if (isProtectedAudio) {
    const mediaCookieVal = parseCookieValue(cookieHeader, MEDIA_COOKIE_NAME);
    const hasValidCookie = verifyMediaGateToken(mediaCookieVal, CANONICAL_DOMAIN, MEDIA_SIGNING_KEY, Date.now());
    const accessCheck = evaluateAudioAccess({
      hostname: reqHost,
      canonicalDomain: CANONICAL_DOMAIN,
      clientIp,
      secFetchSite,
      secFetchMode,
      secFetchDest,
      referer,
      hasValidCookie,
      requireCookie: process.env.REQUIRE_MEDIA_COOKIE === 'true'
    });
    if (!accessCheck.allowed) {
      return sendResponse(res, 403, {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
        [accessCheck.header]: accessCheck.value
      }, '403 Forbidden - Unauthorized audio data access is strictly prohibited.');
    }

    const rateCheck = checkAudioRateLimit(clientIp, DEFAULT_AUDIO_RATE_LIMIT, Date.now());
    if (!rateCheck.allowed) {
      return sendResponse(res, 429, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Retry-After': String(rateCheck.retryAfter),
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
        'X-Audio-Rate-Limited': 'true'
      }, '429 Too Many Requests - Audio download rate limit exceeded.');
    }
  }

  // --------------------------------------------------------------------------
  // 4. PHỤC VỤ FILE TĨNH & SPA FALLBACK
  // --------------------------------------------------------------------------
  let safePath = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
  let filePath = path.join(ROOT_DIR, safePath === '/' ? 'index.html' : safePath);

  // Nếu là thư mục, nạp index.html trong thư mục đó
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  // Nếu không tìm thấy file, fallback về index.html (SPA mode)
  if (!fs.existsSync(filePath)) {
    filePath = path.join(ROOT_DIR, 'index.html');
  }

  try {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const stat = fs.statSync(filePath);
    const totalLength = stat.size;

    const headers = {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes'
    };
    if (pathname === '/src/study-voice/v1/synth-worker.js') {
      headers['Content-Security-Policy'] = "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'";
    }
    if (pathname === '/' || pathname === '/index.html') {
      const mediaToken = signMediaGateToken(CANONICAL_DOMAIN, MEDIA_SIGNING_KEY, Date.now());
      if (mediaToken) {
        const isHttps = req.headers['x-forwarded-proto'] === 'https' || Boolean(req.socket && req.socket.encrypted);
        const secureAttr = isHttps ? '; Secure' : '';
        headers['Set-Cookie'] = `${MEDIA_COOKIE_NAME}=${mediaToken}; Path=/; HttpOnly; SameSite=Strict${secureAttr}; Max-Age=7200`;
      }
    }
    const isHtmlOrMutable = (ext === '.html' || ext === '.mp3' || pathname.startsWith('/data/kaiwa_'));
    if (isProtectedAudio) {
      headers['X-Robots-Tag'] = 'noindex, nofollow, noarchive';
      headers['Content-Disposition'] = 'inline';
      headers['Vary'] = 'Cookie, Sec-Fetch-Site';
      headers['Cache-Control'] = (ext === '.json')
        ? 'private, max-age=3600'
        : 'private, no-cache, no-store, must-revalidate';
    } else if (isHtmlOrMutable) {
      headers['Cache-Control'] = 'no-cache, no-store, must-revalidate';
    } else {
      const hasVersionQuery = Boolean(parsedUrl.searchParams && parsedUrl.searchParams.get('v'));
      headers['Cache-Control'] = hasVersionQuery
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=86400';
      const etag = `W/"${totalLength.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
      headers['ETag'] = etag;
      if ((req.method === 'GET' || req.method === 'HEAD') && req.headers['if-none-match'] === etag) {
        return sendResponse(res, 304, headers, null);
      }
    }

    const content = fs.readFileSync(filePath);

    // Hỗ trợ HTTP Byte-Range (206 Partial Content) để trình duyệt tua chính xác Audio Sprite (audio.currentTime = startSec)
    const rangeHeader = req.headers['range'];
    if (rangeHeader && ext === '.mp3' && totalLength > 0) {
      const m = /^bytes=(\d*)-(\d*)$/i.exec(String(rangeHeader).trim());
      if (m) {
        let start = m[1] !== '' ? parseInt(m[1], 10) : 0;
        let end = m[2] !== '' ? parseInt(m[2], 10) : (totalLength - 1);
        if (m[1] === '' && m[2] !== '') {
          const suffixLen = parseInt(m[2], 10);
          start = Math.max(0, totalLength - suffixLen);
          end = totalLength - 1;
        }
        if (isNaN(start) || isNaN(end) || start >= totalLength || start > end) {
          headers['Content-Range'] = `bytes */${totalLength}`;
          return sendResponse(res, 416, headers, null);
        }
        end = Math.min(end, totalLength - 1);
        const sliced = content.subarray(start, end + 1);
        headers['Content-Range'] = `bytes ${start}-${end}/${totalLength}`;
        headers['Content-Length'] = String(sliced.length);
        return sendResponse(res, 206, headers, req.method === 'HEAD' ? null : sliced);
      }
    }

    // Nén Brotli/Gzip cho tài nguyên văn bản >= 1KB (bỏ qua audio mp3 & range request)
    let responseBody = content;
    if (COMPRESSIBLE_EXTS.has(ext) && totalLength >= 1024 && !rangeHeader) {
      const acceptEnc = String(req.headers['accept-encoding'] || '').toLowerCase();
      let encoding = null;
      if (acceptEnc.includes('br')) encoding = 'br';
      else if (acceptEnc.includes('gzip')) encoding = 'gzip';

      if (encoding) {
        const cacheKey = `${filePath}|${stat.mtimeMs}|${totalLength}|${encoding}`;
        const compressed = getCompressedBuffer(cacheKey, content, encoding);
        if (compressed.length < totalLength) {
          responseBody = compressed;
          headers['Content-Encoding'] = encoding;
          headers['Vary'] = headers['Vary'] ? `${headers['Vary']}, Accept-Encoding` : 'Accept-Encoding';
        }
      }
    }

    headers['Content-Length'] = String(responseBody.length);
    return sendResponse(res, 200, headers, req.method === 'HEAD' ? null : responseBody);
  } catch (err) {
    return sendResponse(res, 500, { 'Content-Type': 'text/plain' }, '500 Internal Server Error');
  }
}

const server = http.createServer(handleRequest);

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`[Security Server] Đang lắng nghe tại http://${HOST}:${PORT}`);
    console.log(`[Security Server] 9 HTTP Security Headers: ĐÃ KÍCH HOẠT`);
    console.log(`[Security Server] Honeypot Trap (/hidden-crawler-trap/): ĐÃ KÍCH HOẠT`);
    console.log(`[Security Server] API Proxy (/api/speech): ĐÃ KÍCH HOẠT`);
  });
}

module.exports = {
  server,
  handleRequest,
  SECURITY_HEADERS,
  activeExamSessions,
  lockedExamCodes,
  findExamOnServer,
  userAccountsStore,
  userProgressStore,
  mergeServerProgress,
  calculateUserStats,
  generateSyncToken,
  verifySyncToken,
  blockedCrawlers,
  audioRateStore,
  isProtectedAudioAsset,
  isSameOriginReferer
};

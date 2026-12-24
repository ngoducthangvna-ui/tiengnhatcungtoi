/**
 * Minna no Nihongo N5-N4 — Offline-First Service Worker (Stale-While-Revalidate)
 * Adheres strictly to 4-Phase Linear Function Anatomy (Zero Arrowhead Nesting, CC <= 7).
 */
'use strict';

const ASSET_VERSION = '20261225_05';
const CACHE_VERSION = 'minna-pwa-v20261225_05' + '-order11';

const CORE_ASSETS = [
  './',
  './style.css',
  './app.js',
  './manifest.json',
  './data/ui_icons.js',
  `./manifest.json?v=${ASSET_VERSION}`,
  `./style.css?v=${ASSET_VERSION}`,
  `./src/master_suite_style.css?v=${ASSET_VERSION}`,
  `./src/exam_style.css?v=${ASSET_VERSION}`,
  './icons/shiba-favicon-16.png',
  './icons/shiba-favicon-32.png',
  './icons/shiba-180.png',
  './icons/shiba-192.png',
  './icons/shiba-512.png',
  './icons/shiba-maskable-512.png',
  `./icons/shiba-favicon-16.png?v=${ASSET_VERSION}`,
  `./icons/shiba-favicon-32.png?v=${ASSET_VERSION}`,
  `./icons/shiba-180.png?v=${ASSET_VERSION}`,
  `./data/ui_icons.js?v=${ASSET_VERSION}`,
  `./data/curriculum_manifest.js?v=${ASSET_VERSION}`,
  `./data/exams_manifest.js?v=${ASSET_VERSION}`,
  `./data/exam_furigana.js?v=${ASSET_VERSION}`,
  `./data/data_normalizer.js?v=${ASSET_VERSION}`,
  `./data/audio_prosody_rules.js?v=${ASSET_VERSION}`,
  `./data/romaji_kana_map.js?v=${ASSET_VERSION}`,
  `./data/phrasebook_data.js?v=${ASSET_VERSION}`,
  `./data/kanji_lookalikes.js?v=${ASSET_VERSION}`,
  `./data/reference_hub_data.js?v=${ASSET_VERSION}`,
  `./data/lessons_1_5.js?v=${ASSET_VERSION}`,
  `./data/study_audio_manifest.json?v=${ASSET_VERSION}`,
  `./src/security_engine.js?v=${ASSET_VERSION}`,
  `./src/storage_engine.js?v=${ASSET_VERSION}`,
  `./src/auth_engine.js?v=${ASSET_VERSION}`,
  `./src/google_account_engine.js?v=${ASSET_VERSION}`,
  `./src/audio_engine.js?v=${ASSET_VERSION}`,
  `./src/quiz_engine.js?v=${ASSET_VERSION}`,
  `./src/kanji_engine.js?v=${ASSET_VERSION}`,
  `./src/navigation_engine.js?v=${ASSET_VERSION}`,
  `./src/dictionary_engine.js?v=${ASSET_VERSION}`,
  `./src/exam_engine.js?v=${ASSET_VERSION}`,
  `./src/acoustic_analyzer.js?v=${ASSET_VERSION}`,
  `./src/kaiwa_engine.js?v=${ASSET_VERSION}`,
  `./src/conjugation_engine.js?v=${ASSET_VERSION}`,
  `./src/notebook_engine.js?v=${ASSET_VERSION}`,
  `./src/analytics_streak_engine.js?v=${ASSET_VERSION}`,
  `./src/study_worker.js?v=${ASSET_VERSION}`,
  `./src/domain_services.js?v=${ASSET_VERSION}`,
  `./src/study_tools_engine.js?v=${ASSET_VERSION}`,
  `./src/sentence_order.js?v=${ASSET_VERSION}&order=11`,
  `./src/sentence_order.css?v=${ASSET_VERSION}&order=11`,
  `./src/lesson_view_renderer.js?v=${ASSET_VERSION}&order=2`,
  `./src/kanji_radical_view_renderer.js?v=${ASSET_VERSION}`,
  `./src/quiz_dokkai_view_renderer.js?v=${ASSET_VERSION}&order=2`,
  `./src/mazii_dict_view_renderer.js?v=${ASSET_VERSION}`,
  `./src/study_voice_engine.js?v=${ASSET_VERSION}`,
  `./app.js?v=${ASSET_VERSION}`
];

// Phase 2 Normalizer: Chuẩn hóa /index.html về root './' để loại bỏ 308 redirect loops
function normalizeRequest(request) {
  if (!request || !request.url) return request;
  try {
    const url = new URL(request.url);
    if (url.origin === self.location.origin && (url.pathname === '/index.html' || url.pathname.endsWith('/index.html'))) {
      const canonicalUrl = new URL('./' + url.search, self.location.origin);
      return new Request(canonicalUrl.toString(), {
        method: request.method,
        headers: request.headers,
        mode: request.mode === 'navigate' ? 'same-origin' : request.mode,
        credentials: request.credentials,
        redirect: 'follow'
      });
    }
  } catch (_err) {
    // Giữ nguyên request nếu parse URL thất bại
  }
  return request;
}

// Phase 3 Pure Helper: Validate cacheable GET request within same origin
function isCacheableRequest(request) {
  if (!request || request.method !== 'GET') return false;
  try {
    const url = new URL(request.url);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
    if (url.pathname.startsWith('/api/')) return false;
    return url.origin === self.location.origin;
  } catch (_err) {
    return false;
  }
}

// Phase 3 Pure Helper: Detect immutable versioned static assets (?v=20261225_05)
function isImmutableVersionedAsset(requestUrl) {
  if (!requestUrl) return false;
  try {
    const url = new URL(requestUrl, self.location.origin);
    if (url.origin !== self.location.origin) return false;
    if (!url.searchParams.get('v')) return false;
    return /\.(js|css|json|mp3|wav|ogg|png|svg|webp|woff2|wasm)$/i.test(url.pathname);
  } catch (_err) {
    return false;
  }
}

// Phase 3 Pure Helper: Detect SPA HTML fallback masquerading as a static asset
function isInvalidHtmlFallbackForAsset(requestUrl, response) {
  if (!requestUrl || !response || !response.headers || typeof response.headers.get !== 'function') {
    return false;
  }
  const contentType = (response.headers.get('Content-Type') || '').toLowerCase();
  if (!contentType.includes('text/html')) return false;
  try {
    const pathname = new URL(requestUrl, self.location.origin).pathname.toLowerCase();
    return /\.(mp3|wav|ogg|wasm|gz|htsvoice|json|js|css|svg|png|jpg|jpeg|webp|woff2?)$/.test(pathname);
  } catch (_err) {
    return false;
  }
}

// Phase 4 Helper: Delete outdated caches
async function purgeOutdatedCaches(activeCacheName) {
  const keys = await caches.keys();
  const deletions = keys
    .filter((key) => key.startsWith('minna-pwa-v') && key !== activeCacheName)
    .map((key) => caches.delete(key));
  return Promise.all(deletions);
}

// Phase 4 Helper: Fetch from network and update cache in background
async function fetchAndCache(request, cacheName) {
  try {
    const networkResponse = await fetch(request);
    if (
      networkResponse &&
      networkResponse.status === 200 &&
      !isInvalidHtmlFallbackForAsset(request.url, networkResponse)
    ) {
      const cache = await caches.open(cacheName);
      await cache.put(request, networkResponse.clone()).catch(() => {});
    }
    return networkResponse;
  } catch (_err) {
    return null;
  }
}

// Phase 3 & 4 Helper: Build Partial Content (206) Response for Range Requests
async function buildRangeResponse(fullResponse, rangeHeader) {
  if (
    !fullResponse ||
    fullResponse.status !== 200 ||
    !rangeHeader ||
    !rangeHeader.startsWith('bytes=') ||
    typeof fullResponse.arrayBuffer !== 'function'
  ) {
    return fullResponse;
  }

  const contentType = (fullResponse.headers && fullResponse.headers.get && fullResponse.headers.get('Content-Type')) || 'audio/mpeg';
  if (contentType.toLowerCase().includes('text/html')) {
    return new Response('404 Not Found', {
      status: 404,
      statusText: 'Not Found',
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }

  const buf = await fullResponse.clone().arrayBuffer();
  const total = buf.byteLength;
  if (!total) return fullResponse;

  const parts = rangeHeader.replace('bytes=', '').split('-');
  if (!/^bytes=\d*-\d*$/.test(rangeHeader)) return fullResponse;
  const suffix = !parts[0] && parts[1];
  const start = suffix ? Math.max(0, total - Number(suffix)) : parseInt(parts[0], 10);
  let end = (!suffix && parts[1] && parts[1].trim() !== '') ? parseInt(parts[1], 10) : total - 1;

  if (isNaN(start) || isNaN(end)) {
    return fullResponse;
  }

  end = Math.min(end, total - 1);

  if (start < 0 || start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: {
        'Content-Range': 'bytes */' + total,
        'Accept-Ranges': 'bytes'
      }
    });
  }

  const sliced = buf.slice(start, end + 1);

  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
      'Content-Length': String(end - start + 1)
    }
  });
}

// Phase 4 Helper: Stale-While-Revalidate strategy with Safe Navigation Fallback & Range Support
async function handleStaleWhileRevalidate(rawRequest) {
  const rangeHeader = (rawRequest.headers && typeof rawRequest.headers.get === 'function')
    ? (rawRequest.headers.get('Range') || rawRequest.headers.get('range') || '')
    : '';

  let request = normalizeRequest(rawRequest);
  if (rangeHeader) {
    request = new Request(request.url, {
      method: 'GET',
      mode: request.mode,
      credentials: request.credentials
    });
  }

  const cachedResponse = await caches.match(request, { ignoreSearch: false });
  if (cachedResponse && !rangeHeader) {
    if (new URL(request.url).pathname.startsWith('/src/study-voice/v1/') || isImmutableVersionedAsset(request.url)) {
      return cachedResponse;
    }
  }
  if (cachedResponse && rangeHeader && isImmutableVersionedAsset(request.url)) {
    return await buildRangeResponse(cachedResponse, rangeHeader);
  }
  const networkPromise = fetchAndCache(request, CACHE_VERSION);

  if (cachedResponse) {
    return rangeHeader ? await buildRangeResponse(cachedResponse, rangeHeader) : cachedResponse;
  }

  const freshResponse = await networkPromise;
  if (freshResponse && (freshResponse.status === 200 || freshResponse.type === 'opaque')) {
    return rangeHeader ? await buildRangeResponse(freshResponse, rangeHeader) : freshResponse;
  }

  if (rawRequest.mode === 'navigate') {
    const fallback = await caches.match('./');
    if (fallback) return fallback;
  }

  return freshResponse || Response.error();
}

self.addEventListener('install', (event) => {
  if (!event) return;
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_VERSION).then(async cache => {
      // Keep the previous working shell if the new release cannot be installed.
      const shell = CORE_ASSETS.filter(url => !url.includes('study_audio_manifest'));
      await cache.addAll(shell);
      await cache.add(CORE_ASSETS.find(url => url.includes('study_audio_manifest'))).catch(() => {});
    })
  );
});

self.addEventListener('activate', (event) => {
  if (!event) return;
  event.waitUntil(
    purgeOutdatedCaches(CACHE_VERSION).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (!event || !isCacheableRequest(event.request)) return;
  event.respondWith(handleStaleWhileRevalidate(event.request));
});

(function (root) {
  'use strict';

  const ASSET_VERSION = '20261214_01';
  const STUDY_AUDIO_VERSION = '20261128_02';
  const currentScriptSrc = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src)
    ? document.currentScript.src
    : (typeof location !== 'undefined' ? location.href : '');
  const workerUrl = currentScriptSrc
    ? new URL('study-voice/v1/synth-worker.js', currentScriptSrc)
    : 'src/study-voice/v1/synth-worker.js';
  const manifestUrl = currentScriptSrc
    ? new URL(`../data/study_audio_manifest.json?v=${ASSET_VERSION}`, currentScriptSrc).href
    : `data/study_audio_manifest.json?v=${ASSET_VERSION}`;
  const baseRootUrl = currentScriptSrc
    ? new URL('../', currentScriptSrc).href
    : '';

  const pending = new Map();
  const packBufferCache = new Map(); // LRU cache (max 10 decoded AudioBuffers)
  const packLoadingPromises = new Map();
  const MAX_CACHED_PACKS = 10;

  let worker;
  let context;
  let requestId = 0;
  let ready = false;
  let manifestPromise = null;
  let manifestData = undefined; // undefined = not loaded, null = unavailable, object = loaded
  let fuzzyItemsMap = null;
  let warmedUp = false;

  function normalizeLookupKey(text) {
    if (!text) return '';
    return String(text).trim().replace(/[\s\u3000]+/g, '');
  }

  function normalizeFuzzyKey(text) {
    if (!text) return '';
    return String(text)
      .trim()
      .replace(/[\s\u3000。．.、，,！？?!・…～~「」『』()（）]+/g, '');
  }

  function buildFuzzyIndex(items) {
    const map = new Map();
    for (const [k, v] of Object.entries(items)) {
      const fk = normalizeFuzzyKey(k);
      if (fk && !map.has(fk)) map.set(fk, v);
    }
    return map;
  }

  function loadStudyManifest() {
    if (manifestData) return Promise.resolve(manifestData);
    if (manifestPromise) return manifestPromise;
    if (typeof fetch !== 'function') {
      manifestData = null;
      return Promise.resolve(null);
    }
    manifestPromise = fetch(manifestUrl, { cache: 'default' })
      .then(res => (res && res.ok ? res.json() : null))
      .then(data => {
        if (data && Array.isArray(data.packs) && data.items) {
          manifestData = data;
          fuzzyItemsMap = null;
          ready = true;
        } else {
          manifestData = null;
        }
        return manifestData;
      })
      .catch(() => {
        manifestData = null;
        return null;
      }).finally(() => { manifestPromise = null; });
    return manifestPromise;
  }

  function lookupSpriteEntry(manifest, text) {
    if (!manifest || !manifest.items) return null;
    const key = normalizeLookupKey(text);
    if (!key) return null;
    if (manifest.items[key]) return manifest.items[key];
    const stripped = key.replace(/[。．.！？?!]+$/, '');
    if (stripped && manifest.items[stripped]) return manifest.items[stripped];
    if (stripped && manifest.items[stripped + '。']) return manifest.items[stripped + '。'];
    if (!fuzzyItemsMap) {
      fuzzyItemsMap = buildFuzzyIndex(manifest.items);
    }
    if (fuzzyItemsMap) {
      const fk = normalizeFuzzyKey(text);
      if (fk && fuzzyItemsMap.has(fk)) return fuzzyItemsMap.get(fk);
    }
    return null;
  }

  async function loadPackAudioBuffer(ctx, packRelPath, packVersion) {
    if (packBufferCache.has(packRelPath)) {
      const cached = packBufferCache.get(packRelPath);
      packBufferCache.delete(packRelPath);
      packBufferCache.set(packRelPath, cached);
      return cached;
    }
    if (packLoadingPromises.has(packRelPath)) {
      return packLoadingPromises.get(packRelPath);
    }
    const ver = packVersion || STUDY_AUDIO_VERSION;
    const url = baseRootUrl
      ? new URL(`${packRelPath}?v=${ver}`, baseRootUrl).href
      : `${packRelPath}?v=${ver}`;

    const loadPromise = (async () => {
      const res = await fetch(url, { cache: 'default' });
      if (!res || !res.ok) throw new Error(`Không tải được gói âm thanh ${packRelPath}`);
      const arrBuf = await res.arrayBuffer();
      const audioBuf = await ctx.decodeAudioData(arrBuf);

      if (packBufferCache.size >= MAX_CACHED_PACKS) {
        const oldestKey = packBufferCache.keys().next().value;
        packBufferCache.delete(oldestKey);
      }
      packBufferCache.set(packRelPath, audioBuf);
      return audioBuf;
    })().finally(() => {
      packLoadingPromises.delete(packRelPath);
    });

    packLoadingPromises.set(packRelPath, loadPromise);
    return loadPromise;
  }

  async function playSpriteEntry(ctx, manifest, entry, { speed, signal, onPlaying }) {
    const [packIdx, startSec, endSec] = entry;
    const packRelPath = manifest.packs[packIdx];
    if (!packRelPath || endSec <= startSec) return false;

    const audioBuf = await loadPackAudioBuffer(ctx, packRelPath, manifest.version);
    signal?.throwIfAborted?.();

    const safeStart = Math.max(0, Math.min(startSec, Math.max(0, audioBuf.duration - 0.05)));
    const safeDur = Math.max(0.08, Math.min(endSec - safeStart + 0.04, audioBuf.duration - safeStart));
    const rate = Math.max(0.5, Math.min(2.0, Number(speed) || 1.0));

    const source = ctx.createBufferSource();
    source.buffer = audioBuf;
    source.playbackRate.value = rate;
    source.connect(ctx.destination);

    await new Promise(resolve => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        signal?.removeEventListener?.('abort', onAbort);
        try { source.disconnect(); } catch (_) {}
        resolve();
      };
      const onAbort = () => {
        try { source.stop(); } catch (_) {}
        done();
      };
      if (signal?.aborted) {
        done();
        return;
      }
      signal?.addEventListener?.('abort', onAbort, { once: true });
      source.onended = done;
      try {
        source.start(0, safeStart, safeDur);
        ready = true;
        onPlaying?.();
      } catch (_) {
        done();
      }
    });
    signal?.throwIfAborted?.();
    return true;
  }

  function resetWorker(error) {
    worker?.terminate();
    worker = null;
    for (const request of pending.values()) request.reject(error);
  }

  function synthesize(text, speed) {
    if (!worker) {
      worker = new Worker(workerUrl, { type: 'module' });
      worker.onmessage = ({ data }) => {
        const request = pending.get(data.id);
        if (!request) return;
        if (data.error) request.reject(new Error(data.error));
        else {
          ready = true;
          request.resolve(data);
        }
      };
      worker.onerror = event => resetWorker(new Error(event.message || 'Không tải được bộ đọc tiếng Nhật.'));
      worker.onmessageerror = () => resetWorker(new Error('Không nhận được âm thanh từ bộ đọc.'));
    }

    const id = ++requestId;
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => resetWorker(new Error('Bộ đọc mất quá nhiều thời gian để phản hồi.')), 90000);
      const settle = (callback) => (value) => {
        clearTimeout(timeout);
        pending.delete(id);
        callback(value);
      };
      pending.set(id, { resolve: settle(resolve), reject: settle(reject) });
      try {
        worker.postMessage({ id, text, speed });
      } catch (error) {
        resetWorker(error);
      }
    });
  }

  function splitText(text) {
    // Open JTalk giới hạn mỗi lần tổng hợp ở 20 giây.
    const sentences = text.match(/[^。！？!?\n]+[。！？!?]*|[。！？!?]+/gu) || [];
    return sentences.flatMap(sentence => {
      const characters = Array.from(sentence.trim());
      const chunks = [];
      while (characters.length > 40) {
        const comma = characters.slice(0, 40).findLastIndex(char => /[、，,；; ]/u.test(char));
        const split = comma >= 16 ? comma + 1 : 40;
        chunks.push(characters.splice(0, split).join(''));
      }
      if (characters.length) chunks.push(characters.join(''));
      return chunks;
    });
  }

  function selectFemaleJapaneseWebVoice(voices) {
    if (!Array.isArray(voices) || voices.length === 0) return null;
    if (root.AudioEngine && typeof root.AudioEngine.selectBestJapaneseVoice === 'function') {
      const best = root.AudioEngine.selectBestJapaneseVoice(voices, 'female', 'sato');
      if (best) return best;
    }
    const jaVoices = voices.filter(v => v && /^ja(?:[-_]|$)/i.test(String(v.lang || '')));
    if (jaVoices.length === 0) return null;
    return jaVoices.find(v => /nanami|kyoko|haruka|ayumi|sayaka|aoi|mayu|shiori|female|mizuki|google\s*日本語/i.test(String(v.name || ''))) || jaVoices[0];
  }

  function playWebSpeechFemaleFallback(text, { speed, pitch, signal, onPlaying } = {}) {
    signal?.throwIfAborted?.();
    const cleanText = String(text || '').trim();
    if (!cleanText) return Promise.resolve(false);
    if (!root.speechSynthesis || typeof root.SpeechSynthesisUtterance !== 'function') {
      return Promise.resolve(false);
    }

    const voices = typeof root.speechSynthesis.getVoices === 'function'
      ? (root.speechSynthesis.getVoices() || [])
      : [];
    const jpVoice = selectFemaleJapaneseWebVoice(voices);
    if (!jpVoice) return Promise.resolve(false);

    return new Promise(resolve => {
      let settled = false;
      let started = false;
      let startHintTimer = null;
      let safetyTimer = null;

      const cleanup = () => {
        if (startHintTimer) {
          clearTimeout(startHintTimer);
          startHintTimer = null;
        }
        if (safetyTimer) {
          clearTimeout(safetyTimer);
          safetyTimer = null;
        }
        signal?.removeEventListener?.('abort', onAbort);
      };

      const done = (ok) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(ok);
      };

      const onAbort = () => {
        try { root.speechSynthesis.cancel(); } catch (_) {}
        done(false);
      };

      if (signal?.aborted) {
        done(false);
        return;
      }

      try {
        root.speechSynthesis.cancel();
      } catch (_) {}

      const utter = new root.SpeechSynthesisUtterance(cleanText);
      utter.lang = 'ja-JP';
      utter.voice = jpVoice;
      utter.rate = Math.max(0.6, Math.min(1.6, Number(speed) || 0.96));
      utter.pitch = Math.max(0.8, Math.min(1.3, Number(pitch) || 1.0));

      const markPlaying = () => {
        if (settled || started) return;
        started = true;
        if (startHintTimer) {
          clearTimeout(startHintTimer);
          startHintTimer = null;
        }
        ready = true;
        onPlaying?.();
      };

      utter.onstart = markPlaying;
      utter.onend = () => done(true);
      utter.onerror = (ev) => {
        const errCode = (ev && ev.error) || '';
        if (signal?.aborted || errCode === 'interrupted' || errCode === 'canceled') {
          done(false);
          return;
        }
        done(false);
      };

      signal?.addEventListener?.('abort', onAbort, { once: true });
      startHintTimer = setTimeout(markPlaying, 180);
      const maxMs = Math.max(15000, Math.min(90000, cleanText.length * 450 + 8000));
      safetyTimer = setTimeout(() => done(false), maxMs);

      try {
        if (root.speechSynthesis.paused && typeof root.speechSynthesis.resume === 'function') {
          root.speechSynthesis.resume();
        }
        root.speechSynthesis.speak(utter);
      } catch (_) {
        done(false);
      }
    });
  }

  async function play(text, { speed = 1.0, pitch = 1.0, signal, onPlaying } = {}) {
    signal?.throwIfAborted?.();
    context = getAudioContext();
    if (!context) {
      if (await playWebSpeechFemaleFallback(text, { speed, pitch, signal, onPlaying })) return;
      throw new Error('Trình duyệt không hỗ trợ phát âm thanh.');
    }
    // Mở AudioContext trong thao tác bấm để Safari cho phát sau khi tải/tổng hợp xong.
    await context.resume();

    // Ưu tiên 1: Phát âm thanh Studio nữ Gemini 3.8 từ Audio Sprite (audio/study/*.mp3)
    try {
      const manifest = await loadStudyManifest();
      signal?.throwIfAborted?.();
      const entry = lookupSpriteEntry(manifest, text);
      if (entry) {
        const played = await playSpriteEntry(context, manifest, entry, { speed, signal, onPlaying });
        if (played) return;
      }
    } catch (spriteErr) {
      if (signal?.aborted) throw spriteErr;
      // Fallback sang Web Speech nữ nếu tệp sprite chưa khả dụng
    }

    // Ưu tiên 2: Giọng nữ Neural của trình duyệt cho từ điển / câu tự do / phần chờ quota
    try {
      const wsPlayed = await playWebSpeechFemaleFallback(text, { speed, pitch, signal, onPlaying });
      signal?.throwIfAborted?.();
      if (wsPlayed) return;
    } catch (wsErr) {
      if (signal?.aborted) throw wsErr;
    }

    // Ưu tiên 3 (Dự phòng cuối): Open JTalk WASM khi thiết bị hoàn toàn không có giọng ja-JP
    let started = false;
    for (const chunk of splitText(text)) {
      signal?.throwIfAborted?.();
      const { pcm, sampleRate } = await synthesize(chunk, speed / (pitch || 1.0));
      signal?.throwIfAborted?.();

      const buffer = context.createBuffer(1, pcm.length, sampleRate);
      buffer.copyToChannel(pcm, 0);
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = pitch || 1.0;
      source.connect(context.destination);

      await new Promise(resolve => {
        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          signal?.removeEventListener?.('abort', onAbort);
          try { source.disconnect(); } catch (_) {}
          resolve();
        };
        const onAbort = () => {
          try { source.stop(); } catch (_) {}
          done();
        };
        if (signal?.aborted) {
          done();
          return;
        }
        signal?.addEventListener?.('abort', onAbort, { once: true });
        source.onended = done;
        try {
          source.start();
          if (!started) {
            started = true;
            onPlaying?.();
          }
        } catch (_) {
          done();
        }
      });
    }
    signal?.throwIfAborted?.();
    if (!started) throw new Error('Văn bản không có nội dung để đọc.');
  }

  function getAudioContext() {
    const AudioContextType = root.AudioContext || root.webkitAudioContext;
    if (!AudioContextType) return null;
    if (!context || context.state === 'closed') context = new AudioContextType();
    return context;
  }

  function warmup() {
    if (warmedUp) return;
    warmedUp = true;
    try {
      const ctx = getAudioContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    } catch (_) {}
    loadStudyManifest().catch(() => {});
  }

  async function preloadForText(text) {
    if (!text) return false;
    try {
      const ctx = getAudioContext();
      if (!ctx) return false;
      const manifest = await loadStudyManifest();
      const entry = lookupSpriteEntry(manifest, text);
      if (!entry) return false;
      const [packIdx] = entry;
      const packRelPath = manifest.packs[packIdx];
      if (!packRelPath || packBufferCache.has(packRelPath)) return Boolean(packRelPath);
      await loadPackAudioBuffer(ctx, packRelPath, manifest.version);
      return true;
    } catch (_) {
      return false;
    }
  }

  // Preload nhẹ manifest lúc rảnh và mở sẵn AudioContext ở lần chạm đầu tiên
  if (typeof window !== 'undefined' && typeof fetch === 'function') {
    const scheduleIdle = typeof window.requestIdleCallback === 'function'
      ? (cb) => window.requestIdleCallback(cb, { timeout: 600 })
      : (cb) => setTimeout(cb, 300);
    scheduleIdle(() => { loadStudyManifest(); });
    root.addEventListener?.('online', loadStudyManifest);
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('pointerdown', warmup, { once: true, passive: true });
    }
  }

  root.StudyVoiceEngine = {
    play,
    warmup,
    preloadForText,
    isReady: () => ready,
    normalizeLookupKey,
    normalizeFuzzyKey,
    loadStudyManifest
  };
})(typeof window !== 'undefined' ? window : globalThis);

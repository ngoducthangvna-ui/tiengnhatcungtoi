
/**
 * MỤC LỤC 12 VÙNG LOGIC (12 Logical Zones Table of Contents)
 * Zone 01: Constants & Security | Zone 02: Storage Facade | Zone 03: Device & Furigana
 * Zone 04: Data Sync & Lazy-Load | Zone 05: Audio & Prosody | Zone 06: Sidebar & Lesson Renderer
 * Zone 07: Kanji & Flashcards | Zone 08: 191 Radicals SRS | Zone 09: Quiz & Dokkai
 * Zone 10: Scroll, Router & Search | Zone 11: Practice Hub | Zone 12: Mazii, AI & Bootstrap | Zone 13: Auth UI
 */
// ZONE 01: GLOBAL CONSTANTS, STATE REGISTRY & SECURITY GUARDS (FNV-1a Checksum & Anti-Scraping)

const STORAGE_COMPLETED_KEY = 'minna_completed_modules';
const STORAGE_PRACTICE_KEY = 'minna_practice_answers';
const STORAGE_DOKKAI_KEY = 'minna_dokkai_answers_v1';
const STORAGE_ENTERED_KEY = 'minna_has_entered';
const STORAGE_LAST_ACTIVE_KEY = 'minna_last_active_id';
const STORAGE_FURIGANA_KEY = 'minna_show_furigana';
const STORAGE_DEVICE_SETTINGS_KEY = 'minna_device_settings';
const STORAGE_AUTO_ADVANCE_KEY = 'minna_quiz_auto_advance';


const _rootScope = (typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : {}));
if (typeof _rootScope.lessonsData === 'undefined') _rootScope.lessonsData = [];
if (typeof _rootScope.practiceQuizData === 'undefined') _rootScope.practiceQuizData = {};
if (typeof _rootScope.grammarPracticeQuizData === 'undefined') _rootScope.grammarPracticeQuizData = {};
if (typeof _rootScope.dokkaiData === 'undefined') _rootScope.dokkaiData = [];
if (typeof _rootScope.radicalsData === 'undefined') _rootScope.radicalsData = [];
if (typeof _rootScope.kanjiLessonsData === 'undefined') _rootScope.kanjiLessonsData = [];







function _fnv1aHash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = (h * 0x01000193) >>> 0;
  }
  return h.toString(36);
}


function _csKey(storageKey) {
  return storageKey + '_cs';
}


function secureSetStorage(key, value) {
  if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.secureSetItem === 'function') {
    StorageEngine.secureSetItem(key, value);
    return;
  }
  try {
    if (typeof localStorage === 'undefined' || !localStorage.setItem) return;
    const cs = _fnv1aHash(String(value) + key);
    localStorage.setItem(key, value);
    localStorage.setItem(_csKey(key), cs);
  } catch (e) {
    console.warn('[SecureStorage] Ghi thất bại:', key, e && e.name);
  }
}


function secureGetStorage(key, fallback = null) {
  if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.secureGetItem === 'function') {
    return StorageEngine.secureGetItem(key, fallback);
  }
  try {
    if (typeof localStorage === 'undefined' || !localStorage.getItem) return fallback;
    const value = localStorage.getItem(key);
    if (value === null) return fallback;
    const storedCs = localStorage.getItem(_csKey(key));
    if (storedCs !== null) {
      const expectedCs = _fnv1aHash(String(value) + key);
      if (storedCs !== expectedCs) {

        console.warn('[SecureStorage] ⚠️ Phát hiện dữ liệu bị can thiệp tại khóa:', key, '→ Đặt lại an toàn.');
        localStorage.removeItem(key);
        localStorage.removeItem(_csKey(key));
        return fallback;
      }
    }
    return value;
  } catch (e) {
    return fallback;
  }
}


function secureGetJsonStorage(key, fallback = null, validator = null) {
  if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.secureGetJson === 'function') {
    return StorageEngine.secureGetJson(key, fallback, validator);
  }
  try {
    const raw = secureGetStorage(key, null);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const clean = sanitizeDeepObject(parsed);
    if (typeof validator === 'function') {
      return validator(clean) ? clean : fallback;
    }
    return (clean !== null && clean !== undefined) ? clean : fallback;
  } catch (e) {
    return fallback;
  }
}





(function initContentProtection() {
  'use strict';
  if (typeof document === 'undefined') return;

  const PROTECTED_SELECTORS = [
    '.kq-question-text',
    '.kq-options',
    '.practice-quiz-wrap',
    '.dokkai-passage-box',
    '.quiz-options-grid',
    '#lesson-content'
  ];

  function isProtectedTarget(el) {
    if (!el) return false;
    return PROTECTED_SELECTORS.some(sel => {
      try { return el.closest && el.closest(sel) !== null; } catch (e) { return false; }
    });
  }

  document.addEventListener('contextmenu', function(e) {
    if (isProtectedTarget(e.target)) {
      e.preventDefault();
      return false;
    }
  }, true);

  document.addEventListener('copy', function(e) {
    if (isProtectedTarget(document.activeElement) || isProtectedTarget(
      window.getSelection && window.getSelection().anchorNode &&
      window.getSelection().anchorNode.parentElement
    )) {
      const sel = window.getSelection ? window.getSelection().toString() : '';

      if (sel.length > 30) {
        e.preventDefault();
        return false;
      }
    }
  }, true);

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('beforeprint', function() {
      if (document && document.body) document.body.setAttribute('data-print-blocked', 'true');
    });
    window.addEventListener('afterprint', function() {
      if (document && document.body) document.body.removeAttribute('data-print-blocked');
    });
  }

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', function(e) {
    const isMac = navigator.platform && navigator.platform.includes('Mac');
    const ctrl = isMac ? e.metaKey : e.ctrlKey;

    if (e.key === 'F12') {
      e.preventDefault();
      return false;
    }

    if (ctrl && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j')) {
      e.preventDefault();
      return false;
    }

    if (ctrl && (e.key === 'U' || e.key === 'u')) {
      e.preventDefault();
      return false;
    }

    if (ctrl && (e.key === 'P' || e.key === 'p')) {
      e.preventDefault();
      return false;
    }
  }, true);
  }
})();

// ZONE 02: STORAGE & SANITIZATION FACADE (StorageEngine DELEGATION & XSS/PROTOTYPE POLLUTION GUARDS)

function escapeHtml(str) {
  if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.escapeHtml === 'function') {
    return StorageEngine.escapeHtml(str);
  }
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function isSafeObjectKey(key) {
  return typeof key === 'string' && key !== '__proto__' && key !== 'constructor' && key !== 'prototype';
}

function sanitizeDeepObject(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(sanitizeDeepObject);
  const clean = Object.create(null);
  for (const key of Object.keys(obj)) {
    if (isSafeObjectKey(key)) {
      clean[key] = sanitizeDeepObject(obj[key]);
    }
  }
  return clean;
}

function safeGetStorage(key, fallback = null) {
  if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.getItem === 'function') {
    return StorageEngine.getItem(key, fallback);
  }
  try {
    if (typeof localStorage !== 'undefined' && localStorage.getItem) {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    }
  } catch (e) {}
  return fallback;
}

function safeSetStorage(key, value) {
  if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.setItem === 'function') {
    StorageEngine.setItem(key, value);
    return;
  }
  try {
    if (typeof localStorage !== 'undefined' && localStorage.setItem) {
      localStorage.setItem(key, value);
    }
  } catch (e) {
    console.warn('[Storage] Ghi dữ liệu thất bại (vượt quota hoặc bị chặn):', key, e && e.name);
  }
}

function safeRemoveStorage(key) {
  if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.removeItem === 'function') {
    StorageEngine.removeItem(key);
    return;
  }
  try {
    if (typeof localStorage !== 'undefined' && localStorage.removeItem) {
      localStorage.removeItem(key);
      localStorage.removeItem(key + '_cs');
    }
  } catch (e) {}
}

function safeGetJsonStorage(key, fallback = null, validator = null) {
  if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.getJson === 'function') {
    return StorageEngine.getJson(key, fallback, validator);
  }
  try {
    const raw = safeGetStorage(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const clean = sanitizeDeepObject(parsed);
    if (typeof validator === 'function') {
      return validator(clean) ? clean : fallback;
    }
    return clean !== null && clean !== undefined ? clean : fallback;
  } catch (e) {
    return fallback;
  }
}

// ZONE 03: DEVICE PERSONALIZATION, THERMAL SAVER, FURIGANA & COMPLETION TRACKING

const DEFAULT_DEVICE_SETTINGS = {
  mode: 'auto',        // 'auto' | 'mobile' | 'tablet' | 'desktop'
  fontSize: 'normal',  // 'small' | 'normal' | 'large' | 'xlarge'
  density: 'normal',   // 'compact' | 'normal' | 'comfort'
  thermalMode: false,  // true | false (vô hiệu hóa backdrop-filter làm mát GPU điện thoại)
  haptic: true         // true | false (rung phản hồi trên mobile)
};

function detectCurrentDevice() {
  if (typeof window === 'undefined') return 'desktop';
  const width = window.innerWidth || (document.documentElement && document.documentElement.clientWidth) || 1200;
  const hasTouch = ('ontouchstart' in window) || (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
  if (width < 768) return 'mobile';
  if (width <= 1024 && hasTouch) return 'tablet';
  if (width <= 900) return 'tablet';
  return 'desktop';
}

function getDeviceSettings() {
  const settings = safeGetJsonStorage(STORAGE_DEVICE_SETTINGS_KEY, DEFAULT_DEVICE_SETTINGS, (data) => {
    return data && typeof data === 'object' && !Array.isArray(data);
  });
  return normalizeDeviceSettings(settings);
}

function normalizeDeviceSettings(settings) {
  return {
    mode: ['auto', 'mobile', 'tablet', 'desktop'].includes(settings.mode) ? settings.mode : 'auto',
    fontSize: ['small', 'normal', 'large', 'xlarge'].includes(settings.fontSize) ? settings.fontSize : 'normal',
    density: ['compact', 'normal', 'comfort'].includes(settings.density) ? settings.density : 'normal',
    thermalMode: settings.thermalMode === true,
    haptic: settings.haptic !== false
  };
}

function saveDeviceSettings(settings) {
  const clean = normalizeDeviceSettings(settings);
  safeSetStorage(STORAGE_DEVICE_SETTINGS_KEY, JSON.stringify(clean));
  applyDeviceSettings(clean);
  return clean;
}

function applyDeviceSettings(settings) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (!root) return;

  const currentMode = settings.mode || 'auto';
  const detected = detectCurrentDevice();
  const effectiveDevice = currentMode === 'auto' ? detected : currentMode;

  const wasDrawer = typeof usesDrawerNavigation === 'function' && usesDrawerNavigation();
  root.setAttribute('data-device', effectiveDevice);
  root.setAttribute('data-device-mode', currentMode);
  root.setAttribute('data-font-size', settings.fontSize || 'normal');
  root.setAttribute('data-density', settings.density || 'normal');
  root.setAttribute('data-thermal-mode', settings.thermalMode ? 'true' : 'false');
  root.setAttribute('data-haptic', settings.haptic !== false ? 'true' : 'false');

  const badge = document.getElementById('detected-device-badge');
  if (badge) {
    const labels = {
      mobile: 'Điện thoại',
      tablet: 'Máy tính bảng',
      desktop: 'Máy tính'
    };
    const label = labels[effectiveDevice];
    badge.textContent = currentMode === 'auto' ? `Tự động · ${label}` : `Bố cục · ${label}`;
    if (detected === 'mobile' && effectiveDevice !== 'mobile') badge.textContent += ' · Vừa màn hình';
  }
  if (typeof updateMenuButtonState === 'function') {
    if (wasDrawer && !usesDrawerNavigation()) closeMobileSidebar();
    else updateMenuButtonState();
  }
}

function triggerHaptic(duration = 12, enabled) {
  try {
    if (!(enabled ?? getDeviceSettings().haptic)) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(duration);
    }
  } catch (e) {}
}

try {
  applyDeviceSettings(getDeviceSettings());
} catch (e) {}

function initDeviceSettings() {
  applyDeviceSettings(getDeviceSettings());

  const btnOpen = document.getElementById('btn-device-settings');
  const modal = document.getElementById('device-settings-modal');
  if (!btnOpen || !modal) return;

  const btnClose = document.getElementById('close-device-modal-btn');
  const btnSave = document.getElementById('save-device-modal-btn');
  const btnReset = document.getElementById('reset-device-modal-btn');
  const thermalToggle = document.getElementById('thermal-saver-toggle');
  const hapticToggle = document.getElementById('haptic-toggle');
  const hapticHint = document.getElementById('haptic-support-hint');
  const settingsStatus = document.getElementById('device-settings-status');
  const groups = [
    { selector: '#device-mode-selector', setting: 'mode', key: 'mode' },
    { selector: '#device-font-selector', setting: 'fontSize', key: 'font' },
    { selector: '#device-density-selector', setting: 'density', key: 'density' }
  ];
  let draft = null;
  let restoreFocus;
  let previousOverflow;
  let resizeTimer;

  const renderDraft = () => {
    applyDeviceSettings(draft);
    for (const { selector, setting, key } of groups) {
      modal.querySelectorAll(`${selector} .device-pill`).forEach(button => {
        const selected = button.dataset[key] === draft[setting];
        button.classList.toggle('active', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
    }
    thermalToggle.checked = draft.thermalMode;
    hapticToggle.checked = draft.haptic;
    hapticHint.textContent = typeof navigator.vibrate === 'function'
      ? 'Bật để thử rung ngay trên thiết bị này.'
      : 'Trình duyệt này không hỗ trợ rung.';
    settingsStatus.textContent = 'Đang xem trước. Bấm Lưu cài đặt để giữ thay đổi.';
  };

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => applyDeviceSettings(draft || getDeviceSettings()), 150);
  }, { passive: true });

  const openModal = () => {
    draft = getDeviceSettings();
    restoreFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    renderDraft();
    document.body.style.overflow = 'hidden';
    modal.classList.add('show-modal');
    modal.setAttribute('aria-hidden', 'false');
    modal.querySelector('#device-mode-selector .active')?.focus();
  };

  const closeModal = () => {
    modal.classList.remove('show-modal');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = previousOverflow || '';
    draft = null;
    applyDeviceSettings(getDeviceSettings());
    if (restoreFocus?.getClientRects().length) restoreFocus.focus();
    else if (usesDrawerNavigation()) document.getElementById('menu-toggle-btn')?.focus();
    else document.getElementById('btn-sidebar-gear')?.focus();
  };

  btnOpen.addEventListener('click', (event) => {
    event.stopPropagation();
    openModal();
  });
  btnClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && draft) closeModal();
  });

  for (const { selector, setting, key } of groups) {
    modal.querySelector(selector).addEventListener('click', (event) => {
      const button = event.target.closest('.device-pill');
      if (!button || !draft) return;
      draft[setting] = button.dataset[key];
      renderDraft();
    });
  }

  thermalToggle.addEventListener('change', () => {
    draft.thermalMode = thermalToggle.checked;
    renderDraft();
  });
  hapticToggle.addEventListener('change', () => {
    draft.haptic = hapticToggle.checked;
    renderDraft();
    if (draft.haptic) triggerHaptic(25, true);
  });

  btnSave.addEventListener('click', () => {
    saveDeviceSettings(draft);
    closeModal();
    triggerHaptic(20);
    showToast('Đã lưu cài đặt thiết bị.');
  });

  btnReset.addEventListener('click', () => {
    draft = { ...DEFAULT_DEVICE_SETTINGS };
    renderDraft();
  });
}


function initFuriganaToggle() {
  const btn = document.getElementById('btn-toggle-furigana');
  const saved = safeGetStorage(STORAGE_FURIGANA_KEY);
  const showFurigana = (saved !== 'false'); // Mặc định bật

  if (document.body && document.body.classList) {
    document.body.classList.toggle('hide-furigana', !showFurigana);
  }

  if (btn && btn.addEventListener) {
    btn.addEventListener('click', (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      const isCurrentlyHidden = document.body.classList.contains('hide-furigana');
      const willHide = !isCurrentlyHidden;
      document.body.classList.toggle('hide-furigana', willHide);
      safeSetStorage(STORAGE_FURIGANA_KEY, willHide ? 'false' : 'true');
      showToast(willHide ? "Đã ẩn Furigana (Chạm/rê chuột lên Kanji để xem)" : "Đã bật hiển thị Furigana");
      if (window.ExamEngine && typeof window.ExamEngine.syncFuriganaState === 'function') {
        window.ExamEngine.syncFuriganaState();
      }
    });
  }

  if (document && document.addEventListener) {
    document.addEventListener('keydown', (e) => {
      if (!e || !e.target) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (btn && btn.click) btn.click();
      }
    });

    document.addEventListener('click', (e) => {
      if (!document.body || !document.body.classList.contains('hide-furigana')) return;
      const ruby = e.target && e.target.closest ? e.target.closest('ruby') : null;
      if (ruby) {
        ruby.classList.toggle('furigana-revealed');
      } else {
        const revealed = document.querySelectorAll('ruby.furigana-revealed');
        if (revealed && revealed.length > 0) {
          revealed.forEach(r => r.classList.remove('furigana-revealed'));
        }
      }
    });
  }
}

const safeRAF = (typeof window !== 'undefined' && window.requestAnimationFrame)
  ? window.requestAnimationFrame.bind(window)
  : (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (cb => setTimeout(cb, 16)));

let currentActiveId = 'bai-1';
let lastLessonNumber = 1;
let lastRadicalId = 'radicals-1';
let moduleNavigationToken = 0;
let pendingModuleId = null;
let contentTransitionToken = 0;
let contentTransitionTimer = null;
let lastAnimatedRouteId = null;
let _cleanedActiveRouteId = null;

function extractLessonNumber(id) {
  if (!id) return null;
  const cleanId = String(id).trim().replace(/^#/, '');
  const m = cleanId.match(/^(?:bai|g?quiz|kaiwa|dokkai|kanji|kanji-flashcard)-(\d+)$/);
  if (m) return parseInt(m[1], 10);
  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.resolveModuleDescriptor === 'function') {
    const desc = NavigationEngine.resolveModuleDescriptor(cleanId);
    if (desc && (typeof desc.extractNumber === 'function' || /\d+/.test(cleanId))) {
      return NavigationEngine.extractLessonNumber(cleanId);
    }
  }
  return null;
}

function getCompletedModules() {
  return secureGetJsonStorage(STORAGE_COMPLETED_KEY, [], Array.isArray);
}

function isModuleCompleted(id) {
  return getCompletedModules().includes(id);
}

function showAppConfirm(title, message, onConfirm) {
  const modal = document.getElementById('app-confirm-modal');
  const titleEl = document.getElementById('confirm-modal-title');
  const msgEl = document.getElementById('confirm-modal-message');
  const okBtn = document.getElementById('confirm-modal-ok');
  const cancelBtn = document.getElementById('confirm-modal-cancel');
  const closeBtn = document.getElementById('confirm-modal-close');

  if (!modal || !okBtn || !cancelBtn || !titleEl || !msgEl) {
    if (typeof onConfirm === 'function') onConfirm();
    return;
  }

  titleEl.textContent = title || 'Xác nhận thao tác';

  msgEl.innerHTML = escapeHtml(String(message || '')).replace(/\n/g, '<br>');
  modal.classList.add('show-modal');
  modal.setAttribute('aria-hidden', 'false');

  const cleanup = () => {
    modal.classList.remove('show-modal');
    modal.setAttribute('aria-hidden', 'true');
    okBtn.onclick = null;
    cancelBtn.onclick = null;
    if (closeBtn) closeBtn.onclick = null;
  };

  okBtn.onclick = () => {
    cleanup();
    if (typeof onConfirm === 'function') onConfirm();
  };
  cancelBtn.onclick = cleanup;
  if (closeBtn) closeBtn.onclick = cleanup;
  modal.onclick = (e) => {
    if (e.target === modal) cleanup();
  };
}
window.showAppConfirm = showAppConfirm;

window.toggleLessonComplete = function(id) {
  let list = getCompletedModules();
  const exists = list.includes(id);

  if (exists) {
    list = list.filter(item => item !== id);
    showToast("Đã hủy đánh dấu hoàn thành");
  } else {
    list.push(id);
    showToast("Đã ghi nhận hoàn thành bài học!");
  }

  secureSetStorage(STORAGE_COMPLETED_KEY, JSON.stringify(list));

  const sidebarBtn = document.querySelector ? document.querySelector(`.menu-item-btn[data-id="${id}"]`) : null;
  if (sidebarBtn && sidebarBtn.querySelector) {
    const tag = sidebarBtn.querySelector('.item-tag');
    if (tag) {
      const isNow = !exists;
      if (isNow) {
        tag.className = 'item-tag completed';
        tag.textContent = 'Đã xong';
      } else {
        const isCurrent = (id === currentActiveId);
        const origSub = (tag.getAttribute && tag.getAttribute('data-sub')) || 'Minna';
        tag.className = isCurrent ? 'item-tag current' : 'item-tag';
        tag.textContent = isCurrent ? 'Đang học' : origSub;
      }
    }
  } else {
    renderSidebar();
  }
  updateHeaderProgress();

  const isNow = !exists;
  const completeButtons = document.querySelectorAll ? document.querySelectorAll('.btn-complete-lesson, #btn-complete-lesson') : [document.getElementById('btn-complete-lesson')].filter(Boolean);
  if (completeButtons && completeButtons.forEach) {
    completeButtons.forEach(btn => {
      if (!btn) return;
      btn.className = `btn-complete-lesson ${isNow ? 'is-completed' : ''} btn-pulse`;
      btn.innerHTML = isNow
        ? '✓ Đã hoàn thành (Bấm để hủy)'
        : '✓ Đánh dấu hoàn thành bài này';
      setTimeout(() => {
        if (btn.classList) btn.classList.remove('btn-pulse');
      }, 450);
    });
  }

  const completeIcons = document.querySelectorAll ? document.querySelectorAll('.btn-complete-icon') : [];
  if (completeIcons && completeIcons.forEach) {
    completeIcons.forEach(btn => {
      if (!btn) return;
      btn.className = `btn-complete-icon ${isNow ? 'is-completed' : ''}`;
      btn.title = isNow ? 'Đã hoàn thành (Bấm để hủy)' : 'Đánh dấu hoàn thành';
      btn.innerHTML = `<span class="complete-icon-mark">${isNow ? '✓' : '○'}</span>`;
    });
  }
};

// ZONE 04: DATA SYNCHRONIZATION, ON-DEMAND CHUNK LOADER & IDLE PREFETCH PIPELINE (NavigationEngine DAG)

const TOTAL_CURRICULUM_MODULES = 217; // 50 Bài Minna + 50 Trắc nghiệm + 50 Đọc hiểu + 50 Chữ Hán + 17 Nhóm bộ thủ

function getTotalCurriculumModules() {
  const base = (typeof CURRICULUM_MANIFEST !== 'undefined' && typeof CURRICULUM_MANIFEST.getTotalModulesCount === 'function')
    ? CURRICULUM_MANIFEST.getTotalModulesCount()
    : ((typeof CURRICULUM_MANIFEST !== 'undefined' && Number.isFinite(Number(CURRICULUM_MANIFEST.totalModules)))
        ? Number(CURRICULUM_MANIFEST.totalModules)
        : TOTAL_CURRICULUM_MODULES);
  const pluginExtra = (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.getRegisteredProgressCount === 'function')
    ? NavigationEngine.getRegisteredProgressCount()
    : 0;
  return base + pluginExtra;
}

function syncLoadedData() {
  const root = (typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : {}));

  const lessonChunks = [
    typeof lessons_1_5 !== 'undefined' ? lessons_1_5 : null,
    typeof lessons_6_10 !== 'undefined' ? lessons_6_10 : null,
    typeof lessons_11_15 !== 'undefined' ? lessons_11_15 : null,
    typeof lessons_16_20 !== 'undefined' ? lessons_16_20 : null,
    typeof lessons_21_25 !== 'undefined' ? lessons_21_25 : null,
    typeof lessons_26_30 !== 'undefined' ? lessons_26_30 : null,
    typeof lessons_31_35 !== 'undefined' ? lessons_31_35 : null,
    typeof lessons_36_40 !== 'undefined' ? lessons_36_40 : null,
    typeof lessons_41_45 !== 'undefined' ? lessons_41_45 : null,
    typeof lessons_46_50 !== 'undefined' ? lessons_46_50 : null
  ];

  const existingLessons = Array.isArray(root.lessonsData) ? root.lessonsData : [];
  const lessonMap = new Map();
  existingLessons.forEach(l => { if (l && l.id) lessonMap.set(l.id, l); });

  lessonChunks.forEach(chunk => {
    if (Array.isArray(chunk)) {
      chunk.forEach(l => {
        if (l && l.id) {
          const norm = (typeof DataNormalizer !== 'undefined' && typeof DataNormalizer.normalizeLesson === 'function')
            ? DataNormalizer.normalizeLesson(l)
            : l;
          lessonMap.set(norm.id, norm);
        }
      });
    }
  });

  root.lessonsData = Array.from(lessonMap.values()).sort((a, b) => {
    const na = parseInt(String(a.id).replace(/^(?:bai|lesson)-/, ''), 10) || 0;
    const nb = parseInt(String(b.id).replace(/^(?:bai|lesson)-/, ''), 10) || 0;
    return na - nb;
  });

  const quizChunks = [
    typeof quizzes_1_5 !== 'undefined' ? quizzes_1_5 : null,
    typeof quizzes_6_10 !== 'undefined' ? quizzes_6_10 : null,
    typeof quizzes_11_15 !== 'undefined' ? quizzes_11_15 : null,
    typeof quizzes_16_20 !== 'undefined' ? quizzes_16_20 : null,
    typeof quizzes_21_25 !== 'undefined' ? quizzes_21_25 : null,
    typeof quizzes_26_30 !== 'undefined' ? quizzes_26_30 : null,
    typeof quizzes_31_35 !== 'undefined' ? quizzes_31_35 : null,
    typeof quizzes_36_40 !== 'undefined' ? quizzes_36_40 : null,
    typeof quizzes_41_45 !== 'undefined' ? quizzes_41_45 : null,
    typeof quizzes_46_50 !== 'undefined' ? quizzes_46_50 : null
  ];

  if (!root.practiceQuizData || typeof root.practiceQuizData !== 'object') {
    root.practiceQuizData = {};
  }
  quizChunks.forEach(chunk => {
    if (chunk && typeof chunk === 'object') {
      Object.assign(root.practiceQuizData, chunk);
    }
  });

  const grammarQuizChunks = [
    typeof grammar_quizzes_1_5 !== 'undefined' ? grammar_quizzes_1_5 : null,
    typeof grammar_quizzes_6_10 !== 'undefined' ? grammar_quizzes_6_10 : null,
    typeof grammar_quizzes_11_15 !== 'undefined' ? grammar_quizzes_11_15 : null,
    typeof grammar_quizzes_16_20 !== 'undefined' ? grammar_quizzes_16_20 : null,
    typeof grammar_quizzes_21_25 !== 'undefined' ? grammar_quizzes_21_25 : null,
    typeof grammar_quizzes_26_30 !== 'undefined' ? grammar_quizzes_26_30 : null,
    typeof grammar_quizzes_31_35 !== 'undefined' ? grammar_quizzes_31_35 : null,
    typeof grammar_quizzes_36_40 !== 'undefined' ? grammar_quizzes_36_40 : null,
    typeof grammar_quizzes_41_45 !== 'undefined' ? grammar_quizzes_41_45 : null,
    typeof grammar_quizzes_46_50 !== 'undefined' ? grammar_quizzes_46_50 : null
  ];
  if (!root.grammarPracticeQuizData || typeof root.grammarPracticeQuizData !== 'object') {
    root.grammarPracticeQuizData = {};
  }
  grammarQuizChunks.forEach(chunk => {
    if (chunk && typeof chunk === 'object') {
      Object.assign(root.grammarPracticeQuizData, chunk);
    }
  });

  if (typeof dokkaiData !== 'undefined' && Array.isArray(dokkaiData) && dokkaiData.length) {
    root.dokkaiData = dokkaiData;
  }

  if (typeof radicalsData !== 'undefined' && Array.isArray(radicalsData) && radicalsData.length) {
    root.radicalsData = radicalsData;
  }

  const kanjiChunks = [
    typeof kanji_1_5 !== 'undefined' ? kanji_1_5 : null,
    typeof kanji_6_10 !== 'undefined' ? kanji_6_10 : null,
    typeof kanji_11_15 !== 'undefined' ? kanji_11_15 : null,
    typeof kanji_16_20 !== 'undefined' ? kanji_16_20 : null,
    typeof kanji_21_25 !== 'undefined' ? kanji_21_25 : null,
    typeof kanji_26_30 !== 'undefined' ? kanji_26_30 : null,
    typeof kanji_31_35 !== 'undefined' ? kanji_31_35 : null,
    typeof kanji_36_40 !== 'undefined' ? kanji_36_40 : null,
    typeof kanji_41_45 !== 'undefined' ? kanji_41_45 : null,
    typeof kanji_46_50 !== 'undefined' ? kanji_46_50 : null
  ];
  const kanjiMap = new Map();
  const existingK = Array.isArray(root.kanjiLessonsData) ? root.kanjiLessonsData : [];
  existingK.forEach(k => { if (k && (k.id || k.lesson)) kanjiMap.set(k.id || `kanji-${k.lesson}`, k); });
  if (typeof kanjiLessonsData !== 'undefined' && Array.isArray(kanjiLessonsData)) {
    kanjiLessonsData.forEach(k => { if (k && (k.id || k.lesson)) kanjiMap.set(k.id || `kanji-${k.lesson}`, k); });
  }
  kanjiChunks.forEach(chunk => {
    if (Array.isArray(chunk)) {
      chunk.forEach(k => { if (k && (k.id || k.lesson)) kanjiMap.set(k.id || `kanji-${k.lesson}`, k); });
    }
  });
  if (kanjiMap.size > 0) {
    root.kanjiLessonsData = Array.from(kanjiMap.values()).sort((a, b) => (a.lesson || 0) - (b.lesson || 0));
    if (typeof window !== 'undefined') window.kanjiLessonsData = root.kanjiLessonsData;
  }

  const kaiwaChunks = [
    typeof kaiwa_1_10 !== 'undefined' ? kaiwa_1_10 : null,
    typeof kaiwa_11_20 !== 'undefined' ? kaiwa_11_20 : null,
    typeof kaiwa_21_30 !== 'undefined' ? kaiwa_21_30 : null,
    typeof kaiwa_31_40 !== 'undefined' ? kaiwa_31_40 : null,
    typeof kaiwa_41_50 !== 'undefined' ? kaiwa_41_50 : null
  ];
  if (!root.KAIWA_DATA || typeof root.KAIWA_DATA !== 'object') {
    root.KAIWA_DATA = {};
  }
  kaiwaChunks.forEach(chunk => {
    if (chunk && typeof chunk === 'object') {
      Object.assign(root.KAIWA_DATA, chunk);
    }
  });

  const mondaiChunks = [
    typeof kaiwa_mondai_1_10 !== 'undefined' ? kaiwa_mondai_1_10 : null,
    typeof kaiwa_mondai_11_20 !== 'undefined' ? kaiwa_mondai_11_20 : null,
    typeof kaiwa_mondai_21_25 !== 'undefined' ? kaiwa_mondai_21_25 : null
  ];
  if (!root.KAIWA_MONDAI_DATA || typeof root.KAIWA_MONDAI_DATA !== 'object') {
    root.KAIWA_MONDAI_DATA = {};
  }
  mondaiChunks.forEach(chunk => {
    if (chunk && typeof chunk === 'object') {
      Object.assign(root.KAIWA_MONDAI_DATA, chunk);
    }
  });

  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.runRegisteredDataSync === 'function') {
    NavigationEngine.runRegisteredDataSync(root);
  }
}

syncLoadedData();

const _loadedScriptUrls = new Set();
const _loadingScriptPromises = new Map();

function getScriptUrlForModule(id) {
  if (!id || typeof id !== 'string') return null;
  const cleanId = id.trim().replace(/^#/, '').trim();
  if (!cleanId) return null;
  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.getRegisteredScriptUrl === 'function') {
    const pluginUrl = NavigationEngine.getRegisteredScriptUrl(cleanId);
    if (pluginUrl) return pluginUrl;
  }
  if (typeof CURRICULUM_MANIFEST !== 'undefined') {
    if (typeof CURRICULUM_MANIFEST.resolveChunkUrl === 'function') {
      const resolved = CURRICULUM_MANIFEST.resolveChunkUrl(cleanId);
      if (resolved) return resolved;
    } else if (typeof CURRICULUM_MANIFEST.getScriptUrl === 'function') {
      const manifestUrl = CURRICULUM_MANIFEST.getScriptUrl(cleanId);
      if (manifestUrl) return manifestUrl;
    }
  }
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
  if (cleanId.startsWith('dokkai')) {
    return 'data/dokkai.js';
  }
  if (cleanId.startsWith('radicals')) {
    return 'data/radicals_data.js';
  }
  const kanjiMatch = cleanId.match(/^(?:kanji)[^\d]*(\d+)/i);
  if (kanjiMatch) {
    const num = parseInt(kanjiMatch[1], 10);
    if (!Number.isFinite(num) || num < 1 || num > 50) return null;
    const start = Math.floor((num - 1) / 5) * 5 + 1;
    const end = start + 4;
    return `data/kanji_${start}_${end}.js`;
  }
  if (cleanId.startsWith('kanji')) {
    return 'data/kanji_1_5.js';
  }
  return null;
}

function loadScriptAsync(src) {
  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.loadScriptAsync === 'function') {
    return NavigationEngine.loadScriptAsync(src, syncLoadedData);
  }
  if (!src) return Promise.resolve();
  if (_loadedScriptUrls.has(src)) return Promise.resolve();
  if (_loadingScriptPromises.has(src)) return _loadingScriptPromises.get(src);

  const promise = new Promise((resolve) => {
    if (typeof document === 'undefined' || !document.createElement) {
      _loadedScriptUrls.add(src);
      resolve();
      return;
    }
    const existing = (typeof document.querySelector === 'function')
      ? document.querySelector(`script[src*="${src}"]`)
      : null;
    if (existing) {
      _loadedScriptUrls.add(src);
      syncLoadedData();
      resolve();
      return;
    }
    let resolvedSrc = src;
    if (!/^(?:data|blob):/i.test(src) && !/[?&]v=/.test(src) && typeof document.querySelector === 'function') {
      const appScriptEl = document.querySelector('script[src*="app.js?v="]');
      const appAttr = appScriptEl
        ? ((typeof appScriptEl.getAttribute === 'function' ? appScriptEl.getAttribute('src') : '') || appScriptEl.src || '')
        : '';
      const vMatch = appAttr.match(/[?&]v=([0-9A-Za-z_]+)/);
      if (vMatch) {
        resolvedSrc = src + (src.includes('?') ? '&' : '?') + 'v=' + vMatch[1];
      }
    }
    const script = document.createElement('script');
    script.src = resolvedSrc;
    script.async = true;
    script.onload = () => {
      _loadedScriptUrls.add(src);
      _loadingScriptPromises.delete(src);
      syncLoadedData();
      resolve();
    };
    script.onerror = (err) => {
      script.remove?.();
      _loadingScriptPromises.delete(src);
      console.warn(`[LazyLoader] Không thể nạp file ${src}:`, err);
      resolve();
    };
    document.head.appendChild(script);
  });

  _loadingScriptPromises.set(src, promise);
  return promise;
}

function isModuleDataReady(id) {
  if (/^gquiz-\d+$/.test(id)) {
    syncLoadedData();
    return Boolean(_rootScope.grammarPracticeQuizData?.[id]?.length);
  }
  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.isModuleDataReady === 'function') {
    syncLoadedData();
    return NavigationEngine.isModuleDataReady(id, _rootScope);
  }
  if (!id || typeof id !== 'string') return true;
  syncLoadedData();
  const root = (typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : {}));
  const lm = id.match(/^(?:bai|lesson)-(\d+)$/);
  if (lm) {
    const list = Array.isArray(root.lessonsData) ? root.lessonsData : [];
    return list.some(l => l && (l.id === `bai-${lm[1]}` || l.id === `lesson-${lm[1]}`));
  }
  const qm = id.match(/^quiz-(\d+)$/);
  if (qm) {
    const map = root.practiceQuizData || {};
    return Boolean(map[id] && Array.isArray(map[id]) && map[id].length > 0);
  }
  const kwm = id.match(/^kaiwa-(\d+)$/);
  if (kwm) {
    const kMap = root.KAIWA_DATA || {};
    return Boolean(kMap[id] && Array.isArray(kMap[id].dialogue) && kMap[id].dialogue.length > 0);
  }
  if (id.startsWith('dokkai')) {
    const dList = (typeof dokkaiData !== 'undefined' && Array.isArray(dokkaiData)) ? dokkaiData : (root.dokkaiData || []);
    return dList.length > 0;
  }
  if (id.startsWith('radicals')) {
    const rList = (typeof radicalsData !== 'undefined' && Array.isArray(radicalsData)) ? radicalsData : (root.radicalsData || []);
    return rList.length > 0;
  }
  if (id.startsWith('kanji')) {
    const kList = (typeof kanjiLessonsData !== 'undefined' && Array.isArray(kanjiLessonsData)) ? kanjiLessonsData : (root.kanjiLessonsData || []);
    const km = id.match(/^(?:kanji)[^\d]*(\d+)/i);
    if (km) {
      const num = parseInt(km[1], 10);
      return kList.some(k => k && (k.lesson === num || k.id === id || k.id === `kanji-${num}`));
    }
    return kList.length > 0;
  }
  return true;
}

const _attemptedCompanionUrls = new Set();

function getKaiwaCompanionUrls(id) {
  if (!id || typeof id !== 'string') return [];
  const cleanId = id.trim().replace(/^#/, '').trim();
  if (typeof CURRICULUM_MANIFEST !== 'undefined' && typeof CURRICULUM_MANIFEST.getCompanionUrls === 'function') {
    return CURRICULUM_MANIFEST.getCompanionUrls(cleanId) || [];
  }
  const m = cleanId.match(/^kaiwa-(\d+)$/);
  if (!m) return [];
  const num = parseInt(m[1], 10);
  if (!Number.isFinite(num) || num < 1 || num > 25) return [];
  if (num <= 10) return ['data/kaiwa_mondai_1_10.js'];
  if (num <= 20) return ['data/kaiwa_mondai_11_20.js'];
  return ['data/kaiwa_mondai_21_25.js'];
}

function ensureKaiwaCompanionLoaded(id) {
  const urls = getKaiwaCompanionUrls(id);
  if (!urls || urls.length === 0) return Promise.resolve();
  const pending = urls.filter(u => !_loadedScriptUrls.has(u) && !_attemptedCompanionUrls.has(u));
  if (pending.length === 0) {
    syncLoadedData();
    return Promise.resolve();
  }
  return Promise.all(
    pending.map(u => {
      _attemptedCompanionUrls.add(u);
      return loadScriptAsync(u).catch(() => null);
    })
  ).then(() => {
    syncLoadedData();
  });
}

function ensureModuleDataLoaded(id) {
  if (/^gquiz-\d+$/.test(id)) {
    const url = CURRICULUM_MANIFEST.getGrammarQuizScriptUrl(id);
    return url ? loadScriptAsync(url).then(syncLoadedData) : Promise.resolve();
  }
  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.ensureModuleDataLoaded === 'function') {
    return NavigationEngine.ensureModuleDataLoaded(id, {
      getUrl: getScriptUrlForModule,
      getCompanionUrls: getKaiwaCompanionUrls,
      onSync: syncLoadedData,
      context: _rootScope,
      syncsPlugins: true
    });
  }
  const companionPromise = ensureKaiwaCompanionLoaded(id);
  if (isModuleDataReady(id)) {
    return companionPromise;
  }
  const url = getScriptUrlForModule(id);
  if (!url) {
    return companionPromise;
  }
  return Promise.all([
    loadScriptAsync(url).then(() => { syncLoadedData(); }),
    companionPromise
  ]);
}

function renderLazyLoader(id) {
  const content = document.getElementById('lesson-content');
  if (!content) return;
  let label = '';
  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.getRegisteredLoaderLabel === 'function') {
    label = NavigationEngine.getRegisteredLoaderLabel(id) || '';
  }
  if (!label) {
    const num = extractLessonNumber(id);
    const typeText = /^g?quiz-/.test(id) ? 'Bài tập Trắc nghiệm'
      : id.startsWith('kaiwa-') ? 'Hội thoại & Luyện tập C'
      : id.startsWith('dokkai-') ? 'Bài Đọc hiểu'
      : id.startsWith('kanji-') ? 'Chữ Hán & Mẹo nhớ'
      : id.startsWith('radicals-') ? 'Bộ thủ tiếng Nhật'
      : 'Bài học Minna';
    label = num ? `${typeText} Bài ${num}` : typeText;
  }

  content.innerHTML = `
    <div class="module-lazy-loader" role="status" aria-live="polite">
      <div class="lazy-loader-spinner" aria-hidden="true"></div>
      <div class="lazy-loader-text">Đang tải dữ liệu ${escapeHtml(label)}...</div>
    </div>
  `;
}

function renderLazyLoadError(id, content, message) {
  const target = content || (typeof document !== 'undefined' && document.getElementById ? document.getElementById('lesson-content') : null);
  if (!target) return;
  const safeId = escapeHtml(String(id || 'bai-1'));
  const msg = escapeHtml(message || `Không thể tải dữ liệu cho mục "${String(id || '')}".`);
  target.innerHTML = `
    <div class="module-lazy-loader module-lazy-error" role="alert">
      <div class="lazy-loader-text">${msg}</div>
      <button type="button" class="btn-redo" data-retry-module="${safeId}" onclick="switchModule(this.getAttribute('data-retry-module'))">↻ Thử lại</button>
    </div>
  `;
}

let _searchPrefetchStarted = false;
function prefetchRemainingDataForSearch() {
  if (_searchPrefetchStarted) return;
  _searchPrefetchStarted = true;

  const fallbackUrls = [
    'data/reference_hub_data.js',
    'data/lessons_6_10.js', 'data/lessons_11_15.js', 'data/lessons_16_20.js',
    'data/lessons_21_25.js', 'data/lessons_26_30.js', 'data/lessons_31_35.js',
    'data/lessons_36_40.js', 'data/lessons_41_45.js', 'data/lessons_46_50.js',
    'data/dokkai.js',
    'data/quizzes_1_5.js', 'data/quizzes_6_10.js', 'data/quizzes_11_15.js',
    'data/quizzes_16_20.js', 'data/quizzes_21_25.js', 'data/quizzes_26_30.js',
    'data/quizzes_31_35.js', 'data/quizzes_36_40.js', 'data/quizzes_41_45.js',
    'data/quizzes_46_50.js',
    'data/radicals_data.js',
    'data/kanji_1_5.js', 'data/kanji_6_10.js', 'data/kanji_11_15.js',
    'data/kanji_16_20.js', 'data/kanji_21_25.js', 'data/kanji_26_30.js',
    'data/kanji_31_35.js', 'data/kanji_36_40.js', 'data/kanji_41_45.js',
    'data/kanji_46_50.js',
    'data/kaiwa_1_10.js', 'data/kaiwa_11_20.js', 'data/kaiwa_21_30.js',
    'data/kaiwa_31_40.js', 'data/kaiwa_41_50.js',
    'data/kaiwa_mondai_1_10.js', 'data/kaiwa_mondai_11_20.js', 'data/kaiwa_mondai_21_25.js'
  ];
  const baseUrls = (typeof CURRICULUM_MANIFEST !== 'undefined' && typeof CURRICULUM_MANIFEST.getAllPrefetchUrls === 'function')
    ? CURRICULUM_MANIFEST.getAllPrefetchUrls()
    : fallbackUrls;
  const pluginUrls = (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.getRegisteredPrefetchUrls === 'function')
    ? NavigationEngine.getRegisteredPrefetchUrls()
    : [];
  const allUrls = Array.from(new Set([...baseUrls, ...pluginUrls]));

  let i = 0;
  const scheduleNextSearch = () => {
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(loadNext);
    } else {
      setTimeout(loadNext, 120);
    }
  };
  function loadNext() {
    if (i >= allUrls.length) return;
    const quietFor = Date.now() - lastMobileNavInteraction;
    if (document.hidden || quietFor < 900) {
      setTimeout(scheduleNextSearch, document.hidden ? 1000 : 900 - quietFor);
      return;
    }
    const url = allUrls[i++];
    loadScriptAsync(url).then(scheduleNextSearch);
  }
  scheduleNextSearch();
}

let lastUserInteractionAt = 0;

function startIdlePrefetch() {
  if (typeof window === 'undefined') return;
  const fallbackQueue = [
    'data/lessons_6_10.js',
    'data/quizzes_1_5.js',
    'data/radicals_data.js',
    'data/dokkai.js',
    'data/lessons_11_15.js',
    'data/quizzes_6_10.js',
    'data/lessons_16_20.js',
    'data/lessons_21_25.js',
    'data/lessons_26_30.js',
    'data/lessons_31_35.js',
    'data/lessons_36_40.js',
    'data/lessons_41_45.js',
    'data/lessons_46_50.js',
    'data/quizzes_11_15.js',
    'data/quizzes_16_20.js',
    'data/quizzes_21_25.js',
    'data/quizzes_26_30.js',
    'data/quizzes_31_35.js',
    'data/quizzes_36_40.js',
    'data/quizzes_41_45.js',
    'data/quizzes_46_50.js',
    'data/kanji_1_5.js',
    'data/kanji_6_10.js',
    'data/kanji_11_15.js',
    'data/kanji_16_20.js',
    'data/kanji_21_25.js',
    'data/kanji_26_30.js',
    'data/kanji_31_35.js',
    'data/kanji_36_40.js',
    'data/kanji_41_45.js',
    'data/kanji_46_50.js',
    'data/kaiwa_1_10.js',
    'data/kaiwa_11_20.js',
    'data/kaiwa_21_30.js',
    'data/kaiwa_31_40.js',
    'data/kaiwa_41_50.js',
    'data/kaiwa_mondai_1_10.js',
    'data/kaiwa_mondai_11_20.js',
    'data/kaiwa_mondai_21_25.js'
  ];
  const manifestQueue = (typeof CURRICULUM_MANIFEST !== 'undefined' && typeof CURRICULUM_MANIFEST.getAllPrefetchUrls === 'function')
    ? CURRICULUM_MANIFEST.getAllPrefetchUrls()
    : fallbackQueue;
  const pluginUrls = (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.getRegisteredPrefetchUrls === 'function')
    ? NavigationEngine.getRegisteredPrefetchUrls()
    : [];
  const idleQueue = Array.from(new Set([...manifestQueue, ...pluginUrls]));

  let queueIdx = 0;
  const scheduleNextIdle = () => {
    if (queueIdx >= idleQueue.length) return;
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(processNextIdle);
    } else {
      setTimeout(processNextIdle, 600);
    }
  };
  function processNextIdle() {
    if (queueIdx >= idleQueue.length) return;
    const quietFor = Date.now() - Math.max(lastMobileNavInteraction || 0, lastUserInteractionAt || 0);
    if (document.hidden || quietFor < 1500) {
      setTimeout(scheduleNextIdle, document.hidden ? 1000 : 1500 - quietFor);
      return;
    }
    const nextUrl = idleQueue[queueIdx++];
    loadScriptAsync(nextUrl).then(() => setTimeout(scheduleNextIdle, 300));
  }

  setTimeout(scheduleNextIdle, 2500);
}

// Prefer the current lesson, then the next unfinished one, wrapping over gaps.
function getCoverLesson(completed, lastActive, total) {
  const done = new Set(completed);
  const last = /^(?:bai|kanji|kanji-flashcard|g?quiz|dokkai)-([1-9]\d*)$/.exec(lastActive || '');
  const start = last && Number(last[1]) <= total ? Number(last[1]) : 1;
  let next = null;
  let finished = 0;
  for (let offset = 0; offset < total; offset++) {
    const number = (start - 1 + offset) % total + 1;
    if (done.has(`bai-${number}`)) finished++;
    else if (next === null) next = number;
  }
  return { number: next ?? start, finished, review: next === null };
}

function updateCoverLesson(completed) {
  const section = typeof CURRICULUM_MANIFEST !== 'undefined'
    ? CURRICULUM_MANIFEST.getSection?.('bai-') : null;
  const total = section?.count || 50;
  const { number, finished, review } = getCoverLesson(completed, safeGetStorage(STORAGE_LAST_ACTIVE_KEY), total);
  const course = section?.subtext?.(number) || (number <= 25 ? 'Minna N5' : 'Minna N4');
  const action = review ? 'Ôn lại bài' : (finished || number > 1) ? 'Học tiếp' : 'Vào học ngay';
  const title = `${action} · Bài ${number} · ${course}`;
  const setText = (selector, value) => {
    const node = document.querySelector?.(selector);
    if (node) node.textContent = value;
  };
  setText('.cover-study-course', `${review ? 'Ôn tập' : 'Hôm nay'} · ${course}`);
  setText('.cover-study-number', `Bài ${number}`);
  setText('.cover-study-total', `/ ${total}`);
  setText('.cover-study-action', action);
  setText('.cover-quick-enter-btn span', action);
  setText('.neo-ring-pct', `${Math.round(100 * finished / total)}%`);
  const ring = document.querySelector?.('.neo-hero-ring-center .ring-fill');
  if (ring?.setAttribute) {
    ring.setAttribute('stroke-dasharray', `${2 * Math.PI * 46 * finished / total} 290`);
    ring.setAttribute('stroke-linecap', finished ? 'round' : 'butt');
  }
  for (const selector of ['.bento-hero-card', '.cover-quick-enter-btn']) {
    const button = document.querySelector?.(selector);
    if (!button?.setAttribute) continue;
    button.setAttribute('data-target', `#bai-${number}`);
    button.setAttribute('title', title);
    button.setAttribute('aria-label', `${title}. Đã học ${finished} trên ${total} bài.`);
  }
}

function updateHeaderProgress() {
  const completed = getCompletedModules();
  const total = getTotalCurriculumModules();
  const count = new Set(completed).size;
  updateCoverLesson(completed);
  const percent = total > 0 ? Math.min(100, Math.round((count / total) * 100)) : 0;

  const sub = document.getElementById('header-goal-subtitle');
  const fill = document.getElementById('header-progress-fill');
  const wrap = document.getElementById('header-progress-wrap');
  const progressText = `Tiến độ: ${count}/${total} mục (${percent}%)`;
  if (sub) sub.textContent = progressText;
  if (fill) fill.style.width = `${percent}%`;
  if (wrap) wrap.title = `Tiến độ hoàn thành khóa học: ${count}/${total} mục (${percent}%)`;

  if (typeof renderUserAccountChips === 'function') {
    renderUserAccountChips();
  }
}

// ZONE 05: JAPANESE SPEECH, DIALOGUE VOICES & PROSODY ENGINE (AudioEngine DELEGATION)

const DEFAULT_USER_SPEED = 0.96;
const DEFAULT_USER_PITCH = 1.00;

let currentSpeechAudio = null;
let currentAudioSessionId = 0; // Epoch Counter chống Race Condition phát lặp đa giọng
let activeOnlineAudioAbort = null; // Bộ dọn dẹp tiến trình Online Audio (Google/Youdao) đang chờ/retry
let activeSpeechSafetyTimer = null; // Quản lý Timer bảo vệ trạng thái nút bấm
let activeSpeechCancel = null;
let lastSpeechClickTime = 0; // Debounce bảo vệ chống spam click phần cứng
let lastSpeechText = '';


function cleanSpeechText(text) {
  if (typeof AudioEngine !== 'undefined' && typeof AudioEngine.cleanSpeechText === 'function') {
    return AudioEngine.cleanSpeechText(text);
  }
  return String(text || '')
    .replace(/<ruby[^>]*>\s*([A-Z]{2,})\s*<rt[^>]*>(.*?)<\/rt>\s*<\/ruby>/g, '$2')
    .replace(/<ruby[^>]*>\s*何\s*<rt[^>]*>(いく)<\/rt>\s*<\/ruby>/g, '$1')
    .replace(/<rt>.*?<\/rt>/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[\(（]\s*な\s*[\)）]/g, '')
    .replace(/^[～~]+|[～~]+$/g, '')
    .replace(/['"\\]/g, ' ')
    .trim();
}

function formatJapaneseGrammarSpeech(text) {
  if (typeof AudioEngine !== 'undefined' && typeof AudioEngine.applyProsody === 'function') {
    return AudioEngine.applyProsody(text);
  }
  if (!text) return '';
  let str = String(text).trim();

  str = str
    .replace(/<ruby[^>]*>\s*([A-Z]{2,})\s*<rt[^>]*>(.*?)<\/rt>\s*<\/ruby>/g, '$2')
    .replace(/<ruby[^>]*>\s*何\s*<rt[^>]*>(いく)<\/rt>\s*<\/ruby>/g, '$1')
    .replace(/<rt>.*?<\/rt>/g, '')
    .replace(/<[^>]*>/g, '');
  str = str.replace(/['"\\]/g, ' ');

  str = str.replace(/,/g, '、')
           .replace(/\.(?!\d)/g, '。')
           .replace(/\?/g, '？')
           .replace(/!/g, '！')
           .replace(/;/g, '、')
           .replace(/:/g, '：');

  str = str.replace(/([、。！？])\s+/g, '$1')
           .replace(/\s+([、。！？])/g, '$1');

  const rawClean = str.replace(/[、。！？\s]/g, '');
  const isQuestion = /(?:か|ですか|ますか|でしょうか)$/.test(rawClean);
  const hasMultipleClausesOrParticles = /[ぁ-んァ-ヶ一-龥]+(?:は|が|を|に|で|へ|と|も)\s*[ぁ-んァ-ヶ一-龥]+/.test(str);
  const hasSpaces = /\s/.test(str);

  if (rawClean.length <= 6 && !isQuestion && !hasMultipleClausesOrParticles && !hasSpaces && !/[、。！？]/.test(str)) {
    return str;
  }

  const discourseWords = (typeof window !== 'undefined' && window.DISCOURSE_PAUSE_WORDS)
    || (typeof global !== 'undefined' && global.DISCOURSE_PAUSE_WORDS)
    || [
      'そして', 'それから', 'それに', 'それで', 'ですから', 'だから',
      'しかし', 'でも', 'けれども', 'だけど', 'また', 'あるいは', 'または',
      'では', 'それでは', 'じゃ', 'ところで', 'たとえば', '例えば',
      '実は', 'じつは', 'まず', 'つぎに', '次に', 'さいごに', '最後に',
      'はい', 'いいえ', 'ええ', 'すみません', 'すいません', 'ごめんなさい',
      'おはようございます', 'こんにちは', 'こんばんは', 'はじめまして',
      'どうぞ', 'あのう', 'ええと'
    ];
  const discoursePattern = new RegExp(
    `(^|[。！？\\n])\\s*(${discourseWords.join('|')})(?:\\s*|(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9]))(?!([、。！？』」）\\)]|$))`,
    'g'
  );
  str = str.replace(discoursePattern, '$1$2、');

  str = str.replace(/([ぁ-んァ-ヶ一-龥]{2,})(たら|だら)(?!(?:[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1$2、');
  str = str.replace(/(?!さようなら|さよなら)([ぁ-んァ-ヶ一-龥]{2,})(なら)(?!(?:[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1$2、');
  str = str.replace(/([ぁ-んァ-ヶ一-龥]+)(えば|けば|せば|てば|ねば|べば|めば|れば|いれば|ければ)(?!(?:[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1$2、');
  str = str.replace(/([ぁ-んァ-ヶ一-龥]+(?:ときは|ときに|とき|場合は|場合))(?!(?:[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9]{3,})/g, '$1、');
  str = str.replace(/([ぁ-んァ-ヶ一-龥]+(?:ます|です|ました|でした|だ|た|かった|ない|たい|る|う|く|い))から(?!(?:です|だ|でした|だろう|[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1から、');
  str = str.replace(/([ぁ-んァ-ヶ一-龥]{2,})ので(?!(?:す|すか|だ|である|[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1ので、');
  str = str.replace(/([ぁ-んァ-ヶ一-龥]{2,})のに(?!(?:に|[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1のに、');
  str = str.replace(/(?<![ぁ-んァ-ヶ一-龥])(?!いつでも|どこでも|だれでも|誰でも|何でも|なんでも|どちらでも|どれでも|いくらでも|そうでも)([ぁ-んァ-ヶ一-龥]{2,})(ても|でも)(?!(?:も|[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1$2、');
  str = str.replace(/([ぁ-んァ-ヶ一-龥]{3,})(ても|でも)(?!(?:も|[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, (match, p1, p2) => {
    if (/^(?:いつでも|どこでも|だれでも|誰でも|何でも|なんでも|どちらでも|どれでも|いくらでも|そうでも)$/.test(p1 + p2)) {
      return match;
    }
    return p1 + p2 + '、';
  });
  str = str.replace(/(けど|けれど|けれども)(?!(?:[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1、');
  str = str.replace(/([ぁ-んァ-ヶ一-龥]+(?:ですが|ますが|でしたが|ましたが|思いますが))(?!(?:[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1、');
  str = str.replace(/([ぁ-んァ-ヶ一-龥]{2,})ながら(?!(?:[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1ながら、');
  str = str.replace(/([ぁ-んァ-ヶ一-龥]{2,})(てから|でから)(?!(?:[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9])/g, '$1$2、');
  str = str.replace(/([ぁ-んァ-ヶ一-龥]{2,})(たり|だり)(?!(?:[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥]+(?:たり|だり))/g, '$1$2、');
  str = str.replace(/(については|というのは|にとっては|に対しては|においては)(?!(?:[、。！？』」）\\)]|$))(?=[ぁ-んァ-ヶ一-龥A-Za-z0-9]{3,})/g, '$1、');
  str = str.replace(/([」』])と(?!(?:[、。！？』」）\\)]|$))(?=(?:言い|いい|聞き|きき|思い|おもい|答え|こたえ|書い|かい|話|叫び))/g, '$1と、');

  // Khử khoảng trắng sách giáo khoa giữa các ký tự tiếng Nhật để đọc liền mạch chuẩn Kaiwa
  str = str.replace(/([ぁ-んァ-ヶー一-龯々。、！？「」『』（）])\s+(?=[ぁ-んァ-ヶー一-龯々0-9A-Za-z「『（])/g, '$1')
           .replace(/([0-9A-Za-z])\s+(?=[ぁ-んァ-ヶー一-龯々])/g, '$1');

  str = str.replace(/、+/g, '、')
           .replace(/。+/g, '。')
           .replace(/、([。！？])/g, '$1')
           .replace(/([。！？])、/g, '$1')
           .replace(/\s+/g, ' ')
           .trim();

  // Tự động chuyển dấu chấm ở cuối câu hỏi (か。 -> か？) để kích hoạt ngữ điệu hỏi vút lên ↗
  str = str.replace(/([^。！？]+(?:ですか|ますか|でしょうか|ませんか|ましょうか|んですか|のですか|どこですか|何ですか|だれですか|どなたですか|いくらですか|いくつですか|どうですか|どうでしたか))。/g, '$1？');

  if (!/[。！？]$/.test(str)) {
    if (/(?:か|でしょうか|ですか|ますか|のか|かい)$/.test(str)) {
      str += '？';
    } else if (str.length >= 6 || /(?:です|ます|だ|でした|ました|ません|だった|ではない|じゃない|ですよ|ですね|ますよ|ますね|のだ|んだ)$/.test(str)) {
      str += '。';
    }
  }

  return str;
}
window.formatJapaneseGrammarSpeech = formatJapaneseGrammarSpeech;

function hasKanjiCharacter(text) {
  if (typeof KanjiEngine !== 'undefined' && typeof KanjiEngine.hasKanji === 'function') {
    return KanjiEngine.hasKanji(text);
  }
  if (!text) return false;
  const clean = String(text).replace(/<[^>]*>/g, '');
  return /[\u4e00-\u9faf\u3400-\u4dbf\uf900-\ufaff]/.test(clean);
}

function isVocabTermLong(v) {
  if (!v) return false;
  const cleanKanji = cleanSpeechText(v.kanji || '');
  const cleanHira = cleanSpeechText(v.hiragana || '');
  if (cleanKanji.includes('/') || cleanHira.includes('/')) return true;
  if (cleanKanji.length >= 8 || cleanHira.length >= 8) return true;
  return false;
}

function normalizeVoiceSetting(value, min, max, fallback) {
  const number = parseFloat(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

function getStudyVoiceSettings() {
  return {
    speed: normalizeVoiceSetting(safeGetStorage('speechgen_speed'), 0.75, 1.25, DEFAULT_USER_SPEED),
    pitch: normalizeVoiceSetting(safeGetStorage('speechgen_pitch'), 0.85, 1.20, DEFAULT_USER_PITCH)
  };
}

function setStudyVoiceSettings({ speed, pitch }) {
  safeSetStorage('speechgen_speed', String(speed));
  safeSetStorage('speechgen_pitch', String(pitch));
}

function stopAllSpeechAudio() {

  currentAudioSessionId++;
  if (activeSpeechCancel) {
    const cancel = activeSpeechCancel;
    activeSpeechCancel = null;
    cancel();
  }

  if (activeSpeechSafetyTimer) {
    clearTimeout(activeSpeechSafetyTimer);
    activeSpeechSafetyTimer = null;
  }

  if (typeof activeOnlineAudioAbort === 'function') {
    try {
      activeOnlineAudioAbort();
    } catch (e) {}
    activeOnlineAudioAbort = null;
  }

  if (currentSpeechAudio) {
    try {
      currentSpeechAudio.pause();
      currentSpeechAudio.currentTime = 0;
      currentSpeechAudio.src = '';
    } catch (e) {}
    currentSpeechAudio = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }

  if (typeof document !== 'undefined' && document.querySelectorAll) {
    document.querySelectorAll('.is-speaking').forEach(b => {
      if (b && b.classList) b.classList.remove('is-speaking');
    });
  }

  if (typeof window !== 'undefined' && window.KaiwaEngine && typeof window.KaiwaEngine.stopAllKaiwaAudio === 'function') {
    if (!window._suppressKaiwaCrossStop) {
      try {
        window._suppressKaiwaCrossStop = true;
        window.KaiwaEngine.stopAllKaiwaAudio();
      } catch (e) {
      } finally {
        window._suppressKaiwaCrossStop = false;
      }
    }
  }
}
window.stopAllSpeechAudio = stopAllSpeechAudio;


function playOnlineJapaneseAudio(text, stopRelay, safetyTimer, forcedSessionId, rate = 1, onPlaying) {
  const sessionId = typeof forcedSessionId === 'number' ? forcedSessionId : currentAudioSessionId;
  const clean = formatJapaneseGrammarSpeech(text) || cleanSpeechText(text);
  if (!clean || typeof Audio !== 'function') {
    if (safetyTimer) clearTimeout(safetyTimer);
    if (stopRelay) stopRelay(false);
    return;
  }

  const shortText = clean.length > 180 ? clean.substring(0, 180) : clean;
  const encoded = encodeURIComponent(shortText);



  const sources = [
    {
      name: 'Google TTS',
      url: `https://translate.google.com/translate_tts?ie=UTF-8&tl=ja&client=tw-ob&q=${encoded}`,
      noReferrer: true
    },
    {
      name: 'Youdao JP',
      url: `https://dict.youdao.com/dictvoice?audio=${encoded}&le=jap`,
      noReferrer: false
    }
  ];

  let srcIdx = 0;
  let finished = false;
  let sourceTimer = null;
  let activeAudio = null;

  activeOnlineAudioAbort = function() {
    finished = true;
    if (sourceTimer) {
      clearTimeout(sourceTimer);
      sourceTimer = null;
    }
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
        activeAudio.src = '';
      } catch (e) {}
      activeAudio = null;
    }
  };

  function endPlayback(success) {
    if (finished) return;
    finished = true;
    if (sourceTimer) {
      clearTimeout(sourceTimer);
      sourceTimer = null;
    }
    if (safetyTimer) clearTimeout(safetyTimer);
    if (currentSpeechAudio === activeAudio) currentSpeechAudio = null;
    if (activeAudio) activeAudio = null;
    activeOnlineAudioAbort = null;
    if (stopRelay) stopRelay(success);
  }

  function tryNextSource() {
    if (finished || sessionId !== currentAudioSessionId) return;
    if (srcIdx >= sources.length) {
      endPlayback(false);
      return;
    }

    const src = sources[srcIdx++];
    const audio = new Audio();
    activeAudio = audio;
    currentSpeechAudio = audio;

    if (src.noReferrer) {
      try {
        audio.referrerPolicy = 'no-referrer';
        audio.setAttribute('referrerpolicy', 'no-referrer');
      } catch (e) {}
    }
    audio.preload = 'auto';
    audio.src = src.url;
    audio.playbackRate = rate;

    const isCurrentSource = () => !finished && sessionId === currentAudioSessionId && activeAudio === audio;
    const retry = () => {
      if (!isCurrentSource()) return;
      clearTimeout(sourceTimer);
      activeAudio = null;
      currentSpeechAudio = null;
      audio.pause();
      audio.src = '';
      tryNextSource();
    };
    sourceTimer = setTimeout(retry, 4500);

    audio.onplaying = () => {
      if (!isCurrentSource()) return;
      clearTimeout(sourceTimer);
      if (onPlaying) onPlaying('online');
    };
    audio.onended = () => {
      if (isCurrentSource()) endPlayback(true);
    };
    audio.onerror = retry;
    try {
      audio.play()?.catch(retry);
    } catch (e) {
      retry();
    }
  }

  tryNextSource();
}

async function speakJapanese(text, btnElement, ev, _speakerKey, settings, playback = {}) {
  ev?.stopPropagation?.();
  const now = Date.now();
  if (!playback.onDone && lastSpeechClickTime && (now - lastSpeechClickTime < 160) && text === lastSpeechText) return;
  lastSpeechClickTime = now;
  lastSpeechText = text;

  const speechText = formatJapaneseGrammarSpeech(text) || cleanSpeechText(text);
  if (!speechText) {
    playback.onDone?.(false);
    return;
  }

  stopAllSpeechAudio();
  const sessionId = ++currentAudioSessionId;
  const controller = new AbortController();
  const voice = window.StudyVoiceEngine;
  const btn = btnElement || ev?.currentTarget;
  const config = settings || getStudyVoiceSettings();
  let finished = false;

  const finish = success => {
    if (finished || sessionId !== currentAudioSessionId) return;
    finished = true;
    clearTimeout(activeSpeechSafetyTimer);
    activeSpeechSafetyTimer = null;
    activeSpeechCancel = null;
    btn?.classList.remove('is-speaking');
    if (!success && !playback.onDone) showToast('Chưa phát được giọng tiếng Nhật. Hãy kiểm tra kết nối rồi bấm loa lại.');
    playback.onDone?.(success);
  };

  activeSpeechCancel = () => {
    controller.abort();
    playback.onState?.('idle');
  };
  activeSpeechSafetyTimer = setTimeout(() => {
    controller.abort();
    finish(false);
  }, 95000 + speechText.length * 500);
  btn?.classList.add('is-speaking');
  playback.onState?.('loading');
  if (voice && !voice.isReady() && !playback.onState) showToast('Đang tải giọng đọc tiếng Nhật cho lần sử dụng đầu tiên…');

  try {
    await voice.play(speechText, {
      ...config,
      signal: controller.signal,
      onPlaying: () => {
        if (sessionId === currentAudioSessionId) playback.onState?.('playing');
      }
    });
    finish(true);
  } catch (error) {
    if (controller.signal.aborted) return;
    console.warn('Open JTalk:', error.message);
    finish(false);
  }
}

window.speakJapanese = speakJapanese;

const SPEAKER_ICON_HTML = `<svg class="speaker-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;


const APP_ICONS = (typeof window !== 'undefined' && window.APP_ICONS)
  || (typeof global !== 'undefined' && global.APP_ICONS)
  || {};

function getWordCategoryKey(type) {
  if (typeof LessonViewRenderer !== 'undefined' && typeof LessonViewRenderer.getWordCategoryKey === 'function') {
    return LessonViewRenderer.getWordCategoryKey(type);
  }
  const raw = String(type || '').trim();
  if (/nhóm\s*1|nhóm\s*2|nhóm\s*3|nhóm\s*i|đt|động\s*từ/i.test(raw)) return 'verb';
  if (/danh\s*từ|\bdt\b|đại\s*từ/i.test(raw)) return 'noun';
  if (/tính\s*từ|đuôi\s*i|đuôi\s*na|\btt\b/i.test(raw)) return 'adj';
  return 'other';
}

function formatWordTypeBadge(type) {
  if (typeof LessonViewRenderer !== 'undefined' && typeof LessonViewRenderer.formatWordTypeBadge === 'function') {
    return LessonViewRenderer.formatWordTypeBadge(type);
  }
  return type ? `<span class="type-pill type-default">${escapeHtml(String(type).trim())}</span>` : '-';
}

function renderGrammarExamples(examples, fallbackHtml) {
  if (typeof LessonViewRenderer !== 'undefined' && typeof LessonViewRenderer.renderGrammarExamples === 'function') {
    return LessonViewRenderer.renderGrammarExamples(examples, fallbackHtml, {
      cleanSpeechText,
      SPEAKER_ICON_HTML
    });
  }
  if (fallbackHtml) return `<div class="example-box"><div class="example-jp">${fallbackHtml}</div></div>`;
  return '<div class="example-empty">Chưa có ví dụ</div>';
}

function showToast(message) {
  const toast = document.getElementById('toast-notification');
  if (!toast) return;
  toast.innerHTML = escapeHtml(String(message || ''));
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}


let quizScrollObserver = null;

function initScrollReveal() {
  if (quizScrollObserver) {
    quizScrollObserver.disconnect();
    quizScrollObserver = null;
  }

  const cards = document.querySelectorAll ? document.querySelectorAll('.quiz-card') : [];
  if (!cards || cards.length === 0) return;

  if (typeof IntersectionObserver !== 'undefined') {
    quizScrollObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: document.getElementById('main-content') || null,
      rootMargin: '250px 0px',
      threshold: 0.01
    });

    cards.forEach(card => {
      quizScrollObserver.observe(card);
    });
  } else {
    cards.forEach(card => card.classList.add('revealed'));
  }
}

// ZONE 06: SIDEBAR SINGLE-ACCORDION, SYNC BAR & LESSON VIEW RENDERER (50 MINNA LESSONS)

function renderSidebar(options = {}) {
  const sidebarMenu = document.getElementById('sidebar-menu');
  if (!sidebarMenu) return;

  const pluginSig = (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.getRegisteredSidebarSignature === 'function')
    ? NavigationEngine.getRegisteredSidebarSignature()
    : '';
  const prevPluginSig = (sidebarMenu.dataset && typeof sidebarMenu.dataset.pluginSidebarSig === 'string')
    ? sidebarMenu.dataset.pluginSidebarSig
    : '';
  const forceRebuild = Boolean(options && options.forceRebuild) || (pluginSig !== prevPluginSig);

  const isInitialLoad = !sidebarMenu.children || sidebarMenu.children.length === 0;
  if (!isInitialLoad && !forceRebuild && sidebarMenu.querySelector && sidebarMenu.querySelector('.accordion-group')) {
    const allItemBtns = sidebarMenu.querySelectorAll ? sidebarMenu.querySelectorAll('.menu-item-btn') : [];
    if (allItemBtns && allItemBtns.length > 0) {
      allItemBtns.forEach(btn => {
        const id = btn.getAttribute('data-id');
        if (!id) return;
        const isComp = isModuleCompleted(id);
        const isRefHubRoute = currentActiveId === 'reference-hub' || currentActiveId === 'master-hub' || currentActiveId === 'conjugation-lab' || currentActiveId === 'mistake-notebook' || currentActiveId === 'analytics-hub' || currentActiveId === 'streak-zen';
        const curSub = (window.StudyToolsEngine && window.StudyToolsEngine.state && window.StudyToolsEngine.state.refSubTab) || 'kana';
        const isCur = (id === currentActiveId) ||
          (isRefHubRoute && id === `ref-${curSub}`);
        btn.classList.toggle('active', isCur);
        const tag = btn.querySelector ? btn.querySelector('.item-tag') : null;
        if (tag) {
          const origSub = tag.getAttribute ? tag.getAttribute('data-sub') : null;
          tag.className = isComp ? 'item-tag completed' : (isCur ? 'item-tag current' : 'item-tag');
          if (isComp) {
            tag.textContent = 'Đã xong';
          } else if (isCur) {
            tag.textContent = 'Đang học';
          } else {
            tag.textContent = origSub || '';
          }
        }
      });
      const maziiBtn = sidebarMenu.querySelector ? sidebarMenu.querySelector('.sidebar-mazii-btn') : null;
      if (maziiBtn && maziiBtn.classList) {
        maziiBtn.classList.toggle('active', currentActiveId === 'mazii-dict');
      }
      const examBtn = sidebarMenu.querySelector ? sidebarMenu.querySelector('.sidebar-exam-btn') : null;
      if (examBtn && examBtn.classList) {
        examBtn.classList.toggle('active', currentActiveId === 'exam' || String(currentActiveId).startsWith('exam-'));
      }
      return;
    }
  }

  if (sidebarMenu.dataset) {
    sidebarMenu.dataset.pluginSidebarSig = pluginSig;
  }

  const openGroupIds = new Set();
  try {
    if (sidebarMenu.querySelectorAll) {
      const openEls = sidebarMenu.querySelectorAll('.accordion-group.open');
      if (openEls && openEls.length) {

        const lastOpen = openEls[openEls.length - 1];
        if (lastOpen && lastOpen.id) openGroupIds.add(lastOpen.id);
      }
    }
  } catch (e) {}

  sidebarMenu.innerHTML = '';
  const fragment = (typeof document !== 'undefined' && document.createDocumentFragment) ? document.createDocumentFragment() : null;

  const maziiQuickEl = document.createElement('div');
  maziiQuickEl.className = 'sidebar-mazii-quick';
  maziiQuickEl.innerHTML = `
    <button type="button" class="sidebar-mazii-btn ${currentActiveId === 'mazii-dict' ? 'active' : ''}" onclick="switchModule('mazii-dict')" title="Tra cứu từ vựng, chữ Hán và viết tay">
      <span class="mazii-quick-left">
        <span class="mazii-icon">${APP_ICONS.book}</span>
        <span class="mazii-title">Từ Điển &amp; Viết Tay</span>
      </span>
      <span class="mazii-badge">Tra từ</span>
    </button>
  `;
  if (fragment) {
    fragment.appendChild(maziiQuickEl);
  } else {
    sidebarMenu.appendChild(maziiQuickEl);
  }

  const examQuickEl = document.createElement('div');
  examQuickEl.className = 'sidebar-exam-quick';
  examQuickEl.innerHTML = `
    <button type="button" class="sidebar-exam-btn ${(currentActiveId === 'exam' || String(currentActiveId).startsWith('exam-')) ? 'active' : ''}" onclick="switchModule('exam')" title="Luyện thi JLPT N5 &amp; N4: 50 đề thi chuẩn">
      <span class="exam-quick-left">
        <span class="exam-icon">${(typeof APP_ICONS !== 'undefined' && APP_ICONS.torii) ? APP_ICONS.torii : '<svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6C8 7.2 16 7.2 21 6 M4.5 9H19.5 M12 6.8V9 M7.5 9V21 M16.5 9V21 M6.5 21H8.5 M15.5 21H17.5"></path></svg>'}</span>
        <span class="exam-text-col">
          <span class="exam-title-main">Luyện Thi JLPT</span>
          <span class="exam-title-sub">N5 &bull; N4</span>
        </span>
      </span>
      <span class="exam-badge">50 Đề</span>
    </button>
  `;
  if (fragment) {
    fragment.appendChild(examQuickEl);
  } else {
    sidebarMenu.appendChild(examQuickEl);
  }

  const masterHubQuickEl = document.createElement('div');
  masterHubQuickEl.className = 'sidebar-mazii-quick';
  const isRefQuickActive = currentActiveId === 'reference-hub' || currentActiveId === 'master-hub' || String(currentActiveId).startsWith('ref-');
  masterHubQuickEl.innerHTML = `
    <button type="button" class="sidebar-mazii-btn ${isRefQuickActive ? 'active' : ''}" onclick="switchModule('reference-hub')" title="Tra cứu nhanh: Kana, Lượng từ, Trợ từ, Thời gian &amp; Kính ngữ">
      <span class="mazii-quick-left">
        <span class="mazii-icon">${(window.MASTER_SUITE_ICONS && window.MASTER_SUITE_ICONS.reference) || APP_ICONS.radicalsGrid || APP_ICONS.book}</span>
        <span class="mazii-title">Tra Cứu Kiến Thức</span>
      </span>
      <span class="mazii-badge">5 Bảng</span>
    </button>
  `;
  if (fragment) {
    fragment.appendChild(masterHubQuickEl);
  } else {
    sidebarMenu.appendChild(masterHubQuickEl);
  }

  const root = (typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : {}));
  const loadedLessons = Array.isArray(root.lessonsData) ? root.lessonsData : (typeof lessonsData !== 'undefined' && Array.isArray(lessonsData) ? lessonsData : []);
  const loadedQuizzes = (root.practiceQuizData && typeof root.practiceQuizData === 'object') ? root.practiceQuizData : (typeof practiceQuizData !== 'undefined' && practiceQuizData ? practiceQuizData : {});
  const loadedDokkai = (typeof dokkaiData !== 'undefined' && Array.isArray(dokkaiData)) ? dokkaiData : (Array.isArray(root.dokkaiData) ? root.dokkaiData : []);
  const loadedKanji = (typeof kanjiLessonsData !== 'undefined' && Array.isArray(kanjiLessonsData)) ? kanjiLessonsData : (Array.isArray(root.kanjiLessonsData) ? root.kanjiLessonsData : []);
  const loadedRadicals = (typeof radicalsData !== 'undefined' && Array.isArray(radicalsData)) ? radicalsData : (Array.isArray(root.radicalsData) ? root.radicalsData : []);
  const sidebarIcons = APP_ICONS.sidebar || {};
  const manifestApi = typeof CURRICULUM_MANIFEST !== 'undefined' ? CURRICULUM_MANIFEST : (root.CURRICULUM_MANIFEST || null);
  const getCountFor = (prefix, fallback) => (manifestApi && typeof manifestApi.getSectionCount === 'function')
    ? manifestApi.getSectionCount(prefix, fallback)
    : fallback;
  const lessonCount = getCountFor('bai-', 50);
  const kaiwaCount = getCountFor('kaiwa-', lessonCount);
  const quizCount = getCountFor('quiz-', lessonCount);
  const dokkaiCount = getCountFor('dokkai-', lessonCount);
  const kanjiCount = getCountFor('kanji-', lessonCount);
  const radicalCount = getCountFor('radicals-', 17);

  const groups = [
    {
      id: "group-lessons",
      title: "Bài Học",
      order: 10,
      icon: sidebarIcons.lessons || APP_ICONS.book,
      isOpenDefault: false,
      items: Array.from({ length: lessonCount }, (_, i) => {
        const num = i + 1;
        const id = `bai-${num}`;
        const lesson = loadedLessons.find(l => l && (l.id === id || l.id === `lesson-${num}`));
        return {
          id,
          label: lesson ? lesson.title.split(':')[0] : `Bài ${num}`,
          defaultSub: num <= 25 ? 'Minna N5' : 'Minna N4',
          sub: id === currentActiveId ? 'Đang học' : (num <= 25 ? 'Minna N5' : 'Minna N4'),
          isCurrent: id === currentActiveId
        };
      })
    },
    {
      id: "group-kaiwa",
      title: "Hội Thoại",
      order: 20,
      icon: sidebarIcons.kaiwa || APP_ICONS.kaiwaWave,
      isOpenDefault: false,
      items: Array.from({ length: kaiwaCount }, (_, i) => {
        const num = i + 1;
        const kwId = `kaiwa-${num}`;
        const kwMap = root.KAIWA_DATA || {};
        const kw = kwMap[kwId];
        return {
          id: kwId,
          label: kw ? `Hội thoại Bài ${num}: ${kw.titleVi}` : `Hội thoại Bài ${num}`,
          sub: "Kaiwa • 練習C",
          isCurrent: kwId === currentActiveId
        };
      })
    },
    {
      id: "group-quiz",
      title: "Bài Tập",
      order: 30,
      icon: sidebarIcons.quiz || APP_ICONS.bolt,
      isOpenDefault: false,
      items: Array.from({ length: quizCount }, (_, i) => {
        const num = i + 1;
        const qId = `quiz-${num}`;
        const count = (loadedQuizzes[qId] && Array.isArray(loadedQuizzes[qId])) ? loadedQuizzes[qId].length : 70;
        return {
          id: qId,
          label: `Bài Tập Bài ${num}`,
          sub: `${count} Câu`,
          isCurrent: qId === currentActiveId
        };
      })
    },
    {
      id: "group-dokkai",
      title: "Đọc Hiểu",
      order: 40,
      icon: sidebarIcons.dokkai || APP_ICONS.newspaper,
      isOpenDefault: false,
      items: Array.from({ length: dokkaiCount }, (_, i) => {
        const num = i + 1;
        const dId = `dokkai-${num}`;
        const d = loadedDokkai.find(item => item && item.id === dId);
        return {
          id: dId,
          label: d ? d.title.replace('Bài Đọc Hiểu - ', '') : `Bài Đọc Hiểu ${num}`,
          sub: "1 Bài • 5 Câu",
          isCurrent: dId === currentActiveId
        };
      })
    },
    {
      id: "group-kanji",
      title: "Mẹo Nhớ Kanji",
      order: 50,
      icon: sidebarIcons.kanji || APP_ICONS.pen,
      isOpenDefault: false,
      items: Array.from({ length: kanjiCount }, (_, i) => {
        const num = i + 1;
        const kId = `kanji-${num}`;
        const k = loadedKanji.find(item => item && (item.id === kId || item.lesson === num));
        return {
          id: kId,
          label: `Bài ${num} Chữ Hán`,
          sub: k ? `${k.items.length} Từ vựng • Mẹo nhớ` : 'Mẹo nhớ Chữ Hán',
          isCurrent: kId === currentActiveId
        };
      })
    },
    {
      id: "group-radicals",
      title: "Bộ Thủ",
      order: 60,
      icon: sidebarIcons.radicals || APP_ICONS.radicalsGrid,
      isOpenDefault: false,
      items: Array.from({ length: radicalCount }, (_, i) => {
        const num = i + 1;
        const rId = `radicals-${num}`;
        const r = loadedRadicals.find(item => item && item.id === rId);
        return {
          id: rId,
          label: r ? r.title : `Bộ thủ ${num} nét`,
          sub: r ? `${r.items.length} Bộ` : `Nhóm ${num} nét`,
          isCurrent: rId === currentActiveId
        };
      })
    },
    {
      id: "group-master-suite",
      title: "Tra Cứu Kiến Thức",
      order: 70,
      icon: sidebarIcons.masterSuite || APP_ICONS.radicalsGrid,
      isOpenDefault: false,
      items: [
        {
          id: 'ref-kana',
          label: 'Bảng Kana & Biến Âm',
          sub: '150 Chữ',
          icon: (window.MASTER_SUITE_ICONS && window.MASTER_SUITE_ICONS.reference) || APP_ICONS.radicalsGrid || '',
          isCurrent: currentActiveId === 'ref-kana' || currentActiveId === 'reference-hub' || currentActiveId === 'master-hub'
        },
        {
          id: 'ref-counters',
          label: 'Bảng Đếm Lượng Từ',
          sub: '10 Nhóm',
          icon: (window.MASTER_SUITE_ICONS && window.MASTER_SUITE_ICONS.notebook) || APP_ICONS.cards || '',
          isCurrent: currentActiveId === 'ref-counters'
        },
        {
          id: 'ref-particles',
          label: 'Trợ Từ Đối Chiếu',
          sub: '16 Cặp',
          icon: APP_ICONS.bolt || '',
          isCurrent: currentActiveId === 'ref-particles'
        },
        {
          id: 'ref-time',
          label: 'Thời Gian & Từ Hỏi 5W1H',
          sub: 'Mốc & Phó từ',
          icon: (window.MASTER_SUITE_ICONS && window.MASTER_SUITE_ICONS.timer) || '',
          isCurrent: currentActiveId === 'ref-time'
        },
        {
          id: 'ref-keigo',
          label: 'Tự–Tha Động Từ & Kính Ngữ',
          sub: 'N4 Trọng tâm',
          icon: (window.MASTER_SUITE_ICONS && window.MASTER_SUITE_ICONS.star) || '',
          isCurrent: currentActiveId === 'ref-keigo'
        },
        {
          id: 'ref-conjugation',
          label: 'Sổ Tay Chia Thể',
          sub: '12 ĐT • 7 TT',
          icon: (window.MASTER_SUITE_ICONS && window.MASTER_SUITE_ICONS.notebook) || APP_ICONS.book || '',
          isCurrent: currentActiveId === 'ref-conjugation' || currentActiveId === 'conjugation-lab'
        }
      ]
    },
    {
      id: "group-exam",
      title: "Luyện Thi JLPT",
      order: 80,
      icon: sidebarIcons.exam || APP_ICONS.torii,
      isOpenDefault: false,
      items: (root.EXAMS_MANIFEST && Array.isArray(root.EXAMS_MANIFEST.exams) ? root.EXAMS_MANIFEST.exams : []).map(ex => {
        const isCur = (currentActiveId === ex.id || currentActiveId === `exam-${ex.code.toLowerCase()}`);
        return {
          id: ex.id,
          label: `${ex.code}: ${ex.title.replace(/^Đề\s+[Nn][45]-\d+:\s*/, '').split('—')[0].trim()}`,
          sub: `${ex.level} • ${ex.questionCount || (ex.level === 'N5' ? 67 : 70)} câu`,
          isCurrent: isCur
        };
      })
    }
  ];

  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.getRegisteredSidebarGroups === 'function') {
    const pluginGroups = NavigationEngine.getRegisteredSidebarGroups(currentActiveId, root);
    pluginGroups.forEach(pg => {
      if (!pg || !pg.id || !Array.isArray(pg.items) || pg.items.length === 0) return;
      const sanitizedItems = pg.items
        .filter(it => it && it.id)
        .map(it => ({
          id: escapeHtml(String(it.id)),
          label: escapeHtml(String(it.label || it.id)),
          sub: escapeHtml(String(it.sub || '')),
          icon: it.icon || '',
          isCurrent: Boolean(it.isCurrent)
        }));
      if (sanitizedItems.length === 0) return;
      const existingGroup = groups.find(g => g.id === pg.id);
      if (existingGroup) {
        const seen = new Set(existingGroup.items.map(it => it.id));
        sanitizedItems.forEach(it => {
          if (!seen.has(it.id)) {
            seen.add(it.id);
            existingGroup.items.push(it);
          }
        });
      } else {
        groups.push({
          id: escapeHtml(String(pg.id)),
          title: escapeHtml(String(pg.title || pg.id)),
          order: Number.isFinite(Number(pg.order)) ? Number(pg.order) : 100,
          icon: pg.icon || APP_ICONS.bolt || APP_ICONS.book,
          isOpenDefault: false,
          items: sanitizedItems
        });
      }
    });
  }

  groups.sort((a, b) => {
    const oa = Number.isFinite(Number(a.order)) ? Number(a.order) : 100;
    const ob = Number.isFinite(Number(b.order)) ? Number(b.order) : 100;
    return oa - ob;
  });

  groups.forEach(group => {

    const isOpen = openGroupIds.has(group.id);

    const groupEl = document.createElement('div');
    groupEl.className = `accordion-group ${isOpen ? 'open' : ''}`;
    groupEl.id = group.id;

    groupEl.innerHTML = `
      <button class="accordion-header" aria-expanded="${isOpen}">
        <div class="accordion-header-left">
          <span class="accordion-group-icon" aria-hidden="true">${group.icon || ''}</span>
          <span>${group.title}</span>
        </div>
        <div class="accordion-header-right">
          <span class="accordion-badge">${group.items.length}</span>
          <svg class="accordion-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </button>
      <div class="accordion-body">
        <ul class="accordion-menu-list">
          ${group.items.map(it => {
            const isComp = isModuleCompleted(it.id);
            const isCur = Boolean(it.isCurrent) || (it.id === currentActiveId);
            const origSub = it.defaultSub || it.sub || '';
            const activeClass = isCur ? 'active' : '';
            const tagClass = isComp ? 'item-tag completed' : (isCur ? 'item-tag current' : 'item-tag');
            const tagLabel = isComp ? 'Đã xong' : (isCur ? 'Đang học' : origSub);

            return `
              <li>
                <button class="menu-item-btn ${activeClass}" data-id="${it.id}">
                  <div class="item-left-content">
                    ${it.icon ? `<span class="menu-item-icon" aria-hidden="true">${it.icon}</span>` : ''}
                    <span>${it.label}</span>
                  </div>
                  <span class="${tagClass}" data-sub="${escapeHtml(origSub)}">${tagLabel}</span>
                </button>
              </li>
            `;
          }).join('')}
        </ul>
      </div>
    `;

    const headerBtn = groupEl.querySelector('.accordion-header');
    if (headerBtn && headerBtn.addEventListener) {
      headerBtn.addEventListener('click', (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const isCurrentlyOpen = groupEl.classList.contains('open');

        const allGroups = sidebarMenu.querySelectorAll ? sidebarMenu.querySelectorAll('.accordion-group') : [];
        if (allGroups && allGroups.forEach) {
          allGroups.forEach(g => {
            if (g && g.classList) {
              g.classList.remove('open');
              const btn = g.querySelector ? g.querySelector('.accordion-header') : null;
              if (btn && btn.setAttribute) btn.setAttribute('aria-expanded', 'false');
            }
          });
        }

        if (!isCurrentlyOpen) {
          groupEl.classList.add('open');
          headerBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }

    const itemBtns = groupEl.querySelectorAll ? groupEl.querySelectorAll('.menu-item-btn') : [];
    itemBtns.forEach(btn => {
      if (btn && btn.addEventListener) {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-id');
          switchModule(targetId);
          closeMobileSidebar();
        });
      }
    });

    if (fragment) {
      fragment.appendChild(groupEl);
    } else {
      sidebarMenu.appendChild(groupEl);
    }
  });

  if (fragment) {
    sidebarMenu.appendChild(fragment);
  }
}


let currentKanjiTab = (typeof window !== 'undefined' && window.currentKanjiTab) ? window.currentKanjiTab : 'list';
if (typeof window !== 'undefined') window.currentKanjiTab = currentKanjiTab;

function renderModuleSyncBar(lessonNum, activeMode) {
  const num = parseInt(lessonNum, 10) || 1;
  const maxLessons = (typeof CURRICULUM_MANIFEST !== 'undefined' && typeof CURRICULUM_MANIFEST.getSectionCount === 'function')
    ? CURRICULUM_MANIFEST.getSectionCount('bai-', 50)
    : 50;
  const prevNum = num > 1 ? num - 1 : null;
  const nextNum = num < maxLessons ? num + 1 : null;
  const modePrefix = activeMode === 'quiz' && currentActiveId === `gquiz-${num}` ? 'gquiz' : ['quiz', 'kaiwa', 'dokkai', 'kanji', 'sap-xep-cau'].includes(activeMode) ? activeMode : 'bai';
  const isKanji = activeMode === 'kanji';
  const activeKanjiTab = (typeof window !== 'undefined' && window.currentKanjiTab) || currentKanjiTab || 'list';
  const isFcTab = isKanji && activeKanjiTab === 'flashcard';
  const isListTab = isKanji && !isFcTab;

  return `
    <div class="module-sync-bar" aria-label="Chuyển nhanh chế độ học Bài ${num}">
      <div class="module-sync-tabs${activeMode === 'lesson' || activeMode === 'sap-xep-cau' ? ' so-quick-switch' : ''}">
        <button type="button" class="sync-tab-btn so-lesson-tab ${activeMode === 'lesson' ? 'active' : ''}" onclick="switchModule('bai-${num}')" title="Lý thuyết Bài ${num}" aria-label="Lý thuyết Bài ${num}">
          <span class="sync-tab-icon">${APP_ICONS.book}</span>
          <span class="sync-tab-label">Lý thuyết</span>
        </button>
        <button type="button" class="sync-tab-btn ${activeMode === 'kaiwa' ? 'active' : ''}" onclick="switchModule('kaiwa-${num}')" title="Hội thoại Bài ${num}" aria-label="Hội thoại Bài ${num}">
          <span class="sync-tab-icon">${APP_ICONS.speaker || APP_ICONS.book}</span>
          <span class="sync-tab-label">Hội thoại</span>
        </button>
        <button type="button" class="sync-tab-btn ${isListTab ? 'active' : ''}" onclick="switchKanjiModule('${num}', 'list')" title="Mẹo nhớ Kanji Bài ${num}" aria-label="Mẹo nhớ Kanji Bài ${num}">
          <span class="sync-tab-icon">${APP_ICONS.lightbulb}</span>
          <span class="sync-tab-label">Mẹo nhớ Kanji</span>
        </button>
        <button type="button" class="sync-tab-btn ${isFcTab ? 'active' : ''}" onclick="switchKanjiModule('${num}', 'flashcard')" title="Kiểm tra Flashcard Bài ${num}" aria-label="Kiểm tra Flashcard Bài ${num}">
          <span class="sync-tab-icon">${APP_ICONS.cards}</span>
          <span class="sync-tab-label">Kiểm tra Flashcard</span>
        </button>
        <button type="button" class="sync-tab-btn ${activeMode === 'quiz' ? 'active' : ''}" onclick="switchModule('quiz-${num}')" title="Trắc nghiệm Bài ${num} (70 câu)" aria-label="Trắc nghiệm Bài ${num} (70 câu)">
          <span class="sync-tab-icon">${APP_ICONS.pen}</span>
          <span class="sync-tab-label">Trắc nghiệm</span>
        </button>
        <button type="button" class="sync-tab-btn so-order-tab ${activeMode === 'sap-xep-cau' ? 'active' : ''}" onclick="switchModule('sap-xep-cau-${num}')" title="Sắp xếp câu Bài ${num} (50 câu)" aria-label="Sắp xếp câu Bài ${num} (50 câu)">
          <span class="sync-tab-icon">${APP_ICONS.shuffle}</span>
          <span class="sync-tab-label">Sắp xếp câu</span>
        </button>
        <button type="button" class="sync-tab-btn ${activeMode === 'dokkai' ? 'active' : ''}" onclick="switchModule('dokkai-${num}')" title="Đọc hiểu Bài ${num}" aria-label="Đọc hiểu Bài ${num}">
          <span class="sync-tab-icon">${APP_ICONS.exercise}</span>
          <span class="sync-tab-label">Đọc hiểu</span>
        </button>
      </div>
      <div class="module-step-nav">
        <button type="button" class="step-nav-btn btn-icon-only" ${prevNum ? `onclick="switchModule('${modePrefix}-${prevNum}')"` : 'disabled'} title="${prevNum ? `Về Bài ${prevNum}` : 'Đang ở bài đầu tiên'}" aria-label="${prevNum ? `Về Bài ${prevNum}` : 'Bài đầu tiên'}">
          ${APP_ICONS.arrowLeft}
          <span class="sr-only">${prevNum ? `Về Bài ${prevNum}` : 'Bài đầu tiên'}</span>
        </button>
        <span class="step-nav-indicator">Bài ${num}/${maxLessons}</span>
        <button type="button" class="step-nav-btn btn-icon-only" ${nextNum ? `onclick="switchModule('${modePrefix}-${nextNum}')"` : 'disabled'} title="${nextNum ? `Sang Bài ${nextNum}` : 'Đang ở bài cuối'}" aria-label="${nextNum ? `Sang Bài ${nextNum}` : 'Bài cuối cùng'}">
          ${APP_ICONS.arrowRight}
          <span class="sr-only">${nextNum ? `Sang Bài ${nextNum}` : 'Bài cuối cùng'}</span>
        </button>
      </div>
    </div>
  `;
}
if (typeof window !== 'undefined') window.renderModuleSyncBar = renderModuleSyncBar;

function renderModuleFooterNav(lessonNum, activeMode) {
  const num = parseInt(lessonNum, 10) || 1;
  const maxLessons = (typeof CURRICULUM_MANIFEST !== 'undefined' && typeof CURRICULUM_MANIFEST.getSectionCount === 'function')
    ? CURRICULUM_MANIFEST.getSectionCount('bai-', 50)
    : 50;
  const prevNum = num > 1 ? num - 1 : null;
  const nextNum = num < maxLessons ? num + 1 : null;
  const modePrefix = activeMode === 'quiz' ? (currentActiveId === `gquiz-${num}` ? 'gquiz' : 'quiz') : (activeMode === 'kaiwa' ? 'kaiwa' : (activeMode === 'dokkai' ? 'dokkai' : (activeMode === 'kanji' ? 'kanji' : 'bai')));
  const activeKanjiTab = (typeof window !== 'undefined' && window.currentKanjiTab) || currentKanjiTab || 'list';
  const isFc = activeKanjiTab === 'flashcard';

  return `
    <div class="module-footer-nav">
      <div class="footer-next-steps">
        ${activeMode === 'lesson' ? `
          <button type="button" class="footer-cta-card accent-sakura" onclick="switchModule('kaiwa-${num}')">
            <span class="footer-cta-tag">Nghe &amp; nói</span>
            <strong class="footer-cta-title">Hội thoại Bài ${num} →</strong>
          </button>
          <button type="button" class="footer-cta-card accent-amber" onclick="switchKanjiModule('${num}', 'list')">
            <span class="footer-cta-tag">Chữ Hán</span>
            <strong class="footer-cta-title">Mẹo nhớ Kanji Bài ${num} →</strong>
          </button>
          <button type="button" class="footer-cta-card accent-sky" onclick="switchModule('quiz-${num}')">
            <span class="footer-cta-tag">Bài tập</span>
            <strong class="footer-cta-title">Trắc nghiệm Bài ${num} →</strong>
          </button>
          <button type="button" class="footer-cta-card accent-emerald" onclick="switchModule('dokkai-${num}')">
            <span class="footer-cta-tag">Đọc hiểu</span>
            <strong class="footer-cta-title">Dokkai Bài ${num} →</strong>
          </button>
        ` : activeMode === 'kaiwa' ? `
          <button type="button" class="footer-cta-card accent-sakura" onclick="switchModule('bai-${num}')">
            <span class="footer-cta-tag">Lý thuyết</span>
            <strong class="footer-cta-title">← Lý thuyết Bài ${num}</strong>
          </button>
          <button type="button" class="footer-cta-card accent-sky" onclick="switchModule('quiz-${num}')">
            <span class="footer-cta-tag">Bài tập</span>
            <strong class="footer-cta-title">Trắc nghiệm Bài ${num} →</strong>
          </button>
          <button type="button" class="footer-cta-card accent-emerald" onclick="switchModule('dokkai-${num}')">
            <span class="footer-cta-tag">Đọc hiểu</span>
            <strong class="footer-cta-title">Dokkai Bài ${num} →</strong>
          </button>
        ` : activeMode === 'quiz' ? `
          <button type="button" class="footer-cta-card accent-amber" onclick="switchKanjiModule('${num}', 'flashcard')">
            <span class="footer-cta-tag">Flashcard</span>
            <strong class="footer-cta-title">Flashcard Kanji Bài ${num} →</strong>
          </button>
          <button type="button" class="footer-cta-card accent-sakura" onclick="switchModule('bai-${num}')">
            <span class="footer-cta-tag">Lý thuyết</span>
            <strong class="footer-cta-title">← Lý thuyết Bài ${num}</strong>
          </button>
          <button type="button" class="footer-cta-card accent-emerald" onclick="switchModule('dokkai-${num}')">
            <span class="footer-cta-tag">Đọc hiểu</span>
            <strong class="footer-cta-title">Dokkai Bài ${num} →</strong>
          </button>
        ` : activeMode === 'dokkai' ? `
          <button type="button" class="footer-cta-card accent-amber" onclick="switchKanjiModule('${num}', 'list')">
            <span class="footer-cta-tag">Chữ Hán</span>
            <strong class="footer-cta-title">Mẹo nhớ Kanji Bài ${num} →</strong>
          </button>
          <button type="button" class="footer-cta-card accent-sakura" onclick="switchModule('bai-${num}')">
            <span class="footer-cta-tag">Lý thuyết</span>
            <strong class="footer-cta-title">← Lý thuyết Bài ${num}</strong>
          </button>
          <button type="button" class="footer-cta-card accent-sky" onclick="switchModule('quiz-${num}')">
            <span class="footer-cta-tag">Bài tập</span>
            <strong class="footer-cta-title">Trắc nghiệm Bài ${num} →</strong>
          </button>
        ` : `
          ${isFc ? `
            <button type="button" class="footer-cta-card accent-amber" onclick="switchKanjiTab('list', true)">
              <span class="footer-cta-tag">Chiết tự</span>
              <strong class="footer-cta-title">← Mẹo nhớ Kanji Bài ${num}</strong>
            </button>
            <button type="button" class="footer-cta-card accent-sky" onclick="switchModule('quiz-${num}')">
              <span class="footer-cta-tag">Bài tập</span>
              <strong class="footer-cta-title">Trắc nghiệm Bài ${num} →</strong>
            </button>
          ` : `
            <button type="button" class="footer-cta-card accent-amber" onclick="switchKanjiTab('flashcard', true)">
              <span class="footer-cta-tag">Flashcard</span>
              <strong class="footer-cta-title">Flashcard Bài ${num} →</strong>
            </button>
            <button type="button" class="footer-cta-card accent-sky" onclick="switchModule('quiz-${num}')">
              <span class="footer-cta-tag">Bài tập</span>
              <strong class="footer-cta-title">Trắc nghiệm Bài ${num} →</strong>
            </button>
          `}
          <button type="button" class="footer-cta-card accent-sakura" onclick="switchModule('bai-${num}')">
            <span class="footer-cta-tag">Lý thuyết</span>
            <strong class="footer-cta-title">← Lý thuyết Bài ${num}</strong>
          </button>
          <button type="button" class="footer-cta-card accent-emerald" onclick="switchModule('dokkai-${num}')">
            <span class="footer-cta-tag">Đọc hiểu</span>
            <strong class="footer-cta-title">Dokkai Bài ${num} →</strong>
          </button>
        `}
      </div>
      <div class="footer-lesson-pager">
        ${prevNum ? `
          <button type="button" class="pager-btn pager-prev" onclick="switchModule('${modePrefix}-${prevNum}')">
            <span>← Bài ${prevNum}</span>
          </button>
        ` : `<div></div>`}
        ${nextNum ? `
          <button type="button" class="pager-btn pager-next" onclick="switchModule('${modePrefix}-${nextNum}')">
            <span>Bài ${nextNum} →</span>
          </button>
        ` : `<div></div>`}
      </div>
    </div>
  `;
}
if (typeof window !== 'undefined') window.renderModuleFooterNav = renderModuleFooterNav;


function resolveNavigationDirection(prevId, nextId) {
  if (!prevId || !nextId || prevId === nextId) return 'up';
  const prevStr = String(prevId);
  const nextStr = String(nextId);
  const getCategoryInfo = (routeId) => {
    const prefixes = ['bai-', 'kaiwa-', 'kanji-', 'quiz-', 'dokkai-', 'radicals-', 'exam-n5-', 'exam-n4-'];
    for (let i = 0; i < prefixes.length; i++) {
      if (routeId.startsWith(prefixes[i])) {
        const num = parseInt(routeId.slice(prefixes[i].length), 10) || 0;
        return { prefix: prefixes[i], weight: i, num };
      }
    }
    const tabWeights = {
      'conjugation-lab': 10, 'master-hub': 10, 'mistake-notebook': 11,
      'reference-hub': 12, 'ref-kana': 12, 'ref-counters': 12.1, 'ref-particles': 12.2, 'ref-time': 12.3, 'ref-keigo': 12.4, 'ref-conjugation': 12.45, 'ref-n4grammar': 12.5,
      'analytics-hub': 13, 'streak-zen': 13,
      'mazii-dict': 14, 'exam': 6
    };
    if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.resolveModuleDescriptor === 'function') {
      const desc = NavigationEngine.resolveModuleDescriptor(routeId);
      if (desc) {
        const pluginNum = typeof NavigationEngine.extractLessonNumber === 'function'
          ? NavigationEngine.extractLessonNumber(routeId)
          : 0;
        const num = Number.isFinite(Number(pluginNum)) && /\d/.test(routeId) ? Number(pluginNum) : 0;
        const weight = Number.isFinite(Number(desc.navWeight)) ? Number(desc.navWeight) : 15;
        return { prefix: `plugin:${desc.id}`, weight, num };
      }
    }
    return { prefix: routeId, weight: tabWeights[routeId] ?? 20, num: 0 };
  };
  const p = getCategoryInfo(prevStr);
  const n = getCategoryInfo(nextStr);
  if (p.prefix === n.prefix && p.num > 0 && n.num > 0) {
    return n.num >= p.num ? 'next' : 'prev';
  }
  if (p.weight !== n.weight) {
    return n.weight >= p.weight ? 'next' : 'prev';
  }
  return 'up';
}

function cancelAllViewRendererTimers() {
  if (typeof LessonViewRenderer !== 'undefined' && typeof LessonViewRenderer.cancelPendingTimers === 'function') {
    LessonViewRenderer.cancelPendingTimers();
  }
  if (typeof QuizDokkaiViewRenderer !== 'undefined' && typeof QuizDokkaiViewRenderer.cancelPendingTimers === 'function') {
    QuizDokkaiViewRenderer.cancelPendingTimers();
  }
  if (typeof KanjiRadicalViewRenderer !== 'undefined' && typeof KanjiRadicalViewRenderer.cancelPendingTimers === 'function') {
    KanjiRadicalViewRenderer.cancelPendingTimers();
  }
  if (typeof MaziiDictViewRenderer !== 'undefined' && typeof MaziiDictViewRenderer.cancelPendingTimers === 'function') {
    MaziiDictViewRenderer.cancelPendingTimers();
  }
}

function _buildViewRendererDeps(isCompleted = false) {
  return {
    root: _rootScope,
    lessonsData: _rootScope.lessonsData || (typeof lessonsData !== 'undefined' ? lessonsData : []),
    kanjiLessonsData: _rootScope.kanjiLessonsData || (typeof kanjiLessonsData !== 'undefined' ? kanjiLessonsData : []),
    radicalsData: _rootScope.radicalsData || (typeof radicalsData !== 'undefined' ? radicalsData : []),
    practiceQuizData: _rootScope.practiceQuizData || (typeof practiceQuizData !== 'undefined' ? practiceQuizData : {}),
    grammarPracticeQuizData: _rootScope.grammarPracticeQuizData || (typeof grammarPracticeQuizData !== 'undefined' ? grammarPracticeQuizData : {}),
    dokkaiData: _rootScope.dokkaiData || (typeof dokkaiData !== 'undefined' ? dokkaiData : []),
    APP_ICONS,
    SPEAKER_ICON_HTML,
    isCompleted,
    currentActiveId,
    lastLessonNumber,
    normalizeSearch,
    cleanSpeechText,
    hasKanjiCharacter,
    isVocabTermLong,
    triggerHaptic,
    showToast,
    showAppConfirm,
    safeRAF,
    speakJapanese,
    switchModule: typeof switchModule !== 'undefined' ? switchModule : (_rootScope.switchModule || undefined),
    renderContent,
    renderSidebar,
    updateHeaderProgress,
    getCompletedModules,
    extractLessonNumber,
    isModuleCompleted,
    loadKanjiLearnedSet,
    saveKanjiLearnedSet,
    loadRadicalLearnedSet,
    saveRadicalLearnedSet,
    cancelScrollRestoration,
    formatKanjiMnemonic,
    formatKanjiExampleSentence,
    getLookalikeKanjiDistractors,
    getMeaningDistractors,
    getAllRadicalsList,
    getRadicalMeaningDistractors,
    getRadicalCharDistractors,
    renderModuleSyncBar,
    renderModuleFooterNav,
    saveModuleScroll,
    getModuleScroll,
    restoreScrollPosition,
    initScrollReveal,
    stopQuizTimer: () => {
      if (quizTimerInterval) {
        clearInterval(quizTimerInterval);
        quizTimerInterval = null;
      }
      if (typeof removeQuizMiniTimerWidget === 'function') {
        removeQuizMiniTimerWidget();
      }
    },
    getMaziiVoiceListening: () => maziiIsVoiceListening,
    getMaziiVoiceLang: () => maziiVoiceLang
  };
}

function renderRegisteredPluginView(id, content, registeredDesc, isCompleted) {
  const extractRouteNumber = (routeId) => (
    (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.extractLessonNumber === 'function')
      ? NavigationEngine.extractLessonNumber(routeId)
      : extractLessonNumber(routeId)
  );
  try {
    registeredDesc.render(id, content, {
      root: _rootScope,
      escapeHtml,
      isCompleted,
      extractLessonNumber: extractRouteNumber,
      renderModuleSyncBar,
      renderModuleFooterNav,
      restoreScrollPosition,
      getModuleScroll
    });
  } catch (err) {
    console.warn('[ModuleRegistry] Lỗi render plugin module:', id, err);
    renderLazyLoadError(id, content, 'Không thể hiển thị nội dung phân hệ này.');
  }
  restoreScrollPosition(registeredDesc.scrollBehavior === 'top' ? 0 : getModuleScroll(id));
}

function renderContent(id, options = {}) {
  const content = document.getElementById('lesson-content');
  if (!content) return;

  cancelAllViewRendererTimers();
  clearInterval(quizTimerInterval);
  quizTimerInterval = null;
  const prevActiveId = currentActiveId;
  if (prevActiveId && prevActiveId !== id) {
    window.KaiwaEngine?.cancelRecording?.(false);
    if (_cleanedActiveRouteId !== prevActiveId && typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.runRegisteredCleanups === 'function') {
      NavigationEngine.runRegisteredCleanups(id, prevActiveId, _rootScope);
    }
  }
  _cleanedActiveRouteId = null;
  currentActiveId = id;
  if (_rootScope && typeof _rootScope === 'object') _rootScope.currentActiveId = currentActiveId;
  if (pendingModuleId === id) pendingModuleId = null;

  const isExamRunnerRoute = (String(id).startsWith('exam-') || String(id).startsWith('de-thi-') || String(id).includes('/'));
  if (!isExamRunnerRoute) {
    if (window.ExamEngine && typeof window.ExamEngine.cleanup === 'function') {
      window.ExamEngine.cleanup();
    }
  }

  if (!/^g?quiz-/.test(id)) {
    if (typeof removeQuizMiniTimerWidget === 'function') {
      removeQuizMiniTimerWidget();
    }
  }

  const extractedNum = extractLessonNumber(id);
  if (extractedNum) {
    lastLessonNumber = extractedNum;
  } else if (String(id).startsWith('radicals-')) {
    lastRadicalId = id;
  }

  syncMobileBottomNav(id);

  if (!isModuleDataReady(id)) {
    if (options && options.skipLoadRetry) {
      renderLazyLoadError(id, content);
      return;
    }
    renderLazyLoader(id);
    const navigationToken = moduleNavigationToken;
    ensureModuleDataLoaded(id).then(() => {
      if (navigationToken !== moduleNavigationToken || currentActiveId !== id) return;
      renderContent(id, { skipLoadRetry: true });
      updateHeaderProgress();
    }).catch(err => {
      console.warn('[LazyLoader] Lỗi tải dữ liệu module:', id, err);
      if (navigationToken !== moduleNavigationToken || currentActiveId !== id) return;
      renderContent(id, { skipLoadRetry: true });
    });
    return;
  }

  const transitionToken = ++contentTransitionToken;
  if (contentTransitionTimer) clearTimeout(contentTransitionTimer);
  content.classList.remove('content-entering');
  if (lastAnimatedRouteId !== id) {
    const navDir = resolveNavigationDirection(lastAnimatedRouteId, id);
    lastAnimatedRouteId = id;
    if (content.setAttribute) content.setAttribute('data-nav-dir', navDir);
    safeRAF(() => {
      if (transitionToken !== contentTransitionToken) return;
      content.classList.add('content-entering');
      contentTransitionTimer = setTimeout(() => {
        if (transitionToken === contentTransitionToken) content.classList.remove('content-entering');
        contentTransitionTimer = null;
      }, 120);
    });
  }

  const isCompleted = isModuleCompleted(id);
  const registeredDesc = (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.resolveModuleDescriptor === 'function')
    ? NavigationEngine.resolveModuleDescriptor(id)
    : null;

  if (registeredDesc && registeredDesc.overrideBuiltIn && typeof registeredDesc.render === 'function') {
    renderRegisteredPluginView(id, content, registeredDesc, isCompleted);
    return;
  }

  if (id === 'master-hub' || id === 'conjugation-lab' || id === 'mistake-notebook' || id === 'reference-hub' || id === 'analytics-hub' || id === 'streak-zen' || String(id).startsWith('master-hub-') || String(id).startsWith('ref-')) {
    let initialSub = 'kana';
    if (id === 'conjugation-lab') {
      initialSub = 'conjugation';
    } else if (String(id).startsWith('ref-')) {
      initialSub = String(id).slice(4);
    }
    if (typeof StudyToolsEngine !== 'undefined' && typeof StudyToolsEngine.renderMasterHub === 'function') {
      const rendered = StudyToolsEngine.renderMasterHub(content, initialSub);
      if (rendered === false) {
        renderLazyLoadError(id, content, 'Không thể hiển thị Trung tâm Tra cứu & Công cụ học tập.');
        return;
      }
    } else {
      renderLazyLoadError(id, content, 'Trung tâm Tra cứu & Công cụ học tập chưa sẵn sàng.');
      return;
    }
    restoreScrollPosition(getModuleScroll(id));
    return;
  }

  if (id.startsWith('kaiwa-')) {
    if (typeof KaiwaEngine !== 'undefined' && typeof KaiwaEngine.renderKaiwaModule === 'function') {
      const rendered = KaiwaEngine.renderKaiwaModule(id, content);
      if (rendered === false) {
        renderLazyLoadError(id, content, 'Không tìm thấy nội dung hội thoại cho bài này.');
        return;
      }
      const kNum = parseInt(id.replace('kaiwa-', ''), 10);
      const hasMondai = Boolean(_rootScope.KAIWA_MONDAI_DATA && _rootScope.KAIWA_MONDAI_DATA[id]);
      if (Number.isFinite(kNum) && kNum >= 1 && kNum <= 25 && !hasMondai) {
        ensureKaiwaCompanionLoaded(id).then(() => {
          if (currentActiveId !== id) return;
          if (!(_rootScope.KAIWA_MONDAI_DATA && _rootScope.KAIWA_MONDAI_DATA[id])) return;
          const isBusy = typeof KaiwaEngine.isBusy === 'function' ? KaiwaEngine.isBusy() : false;
          if (!isBusy) {
            KaiwaEngine.renderKaiwaModule(id, content);
          }
        });
      }
    } else {
      renderLazyLoadError(id, content, 'Trình luyện hội thoại Kaiwa chưa sẵn sàng.');
      return;
    }
    restoreScrollPosition(getModuleScroll(id));
    return;
  }

  const scheduleModuleAudioPreload = (rawSampleText, secondSampleText) => {
    if (typeof window === 'undefined' || !window.StudyVoiceEngine || typeof window.StudyVoiceEngine.preloadForText !== 'function') return;
    const scheduleIdle = typeof window.requestIdleCallback === 'function'
      ? (cb) => window.requestIdleCallback(cb, { timeout: 600 })
      : (cb) => setTimeout(cb, 120);
    scheduleIdle(() => {
      try {
        const clean1 = rawSampleText ? (typeof cleanSpeechText === 'function' ? cleanSpeechText(rawSampleText) : String(rawSampleText)) : '';
        if (clean1) window.StudyVoiceEngine.preloadForText(clean1);
        const clean2 = secondSampleText ? (typeof cleanSpeechText === 'function' ? cleanSpeechText(secondSampleText) : String(secondSampleText)) : '';
        if (clean2 && clean2 !== clean1) window.StudyVoiceEngine.preloadForText(clean2);
      } catch (_e) {}
    });
  };

  if (id.startsWith('bai-')) {
    if (typeof LessonViewRenderer !== 'undefined' && typeof LessonViewRenderer.renderLessonView === 'function') {
      const rendered = LessonViewRenderer.renderLessonView(id, content, _buildViewRendererDeps(isCompleted));
      if (rendered === false) {
        renderLazyLoadError(id, content, 'Không tìm thấy nội dung bài học cho mục này.');
      } else {
        const lessonObj = Array.isArray(lessonsData) ? lessonsData.find(l => l && l.id === id) : null;
        const firstVocab = lessonObj && Array.isArray(lessonObj.vocabulary) && lessonObj.vocabulary[0];
        const firstExample = firstVocab && firstVocab.example;
        const sampleWord = firstVocab && (firstVocab.hiragana || firstVocab.kanji || firstVocab.jp || firstVocab.word);
        scheduleModuleAudioPreload(sampleWord, firstExample);
      }
      return;
    }
    renderLazyLoadError(id, content, 'Trình hiển thị bài học chưa sẵn sàng.');
    return;
  }

  if (/^g?quiz-/.test(id)) {
    if (typeof QuizDokkaiViewRenderer !== 'undefined' && typeof QuizDokkaiViewRenderer.renderQuizView === 'function') {
      const rendered = QuizDokkaiViewRenderer.renderQuizView(id, content, _buildViewRendererDeps(isCompleted));
      if (rendered === false) {
        renderLazyLoadError(id, content, 'Không tìm thấy dữ liệu bài tập cho mục này.');
      } else {
        const qList = (typeof practiceQuizData !== 'undefined' && practiceQuizData && Array.isArray(practiceQuizData[id])) ? practiceQuizData[id] : null;
        if (qList && qList[0]) scheduleModuleAudioPreload(qList[0].question || qList[0].audioText);
      }
      return;
    }
    renderLazyLoadError(id, content, 'Trình hiển thị bài tập chưa sẵn sàng.');
    return;
  }

  if (id.startsWith('dokkai-')) {
    const rendered = renderDokkaiRoom(id);
    if (rendered === false) {
      renderLazyLoadError(id, content, 'Không tìm thấy bài đọc hiểu cho mục này.');
      return;
    }
    const dObj = (typeof dokkaiData !== 'undefined' && Array.isArray(dokkaiData)) ? dokkaiData.find(d => d && d.id === id) : null;
    if (dObj && dObj.passage) scheduleModuleAudioPreload(dObj.passage);
    restoreScrollPosition(getModuleScroll(id));
    return;
  }

  if (id.startsWith('kanji-')) {
    const isFc = id.startsWith('kanji-flashcard-');
    const rendered = renderKanjiSection(id, isFc ? 'flashcard' : null);
    if (rendered === false) {
      renderLazyLoadError(id, content, 'Không tìm thấy dữ liệu Chữ Hán cho mục này.');
      return;
    }
    const kNum = extractLessonNumber(id);
    const kObj = (typeof kanjiLessonsData !== 'undefined' && Array.isArray(kanjiLessonsData))
      ? kanjiLessonsData.find(k => k && (k.lesson === kNum || k.id === id || k.id === `kanji-${kNum}`))
      : null;
    const kFirst = kObj && ((Array.isArray(kObj.items) && kObj.items[0]) || (Array.isArray(kObj.kanjiList) && kObj.kanjiList[0]) || (Array.isArray(kObj.words) && kObj.words[0]));
    if (kFirst) scheduleModuleAudioPreload(kFirst.reading || kFirst.word || kFirst.kanji);
    restoreScrollPosition(getModuleScroll(id));
    return;
  }

  if (id.startsWith('radicals-')) {
    const isFc = id.startsWith('radicals-flashcard-');
    const rendered = renderRadicalSection(id, isFc ? 'flashcard' : null);
    if (rendered === false) {
      renderLazyLoadError(id, content, 'Không tìm thấy dữ liệu Bộ thủ cho mục này.');
      return;
    }
    const rFirst = (typeof radicalsData !== 'undefined' && Array.isArray(radicalsData)) ? radicalsData[0] : null;
    const rItem = rFirst && (Array.isArray(rFirst.radicals) ? rFirst.radicals[0] : rFirst);
    if (rItem) scheduleModuleAudioPreload(rItem.reading || rItem.nameJp || rItem.kanji || rItem.character);
    restoreScrollPosition(getModuleScroll(id));
    return;
  }

  if (id === 'mazii-dict' || id.startsWith('mazii-dict')) {
    const qMatch = id.match(/mazii-dict\?(?:q=([^&]*))?(?:&type=([^&]*))?/);
    const initialQuery = qMatch && qMatch[1] ? decodeURIComponent(qMatch[1]) : '';
    const initialType = qMatch && qMatch[2] ? decodeURIComponent(qMatch[2]) : 'word';
    const rendered = renderMaziiDictSection(initialQuery, initialType);
    if (rendered === false) {
      renderLazyLoadError(id, content, 'Trình từ điển chưa sẵn sàng.');
      return;
    }
    restoreScrollPosition(getModuleScroll(id));
    return;
  }

  if (id === 'exam' || id.startsWith('exam-') || id.startsWith('de-thi') || id.startsWith('exam/')) {
    if (typeof ExamEngine !== 'undefined' && typeof ExamEngine.render === 'function') {
      const rendered = ExamEngine.render(content, id);
      if (rendered === false) {
        renderLazyLoadError(id, content, 'Không tìm thấy dữ liệu đề thi JLPT cho mục này.');
        return;
      }
    } else {
      renderLazyLoadError(id, content, 'Phòng thi thử JLPT chưa sẵn sàng.');
      return;
    }
    restoreScrollPosition(getModuleScroll(id));
    return;
  }

  if (registeredDesc && typeof registeredDesc.render === 'function') {
    renderRegisteredPluginView(id, content, registeredDesc, isCompleted);
    return;
  }
}

// ZONE 07: KANJI STUDY, KANA-ANCHOR FURIGANA & 3D MNEMONIC FLASHCARDS (KanjiEngine & QuizEngine)

function formatKanjiMnemonic(raw) {
  if (typeof KanjiEngine !== 'undefined' && typeof KanjiEngine.formatMnemonic === 'function') {
    return KanjiEngine.formatMnemonic(raw);
  }
  if (!raw) return '<div class="mnemonic-row"><span class="mnemonic-text">Đang cập nhật mẹo nhớ...</span></div>';
  const lines = String(raw).split('\n').map(l => l.trim()).filter(Boolean);
  return lines.map(line => {
    if (line.includes('【Chiết tự】') || line.includes('【Cấu thành】')) {
      const tag = line.includes('【Chiết tự】') ? '【Chiết tự】:' : '【Cấu thành】:';
      const text = line.replace(/^【.*?】:\s*/, '');
      return `
        <div class="mnemonic-row mnemonic-breakdown-row">
          <span class="mnemonic-tag mnemonic-tag-breakdown">${tag}</span>
          <span class="mnemonic-text">${text}</span>
        </div>
      `;
    } else if (line.includes('【Mẹo nhớ】') || line.includes('【Mẹo nhớ từ】')) {
      const tag = line.includes('【Mẹo nhớ từ】') ? '【Mẹo nhớ từ】:' : '【Mẹo nhớ】:';
      const text = line.replace(/^【.*?】:\s*/, '');
      return `
        <div class="mnemonic-row mnemonic-story-row">
          <span class="mnemonic-tag mnemonic-tag-story">${tag}</span>
          <span class="mnemonic-text">${text}</span>
        </div>
      `;
    } else {
      return `
        <div class="mnemonic-row">
          <span class="mnemonic-text">${line}</span>
        </div>
      `;
    }
  }).join('');
}

function formatKanjiExampleSentence(rawExample, wordOrItem) {
  if (!rawExample || typeof rawExample !== 'string') return '';
  let parsed = null;
  if (typeof KanjiEngine !== 'undefined' && typeof KanjiEngine.formatExample === 'function') {
    parsed = KanjiEngine.formatExample(rawExample, wordOrItem);
  }
  if (!parsed) {
    const trimmed = rawExample.trim();
    if (!trimmed) return '';
    let jpPart = trimmed;
    let viPart = '';
    const match = trimmed.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
    if (match) {
      jpPart = match[1].trim();
      viPart = match[2].trim();
    }
    const isObj = wordOrItem && typeof wordOrItem === 'object';
    const rawWord = isObj
      ? String(wordOrItem.word || wordOrItem.kanji || '')
      : (typeof wordOrItem === 'string' ? wordOrItem : '');
    const cleanWord = rawWord.replace(/^[～~/]+|[～~/]+$/g, '').replace(/（.*?）|\(.*?\)/g, '').trim();
    const rawReading = isObj ? String(wordOrItem.reading || '') : '';
    const primaryRead = rawReading.replace(/（.*?）|\(.*?\)/g, '').replace(/^[～~/]+|[～~/]+$/g, '').split(/[．.／/]/)[0].replace(/[\s、,]+/g, '');
    const targetKanjis = Array.from(cleanWord).filter(ch => /[\u4e00-\u9faf]/.test(ch));

    let highlightedJp = jpPart;
    if (cleanWord && highlightedJp.includes(cleanWord)) {
      const inner = primaryRead && /[\u4e00-\u9faf]/.test(cleanWord)
        ? `<ruby>${cleanWord}<rt>${primaryRead}</rt></ruby>`
        : cleanWord;
      highlightedJp = highlightedJp.split(cleanWord).join(`<strong class="kcard-example-highlight">${inner}</strong>`);
    } else if (targetKanjis.length > 0) {
      for (const kCh of targetKanjis) {
        if (highlightedJp.includes(kCh)) {
          highlightedJp = highlightedJp.split(kCh).join(`<strong class="kcard-example-highlight"><ruby>${kCh}<rt>${primaryRead || ''}</rt></ruby></strong>`);
          break;
        }
      }
    }
    parsed = { jpRaw: jpPart, jpHtml: highlightedJp, viText: viPart };
  }
  const safeAudioText = String(parsed.jpRaw || '')
    .replace(/（.*?）/g, '')
    .replace(/\(.*?\)/g, '')
    .trim();

  return `
    <div class="kcard-example-box">
      <div class="kcard-example-main">
        <span class="kcard-example-tag">VD:</span>
        <span class="kcard-example-jp">${parsed.jpHtml}</span>
        <button type="button" class="kcard-audio-btn btn-icon-only kcard-example-audio" data-speak="${escapeHtml(safeAudioText)}" onclick="speakJapanese(this.getAttribute('data-speak'), this, event)" title="Nghe phát âm câu ví dụ" aria-label="Nghe phát âm câu ví dụ">
          <span class="audio-btn-icon">${SPEAKER_ICON_HTML}</span>
        </button>
      </div>
      ${parsed.viText ? `<div class="kcard-example-vi">${parsed.viText}</div>` : ''}
    </div>
  `;
}

let kfcDeck = [];
let kfcQuizDeck = [];

function getKanjiLearnedStorageKey(lessonNum) {
  return `minna_kfc_learned_l${lessonNum}`;
}

function loadKanjiLearnedSet(lessonNum) {
  if (typeof KanjiEngine !== 'undefined' && typeof KanjiEngine.loadLearnedSet === 'function') {
    return KanjiEngine.loadLearnedSet(lessonNum);
  }
  const arr = safeGetJsonStorage(getKanjiLearnedStorageKey(lessonNum), [], Array.isArray);
  return new Set(Array.isArray(arr) ? arr : []);
}

function saveKanjiLearnedSet(lessonNum, learnedSet) {
  if (typeof KanjiEngine !== 'undefined' && typeof KanjiEngine.saveLearnedSet === 'function') {
    KanjiEngine.saveLearnedSet(lessonNum, learnedSet);
    return;
  }
  const arr = Array.from(learnedSet);
  safeSetStorage(getKanjiLearnedStorageKey(lessonNum), JSON.stringify(arr));
}

function renderKanjiSection(sectionId, forcedTab = null) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined' && typeof KanjiRadicalViewRenderer.renderKanjiSection === 'function') {
    return KanjiRadicalViewRenderer.renderKanjiSection(sectionId, forcedTab, _buildViewRendererDeps());
  }
  return false;
}

window.switchKanjiTab = function(tabName, shouldScroll = false) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.switchKanjiTab(tabName, shouldScroll, _buildViewRendererDeps());
};
window.switchKanjiModule = function(lessonNum, tabName = 'list') {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.switchKanjiModule(lessonNum, tabName, _buildViewRendererDeps());
};
window.initKanjiFlashcardStudio = function(lesson) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.initKanjiFlashcardStudio(lesson, _buildViewRendererDeps());
};
function renderKfcCard() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.renderKfcCard(_buildViewRendererDeps());
}
window.flipKfcCard = function() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.flipKfcCard(_buildViewRendererDeps());
};
window.rateKfcCurrent = function(isLearned) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.rateKfcCurrent(isLearned, _buildViewRendererDeps());
};
window.navKfcNext = function() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.navKfcNext(_buildViewRendererDeps());
};
window.navKfcPrev = function() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.navKfcPrev(_buildViewRendererDeps());
};
window.shuffleKfcDeck = function() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.shuffleKfcDeck(_buildViewRendererDeps());
};
window.resetKfcProgress = function() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.resetKfcProgress(_buildViewRendererDeps());
};
window.filterKfcDeck = function(filterType, btnEl = null) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.filterKfcDeck(filterType, btnEl, _buildViewRendererDeps());
};
function getFilteredKfcDeck() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined' && typeof KanjiRadicalViewRenderer.getFilteredKfcDeck === 'function') {
    return KanjiRadicalViewRenderer.getFilteredKfcDeck();
  }
  return [];
}
window.getFilteredKfcDeck = getFilteredKfcDeck;
window.setKfcMode = function(mode, btnEl = null) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.setKfcMode(mode, btnEl, _buildViewRendererDeps());
};
window.speakKfcCurrent = function(event) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.speakKfcCurrent(event, _buildViewRendererDeps());
};



const KANJI_LOOKALIKES_MAP = (typeof window !== 'undefined' && window.KANJI_LOOKALIKES_MAP)
  || (typeof global !== 'undefined' && global.KANJI_LOOKALIKES_MAP)
  || {};

function getLookalikeKanjiDistractors(item, lessonItems) {
  if (typeof QuizEngine !== 'undefined' && typeof QuizEngine.getLookalikeKanjiDistractors === 'function') {
    return QuizEngine.getLookalikeKanjiDistractors(item, lessonItems);
  }
  const distractors = [];
  const word = (item.word || item.kanji || '').trim();
  const kanjis = Array.isArray(item.kanjis) && item.kanjis.length > 0 
    ? item.kanjis 
    : Array.from(word).filter(ch => /[\u4e00-\u9faf]/.test(ch));

  for (const k of kanjis) {
    const lookalikes = (typeof KANJI_LOOKALIKES_MAP !== 'undefined' ? KANJI_LOOKALIKES_MAP[k] : (typeof window !== 'undefined' && window.KANJI_LOOKALIKES_MAP && window.KANJI_LOOKALIKES_MAP[k])) || [];
    for (const sim of lookalikes) {
      if (sim !== k) {
        const fakeWord = word.replace(new RegExp(k, 'g'), sim);
        if (fakeWord !== word && !distractors.includes(fakeWord)) {
          distractors.push(fakeWord);
          if (distractors.length >= 3) break;
        }
      }
    }
    if (distractors.length >= 3) break;
  }

  if (distractors.length < 3 && Array.isArray(lessonItems)) {
    for (const other of lessonItems) {
      const oWord = (other.word || other.kanji || '').trim();
      if (oWord && oWord !== word && !distractors.includes(oWord)) {
        if (Math.abs(oWord.length - word.length) <= 1) {
          distractors.push(oWord);
          if (distractors.length >= 3) break;
        }
      }
    }
  }

  if (distractors.length < 3 && Array.isArray(lessonItems)) {
    for (const other of lessonItems) {
      const oWord = (other.word || other.kanji || '').trim();
      if (oWord && oWord !== word && !distractors.includes(oWord)) {
        distractors.push(oWord);
        if (distractors.length >= 3) break;
      }
    }
  }

  if (distractors.length < 3 && typeof kanjiLessonsData !== 'undefined' && Array.isArray(kanjiLessonsData)) {
    for (const kl of kanjiLessonsData) {
      if (!kl.items) continue;
      for (const other of kl.items) {
        const oWord = (other.word || other.kanji || '').trim();
        if (oWord && oWord !== word && !distractors.includes(oWord)) {
          distractors.push(oWord);
          if (distractors.length >= 3) break;
        }
      }
      if (distractors.length >= 3) break;
    }
  }

  return distractors.slice(0, 3);
}

function getMeaningDistractors(item, lessonItems) {
  if (typeof QuizEngine !== 'undefined' && typeof QuizEngine.getMeaningDistractors === 'function') {
    return QuizEngine.getMeaningDistractors(item, lessonItems);
  }
  const correctMeaning = (item.meaning || '').trim();
  const distractors = [];

  const pool = (lessonItems || []).filter(it => (it.meaning || '').trim() && (it.meaning || '').trim() !== correctMeaning);
  const shuffledPool = [...pool].sort(() => Math.random() - 0.5);

  for (const other of shuffledPool) {
    const m = (other.meaning || '').trim();
    if (m && m !== correctMeaning && !distractors.includes(m)) {
      distractors.push(m);
      if (distractors.length >= 3) break;
    }
  }

  if (distractors.length < 3 && typeof kanjiLessonsData !== 'undefined' && Array.isArray(kanjiLessonsData)) {
    for (const kl of kanjiLessonsData) {
      if (!kl.items) continue;
      for (const other of kl.items) {
        const m = (other.meaning || '').trim();
        if (m && m !== correctMeaning && !distractors.includes(m)) {
          distractors.push(m);
          if (distractors.length >= 3) break;
        }
      }
      if (distractors.length >= 3) break;
    }
  }

  if (distractors.length < 3 && typeof lessonsData !== 'undefined' && Array.isArray(lessonsData)) {
    for (const l of lessonsData) {
      if (!l.vocabulary) continue;
      for (const other of l.vocabulary) {
        const m = (other.meaning || '').trim();
        if (m && m !== correctMeaning && !distractors.includes(m)) {
          distractors.push(m);
          if (distractors.length >= 3) break;
        }
      }
      if (distractors.length >= 3) break;
    }
  }

  return distractors.slice(0, 3);
}

function startKfcQuiz() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.startKfcQuiz(_buildViewRendererDeps());
}
function renderKfcQuizQuestion() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.renderKfcQuizQuestion(_buildViewRendererDeps());
}
function advanceKfcQuizQuestion() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.advanceKfcQuizQuestion(_buildViewRendererDeps());
}

if (typeof window !== 'undefined') {
  window.startKfcQuiz = startKfcQuiz;
  window.renderKfcQuizQuestion = renderKfcQuizQuestion;
  window.advanceKfcQuizQuestion = advanceKfcQuizQuestion;
  window.kfcQuizDeck = kfcQuizDeck;
  window.KANJI_LOOKALIKES_MAP = KANJI_LOOKALIKES_MAP;
  window.getLookalikeKanjiDistractors = getLookalikeKanjiDistractors;
  window.getMeaningDistractors = getMeaningDistractors;
}

window.filterLessonKanji = function(query) {
  if (typeof LessonViewRenderer !== 'undefined') LessonViewRenderer.filterLessonKanji(query, _buildViewRendererDeps());
};
window.filterLessonVocab = function(query) {
  if (typeof LessonViewRenderer !== 'undefined') LessonViewRenderer.filterLessonVocab(query, _buildViewRendererDeps());
};
window.filterLessonVocabByCategory = function(cat, btn) {
  if (typeof LessonViewRenderer !== 'undefined') LessonViewRenderer.filterLessonVocabByCategory(cat, btn, _buildViewRendererDeps());
};

// ZONE 08: 191 RADICALS STUDY & SPACED REPETITION (SRS) ENGINE

let currentRadicalTab = 'list';
let currentRadicalGroup = null;
let rfcDeck = [];
let rfcQuizDeck = [];

function getRadicalLearnedStorageKey() {
  return 'minna_rfc_learned_ids';
}

function loadRadicalLearnedSet() {
  const arr = safeGetJsonStorage(getRadicalLearnedStorageKey(), [], Array.isArray);
  return new Set(Array.isArray(arr) ? arr : []);
}

function saveRadicalLearnedSet(learnedSet) {
  const arr = Array.from(learnedSet);
  safeSetStorage(getRadicalLearnedStorageKey(), JSON.stringify(arr));
}

function getAllRadicalsList() {
  if (typeof radicalsData === 'undefined' || !Array.isArray(radicalsData)) return [];
  const list = [];
  for (const g of radicalsData) {
    if (Array.isArray(g.items)) {
      list.push(...g.items);
    }
  }
  return list;
}

function renderRadicalSection(sectionId, forcedTab = null) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined' && typeof KanjiRadicalViewRenderer.renderRadicalSection === 'function') {
    return KanjiRadicalViewRenderer.renderRadicalSection(sectionId, forcedTab, _buildViewRendererDeps());
  }
  return false;
}
function switchRadicalTab(tabName, shouldScroll = false) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.switchRadicalTab(tabName, shouldScroll, _buildViewRendererDeps());
}
function initRadicalFlashcardStudio(group) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.initRadicalFlashcardStudio(group, _buildViewRendererDeps());
}
window.flipRfcCard = function() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.flipRfcCard(_buildViewRendererDeps());
};
window.rateRfcCurrent = function(isLearned) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.rateRfcCurrent(isLearned, _buildViewRendererDeps());
};
window.navRfcNext = function() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.navRfcNext(_buildViewRendererDeps());
};
window.navRfcPrev = function() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.navRfcPrev(_buildViewRendererDeps());
};
window.shuffleRfcDeck = function() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.shuffleRfcDeck(_buildViewRendererDeps());
};
window.resetRfcProgress = function() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.resetRfcProgress(_buildViewRendererDeps());
};
window.filterRfcDeck = function(filterType, btnEl = null) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.filterRfcDeck(filterType, btnEl, _buildViewRendererDeps());
};
function getFilteredRfcDeck() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined' && typeof KanjiRadicalViewRenderer.getFilteredRfcDeck === 'function') {
    return KanjiRadicalViewRenderer.getFilteredRfcDeck();
  }
  return [];
}
window.getFilteredRfcDeck = getFilteredRfcDeck;
window.setRfcScope = function(scope, btnEl = null) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.setRfcScope(scope, btnEl, _buildViewRendererDeps());
};
window.setRfcMode = function(mode, btnEl = null) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.setRfcMode(mode, btnEl, _buildViewRendererDeps());
};
window.speakRfcCurrent = function(event) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.speakRfcCurrent(event, _buildViewRendererDeps());
};

function getRadicalMeaningDistractors(targetItem, allPool) {
  if (typeof QuizEngine !== 'undefined' && typeof QuizEngine.getRadicalMeaningDistractors === 'function') {
    return QuizEngine.getRadicalMeaningDistractors(targetItem, allPool);
  }
  const correctName = (targetItem.name || '').trim();
  const distractors = [];
  const shuffled = [...allPool].sort(() => Math.random() - 0.5);
  for (const other of shuffled) {
    const oName = (other.name || '').trim();
    if (oName && oName !== correctName && !distractors.includes(oName)) {
      distractors.push(oName);
      if (distractors.length >= 3) break;
    }
  }
  return distractors.slice(0, 3);
}

function getRadicalCharDistractors(targetItem, allPool) {
  if (typeof QuizEngine !== 'undefined' && typeof QuizEngine.getRadicalCharDistractors === 'function') {
    return QuizEngine.getRadicalCharDistractors(targetItem, allPool);
  }
  const correctChar = (targetItem.character || '').trim();
  const distractors = [];
  const sameStroke = allPool.filter(it => it.character !== correctChar && Math.abs(it.strokeCount - targetItem.strokeCount) <= 1);
  for (const other of [...sameStroke].sort(() => Math.random() - 0.5)) {
    const oChar = (other.character || '').trim();
    if (oChar && oChar !== correctChar && !distractors.includes(oChar)) {
      distractors.push(oChar);
      if (distractors.length >= 3) break;
    }
  }
  if (distractors.length < 3) {
    for (const other of [...allPool].sort(() => Math.random() - 0.5)) {
      const oChar = (other.character || '').trim();
      if (oChar && oChar !== correctChar && !distractors.includes(oChar)) {
        distractors.push(oChar);
        if (distractors.length >= 3) break;
      }
    }
  }
  return distractors.slice(0, 3);
}

function startRfcQuiz() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined' && typeof KanjiRadicalViewRenderer.startRfcQuiz === 'function') {
    _rootScope.rfcDeck = rfcDeck;
    KanjiRadicalViewRenderer.startRfcQuiz(_buildViewRendererDeps());
    if (Array.isArray(_rootScope.rfcQuizDeck)) {
      rfcQuizDeck = _rootScope.rfcQuizDeck;
    }
    return;
  }
  const allPool = getAllRadicalsList();
  const pool = rfcDeck.length > 0 ? rfcDeck : allPool;
  if (pool.length === 0) return;

  const TARGET_QUIZ_COUNT = Math.min(25, pool.length >= 5 ? 25 : pool.length * 4);
  const half1 = Math.ceil(TARGET_QUIZ_COUNT / 2);
  const half2 = TARGET_QUIZ_COUNT - half1;
  const sp1 = [...pool].sort(() => Math.random() - 0.5);
  const sp2 = [...pool].sort(() => Math.random() - 0.5);
  const c2m = Array.from({ length: half1 }, (_, i) => sp1[i % sp1.length]);
  const m2c = Array.from({ length: half2 }, (_, i) => sp2[i % sp2.length]);

  const q1 = c2m.map(item => ({
    item,
    type: 'char-to-name',
    options: [
      { text: `${item.name}: ${item.meaning.split(';')[0].trim()}`, isCorrect: true },
      ...getRadicalMeaningDistractors(item, allPool).map(w => {
        const m = allPool.find(r => r.name === w);
        return { text: `${w}: ${m ? m.meaning.split(';')[0].trim() : ''}`, isCorrect: false };
      })
    ].sort(() => Math.random() - 0.5)
  }));
  const q2 = m2c.map(item => ({
    item,
    type: 'name-to-char',
    options: [
      { text: item.character, isCorrect: true },
      ...getRadicalCharDistractors(item, allPool).map(c => ({ text: c, isCorrect: false }))
    ].sort(() => Math.random() - 0.5)
  }));

  rfcQuizDeck = [...q1, ...q2].sort(() => Math.random() - 0.5).slice(0, TARGET_QUIZ_COUNT);
  if (typeof window !== 'undefined') window.rfcQuizDeck = rfcQuizDeck;
}

function renderRfcQuizQuestion() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.renderRfcQuizQuestion(_buildViewRendererDeps());
}
function advanceRfcQuizQuestion() {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.advanceRfcQuizQuestion(_buildViewRendererDeps());
}

if (typeof window !== 'undefined') {
  window.switchRadicalTab = switchRadicalTab;
  window.initRadicalFlashcardStudio = initRadicalFlashcardStudio;
  window.startRfcQuiz = startRfcQuiz;
  window.renderRfcQuizQuestion = renderRfcQuizQuestion;
  window.advanceRfcQuizQuestion = advanceRfcQuizQuestion;
  window.rfcQuizDeck = rfcQuizDeck;
  window.currentRadicalGroup = currentRadicalGroup;
  window.currentRadicalTab = currentRadicalTab;
}

window.filterRadicalsInGroup = function(query) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.filterRadicalsInGroup(query);
};
function initRadicalStrokeLoops(currentSession) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.initRadicalStrokeLoops(currentSession);
}

// ZONE 09: PRACTICE QUIZ (3,500 QUESTIONS) & DOKKAI READING COMPREHENSION (50 PASSAGES)

function renderDokkaiRoom(dokkaiId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined' && typeof QuizDokkaiViewRenderer.renderDokkaiRoom === 'function') {
    return QuizDokkaiViewRenderer.renderDokkaiRoom(dokkaiId, _buildViewRendererDeps());
  }
  return false;
}

window.toggleDokkaiTranslation = function(dokkaiId, btn) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') QuizDokkaiViewRenderer.toggleDokkaiTranslation(dokkaiId, btn, _buildViewRendererDeps());
};

window.speakDokkaiPassage = function(dokkaiId, btn, ev) {
  const dList = (typeof dokkaiData !== 'undefined' && Array.isArray(dokkaiData)) ? dokkaiData : (_rootScope.dokkaiData || []);
  const dokkai = dList.find(d => d.id === dokkaiId);
  if (dokkai && dokkai.passage) speakJapanese(cleanSpeechText(dokkai.passage), btn, ev);
};

window.speakDokkaiQuestion = function(dokkaiId, qId, btn, ev) {
  const dList = (typeof dokkaiData !== 'undefined' && Array.isArray(dokkaiData)) ? dokkaiData : (_rootScope.dokkaiData || []);
  const dokkai = dList.find(d => d.id === dokkaiId);
  if (dokkai && dokkai.questions) {
    const q = dokkai.questions.find(item => item.id === qId);
    if (q && q.question) speakJapanese(cleanSpeechText(q.question), btn, ev);
  }
};

function getPracticeQuizState(quizId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') return QuizDokkaiViewRenderer.getPracticeQuizState(quizId);
  if (!isSafeObjectKey(quizId)) return { submitted: false, selections: {}, score: null };
  const all = secureGetJsonStorage(STORAGE_PRACTICE_KEY, {}, (d) => typeof d === 'object' && !Array.isArray(d));
  return (all && all[quizId]) || { submitted: false, selections: {}, score: null };
}

function savePracticeQuizState(quizId, state) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') return QuizDokkaiViewRenderer.savePracticeQuizState(quizId, state);
  if (!isSafeObjectKey(quizId)) return;
  const all = secureGetJsonStorage(STORAGE_PRACTICE_KEY, {}, (d) => typeof d === 'object' && !Array.isArray(d));
  all[quizId] = state;
  secureSetStorage(STORAGE_PRACTICE_KEY, JSON.stringify(all));
}

function getDokkaiState(dokkaiId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') return QuizDokkaiViewRenderer.getDokkaiState(dokkaiId);
  if (!isSafeObjectKey(dokkaiId)) return { submitted: false, selections: {}, score: null };
  const all = secureGetJsonStorage(STORAGE_DOKKAI_KEY, {}, (d) => typeof d === 'object' && !Array.isArray(d));
  return (all && all[dokkaiId]) || { submitted: false, selections: {}, score: null };
}

function saveDokkaiState(dokkaiId, state) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') return QuizDokkaiViewRenderer.saveDokkaiState(dokkaiId, state);
  if (!isSafeObjectKey(dokkaiId)) return;
  const all = secureGetJsonStorage(STORAGE_DOKKAI_KEY, {}, (d) => typeof d === 'object' && !Array.isArray(d));
  all[dokkaiId] = state;
  secureSetStorage(STORAGE_DOKKAI_KEY, JSON.stringify(all));
}

let quizTimerInterval = null;
let quizSecondsLeft = 30 * 60;
let isQuizTimerPaused = false;

let quizDeadline = 0;
let timedQuizId = '';

function storeQuizClock() {
  if (!/^(?:quiz|gquiz)-\d+$/.test(timedQuizId)) return;
  const state = getPracticeQuizState(timedQuizId);
  if (state.submitted) return;
  state.timer = isQuizTimerPaused ? { pausedSeconds: quizSecondsLeft } : { deadline: quizDeadline };
  savePracticeQuizState(timedQuizId, state);
}

// Switching practice sets is navigation within one lesson, not a second simultaneous test.
function pauseOutgoingQuiz() {
  if (!quizTimerInterval || isQuizTimerPaused || timedQuizId !== currentActiveId) return;
  tickQuizClock();
  if (!quizSecondsLeft) return;
  const state = getPracticeQuizState(timedQuizId);
  if (state.submitted) return;
  state.timer = { pausedSeconds: quizSecondsLeft, resumeOnReturn: true };
  savePracticeQuizState(timedQuizId, state);
}

function updateQuizPauseButton() {
  const pauseBtn = document.getElementById('btn-pause-timer');
  if (!pauseBtn) return;
  const label = isQuizTimerPaused ? 'Tiếp tục' : 'Tạm dừng';
  pauseBtn.textContent = label;
  pauseBtn.setAttribute?.('title', label + ' tính giờ');
  pauseBtn.setAttribute?.('aria-label', label);
  pauseBtn.classList?.toggle?.('is-paused', isQuizTimerPaused);
  pauseBtn.style.display = 'inline-flex';
}

function tickQuizClock() {
  if (!isQuizTimerPaused) quizSecondsLeft = Math.max(0, Math.ceil((quizDeadline - Date.now()) / 1000));
  const time = [Math.floor(quizSecondsLeft / 60), quizSecondsLeft % 60].map(n => String(n).padStart(2, '0')).join(':');
  for (const id of ['quiz-timer-clock', 'quizMiniClockText']) {
    const clock = document.getElementById(id);
    if (!clock) continue;
    clock.textContent = time;
    clock.classList?.remove?.('timer-finished');
    clock.classList?.toggle?.('timer-warning', quizSecondsLeft <= 300);
  }
  document.getElementById('quizMiniTimerPill')?.classList?.toggle?.('timer-warning', quizSecondsLeft <= 300);
  if (quizSecondsLeft || timedQuizId !== currentActiveId) return;
  clearInterval(quizTimerInterval);
  quizTimerInterval = null;
  if (!getPracticeQuizState(timedQuizId).submitted) {
    const minsLabel = String(timedQuizId).startsWith('gquiz-') ? '45 phút' : '30 phút';
    showToast(`Đã hết ${minsLabel} làm bài! Hệ thống đang tự động nộp bài...`);
    finalizePracticeQuizSubmission(timedQuizId);
  }
}

window.initQuizTimer = function(quizId = currentActiveId) {
  clearInterval(quizTimerInterval);
  removeQuizMiniTimerWidget();
  const topActions = document.getElementById('quizTopBarActions');
  if (topActions) topActions.style.display = 'inline-flex';
  if (typeof stopMaziiVoiceSearch === 'function') {
    try { stopMaziiVoiceSearch(true); } catch (e) {}
  }
  timedQuizId = quizId;
  const isGrammarSet = String(quizId || '').startsWith('gquiz-');
  const maxSeconds = isGrammarSet ? 2700 : 1800;
  const timer = getPracticeQuizState(quizId).timer;
  isQuizTimerPaused = Number.isFinite(timer?.pausedSeconds) && timer.pausedSeconds > 0;
  quizSecondsLeft = isQuizTimerPaused ? Math.min(maxSeconds, timer.pausedSeconds) : maxSeconds;
  const limit = Date.now() + maxSeconds * 1000;
  quizDeadline = Number.isFinite(timer?.deadline) ? Math.min(limit, timer.deadline) : limit;
  if (isQuizTimerPaused && timer.resumeOnReturn) {
    isQuizTimerPaused = false;
    quizDeadline = Date.now() + quizSecondsLeft * 1000;
    storeQuizClock();
  } else if (!timer) storeQuizClock();
  document.getElementById('quizStickyBar')?.classList.toggle('is-paused', isQuizTimerPaused);
  updateQuizPauseButton();
  quizTimerInterval = setInterval(tickQuizClock, 1000);
  quizTimerInterval?.unref?.();
  tickQuizClock();
};

window.ensureQuizMiniTimerWidget = function(quizId) {
  if (typeof document === 'undefined') return null;
  removeQuizMiniTimerWidget();
  const bar = document.getElementById('quizStickyBar') || document.querySelector('.quiz-top-bar');
  return bar || null;
};

window.removeQuizMiniTimerWidget = function() {
  if (typeof document === 'undefined') return;
  const widget = document.getElementById('quizMiniTimerWidget');
  if (widget && widget.parentNode && widget.parentNode === document.body) {
    widget.parentNode.removeChild(widget);
  }
};

window.setupQuizScrollObserver = function(quizId) {

  removeQuizMiniTimerWidget();
};

window.toggleQuizTimer = function() {
  if (!quizTimerInterval || timedQuizId !== currentActiveId) return;
  if (!isQuizTimerPaused) tickQuizClock();
  if (!quizSecondsLeft) return;
  isQuizTimerPaused = !isQuizTimerPaused;
  if (!isQuizTimerPaused) quizDeadline = Date.now() + quizSecondsLeft * 1000;
  storeQuizClock();
  document.getElementById('quizStickyBar')?.classList.toggle('is-paused', isQuizTimerPaused);
  updateQuizPauseButton();
  showToast(isQuizTimerPaused ? 'Đã tạm dừng thời gian làm bài' : 'Tiếp tục tính giờ làm bài');
};

window.togglePaletteView = function() {
  const container = document.getElementById('quiz-palette-container');
  if (container) {
    const hidden = container.classList.toggle('collapsed');
    if (!hidden) {
      cancelScrollRestoration();
      container.scrollIntoView?.({ block: 'start', behavior: 'instant' });
    }
    document.querySelector?.('[aria-controls="quiz-palette-container"]')?.setAttribute?.('aria-expanded', String(!hidden));
  }
};

window.scrollToQuestion = function(qId) {
  let card = document.getElementById(`card-${qId}`);
  if (card && card.style && card.style.display === 'none' && typeof window.filterGrammarQuizPart === 'function') {
    window.filterGrammarQuizPart(currentActiveId, 'all');
  }
  if (card && card.scrollIntoView) {
    const palette = document.getElementById('quiz-palette-container');
    if (palette && !palette.classList.contains('collapsed') && window.innerWidth <= 820) window.togglePaletteView();
    cancelScrollRestoration();
    const graded = card.querySelector?.('.quiz-feedback.show');
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    card.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: graded ? 'start' : 'center' });
    card.classList.remove('unanswered-pulse');
    setTimeout(() => {
      card.classList.add('unanswered-pulse');
      setTimeout(() => card.classList.remove('unanswered-pulse'), 1200);
    }, 50);
  }
};

window.isQuizAutoAdvanceEnabled = function() {
  const saved = safeGetStorage(STORAGE_AUTO_ADVANCE_KEY, 'true');
  return saved !== 'false';
};

window.toggleQuizAutoAdvance = function() {
  const current = window.isQuizAutoAdvanceEnabled();
  const next = !current;
  safeSetStorage(STORAGE_AUTO_ADVANCE_KEY, String(next));

  const allBtns = document.querySelectorAll('.btn-autoadvance');
  const allLabels = document.querySelectorAll('.autoadvance-status');
  allBtns.forEach(btn => {
    btn.classList.toggle('active', next);
    if (typeof btn.setAttribute === 'function') {
      btn.setAttribute('aria-pressed', String(next));
      btn.setAttribute('title', next ? 'Tự chuyển câu: Đang BẬT' : 'Tự chuyển câu: Đang TẮT');
      btn.setAttribute('aria-label', next ? 'Tự chuyển câu: Đang BẬT' : 'Tự chuyển câu: Đang TẮT');
    }
  });
  allLabels.forEach(lbl => {
    lbl.textContent = next ? 'BẬT' : 'TẮT';
  });

  showToast(next ? 'Đã BẬT tự chuyển câu' : 'Đã TẮT tự chuyển câu');
};

window.triggerQuizAutoAdvance = function(moduleId, questionId, isDokkai = false) {
  let questions = [];
  if (isDokkai) {
    const dokkai = (typeof dokkaiData !== 'undefined' && Array.isArray(dokkaiData)) 
      ? dokkaiData.find(d => d.id === moduleId) 
      : null;
    if (dokkai) questions = dokkai.questions || [];
  } else if (String(moduleId || '').startsWith('gquiz-')) {
    const gMap = _rootScope.grammarPracticeQuizData || {};
    questions = Array.isArray(gMap[moduleId]) ? gMap[moduleId] : [];
    const part = getPracticeQuizState(moduleId).part;
    if (part) questions = questions.filter(q => q.part === Number(part));
  } else {
    questions = (typeof practiceQuizData !== 'undefined') ? (practiceQuizData[moduleId] || []) : [];
  }

  if (!Array.isArray(questions) || questions.length === 0) return;

  const currentIdx = questions.findIndex(q => q.id === questionId);
  if (currentIdx === -1) return;

  const state = isDokkai ? getDokkaiState(moduleId) : getPracticeQuizState(moduleId);
  if (state && state.submitted) return;

  const selections = (state && state.selections) || {};

  let nextTargetQuestion = null;

  if (currentIdx + 1 < questions.length) {
    const nextQ = questions[currentIdx + 1];
    if (selections[nextQ.id] === undefined) {
      nextTargetQuestion = nextQ;
    } else {

      for (let i = currentIdx + 2; i < questions.length; i++) {
        if (selections[questions[i].id] === undefined) {
          nextTargetQuestion = questions[i];
          break;
        }
      }
    }
  }

  if (!nextTargetQuestion) {
    for (let i = 0; i < currentIdx; i++) {
      if (selections[questions[i].id] === undefined) {
        nextTargetQuestion = questions[i];
        break;
      }
    }
  }

  if (nextTargetQuestion) {
    window.scrollToQuestion(nextTargetQuestion.id);
  } else {
    if (moduleId.startsWith('gquiz-') && getPracticeQuizState(moduleId).part) {
      showToast('Đã làm xong phần này. Chọn phần khác để tiếp tục.');
      document.getElementById('quiz-grammar-filter-bar')?.scrollIntoView({ block: 'center' });
      return;
    }
    const submitSection = document.getElementById('quiz-bottom-panel') || document.getElementById('quiz-submit-section');
    if (submitSection && submitSection.scrollIntoView) {
      submitSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('Bạn đã chọn đủ tất cả câu hỏi! Hãy nhấn Nộp Bài để xem kết quả.');
    }
  }
};

window.speakQuizQuestion = function(quizId, qId, btn, ev) {
  const list = practiceQuizData[quizId] || [];
  const q = list.find(item => item.id === qId);
  if (q && q.question) {
    speakJapanese(cleanSpeechText(q.question), btn, ev);
  }
};

window.handleSelectOption = function(moduleId, questionId, optIdx, isDokkai = false) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') {
    QuizDokkaiViewRenderer.handleSelectOption(moduleId, questionId, optIdx, isDokkai, _buildViewRendererDeps());
  }
};

function updateSubmitBarProgress(moduleId, isDokkai = false) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') QuizDokkaiViewRenderer.updateSubmitBarProgress(moduleId, isDokkai);
}

function renderResultBanner(moduleId, isDokkai, correctCount, totalCount, percentage) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') QuizDokkaiViewRenderer.renderResultBanner(moduleId, isDokkai, correctCount, totalCount, percentage);
}

function finalizePracticeQuizSubmission(quizId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') return QuizDokkaiViewRenderer.finalizePracticeQuizSubmission(quizId, _buildViewRendererDeps());
  return null;
}

window.submitPracticeQuiz = function(quizId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') return QuizDokkaiViewRenderer.submitPracticeQuiz(quizId, _buildViewRendererDeps());
  return null;
};

function finalizeDokkaiSubmission(dokkaiId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') return QuizDokkaiViewRenderer.finalizeDokkaiSubmission(dokkaiId, _buildViewRendererDeps());
  return null;
}

window.submitDokkai = function(dokkaiId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') return QuizDokkaiViewRenderer.submitDokkai(dokkaiId, _buildViewRendererDeps());
  return null;
};

function restorePracticeAnswers(quizId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') QuizDokkaiViewRenderer.restorePracticeAnswers(quizId);
}

function restoreDokkaiAnswers(dokkaiId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') QuizDokkaiViewRenderer.restoreDokkaiAnswers(dokkaiId);
}

window.resetPracticeProgress = function(quizId = currentActiveId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') QuizDokkaiViewRenderer.resetPracticeProgress(quizId, _buildViewRendererDeps());
};

window.switchPracticeQuizSet = function(lessonNum, setKey = 'set1') {
  if (typeof QuizDokkaiViewRenderer !== 'undefined' && typeof QuizDokkaiViewRenderer.switchPracticeQuizSet === 'function') {
    return QuizDokkaiViewRenderer.switchPracticeQuizSet(lessonNum, setKey, _buildViewRendererDeps());
  }
  return Promise.resolve(false);
};

window.filterGrammarQuizPart = function(quizId, partKey = 'all') {
  if (typeof QuizDokkaiViewRenderer !== 'undefined' && typeof QuizDokkaiViewRenderer.filterGrammarQuizPart === 'function') {
    QuizDokkaiViewRenderer.filterGrammarQuizPart(quizId, partKey, _buildViewRendererDeps());
  }
};

window.resetDokkaiProgress = function(dokkaiId) {
  if (typeof QuizDokkaiViewRenderer !== 'undefined') QuizDokkaiViewRenderer.resetDokkaiProgress(dokkaiId, _buildViewRendererDeps());
};

// ZONE 10: SCROLL MEMORY, MODULE ROUTER (switchModule), THEME, COVER PAGE & MODALS

function normalizeSearch(str) {
  if (!str) return '';
  return String(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
}

const QUICK_SEARCH_HISTORY_KEY = 'minna_quick_search_history_v1';

function getQuickSearchHistory() {
  try {
    if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.secureGetJson === 'function') {
      const arr = StorageEngine.secureGetJson(QUICK_SEARCH_HISTORY_KEY, []);
      return Array.isArray(arr) ? arr.slice(0, 8) : [];
    }
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(QUICK_SEARCH_HISTORY_KEY) : null;
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
  } catch (_e) {
    return [];
  }
}

function saveQuickSearchHistory(term) {
  if (!term || typeof term !== 'string') return;
  const clean = term.trim();
  if (!clean || clean.length < 1) return;
  try {
    const list = getQuickSearchHistory().filter(x => x && x.toLowerCase() !== clean.toLowerCase());
    list.unshift(clean);
    const trimmed = list.slice(0, 8);
    if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.secureSet === 'function') {
      StorageEngine.secureSet(QUICK_SEARCH_HISTORY_KEY, JSON.stringify(trimmed));
    } else if (typeof localStorage !== 'undefined') {
      localStorage.setItem(QUICK_SEARCH_HISTORY_KEY, JSON.stringify(trimmed));
    }
  } catch (_e) {}
}

function clearQuickSearchHistory() {
  try {
    if (typeof StorageEngine !== 'undefined' && typeof StorageEngine.secureSet === 'function') {
      StorageEngine.secureSet(QUICK_SEARCH_HISTORY_KEY, JSON.stringify([]));
    } else if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(QUICK_SEARCH_HISTORY_KEY);
    }
  } catch (_e) {}
}

function highlightMatchedSnippet(text, query) {
  const safeText = escapeHtml(String(text || ''));
  if (!query || typeof query !== 'string') return safeText;
  const cleanQ = query.trim().replace(/^(?:@[a-z0-9_-]+|[a-z0-9_-]+:)\s*/i, '');
  if (!cleanQ || cleanQ.length < 2) return safeText;
  try {
    const escapedQ = escapeHtml(cleanQ).replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const rx = new RegExp(`(${escapedQ})`, 'ig');
    return safeText.replace(rx, '<mark class="search-hl-mark">$1</mark>');
  } catch (_e) {
    return safeText;
  }
}

function scoreMasterTextField(text, ctx, weight = 1.0) {
  if (!text) return 0;
  const rawStr = String(text);
  const lower = rawStr.toLowerCase();
  const norm = normalizeSearch(rawStr);
  const { queryLower, queryNoTone, hasTone, phonetics, deinflected } = ctx;
  if (!queryNoTone && !queryLower) return 0;

  let base = scoreDictMatch(lower, queryLower, norm, queryNoTone, hasTone);
  if (phonetics) {
    if (phonetics.hira && phonetics.hira !== queryLower) {
      base = Math.max(base, scoreDictMatch(lower, phonetics.hira, lower, phonetics.hira, true));
    }
    if (phonetics.kata && phonetics.kata !== queryLower) {
      base = Math.max(base, scoreDictMatch(lower, phonetics.kata, lower, phonetics.kata, true));
    }
    if (phonetics.kataLong && phonetics.kataLong !== phonetics.kata) {
      base = Math.max(base, scoreDictMatch(lower, phonetics.kataLong, lower, phonetics.kataLong, true));
    }
  }
  if (Array.isArray(deinflected) && deinflected.length > 0) {
    for (const d of deinflected) {
      if (d.root && (lower === d.root || lower.includes(d.root))) {
        base = Math.max(base, lower === d.root ? 185 : 115);
      }
    }
  }
  return Math.round(base * weight);
}

function searchEverything(keyword, scopeOverride = null) {
  if (!keyword || typeof keyword !== 'string') return [];
  const ctx = getMasterSearchContext(keyword);
  const activeScope = (scopeOverride && scopeOverride !== 'all') ? scopeOverride : (ctx.dsl.scope || 'all');
  const query = ctx.queryNoTone;
  const raw = ctx.queryLower;
  const hiraQ = (ctx.phonetics && ctx.phonetics.hira) || raw;

  const results = [];
  const seenKeys = new Set();

  const pushScored = (item) => {
    if (!item || !item.title || !item.targetId) return;
    if (activeScope !== 'all' && item.scope && item.scope !== activeScope && item.scope !== 'direct') return;
    const dedupKey = `${item.category}|${item.targetId}|${item.title}`;
    if (seenKeys.has(dedupKey)) return;
    seenKeys.add(dedupKey);
    results.push(item);
  };

  // 0. Lệnh điều hướng trực tiếp (VD: "bài 12", "kaiwa 5", "kanji 10")
  if (ctx.dsl.directCommand) {
    const cmd = ctx.dsl.directCommand;
    pushScored({
      category: cmd.category,
      scope: 'direct',
      title: cmd.title,
      sub: `Nhảy thẳng tới ${cmd.badge} • Phím tắt điều hướng Master`,
      targetId: cmd.targetId,
      highlight: '',
      score: 2500
    });
  }

  // Nếu người dùng chỉ gõ tiền tố lệnh (VD: "@kaiwa", "@ref", "@kanji") mà chưa gõ từ khóa phụ
  if (!query && activeScope !== 'all') {
    const scopeDefaults = {
      vocab: { category: 'Bài Học', title: 'Từ Vựng & Ngữ Pháp Bài 1', sub: 'Gõ thêm từ vựng, Romaji hoặc nghĩa tiếng Việt', targetId: 'bai-1' },
      kanji: { category: 'Chữ Hán & Mẹo Nhớ', title: 'Chữ Hán & Mẹo Nhớ Bài 1', sub: 'Gõ chữ Hán, âm Hán-Việt hoặc nghĩa để lọc', targetId: 'kanji-1' },
      grammar: { category: 'Ngữ Pháp', title: 'Ngữ Pháp Trọng Tâm Bài 1', sub: 'Gõ mẫu câu ngữ pháp N5 - N4 để tra cứu', targetId: 'bai-1' },
      kaiwa: { category: 'Hội Thoại Kaiwa', title: 'Hội Thoại Kaiwa Bài 1: はじめまして', sub: '50 bài hội thoại thực tế & Luyện tập C', targetId: 'kaiwa-1' },
      ref: { category: 'Bảng Tra Cứu', title: 'Tra Cứu Kiến Thức Nhanh (5 Chuyên Đề)', sub: 'Kana, Lượng từ, 16 cặp Trợ từ, Thời gian & Kính ngữ', targetId: 'ref-kana' },
      exam: { category: 'Đề Thi JLPT', title: 'Phòng Thi Thử JLPT N5 & N4 (50 Đề)', sub: 'Luyện đề chuẩn cấu trúc JLPT có bấm giờ', targetId: 'exam' },
      dokkai: { category: 'Đọc Hiểu', title: 'Đọc Hiểu Dokkai Bài 1', sub: '50 bài đọc hiểu song ngữ Nhật - Việt', targetId: 'dokkai-1' },
      quiz: { category: 'Luyện Tập', title: 'Bài Tập Trắc Nghiệm Bài 1', sub: '3.500 câu tổng hợp và 5.000 câu ngữ pháp', targetId: 'quiz-1' },
      radical: { category: 'Bộ Thủ', title: '214 Bộ Thủ Kanji Chuẩn Quốc Tế', sub: 'Học bộ thủ kèm hoạt họa thứ tự nét viết', targetId: 'radicals-1' }
    };
    if (scopeDefaults[activeScope]) {
      pushScored(Object.assign({ scope: activeScope, highlight: '', score: 1000 }, scopeDefaults[activeScope]));
    } else if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.runRegisteredSearchProviders === 'function') {
      const scopePluginResults = NavigationEngine.runRegisteredSearchProviders({
        keyword, effectiveRaw: ctx.effectiveRaw, queryLower: raw, queryNoTone: query,
        hasTone: ctx.hasTone, phonetics: ctx.phonetics, deinflected: ctx.deinflected,
        activeScope, dsl: ctx.dsl, scoreText: (txt, weight) => scoreMasterTextField(txt, ctx, weight),
        root: _rootScope
      });
      if (Array.isArray(scopePluginResults)) scopePluginResults.forEach(item => pushScored(item));
    }
    return results;
  }

  if (!query) return results;

  // 1. Quét Bảng Tra Cứu Kiến Thức Nhanh (5 Chuyên đề Reference Hub)
  const refShortcuts = [
    { kw: ['kana', 'hiragana', 'katakana', 'bang chu cai', 'bien am', 'dakuon', 'yoon', '50 am'], title: 'Bảng Chữ Cái Kana & Biến Âm (150 chữ)', sub: 'Tra Cứu Nhanh • Hiragana, Katakana, Đục âm & Ảo âm', targetId: 'ref-kana' },
    { kw: ['luong tu', 'dem', 'counter', 'rendaku', 'josuushi', 'tsu', 'nin', 'hon', 'mai', 'hiki', 'dai'], title: 'Bảng Đếm Lượng Từ & Biến Âm Rendaku (10 nhóm)', sub: 'Tra Cứu Nhanh • Đồ vật, người, vật thon dài, máy móc, tầng lầu', targetId: 'ref-counters' },
    { kw: ['tro tu', 'particle', 'wa ga', 'ni de', 'ni e', 'dake shika', 'kara node', 'tara nara'], title: 'Bảng Đối Chiếu 16 Cặp Trợ Từ Trọng Tâm N5 – N4', sub: 'Tra Cứu Nhanh • Phân biệt は/が, に/で, に/へ, から/ので, だけ/しか...', targetId: 'ref-particles' },
    { kw: ['thoi gian', '5w1h', 'pho tu', 'hom nay', 'ngay mai', 'hom qua', 'tuan', 'thang', 'nam', 'itsu', 'doko', 'dare', 'nani', 'dou'], title: 'Hệ Thống Mốc Thời Gian, Phó Từ & Từ Hỏi 5W1H', sub: 'Tra Cứu Nhanh • Quá khứ - Hiện tại - Tương lai & Phó từ tần suất', targetId: 'ref-time' },
    { kw: ['kinh ngu', 'keigo', 'sonkeigo', 'kenjougo', 'teineigo', 'tu dong tu', 'tha dong tu', 'jidoushi', 'tadoushi', 'ton trong', 'khiem nhuong'], title: 'Cặp Tự – Tha Động Từ & Bảng Kính Ngữ N4 Trọng Tâm', sub: 'Tra Cứu Nhanh • 12 cặp Tự-Tha động từ & Tôn kính ngữ / Khiêm nhường ngữ', targetId: 'ref-keigo' },
    { kw: ['chia the', 'bang chia the', 'so tay chia the', 'cach chia', 'godan', 'ichidan', 'the te', 'the ta', 'the nai', 'the ba', 'sai khien', 'bi dong', 'menh lenh', 'cam chi'], title: 'Sổ Tay Quy Tắc & Bảng Tra Cứu Chia Thể (12 ĐT • 7 TT)', sub: 'Hướng dẫn nhận biết 3 nhóm, cách chia chi tiết & tra cứu 58 từ mẫu', targetId: 'ref-conjugation' }
  ];
  for (const rs of refShortcuts) {
    if (rs.kw.some(k => k.includes(query) || query.includes(k))) {
      pushScored({
        category: 'Bảng Tra Cứu',
        scope: 'ref',
        title: rs.title,
        sub: rs.sub,
        targetId: rs.targetId,
        highlight: raw,
        score: 680
      });
    }
  }

  const refData = (typeof REFERENCE_HUB_DATA !== 'undefined' && REFERENCE_HUB_DATA) ? REFERENCE_HUB_DATA : null;
  if (refData) {
    // Quét Lượng từ
    for (const c of (refData.counters || [])) {
      const s = Math.max(
        scoreMasterTextField(c.kanji, ctx, 1.5),
        scoreMasterTextField(c.reading, ctx, 1.4),
        scoreMasterTextField(c.meaning, ctx, 1.2)
      );
      if (s >= 45) {
        pushScored({
          category: 'Bảng Tra Cứu',
          scope: 'ref',
          title: `Lượng từ ${c.kanji} (${c.reading}) - ${c.meaning}`,
          sub: `${c.usage || 'Bảng đếm lượng từ'} • Chuyên đề Lượng Từ`,
          targetId: 'ref-counters',
          highlight: c.kanji,
          score: s + 120
        });
      }
    }
    // Quét 16 cặp Trợ từ
    const allParticles = [...(refData.particles || []), ...(refData.extraParticles || []), ...(refData.focusedAdvancedParticles || [])];
    for (const p of allParticles) {
      if (!p) continue;
      const s = Math.max(
        scoreMasterTextField(p.pairTitle, ctx, 1.5),
        scoreMasterTextField(p.keyRule, ctx, 1.1),
        scoreMasterTextField(p.formula, ctx, 1.1)
      );
      if (s >= 45) {
        pushScored({
          category: 'Bảng Tra Cứu',
          scope: 'ref',
          title: `Trợ từ: ${p.pairTitle}`,
          sub: `${(p.keyRule || '').slice(0, 58)}... • Chuyên đề Trợ Từ`,
          targetId: 'ref-particles',
          highlight: p.pairTitle,
          score: s + 110
        });
      }
    }
    // Quét Kính ngữ & Tự-Tha động từ
    for (const k of (refData.keigoTable || [])) {
      const plain = k.dict || k.plain || '';
      const s = Math.max(
        scoreMasterTextField(plain, ctx, 1.4),
        scoreMasterTextField(k.sonkeigo, ctx, 1.5),
        scoreMasterTextField(k.kenjougo, ctx, 1.5),
        scoreMasterTextField(k.meaning, ctx, 1.2)
      );
      if (s >= 45) {
        pushScored({
          category: 'Bảng Tra Cứu',
          scope: 'ref',
          title: `Kính ngữ: ${plain} ➔ ${k.sonkeigo} / ${k.kenjougo}`,
          sub: `${k.meaning} • Bảng Kính Ngữ N4`,
          targetId: 'ref-keigo',
          highlight: plain,
          score: s + 120
        });
      }
    }
    for (const tp of (refData.transitivityPairs || [])) {
      const intr = (tp.intransitive && tp.intransitive.jp) || '';
      const tr = (tp.transitive && tp.transitive.jp) || '';
      const s = Math.max(
        scoreMasterTextField(intr, ctx, 1.5),
        scoreMasterTextField(tr, ctx, 1.5),
        scoreMasterTextField(tp.meaning, ctx, 1.2)
      );
      if (s >= 45) {
        pushScored({
          category: 'Bảng Tra Cứu',
          scope: 'ref',
          title: `Tự – Tha động từ: ${intr} ⇄ ${tr}`,
          sub: `${tp.meaning} • ${tp.ruleHint || 'Cặp động từ đối ứng'}`,
          targetId: 'ref-keigo',
          highlight: intr,
          score: s + 115
        });
      }
    }
  }

  // 2. Quét Bài Học, Từ Vựng & Ngữ Pháp (lessonsData)
  if (Array.isArray(lessonsData)) {
    lessonsData.forEach(l => {
      const sTitle = scoreMasterTextField(l.title, ctx, 1.3);
      if (sTitle >= 45) {
        pushScored({ category: 'Bài Học', scope: 'vocab', title: l.title, sub: l.level, targetId: l.id, highlight: raw, score: sTitle + 80 });
      }
      (l.vocabulary || []).forEach(v => {
        const cleanK = cleanSpeechText(v.kanji);
        const sKanji = scoreMasterTextField(cleanK, ctx, 1.6);
        const sHira = scoreMasterTextField(v.hiragana, ctx, 1.5);
        const sMean = scoreMasterTextField(v.meaning, ctx, 1.2);
        const bestV = Math.max(sKanji, sHira, sMean);
        if (bestV >= 40) {
          const hasKanji = hasKanjiCharacter(v.kanji);
          const displayTitle = hasKanji ? `${v.kanji.replace(/<[^>]*>?/gm, '')} (${v.hiragana})` : v.hiragana;
          const hl = sKanji >= sMean ? cleanK : (sHira >= sMean ? v.hiragana : raw);
          pushScored({
            category: 'Từ Vựng',
            scope: 'vocab',
            title: displayTitle,
            sub: `${v.meaning} • ${l.title.split(':')[0]}`,
            targetId: l.id,
            highlight: hl,
            score: bestV + 100
          });
        }
      });
      (l.grammar || []).forEach(g => {
        const sStruct = scoreMasterTextField(g.structure, ctx, 1.5);
        const sExp = scoreMasterTextField(g.explanation, ctx, 1.1);
        const bestG = Math.max(sStruct, sExp);
        if (bestG >= 40) {
          pushScored({
            category: 'Ngữ Pháp',
            scope: 'grammar',
            title: g.structure,
            sub: `${(g.explanation || '').slice(0, 52)}...`,
            targetId: l.id,
            highlight: g.structure || raw,
            score: bestG + 90
          });
        } else if (g.examples && Array.isArray(g.examples)) {
          for (const ex of g.examples) {
            if (ex.type === 'dialogue' && Array.isArray(ex.lines)) {
              const foundLine = ex.lines.find(line =>
                scoreMasterTextField(line.vi, ctx, 1.0) >= 45 ||
                scoreMasterTextField(line.rawJp, ctx, 1.2) >= 45
              );
              if (foundLine) {
                pushScored({
                  category: 'Ví Dụ Ngữ Pháp',
                  scope: 'grammar',
                  title: foundLine.rawJp || (foundLine.jp || '').replace(/<[^>]*>?/gm, ''),
                  sub: `${foundLine.vi} • ${g.structure.split(' ')[1] || g.structure}`,
                  targetId: l.id,
                  highlight: hiraQ || raw,
                  score: 110
                });
                break;
              }
            } else {
              if (scoreMasterTextField(ex.vi, ctx, 1.0) >= 45 || scoreMasterTextField(ex.rawJp, ctx, 1.2) >= 45) {
                pushScored({
                  category: 'Ví Dụ Ngữ Pháp',
                  scope: 'grammar',
                  title: ex.rawJp || (ex.jp || '').replace(/<[^>]*>?/gm, ''),
                  sub: `${ex.vi} • ${g.structure.split(' ')[1] || g.structure}`,
                  targetId: l.id,
                  highlight: hiraQ || raw,
                  score: 110
                });
                break;
              }
            }
          }
        }
      });
    });
  }

  // 3. Quét 50 Bài Hội Thoại Kaiwa (KAIWA_DATA / kaiwaLessonsData)
  const kaiwaSearchMap = new Map();
  if (typeof kaiwaLessonsData !== 'undefined' && Array.isArray(kaiwaLessonsData)) {
    kaiwaLessonsData.forEach(kl => { if (kl && (kl.id || kl.lesson)) kaiwaSearchMap.set(kl.id || `kaiwa-${kl.lesson}`, kl); });
  }
  if (_rootScope && _rootScope.KAIWA_DATA && typeof _rootScope.KAIWA_DATA === 'object') {
    Object.values(_rootScope.KAIWA_DATA).forEach(kl => { if (kl && (kl.id || kl.lesson)) kaiwaSearchMap.set(kl.id || `kaiwa-${kl.lesson}`, kl); });
  }
  if (kaiwaSearchMap.size > 0) {
    kaiwaSearchMap.forEach(kl => {
      const cleanTitleJp = stripRubyText(kl.titleJp || '');
      const cleanContext = stripRubyText(kl.context || '');
      const sTitle = Math.max(
        scoreMasterTextField(cleanTitleJp, ctx, 1.5),
        scoreMasterTextField(kl.titleVi, ctx, 1.3),
        scoreMasterTextField(cleanContext, ctx, 1.0)
      );
      if (sTitle >= 45) {
        pushScored({
          category: 'Hội Thoại Kaiwa',
          scope: 'kaiwa',
          title: kl.titleVi ? `Kaiwa Bài ${kl.lesson}: ${cleanTitleJp} (${kl.titleVi})` : `Kaiwa Bài ${kl.lesson}: ${cleanTitleJp}`,
          sub: `${cleanContext.slice(0, 56)}... • ${kl.level || 'Minna'}`,
          targetId: kl.id || `kaiwa-${kl.lesson}`,
          highlight: cleanTitleJp,
          score: sTitle + 95
        });
      } else if (Array.isArray(kl.dialogue)) {
        for (const dLine of kl.dialogue) {
          const cleanLineJp = dLine.rawJp || stripRubyText(dLine.jp || '');
          const sLine = Math.max(
            scoreMasterTextField(cleanLineJp, ctx, 1.3),
            scoreMasterTextField(dLine.vi, ctx, 1.1)
          );
          if (sLine >= 50) {
            pushScored({
              category: 'Hội Thoại Kaiwa',
              scope: 'kaiwa',
              title: cleanLineJp,
              sub: `${dLine.vi} • Kaiwa Bài ${kl.lesson}`,
              targetId: kl.id || `kaiwa-${kl.lesson}`,
              highlight: cleanLineJp || raw,
              score: sLine + 75
            });
            break;
          }
        }
      }
    });
  }

  // 3b. Quét các kịch bản Hội thoại Mở rộng 問題 (KAIWA_MONDAI_DATA)
  if (_rootScope && _rootScope.KAIWA_MONDAI_DATA && typeof _rootScope.KAIWA_MONDAI_DATA === 'object') {
    Object.entries(_rootScope.KAIWA_MONDAI_DATA).forEach(([lessonId, scenarios]) => {
      if (!Array.isArray(scenarios)) return;
      const lMatch = String(lessonId).match(/^kaiwa-(\d+)$/);
      const lessonNum = lMatch ? parseInt(lMatch[1], 10) : 0;
      for (const sc of scenarios) {
        if (!sc || !Array.isArray(sc.dialogue)) continue;
        const scLabel = sc.tabLabel || `問題 ${sc.mondaiNum || ''}`;
        for (const dLine of sc.dialogue) {
          if (!dLine || dLine.isMetaPrompt) continue;
          const cleanLineJp = dLine.rawJp || stripRubyText(dLine.jp || '');
          const sLine = Math.max(
            scoreMasterTextField(cleanLineJp, ctx, 1.35),
            scoreMasterTextField(dLine.vi, ctx, 1.15)
          );
          if (sLine >= 50) {
            pushScored({
              category: 'Hội Thoại 問題',
              scope: 'kaiwa',
              title: cleanLineJp,
              sub: `${dLine.vi} • Kaiwa Bài ${lessonNum} (${scLabel})`,
              targetId: lessonId,
              scenarioId: sc.id,
              highlight: cleanLineJp || raw,
              score: sLine + 78
            });
            break;
          }
        }
      }
    });
  }

  // 4. Quét Chữ Hán & Mẹo Nhớ (kanjiLessonsData)
  if (typeof kanjiLessonsData !== 'undefined' && Array.isArray(kanjiLessonsData)) {
    kanjiLessonsData.forEach(kl => {
      if (normalizeSearch(kl.title).includes(query) || 'chu han'.includes(query) || 'kanji'.includes(query) || 'meo nho'.includes(query)) {
        pushScored({
          category: 'Chữ Hán & Mẹo Nhớ',
          scope: 'kanji',
          title: kl.title,
          sub: `${kl.items.length} chữ Hán • ${kl.level}`,
          targetId: kl.id,
          highlight: raw,
          score: 120
        });
      }
      (kl.items || []).forEach(item => {
        const itemWord = item.word || item.kanji || '';
        const sChar = scoreMasterTextField(itemWord, ctx, 1.7);
        const sRead = scoreMasterTextField(item.reading, ctx, 1.5);
        const sHV = scoreMasterTextField(item.hanViet, ctx, 1.5);
        const sMean = scoreMasterTextField(item.meaning, ctx, 1.2);
        const sMnem = scoreMasterTextField(item.mnemonic, ctx, 0.9);
        const bestK = Math.max(sChar, sRead, sHV, sMean, sMnem);
        if (bestK >= 40) {
          const displayWord = item.word || item.kanji;
          const displayReading = item.reading ? ` [${item.reading}]` : '';
          const cleanMnemonic = (item.mnemonic || '').replace(/【.*?】\s*:?/g, '').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
          pushScored({
            category: 'Chữ Hán & Mẹo Nhớ',
            scope: 'kanji',
            title: `${displayWord}${displayReading} (${item.hanViet}) - ${(item.meaning || '').slice(0, 35)}`,
            sub: `Mẹo nhớ: ${cleanMnemonic.slice(0, 50)}... • Bài ${kl.lesson}`,
            targetId: kl.id,
            highlight: displayWord,
            score: bestK + 95
          });
        }
      });
    });
  }

  // 5. Quét Bộ Thủ (radicalsData)
  if (typeof radicalsData !== 'undefined' && Array.isArray(radicalsData)) {
    radicalsData.forEach(group => {
      if (normalizeSearch(group.title).includes(query) || 'bo thu'.includes(query)) {
        pushScored({ category: 'Bộ Thủ', scope: 'radical', title: group.title, sub: `${group.items.length} bộ thủ chuẩn`, targetId: group.id, highlight: raw, score: 115 });
      }
      (group.items || []).forEach(rad => {
        const sChar = rad.character === raw ? 350 : (rad.character.includes(raw) ? 180 : 0);
        const sName = scoreMasterTextField(rad.name, ctx, 1.5);
        const sMean = scoreMasterTextField(rad.meaning, ctx, 1.3);
        const bestR = Math.max(sChar, sName, sMean);
        if (bestR >= 45) {
          pushScored({
            category: 'Bộ Thủ',
            scope: 'radical',
            title: `${rad.character} ${rad.name} - ${rad.meaning}`,
            sub: `${group.title} • ${(rad.kanjiMeaning || '').slice(0, 45)}...`,
            targetId: group.id,
            highlight: rad.character,
            score: bestR + 90
          });
        }
      });
    });
  }

  // 6. Quét Đọc Hiểu Dokkai (dokkaiData)
  if (Array.isArray(dokkaiData)) {
    dokkaiData.forEach(d => {
      const sTitle = Math.max(scoreMasterTextField(d.title, ctx, 1.3), scoreMasterTextField(d.subTitle, ctx, 1.3));
      const sPass = scoreMasterTextField(d.passage, ctx, 1.1);
      const sTrans = scoreMasterTextField(d.translation, ctx, 1.0);
      const bestD = Math.max(sTitle, sPass, sTrans);
      if (bestD >= 45) {
        let snippet = d.subTitle;
        if (sPass >= sTitle && d.passage) {
          snippet = d.passage.replace(/<[^>]*>?/gm, '').slice(0, 50) + '...';
        } else if (sTrans >= sTitle && d.translation) {
          snippet = d.translation.slice(0, 50) + '...';
        }
        pushScored({ category: 'Đọc Hiểu', scope: 'dokkai', title: d.title, sub: snippet, targetId: d.id, highlight: raw, score: bestD + 70 });
      }
    });
  }

  // 7. Quét Bài Tập Trắc Nghiệm (practiceQuizData) & Phòng Thi JLPT
  if (typeof practiceQuizData !== 'undefined') {
    Object.keys(practiceQuizData).forEach(qId => {
      const i = qId.replace('quiz-', '');
      const qList = practiceQuizData[qId] || [];
      if ('bai tap'.includes(query) || 'quiz'.includes(query) || 'luyen tap'.includes(query) || `bai ${i}` === query) {
        pushScored({ category: 'Luyện Tập', scope: 'quiz', title: `Bài Tập Trắc Nghiệm Bài ${i}`, sub: `${qList.length} câu • Trọng tâm bài ${i}`, targetId: qId, highlight: raw, score: 110 });
      } else {
        for (let idx = 0; idx < qList.length; idx++) {
          const q = qList[idx];
          const sQ = Math.max(scoreMasterTextField(q.question, ctx, 1.1), scoreMasterTextField(q.explanation, ctx, 0.9));
          if (sQ >= 50) {
            pushScored({ category: 'Câu Hỏi Trắc Nghiệm', scope: 'quiz', title: `Bài ${i} - Câu ${idx + 1}`, sub: (q.question || '').slice(0, 50) + '...', targetId: qId, highlight: raw, score: sQ + 55 });
            break;
          }
        }
      }
    });
  }

  if ('jlpt'.includes(query) || 'de thi'.includes(query) || 'thi thu'.includes(query) || query === 'n5' || query === 'n4') {
    pushScored({
      category: 'Đề Thi JLPT',
      scope: 'exam',
      title: 'Phòng Thi Thử & Khảo Thí JLPT N5 – N4 (50 Đề)',
      sub: '25 đề N5 & 25 đề N4 có đồng hồ đếm ngược và giải thích chi tiết',
      targetId: 'exam',
      highlight: '',
      score: 450
    });
  }

  // 8. Quét Chỉ mục nén SEARCH_INDEX cho các bài học chưa nạp
  if (typeof SEARCH_INDEX !== 'undefined' && Array.isArray(SEARCH_INDEX)) {
    const loadedLessonIds = new Set((Array.isArray(lessonsData) ? lessonsData : []).map(l => l.id));
    SEARCH_INDEX.forEach(([type, lessonId, text1, text2, meaning]) => {
      if (loadedLessonIds.has(lessonId)) return;
      const lessonNum = lessonId.replace(/^(?:bai|lesson)-/, '');
      if (type === 'v') {
        const sK = scoreMasterTextField(text1, ctx, 1.6);
        const sH = scoreMasterTextField(text2, ctx, 1.5);
        const sM = scoreMasterTextField(meaning, ctx, 1.2);
        const best = Math.max(sK, sH, sM);
        if (best >= 40) {
          const displayTitle = text1 ? `${text1} (${text2})` : text2;
          pushScored({ category: 'Từ Vựng', scope: 'vocab', title: displayTitle, sub: `${meaning} • Bài ${lessonNum}`, targetId: lessonId, highlight: text1 || text2 || raw, score: best + 95 });
        }
      } else if (type === 'g') {
        const sG = Math.max(scoreMasterTextField(text1, ctx, 1.5), scoreMasterTextField(meaning, ctx, 1.1));
        if (sG >= 40) {
          pushScored({ category: 'Ngữ Pháp', scope: 'grammar', title: text1, sub: `${(meaning || '').slice(0, 45)}... • Bài ${lessonNum}`, targetId: lessonId, highlight: text1 || raw, score: sG + 85 });
        }
      }
    });
  }

  // 9. Quét các phân hệ mở rộng đã đăng ký qua ModuleRegistry (Plugin Architecture)
  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.runRegisteredSearchProviders === 'function') {
    const pluginResults = NavigationEngine.runRegisteredSearchProviders({
      keyword,
      effectiveRaw: ctx.effectiveRaw,
      queryLower: raw,
      queryNoTone: query,
      hasTone: ctx.hasTone,
      phonetics: ctx.phonetics,
      deinflected: ctx.deinflected,
      activeScope,
      dsl: ctx.dsl,
      scoreText: (txt, weight) => scoreMasterTextField(txt, ctx, weight),
      root: _rootScope
    });
    if (Array.isArray(pluginResults)) {
      pluginResults.forEach(item => pushScored(item));
    }
  }

  results.sort((a, b) => (b.score || 0) - (a.score || 0));
  return results;
}

function initQuickSearch() {
  const container = document.getElementById('header-search-container');
  const input = document.getElementById('quick-search-input');
  const dropdown = document.getElementById('search-dropdown');
  const list = document.getElementById('search-results-list');
  const label = document.getElementById('search-count-label');
  const clearBtn = document.getElementById('search-clear-btn');
  const voiceBtn = document.getElementById('search-voice-btn');
  const hwBtn = document.getElementById('search-dropdown-hw-btn');
  if (!input || !dropdown || !list) return;

  let headerSpeechRecognition = null;
  let isHeaderVoiceListening = false;
  let headerSilenceTimer = null;

  const resetHeaderSilenceTimer = () => {
    if (headerSilenceTimer) clearTimeout(headerSilenceTimer);
    headerSilenceTimer = setTimeout(() => {
      stopHeaderVoiceSearch();
    }, 5000);
  };

  const stopHeaderVoiceSearch = () => {
    isHeaderVoiceListening = false;
    if (headerSilenceTimer) {
      clearTimeout(headerSilenceTimer);
      headerSilenceTimer = null;
    }
    if (voiceBtn) {
      voiceBtn.classList.remove('listening');
      voiceBtn.title = 'Tra cứu bằng giọng nói (Tiếng Nhật / Tiếng Việt)';
    }
    if (headerSpeechRecognition) {
      try {
        headerSpeechRecognition.onend = null;
        headerSpeechRecognition.onerror = null;
        headerSpeechRecognition.onresult = null;
        headerSpeechRecognition.abort();
      } catch (err) {}
      headerSpeechRecognition = null;
    }
    if (container && !input.value.trim() && !dropdown.classList.contains('active')) {
      container.classList.remove('mobile-active');
    }
  };

  window.stopHeaderVoiceSearch = stopHeaderVoiceSearch;

  const isMobileVoiceDevice = () => {
    const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
    return /Android|iPhone|iPad|iPod/i.test(ua) ||
      (/Macintosh/i.test(ua) && typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1);
  };

  const getVoiceInsecureMessage = () => {
    if (typeof window === 'undefined' || !window.location) return '';
    if (window.location.protocol === 'file:') {
      return 'Trình duyệt chặn Micro khi mở file://. Hãy chạy qua web server cục bộ hoặc HTTPS.';
    }
    const host = window.location.hostname;
    if (window.isSecureContext === false && host !== 'localhost' && host !== '127.0.0.1') {
      return 'Micro trên điện thoại/tablet yêu cầu kết nối HTTPS bảo mật.';
    }
    return '';
  };

  const startHeaderVoiceSearch = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      const msg = 'Trình duyệt của bạn chưa hỗ trợ nhận giọng nói. Bạn có thể dùng micro trên bàn phím ảo hoặc trình duyệt Chrome/Safari.';
      if (typeof showToast === 'function') showToast(msg);
      else alert(msg);
      return;
    }

    const insecureMsg = getVoiceInsecureMessage();
    if (insecureMsg) {
      if (typeof showToast === 'function') showToast(insecureMsg);
      else alert(insecureMsg);
      return;
    }

    stopHeaderVoiceSearch();
    window.KaiwaEngine?.cancelRecording?.();
    stopMaziiVoiceSearch(true);

    try {
      const isMobileVoice = isMobileVoiceDevice();
      headerSpeechRecognition = new SpeechRec();
      headerSpeechRecognition.lang = (typeof maziiVoiceLang === 'string' && maziiVoiceLang) ? maziiVoiceLang : 'ja-JP';
      headerSpeechRecognition.continuous = true;
      if (isMobileVoice) headerSpeechRecognition.continuous = false;
      headerSpeechRecognition.interimResults = true;
      headerSpeechRecognition.maxAlternatives = 3;

      isHeaderVoiceListening = true;
      if (voiceBtn) {
        voiceBtn.classList.add('listening');
        voiceBtn.title = 'Đang lắng nghe... Bấm để dừng';
      }

      if (container && window.innerWidth <= 768) {
        container.classList.add('mobile-active');
      }

      headerSpeechRecognition.onstart = () => {
        resetHeaderSilenceTimer();
      };

      headerSpeechRecognition.onresult = (event) => {
        resetHeaderSilenceTimer();
        let interim = '';
        let final = '';
        for (let i = 0; i < event.results.length; ++i) {
          const item = event.results[i];
          if (item.isFinal) {
            final += (item[0] && item[0].transcript) || '';
          } else {
            interim += (item[0] && item[0].transcript) || '';
          }
        }
        const text = (final || interim).trim();
        if (text) {
          input.value = text;
          if (clearBtn) clearBtn.style.display = 'inline-flex';
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
      };

      headerSpeechRecognition.onerror = (event) => {
        const code = event && event.error;
        console.warn('[HeaderVoiceSearch] Lỗi nhận diện:', code);
        if (code === 'no-speech') {
          if (isMobileVoice && typeof showToast === 'function') {
            showToast('Chưa nghe thấy giọng nói. Hãy chạm Micro và nói lại gần hơn.');
          }
          if (!isMobileVoice) return;
        } else if (code === 'not-allowed' || code === 'service-not-allowed') {
          if (typeof showToast === 'function') {
            showToast('Micro đang bị chặn quyền. Vui lòng cấp quyền Micro trong cài đặt trình duyệt.');
          }
        } else if (code === 'audio-capture') {
          if (typeof showToast === 'function') {
            showToast('Không thể mở Micro. Hãy kiểm tra mic có đang bị ứng dụng khác sử dụng.');
          }
        } else if (code === 'network') {
          if (typeof showToast === 'function') {
            showToast('Không kết nối được dịch vụ nhận giọng. Hãy kiểm tra mạng.');
          }
        }
        stopHeaderVoiceSearch();
      };

      headerSpeechRecognition.onend = () => {
        stopHeaderVoiceSearch();
      };

      headerSpeechRecognition.start();
      resetHeaderSilenceTimer();
    } catch (err) {
      console.warn('[HeaderVoiceSearch] Không thể khởi động mic:', err);
      if (typeof showToast === 'function') {
        showToast('Không thể khởi động Micro trên trình duyệt này.');
      }
      stopHeaderVoiceSearch();
    }
  };

  if (voiceBtn && voiceBtn.addEventListener) {
    voiceBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isHeaderVoiceListening) {
        stopHeaderVoiceSearch();
      } else {
        startHeaderVoiceSearch();
      }
    });
  }

  if (hwBtn && hwBtn.addEventListener) {
    hwBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stopHeaderVoiceSearch();
      dropdown.classList.remove('active');
      if (container) container.classList.remove('mobile-active');
      const curVal = input.value.trim();
      if (typeof openMaziiWithQuery === 'function') {
        openMaziiWithQuery(curVal, 'kanji', true);
      } else if (typeof switchModule === 'function') {
        switchModule('mazii-dict');
      }
    });
  }

  let searchTimer = null;
  let selectedIndex = -1;
  let searchRequestId = 0;
  let activeSearchScope = 'all';

  const SEARCH_SCOPE_TABS = [
    { id: 'all', label: 'Tất cả' },
    { id: 'vocab', label: 'Từ vựng' },
    { id: 'kanji', label: 'Chữ Hán' },
    { id: 'grammar', label: 'Ngữ pháp' },
    { id: 'kaiwa', label: 'Kaiwa' },
    { id: 'ref', label: 'Tra cứu' }
  ];

  const renderScopeChipsBar = (currentScope) => {
    const pluginTabs = (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.getRegisteredSearchScopes === 'function')
      ? NavigationEngine.getRegisteredSearchScopes().filter(p => !SEARCH_SCOPE_TABS.some(b => b.id === p.id))
      : [];
    const allTabs = pluginTabs.length > 0 ? [...SEARCH_SCOPE_TABS, ...pluginTabs] : SEARCH_SCOPE_TABS;
    const chips = allTabs.map(t => (
      `<button type="button" class="search-scope-chip ${currentScope === t.id ? 'is-active' : ''}" data-search-scope="${escapeHtml(t.id)}">${escapeHtml(t.label)}</button>`
    )).join('');
    return `<div class="search-scope-bar" role="tablist" aria-label="Bộ lọc chuyên mục tìm kiếm">${chips}</div>`;
  };

  const renderIdleSearchPalette = () => {
    const history = getQuickSearchHistory();
    const historyHtml = history.length > 0 ? `
      <div class="search-section-divider">
        <div class="search-section-title" style="justify-content:space-between;">
          <span>Tra cứu gần đây</span>
          <button type="button" class="search-clear-history-btn" data-action="clear-search-history">Xóa lịch sử</button>
        </div>
      </div>
      <div class="search-history-chips">
        ${history.map(h => `<button type="button" class="search-history-pill" data-history-query="${escapeHtml(h)}">${escapeHtml(h)}</button>`).join('')}
      </div>
    ` : '';

    const quickShortcuts = [
      { label: 'Bảng Kana (150 chữ)', target: 'ref-kana', badge: 'Tra cứu' },
      { label: '16 Cặp Trợ Từ N5–N4', target: 'ref-particles', badge: 'Tra cứu' },
      { label: 'Lượng Từ & Biến Âm', target: 'ref-counters', badge: 'Tra cứu' },
      { label: 'Tự–Tha Động Từ & Kính Ngữ', target: 'ref-keigo', badge: 'Tra cứu' },
      { label: 'Sổ Tay Chia Thể (12 ĐT • 7 TT)', target: 'ref-conjugation', badge: 'Tra cứu' },
      { label: 'Hội Thoại Kaiwa Bài 1', target: 'kaiwa-1', badge: 'Kaiwa' },
      { label: 'Phòng Thi Thử JLPT N5–N4', target: 'exam', badge: 'Thi thử' }
    ];

    return `
      ${renderScopeChipsBar(activeSearchScope)}
      ${historyHtml}
      <div class="search-section-divider">
        <div class="search-section-title">
          <span>Lối Tắt &amp; Cú Pháp Tìm Kiếm Master</span>
        </div>
      </div>
      <div class="search-dsl-hints">
        <span class="search-dsl-tag" data-dsl-insert="watashi">Gõ Romaji: <strong>watashi</strong> ➔ わたし</span>
        <span class="search-dsl-tag" data-dsl-insert="食べて">Gõ thể chia: <strong>食べて</strong> ➔ 食べる</span>
        <span class="search-dsl-tag" data-dsl-insert="bài 15">Lệnh nhanh: <strong>bài 15</strong>, <strong>kaiwa 5</strong></span>
      </div>
      ${quickShortcuts.map((s, idx) => `
        <div class="search-result-item" data-index="${idx}" data-target="${s.target}" data-highlight="">
          <div class="search-item-left">
            <div class="search-item-main">${escapeHtml(s.label)}</div>
          </div>
          <span class="search-badge">${escapeHtml(s.badge)}</span>
        </div>
      `).join('')}
    `;
  };

  if (input.addEventListener) {
    input.addEventListener('focus', () => {
      if (typeof SEARCH_INDEX === 'undefined' && typeof NavigationEngine !== 'undefined') {
        NavigationEngine.loadScriptAsync('data/search_index.js');
      }
      prefetchRemainingDataForSearch();
      if (window.innerWidth <= 768 && container) {
        container.classList.add('mobile-active');
      }

      if (input.value.trim()) {
        dropdown.classList.add('active');
      } else {
        list.innerHTML = renderIdleSearchPalette();
        dropdown.classList.add('active');
      }
    });

    input.addEventListener('blur', () => {
      setTimeout(() => {
        if (!input.value.trim() && container && !dropdown.classList.contains('active')) {
          container.classList.remove('mobile-active');
        }
      }, 200);
    });
  }

  if (clearBtn && clearBtn.addEventListener) {
    clearBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stopHeaderVoiceSearch();
      input.value = '';
      activeSearchScope = 'all';
      clearBtn.style.display = 'none';
      list.innerHTML = renderIdleSearchPalette();
      if (label) label.textContent = 'Nhập từ khóa để tra cứu';
      input.focus();
    });
  }

  const renderAutoTranslationContent = (card, meanEl, trans) => {
    const isJapaneseTarget = trans.targetLang === 'ja';
    const pillEl = card ? card.querySelector('.search-hero-pill') : null;
    if (pillEl) {
      if (trans.source === 'phrasebook') {
        pillEl.textContent = 'Chuẩn ngữ cảnh';
        pillEl.classList.add('search-hero-pill--curated');
      } else {
        pillEl.textContent = 'Dịch tự động';
        pillEl.classList.remove('search-hero-pill--curated');
      }
    }

    if (isJapaneseTarget) {
      const termEl = card ? card.querySelector('.search-dict-term--hero') : null;
      if (termEl) {
        termEl.textContent = trans.translated;
        termEl.setAttribute('lang', 'ja');
      }
      const subReading = [trans.kana, trans.transliteration].filter(Boolean).join(' • ');
      let meanHtml = subReading ? `<div class="search-dict-trans-romaji">${escapeHtml(subReading)}</div>` : '';
      if (trans.nuance) {
        meanHtml += `<div class="search-dict-trans-note">${escapeHtml(trans.nuance)}</div>`;
      }
      meanEl.innerHTML = meanHtml;
    } else {
      let meanHtml = `<div class="search-dict-trans-result">${escapeHtml(trans.translated)}</div>`;
      const subReading = [trans.kana && trans.kana !== trans.original ? trans.kana : '', trans.transliteration].filter(Boolean).join(' • ');
      if (subReading) {
        meanHtml += `<div class="search-dict-trans-romaji">${escapeHtml(subReading)}</div>`;
      }
      if (trans.nuance) {
        meanHtml += `<div class="search-dict-trans-note">${escapeHtml(trans.nuance)}</div>`;
      }
      meanEl.innerHTML = meanHtml;
    }

    if (card) {
      const audioBtn = card.querySelector('.search-dict-audio-btn');
      if (audioBtn) {
        const speakWord = isJapaneseTarget ? trans.translated : (trans.ja || trans.kana || trans.original);
        audioBtn.setAttribute('data-speak-word', speakWord);
        audioBtn.setAttribute('data-speak-lang', 'ja');
        audioBtn.setAttribute('title', `Phát âm tiếng Nhật: ${speakWord}`);
        audioBtn.style.display = 'inline-flex';
      }
    }
  };

  const classifyQuickSearchHero = (effectiveQuery, dictWords, dictKanjis, topDictScore) => {
    const de = typeof DictionaryEngine !== 'undefined' ? DictionaryEngine : null;
    const phraseHit = (de && typeof de.lookupContextualPhrase === 'function')
      ? de.lookupContextualPhrase(effectiveQuery)
      : null;
    if (phraseHit) {
      return { mode: 'phrasebook', phraseHit };
    }

    const hasJp = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/.test(effectiveQuery);
    const isRomaji = !hasJp && Boolean(de && typeof de.isLikelyRomaji === 'function' && de.isLikelyRomaji(effectiveQuery));
    const wordTokens = effectiveQuery.trim().split(/\s+/).filter(Boolean);
    const hasDictHits = dictWords.length > 0 || dictKanjis.length > 0;
    const hasStrongDictHit = hasDictHits && topDictScore >= 140;

    const isGenuineSentence =
      (hasJp && (effectiveQuery.length >= 7 || /[。、？！?!]/.test(effectiveQuery)) && topDictScore < 200)
      || (!hasJp && !isRomaji && wordTokens.length >= 3)
      || (isRomaji && wordTokens.length >= 2);

    if (isGenuineSentence) return { mode: 'auto-translate', phraseHit: null };
    if (hasStrongDictHit) return { mode: 'dict-first', phraseHit: null };
    if (!hasDictHits) return { mode: 'auto-translate', phraseHit: null };
    return { mode: 'dict-first', phraseHit: null };
  };

  const triggerSearchAutoTranslate = (queryText, reqId) => {
    if (typeof DictionaryEngine === 'undefined' || typeof DictionaryEngine.translateText !== 'function') {
      return;
    }
    const safeQuery = queryText.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    const fallbackHtml = `<span style="color:var(--text-muted);font-size:12px;">Tra cứu nghĩa đầy đủ, chữ Hán &amp; ngữ pháp trực tuyến</span>`;
    DictionaryEngine.translateText(queryText).then(trans => {
      if (reqId !== searchRequestId) return;
      const meanEl = list.querySelector(`.search-dict-auto-mean[data-query="${safeQuery}"]`);
      if (!meanEl) return;
      if (!trans || !trans.translated) {
        meanEl.innerHTML = fallbackHtml;
        return;
      }

      const card = meanEl.closest('.search-dict-card');
      renderAutoTranslationContent(card, meanEl, trans);
    }).catch(() => {
      if (reqId !== searchRequestId) return;
      const meanEl = list.querySelector(`.search-dict-auto-mean[data-query="${safeQuery}"]`);
      if (meanEl) {
        meanEl.innerHTML = fallbackHtml;
      }
    });
  };

  const updateSelectedIndex = (items) => {
    items.forEach((item, idx) => {
      const isSelected = idx === selectedIndex;
      item.classList.toggle('keyboard-selected', isSelected);
      if (isSelected && item.scrollIntoView) {
        item.scrollIntoView({ block: 'nearest' });
      }
    });
  };

  if (list.addEventListener) {
    list.addEventListener('click', (e) => {
      const scopeChip = e.target.closest ? e.target.closest('.search-scope-chip') : null;
      if (scopeChip) {
        e.stopPropagation();
        const nextScope = scopeChip.getAttribute('data-search-scope') || 'all';
        activeSearchScope = nextScope;
        if (input.value.trim()) {
          input.dispatchEvent(new Event('input', { bubbles: true }));
        } else {
          list.innerHTML = renderIdleSearchPalette();
        }
        return;
      }

      const clearHistoryBtn = e.target.closest ? e.target.closest('[data-action="clear-search-history"]') : null;
      if (clearHistoryBtn) {
        e.stopPropagation();
        clearQuickSearchHistory();
        list.innerHTML = renderIdleSearchPalette();
        return;
      }

      const historyPill = e.target.closest ? e.target.closest('.search-history-pill') : null;
      if (historyPill) {
        e.stopPropagation();
        const q = historyPill.getAttribute('data-history-query') || '';
        if (q) {
          input.value = q;
          if (clearBtn) clearBtn.style.display = 'inline-flex';
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
        return;
      }

      const dslTag = e.target.closest ? e.target.closest('.search-dsl-tag') : null;
      if (dslTag) {
        e.stopPropagation();
        const sample = dslTag.getAttribute('data-dsl-insert') || '';
        if (sample) {
          input.value = sample;
          if (clearBtn) clearBtn.style.display = 'inline-flex';
          input.focus();
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
        return;
      }

      const audioBtn = e.target.closest ? e.target.closest('.search-dict-audio-btn') : null;
      if (audioBtn) {
        e.stopPropagation();
        const wordToSpeak = audioBtn.getAttribute('data-speak-word');
        const speakLang = audioBtn.getAttribute('data-speak-lang');
        if (speakLang === 'vi') {
          if (typeof window !== 'undefined' && window.speechSynthesis) {
            try {
              window.speechSynthesis.cancel();
              const u = new SpeechSynthesisUtterance(wordToSpeak);
              u.lang = 'vi-VN';
              window.speechSynthesis.speak(u);
            } catch (err) {
              console.warn('[Search] TTS Vi error:', err);
            }
          }
        } else if (wordToSpeak && typeof speakJapanese === 'function') {
          speakJapanese(wordToSpeak, audioBtn, e);
        }
        return;
      }

      const dictOpenBtn = e.target.closest ? e.target.closest('.search-dict-open-btn') : null;
      const dictCard = e.target.closest ? e.target.closest('.search-dict-card') : null;
      if (dictOpenBtn || dictCard) {
        const query = (dictOpenBtn && dictOpenBtn.getAttribute('data-mazii-query'))
          || (dictCard && dictCard.getAttribute('data-dict-word'))
          || input.value.trim();
        saveQuickSearchHistory(query);
        dropdown.classList.remove('active');
        if (container) container.classList.remove('mobile-active');
        if (typeof openMaziiWithQuery === 'function') {
          openMaziiWithQuery(query);
        } else {
          switchModule('mazii-dict');
        }
        return;
      }

      const item = e.target.closest ? e.target.closest('.search-result-item') : null;
      if (!item) return;

      if (input.value.trim()) {
        saveQuickSearchHistory(input.value.trim());
      }

      const maziiQuery = item.getAttribute('data-mazii-query');
      if (maziiQuery) {
        dropdown.classList.remove('active');
        if (container) container.classList.remove('mobile-active');
        if (typeof openMaziiWithQuery === 'function') {
          openMaziiWithQuery(maziiQuery);
        } else {
          switchModule('mazii-dict');
        }
        return;
      }

      const targetId = item.getAttribute('data-target');
      const highlight = decodeURIComponent(item.getAttribute('data-highlight') || '');
      const scenarioId = item.getAttribute('data-scenario') || '';
      if (container) container.classList.remove('mobile-active');
      handleSearchClick(targetId, highlight, { scenarioId });
    });
  }

  if (input.addEventListener) {
    input.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      const val = e.target.value.trim();
      selectedIndex = -1;

      if (clearBtn) {
        clearBtn.style.display = val ? 'inline-flex' : 'none';
      }

      if (!val) {
        list.innerHTML = renderIdleSearchPalette();
        dropdown.classList.add('active');
        if (label) label.textContent = 'Nhập từ khóa để tra cứu';
        return;
      }

      searchTimer = setTimeout(() => {
        const currentReqId = ++searchRequestId;
        const ctx = getMasterSearchContext(val);
        const effectiveScope = ctx.dsl.scope !== 'all' ? ctx.dsl.scope : activeSearchScope;
        const effectiveQuery = ctx.effectiveRaw || val;

        let dictWords = [];
        let dictKanjis = [];
        let topDictScore = 0;
        let deinflectedHints = ctx.deinflected || [];
        if (typeof searchInternalDictionary === 'function') {
          if (effectiveScope === 'all' || effectiveScope === 'vocab') {
            const dictRes = searchInternalDictionary(effectiveQuery, 'word');
            if (dictRes && Array.isArray(dictRes.data)) {
              dictWords = dictRes.data.slice(0, 3);
              if (typeof dictRes.topScore === 'number') {
                topDictScore = Math.max(topDictScore, dictRes.topScore);
              }
            }
          }
          if (effectiveScope === 'all' || effectiveScope === 'kanji') {
            const kanjiRes = searchInternalDictionary(effectiveQuery, 'kanji');
            if (kanjiRes && Array.isArray(kanjiRes.data)) {
              dictKanjis = kanjiRes.data.slice(0, 2);
              if (dictKanjis.length > 0 && topDictScore < 140) {
                topDictScore = Math.max(topDictScore, 140);
              }
            }
          }
        }

        const lessonResults = searchEverything(val, activeSearchScope);

        dropdown.classList.add('active');

        const heroDecision = classifyQuickSearchHero(effectiveQuery, dictWords, dictKanjis, topDictScore);
        const showHeroCard = (effectiveScope === 'all' || effectiveScope === 'vocab' || effectiveScope === 'kanji')
          && (heroDecision.mode === 'phrasebook' || heroDecision.mode === 'auto-translate');
        const needAutoTranslate = heroDecision.mode === 'auto-translate' && showHeroCard;

        const totalMatches = dictWords.length + dictKanjis.length + lessonResults.length + (showHeroCard ? 1 : 0);
        if (label) {
          label.textContent = totalMatches > 0
            ? `Tìm thấy ${totalMatches} kết quả cho "${val}":`
            : `Kết quả cho "${val}":`;
        }

        let html = renderScopeChipsBar(effectiveScope);

        const topD = deinflectedHints.find(d => d && d.verified)
          || deinflectedHints.find(d => d && (d.confidence || 0) >= 0.85);
        const isSingleWordDeinflect = !/\s/.test(effectiveQuery) && !/[。、？！?!]/.test(effectiveQuery);
        if (isSingleWordDeinflect && heroDecision.mode !== 'phrasebook' && topD && (effectiveScope === 'all' || effectiveScope === 'vocab' || effectiveScope === 'grammar')) {
          html += `
            <div class="search-deinflect-banner" data-mazii-query="${escapeHtml(topD.root)}">
              <span class="search-deinflect-badge">Khử chia thể AI</span>
              <span class="search-deinflect-text">
                <strong lang="ja">${escapeHtml(effectiveQuery)}</strong> ➔ Gốc từ điển: <strong class="search-deinflect-root" lang="ja">${escapeHtml(topD.root)}</strong>
                <small>(${escapeHtml(topD.formLabel)})</small>
              </span>
            </div>
          `;
        }

        if (effectiveScope === 'all' || effectiveScope === 'vocab' || effectiveScope === 'kanji') {
          if (showHeroCard) {
            const initialHeroTerm = (heroDecision.mode === 'phrasebook' && heroDecision.phraseHit && heroDecision.phraseHit.targetLang === 'ja')
              ? heroDecision.phraseHit.translated
              : effectiveQuery;
            html += `
              <div class="search-dict-card search-dict-card--hero" data-dict-word="${escapeHtml(effectiveQuery)}">
                <div class="search-hero-layout">
                  <div class="search-hero-left">
                    <span class="search-hero-pill">${heroDecision.mode === 'phrasebook' ? 'Chuẩn ngữ cảnh' : 'Dịch tự động'}</span>
                    <div class="search-dict-term search-dict-term--hero">${escapeHtml(initialHeroTerm)}</div>
                    <div class="search-dict-mean-row search-dict-auto-mean" data-query="${escapeHtml(effectiveQuery)}">
                      <span style="color:var(--text-muted);font-style:italic;">Đang dịch...</span>
                    </div>
                    <div class="search-hero-footer">
                      <button type="button" class="search-dict-open-btn search-dict-open-btn--hero" data-mazii-query="${escapeHtml(effectiveQuery)}" title="Xem chi tiết &amp; nét viết trong Từ điển">Mở từ điển đầy đủ →</button>
                    </div>
                  </div>
                  <div class="search-hero-right">
                    <button type="button" class="search-dict-audio-btn search-dict-audio-btn--hero" data-speak-word="" title="Phát âm" aria-label="Phát âm" style="display:none;">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            `;
          } else if (dictWords.length > 0 || dictKanjis.length > 0) {
            html += `
              <div class="search-section-divider">
                <div class="search-section-title">
                  <span class="search-section-icon">${APP_ICONS.book || '📖'}</span>
                  <span>Từ Điển Nhật - Việt</span>
                </div>
              </div>
            `;
          }

          if (dictWords.length > 0 || dictKanjis.length > 0) {
            dictWords.forEach(dw => {
              const primaryMean = (dw.means && dw.means[0] && dw.means[0].mean) || '';
              const kindTag = (dw.means && dw.means[0] && dw.means[0].kind && dw.means[0].kind !== 'Từ vựng') ? `[${dw.means[0].kind}] ` : '';
              const deinflectTag = dw.deinflectNote ? `<span class="search-deinflect-mini">${escapeHtml(dw.deinflectNote)}</span>` : '';
              html += `
                <div class="search-dict-card" data-dict-word="${escapeHtml(dw.word)}">
                  <div class="search-dict-main-row">
                    <div class="search-dict-term-wrap">
                      <span class="search-dict-term" lang="ja">${escapeHtml(dw.word)}</span>
                      ${dw.phonetic && dw.phonetic !== dw.word ? `<span class="search-dict-phonetic" lang="ja">${escapeHtml(dw.phonetic)}</span>` : ''}
                      ${dw.han ? `<span class="search-dict-han">[${escapeHtml(dw.han)}]</span>` : ''}
                      ${deinflectTag}
                    </div>
                    <div class="search-dict-actions">
                      <button type="button" class="search-dict-audio-btn" data-speak-word="${escapeHtml(dw.word)}" title="Phát âm tiếng Nhật" aria-label="Phát âm">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                      </button>
                      <button type="button" class="search-dict-open-btn" data-mazii-query="${escapeHtml(dw.word)}" title="Xem chi tiết &amp; nét viết trong Từ điển">Mở từ điển →</button>
                    </div>
                  </div>
                  ${primaryMean ? `<div class="search-dict-mean-row">${highlightMatchedSnippet(kindTag + primaryMean, effectiveQuery)}</div>` : ''}
                </div>
              `;
            });

            dictKanjis.forEach(dk => {
              html += `
                <div class="search-dict-card" data-dict-word="${escapeHtml(dk.kanji)}">
                  <div class="search-dict-main-row">
                    <div class="search-dict-term-wrap">
                      <span class="search-dict-term" lang="ja" style="color:var(--accent-primary);font-size:18px;">${escapeHtml(dk.kanji)}</span>
                      <span class="search-dict-han">Hán-Việt: ${escapeHtml(dk.mean || '')}</span>
                      ${dk.on ? `<span class="search-dict-phonetic" lang="ja">Âm đọc: ${escapeHtml(dk.on)}</span>` : ''}
                    </div>
                    <div class="search-dict-actions">
                      <button type="button" class="search-dict-audio-btn" data-speak-word="${escapeHtml(dk.kanji)}" title="Phát âm tiếng Nhật" aria-label="Phát âm">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                      </button>
                      <button type="button" class="search-dict-open-btn" data-mazii-query="${escapeHtml(dk.kanji)}" title="Xem cách viết Hán tự trong Từ điển">Nét viết →</button>
                    </div>
                  </div>
                </div>
              `;
            });
          }
        }

        if (lessonResults.length > 0) {
          html += `
            <div class="search-section-divider">
              <div class="search-section-title">
                <span>Kết Quả Giáo Trình (${lessonResults.length})</span>
              </div>
            </div>
            <div class="search-lesson-group">
          `;

          html += lessonResults.slice(0, 15).map((r, idx) => `
            <div class="search-result-item" data-index="${idx}" data-target="${escapeHtml(r.targetId)}" data-scenario="${escapeHtml(r.scenarioId || '')}" data-highlight="${encodeURIComponent(r.highlight || '')}">
              <div class="search-item-left">
                <div class="search-item-main">${highlightMatchedSnippet(r.title, effectiveQuery)}</div>
                <div class="search-item-sub">${highlightMatchedSnippet(r.sub, effectiveQuery)}</div>
              </div>
              <span class="search-badge">${escapeHtml(r.category)}</span>
            </div>
          `).join('');
          html += `</div>`;
        } else {
          html += `
            <div class="search-empty-sub">Không có mục giáo trình nào khớp với "${escapeHtml(val)}"</div>
          `;
        }

        list.innerHTML = html;

        if (showHeroCard && heroDecision.mode === 'phrasebook' && heroDecision.phraseHit) {
          const heroCard = list.querySelector('.search-dict-card--hero');
          const meanEl = heroCard ? heroCard.querySelector('.search-dict-auto-mean') : null;
          if (heroCard && meanEl) {
            renderAutoTranslationContent(heroCard, meanEl, heroDecision.phraseHit);
          }
        } else if (needAutoTranslate) {
          triggerSearchAutoTranslate(effectiveQuery, currentReqId);
        }
      }, 45);
    });

    input.addEventListener('keydown', (e) => {
      const items = list.querySelectorAll ? list.querySelectorAll('.search-result-item, .search-dict-card') : [];
      if (!dropdown.classList.contains('active') || items.length === 0) {
        if (e.key === 'Enter') {
          const rawVal = input.value.trim();
          if (rawVal) {
            e.preventDefault();
            dropdown.classList.remove('active');
            if (container) container.classList.remove('mobile-active');
            if (typeof openMaziiWithQuery === 'function') {
              openMaziiWithQuery(rawVal);
            }
          }
        }
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % items.length;
        updateSelectedIndex(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + items.length) % items.length;
        updateSelectedIndex(items);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < items.length) {
          items[selectedIndex].click();
        } else {
          const rawVal = input.value.trim();
          if (rawVal) {
            dropdown.classList.remove('active');
            if (container) container.classList.remove('mobile-active');
            if (typeof openMaziiWithQuery === 'function') {
              openMaziiWithQuery(rawVal);
            }
          }
        }
      }
    });
  }

  if (document && document.addEventListener) {
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        if (input.focus) input.focus();
        if (input.select) input.select();
      }
      if (e.key === 'Escape') {
        stopHeaderVoiceSearch();
        dropdown.classList.remove('active');
        if (container) container.classList.remove('mobile-active');
      }
    });

    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && !e.target.closest('.header-search-container')) {
        stopHeaderVoiceSearch();
        dropdown.classList.remove('active');
        if (container && (!input.value.trim() || window.innerWidth > 768)) {
          container.classList.remove('mobile-active');
        }
      }
    });
  }

  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('hashchange', () => {
      stopHeaderVoiceSearch();
      dropdown.classList.remove('active');
      if (container) container.classList.remove('mobile-active');
    });
  }
}

window.handleSearchClick = function(targetId, highlightText = '', options = {}) {
  const dropdown = document.getElementById('search-dropdown');
  const input = document.getElementById('quick-search-input');
  const container = document.getElementById('header-search-container');
  const clearBtn = document.getElementById('search-clear-btn');
  if (dropdown) dropdown.classList.remove('active');
  if (container) container.classList.remove('mobile-active');
  if (clearBtn) clearBtn.style.display = 'none';
  if (input) {
    input.value = '';
    if (input.blur) input.blur();
  }

  const targetScenarioId = options && options.scenarioId ? String(options.scenarioId) : '';
  if (targetScenarioId && typeof KaiwaEngine !== 'undefined' && KaiwaEngine.state) {
    if (!KaiwaEngine.state.activeScenarioByLesson) KaiwaEngine.state.activeScenarioByLesson = {};
    KaiwaEngine.state.activeScenarioByLesson[targetId] = targetScenarioId;
  }

  switchModule(targetId);

  if (targetScenarioId) {
    ensureKaiwaCompanionLoaded(targetId).then(() => {
      if (currentActiveId === targetId && typeof KaiwaEngine !== 'undefined' && typeof KaiwaEngine.setScenario === 'function') {
        KaiwaEngine.setScenario(targetScenarioId);
      }
    });
  }

  if (highlightText && highlightText.trim().length > 1) {
    const rawTarget = highlightText.trim().toLowerCase();
    let attempts = 0;
    const locateAndReveal = () => {
      const mainContainer = document.getElementById('main-content');
      if (!mainContainer || !mainContainer.querySelectorAll) return;
      const missingCompanion = Boolean(
        targetScenarioId &&
        (!_rootScope.KAIWA_MONDAI_DATA || !_rootScope.KAIWA_MONDAI_DATA[targetId])
      );
      if (((mainContainer.querySelector && mainContainer.querySelector('.module-lazy-loader')) || missingCompanion) && attempts < 25) {
        attempts++;
        setTimeout(locateAndReveal, 100);
        return;
      }

      if (typeof cancelScrollRestoration === 'function') cancelScrollRestoration();
      if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.clearScrollRestoreTimers === 'function') {
        NavigationEngine.clearScrollRestoreTimers();
      }

      let foundEl = null;
      const formulaEls = mainContainer.querySelectorAll('.grammar-formula');
      for (const fEl of formulaEls) {
        const txt = (fEl.textContent || '').trim().toLowerCase();
        if (txt && (txt === rawTarget || txt.includes(rawTarget))) {
          foundEl = (fEl.closest && fEl.closest('.grammar-item-card')) || fEl;
          break;
        }
      }

      if (!foundEl) {
        const candidates = mainContainer.querySelectorAll('tr, .grammar-item-card, .radical-card, .kanji-study-card, .quiz-card, .example-card, .dokkai-passage-sticky-card, details.ms-topic-card, .kaiwa-line-card');
        for (const el of candidates) {
          const rawAttr = (el.getAttribute && el.getAttribute('data-raw-jp') || '').toLowerCase();
          if (rawAttr && rawAttr.includes(rawTarget)) {
            foundEl = el;
            break;
          }
          const cloneTxt = (el.innerHTML
            ? el.innerHTML.replace(/<rt>[\s\S]*?<\/rt>/g, '').replace(/<[^>]+>/g, '')
            : (el.textContent || '')).toLowerCase();
          if (cloneTxt.includes(rawTarget)) {
            foundEl = el;
            break;
          }
        }
      }

      if (foundEl) {
        if (foundEl.tagName === 'DETAILS') {
          foundEl.open = true;
        } else if (foundEl.closest) {
          const parentDetails = foundEl.closest('details.ms-topic-card');
          if (parentDetails) parentDetails.open = true;
        }
        const parentGrammar = (foundEl.classList && foundEl.classList.contains('grammar-item-card'))
          ? foundEl
          : (foundEl.closest ? foundEl.closest('.grammar-item-card') : null);
        if (parentGrammar && parentGrammar.classList && parentGrammar.classList.contains('is-collapsed')) {
          parentGrammar.classList.remove('is-collapsed');
          parentGrammar.classList.add('is-open');
          const bar = parentGrammar.querySelector ? parentGrammar.querySelector('.grammar-formula-bar') : null;
          if (bar && bar.setAttribute) bar.setAttribute('aria-expanded', 'true');
        }
        if (foundEl.scrollIntoView) {
          foundEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
          setTimeout(() => {
            if (foundEl && foundEl.isConnected !== false && foundEl.scrollIntoView) {
              foundEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }
          }, 320);
        }
        foundEl.classList.add('search-highlight-target');
        setTimeout(() => {
          foundEl.classList.remove('search-highlight-target');
        }, 3200);
      }
    };
    setTimeout(locateAndReveal, 120);
  }
};

let lastMobileNavInteraction = 0;
let mobileNavNavigationToken = 0;

function setMobileNavVisualIndex(idx) {
  const nav = document.getElementById('mobile-bottom-nav');
  if (!nav || idx < 0 || idx > 4) return;
  nav.setAttribute('data-active-index', String(idx));
  if (nav.style && nav.style.setProperty) nav.style.setProperty('--slider-index', idx);
  const items = nav.querySelectorAll ? nav.querySelectorAll('.mobile-nav-item') : [];
  if (items && items.forEach) items.forEach((btn, i) => btn.classList.toggle('active', i === idx));
}

function syncMobileBottomNav(activeId) {
  const id = String(activeId || currentActiveId || 'bai-1');
  const num = extractLessonNumber(id) || lastLessonNumber || 1;
  const pluginMobileNav = (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.getRegisteredMobileNavInfo === 'function')
    ? NavigationEngine.getRegisteredMobileNavInfo(id, num)
    : null;
  const isExamRunner = id.startsWith('exam-') || id.startsWith('de-thi') || id === 'exam/runner'
    || Boolean(pluginMobileNav && pluginMobileNav.hideBottomNav);
  const nav = document.getElementById('mobile-bottom-nav');

  if (typeof document !== 'undefined' && document.body && document.body.classList) {
    document.body.classList.toggle('exam-mode-active', isExamRunner);
  }

  if (isExamRunner) {
    if (nav && nav.style) nav.style.display = 'none';
    return;
  } else {
    if (nav && nav.style && nav.style.display === 'none') {
      nav.style.display = '';
    }
  }

  const lessonLabel = document.getElementById('mnav-label-lesson');
  const kanjiLabel = document.getElementById('mnav-label-kanji');
  const quizLabel = document.getElementById('mnav-label-quiz');
  const dokkaiLabel = document.getElementById('mnav-label-dokkai');
  const examLabel = document.getElementById('mnav-label-exam');
  const radicalsLabel = document.getElementById('mnav-label-radicals');
  if (lessonLabel) lessonLabel.textContent = `Bài ${num}`;
  if (kanjiLabel) kanjiLabel.textContent = `Kanji ${num}`;
  if (quizLabel) quizLabel.textContent = `Đề ${num}`;
  if (dokkaiLabel) dokkaiLabel.textContent = `Đọc ${num}`;
  if (examLabel) examLabel.textContent = `Thi JLPT`;
  if (radicalsLabel) radicalsLabel.textContent = `Bộ Thủ`;

  let activeIndex = 0;
  if (pluginMobileNav && Number.isInteger(pluginMobileNav.activeIndex)) {
    activeIndex = pluginMobileNav.activeIndex;
  } else if (id.startsWith('kanji-')) activeIndex = 1;
  else if (/^g?quiz-/.test(id)) activeIndex = 2;
  else if (id.startsWith('dokkai-')) activeIndex = 3;
  else if (id === 'exam' || id.startsWith('exam-') || id.startsWith('de-thi') || id.startsWith('radicals-')) activeIndex = 4;

  setMobileNavVisualIndex(activeIndex);
}

function initMobileBottomNavSliderTouch() {
  const nav = document.getElementById('mobile-bottom-nav');
  if (!nav || !nav.addEventListener) return;

  const navTypes = ['lesson', 'kanji', 'quiz', 'dokkai', 'exam'];
  let hasSwiped = false;
  let lastHoveredIndex = -1;
  let touchStartX = 0;
  let touchNavRect = null;

  const getIndexFromTouch = (touch) => {
    if (!touch) return -1;
    const rect = touchNavRect;
    if (!rect || rect.width <= 0) return -1;
    const relativeX = touch.clientX - rect.left;
    if (relativeX < 0 || relativeX > rect.width) return -1;
    const tabWidth = rect.width / 5;
    const idx = Math.floor(relativeX / tabWidth);
    return Math.max(0, Math.min(4, idx));
  };

  nav.addEventListener('touchstart', (e) => {
    if (!e.touches || e.touches.length !== 1) return;
    lastMobileNavInteraction = Date.now();
    touchNavRect = nav.getBoundingClientRect();
    touchStartX = e.touches[0].clientX;
    lastHoveredIndex = getIndexFromTouch(e.touches[0]);
    hasSwiped = false;
  }, { passive: true });

  nav.addEventListener('touchmove', (e) => {
    if (lastHoveredIndex < 0 || !e.touches || e.touches.length !== 1) return;
    lastMobileNavInteraction = Date.now();
    const touch = e.touches[0];
    const idx = getIndexFromTouch(touch);
    const movedEnough = Math.abs(touch.clientX - touchStartX) >= 4 || (idx >= 0 && idx !== lastHoveredIndex);
    if (movedEnough && touchNavRect && touchNavRect.width > 0) {
      const relativeX = touch.clientX - touchNavRect.left;
      const tabWidth = touchNavRect.width / 5;
      const continuousIdx = Math.max(0, Math.min(4, (relativeX / tabWidth) - 0.5));
      if (nav.classList) nav.classList.add('is-scrubbing');
      if (nav.style && nav.style.setProperty) {
        nav.style.setProperty('--slider-index', continuousIdx.toFixed(3));
      }
      hasSwiped = true;
    }
    if (idx >= 0 && idx !== lastHoveredIndex) {
      hasSwiped = true;
      lastHoveredIndex = idx;
      if (nav.setAttribute) nav.setAttribute('data-active-index', String(idx));
      const items = nav.querySelectorAll ? nav.querySelectorAll('.mobile-nav-item') : [];
      if (items && items.forEach) items.forEach((btn, i) => btn.classList.toggle('active', i === idx));
      if (typeof triggerHaptic === 'function') triggerHaptic(8);
    }
  }, { passive: true });

  nav.addEventListener('touchend', (e) => {
    if (lastHoveredIndex < 0 || (e.touches && e.touches.length > 0)) return;
    if (nav.classList) nav.classList.remove('is-scrubbing');
    touchNavRect = null;
    if (hasSwiped) {
      setMobileNavVisualIndex(lastHoveredIndex);
      const targetType = navTypes[lastHoveredIndex];
      e.preventDefault();
      if (typeof handleMobileBottomNav === 'function') {
        handleMobileBottomNav(targetType);
      }
    }
    lastHoveredIndex = -1;
    if (typeof triggerHaptic === 'function') triggerHaptic(14);
  }, { passive: false });

  nav.addEventListener('touchcancel', () => {
    if (nav.classList) nav.classList.remove('is-scrubbing');
    touchNavRect = null;
    lastHoveredIndex = -1;
    if (hasSwiped) syncMobileBottomNav();
  }, { passive: true });
}

window.handleMobileBottomNav = function(targetType) {
  const num = lastLessonNumber || 1;
  if (targetType === 'menu') {
    const menuBtn = document.getElementById('menu-toggle-btn');
    if (menuBtn && menuBtn.click) menuBtn.click();
    return;
  }
  let targetId = null;
  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.resolveModuleDescriptor === 'function') {
    const activeDesc = NavigationEngine.resolveModuleDescriptor(currentActiveId);
    if (activeDesc && activeDesc.mobileNav && typeof activeDesc.mobileNav.resolveTarget === 'function') {
      try {
        const customTarget = activeDesc.mobileNav.resolveTarget(targetType, num, currentActiveId);
        if (typeof customTarget === 'string' && customTarget.trim()) targetId = customTarget.trim();
      } catch (_err) {}
    }
  }
  if (!targetId) {
    if (targetType === 'lesson') {
      targetId = `bai-${num}`;
    } else if (targetType === 'kanji') {
      targetId = `kanji-${num}`;
    } else if (targetType === 'quiz') {
      targetId = `quiz-${num}`;
    } else if (targetType === 'dokkai') {
      targetId = `dokkai-${num}`;
    } else if (targetType === 'radicals') {
      targetId = lastRadicalId || 'radicals-1';
    } else if (targetType === 'exam') {
      targetId = 'exam';
    } else if (typeof targetType === 'string' && typeof NavigationEngine !== 'undefined' && NavigationEngine.resolveModuleDescriptor(targetType)) {
      targetId = targetType;
    }
  }
  if (!targetId) return;

  lastMobileNavInteraction = Date.now();
  ++moduleNavigationToken;
  syncMobileBottomNav(targetId);
  closeMobileSidebar();
  const navigationToken = ++mobileNavNavigationToken;
  const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    switchModule(targetId);
    return;
  }

  // Let the tab indicator paint before rendering the next module.
  safeRAF(() => safeRAF(() => {
    if (navigationToken === mobileNavNavigationToken) switchModule(targetId);
  }));
};



const STORAGE_SCROLL_POSITIONS_KEY = 'minna_module_scroll_pos';
const moduleScrollPositions = {};
let isRestoringScroll = false;
let scrollRestoreRafId = null;
let scrollRestoreTimeouts = [];
let scrollRestoreOriginalBehavior = null;

function initModuleScrollPositions() {
  try {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem) {
      const raw = sessionStorage.getItem(STORAGE_SCROLL_POSITIONS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          Object.assign(moduleScrollPositions, parsed);
        }
      }
    }
  } catch (e) {}
}

let persistScrollDebounce = null;
function persistScrollPositions() {
  if (persistScrollDebounce) clearTimeout(persistScrollDebounce);
  persistScrollDebounce = setTimeout(() => {
    try {
      if (typeof sessionStorage !== 'undefined' && sessionStorage.setItem) {
        sessionStorage.setItem(STORAGE_SCROLL_POSITIONS_KEY, JSON.stringify(moduleScrollPositions));
      }
    } catch (e) {}
  }, 200);
}

function saveModuleScroll(moduleId, scrollY) {
  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.saveModuleScroll === 'function') {
    NavigationEngine.saveModuleScroll(moduleId, scrollY);
  }
  if (!moduleId) return;
  const val = Math.max(0, Math.round(scrollY || 0));
  moduleScrollPositions[moduleId] = val;
  persistScrollPositions();
}

function getModuleScroll(moduleId) {
  if (typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.getModuleScroll === 'function') {
    const val = NavigationEngine.getModuleScroll(moduleId);
    if (typeof val === 'number' && val > 0) return val;
  }
  if (!moduleId) return 0;
  if (typeof moduleScrollPositions[moduleId] === 'number') {
    return moduleScrollPositions[moduleId];
  }
  return 0;
}

function cancelScrollRestoration() {
  if (scrollRestoreRafId) {
    if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(scrollRestoreRafId);
    scrollRestoreRafId = null;
  }
  if (Array.isArray(scrollRestoreTimeouts)) {
    scrollRestoreTimeouts.forEach(t => clearTimeout(t));
  }
  scrollRestoreTimeouts = [];
  if (scrollRestoreOriginalBehavior !== null) {
    const main = document.getElementById('main-content');
    if (main && main.style) main.style.scrollBehavior = scrollRestoreOriginalBehavior;
    scrollRestoreOriginalBehavior = null;
  }
  isRestoringScroll = false;
}

function restoreScrollPosition(targetScroll) {
  const scrollVal = Math.max(0, Math.round(targetScroll || 0));
  cancelScrollRestoration();

  isRestoringScroll = true;

  const scrollContainer = document.getElementById('main-content');
  if (scrollContainer && scrollContainer.style) {
    if (scrollRestoreOriginalBehavior === null) {
      scrollRestoreOriginalBehavior = scrollContainer.style.scrollBehavior;
    }
    scrollContainer.style.scrollBehavior = 'auto';
  }

  const applyPos = () => {
    const main = scrollContainer;
    if (main) {
      main.scrollTop = scrollVal;
      if (typeof main.scrollTo === 'function') {
        try { main.scrollTo({ top: scrollVal, behavior: 'instant' }); } catch (e) { main.scrollTop = scrollVal; }
      }
    }
    if (typeof window !== 'undefined' && window.scrollTo) {
      try {
        window.scrollTo({ top: scrollVal, behavior: 'instant' });
      } catch (e) {
        window.scrollTo(0, scrollVal);
      }
    }
  };

  applyPos();

  if (typeof requestAnimationFrame === 'function') {
    scrollRestoreRafId = requestAnimationFrame(() => {
      applyPos();
      scrollRestoreRafId = null;
    });
  }

  const t1 = setTimeout(() => { applyPos(); }, 40);
  const t2 = setTimeout(() => { applyPos(); }, 120);
  const t3 = setTimeout(() => {
    applyPos();
    if (scrollContainer && scrollContainer.style && scrollRestoreOriginalBehavior !== null) {
      scrollContainer.style.scrollBehavior = scrollRestoreOriginalBehavior;
      scrollRestoreOriginalBehavior = null;
    }
    isRestoringScroll = false;
  }, 260);

  scrollRestoreTimeouts.push(t1, t2, t3);
}

function syncSidebarActiveItem(targetId) {
  if (typeof document === 'undefined') return null;
  const resolvedId = (targetId === 'reference-hub' || targetId === 'master-hub') ? 'ref-kana' : String(targetId).replace(/^gquiz-/, 'quiz-');
  let targetBtn = null;
  if (typeof document.querySelector === 'function' && typeof document.querySelectorAll === 'function') {
    document.querySelectorAll('.menu-item-btn.active').forEach(b => {
      const bid = b.getAttribute('data-id');
      if (bid !== resolvedId) b.classList.remove('active');
    });
    const safeId = String(resolvedId || '').replace(/["\\]/g, '\\$&');
    targetBtn = document.querySelector(`.menu-item-btn[data-id="${safeId}"]`);
    if (targetBtn && targetBtn.classList) {
      targetBtn.classList.add('active');
    }
    return targetBtn;
  }
  if (document.querySelectorAll) {
    document.querySelectorAll('.menu-item-btn').forEach(b => {
      const bid = b.getAttribute('data-id');
      const isTarget = (bid === targetId) ||
        ((targetId === 'reference-hub' || targetId === 'master-hub') && bid === 'ref-kana');
      b.classList.toggle('active', isTarget);
      if (isTarget) targetBtn = b;
    });
  }
  return targetBtn;
}

function switchModule(targetId, updateHash = true) {
  if (!targetId) return;
  cancelAllViewRendererTimers();
  ++mobileNavNavigationToken;
  const navigationToken = ++moduleNavigationToken;
  pendingModuleId = targetId;

  if (currentActiveId && currentActiveId !== targetId) {
    // Both the set tabs and browser history can switch between the two timers.
    if (/^g?quiz-\d+$/.test(targetId) && targetId.replace(/^g/, '') === currentActiveId.replace(/^g/, '')) {
      pauseOutgoingQuiz();
    }
    const mainContent = document.getElementById('main-content');
    const curScroll = mainContent ? mainContent.scrollTop : (window.scrollY || (document.documentElement && document.documentElement.scrollTop) || 0);
    saveModuleScroll(currentActiveId, curScroll);
    if (_cleanedActiveRouteId !== currentActiveId && typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.runRegisteredCleanups === 'function') {
      NavigationEngine.runRegisteredCleanups(targetId, currentActiveId, _rootScope);
      _cleanedActiveRouteId = currentActiveId;
    }
  }

  if (quizTimerInterval) {
    clearInterval(quizTimerInterval);
    quizTimerInterval = null;
  }
  if (typeof removeQuizMiniTimerWidget === 'function') {
    removeQuizMiniTimerWidget();
  }
  const topActions = document.getElementById('quizTopBarActions');
  if (topActions) topActions.style.display = 'none';

  if (window.ExamEngine && window.ExamEngine.state && window.ExamEngine.state.activeExamCode) {
    const activeExam = window.ExamEngine.state.activeExamCode;
    const isSubmitted = window.ExamEngine.state.submittedExams && window.ExamEngine.state.submittedExams[activeExam];
    const cleanTarget = String(targetId).toLowerCase().replace(/^exam-/, '').replace(/^de-thi-/, '');
    const isSameExam = cleanTarget === activeExam.toLowerCase();
    if (!isSubmitted && !isSameExam) {
      if (typeof window.ExamEngine.autoSubmitOnExit === 'function') {
        window.ExamEngine.autoSubmitOnExit(activeExam, 'user_exit_internal_nav');
      }
    }
  }

  const isExamRunnerTarget = (String(targetId).startsWith('exam-') || String(targetId).startsWith('de-thi-') || String(targetId).includes('/'));
  if (!isExamRunnerTarget) {
    if (window.ExamEngine && typeof window.ExamEngine.cleanup === 'function') {
      window.ExamEngine.cleanup();
    }
  }

  if (typeof stopMaziiVoiceSearch === 'function' && targetId !== 'mazii-dict') {
    stopMaziiVoiceSearch(true);
  }

  if (updateHash && typeof window !== 'undefined' && window.location && window.location.hash.replace('#', '') !== targetId) {
    window.location.hash = targetId;
  }
  safeSetStorage(STORAGE_LAST_ACTIVE_KEY, targetId);

  closeMobileSidebar();

  const targetBtn = syncSidebarActiveItem(targetId);

  if (targetBtn && targetBtn.closest) {
    const parentGroup = targetBtn.closest('.accordion-group');
    if (parentGroup && parentGroup.classList.contains('open')) {
      safeRAF(() => {
        if (targetBtn.scrollIntoView) {
          targetBtn.scrollIntoView({ block: 'nearest', behavior: 'auto' });
        }
      });
    }
  }

  if (!isModuleDataReady(targetId)) {
    renderLazyLoader(targetId);
    return ensureModuleDataLoaded(targetId).then(() => {
      if (navigationToken !== moduleNavigationToken) return;
      renderContent(targetId, { skipLoadRetry: true });
      updateHeaderProgress();
    }).catch(err => {
      if (navigationToken !== moduleNavigationToken) return;
      console.warn('[LazyLoader] Lỗi chuyển module:', targetId, err);
      renderContent(targetId, { skipLoadRetry: true });
    });
  }

  renderContent(targetId);
}
if (typeof window !== 'undefined') window.switchModule = switchModule;
if (_rootScope && typeof _rootScope === 'object') _rootScope.switchModule = switchModule;

window.syncActiveModuleRoute = function(targetId) {
  if (!targetId) return;
  currentActiveId = targetId;
  if (_rootScope && typeof _rootScope === 'object') _rootScope.currentActiveId = currentActiveId;
  pendingModuleId = targetId;
  lastAnimatedRouteId = targetId;
  safeSetStorage(STORAGE_LAST_ACTIVE_KEY, targetId);

  if (typeof window !== 'undefined' && window.location && window.location.hash.replace('#', '') !== targetId) {
    if (window.history && typeof window.history.replaceState === 'function') {
      try {
        window.history.replaceState(window.history.state, '', `#${targetId}`);
      } catch (_err) {
        window.location.hash = targetId;
      }
    } else {
      window.location.hash = targetId;
    }
  }

  syncSidebarActiveItem(targetId);
};

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  const handleExamBrowserNav = (newHash) => {
    if (window.ExamEngine && window.ExamEngine.state && window.ExamEngine.state.activeExamCode) {
      const activeExam = window.ExamEngine.state.activeExamCode;
      const isSubmitted = window.ExamEngine.state.submittedExams && window.ExamEngine.state.submittedExams[activeExam];
      const cleanTarget = String(newHash || '').toLowerCase().replace(/^exam-/, '').replace(/^de-thi-/, '');
      const isSameExam = cleanTarget === activeExam.toLowerCase();
      if (!isSubmitted && !isSameExam) {
        if (typeof window.ExamEngine.autoSubmitOnExit === 'function') {
          window.ExamEngine.autoSubmitOnExit(activeExam, 'browser_nav_back_forward');
        }
      }
    }
  };

  window.addEventListener('hashchange', () => {
    const newHash = (window.location && window.location.hash ? window.location.hash : '').replace('#', '');
    handleExamBrowserNav(newHash);
    if (newHash && newHash !== currentActiveId && newHash !== pendingModuleId) {
      switchModule(newHash, false);
    }
  });

  window.addEventListener('popstate', () => {
    const newHash = (window.location && window.location.hash ? window.location.hash : '').replace('#', '');
    handleExamBrowserNav(newHash);
  });
}


function applyTheme(themeName, persist = true) {
  if (document.documentElement && document.documentElement.classList) {
    document.documentElement.classList.add('theme-switching');
    document.documentElement.setAttribute('data-theme', themeName);
  }
  if (persist) safeSetStorage('minna_theme', themeName);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', themeName === 'dark' ? '#070b14' : '#faf8f5');
  }

  const label = document.getElementById('theme-label-text');
  if (label) {
    label.textContent = themeName === 'dark' ? 'Giao diện: Tối (Đêm)' : 'Giao diện: Sáng (Ngày)';
  }

  const sLightBtn = document.getElementById('msheet-theme-light');
  const sDarkBtn = document.getElementById('msheet-theme-dark');
  if (sLightBtn && sDarkBtn) {
    sLightBtn.classList.toggle('active', themeName !== 'dark');
    sDarkBtn.classList.toggle('active', themeName === 'dark');
  }

  safeRAF(() => {
    safeRAF(() => {
      if (document.documentElement && document.documentElement.classList) {
        document.documentElement.classList.remove('theme-switching');
      }
    });
  });
}

function initThemeToggle() {
  const saved = safeGetStorage('minna_theme', 'light') || 'light';
  applyTheme(saved, false);

  const btn = document.getElementById('theme-toggle-btn');
  if (btn && btn.addEventListener) {
    btn.addEventListener('click', (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      const nxt = cur === 'dark' ? 'light' : 'dark';
      applyTheme(nxt);
      showToast(nxt === 'dark' ? 'Đã chuyển sang Giao diện Tối' : 'Đã chuyển sang Giao diện Sáng');
    });
  }
}


function toggleTheme() {
  const cur = (document.documentElement && document.documentElement.getAttribute('data-theme')) || 'light';
  const nxt = cur === 'dark' ? 'light' : 'dark';
  applyTheme(nxt);
  if (typeof showToast === 'function') {
    showToast(nxt === 'dark' ? 'Đã chuyển sang Giao diện Tối' : 'Đã chuyển sang Giao diện Sáng');
  }
}

function toggleFurigana() {
  const isCurrentlyHidden = document.body && document.body.classList.contains('hide-furigana');
  const willHide = !isCurrentlyHidden;
  if (document.body && document.body.classList) {
    document.body.classList.toggle('hide-furigana', willHide);
  }
  safeSetStorage(STORAGE_FURIGANA_KEY, willHide ? 'false' : 'true');
  if (typeof showToast === 'function') {
    showToast(willHide ? "Đã ẩn Furigana (Chạm/rê chuột lên Kanji để xem)" : "Đã bật hiển thị Furigana");
  }
  if (window.ExamEngine && typeof window.ExamEngine.syncFuriganaState === 'function') {
    window.ExamEngine.syncFuriganaState();
  }
}

function initFullscreenToggle() {
  const btn = document.getElementById('btn-toggle-fullscreen');
  if (!btn || !btn.addEventListener) return;

  const toggleFocusAndFullscreen = () => {
    triggerHaptic(15);
    const isFocus = document.body.classList.toggle('focus-mode');

    if (isFocus) {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
      showToast('Đã bật chế độ Toàn màn hình / Tập trung');
    } else {
      if (document.exitFullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      showToast('Đã thoát chế độ Toàn màn hình');
    }

    const label = btn.querySelector('.sidebar-action-label');
    if (label) {
      label.textContent = isFocus ? 'Thoát toàn màn hình' : 'Toàn màn hình / Focus';
    }
  };

  btn.addEventListener('click', toggleFocusAndFullscreen);

  if (document && document.addEventListener) {
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && document.body.classList.contains('focus-mode')) {
        document.body.classList.remove('focus-mode');
        const label = btn.querySelector('.sidebar-action-label');
        if (label) label.textContent = 'Toàn màn hình / Focus';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('focus-mode')) {
        document.body.classList.remove('focus-mode');
        const label = btn.querySelector('.sidebar-action-label');
        if (label) label.textContent = 'Toàn màn hình / Focus';
      }
    });
  }
}

function initResetProgress() {
  const btn = document.getElementById('btn-reset-progress');
  if (!btn || !btn.addEventListener) return;

  btn.addEventListener('click', () => {
    showAppConfirm(
      'Đặt lại toàn bộ tiến độ?',
      'Bạn có chắc chắn muốn xóa toàn bộ tiến độ học tập, bài tập và bài đọc hiểu đã lưu không?\nThao tác này không thể hoàn tác.',
      () => {
        safeRemoveStorage(STORAGE_COMPLETED_KEY);
        safeRemoveStorage(STORAGE_PRACTICE_KEY);
        safeRemoveStorage('minna_grammar_practice_answers');
        safeRemoveStorage(STORAGE_DOKKAI_KEY);

        try {
          if (typeof localStorage !== 'undefined') {
            Object.keys(localStorage).forEach(key => {
              if ((key.startsWith('minna_') || key.startsWith('jlpt_') || key.startsWith('dokkai_')) && key !== 'minna_theme') {
                safeRemoveStorage(key);
              }
            });
          }
        } catch (e) {}

        for (const k in moduleScrollPositions) delete moduleScrollPositions[k];
        try {
          if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(STORAGE_SCROLL_POSITIONS_KEY);
        } catch (e) {}

        renderSidebar();
        updateHeaderProgress();
        renderContent(currentActiveId);
        showToast("Đã đặt lại toàn bộ tiến độ thành công!");
      }
    );
  });
}

function usesDrawerNavigation() {
  return window.innerWidth <= 768 || document.documentElement.getAttribute('data-device') === 'mobile';
}

function updateMenuButtonState() {
  const btn = document.getElementById('menu-toggle-btn');
  const sidebar = document.getElementById('sidebar');
  if (!btn || !sidebar) return;

  const isMobile = usesDrawerNavigation();
  if (isMobile) {
    const isMobileOpen = sidebar.classList.contains('mobile-open');
    btn.classList.toggle('is-mobile-open', isMobileOpen);
    btn.classList.remove('is-collapsed');
    btn.setAttribute('aria-expanded', isMobileOpen ? 'true' : 'false');
    btn.setAttribute('title', isMobileOpen ? 'Đóng menu bài học' : 'Mở menu bài học');
  } else {
    const isCollapsed = sidebar.classList.contains('collapsed');
    btn.classList.toggle('is-collapsed', isCollapsed);
    btn.classList.remove('is-mobile-open');
    btn.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
    btn.setAttribute('title', isCollapsed ? 'Mở menu bài học (Ctrl + B)' : 'Thu gọn menu bài học (Ctrl + B)');
  }
}

function initMenuToggle() {
  const btn = document.getElementById('menu-toggle-btn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (!btn || !sidebar) return;

  sidebar.classList.toggle('collapsed', safeGetStorage('minna_sidebar_collapsed') === 'true');
  updateMenuButtonState();

  const toggleMenu = () => {
    const currentIsMobile = usesDrawerNavigation();
    if (currentIsMobile) {
      sidebar.classList.remove('is-dragging');
      if (sidebar.style) {
        if (sidebar.style.removeProperty) sidebar.style.removeProperty('transform');
        else sidebar.style.transform = '';
      }
      if (overlay) {
        overlay.classList.remove('is-dragging');
        if (overlay.style) {
          if (overlay.style.removeProperty) overlay.style.removeProperty('opacity');
          else overlay.style.opacity = '';
        }
      }
      const isOpen = sidebar.classList.toggle('mobile-open');
      if (overlay) overlay.classList.toggle('active', isOpen);
      if (document.body && document.body.classList) {
        document.body.classList.toggle('sidebar-open-lock', isOpen);
      }
      if (isOpen) {
        const sidebarMenu = document.getElementById('sidebar-menu');
        if (sidebarMenu) sidebarMenu.scrollTop = 0;
      }
    } else {
      const isCollapsed = sidebar.classList.toggle('collapsed');
      safeSetStorage('minna_sidebar_collapsed', isCollapsed ? 'true' : 'false');
    }
    updateMenuButtonState();
  };

  if (btn.addEventListener) {
    btn.addEventListener('click', toggleMenu);
  }

  const closeSidebarBtn = document.getElementById('close-sidebar-btn');
  if (closeSidebarBtn && closeSidebarBtn.addEventListener) {
    closeSidebarBtn.addEventListener('click', (e) => {
      if (e && e.preventDefault) e.preventDefault();
      closeMobileSidebar();
    });
    closeSidebarBtn.addEventListener('touchstart', (e) => {
      if (e && e.preventDefault) e.preventDefault();
      closeMobileSidebar();
    }, { passive: false });
  }

  if (overlay && overlay.addEventListener) {
    const handleOverlayDismiss = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      closeMobileSidebar();
    };
    overlay.addEventListener('click', handleOverlayDismiss);
    overlay.addEventListener('touchstart', handleOverlayDismiss, { passive: false });
    overlay.addEventListener('touchend', handleOverlayDismiss, { passive: false });
  }

  if (document && document.addEventListener) {
    document.addEventListener('click', (e) => {
      const sb = document.getElementById('sidebar');
      const mBtn = document.getElementById('menu-toggle-btn');
      if (!sb || !sb.classList.contains('mobile-open')) return;
      if (!sb.contains(e.target) && (!mBtn || !mBtn.contains(e.target))) {
        closeMobileSidebar();
      }
    }, true);

    document.addEventListener('touchend', (e) => {
      const sb = document.getElementById('sidebar');
      const mBtn = document.getElementById('menu-toggle-btn');
      if (!sb || !sb.classList.contains('mobile-open')) return;
      if (!sb.contains(e.target) && (!mBtn || !mBtn.contains(e.target))) {
        closeMobileSidebar();
      }
    }, { capture: true, passive: true });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'b' || e.key === 'B')) {
        e.preventDefault();
        toggleMenu();
      } else if (e.key === 'Escape') {
        if (sidebar.classList.contains('mobile-open')) {
          closeMobileSidebar();
        }
      }
    });
  }

  ['btn-reset-progress', 'voice-settings-btn', 'btn-toggle-fullscreen', 'btn-device-settings'].forEach(actionId => {
    const actionEl = document.getElementById(actionId);
    if (actionEl && actionEl.addEventListener) {
      actionEl.addEventListener('click', () => {
        if (sidebar.classList.contains('mobile-open')) {
          closeMobileSidebar();
        }
      });
    }
  });

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (resizeTimer) cancelAnimationFrame(resizeTimer);
      resizeTimer = safeRAF(() => {
        updateMenuButtonState();
        if (!usesDrawerNavigation()) {
          if (overlay) overlay.classList.remove('active');
          sidebar.classList.remove('mobile-open');
          if (document.body && document.body.classList) {
            document.body.classList.remove('sidebar-open-lock');
          }
        }
      });
    }, { passive: true });
  }
}

function closeMobileSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar) {
    sidebar.classList.remove('is-dragging');
    if (sidebar.style) {
      if (sidebar.style.removeProperty) sidebar.style.removeProperty('transform');
      else sidebar.style.transform = '';
    }
    sidebar.classList.remove('mobile-open');
  }
  if (overlay) {
    overlay.classList.remove('is-dragging');
    if (overlay.style) {
      if (overlay.style.removeProperty) overlay.style.removeProperty('opacity');
      else overlay.style.opacity = '';
    }
    overlay.classList.remove('active');
  }
  if (document.body && document.body.classList) {
    document.body.classList.remove('sidebar-open-lock');
  }
  updateMenuButtonState();
}

function initIOSTouchGestures() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar && sidebar.addEventListener) {
    let sbStartX = 0;
    let sbStartY = 0;
    let sbStartTime = 0;
    let sbDragging = false;
    let sbAxisLocked = null;
    let sbLastDeltaX = 0;

    const onSbTouchStart = (e) => {
      if (!e.touches || e.touches.length !== 1 || !sidebar.classList.contains('mobile-open')) return;
      sbStartX = e.touches[0].clientX;
      sbStartY = e.touches[0].clientY;
      sbStartTime = Date.now();
      sbDragging = false;
      sbAxisLocked = null;
      sbLastDeltaX = 0;
    };

    const onSbTouchMove = (e) => {
      if (!e.touches || e.touches.length !== 1 || !sidebar.classList.contains('mobile-open')) return;
      const dx = e.touches[0].clientX - sbStartX;
      const dy = e.touches[0].clientY - sbStartY;
      if (!sbAxisLocked) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        sbAxisLocked = (dx < -6 && Math.abs(dx) > Math.abs(dy) * 1.15) ? 'x' : 'y';
      }
      if (sbAxisLocked !== 'x') return;
      sbDragging = true;
      sbLastDeltaX = Math.min(0, dx);
      sidebar.classList.add('is-dragging');
      if (overlay) overlay.classList.add('is-dragging');
      const sbWidth = sidebar.offsetWidth || 300;
      if (sidebar.style) {
        if (sidebar.style.setProperty) sidebar.style.setProperty('transform', `translate3d(${sbLastDeltaX}px, 0, 0)`, 'important');
        else sidebar.style.transform = `translate3d(${sbLastDeltaX}px, 0, 0)`;
      }
      if (overlay && overlay.style) {
        const ratio = Math.max(0, 1 + (sbLastDeltaX / sbWidth));
        if (overlay.style.setProperty) overlay.style.setProperty('opacity', ratio.toFixed(3), 'important');
        else overlay.style.opacity = ratio.toFixed(3);
      }
    };

    const onSbTouchEnd = () => {
      if (!sbDragging) return;
      sbDragging = false;
      const elapsed = Math.max(1, Date.now() - sbStartTime);
      const velocity = sbLastDeltaX / elapsed;
      sidebar.classList.remove('is-dragging');
      if (overlay) overlay.classList.remove('is-dragging');
      if (sbLastDeltaX < -72 || velocity < -0.35) {
        closeMobileSidebar();
      } else {
        if (sidebar.style) {
          if (sidebar.style.removeProperty) sidebar.style.removeProperty('transform');
          else sidebar.style.transform = '';
        }
        if (overlay && overlay.style) {
          if (overlay.style.removeProperty) overlay.style.removeProperty('opacity');
          else overlay.style.opacity = '';
        }
      }
    };

    sidebar.addEventListener('touchstart', onSbTouchStart, { passive: true });
    sidebar.addEventListener('touchmove', onSbTouchMove, { passive: true });
    sidebar.addEventListener('touchend', onSbTouchEnd, { passive: true });
    sidebar.addEventListener('touchcancel', onSbTouchEnd, { passive: true });
  }

  if (typeof document !== 'undefined' && document.querySelectorAll) {
    const modals = document.querySelectorAll('.voice-modal-backdrop:not(.confirm-modal-backdrop)');
    modals.forEach(backdrop => {
      const card = backdrop.querySelector('.voice-modal-card');
      if (!card || !card.addEventListener) return;
      let shStartY = 0;
      let shStartX = 0;
      let shStartTime = 0;
      let shDragging = false;
      let shCanDrag = false;
      let shLastDeltaY = 0;

      card.addEventListener('touchstart', (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        const isSheetMode = usesDrawerNavigation() || (typeof window !== 'undefined' && window.innerWidth <= 640);
        if (!isSheetMode || !backdrop.classList.contains('show-modal')) return;
        const target = e.target;
        if (target && target.closest && target.closest('input, select, textarea')) {
          shCanDrag = false;
          return;
        }
        const inHeader = target && target.closest && target.closest('.voice-modal-header');
        const body = card.querySelector('.voice-modal-body');
        const atTop = !body || body.scrollTop <= 0;
        shCanDrag = Boolean(inHeader || atTop);
        if (!shCanDrag) return;
        shStartY = e.touches[0].clientY;
        shStartX = e.touches[0].clientX;
        shStartTime = Date.now();
        shDragging = false;
        shLastDeltaY = 0;
      }, { passive: true });

      card.addEventListener('touchmove', (e) => {
        if (!shCanDrag || !e.touches || e.touches.length !== 1) return;
        const dy = e.touches[0].clientY - shStartY;
        const dx = e.touches[0].clientX - shStartX;
        if (!shDragging) {
          if (dy < 6 || Math.abs(dy) <= Math.abs(dx) * 1.15) return;
          shDragging = true;
          card.classList.add('is-dragging');
        }
        shLastDeltaY = Math.max(0, dy);
        if (card.style) card.style.setProperty('transform', `translate3d(0, ${shLastDeltaY}px, 0)`, 'important');
      }, { passive: true });

      const finishSheetDrag = () => {
        if (!shDragging) {
          shCanDrag = false;
          return;
        }
        shDragging = false;
        shCanDrag = false;
        const elapsed = Math.max(1, Date.now() - shStartTime);
        const velocity = shLastDeltaY / elapsed;
        card.classList.remove('is-dragging');
        if (card.style) card.style.removeProperty('transform');
        if (shLastDeltaY > 68 || velocity > 0.35) {
          const closeBtn = card.querySelector('.voice-modal-close');
          if (closeBtn && typeof closeBtn.click === 'function') {
            closeBtn.click();
          } else {
            backdrop.classList.remove('show-modal');
          }
        }
      };

      card.addEventListener('touchend', finishSheetDrag, { passive: true });
      card.addEventListener('touchcancel', finishSheetDrag, { passive: true });
    });
  }
}


let selectedCoverTarget = null;

let coverTransitionTimer = null;

window.enterApp = function(targetHash) {
  try {
    const cover = document.getElementById('cover-page-slide');
    if (cover) {
      if (coverTransitionTimer) clearTimeout(coverTransitionTimer);
      if (typeof window._inlineCoverTimer === 'number') {
        clearTimeout(window._inlineCoverTimer);
        window._inlineCoverTimer = null;
      }
      cover.classList.remove('is-opening');
      cover.classList.add('is-closing');
      cover.style.pointerEvents = 'none';
      cover.style.opacity = '0';
      coverTransitionTimer = setTimeout(() => {
        cover.classList.add('hide-cover');
        cover.classList.remove('is-closing');
        cover.style.display = 'none';
        coverTransitionTimer = null;
      }, 100);
      try { sessionStorage.setItem('minna_cover_closed', 'true'); } catch (e) {}
    }

    const target = targetHash || selectedCoverTarget || (window.location && window.location.hash) || '#bai-1';
    const cleanId = target.replace('#', '');

    if (typeof switchModule === 'function') {
      switchModule(cleanId, true);
    } else if (window.location) {
      window.location.hash = target;
    }
  } catch (err) {
    const c = document.getElementById('cover-page-slide');
    if (c) c.style.display = 'none';
  }
};
window.handleEnterApp = window.enterApp;

window.selectCoverTarget = function(targetHash, el, label) {

  window.enterApp(targetHash);
};

window.enterAppAt = function(targetHash, el, label) {
  window.enterApp(targetHash);
};

window.returnToCoverPage = function() {
  updateCoverLesson(getCompletedModules());
  if (typeof closeMobileSidebar === 'function') {
    closeMobileSidebar();
  }
  try {
    sessionStorage.removeItem('minna_cover_closed');
  } catch (e) {}
  const cover = document.getElementById('cover-page-slide');
  if (cover) {
    if (coverTransitionTimer) {
      clearTimeout(coverTransitionTimer);
      coverTransitionTimer = null;
    }
    if (typeof window._inlineCoverTimer === 'number') {
      clearTimeout(window._inlineCoverTimer);
      window._inlineCoverTimer = null;
    }
    cover.classList.remove('hide-cover', 'is-closing', 'is-opening');
    cover.style.display = 'flex';
    cover.style.visibility = 'visible';
    cover.style.pointerEvents = 'auto';
    cover.style.opacity = '1';
    cover.scrollTop = 0;
  }
  try {
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } else {
      window.location.hash = '';
    }
  } catch (e) {}
};

function initCoverPage() {
  const cover = document.getElementById('cover-page-slide');
  const btnEnter = document.getElementById('btn-enter-app');
  const coverThemeBtn = document.getElementById('cover-theme-toggle');

  if (!cover) return;

  let isClosedInSession = false;
  try {
    isClosedInSession = sessionStorage.getItem('minna_cover_closed') === 'true';
  } catch (e) {}

  if (isClosedInSession) {
    cover.classList.add('hide-cover');
    cover.style.display = 'none';
    cover.style.pointerEvents = 'none';
  } else {

    cover.classList.remove('hide-cover');
    cover.style.display = 'flex';
    cover.style.pointerEvents = 'auto';
    cover.style.opacity = '1';

    if (window.location && window.location.hash && window.location.hash.length > 2) {
      selectedCoverTarget = window.location.hash;
    }
  }

  if (document && document.querySelectorAll) {
    document.querySelectorAll('.cover-feature-card, .cover-greeting-card, .cover-kanji-card').forEach(card => {
      if (card.addEventListener) {
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.click();
          }
        });
      }
    });
  }

  if (btnEnter && btnEnter.addEventListener) {
    btnEnter.addEventListener('click', (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      window.enterApp();
    });
  }

  if (coverThemeBtn && coverThemeBtn.addEventListener) {
    coverThemeBtn.addEventListener('click', () => {
      const mainThemeBtn = document.getElementById('theme-toggle-btn');
      if (mainThemeBtn && mainThemeBtn.click) {
        mainThemeBtn.click();
      } else {
        const cur = document.documentElement.getAttribute('data-theme') || 'dark';
        const nxt = cur === 'dark' ? 'light' : 'dark';
        applyTheme(nxt);
      }
    });
  }
}

window.speakTokyoGreeting = function(btn, ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  speakJapanese("こんにちは！日本語の世界へようこそ。", btn, ev);
};

window.speakCoverQuote = function(quoteText, btn, ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  speakJapanese(quoteText, btn, ev);
};

function initBackToTop() {
  const btn = document.getElementById('back-to-top-btn');
  const mainContent = document.getElementById('main-content');
  if (!btn) return;

  let isTicking = false;
  let isVisible = false;
  let pendingScrollTop = 0;
  let scrollPersistPending = false;

  const handleScroll = (top) => {
    const shouldBeVisible = top > 350;
    if (shouldBeVisible !== isVisible) {
      isVisible = shouldBeVisible;
      btn.classList.toggle('visible', isVisible);
    }
    isTicking = false;
  };

  const scheduleScroll = (top) => {
    pendingScrollTop = top;
    if (!isTicking) {
      isTicking = true;
      safeRAF(() => handleScroll(pendingScrollTop));
    }
  };

  const updateCurrentScroll = (val) => {
    if (currentActiveId && !isRestoringScroll) {
      moduleScrollPositions[currentActiveId] = Math.max(0, Math.round(val || 0));
      if (!scrollPersistPending) {
        scrollPersistPending = true;
        setTimeout(() => {
          scrollPersistPending = false;
          persistScrollPositions();
        }, 160);
      }
    }
  };

  if (mainContent && mainContent.addEventListener) {
    mainContent.addEventListener('scroll', () => {
      const pos = mainContent.scrollTop;
      scheduleScroll(pos);
      updateCurrentScroll(pos);
    }, { passive: true });

    const onUserScrollStart = () => {
      if (isRestoringScroll) cancelScrollRestoration();
    };
    mainContent.addEventListener('wheel', onUserScrollStart, { passive: true });
    mainContent.addEventListener('touchstart', onUserScrollStart, { passive: true });
  }

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('scroll', () => {
      const wScroll = window.scrollY || (document.documentElement && document.documentElement.scrollTop) || 0;
      scheduleScroll(wScroll);
      if (wScroll > 0) {
        updateCurrentScroll(wScroll);
      }
    }, { passive: true });
  }

  const scrollToTop = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (currentActiveId) {
      saveModuleScroll(currentActiveId, 0);
    }
    if (mainContent && mainContent.scrollTo) mainContent.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (btn.addEventListener) {
    btn.addEventListener('click', scrollToTop);
    btn.addEventListener('touchend', scrollToTop, { passive: false });
  }
}

function initVoiceSettingsModal() {
  const triggerBtn = document.getElementById('voice-settings-btn');
  const modal = document.getElementById('voice-settings-modal');
  const closeBtn = document.getElementById('close-voice-modal-btn');
  const speedSlider = document.getElementById('voice-speed-slider');
  const speedVal = document.getElementById('voice-speed-val');
  const pitchSlider = document.getElementById('voice-pitch-slider');
  const pitchVal = document.getElementById('voice-pitch-val');
  const saveBtn = document.getElementById('save-voice-modal-btn');
  const testBtn = document.getElementById('btn-test-voice-sample');
  const testLabel = testBtn?.querySelector('span');
  const testStatus = document.getElementById('voice-preview-status');

  if (!modal) return;

  let previewing = false;
  let previousFocus;
  let previousOverflow;

  const setPreviewStatus = (state, message = '') => {
    previewing = state === 'loading' || state === 'playing';
    if (testLabel) testLabel.textContent = previewing ? 'Dừng nghe thử' : 'Nghe thử';
    if (testStatus) testStatus.textContent = message;
  };

  const stopPreview = () => {
    if (previewing) stopAllSpeechAudio();
    setPreviewStatus('idle');
  };

  const openModal = () => {
    const cfg = getStudyVoiceSettings();
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    setPreviewStatus('idle');
    if (speedSlider) {
      speedSlider.value = cfg.speed || DEFAULT_USER_SPEED;
      if (speedVal) speedVal.textContent = (cfg.speed || DEFAULT_USER_SPEED) + 'x';
    }
    if (pitchSlider) {
      pitchSlider.value = cfg.pitch || DEFAULT_USER_PITCH;
      if (pitchVal) pitchVal.textContent = (cfg.pitch || DEFAULT_USER_PITCH) + 'x';
    }

    modal.classList.add('show-modal');
    modal.setAttribute('aria-hidden', 'false');
    if (document.body && document.body.style) document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeModal = () => {
    stopPreview();
    modal.classList.remove('show-modal');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = previousOverflow || '';
    const focusTarget = previousFocus?.getClientRects().length ? previousFocus
      : document.getElementById(usesDrawerNavigation() ? 'menu-toggle-btn' : 'btn-sidebar-gear');
    focusTarget?.focus();
  };

  if (triggerBtn && triggerBtn.addEventListener) triggerBtn.addEventListener('click', openModal);
  if (closeBtn && closeBtn.addEventListener) closeBtn.addEventListener('click', closeModal);

  if (modal.addEventListener) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (document && document.addEventListener) {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('show-modal')) {
        closeModal();
      }
    });
  }

  const getLivePreviewCfg = () => ({
    speed: speedSlider ? parseFloat(speedSlider.value) : DEFAULT_USER_SPEED,
    pitch: pitchSlider ? parseFloat(pitchSlider.value) : DEFAULT_USER_PITCH
  });

  if (speedSlider && speedVal && speedSlider.addEventListener) {
    speedSlider.addEventListener('input', () => {
      speedVal.textContent = speedSlider.value + 'x';
      stopPreview();
    });
  }

  if (pitchSlider && pitchVal && pitchSlider.addEventListener) {
    pitchSlider.addEventListener('input', () => {
      pitchVal.textContent = pitchSlider.value + 'x';
      stopPreview();
    });
  }

  if (testBtn && testBtn.addEventListener) {
    testBtn.addEventListener('click', (e) => {
      if (previewing) {
        stopPreview();
        return;
      }
      previewStudyVoice(getLivePreviewCfg(), testBtn, e, {
        onState(state) {
          if (state === 'idle') {
            setPreviewStatus('idle');
          } else if (state === 'loading') {
            const ready = window.StudyVoiceEngine?.isReady();
            setPreviewStatus('loading', ready ? 'Đang tạo âm thanh…' : 'Đang tải giọng đọc cho lần sử dụng đầu tiên…');
          } else {
            setPreviewStatus('playing', 'Đang phát giọng nam tiếng Nhật.');
          }
        },
        onDone(played) {
          setPreviewStatus('idle', played ? 'Đã phát mẫu giọng đọc.' : 'Chưa phát được giọng này. Hãy kiểm tra kết nối rồi thử lại.');
        }
      });
    });
  }

  if (saveBtn && saveBtn.addEventListener) {
    saveBtn.addEventListener('click', () => {
      const newSpeed = speedSlider ? parseFloat(speedSlider.value) : DEFAULT_USER_SPEED;
      const newPitch = pitchSlider ? parseFloat(pitchSlider.value) : DEFAULT_USER_PITCH;

      setStudyVoiceSettings({
        speed: newSpeed,
        pitch: newPitch
      });

      closeModal();
      triggerHaptic(20);
      showToast('Đã lưu cài đặt giọng đọc tiếng Nhật.');
    });
  }
}


function previewStudyVoice(settings, btn, ev, playback) {
  const text = 'こんにちは。今日も一緒に日本語を勉強しましょう。';
  return speakJapanese(text, btn, ev, null, settings, playback);
}

function initSidebarGearMenu() {
  if (typeof document === 'undefined') return;
  const gearBtn = document.getElementById('btn-sidebar-gear');
  const gearWrap = document.getElementById('sidebar-bottom-actions') || (gearBtn && gearBtn.closest ? gearBtn.closest('.sidebar-gear-wrap') : null);
  const gearPopup = document.getElementById('sidebar-gear-popup');

  if (!gearBtn || !gearBtn.addEventListener || !gearWrap || !gearWrap.classList) return;

  function closeGearPopup() {
    if (gearWrap.classList.contains('open')) {
      gearWrap.classList.remove('open');
      if (gearBtn.setAttribute) gearBtn.setAttribute('aria-expanded', 'false');
      if (gearPopup && gearPopup.setAttribute) gearPopup.setAttribute('aria-hidden', 'true');
    }
  }

  function toggleGearPopup(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (e && e.stopPropagation) e.stopPropagation();
    const isOpen = gearWrap.classList.toggle('open');
    if (gearBtn.setAttribute) gearBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (gearPopup && gearPopup.setAttribute) gearPopup.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
  }

  gearBtn.addEventListener('click', toggleGearPopup);

  if (document.addEventListener) {
    document.addEventListener('click', (e) => {
      if (gearWrap.classList.contains('open')) {
        if (!gearWrap.contains || !e.target || !gearWrap.contains(e.target)) {
          closeGearPopup();
        }
      }
    });

    document.addEventListener('touchend', (e) => {
      if (gearWrap.classList.contains('open')) {
        if (!gearWrap.contains || !e.target || !gearWrap.contains(e.target)) {
          closeGearPopup();
        }
      }
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && gearWrap.classList.contains('open')) {
        closeGearPopup();
        if (typeof gearBtn.focus === 'function') gearBtn.focus();
      }
    });
  }

  if (gearPopup && gearPopup.querySelectorAll) {
    const items = gearPopup.querySelectorAll('.gear-menu-item');
    if (items && items.forEach) {
      items.forEach(item => {
        if (item && item.addEventListener) {
          item.addEventListener('click', () => {
            closeGearPopup();
          });
        }
      });
    }
  }
}

// ZONE 11: IN-LESSON PRACTICE HUB (3D VOCABULARY FLASHCARD + 25 REFLEX QUIZ) & PROGRESSIVE DISCLOSURE

function renderLessonPractice(vocabList, containerSelector = '#lesson-practice-mount') {
  if (typeof LessonViewRenderer !== 'undefined' && typeof LessonViewRenderer.renderLessonPractice === 'function') {
    return LessonViewRenderer.renderLessonPractice(vocabList, containerSelector, _buildViewRendererDeps());
  }
}
window.renderLessonPractice = renderLessonPractice;

window.toggleLessonPracticeHub = function(barEl) {
  if (typeof LessonViewRenderer !== 'undefined') LessonViewRenderer.toggleLessonPracticeHub(barEl, _buildViewRendererDeps());
};
window.toggleGrammarCard = function(gIdx, barEl) {
  if (typeof LessonViewRenderer !== 'undefined') LessonViewRenderer.toggleGrammarCard(gIdx, barEl, _buildViewRendererDeps());
};
window.toggleAllGrammarCards = function(btn) {
  if (typeof LessonViewRenderer !== 'undefined') LessonViewRenderer.toggleAllGrammarCards(btn, _buildViewRendererDeps());
};
window.toggleKanjiCardDetail = function(itemId, ev) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.toggleKanjiCardDetail(itemId, ev, _buildViewRendererDeps());
};
window.toggleAllKanjiCards = function(btn) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.toggleAllKanjiCards(btn, _buildViewRendererDeps());
};
window.toggleRadicalCardDetail = function(itemId, btn) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.toggleRadicalCardDetail(itemId, btn, _buildViewRendererDeps());
};
window.toggleAllRadicalCards = function(btn) {
  if (typeof KanjiRadicalViewRenderer !== 'undefined') KanjiRadicalViewRenderer.toggleAllRadicalCards(btn, _buildViewRendererDeps());
};

// ZONE 12: MAZII DICTIONARY STUDIO, AI HANDWRITING RECOGNITION & UNIFIED APPLICATION BOOTSTRAP (DOMContentLoaded)


let maziiVoiceRecognition = null;
let maziiIsVoiceListening = false;
let maziiShouldKeepListening = false;
let maziiVoiceLang = 'ja-JP';
let maziiVoiceRestartTimer = null;
let maziiVoiceRestartCount = 0;
let maziiFinalizeTimer = null;
let maziiSilenceHintTimer = null;
let maziiLastVoiceText = '';
let maziiLastVoiceAlternatives = [];


function romajiToHiragana(input) {
  if (typeof DictionaryEngine !== 'undefined' && typeof DictionaryEngine.romajiToHiragana === 'function') {
    return DictionaryEngine.romajiToHiragana(input);
  }
  if (!input || typeof input !== 'string') return '';
  let str = input.toLowerCase();

  const map = (typeof window !== 'undefined' && window.ROMAJI_TO_HIRAGANA_MAP)
    || (typeof global !== 'undefined' && global.ROMAJI_TO_HIRAGANA_MAP)
    || {
      kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
      sha: 'しゃ', shu: 'しゅ', sho: 'しょ',
      cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ',
      nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
      hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
      mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
      rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
      gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
      ja: 'じゃ', ju: 'じゅ', jo: 'じょ',
      bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
      pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
      tsu: 'つ', shi: 'し', chi: 'ち',
      ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
      sa: 'さ', si: 'し', su: 'す', se: 'せ', so: 'そ',
      ta: 'た', ti: 'ち', tu: 'つ', te: 'て', to: 'と',
      na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
      ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ',
      ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
      ya: 'や', yu: 'ゆ', yo: 'よ',
      ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
      wa: 'わ', wo: 'を', nn: 'ん',
      ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
      za: 'ざ', zi: 'じ', ji: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
      da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
      ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
      pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
      a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お'
    };

  str = str.replace(/([bcdfghjklmpqrstvwxyz])(?=\1)/g, 'っ');

  const sortedKeys = Object.keys(map).sort((a, b) => b.length - a.length);
  for (const k of sortedKeys) {
    str = str.split(k).join(map[k]);
  }
  str = str.replace(/n(?=[^aiueoy]|$)/g, 'ん');
  return str;
}


function speakMaziiAudio(text, btnElement, ev) {
  return speakJapanese(text, btnElement, ev);
}
window.speakMaziiAudio = speakMaziiAudio;


async function fetchMaziiSearch(query, type = 'word') {
  if (typeof MaziiDictViewRenderer !== 'undefined') return MaziiDictViewRenderer.fetchMaziiSearch(query, type);
  if (typeof DictionaryEngine !== 'undefined' && typeof DictionaryEngine.fetchMaziiSearch === 'function') {
    return DictionaryEngine.fetchMaziiSearch(query, type);
  }
  return null;
}

function getMaziiHistory() {
  return (typeof MaziiDictViewRenderer !== 'undefined') ? MaziiDictViewRenderer.getMaziiHistory() : [];
}
function saveMaziiHistory(query, type) {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.saveMaziiHistory(query, type);
}
function initHandwritingPad() {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.initHandwritingPad();
}
function undoHandwritingStroke() {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.undoHandwritingStroke();
}
function clearHandwritingCanvas() {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.clearHandwritingCanvas();
}
async function recognizeHandwritingStrokes() {
  if (typeof MaziiDictViewRenderer !== 'undefined') return MaziiDictViewRenderer.recognizeHandwritingStrokes(_buildViewRendererDeps());
}
function backspaceSearchChar() {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.backspaceSearchChar(_buildViewRendererDeps());
}
function renderCandidates(candidates) {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.renderCandidates(candidates);
}


function safeTrim(val) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string') return val.trim();
  if (Array.isArray(val)) return val.map(x => safeTrim(x)).filter(Boolean).join(' ');
  if (typeof val === 'number') return String(val);
  if (typeof val === 'object') {
    return safeTrim(val.mean || val.text || val.value || val.kanji || val.kana || '');
  }
  return String(val).trim();
}

function safeKind(kind) {
  if (!kind) return '';
  if (typeof kind === 'string') return kind.toUpperCase();
  if (Array.isArray(kind)) return kind.map(k => safeTrim(k)).filter(Boolean).join(', ').toUpperCase();
  return String(kind).toUpperCase();
}

function removeVietnameseTones(str) {
  if (!str) return '';
  return str.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase();
}

function stripRubyText(html) {
  if (!html) return '';
  return html.replace(/<rt>.*?<\/rt>/g, '').replace(/<[^>]+>/g, '').trim();
}

function scoreDictMatch(text, query, textNoTone, queryNoTone, hasTone) {
  if (!text) return 0;
  const t = text.toLowerCase();
  if (t === query) return 200;
  if (!hasTone && textNoTone === queryNoTone) return 150;
  if (t.startsWith(query)) return 120;
  if (!hasTone && textNoTone.startsWith(queryNoTone)) return 100;

  const escapedQ = query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
  const wordRegex = new RegExp('(?:^|[^a-zà-ỹ0-9])' + escapedQ + '(?:$|[^a-zà-ỹ0-9])', 'i');
  if (wordRegex.test(t)) return 110;

  if (!hasTone && queryNoTone) {
    const escapedNT = queryNoTone.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const wordNoToneRegex = new RegExp('(?:^|[^a-z0-9])' + escapedNT + '(?:$|[^a-z0-9])', 'i');
    if (wordNoToneRegex.test(textNoTone)) return 80;
  }

  if (t.includes(query)) return 50;
  if (!hasTone && queryNoTone && textNoTone.includes(queryNoTone)) return 30;

  // Multi-token AND-matching cho truy vấn nhiều từ (hỗ trợ đảo thứ tự từ)
  const multiSource = hasTone ? query : queryNoTone;
  if (multiSource && multiSource.includes(' ')) {
    const tokens = multiSource.split(/\s+/).filter(tok => tok.length >= 2);
    const haystack = hasTone ? t : textNoTone;
    if (tokens.length >= 2 && haystack && tokens.every(tok => haystack.includes(tok))) {
      const boundaryHits = tokens.filter(tok => {
        const escTok = tok.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        return new RegExp('(?:^|[^a-zà-ỹ0-9])' + escTok + '(?:$|[^a-zà-ỹ0-9])', 'i').test(haystack);
      }).length;
      return boundaryHits === tokens.length ? 85 : 68;
    }
  }

  // Fuzzy Edit Distance Tolerance cho từ khóa >= 4 ký tự (sai số 1 ký tự gõ phím)
  if (queryNoTone && queryNoTone.length >= 4 && textNoTone && Math.abs(textNoTone.length - queryNoTone.length) <= 1) {
    const de = (typeof DictionaryEngine !== 'undefined' && typeof DictionaryEngine.computeEditDistance === 'function')
      ? DictionaryEngine.computeEditDistance(textNoTone, queryNoTone, 1)
      : 99;
    if (de === 1) return 35;
  }
  return 0;
}

let _internalDictWordCache = { lessonsLen: -1, searchIdxLen: -1, wordSet: null };

function getInternalDictionaryWordSet() {
  const lArr = Array.isArray(lessonsData) ? lessonsData : [];
  const sArr = (typeof SEARCH_INDEX !== 'undefined' && Array.isArray(SEARCH_INDEX)) ? SEARCH_INDEX : [];
  if (_internalDictWordCache.wordSet
    && _internalDictWordCache.lessonsLen === lArr.length
    && _internalDictWordCache.searchIdxLen === sArr.length) {
    return _internalDictWordCache.wordSet;
  }

  const wordSet = new Set();
  const addTerm = (raw) => {
    if (!raw || typeof raw !== 'string') return;
    const cleaned = stripRubyText(raw)
      .replace(/\[[^\]]*\]/g, '')
      .replace(/[〜～・()（）]/g, '')
      .trim()
      .toLowerCase();
    if (cleaned.length >= 2) wordSet.add(cleaned);
  };

  for (const l of lArr) {
    for (const v of (l.vocabulary || [])) {
      addTerm(v.kanji);
      addTerm(v.hiragana);
    }
  }
  for (const entry of sArr) {
    if (Array.isArray(entry) && entry[0] === 'v') {
      addTerm(entry[2]);
      addTerm(entry[3]);
    }
  }
  const refHub = typeof REFERENCE_HUB_DATA !== 'undefined' ? REFERENCE_HUB_DATA : null;
  if (refHub) {
    for (const vb of (refHub.verbBank || [])) {
      addTerm(vb.kanji);
      addTerm(vb.reading);
    }
    for (const ab of (refHub.adjectiveBank || [])) {
      addTerm(ab.kanji);
      addTerm(ab.reading);
    }
  }
  if (typeof kanjiLessonsData !== 'undefined' && Array.isArray(kanjiLessonsData)) {
    for (const kl of kanjiLessonsData) {
      for (const it of (kl.items || [])) {
        addTerm(it.word || it.kanji);
        addTerm(it.reading);
      }
    }
  }

  _internalDictWordCache = { lessonsLen: lArr.length, searchIdxLen: sArr.length, wordSet };
  return wordSet;
}

function getMasterSearchContext(rawKeyword) {
  const de = typeof DictionaryEngine !== 'undefined' ? DictionaryEngine : null;
  let dsl;
  if (de && typeof de.parseSearchDSL === 'function') {
    dsl = de.parseSearchDSL(rawKeyword);
  } else {
    const trimmed = String(rawKeyword || '').trim();
    const firstToken = trimmed.split(/\s+/)[0].toLowerCase();
    const pluginScope = (firstToken.startsWith('@') && typeof NavigationEngine !== 'undefined' && typeof NavigationEngine.resolveSearchScope === 'function')
      ? NavigationEngine.resolveSearchScope(firstToken)
      : null;
    dsl = {
      raw: trimmed,
      cleanQuery: pluginScope ? trimmed.slice(firstToken.length).trim() : trimmed,
      scope: pluginScope || 'all',
      directCommand: null
    };
  }
  const effectiveRaw = dsl.cleanQuery || '';
  const queryLower = effectiveRaw.toLowerCase();
  const queryNoTone = removeVietnameseTones(effectiveRaw);
  const hasTone = queryLower !== queryNoTone;
  const phonetics = (de && typeof de.toPhoneticVariants === 'function')
    ? de.toPhoneticVariants(effectiveRaw)
    : {
        raw: queryLower,
        hira: typeof romajiToHiragana === 'function' ? romajiToHiragana(queryLower) : queryLower,
        kata: '',
        kataLong: ''
      };
  const knownWords = getInternalDictionaryWordSet();
  const deinflected = (de && typeof de.deinflectJapanese === 'function')
    ? de.deinflectJapanese(effectiveRaw, { knownWords })
    : [];
  if (phonetics.hira && phonetics.hira !== effectiveRaw && de && typeof de.deinflectJapanese === 'function') {
    const extraDeinflect = de.deinflectJapanese(phonetics.hira, { knownWords });
    const seenRoots = new Set(deinflected.map(d => d.root));
    for (const ed of extraDeinflect) {
      if (!seenRoots.has(ed.root)) {
        seenRoots.add(ed.root);
        deinflected.push(ed);
      }
    }
  }
  return {
    dsl,
    effectiveRaw,
    queryLower,
    queryNoTone,
    hasTone,
    phonetics,
    deinflected
  };
}

function searchInternalDictionary(q, type = 'word') {
  if (typeof MaziiDictViewRenderer !== 'undefined') return MaziiDictViewRenderer.searchInternalDictionary(q, type, _buildViewRendererDeps());
  return { status: 200, data: [], isInternal: true };
}
async function executeMaziiSearch(queryOverride = null) {
  if (typeof MaziiDictViewRenderer !== 'undefined') return MaziiDictViewRenderer.executeMaziiSearch(queryOverride, _buildViewRendererDeps());
}
function formatWordCompactCard(w, query) {
  return (typeof MaziiDictViewRenderer !== 'undefined') ? MaziiDictViewRenderer.formatWordCompactCard(w, query, _buildViewRendererDeps()) : '';
}
function formatKanjiCompactCard(k, query) {
  return (typeof MaziiDictViewRenderer !== 'undefined') ? MaziiDictViewRenderer.formatKanjiCompactCard(k, query, _buildViewRendererDeps()) : '';
}
function renderCombinedMaziiResults(wordData, kanjiData, query) {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.renderCombinedMaziiResults(wordData, kanjiData, query, _buildViewRendererDeps());
}
function renderMaziiResults(data, query, type) {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.renderMaziiResults(data, query, type, _buildViewRendererDeps());
}
function renderGrammarResults(data, query) {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.renderGrammarResults(data, query, _buildViewRendererDeps());
}
function switchMaziiTab(tab) {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.switchMaziiTab(tab);
}





function setVoiceMicActiveVisual(isActive) {
  const modalMic = document.getElementById('mazii-voice-modal-mic');
  const voiceBtn = document.getElementById('mazii-btn-voice');
  if (modalMic) {
    modalMic.classList.toggle('paused', !isActive);
    modalMic.setAttribute('title', isActive ? 'Đang nghe... Chạm để tạm dừng' : 'Đã tạm dừng. Chạm vào Micro để nói');
  }
  if (voiceBtn) {
    voiceBtn.classList.toggle('listening', isActive);
    voiceBtn.setAttribute('title', isActive ? 'Đang nghe... Bấm để dừng' : 'Tìm kiếm bằng giọng nói');
  }
}


function isMobileOrTabletVoiceDevice() {
  const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
  return /Android|iPhone|iPad|iPod/i.test(ua) ||
    (/Macintosh/i.test(ua) && typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1);
}


function scheduleVoiceRestart(lang) {
  if (!maziiShouldKeepListening) return;
  if (maziiVoiceRestartCount >= 2) {
    maziiShouldKeepListening = false;
    setVoiceMicActiveVisual(false);
    return;
  }
  maziiVoiceRestartCount++;
  clearTimeout(maziiVoiceRestartTimer);
  maziiVoiceRestartTimer = setTimeout(() => {
    if (maziiShouldKeepListening && !maziiIsVoiceListening) {
      try {
        startMaziiVoiceSearch(lang || maziiVoiceLang, true);
      } catch (e) {
        maziiShouldKeepListening = false;
        setVoiceMicActiveVisual(false);
        console.warn('[VoiceSearch] Không thể tự khởi động lại:', e);
      }
    }
  }, 150);
}


function commitVoiceSearchResult(transcript, alternatives) {
  if (!transcript) return;
  maziiShouldKeepListening = false;
  clearTimeout(maziiVoiceRestartTimer);
  clearTimeout(maziiFinalizeTimer);
  clearTimeout(maziiSilenceHintTimer);

  stopMaziiVoiceSearch(false);

  const input = document.getElementById('mazii-search-input');
  if (input) {
    input.value = transcript;
    const clearBtn = document.getElementById('mazii-btn-clear');
    if (clearBtn) clearBtn.style.display = 'flex';
  }

  renderVoiceCandidates(alternatives, transcript);
  setTimeout(() => {
    executeMaziiSearch(transcript);
  }, 200);
}


function toggleMaziiVoiceSearch() {
  const panel = document.getElementById('mazii-voice-panel');
  const isPanelVisible = Boolean(panel && panel.style.display !== 'none');

  if (maziiIsVoiceListening || maziiShouldKeepListening) {
    if (maziiLastVoiceText) {
      commitVoiceSearchResult(maziiLastVoiceText, maziiLastVoiceAlternatives || []);
    } else {
      stopMaziiVoiceSearch(true);
    }
    return;
  }

  if (isPanelVisible) {
    stopMaziiVoiceSearch(true);
    return;
  }

  startMaziiVoiceSearch(maziiVoiceLang);
}


function toggleMaziiVoiceModalMic() {
  if (maziiIsVoiceListening || maziiShouldKeepListening) {

    maziiShouldKeepListening = false;
    clearTimeout(maziiVoiceRestartTimer);
    clearTimeout(maziiFinalizeTimer);
    clearTimeout(maziiSilenceHintTimer);
    if (maziiVoiceRecognition) {
      try { maziiVoiceRecognition.abort(); } catch (e) {}
    }
    maziiIsVoiceListening = false;
    setVoiceMicActiveVisual(false);

    const titleEl = document.getElementById('mazii-voice-title');
    const transcriptEl = document.getElementById('mazii-voice-transcript');
    if (titleEl) titleEl.textContent = 'Đã tạm dừng nghe';
    if (transcriptEl) transcriptEl.textContent = 'Chạm vào biểu tượng Micro khi bạn sẵn sàng nói tiếp.';
  } else {

    startMaziiVoiceSearch(maziiVoiceLang);
  }
}


async function retryMicrophonePermission() {
  const titleEl = document.getElementById('mazii-voice-title');
  const transcriptEl = document.getElementById('mazii-voice-transcript');
  if (transcriptEl) transcriptEl.textContent = 'Đang yêu cầu cấp quyền Micro... Vui lòng bấm [Cho phép] trên thông báo trình duyệt.';

  const isFile = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';
  const isInsecure = typeof window !== 'undefined' && window.isSecureContext === false && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';

  if (isFile) {
    if (transcriptEl) transcriptEl.innerHTML = 'Chrome chặn Micro khi mở file://. Vui lòng chạy qua web server cục bộ (Live Server, Node.js) hoặc Cloudflare.';
    return;
  }

  if (isInsecure) {
    if (transcriptEl) transcriptEl.innerHTML = 'Micro yêu cầu kết nối bảo mật HTTPS (trình duyệt chặn Micro trên HTTP mạng LAN). Vui lòng truy cập qua tên miền HTTPS.';
    return;
  }

  // Trên điện thoại & máy tính bảng (đặc biệt iOS/iPadOS Safari), SpeechRecognition.start()
  // phải được gọi đồng bộ ngay trong user gesture, không được chờ await getUserMedia trước.
  const hasSpeechRec = typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  if (isMobileOrTabletVoiceDevice() && hasSpeechRec) {
    startMaziiVoiceSearch(maziiVoiceLang);
    return;
  }

  if (typeof navigator !== 'undefined' && navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function') {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      if (titleEl) titleEl.textContent = maziiVoiceLang === 'ja-JP' ? 'Đang nghe tiếng Nhật...' : 'Đang nghe tiếng Việt...';
      startMaziiVoiceSearch(maziiVoiceLang);
    } catch (err) {
      console.warn('[VoiceSearch] getUserMedia bị từ chối:', err);
      if (titleEl) titleEl.textContent = 'Micrô đang bị chặn';
      if (transcriptEl) {
        transcriptEl.innerHTML = 'Micro vẫn đang bị chặn. Vui lòng bấm vào <b>biểu tượng Cài đặt trang web / Khóa 🔒</b> trên thanh địa chỉ của trình duyệt &gt; <b>Quyền</b> &gt; <b>Micro: Cho phép</b>, sau đó tải lại trang.<br><button type="button" class="mazii-voice-retry-perm-btn" onclick="retryMicrophonePermission()">🔄 Thử lại quyền Micro</button>';
      }
    }
  } else {
    try {
      startMaziiVoiceSearch(maziiVoiceLang);
    } catch (e) {
      alert('Vui lòng mở Cài đặt trình duyệt trên điện thoại/máy tính > Quyền riêng tư > Micro > Cho phép.');
    }
  }
}


function setMaziiVoiceLang(lang) {
  maziiVoiceLang = lang || 'ja-JP';
  const panel = document.getElementById('mazii-voice-panel');
  if (panel) {
    const btns = panel.querySelectorAll('.mazii-voice-lang-btn');
    btns.forEach(b => {
      const isCurrent = (lang === 'ja-JP' && b.innerText.includes('Nhật')) ||
                        (lang === 'vi-VN' && b.innerText.includes('Việt'));
      b.classList.toggle('active', isCurrent);
    });
    const titleEl = document.getElementById('mazii-voice-title');
    if (titleEl) {
      titleEl.textContent = (lang === 'ja-JP')
        ? 'Đang nghe tiếng Nhật...'
        : 'Đang nghe tiếng Việt...';
    }
    const transcriptEl = document.getElementById('mazii-voice-transcript');
    if (transcriptEl) {
      transcriptEl.textContent = 'Hãy nói từ muốn tra...';
      transcriptEl.classList.remove('has-text');
    }
  }

  startMaziiVoiceSearch(maziiVoiceLang);
}


function startMaziiVoiceSearch(lang = 'ja-JP', isAutoRestart = false) {
  window.stopHeaderVoiceSearch?.();
  window.KaiwaEngine?.cancelRecording?.();
  maziiVoiceLang = lang || 'ja-JP';
  maziiShouldKeepListening = true;
  if (!isAutoRestart) {
    maziiVoiceRestartCount = 0;
    maziiLastVoiceText = '';
    maziiLastVoiceAlternatives = [];
  }
  clearTimeout(maziiVoiceRestartTimer);
  clearTimeout(maziiFinalizeTimer);
  clearTimeout(maziiSilenceHintTimer);

  const isMobileVoice = isMobileOrTabletVoiceDevice();
  const panel = document.getElementById('mazii-voice-panel');
  const titleEl = document.getElementById('mazii-voice-title');
  const transcriptEl = document.getElementById('mazii-voice-transcript');

  if (typeof MaziiDictViewRenderer !== 'undefined' && typeof MaziiDictViewRenderer.isHandwritingOpen === 'function' && MaziiDictViewRenderer.isHandwritingOpen()) {
    toggleHandwritingPanel(false);
  }

  if (panel) {
    panel.style.display = 'flex';
    const topRow = panel.querySelector('.mazii-voice-top-row');
    if (topRow) topRow.style.display = 'flex';
  }
  const candContainer = document.getElementById('mazii-voice-candidates');
  if (candContainer) {
    candContainer.innerHTML = '';
    candContainer.style.display = 'none';
  }

  if (titleEl) {
    titleEl.textContent = (maziiVoiceLang === 'ja-JP')
      ? 'Đang nghe tiếng Nhật...'
      : 'Đang nghe tiếng Việt...';
  }
  if (transcriptEl && !maziiLastVoiceText) {
    transcriptEl.textContent = 'Hãy nói từ muốn tra...';
    transcriptEl.classList.remove('has-text');
  }

  if (panel) {
    const btns = panel.querySelectorAll('.mazii-voice-lang-btn');
    btns.forEach(b => {
      const isCurrent = (maziiVoiceLang === 'ja-JP' && b.innerText.includes('Nhật')) ||
                        (maziiVoiceLang === 'vi-VN' && b.innerText.includes('Việt'));
      b.classList.toggle('active', isCurrent);
    });
  }

  const isFileProtocol = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';
  const isInsecureOrigin = typeof window !== 'undefined' && window.isSecureContext === false &&
    window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';
  if (isFileProtocol || isInsecureOrigin) {
    maziiShouldKeepListening = false;
    setVoiceMicActiveVisual(false);
    if (titleEl) titleEl.textContent = 'Micrô đang bị chặn';
    if (transcriptEl) {
      transcriptEl.innerHTML = isFileProtocol
        ? 'Chrome chặn Micro khi mở file trực tiếp (file://). Hãy mở qua HTTP/HTTPS (Live Server, Cloudflare).'
        : 'Micro yêu cầu kết nối bảo mật HTTPS. Trình duyệt chặn Micro trên HTTP mạng nội bộ LAN.';
    }
    return;
  }

  setVoiceMicActiveVisual(true);

  const armSilenceHintTimer = (delayMs = 5000) => {
    clearTimeout(maziiSilenceHintTimer);
    maziiSilenceHintTimer = setTimeout(() => {
      if (maziiShouldKeepListening && !maziiLastVoiceText && transcriptEl) {
        stopMaziiVoiceSearch(false);
        transcriptEl.textContent = 'Đã tắt mic do không phát hiện giọng nói trong 5 giây. Chạm vào Micro để nói lại.';
      }
    }, delayMs);
  };
  armSilenceHintTimer(12000);

  const isSupported = (typeof DictionaryEngine !== 'undefined' && typeof DictionaryEngine.isVoiceSearchSupported === 'function')
    ? DictionaryEngine.isVoiceSearchSupported()
    : Boolean(typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition));

  if (!isSupported) {
    clearTimeout(maziiSilenceHintTimer);
    maziiShouldKeepListening = false;
    setVoiceMicActiveVisual(false);
    if (titleEl) titleEl.textContent = 'Trình duyệt chưa hỗ trợ';
    if (transcriptEl) {
      transcriptEl.innerHTML = 'Trình duyệt của bạn chưa hỗ trợ Web Speech API. Bạn có thể sử dụng biểu tượng Micro 🎙️ trên bàn phím ảo của điện thoại hoặc mở <a href="https://translate.google.com/?sl=auto&tl=vi&op=translate" target="_blank" rel="noopener" style="color:#e05244;font-weight:700;">Google Dịch</a>.';
    }
    return;
  }

  try {
    if (maziiVoiceRecognition) {
      try {
        maziiVoiceRecognition.onend = null;
        maziiVoiceRecognition.onerror = null;
        maziiVoiceRecognition.onresult = null;
        maziiVoiceRecognition.abort();
      } catch (e) {}
      maziiVoiceRecognition = null;
    }

    const callbacks = {
      onStart: () => {
        maziiIsVoiceListening = true;
        setVoiceMicActiveVisual(true);
        armSilenceHintTimer(5000);
      },
      onResult: ({ transcript, isFinal, alternatives }) => {
        if (!transcript) return;
        maziiLastVoiceText = transcript;
        maziiLastVoiceAlternatives = Array.isArray(alternatives) ? alternatives : [];
        maziiVoiceRestartCount = 0;
        clearTimeout(maziiSilenceHintTimer);

        if (transcriptEl) {
          transcriptEl.textContent = `"${transcript}"`;
          transcriptEl.classList.add('has-text');
        }

        const input = document.getElementById('mazii-search-input');
        if (input) {
          input.value = transcript;
          const clearBtn = document.getElementById('mazii-btn-clear');
          if (clearBtn) clearBtn.style.display = 'flex';
        }

        // Cơ chế 5 giây im lặng: Dù là isFinal hay interim, reset bộ đếm 5 giây
        // Chỉ khi người dùng ngừng nói từ 5 giây trở lên mới tự động chốt kết quả và tắt mic
        clearTimeout(maziiFinalizeTimer);
        maziiFinalizeTimer = setTimeout(() => {
          if (maziiShouldKeepListening && maziiLastVoiceText) {
            commitVoiceSearchResult(maziiLastVoiceText, alternatives);
          }
        }, 5000);
      },
      onError: (err) => {
        const code = (err && err.code) || '';
        console.warn('[VoiceSearch] Thông báo:', code || err);

        if (code === 'aborted') {
          return;
        }

        if (code === 'not-allowed' || code === 'service-not-allowed' || (err && err.message && (err.message.includes('not-allowed') || err.message.includes('quyền Micro')))) {
          clearTimeout(maziiSilenceHintTimer);
          maziiShouldKeepListening = false;
          maziiIsVoiceListening = false;
          setVoiceMicActiveVisual(false);
          if (titleEl) titleEl.textContent = code === 'service-not-allowed' ? 'Nhận giọng bị tắt' : 'Micrô đang bị chặn';
          if (transcriptEl) {
            if (code === 'service-not-allowed') {
              transcriptEl.innerHTML = 'Trình duyệt/hệ điều hành đang tắt nhận diện giọng nói (trên iPhone/iPad hãy bật <b>Đọc chính tả / Dictation</b> trong Cài đặt &gt; Cài đặt chung &gt; Bàn phím). <button type="button" class="mazii-voice-retry-perm-btn" onclick="retryMicrophonePermission()">🔄 Thử lại</button>';
            } else {
              transcriptEl.innerHTML = 'Trang web chưa được cấp quyền Micro. <button type="button" class="mazii-voice-retry-perm-btn" onclick="retryMicrophonePermission()">🔓 Yêu cầu cấp quyền Micro</button>';
            }
          }
          return;
        }

        if (code === 'audio-capture' || code === 'network' || code === 'language-not-supported' || code === 'NOT_SUPPORTED') {
          clearTimeout(maziiSilenceHintTimer);
          maziiShouldKeepListening = false;
          maziiIsVoiceListening = false;
          setVoiceMicActiveVisual(false);
          if (titleEl) titleEl.textContent = 'Không thể mở Micrô';
          if (transcriptEl) {
            transcriptEl.innerHTML = `${escapeHtml((err && err.message) || 'Không thể thu âm từ Micro.')} <button type="button" class="mazii-voice-retry-perm-btn" onclick="retryMicrophonePermission()">🔄 Thử lại</button>`;
          }
          return;
        }

        if (code === 'no-speech') {
          if (isMobileVoice) {
            clearTimeout(maziiSilenceHintTimer);
            maziiShouldKeepListening = false;
            maziiIsVoiceListening = false;
            setVoiceMicActiveVisual(false);
            if (titleEl) titleEl.textContent = 'Chưa nghe thấy giọng nói';
            if (transcriptEl) transcriptEl.textContent = 'Chạm vào biểu tượng Micro và nói gần micro hơn.';
            return;
          }
          if (maziiShouldKeepListening && !maziiIsVoiceListening) {
            scheduleVoiceRestart(maziiVoiceLang);
            return;
          }
        }

        if (transcriptEl) {
          transcriptEl.textContent = (err && err.message) || 'Không thể nhận diện giọng nói. Vui lòng chạm vào Micro để thử lại.';
        }
        if (maziiShouldKeepListening && !isMobileVoice) {
          scheduleVoiceRestart(maziiVoiceLang);
        } else {
          maziiShouldKeepListening = false;
          setVoiceMicActiveVisual(false);
        }
      },
      onEnd: () => {
        maziiIsVoiceListening = false;

        if (isMobileVoice) {
          if (maziiShouldKeepListening && maziiLastVoiceText) {
            commitVoiceSearchResult(maziiLastVoiceText, maziiLastVoiceAlternatives);
          } else {
            clearTimeout(maziiSilenceHintTimer);
            maziiShouldKeepListening = false;
            setVoiceMicActiveVisual(false);
            if (titleEl && /^Đang nghe/i.test((titleEl.textContent || '').trim())) {
              titleEl.textContent = 'Đã dừng nghe';
              if (transcriptEl && (!transcriptEl.textContent || transcriptEl.textContent.includes('Hãy nói'))) {
                transcriptEl.textContent = 'Chạm vào biểu tượng Micro để nói lại.';
              }
            }
          }
          return;
        }

        if (maziiShouldKeepListening) {
          scheduleVoiceRestart(maziiVoiceLang);
        } else {
          setVoiceMicActiveVisual(false);
        }
      }
    };

    if (typeof DictionaryEngine !== 'undefined' && typeof DictionaryEngine.createVoiceRecognition === 'function') {
      maziiVoiceRecognition = DictionaryEngine.createVoiceRecognition(callbacks, maziiVoiceLang, { maxAlternatives: 5, continuous: !isMobileVoice });
    } else {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.lang = maziiVoiceLang || 'ja-JP';
      rec.continuous = !isMobileVoice;
      rec.interimResults = true;
      rec.maxAlternatives = 5;
      rec.onstart = callbacks.onStart;
      rec.onresult = (e) => {
        let interim = '';
        let final = '';
        const alts = [];
        const clean = (s) => (s || '').replace(/[。、.,?!？！]/g, '').trim();
        for (let i = 0; i < e.results.length; ++i) {
          if (e.results[i].isFinal) {
            final += (e.results[i][0] && e.results[i][0].transcript) || '';
            for (let j = 0; j < e.results[i].length; ++j) {
              const a = clean(e.results[i][j] && e.results[i][j].transcript);
              if (a && !alts.includes(a)) alts.push(a);
            }
          } else {
            interim += (e.results[i][0] && e.results[i][0].transcript) || '';
          }
        }
        callbacks.onResult({
          transcript: clean(final) || clean(interim),
          isFinal: Boolean(final),
          interim: clean(interim),
          final: clean(final),
          alternatives: alts
        });
      };
      rec.onerror = (e) => {
        const err = new Error(e.error === 'not-allowed' ? 'Chưa cấp quyền Micro.' : (e.error || 'Lỗi giọng nói'));
        err.code = e.error;
        callbacks.onError(err);
      };
      rec.onend = callbacks.onEnd;
      maziiVoiceRecognition = rec;
    }

    if (maziiVoiceRecognition) {
      maziiVoiceRecognition.start();
    }
  } catch (err) {
    console.error('[VoiceSearch] Lỗi khởi động:', err);
    clearTimeout(maziiSilenceHintTimer);
    maziiShouldKeepListening = false;
    setVoiceMicActiveVisual(false);
    if (transcriptEl) {
      transcriptEl.innerHTML = 'Không thể mở Micro. <button type="button" class="mazii-voice-retry-perm-btn" onclick="retryMicrophonePermission()">🔓 Cấp quyền Micro ngay</button>';
    }
  }
}


function stopMaziiVoiceSearch(hidePanel = true) {
  maziiShouldKeepListening = false;
  maziiIsVoiceListening = false;
  clearTimeout(maziiVoiceRestartTimer);
  clearTimeout(maziiFinalizeTimer);
  clearTimeout(maziiSilenceHintTimer);

  if (maziiVoiceRecognition) {
    try {
      maziiVoiceRecognition.onend = null;
      maziiVoiceRecognition.onerror = null;
      maziiVoiceRecognition.onresult = null;
      maziiVoiceRecognition.abort();
    } catch (e) {}
    maziiVoiceRecognition = null;
  }

  setVoiceMicActiveVisual(false);

  const panel = document.getElementById('mazii-voice-panel');
  if (panel && hidePanel) {
    panel.style.display = 'none';
  }
}


function renderVoiceCandidates(alternatives, currentQuery) {
  const container = document.getElementById('mazii-voice-candidates');
  const panel = document.getElementById('mazii-voice-panel');
  if (!container || !panel) return;

  const topRow = panel.querySelector('.mazii-voice-top-row');

  const rawList = Array.isArray(alternatives) ? alternatives : [];
  const uniqueList = [];
  rawList.forEach(item => {
    const trimmed = (item || '').trim();
    if (trimmed && !uniqueList.some(u => u.toLowerCase() === trimmed.toLowerCase())) {
      uniqueList.push(trimmed);
    }
  });

  if (uniqueList.length <= 1) {
    container.innerHTML = '';
    container.style.display = 'none';
    panel.style.display = 'none';
    return;
  }

  if (topRow) {
    topRow.style.display = 'none';
  }

  const chipsHtml = uniqueList.map(alt => {
    const isSelected = alt.toLowerCase() === (currentQuery || '').toLowerCase();
    return `
      <button type="button" class="mazii-voice-candidate-chip ${isSelected ? 'active' : ''}" data-alt="${escapeHtml(alt)}" onclick="selectVoiceCandidate(this.getAttribute('data-alt'))">
        <span>${escapeHtml(alt)}</span>
      </button>
    `;
  }).join('');

  const gtUrl = `https://translate.google.com/?sl=auto&tl=vi&text=${encodeURIComponent(currentQuery || '')}&op=translate`;

  container.innerHTML = `
    <div class="mazii-voice-minimal-bar">
      <span class="mazii-voice-minimal-label">${(window.MASTER_SUITE_ICONS && window.MASTER_SUITE_ICONS.sparkles) || ''} Gợi ý:</span>
      <div class="mazii-voice-candidates-chips">
        ${chipsHtml}
        <a href="${gtUrl}" target="_blank" rel="noopener" class="mazii-voice-candidate-chip gt-chip" title="Mở trên Google Dịch">
          <span>🌐 Google Dịch ↗</span>
        </a>
      </div>
      <button type="button" class="mazii-voice-close-mini" onclick="stopMaziiVoiceSearch(true)" title="Đóng gợi ý" aria-label="Đóng">✕</button>
    </div>
  `;
  container.style.display = 'block';
  panel.style.display = 'flex';
}


function selectVoiceCandidate(text) {
  if (!text) return;
  const input = document.getElementById('mazii-search-input');
  if (input) {
    input.value = text;
    const clearBtn = document.getElementById('mazii-btn-clear');
    if (clearBtn) clearBtn.style.display = 'flex';
  }
  executeMaziiSearch(text);
  const panel = document.getElementById('mazii-voice-panel');
  if (panel) panel.style.display = 'none';
}


function toggleHandwritingPanel(forceOpen = null) {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.toggleHandwritingPanel(forceOpen);
}
function renderHistoryChips() {
  if (typeof MaziiDictViewRenderer !== 'undefined') MaziiDictViewRenderer.renderHistoryChips();
}
function renderMaziiDictSection(initialQuery = '', initialType = 'word') {
  if (typeof MaziiDictViewRenderer !== 'undefined' && typeof MaziiDictViewRenderer.renderMaziiDictSection === 'function') {
    return MaziiDictViewRenderer.renderMaziiDictSection(initialQuery, initialType, _buildViewRendererDeps());
  }
  return false;
}
window.openMaziiWithQuery = function(query, type = 'word', autoOpenHw = false) {
  if (typeof MaziiDictViewRenderer !== 'undefined') {
    MaziiDictViewRenderer.openMaziiWithQuery(query, type, autoOpenHw, _buildViewRendererDeps());
  }
};

window.toggleMaziiVoiceSearch = toggleMaziiVoiceSearch;
window.startMaziiVoiceSearch = startMaziiVoiceSearch;
window.stopMaziiVoiceSearch = stopMaziiVoiceSearch;
window.stopVoiceSearchForRecording = function () {
  window.stopHeaderVoiceSearch?.();
  stopMaziiVoiceSearch(true);
};
window.setMaziiVoiceLang = setMaziiVoiceLang;
window.renderVoiceCandidates = renderVoiceCandidates;
window.selectVoiceCandidate = selectVoiceCandidate;
window.toggleMaziiVoiceModalMic = toggleMaziiVoiceModalMic;
window.retryMicrophonePermission = retryMicrophonePermission;

// ZONE 13: MULTI-ACCOUNT AUTH UI, ACHIEVEMENTS DASHBOARD & LEADERBOARD CONTROLLER (WORKER 3)

function getRankCrestSvg(rankBadge) {
  const icons = window.ACCOUNT_WA_ICONS && window.ACCOUNT_WA_ICONS.ranks ? window.ACCOUNT_WA_ICONS.ranks : null;
  if (!icons) return rankBadge || '';
  if (rankBadge === '🌱' || rankBadge === 'sprout') return icons.sprout;
  if (rankBadge === '📖' || rankBadge === 'scroll') return icons.scroll;
  if (rankBadge === '⚔️' || rankBadge === 'katana') return icons.katana;
  if (rankBadge === '🏯' || rankBadge === 'castle') return icons.castle;
  if (rankBadge === '👑' || rankBadge === 'crown') return icons.crown;
  return icons.sprout;
}


function getAvatarPreset(avatarId) {
  const presets = (window.AuthEngine && Array.isArray(window.AuthEngine.AVATAR_PRESETS))
    ? window.AuthEngine.AVATAR_PRESETS
    : [
        { id: 'daruma', icon: '🎯', name: 'Daruma May Mắn' },
        { id: 'samurai', icon: '⚔️', name: 'Võ Sĩ Samurai' },
        { id: 'sakura', icon: '🌸', name: 'Hoa Anh Đào' },
        { id: 'kitsune', icon: '🦊', name: 'Cáo Kitsune' },
        { id: 'neko', icon: '🐱', name: 'Mèo Thần Tài' },
        { id: 'ninja', icon: '🥷', name: 'Ninja Ám Ảnh' },
        { id: 'fuji', icon: '🗻', name: 'Núi Phú Sĩ' },
        { id: 'tanuki', icon: '🦝', name: 'Gấu Trúc Tanuki' }
      ];
  const found = presets.find(p => p.id === avatarId);
  const target = found || presets[0];
  const svg = (window.ACCOUNT_WA_ICONS && window.ACCOUNT_WA_ICONS.avatars && window.ACCOUNT_WA_ICONS.avatars[target.id])
    ? window.ACCOUNT_WA_ICONS.avatars[target.id]
    : (target.svg || target.icon);
  return { ...target, svg };
}


function renderUserAccountChips() {
  const user = (window.AuthEngine && typeof window.AuthEngine.getCurrentUser === 'function')
    ? window.AuthEngine.getCurrentUser()
    : null;
  const uid = user ? user.uid : 'guest';
  const stats = (window.AuthEngine && typeof window.AuthEngine.calculateUserStats === 'function')
    ? window.AuthEngine.calculateUserStats(uid)
    : { totalXp: 0, rankBadge: '🌱', rankTitle: 'Tân Binh' };

  const avatarId = user ? user.avatar : 'guest';
  const isGuest = !user;
  const guestSvg = (window.ACCOUNT_WA_ICONS && window.ACCOUNT_WA_ICONS.avatars && window.ACCOUNT_WA_ICONS.avatars.guest)
    ? window.ACCOUNT_WA_ICONS.avatars.guest
    : '<svg class="wa-avatar-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="8.5" r="3"></circle><path d="M6.5 18c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5"></path></svg>';
  
  const avatarPreset = isGuest ? { svg: guestSvg, icon: '👤' } : getAvatarPreset(avatarId);
  const rankSvg = getRankCrestSvg(stats.rankBadge || '🌱');

  const hAvatar = document.getElementById('header-account-avatar');
  const hName = document.getElementById('header-account-name');
  const hBadge = document.getElementById('header-account-badge');

  renderAccountAvatar(hAvatar, user, avatarPreset.svg || avatarPreset.icon);
  if (hName) hName.textContent = user ? user.displayName : 'Khách';
  if (hBadge) {
    hBadge.innerHTML = `<span class="header-account-rank-icon" aria-hidden="true">${rankSvg}</span><span class="header-account-xp-text">${stats.totalXp || 0} XP</span>`;
  }

  const msAvatar = document.getElementById('msheet-account-avatar');
  const msName = document.getElementById('msheet-account-name');
  const msBadge = document.getElementById('msheet-account-badge');
  renderAccountAvatar(msAvatar, user, avatarPreset.svg || avatarPreset.icon);
  if (msName) msName.textContent = user ? (user.displayName || user.username || 'Khách') : 'Khách';
  if (msBadge) msBadge.textContent = `${stats.totalXp || 0} XP`;

  const cAvatar = document.getElementById('cover-account-avatar');
  const cName = document.getElementById('cover-account-name');
  const cXp = document.getElementById('cover-account-xp');

  renderAccountAvatar(cAvatar, user, avatarPreset.svg || avatarPreset.icon);
  if (cName) cName.textContent = user ? user.displayName : 'Tài khoản';
  if (cXp) cXp.textContent = `${stats.totalXp || 0} XP`;

  const mBadge = document.getElementById('account-status-badge');
  if (mBadge) {
    mBadge.textContent = user ? `Học viên: @${user.username}` : 'Chế độ Khách';
  }
}


function renderAccountAvatar(element, user, fallback) {
  if (!element) return;
  const url = window.GoogleAccountEngine?.getAvatar(user);
  if (!url) {
    element.innerHTML = fallback;
    return;
  }
  const image = document.createElement('img');
  image.className = 'google-account-avatar';
  image.alt = '';
  image.referrerPolicy = 'no-referrer';
  image.addEventListener('error', () => {
    if (image.parentNode === element) element.innerHTML = fallback;
  }, { once: true });
  image.src = url;
  element.replaceChildren(image);
}

function updateAchievementStats(uid) {
  const stats = (window.AuthEngine && typeof window.AuthEngine.calculateUserStats === 'function')
    ? window.AuthEngine.calculateUserStats(uid)
    : {};
  const fields = {
    'stat-lessons-count': `${stats.completedLessonsCount || 0}/50`,
    'stat-kanji-count': String(stats.learnedKanjiCount || 0),
    'stat-radicals-count': `${stats.learnedRadicalsCount || 0}/191`,
    'stat-quiz-count': String(stats.quizCompletedCount || 0),
    'stat-kaiwa-count': `${stats.kaiwaPracticedCount || 0}/50`,
    'stat-exam-count': String(stats.examsTakenCount || 0)
  };
  for (const [id, value] of Object.entries(fields)) {
    const el = (typeof document !== 'undefined' && typeof document.getElementById === 'function')
      ? document.getElementById(id)
      : null;
    if (el) el.textContent = value;
  }
  return stats;
}

function renderUserAccountUI() {
  renderUserAccountChips();
  const user = window.AuthEngine?.getCurrentUser?.() || null;
  const stats = updateAchievementStats(user ? user.uid : 'guest');
  const engine = window.GoogleAccountEngine;
  if (!engine) return;
  const { configured, status } = engine.getStatus();
  const byId = id => document.getElementById(id);
  const profile = byId('google-account-profile');
  if (!profile) return;
  profile.hidden = !user;
  byId('google-account-actions').hidden = !user;
  const signIn = byId('google-sign-in');
  signIn.hidden = Boolean(user);
  signIn.disabled = !configured;
  byId('google-account-status').textContent = status;
  if (!user) return;

  renderAccountAvatar(byId('profile-display-avatar'), user, getAvatarPreset('daruma').svg);
  byId('profile-display-name').textContent = user.displayName;
  byId('profile-display-username').textContent = user.email;
  byId('profile-display-xp').textContent = (stats.totalXp || 0) + ' XP';
  byId('google-import-guest').hidden = Object.keys(window.StorageEngine.exportUserProgressSnapshot('guest').data).length === 0;
  const legacy = window.AuthEngine.getLegacyImportSource();
  const legacyImport = byId('google-import-legacy');
  legacyImport.hidden = !legacy;
  if (legacy) legacyImport.textContent = 'Gộp tiến độ từ hồ sơ cũ: ' + legacy.displayName;
}

let accountOpener = null;

function openUserAccountModal() {
  const modal = document.getElementById('user-account-modal');
  if (!modal) return;
  if (typeof closeMobileSidebar === 'function') closeMobileSidebar();
  accountOpener = document.activeElement;
  modal.classList.add('show-modal');
  modal.setAttribute('aria-hidden', 'false');
  renderUserAccountUI();
  document.getElementById('close-account-modal-btn')?.focus();
}

function closeUserAccountModal() {
  const modal = document.getElementById('user-account-modal');
  if (!modal) return;
  modal.classList.remove('show-modal');
  modal.setAttribute('aria-hidden', 'true');
  accountOpener?.focus();
  accountOpener = null;
}

function initUserAccountUI() {
  const modal = document.getElementById('user-account-modal');
  const engine = window.GoogleAccountEngine;
  if (!modal || !engine) return;
  const byId = id => document.getElementById(id);
  const errorBox = byId('google-account-error');
  const showError = (message = '') => {
    errorBox.textContent = message;
    errorBox.hidden = !message;
  };
  const bindAction = (id, action) => {
    const button = byId(id);
    button.addEventListener('click', async () => {
      showError();
      button.disabled = true;
      try { await action(); }
      catch (error) { showError(error.message); }
      finally { button.disabled = false; }
    });
  };

  modal.addEventListener('click', event => { if (event.target === modal) closeUserAccountModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('show-modal')) closeUserAccountModal(); });
  byId('google-sign-in').addEventListener('click', () => { location.assign('/api/account/google/start'); });
  const input = byId('google-avatar-input');
  byId('google-avatar-picker').addEventListener('click', () => input.click());
  input.addEventListener('change', async () => {
    const [file] = input.files;
    input.value = '';
    if (!file) return;
    showError();
    const picker = byId('google-avatar-picker');
    picker.disabled = true;
    try { await engine.saveAvatar(file); }
    catch (error) { showError(error.message); }
    finally { picker.disabled = false; }
  });
  bindAction('btn-logout-account', () => engine.logout());
  bindAction('google-import-guest', () => engine.importGuestProgress());
  bindAction('google-import-legacy', () => engine.importLegacyProgress());

  engine.init((identityChanged, keys = []) => {
    if (identityChanged || keys.includes('minna_theme')) applyTheme(safeGetStorage('minna_theme', 'light'), false);
    if (identityChanged || keys.includes(STORAGE_FURIGANA_KEY)) {
      document.body.classList.toggle('hide-furigana', safeGetStorage(STORAGE_FURIGANA_KEY) === 'false');
    }
    if (identityChanged || keys.includes('minna_kaiwa_progress_v1')) window.KaiwaEngine?.reloadUserProgress();
    if (identityChanged || keys.some(key => key !== 'minna_google_avatar')) {
      renderSidebar();
      updateHeaderProgress();
      const busy = document.querySelector('#examRunnerView, .lesson-content textarea:focus, .lesson-content input:focus');
      if (!busy && currentActiveId) renderContent(currentActiveId);
    }
    renderUserAccountUI();
  });
  renderUserAccountUI();
  const resultUrl = new URL(location.href);
  const result = resultUrl.searchParams.get('account');
  if (result === 'connected' || result === 'error') {
    resultUrl.searchParams.delete('account');
    history.replaceState(history.state, '', resultUrl.href);
    openUserAccountModal();
    if (result === 'error') showError('Chưa đăng nhập được bằng Google. Vui lòng thử lại.');
  }
}

window.toggleTheme = toggleTheme;
window.toggleFurigana = toggleFurigana;
window.openUserAccountModal = openUserAccountModal;
window.closeUserAccountModal = closeUserAccountModal;

function initPressFeedback() {
  if (typeof window.matchMedia !== 'function' || !window.CSS?.supports('scale', '1')) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const controls = 'button, a[href], summary, input[type="button"], input[type="submit"], input[type="checkbox"], input[type="radio"], [role="button"], [role="tab"], [role="menuitem"], [role="option"], [role="switch"]';
  const animations = new WeakMap();
  const pressDuration = 45;
  let press = null;

  const motionEnabled = () => !reducedMotion.matches && document.documentElement.dataset.thermalMode !== 'true';

  function findControl(target) {
    const control = target?.closest?.(controls);
    if (!control || control.matches(':disabled') || control.closest('[aria-disabled="true"], [inert], .sidebar-overlay')) return null;
    // Keep the bottom navigation's touch targets fixed while its icons respond.
    return control.matches('.mobile-nav-item') ? control.querySelector('.mobile-nav-icon') : control;
  }

  function animateScale(control, keyframes, options) {
    const previous = animations.get(control);
    const animation = control.animate(keyframes, options);
    animations.set(control, animation);
    previous?.cancel();
    return animation;
  }

  function releasePress(rebound) {
    if (!press) return;
    const { control, animation, depth } = press;
    press = null;
    if (!motionEnabled() || !control.isConnected) {
      animation.cancel();
      return;
    }

    const progress = animation.effect.getComputedTiming().progress ?? 0;
    const scale = 1 - (1 - depth) * progress;
    if (!rebound) {
      animateScale(control, [{ scale }, { scale: 1 }], { duration: 75, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' });
      return;
    }

    animateScale(control, [
      { scale },
      { scale: 1 }
    ], { duration: 95, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' });
  }

  const capture = { capture: true, passive: true };
  document.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0 || !motionEnabled()) return;
    const control = findControl(event.target);
    if (typeof control?.animate !== 'function') return;
    if (event.pointerType === 'touch' && control.matches('.ms-subtab-btn, .ms-mode-chip, summary')) return;
    releasePress(false);

    const depth = control.matches('[role="button"]:not(button), summary') ? 0.98 : 0.95;
    const animation = animateScale(control, [{ scale: 1 }, { scale: depth }], {
      duration: pressDuration, easing: 'ease-out', fill: 'forwards'
    });
    press = { control, animation, depth, id: event.pointerId, x: event.clientX, y: event.clientY };
  }, capture);

  document.addEventListener('pointermove', (event) => {
    if (!press || press.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 12) releasePress(false);
  }, capture);
  document.addEventListener('pointerup', (event) => {
    if (press && press.id === event.pointerId) releasePress(findControl(event.target) === press.control);
  }, capture);
  document.addEventListener('pointercancel', (event) => {
    if (press && press.id === event.pointerId) releasePress(false);
  }, capture);
  window.addEventListener('blur', () => releasePress(false));
  reducedMotion.addEventListener?.('change', () => releasePress(false));

  document.addEventListener('click', (event) => {
    if (event.detail !== 0 || !motionEnabled()) return;
    const control = findControl(event.target);
    if (typeof control?.animate !== 'function') return;
    animateScale(control, [{ scale: 1 }, { scale: 0.96, offset: 0.35 }, { scale: 1 }], {
      duration: 105,
      easing: 'cubic-bezier(0.32, 0.72, 0, 1)'
    });
  }, capture);
}

function initSpeculativePrefetchOnTouch() {
  if (typeof document === 'undefined' || !document.addEventListener) return;
  const prefetchedTargets = new Set();

  document.addEventListener('pointerdown', (event) => {
    lastUserInteractionAt = Date.now();
    const targetEl = event.target && typeof event.target.closest === 'function' ? event.target : null;
    if (!targetEl) return;

    const navTrigger = targetEl.closest('.menu-item-btn[data-id], [data-module-id], [data-target]');
    if (navTrigger) {
      const rawTarget = navTrigger.getAttribute('data-id')
        || navTrigger.getAttribute('data-module-id')
        || navTrigger.getAttribute('data-target')
        || '';
      const cleanTarget = String(rawTarget).replace(/^#/, '').trim();
      if (cleanTarget && !prefetchedTargets.has(cleanTarget) && typeof ensureModuleDataLoaded === 'function' && !isModuleDataReady(cleanTarget)) {
        prefetchedTargets.add(cleanTarget);
        Promise.resolve(ensureModuleDataLoaded(cleanTarget)).catch(() => {
          prefetchedTargets.delete(cleanTarget);
        });
      }
    }

    if (!targetEl.closest('[class*="kaiwa-"], #kaiwa-section, [data-module="kaiwa"]')) {
      const audioTrigger = targetEl.closest('.vocab-audio-btn, [data-speak], [data-audio-text], [onclick*="speakJapanese"]');
      if (audioTrigger && typeof window !== 'undefined' && window.StudyVoiceEngine) {
        if (typeof window.StudyVoiceEngine.warmup === 'function') {
          window.StudyVoiceEngine.warmup();
        }
        const speakText = audioTrigger.getAttribute('data-speak')
          || audioTrigger.getAttribute('data-audio-text')
          || audioTrigger.getAttribute('data-text');
        if (speakText && typeof window.StudyVoiceEngine.preloadForText === 'function') {
          window.StudyVoiceEngine.preloadForText(speakText);
        }
      }
    }
  }, { capture: true, passive: true });
}

window.renderUserAccountChips = renderUserAccountChips;
window.renderUserAccountUI = renderUserAccountUI;



if (document && document.addEventListener) {
  document.addEventListener('DOMContentLoaded', () => {

    if (window.GoogleAccountEngine) window.GoogleAccountEngine.restore();
    else window.AuthEngine?.init();

    initModuleScrollPositions();
    initDeviceSettings();
    initPressFeedback();
    initSpeculativePrefetchOnTouch();
    initThemeToggle();
    initFuriganaToggle();
    initFullscreenToggle();
    initCoverPage();
    initMenuToggle();
    initQuickSearch();
    initResetProgress();
    initBackToTop();
    initVoiceSettingsModal();
    initSidebarGearMenu();
    initMobileBottomNavSliderTouch();
    initIOSTouchGestures();
    initUserAccountUI();

    renderSidebar();
    updateHeaderProgress();

    const hashId = (typeof window !== 'undefined' && window.location && window.location.hash ? window.location.hash : '').replace('#', '');
    const savedLastActive = safeGetStorage(STORAGE_LAST_ACTIVE_KEY);
    const initialId = hashId || savedLastActive || 'bai-1';

    switchModule(initialId, false);
    startIdlePrefetch();

    if (typeof StudyToolsEngine !== 'undefined' && typeof StudyToolsEngine.initTapToLookup === 'function') {
      try { StudyToolsEngine.initTapToLookup(); } catch (_e) {}
    }
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && window.location && /^https?:/.test(window.location.protocol)) {
      try { navigator.serviceWorker.register('./sw.js').catch(() => {}); } catch (_e) {}
    }
  });
}



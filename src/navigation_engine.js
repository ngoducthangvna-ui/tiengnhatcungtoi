/**
 * DYNAMIC NAVIGATION & ON-DEMAND LAZY-LOADING ENGINE
 * src/navigation_engine.js
 * --------------------------------------------------------------------------
 * Động cơ điều hướng và nạp module theo nhu cầu (On-demand Lazy Loading):
 * 1. Nạp tệp dữ liệu bất đồng bộ an toàn (loadScriptAsync)
 * 2. Xác thực trạng thái sẵn sàng của 217 module IDs (isModuleDataReady)
 * 3. Tự động liên kết URL gói dữ liệu và đồng bộ hóa (ensureModuleDataLoaded)
 * 4. Quản lý và bảo lưu vị trí cuộn trang (ScrollTracker)
 * 5. Bóc tách số bài học và phân loại module (extractLessonNumber, getModuleCategory)
 */
(function(root) {
  'use strict';

  const _loadedScriptUrls = new Set();
  const _loadingScriptPromises = new Map();
  const _moduleScrollPositions = new Map();
  const _moduleRegistry = new Map();
  let _registrySeq = 0;
  let _scrollRestoreTimeouts = [];
  let _isRestoringScroll = false;

  const UNSAFE_REGISTRY_IDS = new Set(['__proto__', 'constructor', 'prototype']);

  function _isSafePluginId(id) {
    return typeof id === 'string' && id.trim().length > 0 && !UNSAFE_REGISTRY_IDS.has(id.trim());
  }

  function _isRegExp(val) {
    return Boolean(val) && (val instanceof RegExp || Object.prototype.toString.call(val) === '[object RegExp]');
  }

  function _normalizeRouteId(routeId) {
    if (!routeId || typeof routeId !== 'string') return '';
    return routeId.trim().replace(/^#/, '').trim();
  }

  function _normalizeSearchAliases(raw) {
    const out = [];
    if (Array.isArray(raw.searchAliases)) {
      raw.searchAliases.forEach(a => {
        if (typeof a !== 'string') return;
        const clean = a.trim().toLowerCase();
        if (!clean) return;
        const token = clean.startsWith('@') || clean.includes(':') ? clean : `@${clean}`;
        if (!out.includes(token)) out.push(token);
      });
    }
    return out;
  }

  function _cloneDescriptor(desc) {
    if (!desc) return null;
    const copy = Object.assign({}, desc);
    copy.prefixes = Array.isArray(desc.prefixes) ? desc.prefixes.slice() : [];
    copy.searchAliases = Array.isArray(desc.searchAliases) ? desc.searchAliases.slice() : [];
    copy.sidebarGroup = (desc.sidebarGroup && typeof desc.sidebarGroup === 'object') ? Object.assign({}, desc.sidebarGroup) : null;
    copy.mobileNav = (desc.mobileNav && typeof desc.mobileNav === 'object') ? Object.assign({}, desc.mobileNav) : null;
    copy.meta = (desc.meta && typeof desc.meta === 'object') ? Object.assign({}, desc.meta) : null;
    return copy;
  }

  function _normalizePrefixes(raw) {
    const list = [];
    if (typeof raw.prefix === 'string' && raw.prefix.trim()) {
      list.push(raw.prefix.trim());
    }
    if (Array.isArray(raw.prefixes)) {
      raw.prefixes.forEach(p => {
        if (typeof p === 'string' && p.trim() && !list.includes(p.trim())) {
          list.push(p.trim());
        }
      });
    }
    return list;
  }

  function _normalizeDescriptor(idOrDescriptor, maybeDescriptor) {
    let raw = null;
    if (typeof idOrDescriptor === 'string' && maybeDescriptor && typeof maybeDescriptor === 'object' && !Array.isArray(maybeDescriptor)) {
      raw = Object.assign({}, maybeDescriptor, { id: idOrDescriptor });
    } else if (idOrDescriptor && typeof idOrDescriptor === 'object' && !Array.isArray(idOrDescriptor)) {
      raw = Object.assign({}, idOrDescriptor);
    }
    if (!raw || !_isSafePluginId(raw.id)) return null;

    const id = raw.id.trim();
    const priorityNum = Number(raw.priority);
    const scriptResolver = typeof raw.scriptUrl === 'function'
      ? raw.scriptUrl
      : (typeof raw.scriptUrl === 'string' && raw.scriptUrl.trim()
          ? raw.scriptUrl.trim()
          : (typeof raw.getScriptUrl === 'function' ? raw.getScriptUrl : null));

    return {
      id,
      prefixes: _normalizePrefixes(raw),
      routePattern: _isRegExp(raw.routePattern) ? raw.routePattern : null,
      match: typeof raw.match === 'function' ? raw.match : null,
      priority: Number.isFinite(priorityNum) ? priorityNum : 0,
      category: (typeof raw.category === 'string' && raw.category.trim()) ? raw.category.trim() : id,
      scope: (typeof raw.scope === 'string' && raw.scope.trim()) ? raw.scope.trim() : 'all',
      scopeLabel: (typeof raw.scopeLabel === 'string' && raw.scopeLabel.trim()) ? raw.scopeLabel.trim() : '',
      searchAliases: _normalizeSearchAliases(raw),
      title: typeof raw.title === 'string' ? raw.title : '',
      loaderLabel: (typeof raw.loaderLabel === 'function' || typeof raw.loaderLabel === 'string') ? raw.loaderLabel : null,
      scriptUrl: scriptResolver,
      prefetchUrls: raw.prefetchUrls || null,
      isDataReady: typeof raw.isDataReady === 'function' ? raw.isDataReady : null,
      onSyncData: typeof raw.onSyncData === 'function'
        ? raw.onSyncData
        : (typeof raw.syncData === 'function' ? raw.syncData : null),
      render: typeof raw.render === 'function' ? raw.render : null,
      cleanup: typeof raw.cleanup === 'function' ? raw.cleanup : null,
      searchProvider: typeof raw.searchProvider === 'function'
        ? raw.searchProvider
        : (typeof raw.search === 'function' ? raw.search : null),
      scrollBehavior: raw.scrollBehavior === 'top' ? 'top' : 'restore',
      overrideBuiltIn: Boolean(raw.overrideBuiltIn),
      cleanupOnRouteChange: Boolean(raw.cleanupOnRouteChange),
      sidebarGroup: (raw.sidebarGroup && typeof raw.sidebarGroup === 'object' && !Array.isArray(raw.sidebarGroup))
        ? {
            id: (typeof raw.sidebarGroup.id === 'string' && _isSafePluginId(raw.sidebarGroup.id))
              ? raw.sidebarGroup.id.trim()
              : `group-${id}`,
            title: (typeof raw.sidebarGroup.title === 'string' && raw.sidebarGroup.title.trim())
              ? raw.sidebarGroup.title.trim()
              : ((typeof raw.title === 'string' && raw.title.trim()) ? raw.title.trim() : id),
            icon: typeof raw.sidebarGroup.icon === 'string' ? raw.sidebarGroup.icon : '',
            order: Number.isFinite(Number(raw.sidebarGroup.order)) ? Number(raw.sidebarGroup.order) : 100
          }
        : null,
      sidebarItems: (typeof raw.sidebarItems === 'function' || Array.isArray(raw.sidebarItems)) ? raw.sidebarItems : null,
      mobileNav: (raw.mobileNav && typeof raw.mobileNav === 'object' && !Array.isArray(raw.mobileNav))
        ? Object.assign({}, raw.mobileNav)
        : null,
      progressCount: (Number.isFinite(Number(raw.progressCount)) && Number(raw.progressCount) >= 0)
        ? Math.floor(Number(raw.progressCount))
        : ((Number.isFinite(Number(raw.totalModules)) && Number(raw.totalModules) >= 0)
            ? Math.floor(Number(raw.totalModules))
            : 0),
      directCommands: (typeof raw.directCommands === 'function' || Array.isArray(raw.directCommands)) ? raw.directCommands : null,
      matchCommand: typeof raw.matchCommand === 'function' ? raw.matchCommand : null,
      navWeight: Number.isFinite(Number(raw.navWeight)) ? Number(raw.navWeight) : null,
      extractNumber: typeof raw.extractNumber === 'function' ? raw.extractNumber : null,
      meta: (raw.meta && typeof raw.meta === 'object') ? Object.assign({}, raw.meta) : null,
      _seq: ++_registrySeq
    };
  }

  function _matchesDescriptor(desc, cleanId) {
    if (!desc || !cleanId) return false;
    if (typeof desc.match === 'function') {
      try {
        return Boolean(desc.match(cleanId));
      } catch (_err) {
        return false;
      }
    }
    if (_isRegExp(desc.routePattern)) {
      desc.routePattern.lastIndex = 0;
      if (desc.routePattern.test(cleanId)) return true;
    }
    if (desc.prefixes.length > 0 && desc.prefixes.some(p => cleanId.startsWith(p))) {
      return true;
    }
    return cleanId === desc.id;
  }

  function _isBuiltInRoute(id) {
    if (!id || typeof id !== 'string') return false;
    return /^(?:bai|lesson|quiz|kaiwa|dokkai|kanji|radicals)-/.test(id)
      || id.startsWith('dokkai')
      || id.startsWith('radicals')
      || id.startsWith('kanji')
      || id === 'mazii-dict'
      || id.startsWith('mazii-dict')
      || id === 'master-hub'
      || id === 'conjugation-lab'
      || id === 'mistake-notebook'
      || id === 'reference-hub'
      || id === 'analytics-hub'
      || id === 'streak-zen'
      || id.startsWith('master-hub-')
      || id.startsWith('ref-')
      || id === 'exam'
      || id.startsWith('exam-')
      || id.startsWith('de-thi')
      || id.startsWith('exam/');
  }

  const NavigationEngine = {
    registerModule(idOrDescriptor, maybeDescriptor) {
      const normalized = _normalizeDescriptor(idOrDescriptor, maybeDescriptor);
      if (!normalized) return null;
      _moduleRegistry.set(normalized.id, normalized);
      return _cloneDescriptor(normalized);
    },

    unregisterModule(id) {
      if (!_isSafePluginId(id)) return false;
      return _moduleRegistry.delete(id.trim());
    },

    getRegisteredModules() {
      return Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq))
        .map(d => _cloneDescriptor(d));
    },

    _resolveDescriptorInternal(routeId) {
      const cleanId = _normalizeRouteId(routeId);
      if (!cleanId) return null;
      const sorted = Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq));
      for (const desc of sorted) {
        if (_matchesDescriptor(desc, cleanId)) {
          return desc;
        }
      }
      return null;
    },

    resolveModuleDescriptor(routeId) {
      return _cloneDescriptor(this._resolveDescriptorInternal(routeId));
    },

    getRegisteredScriptUrl(routeId) {
      const cleanId = _normalizeRouteId(routeId);
      if (!cleanId) return null;
      const desc = this._resolveDescriptorInternal(cleanId);
      if (!desc || !desc.scriptUrl) return null;
      if (_isBuiltInRoute(cleanId) && !desc.overrideBuiltIn) return null;
      if (typeof desc.scriptUrl === 'function') {
        try {
          const url = desc.scriptUrl(cleanId);
          return (typeof url === 'string' && url.trim()) ? url.trim() : null;
        } catch (_err) {
          return null;
        }
      }
      return typeof desc.scriptUrl === 'string' ? desc.scriptUrl : null;
    },

    getRegisteredLoaderLabel(routeId) {
      const cleanId = _normalizeRouteId(routeId);
      if (!cleanId) return null;
      const desc = this._resolveDescriptorInternal(cleanId);
      if (!desc) return null;
      if (_isBuiltInRoute(cleanId) && !desc.overrideBuiltIn) return null;
      const num = this.extractLessonNumber(cleanId);
      if (typeof desc.loaderLabel === 'function') {
        try {
          const label = desc.loaderLabel(cleanId, num);
          if (typeof label === 'string' && label.trim()) return label.trim();
        } catch (_err) {
          return desc.category || cleanId;
        }
      }
      if (typeof desc.loaderLabel === 'string' && desc.loaderLabel.trim()) {
        return desc.loaderLabel.trim();
      }
      if (typeof desc.title === 'string' && desc.title.trim()) {
        return desc.title.trim();
      }
      return desc.category || cleanId;
    },

    resolveSearchScope(token) {
      if (!token || typeof token !== 'string') return null;
      const cleanToken = token.trim().toLowerCase();
      if (!cleanToken) return null;
      const sorted = Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq));
      for (const desc of sorted) {
        if (desc.scope && desc.scope !== 'all') {
          if (`@${desc.scope.toLowerCase()}` === cleanToken) return desc.scope;
        }
        if (Array.isArray(desc.searchAliases) && desc.searchAliases.includes(cleanToken)) {
          return (desc.scope && desc.scope !== 'all') ? desc.scope : desc.id;
        }
      }
      return null;
    },

    getRegisteredSearchScopes() {
      const seen = new Set();
      const out = [];
      const sorted = Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq));
      for (const desc of sorted) {
        if (!desc.scope || desc.scope === 'all' || seen.has(desc.scope)) continue;
        seen.add(desc.scope);
        out.push({
          id: desc.scope,
          label: desc.scopeLabel || desc.title || desc.category || desc.scope
        });
      }
      return out;
    },

    getRegisteredPrefetchUrls() {
      const seen = new Set();
      const sorted = Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq));
      for (const desc of sorted) {
        let rawList = null;
        if (typeof desc.prefetchUrls === 'function') {
          try { rawList = desc.prefetchUrls(); } catch (_err) { rawList = null; }
        } else if (Array.isArray(desc.prefetchUrls)) {
          rawList = desc.prefetchUrls;
        }
        if (Array.isArray(rawList)) {
          rawList.forEach(u => {
            if (typeof u === 'string' && u.trim()) seen.add(u.trim());
          });
        }
      }
      return Array.from(seen);
    },

    runRegisteredDataSync(context) {
      const ctx = context || root;
      let count = 0;
      const sorted = Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq));
      for (const desc of sorted) {
        if (typeof desc.onSyncData !== 'function') continue;
        try {
          desc.onSyncData(ctx);
          count++;
        } catch (err) {
          console.warn(`[ModuleRegistry] Lỗi đồng bộ dữ liệu cho ${desc.id}:`, err);
        }
      }
      return count;
    },

    runRegisteredCleanups(nextRouteId, prevRouteId, context) {
      const ctx = context || root;
      const nextClean = _normalizeRouteId(nextRouteId);
      const prevClean = _normalizeRouteId(prevRouteId);
      if (!prevClean || prevClean === nextClean) return 0;

      const nextDesc = nextClean ? this._resolveDescriptorInternal(nextClean) : null;
      let count = 0;
      const sorted = Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq));

      for (const desc of sorted) {
        if (typeof desc.cleanup !== 'function') continue;
        if (!_matchesDescriptor(desc, prevClean)) continue;
        if (nextDesc && nextDesc.id === desc.id && !desc.cleanupOnRouteChange) continue;
        try {
          desc.cleanup(nextClean, prevClean, ctx);
          count++;
        } catch (err) {
          console.warn(`[ModuleRegistry] Lỗi cleanup cho ${desc.id}:`, err);
        }
      }
      return count;
    },

    runRegisteredSearchProviders(searchContext) {
      if (!searchContext || typeof searchContext !== 'object') return [];
      const collected = [];
      const sorted = Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq));

      for (const desc of sorted) {
        if (typeof desc.searchProvider !== 'function') continue;
        let items = null;
        try {
          items = desc.searchProvider(searchContext);
        } catch (err) {
          console.warn(`[ModuleRegistry] Lỗi searchProvider cho ${desc.id}:`, err);
          continue;
        }
        if (!Array.isArray(items)) continue;
        for (const item of items) {
          if (!item || typeof item !== 'object') continue;
          if (!item.title || !item.targetId) continue;
          collected.push({
            category: item.category || desc.category || desc.title || 'Mở rộng',
            scope: item.scope || desc.scope || 'all',
            title: String(item.title),
            sub: item.sub ? String(item.sub) : '',
            targetId: String(item.targetId),
            highlight: item.highlight ? String(item.highlight) : '',
            score: Number.isFinite(Number(item.score)) ? Number(item.score) : 100
          });
        }
      }
      return collected;
    },

    getRegisteredSidebarGroups(currentActiveId, context) {
      const ctx = context || root;
      const groupsById = new Map();
      const sorted = Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq));

      for (const desc of sorted) {
        if (!desc.sidebarGroup && !desc.sidebarItems) continue;
        let rawItems = null;
        if (typeof desc.sidebarItems === 'function') {
          try {
            rawItems = desc.sidebarItems(currentActiveId, ctx);
          } catch (err) {
            console.warn(`[ModuleRegistry] Lỗi sidebarItems cho ${desc.id}:`, err);
            continue;
          }
        } else if (Array.isArray(desc.sidebarItems)) {
          rawItems = desc.sidebarItems;
        }
        if (!Array.isArray(rawItems) || rawItems.length === 0) continue;

        const gConf = desc.sidebarGroup || {
          id: `group-${desc.id}`,
          title: desc.title || desc.category || desc.id,
          icon: '',
          order: 100
        };
        if (!groupsById.has(gConf.id)) {
          groupsById.set(gConf.id, {
            id: gConf.id,
            title: gConf.title,
            icon: gConf.icon,
            order: gConf.order,
            items: []
          });
        }
        const targetGroup = groupsById.get(gConf.id);
        const seenItemIds = new Set(targetGroup.items.map(it => it.id));
        for (const rawItem of rawItems) {
          if (!rawItem || typeof rawItem !== 'object' || !rawItem.id) continue;
          const itemId = String(rawItem.id).trim();
          if (!itemId || UNSAFE_REGISTRY_IDS.has(itemId) || seenItemIds.has(itemId)) continue;
          seenItemIds.add(itemId);
          targetGroup.items.push({
            id: itemId,
            label: String(rawItem.label || rawItem.title || itemId),
            sub: String(rawItem.sub || desc.category || 'Mở rộng'),
            icon: typeof rawItem.icon === 'string' ? rawItem.icon : '',
            isCurrent: Boolean(rawItem.isCurrent) || (itemId === currentActiveId)
          });
        }
      }

      return Array.from(groupsById.values())
        .filter(g => g.items.length > 0)
        .sort((a, b) => (a.order - b.order));
    },

    getRegisteredSidebarSignature() {
      const sorted = Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq));
      return sorted
        .filter(d => d.sidebarGroup || d.sidebarItems)
        .map(d => {
          const itemSig = Array.isArray(d.sidebarItems)
            ? d.sidebarItems.map(it => (it && it.id ? it.id : '')).join(',')
            : (typeof d.sidebarItems === 'function' ? `fn:${d._seq}` : '0');
          return `${d.id}:${d.sidebarGroup ? d.sidebarGroup.id : ''}:${itemSig}`;
        })
        .join('|');
    },

    getRegisteredProgressCount() {
      let extra = 0;
      for (const desc of _moduleRegistry.values()) {
        if (desc.overrideBuiltIn) continue;
        if (Number.isFinite(desc.progressCount) && desc.progressCount > 0) {
          extra += desc.progressCount;
        }
      }
      return extra;
    },

    getRegisteredMobileNavInfo(routeId, lastLessonNum = 1) {
      const cleanId = _normalizeRouteId(routeId);
      if (!cleanId) return null;
      const desc = this._resolveDescriptorInternal(cleanId);
      if (!desc) return null;
      if (_isBuiltInRoute(cleanId) && !desc.overrideBuiltIn) return null;

      const info = {
        activeIndex: 0,
        hideBottomNav: false,
        navType: null,
        desc
      };

      if (desc.mobileNav && typeof desc.mobileNav === 'object') {
        if (desc.mobileNav.hideBottomNav) info.hideBottomNav = true;
        if (Number.isInteger(desc.mobileNav.tabIndex) && desc.mobileNav.tabIndex >= 0 && desc.mobileNav.tabIndex <= 4) {
          info.activeIndex = desc.mobileNav.tabIndex;
        } else if (typeof desc.mobileNav.resolveIndex === 'function') {
          try {
            const idx = Number(desc.mobileNav.resolveIndex(cleanId, lastLessonNum));
            if (Number.isInteger(idx) && idx >= 0 && idx <= 4) info.activeIndex = idx;
          } catch (_err) {}
        }
        if (typeof desc.mobileNav.navType === 'string') {
          info.navType = desc.mobileNav.navType;
        }
      }
      return info;
    },

    resolveRegisteredDirectCommand(normQuery) {
      if (!normQuery || typeof normQuery !== 'string') return null;
      const cleanNorm = normQuery.trim().toLowerCase();
      if (!cleanNorm) return null;
      const sorted = Array.from(_moduleRegistry.values())
        .sort((a, b) => (b.priority - a.priority) || (a._seq - b._seq));

      for (const desc of sorted) {
        if (typeof desc.matchCommand === 'function') {
          try {
            const cmd = desc.matchCommand(cleanNorm);
            if (cmd && typeof cmd === 'object' && cmd.targetId && cmd.title) {
              return {
                targetId: String(cmd.targetId),
                title: String(cmd.title),
                category: String(cmd.category || desc.category || 'Điều Hướng Nhanh'),
                badge: String(cmd.badge || desc.title || desc.id)
              };
            }
          } catch (err) {
            console.warn(`[ModuleRegistry] Lỗi matchCommand cho ${desc.id}:`, err);
          }
        }
        const patterns = typeof desc.directCommands === 'function'
          ? (() => { try { return desc.directCommands(cleanNorm); } catch (_e) { return null; } })()
          : desc.directCommands;
        if (Array.isArray(patterns)) {
          for (const rule of patterns) {
            if (!rule || !rule.pattern) continue;
            if (_isRegExp(rule.pattern)) rule.pattern.lastIndex = 0;
            const m = _isRegExp(rule.pattern) ? cleanNorm.match(rule.pattern) : null;
            if (!m) continue;
            if (typeof rule.build === 'function') {
              try {
                const cmd = rule.build(m, cleanNorm);
                if (cmd && cmd.targetId && cmd.title) {
                  return {
                    targetId: String(cmd.targetId),
                    title: String(cmd.title),
                    category: String(cmd.category || desc.category || 'Điều Hướng Nhanh'),
                    badge: String(cmd.badge || desc.title || desc.id)
                  };
                }
              } catch (_e) {}
            }
          }
        }
      }
      return null;
    },
    /**
     * Nạp một file script bất đồng bộ (tránh trùng lặp, hỗ trợ Promise)
     */
    loadScriptAsync(src, onSync) {
      if (!src) return Promise.resolve();
      if (_loadedScriptUrls.has(src)) return Promise.resolve();
      if (_loadingScriptPromises.has(src)) return _loadingScriptPromises.get(src);

      const promise = new Promise((resolve) => {
        if (typeof document === 'undefined' || !document.createElement) {
          _loadedScriptUrls.add(src);
          if (typeof onSync === 'function') onSync();
          resolve();
          return;
        }

        const existing = (typeof document.querySelector === 'function')
          ? document.querySelector(`script[src*="${src}"]`)
          : null;
        if (existing) {
          _loadedScriptUrls.add(src);
          if (typeof onSync === 'function') onSync();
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
          if (typeof onSync === 'function') onSync();
          resolve();
        };
        script.onerror = (err) => {
          _loadingScriptPromises.delete(src);
          console.warn(`[NavigationEngine] Không thể nạp script ${src}:`, err);
          resolve();
        };
        document.head.appendChild(script);
      });

      _loadingScriptPromises.set(src, promise);
      return promise;
    },

    /**
     * Bóc tách số thứ tự bài học từ chuỗi định danh (bai-1, quiz-25, dokkai-50, kanji-30)
     */
    extractLessonNumber(id) {
      const cleanId = _normalizeRouteId(id);
      if (!cleanId) return 1;
      const m = cleanId.match(/^(?:bai|lesson|quiz|kaiwa|dokkai|kanji|radicals)[^\d]*(\d+)/i);
      if (m) return parseInt(m[1], 10);
      const desc = this._resolveDescriptorInternal(cleanId);
      if (desc) {
        if (typeof desc.extractNumber === 'function') {
          try {
            const customNum = parseInt(desc.extractNumber(cleanId), 10);
            if (Number.isFinite(customNum) && customNum > 0) return customNum;
          } catch (_err) {}
        }
        const pluginEndNum = cleanId.match(/-(\d+)$/);
        if (pluginEndNum) return parseInt(pluginEndNum[1], 10);
        const pluginMidNum = cleanId.match(/(?:^|-)(\d+)(?:-|$)/);
        if (pluginMidNum) return parseInt(pluginMidNum[1], 10);
      }
      return 1;
    },

    /**
     * Phân loại danh mục module
     */
    getModuleCategory(id) {
      const cleanId = _normalizeRouteId(id);
      if (!cleanId) return 'unknown';
      const desc = this._resolveDescriptorInternal(cleanId);
      if (desc && desc.overrideBuiltIn && desc.category) return desc.category;
      if (cleanId.startsWith('bai-') || cleanId.startsWith('lesson-')) return 'lesson';
      if (cleanId.startsWith('quiz-')) return 'quiz';
      if (cleanId.startsWith('kaiwa-')) return 'kaiwa';
      if (cleanId.startsWith('dokkai-')) return 'dokkai';
      if (cleanId.startsWith('kanji-')) return 'kanji';
      if (cleanId.startsWith('radicals-')) return 'radicals';
      if (cleanId === 'mazii-dict' || cleanId.startsWith('mazii-dict')) return 'mazii';
      if (
        cleanId === 'master-hub' || cleanId === 'conjugation-lab' || cleanId === 'mistake-notebook'
        || cleanId === 'reference-hub' || cleanId === 'analytics-hub' || cleanId === 'streak-zen'
        || cleanId.startsWith('master-hub-') || cleanId.startsWith('ref-')
      ) return 'master-hub';
      if (cleanId === 'exam' || cleanId.startsWith('exam-') || cleanId.startsWith('de-thi') || cleanId.startsWith('exam/')) return 'exam';
      if (desc && desc.category) return desc.category;
      return 'other';
    },

    /**
     * Kiểm tra xem dữ liệu của module đã có sẵn trong bộ nhớ RAM hay chưa
     */
    isModuleDataReady(id, context) {
      const cleanId = _normalizeRouteId(id);
      if (!cleanId) return true;
      const ctx = context || root;
      const desc = this._resolveDescriptorInternal(cleanId);

      if (desc && desc.overrideBuiltIn && typeof desc.isDataReady === 'function') {
        try {
          return Boolean(desc.isDataReady(cleanId, ctx));
        } catch (_err) {
          return false;
        }
      }

      const lm = cleanId.match(/^(?:bai|lesson)-(\d+)$/);
      if (lm) {
        const list = Array.isArray(ctx.lessonsData) ? ctx.lessonsData : [];
        return list.some(l => l && (l.id === `bai-${lm[1]}` || l.id === `lesson-${lm[1]}`));
      }

      const qm = cleanId.match(/^quiz-(\d+)$/);
      if (qm) {
        const map = ctx.practiceQuizData || {};
        return Boolean(map[cleanId] && Array.isArray(map[cleanId]) && map[cleanId].length > 0);
      }

      const kwm = cleanId.match(/^kaiwa-(\d+)$/);
      if (kwm) {
        const kMap = ctx.KAIWA_DATA || {};
        return Boolean(kMap[cleanId] && Array.isArray(kMap[cleanId].dialogue) && kMap[cleanId].dialogue.length > 0);
      }

      if (cleanId.startsWith('dokkai')) {
        const dList = Array.isArray(ctx.dokkaiData) ? ctx.dokkaiData : [];
        return dList.length > 0;
      }

      if (cleanId.startsWith('radicals')) {
        const rList = Array.isArray(ctx.radicalsData) ? ctx.radicalsData : [];
        return rList.length > 0;
      }

      if (cleanId.startsWith('kanji')) {
        const kList = Array.isArray(ctx.kanjiLessonsData) ? ctx.kanjiLessonsData : [];
        const km = cleanId.match(/^(?:kanji)[^\d]*(\d+)/i);
        if (km) {
          const num = parseInt(km[1], 10);
          return kList.some(k => k && (k.lesson === num || k.id === cleanId || k.id === `kanji-${num}`));
        }
        return kList.length > 0;
      }

      if (_isBuiltInRoute(cleanId)) {
        return true;
      }

      if (desc && typeof desc.isDataReady === 'function') {
        try {
          return Boolean(desc.isDataReady(cleanId, ctx));
        } catch (_err) {
          return false;
        }
      }

      return true;
    },

    /**
     * Đảm bảo gói dữ liệu của module (cùng các companion chunk nếu có) đã được tải
     */
    ensureModuleDataLoaded(id, options = {}) {
      const cleanId = _normalizeRouteId(id);
      const syncCallback = () => {
        if (typeof options.onSync === 'function') {
          options.onSync();
        }
        if (!options.syncsPlugins) {
          this.runRegisteredDataSync(options.context);
        }
      };

      const companionUrls = (typeof options.getCompanionUrls === 'function')
        ? (options.getCompanionUrls(cleanId) || []).filter(Boolean)
        : [];
      const loadCompanions = () => {
        if (companionUrls.length === 0) return Promise.resolve();
        return Promise.all(
          companionUrls.map(u => this.loadScriptAsync(u, syncCallback).catch(() => null))
        );
      };

      if (this.isModuleDataReady(cleanId, options.context)) {
        return loadCompanions();
      }

      let url = null;
      if (typeof options.getUrl === 'function') {
        url = options.getUrl(cleanId);
      } else {
        url = this.getRegisteredScriptUrl(cleanId);
        if (!url && root.CURRICULUM_MANIFEST) {
          if (typeof root.CURRICULUM_MANIFEST.resolveChunkUrl === 'function') {
            url = root.CURRICULUM_MANIFEST.resolveChunkUrl(cleanId);
          } else if (typeof root.CURRICULUM_MANIFEST.getScriptUrl === 'function') {
            url = root.CURRICULUM_MANIFEST.getScriptUrl(cleanId);
          }
        }
      }

      if (!url) {
        return loadCompanions();
      }

      return Promise.all([
        this.loadScriptAsync(url, syncCallback),
        loadCompanions()
      ]);
    },

    /**
     * Lưu vị trí cuộn trang của module
     */
    saveModuleScroll(moduleId, scrollY) {
      if (!moduleId) return;
      _moduleScrollPositions.set(moduleId, Math.max(0, scrollY || 0));
    },

    /**
     * Lấy vị trí cuộn trang đã lưu của module
     */
    getModuleScroll(moduleId) {
      if (!moduleId) return 0;
      return _moduleScrollPositions.get(moduleId) || 0;
    },

    /**
     * Xóa toàn bộ lịch sử cuộn
     */
    clearScrollPositions() {
      _moduleScrollPositions.clear();
    },

    /**
     * Khôi phục vị trí cuộn mượt mà với cơ chế đa nhịp (multi-tick delay)
     */
    restoreScrollPosition(targetScroll, customElements = {}) {
      _scrollRestoreTimeouts.forEach(t => clearTimeout(t));
      _scrollRestoreTimeouts = [];

      const mainContent = customElements.mainContent || (typeof document !== 'undefined' ? document.getElementById('main-content') : null);
      const win = customElements.window || (typeof window !== 'undefined' ? window : null);
      const safeScroll = Math.max(0, targetScroll || 0);

      _isRestoringScroll = true;

      const applyPos = () => {
        if (mainContent) {
          mainContent.scrollTop = safeScroll;
        }
        if (win && typeof win.scrollTo === 'function') {
          win.scrollTo({ top: safeScroll, behavior: 'instant' });
        } else if (typeof document !== 'undefined' && document.documentElement) {
          document.documentElement.scrollTop = safeScroll;
        }
      };

      applyPos();
      const t1 = setTimeout(() => { applyPos(); }, 30);
      const t2 = setTimeout(() => { applyPos(); }, 120);
      const t3 = setTimeout(() => {
        applyPos();
        _isRestoringScroll = false;
      }, 260);

      _scrollRestoreTimeouts.push(t1, t2, t3);
    },

    clearScrollRestoreTimers() {
      _scrollRestoreTimeouts.forEach(t => clearTimeout(t));
      _scrollRestoreTimeouts = [];
      _isRestoringScroll = false;
    },

    /**
     * Kiểm tra xem hệ thống có đang trong tiến trình phục hồi vị trí cuộn hay không
     */
    isRestoringScroll() {
      return _isRestoringScroll;
    }
  };

  NavigationEngine.ModuleRegistry = {
    registerModule: NavigationEngine.registerModule.bind(NavigationEngine),
    unregisterModule: NavigationEngine.unregisterModule.bind(NavigationEngine),
    getRegisteredModules: NavigationEngine.getRegisteredModules.bind(NavigationEngine),
    resolveModuleDescriptor: NavigationEngine.resolveModuleDescriptor.bind(NavigationEngine),
    getRegisteredScriptUrl: NavigationEngine.getRegisteredScriptUrl.bind(NavigationEngine),
    getRegisteredLoaderLabel: NavigationEngine.getRegisteredLoaderLabel.bind(NavigationEngine),
    getRegisteredPrefetchUrls: NavigationEngine.getRegisteredPrefetchUrls.bind(NavigationEngine),
    resolveSearchScope: NavigationEngine.resolveSearchScope.bind(NavigationEngine),
    getRegisteredSearchScopes: NavigationEngine.getRegisteredSearchScopes.bind(NavigationEngine),
    runRegisteredDataSync: NavigationEngine.runRegisteredDataSync.bind(NavigationEngine),
    runRegisteredCleanups: NavigationEngine.runRegisteredCleanups.bind(NavigationEngine),
    runRegisteredSearchProviders: NavigationEngine.runRegisteredSearchProviders.bind(NavigationEngine),
    getRegisteredSidebarGroups: NavigationEngine.getRegisteredSidebarGroups.bind(NavigationEngine),
    getRegisteredSidebarSignature: NavigationEngine.getRegisteredSidebarSignature.bind(NavigationEngine),
    getRegisteredProgressCount: NavigationEngine.getRegisteredProgressCount.bind(NavigationEngine),
    getRegisteredMobileNavInfo: NavigationEngine.getRegisteredMobileNavInfo.bind(NavigationEngine),
    resolveRegisteredDirectCommand: NavigationEngine.resolveRegisteredDirectCommand.bind(NavigationEngine),
    clear() { _moduleRegistry.clear(); }
  };

  // Xuất bản đa môi trường UMD
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = NavigationEngine;
  }
  if (root) {
    root.NavigationEngine = NavigationEngine;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));

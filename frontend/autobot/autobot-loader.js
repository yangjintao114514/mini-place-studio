// Built-In WPlace AutoBOT Loader for Mini-Place Webpage (100% Extension-Free!)
(function () {
  if (window.__AUTOBOT_WEB_LOADER_READY__) return;
  window.__AUTOBOT_WEB_LOADER_READY__ = true;
  document.documentElement.dataset.autobotBuiltin = 'true';

  const BASE = window.__AUTOBOT_BASE_URL__ || './autobot';
  const VER = 'v=20261124';
  window.__AUTOBOT_BASE_URL__ = BASE;

  let resourcesLoaded = false;
  let depsLoaded = false;
  let bridgeLoaded = false;

  async function loadScriptOnce(id, url) {
    if (document.getElementById(id)) return true;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
    const code = await res.text();
    const s = document.createElement('script');
    s.id = id;
    s.textContent = code;
    document.head.appendChild(s);
    return true;
  }

  async function ensureResources() {
    if (resourcesLoaded) return;
    window.AUTOBOT_THEMES = window.AUTOBOT_THEMES || {};
    window.AUTOBOT_LANGUAGES = window.AUTOBOT_LANGUAGES || {};
    window.loadedTranslations = window.loadedTranslations || {};

    const themeFiles = [
      ['auto-image-styles.css', 'auto-image-styles.css'],
      ['edit-panel.css', 'edit-panel.css'],
      ['acrylic.css', 'themes/acrylic.css'],
      ['classic-light.css', 'themes/classic-light.css'],
      ['classic.css', 'themes/classic.css'],
      ['neon.css', 'themes/neon.css'],
      ['neon-cyan.css', 'themes/neon-cyan.css'],
      ['neon-light.css', 'themes/neon-light.css']
    ];

    const langFiles = [
      'zh-CN.json', 'zh-TW.json', 'en.json', 'ja.json', 'ko.json',
      'de.json', 'es.json', 'fr.json', 'id.json', 'pt.json',
      'ru.json', 'tr.json', 'uk.json', 'vi.json'
    ];

    await Promise.all([
      ...themeFiles.map(async ([name, rel]) => {
        try {
          const r = await fetch(`${BASE}/${rel}?${VER}`);
          if (r.ok) { const txt = await r.text(); window.AUTOBOT_THEMES[name] = txt; if (name === 'acrylic.css') window.AUTOBOT_THEMES['acrylics.css'] = txt; }
        } catch {}
      }),
      ...langFiles.map(async (lf) => {
        try {
          const r = await fetch(`${BASE}/lang/${lf}?${VER}`);
          if (r.ok) {
            const json = await r.json();
            window.AUTOBOT_LANGUAGES[lf] = json;
            window.loadedTranslations[lf.replace('.json', '')] = json;
          }
        } catch {}
      })
    ]);

    if (window.AUTOBOT_THEMES['auto-image-styles.css'] && !document.getElementById('autobot-auto-image-styles')) {
      const st = document.createElement('style');
      st.id = 'autobot-auto-image-styles';
      st.textContent = window.AUTOBOT_THEMES['auto-image-styles.css'];
      document.head.appendChild(st);
    }
    if (window.AUTOBOT_THEMES['edit-panel.css'] && !document.getElementById('edit-panel-stylesheet')) {
      const ep = document.createElement('style');
      ep.id = 'edit-panel-stylesheet';
      ep.textContent = window.AUTOBOT_THEMES['edit-panel.css'];
      document.head.appendChild(ep);
    }

    window.getLanguage = function (lang = 'zh-CN') {
      const exact = window.AUTOBOT_LANGUAGES[lang + '.json'];
      if (exact) return exact;
      const match = Object.keys(window.AUTOBOT_LANGUAGES).find(f => f.toLowerCase().startsWith(lang.toLowerCase() + '-'));
      if (match) return window.AUTOBOT_LANGUAGES[match];
      return window.AUTOBOT_LANGUAGES['zh-CN.json'] || window.AUTOBOT_LANGUAGES['en.json'] || {};
    };

    window.applyTheme = function (themeName) {
      const key = themeName.endsWith('.css') ? themeName : (themeName + '.css');
      const css = window.AUTOBOT_THEMES[key];
      if (!css) return false;
      const old = document.getElementById('autobot-theme');
      if (old) old.remove();
      const st = document.createElement('style');
      st.id = 'autobot-theme';
      st.textContent = css;
      document.head.appendChild(st);
      if (window.AUTOBOT_THEMES['edit-panel.css']) {
        const oldEp = document.getElementById('edit-panel-stylesheet');
        if (oldEp) oldEp.remove();
        const ep = document.createElement('style');
        ep.id = 'edit-panel-stylesheet';
        ep.textContent = window.AUTOBOT_THEMES['edit-panel.css'];
        document.head.appendChild(ep);
      }
      return true;
    };

    resourcesLoaded = true;
  }

  async function ensureBridge() {
    if (bridgeLoaded && window.MiniPlaceBridge) return;
    await loadScriptOnce('autobot-mp-bridge', `${BASE}/scripts/mini-place-bridge.js?${VER}`);
    bridgeLoaded = true;
  }

  async function ensureCoreDeps() {
    if (depsLoaded && window.WPlaceImageProcessor && window.WPlaceOverlayManager && window.globalUtilsManager) return;
    await ensureBridge();
    await loadScriptOnce('autobot-dep-imgproc', `${BASE}/scripts/image-processor.js?${VER}`);
    await loadScriptOnce('autobot-dep-overlay', `${BASE}/scripts/overlay-manager.js?${VER}`);
    await loadScriptOnce('autobot-dep-utils', `${BASE}/scripts/utils-manager.js?${VER}`);
    depsLoaded = true;
  }

  async function launchAutoBotScript(scriptName) {
    await ensureBridge();
    await ensureResources();
    const normalized = (scriptName === 'Script-manager-fixed.js') ? 'Script-manager.js' : scriptName;
    if (normalized === 'Auto-Image.js' || normalized === 'Art-Extractor.js' || normalized === 'Auto-Repair.js') {
      await ensureCoreDeps();
    }
    const url = (normalized === 'Script-manager.js') ? `${BASE}/Script-manager.js?${VER}` : `${BASE}/scripts/${normalized}?${VER}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Cannot load ${url}`);
    const code = await res.text();
    const s = document.createElement('script');
    s.textContent = code;
    document.head.appendChild(s);
    s.remove();
  }

  window.launchAutoBotScript = launchAutoBotScript;

  window.addEventListener('autobot-execute-script', async (ev) => {
    const scriptName = ev?.detail?.scriptName;
    if (!scriptName) return;
    try {
      await launchAutoBotScript(scriptName);
    } catch (err) {
      console.error('Failed to launch AutoBOT script:', err);
    }
  });

  // Preload bridge immediately so dynamic 256-color bridge & hooks are active right away
  ensureBridge().catch((e) => console.warn('Bridge init deferred:', e));
})();

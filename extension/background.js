// Background service worker for WPlace AutoBOT (Mini-Place Edition)
let cachedResources = null;

async function loadExtensionResources() {
  if (cachedResources) return cachedResources;
  const resources = { themes: {}, languages: {} };

  const themeFiles = [
    'auto-image-styles.css',
    'edit-panel.css',
    'themes/acrylic.css',
    'themes/acrylics.css',
    'themes/classic-light.css',
    'themes/classic.css',
    'themes/neon.css',
    'themes/neon-cyan.css',
    'themes/neon-light.css'
  ];

  for (const tf of themeFiles) {
    try {
      const res = await fetch(chrome.runtime.getURL(tf));
      if (res.ok) {
        resources.themes[tf.split('/').pop()] = await res.text();
      }
    } catch {}
  }

  const langFiles = [
    'de.json', 'en.json', 'es.json', 'fr.json', 'id.json',
    'ja.json', 'ko.json', 'pt.json', 'ru.json', 'tr.json',
    'uk.json', 'vi.json', 'zh-CN.json', 'zh-TW.json'
  ];

  for (const lf of langFiles) {
    try {
      const res = await fetch(chrome.runtime.getURL('lang/' + lf));
      if (res.ok) {
        resources.languages[lf] = await res.json();
      }
    } catch {}
  }

  cachedResources = resources;
  return resources;
}

async function injectPlainScript(tabId, relativePath) {
  const res = await fetch(chrome.runtime.getURL(relativePath));
  if (!res.ok) return false;
  const code = await res.text();
  await chrome.scripting.executeScript({
    target: { tabId },
    world: 'MAIN',
    func: (src) => {
      const s = document.createElement('script');
      s.textContent = src;
      document.head.appendChild(s);
      s.remove();
    },
    args: [code]
  });
  return true;
}

async function executeLocalScript(scriptName, tabId) {
  // Always ensure MiniPlaceBridge is loaded first
  await injectPlainScript(tabId, 'scripts/mini-place-bridge.js');

  if (scriptName === 'Auto-Image.js' || scriptName === 'Art-Extractor.js' || scriptName === 'Auto-Repair.js') {
    await injectPlainScript(tabId, 'scripts/image-processor.js');
    await injectPlainScript(tabId, 'scripts/overlay-manager.js');
    await injectPlainScript(tabId, 'scripts/utils-manager.js');
  }

  const normalized = (scriptName === 'Script-manager-fixed.js') ? 'Script-manager.js' : scriptName;
  const relPath = (normalized === 'Script-manager.js') ? normalized : ('scripts/' + normalized);
  const res = await fetch(chrome.runtime.getURL(relPath));
  if (!res.ok) throw new Error('Script not found: ' + relPath);
  const scriptCode = await res.text();
  const resources = await loadExtensionResources();

  await chrome.scripting.executeScript({
    target: { tabId },
    world: 'MAIN',
    func: (code, themeCSS, languages) => {
      window.AUTOBOT_THEMES = themeCSS || {};
      window.AUTOBOT_LANGUAGES = languages || {};
      window.loadedTranslations = window.loadedTranslations || {};
      Object.entries(window.AUTOBOT_LANGUAGES).forEach(([fname, data]) => {
        window.loadedTranslations[fname.replace('.json', '')] = data;
      });

      if (themeCSS['auto-image-styles.css'] && !document.getElementById('autobot-auto-image-styles')) {
        const st = document.createElement('style');
        st.id = 'autobot-auto-image-styles';
        st.textContent = themeCSS['auto-image-styles.css'];
        document.head.appendChild(st);
      }
      if (themeCSS['edit-panel.css'] && !document.getElementById('edit-panel-stylesheet')) {
        const ep = document.createElement('style');
        ep.id = 'edit-panel-stylesheet';
        ep.textContent = themeCSS['edit-panel.css'];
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

      const s = document.createElement('script');
      s.textContent = code;
      document.head.appendChild(s);
      s.remove();
    },
    args: [scriptCode, resources.themes, resources.languages]
  });
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'executeScript') {
    (async () => {
      try {
        let tabId = msg.tabId || sender?.tab?.id;
        if (!tabId) {
          const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
          tabId = activeTab?.id;
        }
        if (!tabId) throw new Error('No target tab found');
        await executeLocalScript(msg.scriptName, tabId);
        sendResponse({ success: true });
      } catch (e) {
        sendResponse({ success: false, error: e.message });
      }
    })();
    return true;
  }
  if (msg.type === 'getAccounts') {
    chrome.storage.local.get(['mp_accounts'], (res) => {
      sendResponse({ accounts: res.mp_accounts || [] });
    });
    return true;
  }
});

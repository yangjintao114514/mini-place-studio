const AVAILABLE_SCRIPTS = [
  {
    name: 'Script-manager.js',
    displayName: '⚡ 工具箱主面板',
    description: '在画布中打开霓虹风格功能选择面板',
    filename: 'Script-manager.js',
    isPrimary: true
  },
  {
    name: 'Auto-Image.js',
    displayName: '🖼️ 自动画图',
    description: '上传图片、缩放抖动量化与自动逐格绘制',
    filename: 'Auto-Image.js'
  },
  {
    name: 'Auto-Repair.js',
    displayName: '🔧 自动修复',
    description: '加载提取的 JSON 作品，自动巡检修复被毁像素',
    filename: 'Auto-Repair.js'
  },
  {
    name: 'Art-Extractor.js',
    displayName: '🎨 画作提取',
    description: '框选画布任意区域并导出 JSON 作品文件',
    filename: 'Art-Extractor.js'
  }
];

document.addEventListener('DOMContentLoaded', async () => {
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');
  const scriptsList = document.getElementById('scriptsList');

  AVAILABLE_SCRIPTS.forEach((script) => {
    const div = document.createElement('div');
    div.className = 'script-item';
    if (script.isPrimary) {
      div.style.background = 'rgba(0,255,65,0.1)';
      div.style.boxShadow = '0 0 15px rgb(0 255 65 / 30%)';
    }
    div.innerHTML = `
      <div class="script-info-left">
        <div class="script-name">${script.displayName}</div>
        <div class="script-description">${script.description}</div>
      </div>
      <button class="btn btn-primary launch-btn" data-script="${script.filename}">
        <span class="icon">${script.isPrimary ? '⚡' : '▶'}</span>
        启动
      </button>
    `;
    scriptsList.appendChild(div);
  });

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const ok = tab && tab.url && (tab.url.includes('pages.dev') || tab.url.includes('localhost') || tab.url.includes('127.0.0.1'));
  if (ok) {
    statusDot.className = 'status-dot active';
    statusText.textContent = '已连接画布';
  } else {
    statusDot.className = 'status-dot error';
    statusText.textContent = '请先打开 Mini-Place';
  }

  scriptsList.addEventListener('click', async (e) => {
    const btn = e.target.closest('.launch-btn');
    if (!btn) return;
    const scriptName = btn.dataset.script;
    btn.disabled = true;
    statusText.textContent = '正在启动...';
    const res = await chrome.runtime.sendMessage({ action: 'executeScript', scriptName });
    statusText.textContent = res?.success ? '启动成功' : ('失败: ' + (res?.error || ''));
    setTimeout(() => { btn.disabled = false; }, 800);
  });
});

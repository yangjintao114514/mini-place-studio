// Content script for WPlace AutoBOT on Mini-Place
(function () {
  // Skip if webpage already has built-in AutoBOT button
  if (document.documentElement.dataset.autobotBuiltin === 'true') {
    console.log('WPlace AutoBOT is already built-in on this page; extension standing by for popup commands.');
  }

  let autobotButton = null;
  let currentScript = null;
  const DEFAULT_SCRIPT = 'Script-manager.js';

  const ROBOT_SVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style="width:20px;height:20px;">
      <path d="M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12A2,2 0 0,1 6,10M18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12A2,2 0 0,1 18,10M8,17.5H16V16H8V17.5Z"/>
    </svg>
  `;

  async function executeScript(scriptName) {
    if (currentScript) return;
    try {
      if (autobotButton) {
        autobotButton.style.opacity = '0.7';
        autobotButton.disabled = true;
      }
      currentScript = scriptName;
      const response = await chrome.runtime.sendMessage({
        action: 'executeScript',
        scriptName
      });
      if (!response || !response.success) {
        throw new Error(response?.error || 'Failed to execute script');
      }
      if (autobotButton) {
        autobotButton.style.borderColor = '#00ff41';
        autobotButton.style.boxShadow = '0 0 14px rgba(0,255,65,0.45)';
        setTimeout(resetButton, 1500);
      }
    } catch (err) {
      console.error('AutoBOT execution error:', err);
      resetButton();
    }
  }

  function resetButton() {
    currentScript = null;
    if (autobotButton) {
      autobotButton.innerHTML = ROBOT_SVG;
      autobotButton.style.opacity = '1';
      autobotButton.style.borderColor = '';
      autobotButton.style.boxShadow = '';
      autobotButton.disabled = false;
    }
  }

  window.addEventListener('autobot-execute-script', async (event) => {
    if (document.documentElement.dataset.autobotBuiltin === 'true') return;
    const { scriptName } = event.detail || {};
    if (!scriptName) return;
    await chrome.runtime.sendMessage({ action: 'executeScript', scriptName });
  });

  function createAutoButton() {
    if (document.getElementById('wplace-autobot-btn')) return;
    const menuContainer = document.querySelector('.side-tools');
    if (!menuContainer) {
      setTimeout(createAutoButton, 500);
      return;
    }
    autobotButton = document.createElement('button');
    autobotButton.id = 'wplace-autobot-btn';
    autobotButton.className = 'icon-btn';
    autobotButton.title = 'WPlace AutoBOT 启动器';
    autobotButton.innerHTML = ROBOT_SVG;
    autobotButton.style.color = '#4ade80';
    autobotButton.addEventListener('click', () => executeScript(DEFAULT_SCRIPT));
    menuContainer.appendChild(autobotButton);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createAutoButton);
  } else {
    createAutoButton();
  }
})();

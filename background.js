// QR-сканер: виділи код — фоновий скрипт
// Запуск: кнопка на панелі, Alt+Shift+Q або правий клік → «Сканувати QR-код».

const MENU_ID = 'scan-qr';

chrome.runtime.onInstalled.addListener(async () => {
  await chrome.contextMenus.removeAll();
  chrome.contextMenus.create({
    id: MENU_ID,
    title: 'Сканувати QR-код',
    contexts: ['page', 'image', 'link', 'selection', 'frame', 'editable', 'video', 'audio']
  });
});

// Знімки для окремої вкладки (PDF). Живуть кілька секунд: вкладка забирає знімок одразу після відкриття.
const shots = new Map();

async function openPage(tab, query) {
  await chrome.tabs.create({
    url: chrome.runtime.getURL('scan.html') + '?' + new URLSearchParams(query),
    windowId: tab.windowId, index: tab.index + 1, openerTabId: tab.id
  });
}

async function showBlocked(tab) {
  try {
    await chrome.action.setBadgeBackgroundColor({ color: '#d64545', tabId: tab.id });
    await chrome.action.setBadgeText({ text: '!', tabId: tab.id });
    await chrome.action.setTitle({ tabId: tab.id, title: 'На цій сторінці сканувати не можна. Відкрий звичайний сайт.' });
  } catch (e) {}
}

async function startScan(tab) {
  if (!tab || tab.id == null) return;

  // локальні файли браузер дозволяє лише з окремим перемикачем у налаштуваннях розширення
  if (/^file:/i.test(tab.url || '') && !(await chrome.extension.isAllowedFileSchemeAccess())) {
    await openPage(tab, { help: 'file', from: tab.id });
    return;
  }

  let shot;
  try {
    // знімок видимої частини вкладки — по ньому обводимо код
    shot = await chrome.tabs.captureVisibleTab(tab.windowId, { format: 'png' });
  } catch (err) {
    console.warn('QR-сканер:', err);
    await showBlocked(tab);
    return;
  }

  try {
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['jsQR.js', 'content.js'] });
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (img) => window.__qrLens && window.__qrLens.start(img),
      args: [shot]
    });
  } catch (err) {
    // у сторінку вбудуватися не можна (PDF тощо) — показуємо знімок у вкладці поруч
    const id = crypto.randomUUID();
    shots.set(id, shot);
    setTimeout(() => shots.delete(id), 20000);
    await openPage(tab, { shot: id, from: tab.id });
  }
}

chrome.action.onClicked.addListener(startScan);

chrome.commands.onCommand.addListener(async (command, tab) => {
  if (command !== 'scan-qr') return;
  if (!tab) [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  await startScan(tab);
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === MENU_ID) await startScan(tab);
});

// посилання відкриваємо з фонового скрипта, щоб сторінка не блокувала нову вкладку
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  (async () => {
    if (msg && msg.type === 'shot') {
      const shot = shots.get(msg.id) || null;
      shots.delete(msg.id);
      sendResponse({ shot });
      return;
    }
    if (msg && msg.type === 'open' && /^https?:\/\//i.test(msg.url)) {
      await chrome.tabs.create({ url: msg.url, index: sender.tab ? sender.tab.index + 1 : undefined });
    }
    sendResponse({ ok: true });
  })();
  return true;
});

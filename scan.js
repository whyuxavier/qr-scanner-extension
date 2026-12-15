// Окрема вкладка сканера: для PDF, куди шар вбудувати не можна, і підказка про доступ до файлів
(async () => {
  const q = new URLSearchParams(location.search);
  const from = Number(q.get('from'));

  // закрити цю вкладку й повернутися туди, звідки сканували
  async function back() {
    const me = await chrome.tabs.getCurrent();
    // якщо щойно відкрили посилання, лишаємо активною нову вкладку
    if (me.active) { try { await chrome.tabs.update(from, { active: true }) } catch (e) {} }
    await chrome.tabs.remove(me.id);
  }

  if (q.get('help') === 'file') {
    document.getElementById('help').hidden = false;
    document.getElementById('settings').addEventListener('click', () =>
      chrome.tabs.create({ url: 'chrome://extensions/?id=' + chrome.runtime.id }));
    return;
  }

  const res = await chrome.runtime.sendMessage({ type: 'shot', id: q.get('shot') });
  if (!res || !res.shot) return back();
  window.__qrLens.start(res.shot, { page: true, onClose: back });
})();

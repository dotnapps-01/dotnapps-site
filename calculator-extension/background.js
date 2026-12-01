chrome.runtime.onInstalled.addListener(() =>
  chrome.contextMenus.create({ id: 'open', title: 'Open PocketCalc on this page', contexts: ['all'] }));

chrome.contextMenus.onClicked.addListener(async (_info, tab) => {
  try {
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
  } catch {
    // Scripts can't run on New Tab, chrome:// or the Web Store, so open a small standalone window instead.
    await chrome.windows.create({ url: 'popup.html?fit', type: 'popup', width: 300, height: 480 });
  }
});

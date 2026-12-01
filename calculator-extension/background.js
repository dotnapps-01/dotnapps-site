chrome.runtime.onInstalled.addListener(() =>
  chrome.contextMenus.create({ id: 'open', title: 'Open PocketCalc on this page', contexts: ['all'] }));

chrome.contextMenus.onClicked.addListener(async (_info, tab) => {
  try {
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
  } catch {
    // Restricted page (chrome://, Web Store): show "!" on this tab's icon; it clears when the tab navigates.
    await chrome.action.setBadgeText({ tabId: tab.id, text: '!' });
  }
});

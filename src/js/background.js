// Allows users to open the side panel by clicking on the action toolbar icon.
chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error(error));

// Listener for messages from content script
chrome.runtime.onMessage.addListener(({ action, content }) => {
  if (action === 'sendPageContent') {
    // Forward the content to the side panel
    chrome.runtime.sendMessage({ action: 'displayPageContent', content });
  }
});

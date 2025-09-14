// Allows users to open the side panel by clicking on the action toolbar icon.
chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error(error));

// Listener for messages from the side panel and content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // Case 1: Request from the side panel for content
    if (request.action === 'requestContent') {
        // Find the active tab and send a request to its content script
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs.length > 0) {
                chrome.tabs.sendMessage(tabs[0].id, { action: 'requestContent' });
            }
        });
    }

    // Case 2: Response from the content script with the page content
    if (request.action === 'sendPageContent') {
        // Forward the content to the side panel
        chrome.runtime.sendMessage({ action: 'displayPageContent', content: request.content });
    }
});

let pageContent = '';

/**
 * Tries to extract the main content of the page.
 * Heuristic: <article> -> <main> -> <body>
 * @returns {string}
 */
function getPageContent() {
    const article = document.querySelector('article');
    if (article) {
        return article.innerText;
    }
    const main = document.querySelector('main');
    if (main) {
        return main.innerText;
    }
    return document.body.innerText;
}

/**
 * Extracts and truncates the page content.
 */
function capturePageContent() {
    let content = getPageContent();
    const maxLength = 4000;
    if (content && content.length > maxLength) {
        content = content.substring(0, maxLength) + '... (truncated)';
    }
    pageContent = content;
}

// Capture the content as soon as the DOM is ready.
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', capturePageContent);
} else {
    capturePageContent();
}

// Listen for requests from the background script.
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'requestContent') {
        // Send the captured content back to the background script.
        chrome.runtime.sendMessage({ action: 'sendPageContent', content: pageContent });
    }
});

// TODO: Implement a MutationObserver to watch for DOM changes and update pageContent.

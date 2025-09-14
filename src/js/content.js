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
 * Sends the extracted content to the background script.
 */
function sendContent() {
    let content = getPageContent();

    // Basic truncation to avoid sending huge amounts of text
    // A more sophisticated tokenizer would be better for LLMs.
    const maxLength = 4000;
    if (content && content.length > maxLength) {
        content = content.substring(0, maxLength) + '... (truncated)';
    }

    if (content) {
        chrome.runtime.sendMessage({ action: 'sendPageContent', content: content });
    }
}

// Send content when the script is first injected.
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sendContent);
} else {
    sendContent();
}

// TODO: Implement a MutationObserver to watch for DOM changes and send updates.

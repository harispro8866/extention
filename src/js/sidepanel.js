/**
 * Generates a few simple, hardcoded reply suggestions.
 * @param {string} content - The content of the page (not used in this simple version).
 * @returns {string[]} An array of suggestion strings.
 */
function generateLocalSuggestions(content) {
    // In the future, this could use the content to generate more relevant suggestions.
    return [
        "Great points! I completely agree.",
        "This is a really interesting perspective. Have you considered...?",
        "Thanks for sharing. One thing to add is that..."
    ];
}

/**
 * Renders the suggestions in the side panel.
 * @param {string[]} suggestions - An array of suggestion strings.
 */
function displaySuggestions(suggestions) {
    const suggestionsList = document.getElementById('suggestions-list');
    suggestionsList.innerHTML = ''; // Clear previous suggestions

    suggestions.forEach(text => {
        const suggestionItem = document.createElement('div');
        suggestionItem.className = 'suggestion-item';
        suggestionItem.textContent = text;
        // TODO: Add a "copy" button to each suggestion.
        suggestionsList.appendChild(suggestionItem);
    });
}

// Main listener for messages from the background script
chrome.runtime.onMessage.addListener(({ action, content }) => {
    if (action === 'displayPageContent') {
        const contextElement = document.getElementById('page-context');
        if (contextElement) {
            contextElement.textContent = content;
        }

        const suggestions = generateLocalSuggestions(content);
        displaySuggestions(suggestions);
    }
});

// Request content from the content script via the background script when the side panel is opened.
chrome.runtime.sendMessage({ action: 'requestContent' });

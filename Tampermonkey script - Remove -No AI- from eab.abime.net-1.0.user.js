// ==UserScript==
// @name         Remove "No AI" from eab.abime.net
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Removes the "No AI" link from all pages on eab.abime.net
// @match        https://eab.abime.net/*
// @icon         https://eab.abime.net/favicon.ico
// @grant        none
// ==/UserScript==

// ==/UserScript==

(function() {
    'use strict';

    function removeNoAI() {
        document.querySelectorAll('a').forEach(link => {
            if (link.textContent.trim() === 'No AI') {
                // Slash BEFORE
                let prev = link.previousSibling;
                if (prev && prev.nodeType === Node.TEXT_NODE && prev.textContent.trim() === '/') {
                    prev.textContent = ' '; // replace slash with space
                }

                // Slash AFTER
                let next = link.nextSibling;
                if (next && next.nodeType === Node.TEXT_NODE && next.textContent.trim() === '/') {
                    next.textContent = ' '; // replace slash with space
                }

                // Remove the link itself
                link.remove();
            }
        });
    }

    // Run once on page load
    removeNoAI();

    // Keep watching for changes in case menu updates dynamically
    const observer = new MutationObserver(() => {
        removeNoAI();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();

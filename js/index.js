'use strict';
//Author: Leslie Brockman
//Date: 12-11-2026
// Date Modified: 12-20-2026
document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('.home-page .headquarters');
    if (!main) return;

    const handle = main.querySelector('.handle');
    const shelf = main.querySelector('#destinations');
    handle.addEventListener('click', () => {
        shelf.hidden = !shelf.hidden;
        handle.setAttribute('aria-expanded', String(!shelf.hidden));
    });

    // Use the shared toggle so main.js keeps its internal language state in sync.
    const toggle = document.querySelector('.home-page .lang-toggle');
    if (!toggle) return;
    try {
        const key = 'mpga.index.language';
        if (sessionStorage.getItem(key) === 'ar' && document.documentElement.lang === 'en') {
            toggle.click();
        }
        toggle.addEventListener('click', () => {
            try {
                sessionStorage.setItem(key, document.documentElement.lang);
            } catch {
                // The shared toggle still works when storage is unavailable.
            }
        });
    } catch {
        // Private browsing can disable storage.
    }
});

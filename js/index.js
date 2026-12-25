'use strict';
//Author: Leslie Brockman
//Date: 12-11-2026
// Date Modified: 12-25-2026
document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('.home-page .headquarters');
    if (!main) return;

    // The telegraph stretches to the row height. The portrait ends at its frame.
    const david = main.querySelector('.hq-david');
    const report = main.querySelector('.telegram-report');
    const telegraph = main.querySelector('.telegraph');
    const portrait = main.querySelector('.portrait');
    const keyArt = main.querySelector('.telegraph .key');
    if (david && report && telegraph && portrait && keyArt) {
        const stacked = window.matchMedia('(max-width: 960px)');
        const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
        let lastOpen = report.open;

        function placeDavid() {
            const changed = lastOpen !== report.open;
            lastOpen = report.open;
            if (stacked.matches) {
                david.setAttribute('hidden', '');
                return;
            }
            const row = telegraph.getBoundingClientRect();
            const panel = report.open ? portrait.getBoundingClientRect() : row;
            const top = report.open ? panel.bottom : keyArt.getBoundingClientRect().bottom;
            // Reserve clearance for the frame, shadows and the landing bounce.
            const space = row.bottom - top - 46;
            if (space < 120) {
                david.setAttribute('hidden', '');
                return;
            }
            const bounds = main.getBoundingClientRect();
            david.style.left = (panel.left + panel.width / 2 - bounds.left) + 'px';
            david.style.top = ((top + row.bottom) / 2 - bounds.top) + 'px';
            david.style.height = Math.min(156, space) + 'px';
            david.removeAttribute('hidden');
            // Land in the new gap without flying across text or interactive controls.
            if (changed && motion.matches) {
                david.querySelector('.david-chassis').animate([
                    { transform: 'translateY(0)' },
                    { transform: 'translateY(-9px)', offset: .38 },
                    { transform: 'translateY(2px)', offset: .74 },
                    { transform: 'translateY(0)' }
                ], { duration: 360, easing: 'ease-in-out' });
            }
        }

        const layout = new ResizeObserver(placeDavid);
        [main, telegraph, portrait, keyArt, report, main.querySelector('.telegram'),
            main.querySelector('.telegraph .plate')].forEach(node => layout.observe(node));
        report.addEventListener('toggle', placeDavid);
        stacked.addEventListener('change', placeDavid);
        placeDavid();
    }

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

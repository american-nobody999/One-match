// Author: Leslie Brockman
// Date Modified: 12-18-2026
// American Nobody project — Book Shelf interactions.
(() => {
    const shelf = document.querySelector('.history-library-page .history-bookshelf');
    const transition = document.querySelector('.history-library-page .bookshelf-page-transition');
    if (!shelf || !transition) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let openingBook;
    let finalPage;
    let fallbackTimer;

    function finishOpening() {
        if (fallbackTimer === undefined) return;

        window.clearTimeout(fallbackTimer);
        fallbackTimer = undefined;
        window.location.assign(openingBook.href);
    }
// When a book is clicked, we prevent the default navigation and start the opening animation. The animation is off--
    shelf.addEventListener('click', event => {
        const book = event.target.closest('a.history-book[href]');
        if (!book || event.defaultPrevented || event.button !== 0 ||
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
            book.hasAttribute('download') || (book.target && book.target !== '_self')) return;

        if (openingBook) {
            event.preventDefault();
            return;
        }

        if (reducedMotion.matches) return;

        event.preventDefault();
        openingBook = book;
        finalPage = book.querySelector('.book-pages > span:last-child');
        book.classList.add('is-opening');
        fallbackTimer = window.setTimeout(finishOpening, 1500);
    });

    shelf.addEventListener('animationend', event => {
        if (event.animationName !== 'bookshelf-page-flutter' ||
            event.target !== finalPage || fallbackTimer === undefined) return;

        const { left, top, width, height } = finalPage.getBoundingClientRect();
        transition.style.setProperty('--page-left', `${left}px`);
        transition.style.setProperty('--page-top', `${top}px`);
        transition.style.setProperty('--page-width', `${width}px`);
        transition.style.setProperty('--page-height', `${height}px`);
        transition.classList.add('is-expanding');
    });

    transition.addEventListener('animationend', event => {
        if (event.target === transition && event.animationName === 'bookshelf-page-expand') {
            finishOpening();
        }
    });

    window.addEventListener('pageshow', event => {
        // A restored page must be ready for another book selection.
        if (!event.persisted || !openingBook) return;

        window.clearTimeout(fallbackTimer);
        fallbackTimer = undefined;
        openingBook.classList.remove('is-opening');
        transition.classList.remove('is-expanding');
        transition.removeAttribute('style');
        openingBook = undefined;
        finalPage = undefined;
    });
})();

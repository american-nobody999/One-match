// js/main.js
//Author: Leslie Brockman
//Date modified: 12-25-2026
"use strict";

// Capture non-bubbling errors, including those from images added after startup.
(function initImageRecovery() {
    const history = new WeakMap();
    const delays = [1500, 3000];

    function failedSource(image) {
        if (!image.isConnected || !image.complete || image.naturalWidth !== 0) return '';
        // Empty dynamic slots have no request. Let the browser choose responsive candidates.
        if (image.currentSrc) return image.currentSrc;
        return image.getAttribute('src')?.trim() ? image.src : '';
    }

    function recover(image) {
        if (!(image instanceof HTMLImageElement)) return;
        const url = failedSource(image);
        if (!url) return;

        let sources = history.get(image);
        if (!sources) {
            sources = new Map();
            history.set(image, sources);
        }
        let state = sources.get(url);
        if (!state) {
            state = { attempts: 0, timer: null, exhausted: false };
            sources.set(url, state);
            console.warn('[Images] Request failed', url);
        }
        if (state.timer !== null || state.exhausted) return;
        if (state.attempts >= delays.length) {
            state.exhausted = true;
            console.warn('[Images] Retries exhausted', url);
            return;
        }

        state.timer = window.setTimeout(() => {
            state.timer = null;
            // A carousel, viewport change, removal or successful load can invalidate a retry.
            if (failedSource(image) !== url) return;
            state.attempts++;
            console.warn(`[Images] Retry ${state.attempts}/${delays.length}`, url);
            // Reapply original markup, never pin currentSrc or change lazy loading.
            if (image.getAttribute('src')?.trim()) {
                image.setAttribute('src', image.getAttribute('src'));
            } else if (image.hasAttribute('srcset')) {
                image.setAttribute('srcset', image.getAttribute('srcset'));
            } else {
                const source = image.closest('picture')?.querySelector('source[srcset]');
                if (source) source.setAttribute('srcset', source.getAttribute('srcset'));
            }
        }, delays[state.attempts] + Math.floor(Math.random() * 251));
    }

    document.addEventListener('error', event => recover(event.target), true);
    // A parser-initiated request may have failed before this script loaded.
    const checkExisting = () => Array.from(document.images).forEach(recover);
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', checkExisting, { once: true });
    } else {
        checkExisting();
    }
})();

document.addEventListener('DOMContentLoaded', function() {
   // ============== LANGUAGE TOGGLE ==============
const langToggles = document.querySelectorAll('.lang-toggle');
let currentLang = 'en';

const englishLanguageSelectors = '.lang-en, .p-en, .h2-en, .h3-en, .caption-en, .intro-en, .learn-en';
const arabicLanguageSelectors = '.lang-ar, .p-ar, .h2-ar, .h3-ar, .caption-ar, .intro-ar, .learn-ar';

function setLanguageVisibility(selector, hide) {
    document.querySelectorAll(selector).forEach(el => {
        el.classList.toggle('hidden', hide);
    });
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    
    document.documentElement.setAttribute('lang', currentLang);
    
    if (currentLang === 'ar') {
        langToggles.forEach(toggle => { toggle.textContent = 'العربية | English'; });
        setLanguageVisibility(englishLanguageSelectors, true);
        setLanguageVisibility(arabicLanguageSelectors, false);
    } else {
        langToggles.forEach(toggle => { toggle.textContent = 'English | العربية'; });
        setLanguageVisibility(englishLanguageSelectors, false);
        setLanguageVisibility(arabicLanguageSelectors, true);
    }
}

langToggles.forEach(toggle => toggle.addEventListener('click', toggleLanguage));

// Set initial state (English)
setLanguageVisibility(englishLanguageSelectors, false);
setLanguageVisibility(arabicLanguageSelectors, true);
    // ============== MOBILE MENU ==============
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';

            menuToggle.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('active');

            // Change hamburger icon
            menuToggle.textContent = isExpanded ? '☰' : '✕';
        });

        // Close mobile menu when clicking a nav link
        document.querySelectorAll('.nav-btn').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    mainNav.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    menuToggle.textContent = '☰';
                }
            });
        });
    }

    // ============== QUEST TABS HAMBURGER (united.html) ==============
    const questTabsToggle = document.getElementById('quest-tabs-toggle');
    const questTabsList = document.getElementById('quest-tabs-list');

    if (questTabsToggle && questTabsList) {
        questTabsToggle.addEventListener('click', function() {
            const isExpanded = questTabsToggle.getAttribute('aria-expanded') === 'true';

            questTabsToggle.setAttribute('aria-expanded', !isExpanded);
            questTabsList.classList.toggle('active');
        });

        questTabsList.querySelectorAll('.source-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                if (window.innerWidth <= 600) {
                    questTabsList.classList.remove('active');
                    questTabsToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    // ============== VIDEO GALLERY CONTROLS ==============
    function initVideoGalleries() {
        const videoContainers = document.querySelectorAll('.video-container');
        
        videoContainers.forEach(container => {
            const video = container.querySelector('video');
            const initialPlayBtn = container.querySelector('.initial-play-btn');
            const overlay = container.querySelector('.video-overlay');
            const replayBtn = container.querySelector('.replay-btn');
            
            if (!video) return;

            function showPlaying() {
                if (initialPlayBtn) initialPlayBtn.style.display = 'none';
                if (overlay) overlay.classList.add('hidden');
            }

            function restoreControls() {
                if (overlay) overlay.classList.add('hidden');
                if (initialPlayBtn) initialPlayBtn.style.display = '';
            }

            function requestPlayback(replay) {
                if (replay) video.currentTime = 0;
                try {
                    const playback = video.play();
                    playback?.catch(restoreControls);
                } catch {
                    restoreControls();
                }
            }

            // Sync with native controls as well as the custom play/replay buttons.
            video.addEventListener('play', showPlaying);
            video.addEventListener('error', restoreControls);
            initialPlayBtn?.addEventListener('click', () => requestPlayback(false));
            replayBtn?.addEventListener('click', () => requestPlayback(true));

            // Show replay only when the video has ended
            video.addEventListener('ended', () => {
                if (overlay) overlay.classList.remove('hidden');
                if (initialPlayBtn) initialPlayBtn.style.display = 'none';
            });
        });
    }

    initVideoGalleries();

    function initAndreyFeature() {
        const trigger = document.getElementById('andrey-feature-trigger');
        const modal = document.getElementById('andrey-modal');
        const dialog = modal?.querySelector('[role="dialog"]');
        const backButton = document.getElementById('andrey-modal-back');

        if (!trigger || !modal || !dialog || !backButton) {
            return;
        }

        const getFocusableElements = () => Array.from(
            dialog.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
        );

        const openAndreyModal = () => {
            modal.hidden = false;
            document.body.classList.add('andrey-modal-open');
            requestAnimationFrame(() => modal.classList.add('is-open'));
            backButton.focus({ preventScroll: true });
            modal.scrollTop = 0;
            dialog.scrollTop = 0;
        };

        const closeAndreyModal = () => {
            if (modal.hidden) return;
            modal.classList.remove('is-open');
            document.body.classList.remove('andrey-modal-open');
            modal.hidden = true;
            trigger.focus();
        };

        trigger.addEventListener('click', openAndreyModal);
        backButton.addEventListener('click', closeAndreyModal);

        modal.addEventListener('click', event => {
            if (event.target === modal) closeAndreyModal();
        });

        modal.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeAndreyModal();
                return;
            }

            if (event.key !== 'Tab') return;
            const focusable = getFocusableElements();
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });
    }

    initAndreyFeature();

    function initEighthFrontTableReadMore() {
        const table = document.querySelector('.eighth-front-table');

        if (!table) {
            return;
        }

        const getReadMoreLabel = isExpanded => {
            if (document.documentElement.lang === 'ar') {
                return isExpanded ? 'عرض أقل' : 'اقرأ المزيد';
            }

            return isExpanded ? 'Show less' : 'Read more';
        };

        table.querySelectorAll('tbody td:not(.platform-cell), tbody .platform-cell .cell-pros').forEach(cell => {
            const copy = document.createElement('div');
            copy.className = 'table-cell-copy is-collapsed';
            copy.innerHTML = cell.innerHTML;

            const button = document.createElement('button');
            button.className = 'table-read-more';
            button.type = 'button';
            button.textContent = getReadMoreLabel(false);
            button.setAttribute('aria-expanded', 'false');

            cell.replaceChildren(copy, button);

            button.addEventListener('click', () => {
                const isExpanded = copy.classList.toggle('is-expanded');
                copy.classList.toggle('is-collapsed', !isExpanded);
                button.textContent = getReadMoreLabel(isExpanded);
                button.setAttribute('aria-expanded', String(isExpanded));
            });
        });

        document.querySelectorAll('.lang-toggle').forEach(toggle => {
            toggle.addEventListener('click', () => {
                table.querySelectorAll('.table-read-more').forEach(button => {
                    button.textContent = getReadMoreLabel(button.getAttribute('aria-expanded') === 'true');
                });
            });
        });
    }

    initEighthFrontTableReadMore();

    // Standardize repetitive placeholder alt text on the Faces page.
    function normalizeFaceGalleryAltText() {
        if (!document.body.classList.contains('face-page')) {
            return;
        }

        let imageIndex = 0;
        document.querySelectorAll('.face-page .image-gallery img').forEach(img => {
            if (/^Image\s+\d+$/i.test(img.alt.trim())) {
                imageIndex += 1;
                img.alt = `Palestine faces gallery image ${imageIndex}`;
            }
        });
    }

    normalizeFaceGalleryAltText();

    // Red Door page intro: hold on black for 2 seconds, then reveal like a lit match.
    function initHomeMatchIntro() {
        const isReddoorPage = window.location.pathname.endsWith('/reddoor.html') ||
            window.location.pathname.endsWith('reddoor.html');

        if (!isReddoorPage || !document.body.classList.contains('reddoor-page')) {
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        document.body.classList.add('match-intro-active');

        window.setTimeout(() => {
            document.body.classList.add('match-intro-light');
        }, 2000);

        window.setTimeout(() => {
            document.body.classList.remove('match-intro-light');
            document.body.classList.remove('match-intro-active');
        }, 3700);
    }

    function initLandConvoyFeature() {
        const convoy = document.querySelector('.land-convoy');
        const modal = convoy?.querySelector('[data-land-convoy-modal]');
        const dialog = modal?.querySelector('[role="dialog"]');
        const closeButton = convoy?.querySelector('[data-land-convoy-close]');
        const stars = convoy ? Array.from(convoy.querySelectorAll('[data-land-convoy-stop]')) : [];

        if (!convoy || !modal || !dialog || !closeButton || !stars.length) {
            return;
        }

        const modalFields = {
            status: dialog.querySelector('[data-land-convoy-modal-status]'),
            title: dialog.querySelector('[data-land-convoy-modal-title]'),
            description: dialog.querySelector('[data-land-convoy-modal-description]'),
            date: dialog.querySelector('[data-land-convoy-modal-date]'),
            events: dialog.querySelector('[data-land-convoy-modal-events]'),
            location: dialog.querySelector('[data-land-convoy-modal-location]'),
            routeNote: dialog.querySelector('[data-land-convoy-modal-route-note]'),
            recap: dialog.querySelector('[data-land-convoy-modal-recap]'),
            media: dialog.querySelector('[data-land-convoy-modal-media]'),
            flyer: dialog.querySelector('[data-land-convoy-modal-flyer]'),
            sources: dialog.querySelector('[data-land-convoy-modal-sources-list]')
        };
        let activeStar = null;
        let previousOverflow = '';
        let inertElements = [];
        function setModalText(element, value) {
            if (element) {
                element.textContent = value || 'Public details have not yet been announced.';
            }
        }

        function getStatusLabel(status) {
            return status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Upcoming';
        }

        function clearModalContent(element) {
            if (typeof element.replaceChildren === 'function') {
                element.replaceChildren();
            } else {
                while (element.firstChild) {
                    element.removeChild(element.firstChild);
                }
            }
        }

        function populatePublicEventInformation(data) {
            const field = modalFields.location;
            clearModalContent(field);
            const unavailable = !data.eventLocation ||
                data.eventLocation === 'Exact public location and time have not yet been announced.';
            const isArabic = document.documentElement.lang === 'ar';

            ['en', 'ar'].forEach(language => {
                const content = document.createElement('div');
                content.setAttribute('class', `lang-${language}${(language === 'ar') !== isArabic ? ' hidden' : ''}`);
                content.setAttribute('lang', language);
                content.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');

                if (unavailable) {
                    const link = document.createElement('a');
                    link.href = 'https://freedomconvoyusa.org/';
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                    link.textContent = language === 'ar' ? 'عرض آخر تحديثات الفعاليات الرسمية' : 'View official event updates';
                    content.append(link);
                } else {
                    const text = language === 'ar' ? (data.eventLocationAr || data.eventLocation) : data.eventLocation;
                    text.split('|').forEach(detail => {
                        const paragraph = document.createElement('p');
                        paragraph.textContent = detail;
                        content.append(paragraph);
                    });
                    if (data.eventLocationSource && /^https?:\/\//i.test(data.eventLocationSource)) {
                        const source = document.createElement('a');
                        source.href = data.eventLocationSource;
                        source.target = '_blank';
                        source.rel = 'noopener noreferrer';
                        source.textContent = language === 'ar' ? 'المصدر: CODEPINK — معلومات الفعاليات المنشورة' : 'Source: CODEPINK — Published event information';
                        content.append(source);
                    }
                }
                field.append(content);
            });
        }

        function populateLandConvoyModal(star) {
            const data = star.dataset;
            const status = data.status || 'upcoming';

            setModalText(modalFields.status, getStatusLabel(status));
            setModalText(modalFields.title, data.cityState || 'Stop information');
            setModalText(modalFields.description, data.description || 'Public event details have not yet been announced.');
            setModalText(modalFields.date, data.expectedDate);
            clearModalContent(modalFields.events);
            const activities = (data.events || '').split('|').map(item => item.trim()).filter(Boolean);
            if (activities.length) {
                const list = document.createElement('ul');
                activities.forEach(activity => {
                    const item = document.createElement('li');
                    item.textContent = activity;
                    list.append(item);
                });
                modalFields.events.append(list);
            } else {
                setModalText(modalFields.events, 'Public event details have not yet been announced.');
            }
            populatePublicEventInformation(data);
            // Optional documentation fields stay available without empty post-event sections.
            [['routeNote', data.routeNote], ['recap', data.recap], ['media', data.media]].forEach(([key, value]) => {
                const field = modalFields[key];
                setModalText(field, value);
                field.parentElement.hidden = !value;
            });
            dialog.dataset.status = status;

            if (modalFields.flyer) {
                clearModalContent(modalFields.flyer);
                modalFields.flyer.hidden = !data.flyerImage;
                if (data.flyerImage) {
                    const image = document.createElement('img');
                    image.src = data.flyerImage;
                    image.alt = `${data.cityState || 'Stop'} event flyer`;
                    modalFields.flyer.append(image);
                }
            }

            if (modalFields.sources) {
                clearModalContent(modalFields.sources);
                const links = (data.sourceLinks || '').split('|').map(link => link.trim()).filter(link => /^https?:\/\//i.test(link));
                if (!links.length) {
                    modalFields.sources.textContent = 'Organizer-published Route & Schedule. Official Freedom Convoy USA source link awaiting confirmation.';
                } else {
                    links.forEach(link => {
                        const anchor = document.createElement('a');
                        anchor.href = link;
                        anchor.target = '_blank';
                        anchor.rel = 'noopener noreferrer';
                        anchor.textContent = link;
                        modalFields.sources.append(anchor, document.createTextNode(' '));
                    });
                }
            }
        }

        function openLandConvoyModal(star) {
            activeStar = star;
            populateLandConvoyModal(star);
            previousOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            // Inert sibling branches all the way to body while keeping the nested dialog usable.
            inertElements = [];
            for (let branch = modal; branch.parentElement; branch = branch.parentElement) {
                Array.from(branch.parentElement.children).forEach(sibling => {
                    if (sibling !== branch && !sibling.inert) {
                        sibling.inert = true;
                        inertElements.push(sibling);
                    }
                });
                if (branch.parentElement === document.body) break;
            }
            modal.hidden = false;
            closeButton.focus({ preventScroll: true });
        }

        function closeLandConvoyModal() {
            if (modal.hidden) {
                return;
            }

            modal.hidden = true;
            document.body.style.overflow = previousOverflow;
            inertElements.forEach(element => { element.inert = false; });
            inertElements = [];
            activeStar?.focus({ preventScroll: true });
            activeStar = null;
        }

        stars.forEach((star, index) => {
            const status = getStatusLabel(star.dataset.status);
            star.setAttribute('aria-label', `Open route point ${index + 1}: ${star.dataset.cityState}, ${status}`);
            star.addEventListener('click', () => openLandConvoyModal(star));
        });
        closeButton.addEventListener('click', closeLandConvoyModal);
        modal.addEventListener('click', event => {
            if (event.target === modal) {
                closeLandConvoyModal();
            }
        });
        modal.addEventListener('keydown', event => {
            if (event.key === 'Tab') {
                const focusable = Array.from(dialog.querySelectorAll('button, a[href], [tabindex="0"]'));
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
            if (event.key === 'Escape') {
                event.preventDefault();
                closeLandConvoyModal();
            }
        });

    }

    initLandConvoyFeature();
    initHomeMatchIntro();

    /* =========================
       GET ELEMENTS
    ========================= */

    const giftImage = document.getElementById("giftImage");

    const popupOverlay = document.getElementById("popupOverlay");

    const backButton = document.getElementById("backButton");


    if (giftImage && popupOverlay && backButton) {
        /* =========================
           OPEN POPUP
        ========================= */

        giftImage.addEventListener("click", function () {

            // Stop the gift from shaking
            giftImage.classList.add("stopped");

            // Show the popup
            popupOverlay.classList.add("show");

            popupOverlay.setAttribute("aria-hidden", "false");

        });


        /* =========================
           BACK BUTTON
        ========================= */

        backButton.addEventListener("click", function () {

            // Hide the popup
            popupOverlay.classList.remove("show");

            popupOverlay.setAttribute("aria-hidden", "true");

        });


        /* =========================
           CLICK OUTSIDE POPUP
        ========================= */

        popupOverlay.addEventListener("click", function (event) {

            // Close when clicking the dark
            // background outside the popup

            if (event.target === popupOverlay) {

                popupOverlay.classList.remove("show");

                popupOverlay.setAttribute("aria-hidden", "true");

            }

        });


        /* =========================
           ESCAPE KEY
        ========================= */

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                popupOverlay.classList.remove("show");

                popupOverlay.setAttribute("aria-hidden", "true");

            }

        });
    }

    // ============== ACCESSIBILITY & KEYBOARD SUPPORT ==============
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Close mobile menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const nav = document.querySelector('.main-nav');
            if (menuToggle && nav && nav.classList.contains('active')) {
                nav.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.textContent = '☰';
            }
        }
    });

    // ============== PERFORMANCE & CLEANUP ==============
    console.log('%cMPGA Website initialized successfully', 'color: #28a745; font-weight: bold;');
    
    // Optional: Add resize handler for responsive adjustments
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (window.innerWidth > 768) {
                const nav = document.querySelector('.main-nav');
                if (nav) nav.classList.remove('active');
            }
        }, 150);
    });
});

// Contact form submission
const form = document.getElementById('contactForm');
const statusMessage = document.getElementById('statusMessage');
const submitBtn = document.getElementById('submitBtn');
const submitBtnEn = document.getElementById('submitBtnEn');
const submitBtnAr = document.getElementById('submitBtnAr');

function getContactCopy() {
    return {
        sending: {
            en: 'Sending...',
            ar: 'جارٍ الإرسال...'
        },
        idle: {
            en: 'Send Message',
            ar: 'إرسال الرسالة'
        },
        success: {
            en: 'Thank you! Your message has been sent.',
            ar: 'شكراً لكم. تم إرسال رسالتكم بنجاح.'
        },
        error: {
            en: 'Sorry, something went wrong. Please try again.',
            ar: 'عذراً، حدث خطأ ما. يرجى المحاولة مرة أخرى.'
        },
        network: {
            en: 'Network error. Please check your connection.',
            ar: 'خطأ في الشبكة. يرجى التحقق من الاتصال.'
        }
    };
}

function setContactStatus(message, state) {
    if (!statusMessage) {
        return;
    }

    statusMessage.textContent = message;
    statusMessage.className = state ? `status-message ${state}` : 'status-message';
}

function getCurrentLanguage() {
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
}

function getLocalizedText(copyBlock) {
    return copyBlock[getCurrentLanguage()];
}

function setSubmitButtonLabel(copyBlock) {
    if (!submitBtnEn || !submitBtnAr) {
        return;
    }

    submitBtnEn.textContent = copyBlock.en;
    submitBtnAr.textContent = copyBlock.ar;
}

if (form && statusMessage && submitBtn && submitBtnEn && submitBtnAr) {
    setContactStatus('', '');
    setSubmitButtonLabel(getContactCopy().idle);

    form.addEventListener('submit', async event => {
        event.preventDefault();

        const copy = getContactCopy();
        submitBtn.disabled = true;
        setSubmitButtonLabel(copy.sending);
        setContactStatus('', '');

        const data = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    Accept: 'application/json'
                }
            });
            const result = await response.json().catch(() => null);

            if (response.ok) {
                form.reset();
                setContactStatus(getLocalizedText(copy.success), 'success');
            } else {
                console.error('Formspree submission failed:', response.status, result);
                const formspreeError = result?.errors?.[0]?.message || result?.error;
                const errorMessage = formspreeError
                    ? `${getLocalizedText(copy.error)} (${formspreeError})`
                    : getLocalizedText(copy.error);
                setContactStatus(errorMessage, 'error');
            }
        } catch (error) {
            setContactStatus(getLocalizedText(copy.network), 'error');
        }

        submitBtn.disabled = false;
        setSubmitButtonLabel(copy.idle);
    });

    document.getElementById('lang-toggle')?.addEventListener('click', () => {
        if (!submitBtn.disabled) {
            const copy = getContactCopy();
            setSubmitButtonLabel(copy.idle);
        }
    });
}

// Legacy source tabs outside the single-card Hero directories.
document.querySelectorAll('.source-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.closest('.hero-page .journalist-tabs, .hero-page .research-source-tabs')) {
      return;
    }

    const targetId = tab.dataset.target;
    const card = document.getElementById(targetId);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }

    // Active state
    document.querySelectorAll('.source-tab').forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
  });
});

// Hero journalist, memorial, and research directories: independent single-card tabs.
document.querySelectorAll('.hero-page .journalist-tabs, .hero-page .research-source-tabs').forEach(tabList => {
  const gallery = tabList.nextElementSibling;
  const toggle = tabList.previousElementSibling;

  if (!(gallery?.classList.contains('journalist-gallery') || gallery?.classList.contains('research-sources-gallery')) ||
      !toggle?.classList.contains('journalist-menu-toggle')) {
    return;
  }

  const tabs = Array.from(tabList.querySelectorAll('.source-tab'));
  const cards = Array.from(gallery.querySelectorAll(':scope > .source-card'));
  const currentName = toggle.querySelector('.journalist-menu-current');

  const selectJournalist = tab => {
    const targetId = tab.dataset.target;

    tabs.forEach(item => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.setAttribute('tabindex', selected ? '0' : '-1');
    });

    cards.forEach(card => {
      const selected = card.id === targetId;
      card.classList.toggle('is-active', selected);
      card.hidden = !selected;
    });

    currentName.textContent = tab.textContent.trim();
    tabList.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  tabs.forEach((tab, index) => {
    const card = document.getElementById(tab.dataset.target);
    tab.setAttribute('aria-controls', tab.dataset.target);
    if (card) {
      card.setAttribute('role', 'tabpanel');
      card.setAttribute('aria-labelledby', `${tabList.id}-tab-${index + 1}`);
      tab.id = `${tabList.id}-tab-${index + 1}`;
    }

    tab.addEventListener('click', () => selectJournalist(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      selectJournalist(tabs[nextIndex]);
      tabs[nextIndex].focus();
    });
  });

  toggle.addEventListener('click', () => {
    const open = tabList.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    if (open) tabs.find(tab => tab.classList.contains('is-active'))?.focus();
  });

  const requestedProfileId = window.location.hash.slice(1);
  const requestedProfileTab = tabs.find(tab => tab.dataset.target === requestedProfileId);
  selectJournalist(requestedProfileTab || tabs[0]);
});

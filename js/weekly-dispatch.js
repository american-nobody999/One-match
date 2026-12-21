// Author: Leslie Brockman
// Date modified: 12-20-2026
// Homepage only. Changed weekly
// Begin David Testing 3 and change out next week's entries

'use strict';
document.addEventListener('DOMContentLoaded', () => {
    const banner = document.querySelector('.home-page .weekly-dispatch');
    if (!banner) return;

    let pointerInside = false;
    let bannerVisible = false;

    // WEEKLY EDITING AREA: fill a slot's bilingual fields, existing page URL,
    // and approved image URL/alt text, then set active: true. Blank fields are
    // intentional placeholders, never published content. week is optional.
    //Profanity! This is still not right, I have to keep playing with this.
    //Reuseable, modular weekly dispatch entries for the homepage. store for archives?
    const discoveries = [
        {
            slot: 'Feature slot 1 — Ele Elna Elak winter campaign', active: true,
            alignment: 'winter-campaign',
            category: { en: 'WINTER IN GAZA', ar: 'الشتاء في غزة' },
            headline: { en: 'NO BABY GOES COLD THIS WINTER!', ar: 'لن يبرد أي طفل هذا الشتاء!' },
            organization: { en: 'Ele Elna Elak | إلنا إلك', ar: 'إلنا إلك | Ele Elna Elak' },
            description: {
                en: "Ele Elna Elak has increased the challenge to 10,000 winter kits. Let's keep going!\n\nEverything is wet in Palestine right now. Everyone is in need of warm, dry clothes.\n\n10,000 WINTER KITS.\n\nTHAT'S OUR CHALLENGE.\n\nLet's keep backing them. Get your debit cards out! ❤️ 🇵🇸",
                ar: 'رفعت مبادرة إلي إلنا إلك التحدي إلى 10,000 حقيبة شتوية. فلنواصل!\n\nكل شيء مبتلّ في فلسطين الآن، والجميع بحاجة إلى ملابس دافئة وجافة.\n\n10,000 حقيبة شتوية.\n\nهذا هو تحدّينا!\n\nفلنواصل دعمهم. أخرجوا بطاقاتكم المصرفية! ❤️ 🇵🇸'
            },
            imageUrl: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/united/ele1.jpg',
            imageAlt: { en: 'Ele Elna Elak Palestinian humanitarian campaign logo.', ar: 'شعار إلنا إلك، الحملة الإنسانية الفلسطينية.' },
            destinationUrl: 'quests.html#quest-5',
            destinationLabel: { en: 'Explore Their Story', ar: 'اكتشف قصتهم' },
            secondaryDestinationUrl: 'https://eleelnaelak.org/',
            secondaryDestinationLabel: { en: 'Support Their Work', ar: 'ادعم عملهم' },
            week: { en: '', ar: '' }
        },
        {
            slot: 'Feature slot 2 — Gaza Circus School Big Top', active: true,
            alignment: 'circus-school',
            category: { en: 'GAZA CIRCUS SCHOOL', ar: 'مدرسة سيرك غزة' },
            headline: { en: 'Help Rebuild Gaza Circus School!', ar: 'ساعدوا في إعادة بناء مدرسة سيرك غزة!' },
            description: {
                en: 'The Big Top is open!\n\nEnjoy the games, meet the performers, and help rebuild the circus for the children of Gaza.',
                ar: 'الخيمة الكبرى مفتوحة!\n\nاستمتعوا بالألعاب، وتعرّفوا إلى الفنانين، وساهموا في إعادة بناء السيرك لأطفال غزة.'
            },
            imageUrl: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/index/gcs.png',
            imageAlt: { en: 'Gaza Circus School artwork.', ar: 'لوحة مدرسة سيرك غزة.' },
            destinationUrl: 'quests.html#quest-10',
            destinationLabel: { en: 'Big Top in Leslie’s Quests', ar: 'الخيمة الكبرى في مهام ليزلي' },
            secondaryDestinationUrl: 'https://chuffed.org/project/213680-gaza-circus-school',
            secondaryDestinationLabel: { en: 'Help Rebuild the Circus', ar: 'ساعدوا في إعادة بناء السيرك' },
            week: { en: '', ar: '' }
        },
        {
            slot: "Feature slot 3 — Leslie's Quests", active: true,
            category: { en: "Leslie's Quests", ar: 'مهام ليزلي' },
            headline: { en: 'New Adventures Await!', ar: 'مغامرات جديدة بانتظاركم!' },
            description: {
                en: "Our quest board is growing!\n\n**Quest 15: Gaza Charity Team**\n\nLocal grassroots Palestinian action on the ground. Learn more to support them!",
                ar: "لوحة مهامنا تكبر!\n\n**المهمة 15: فريق غزة الخيري**\n\nعمل شعبي فلسطيني محلي على أرض الواقع. تعرّفوا أكثر على الفريق لدعمه!"
            },
            imageUrl: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/1016/quest.png',
            imageAlt: { en: "Leslie's Quests artwork", ar: 'رسم لمهام ليزلي' },
            destinationUrl: 'quests.html',
            destinationLabel: { en: "Explore Leslie's Quests", ar: 'استكشفوا مهام ليزلي' }
        },
        {
            slot: 'Feature slot 4 — Gaza Center', active: true,
            alignment: 'gaza-center',
            headline: { en: 'Gaza Center for Psychological Support', ar: 'مركز غزة للدعم النفسي' },
            imageUrl: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/index/pending.png',
            imageAlt: { en: 'Pending Project', ar: 'مشروع قيد التطوير' },
            logoUrl: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/center/center.jpg',
            destinationUrl: 'gaza-center.html',
            destinationLabel: { en: 'Phase 3 of 6', ar: 'المرحلة ٣ من ٦' }
        }
    ];
    // END WEEKLY EDITING AREA
    const filled = value => typeof value === 'string' && value.trim().length > 0;
    const bilingual = value => value && filled(value.en) && filled(value.ar);
    const activeFeatures = discoveries.filter(item => item.active &&
        bilingual(item.headline) && bilingual(item.imageAlt) &&
        (item.alignment === 'gaza-center'
            ? filled(item.logoUrl) && bilingual(item.destinationLabel)
            : bilingual(item.category) && bilingual(item.description)) &&
        filled(item.imageUrl) && filled(item.destinationUrl));
    let currentIndex = 0;
    let timer = null;
    let userPaused = false;
    let displayedIndex = null;
    let pauseLabelState = '';
    let preloadedImage = null;
    let preloadedUrl = '';
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let motionOverride = false;
    const find = selector => banner.querySelector(selector);
    const feature = find('.weekly-dispatch-feature');
    // Capture the original grid before any image URL or reserved height is applied.
    const template = feature.cloneNode(true);
    template.hidden = false;
    template.classList.add('dispatch-measure');
    template.setAttribute('aria-hidden', 'true');
    template.setAttribute('inert', '');
    // The image box has a CSS-defined height independent of the artwork.
    const imageBox = document.createElement('div');
    imageBox.className = 'weekly-dispatch-image';
    template.querySelector('.weekly-dispatch-media').replaceChildren(imageBox);
    const indicator = find('.weekly-dispatch-indicator');
    const meter = find('.dispatch-meter');
    const count = find('.dispatch-count');
    const lights = find('.dispatch-lights');
    const bulbs = activeFeatures.map(() => document.createElement('i'));
    lights.append(...bulbs);
    meter.hidden = !bulbs.length;
    const twoDigits = number => String(number).padStart(2, '0');
    const gears = banner.querySelectorAll('.cog');
    const pauseButton = find('[data-dispatch-action="pause"]');
    const language = () => document.documentElement.lang === 'ar' ? 'ar' : 'en';
    const text = (en, ar) => language() === 'ar' ? ar : en;

    function resetPauseLabel() {
        const paused = userPaused || (motion.matches && !motionOverride);
        const state = `${language()}:${paused}`;
        if (state === pauseLabelState) return;
        pauseLabelState = state;
        pauseButton.replaceChildren();
        // Both labels size the same grid cell, even when one is invisible.
        for (const [isPlay, label] of [[false, text('Pause', 'إيقاف مؤقت')], [true, text('Play', 'تشغيل')]]) {
            const face = document.createElement('span');
            face.setAttribute('aria-hidden', 'true');
            face.textContent = (isPlay ? '▶ ' : '❚❚ ') + label;
            if (isPlay !== paused) face.style.visibility = 'hidden';
            pauseButton.append(face);
        }
        pauseButton.setAttribute('aria-label', paused ? text('Resume automatic rotation', 'استئناف التدوير التلقائي') : text('Pause automatic rotation', 'إيقاف التدوير التلقائي مؤقتًا'));
        pauseButton.title = pauseButton.getAttribute('aria-label');
    }

    function canRotate() {
        const paused = userPaused || (motion.matches && !motionOverride);
        return activeFeatures.length > 1 && pointerInside && bannerVisible && !paused && !document.hidden;
    }

    function resetRotation() {
        if (timer !== null) window.clearTimeout(timer);
        timer = null;
        const rotating = canRotate();
        const liveMode = rotating ? 'off' : 'polite';
        if (indicator.getAttribute('aria-live') !== liveMode) indicator.setAttribute('aria-live', liveMode);
        resetPauseLabel();
        if (rotating) {
            timer = window.setTimeout(() => {
                timer = null;
                if (canRotate()) nextCard();
            }, 4000);
        }
    }

    banner.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse') return;
        pointerInside = true;
        resetRotation();
    });
    banner.addEventListener('pointerleave', event => {
        if (event.pointerType !== 'mouse') return;
        pointerInside = false;
        resetRotation();
    });
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            bannerVisible = entries[entries.length - 1].isIntersecting;
            resetRotation();
        });
        observer.observe(banner);
    } else {
        const checkViewport = () => {
            const rect = banner.getBoundingClientRect();
            const visible = rect.bottom > 0 && rect.top < window.innerHeight &&
                rect.right > 0 && rect.left < window.innerWidth;
            if (visible === bannerVisible) return;
            bannerVisible = visible;
            resetRotation();
        };
        window.addEventListener('scroll', checkViewport, { passive: true, capture: true });
        window.addEventListener('resize', checkViewport);
        checkViewport();
    }

    function renderFeature(card, item) {
        const field = selector => card.querySelector(selector);
        const lang = language();
        const dispatchCard = item.alignment || '';
        if (card.dataset.dispatchCard !== dispatchCard) card.dataset.dispatchCard = dispatchCard;
        const headline = field('.weekly-dispatch-headline');
        if (headline.textContent !== item.headline[lang]) headline.textContent = item.headline[lang];
        const category = field('.weekly-dispatch-category');
        const categoryText = item.category?.[lang] || '';
        if (category.textContent !== categoryText) category.textContent = categoryText;
        category.hidden = !categoryText;

        const logo = field('.weekly-dispatch-logo');
        logo.hidden = !item.logoUrl;
        if (card === feature && item.logoUrl && logo.getAttribute('src') !== item.logoUrl) {
            logo.src = item.logoUrl;
        }
        const description = field('.weekly-dispatch-description');
        const descriptionText = item.description?.[lang] || '';
        description.hidden = !descriptionText;
        if (description.textContent !== descriptionText.replace(/\*\*([^*]+)\*\*/g, '$1')) {
            const descriptionParts = descriptionText.split(/\*\*([^*]+)\*\*/);
            description.replaceChildren(...descriptionParts.map((part, index) => {
                if (index % 2 === 0) return part;
                const emphasis = document.createElement('strong');
                emphasis.textContent = part;
                return emphasis;
            }));
        }
        if (card === feature) {
            const image = field('.weekly-dispatch-image');
            if (image.getAttribute('src') !== item.imageUrl) image.src = item.imageUrl;
            image.alt = item.imageAlt[lang];
        }
        const organization = field('.weekly-dispatch-organization');
        const organizationText = item.organization?.[lang] || '';
        if (organization.textContent !== organizationText) organization.textContent = organizationText;
        const organizationHidden = !organizationText;
        if (organization.hidden !== organizationHidden) organization.hidden = organizationHidden;
        const link = field('.weekly-dispatch-link');
        if (link.getAttribute('href') !== item.destinationUrl) link.href = item.destinationUrl;
        const linkText = item.destinationLabel?.[lang] || text('Visit featured page', 'زيارة الصفحة المختارة');
        if (link.textContent !== linkText) link.textContent = linkText;
        const secondaryLink = field('.weekly-dispatch-link-secondary');
        const hasSecondaryLink = filled(item.secondaryDestinationUrl) && bilingual(item.secondaryDestinationLabel);
        if (secondaryLink.hidden === hasSecondaryLink) secondaryLink.hidden = !hasSecondaryLink;
        if (hasSecondaryLink) {
            if (secondaryLink.getAttribute('href') !== item.secondaryDestinationUrl) secondaryLink.href = item.secondaryDestinationUrl;
            if (secondaryLink.textContent !== item.secondaryDestinationLabel[lang]) secondaryLink.textContent = item.secondaryDestinationLabel[lang];
        } else {
            if (secondaryLink.hasAttribute('href')) secondaryLink.removeAttribute('href');
            if (secondaryLink.textContent) secondaryLink.textContent = '';
        }
        const links = field('.weekly-dispatch-links');
        links.querySelectorAll('.dispatch-related').forEach(anchor => anchor.remove());
        for (const related of item.relatedLinks || []) {
            const anchor = document.createElement('a');
            anchor.className = 'weekly-dispatch-link dispatch-related';
            anchor.href = related.url;
            anchor.target = '_blank';
            anchor.rel = 'noopener noreferrer';
            anchor.textContent = related.label[lang];
            links.append(anchor);
        }
        const week = field('.weekly-dispatch-week');
        const weekText = item.week?.[lang] || '';
        if (week.textContent !== weekText) week.textContent = weekText;
        const weekHidden = !weekText;
        if (week.hidden !== weekHidden) week.hidden = weekHidden;
    }

    let measuredWidth = 0;
    let measuredLanguage = '';
    let measuredViewport = 0;
    function reserveHeight(fontsChanged = false) {
        if (!activeFeatures.length) return;
        const width = feature.getBoundingClientRect().width;
        // Viewport units also affect type, gaps and padding at the page's max width.
        if (!width || (!fontsChanged && width === measuredWidth &&
            measuredLanguage === language() && measuredViewport === window.innerWidth)) return;
        measuredWidth = width;
        measuredLanguage = language();
        measuredViewport = window.innerWidth;

        const probe = template.cloneNode(true);
        probe.style.width = width + 'px';
        feature.parentElement.append(probe);
        let tallest = 0;
        try {
            for (const item of activeFeatures) {
                renderFeature(probe, item);
                tallest = Math.max(tallest, probe.getBoundingClientRect().height);
            }
        } finally {
            probe.remove();
        }
        feature.style.setProperty('--dispatch-height', Math.ceil(tallest) + 'px');
    }

    function showCard(resetTimer = true) {
        const lang = language();
        const direction = lang === 'ar' ? 'rtl' : 'ltr';
        if (banner.dir !== direction) banner.dir = direction;
        const empty = find('.weekly-dispatch-empty');
        const hasFeatures = activeFeatures.length > 0;
        const pauseDisabled = activeFeatures.length < 2;
        if (pauseButton.disabled !== pauseDisabled) pauseButton.disabled = pauseDisabled;
        if (feature.hidden === hasFeatures) feature.hidden = !hasFeatures;
        if (empty.hidden !== hasFeatures) empty.hidden = hasFeatures;
        const indicatorText = hasFeatures ? text(`Feature ${currentIndex + 1} of ${activeFeatures.length}`, `المختار ${currentIndex + 1} من ${activeFeatures.length}`) : text('No active features', 'لا توجد مختارات نشطة');
        if (indicator.textContent !== indicatorText) indicator.textContent = indicatorText;
        if (activeFeatures.length) {
            if (displayedIndex !== currentIndex) {
                count.textContent = twoDigits(currentIndex + 1) + ' / ' + twoDigits(activeFeatures.length);
                bulbs.forEach((bulb, index) => bulb.classList.toggle('lit', index === currentIndex));
            }
            renderFeature(feature, activeFeatures[currentIndex]);
            preloadNextImage();
            if (bannerVisible && displayedIndex !== null && displayedIndex !== currentIndex && !motion.matches) {
                const step = (currentIndex - displayedIndex + activeFeatures.length) % activeFeatures.length;
                const angle = step === 1 ? 60 : -60;
                gears.forEach((gear, index) => gear.animate(
                    [{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + (index ? -angle : angle) + 'deg)' }],
                    { duration: 260, easing: 'ease-out' }
                ));
                feature.animate([{ opacity: .65, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 220, easing: 'ease-out' });
            }
            displayedIndex = currentIndex;
        }
        if (resetTimer) resetRotation();
    }

    function preloadNextImage() {
        if (activeFeatures.length < 2 || document.hidden || userPaused || (motion.matches && !motionOverride)) return;
        const nextUrl = activeFeatures[(currentIndex + 1) % activeFeatures.length].imageUrl;
        if (nextUrl === preloadedUrl) return;
        preloadedImage = new Image();
        preloadedImage.decoding = 'async';
        preloadedImage.fetchPriority = 'low';
        preloadedImage.src = nextUrl;
        preloadedUrl = nextUrl;
    }

    function nextCard(step = 1) {
        if (activeFeatures.length) currentIndex = (currentIndex + step + activeFeatures.length) % activeFeatures.length;
        showCard();
    }
    for (const [action, step] of [['previous', -1], ['next', 1]]) {
        const control = find('[data-dispatch-action="' + action + '"]');
        if (!control) continue;
        control.disabled = activeFeatures.length < 2;
        control.addEventListener('click', () => {
            userPaused = true;
            nextCard(step);
        });
    }
    pauseButton.addEventListener('click', () => {
        if (motion.matches && !motionOverride) { motionOverride = true; userPaused = false; }
        else userPaused = !userPaused;
        preloadNextImage();
        resetRotation();
    });
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) preloadNextImage();
        resetRotation();
    });
    motion.addEventListener('change', () => { motionOverride = false; showCard(); });
    // Observe the existing global language state; no second toggle or language store.
    new MutationObserver(() => {
        if (measuredLanguage === language()) return;
        showCard(false);
        resetPauseLabel();
        reserveHeight();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    showCard();
    reserveHeight();

    if ('ResizeObserver' in window) {
        // A height write can notify this observer again. The width guard skips it.
        new ResizeObserver(() => reserveHeight()).observe(feature.parentElement);
    }
    window.addEventListener('resize', () => reserveHeight());
    // loadingdone also covers completed batches with failed font faces.
    document.fonts?.addEventListener('loadingdone', () => reserveHeight(true));
});

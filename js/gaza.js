"use strict";
//Author: Leslie Brockman
//Date: 12-11-2026
// Date Modified: 12-23-2026
// Explorer only: main.js remains responsible for shared language and navigation.
(() => {
    const explorer = document.querySelector('.gaza-page .community-explorer');
    const communities = window.GAZA_COMMUNITIES;
    if (!explorer || !Array.isArray(communities) || !communities.length) return;
    // The data order defines both governorate order and the initial community.
    const regions = new Map();
    communities.forEach(community => {
        if (!regions.has(community.regionId)) {
            regions.set(community.regionId, {
                id: community.regionId,
                en: community.governorateEn,
                ar: community.governorateAr,
            });
        }
    });
    const regionRoot = document.getElementById('gaza-region-buttons');
    const communityRoot = document.getElementById('gaza-community-buttons');
    const profile = document.getElementById('gaza-community-profile');
    const regionButtons = new Map();
    const communityButtons = new Map();
    const isArabic = () => document.documentElement.lang === 'ar';

    function bilingual(en, ar) {
        const fragment = document.createDocumentFragment();
        for (const [language, text] of [['en', en], ['ar', ar]]) {
            const span = document.createElement('span');
            span.className = `lang-${language}`;
            span.lang = language;
            span.dir = language === 'ar' ? 'rtl' : 'ltr';
            span.textContent = text;
            span.classList.toggle('hidden', (language === 'ar') !== isArabic());
            fragment.append(span);
        }
        return fragment;
    }
    function textElement(tag, en, ar, className) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        element.append(bilingual(en, ar));
        return element;
    }
    function webUrl(value) {
        if (typeof value !== 'string' || !value.trim()) return null;
        try {
            const url = new URL(value, window.location.href);
            return /^https?:$/.test(url.protocol) ? url : null;
        } catch {
            return null;
        }
    }
    function isMapUrl(value, path) {
        const url = webUrl(value);
        return url?.origin === 'https://www.openstreetmap.org' && (!path || url.pathname === path);
    }
    function setLinkDestination(link, href) {
        const destination = webUrl(href);
        if (!destination) return;
        link.href = destination.href;
        if (destination.origin !== window.location.origin) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }
    }
    function appendSource(parent, source) {
        if (!source?.labelEn || !source.labelAr || (source.url !== null && !webUrl(source.url))) return;
        const paragraph = document.createElement('p');
        if (source.url === null) {
            paragraph.append(bilingual(source.labelEn, source.labelAr));
        } else {
            const link = textElement('a', source.labelEn, source.labelAr);
            setLinkDestination(link, source.url);
            paragraph.append(link);
        }
        if (source.publicationDate) {
            const date = document.createElement('time');
            date.dateTime = source.publicationDate;
            date.textContent = source.publicationDate;
            paragraph.append(' — ', bilingual('Published ', 'تاريخ النشر '), date);
        }
        parent.append(paragraph);
    }
    function renderCurrentReport(community) {
        const current = community.weeklyRecap;
        const currentReady = current && /^\d{4}-\d{2}-\d{2}$/.test(current.date) && current.textEn && current.textAr
            && Array.isArray(current.sources) && current.sources.length > 0
            && current.sources.every(source => source?.labelEn && source.labelAr && (source.url === null || webUrl(source.url)));
        const currentPanel = document.createElement('section');
        currentPanel.className = 'community-current-report';
        const pendingDateEn = community.pendingReport?.dateLabelEn || community.reportingStart?.labelEn;
        const pendingDateAr = community.pendingReport?.dateLabelAr || community.reportingStart?.labelAr;
        currentPanel.append(textElement('h4', currentReady ? `Current Report — ${current.dateLabelEn || current.date}` : pendingDateEn ? `Current Report — ${pendingDateEn}` : 'Current Report', currentReady ? `التقرير الحالي — ${current.dateLabelAr || current.date}` : pendingDateAr ? `التقرير الحالي — ${pendingDateAr}` : 'التقرير الحالي'));
        if (currentReady) {
            if (current.paragraphs || current.emphasizeFinalParagraph) {
                const english = current.textEn.split('\n\n');
                const arabic = current.textAr.split('\n\n');
                english.forEach((paragraph, index) => {
                    const item = textElement('p', paragraph, arabic[index] || '');
                    if (current.emphasizeFinalParagraph && index === english.length - 1) {
                        const emphasis = document.createElement('strong');
                        emphasis.append(...item.childNodes); item.append(emphasis);
                    }
                    currentPanel.append(item);
                });
            } else {
                currentPanel.append(textElement('p', current.textEn, current.textAr));
            }
            currentPanel.append(textElement('h5', 'Weekly recap sources', 'مصادر الملخص الأسبوعي'));
            current.sources.forEach(source => appendSource(currentPanel, source));
        } else {
            currentPanel.append(textElement('p', community.pendingReport?.textEn || (community.pendingReport ? 'Unpublished: the report and sources are awaiting approval.' : 'Reporting pending: verified updates and sources have not yet been supplied.'), community.pendingReport?.textAr || (community.pendingReport ? 'غير منشور: التقرير والمصادر بانتظار الاعتماد.' : 'التغطية قيد الانتظار: لم تُقدَّم بعد تحديثات ومصادر موثوقة.'), 'research-pending'));
        }
        profile.append(currentPanel);
    }
    function archiveUrl(id) {
        const params = new URLSearchParams({ community: id });
        if (isArabic()) params.set('lang', 'ar');
        return 'archives/gaza/index.html?' + params;
    }
    function selectCommunity(community) {
        communityButtons.forEach((button, id) => {
            button.setAttribute('aria-pressed', String(id === community.id));
        });
        profile.replaceChildren();
        profile.dataset.communityId = community.id;
        const heading = document.createElement('h3');
        heading.id = 'gaza-community-profile-heading';
        heading.className = 'profile-community-heading';
        heading.append(textElement('span', 'ALL EYES ON GAZA!', 'كل الأنظار على غزة!', 'profile-heading-alert'));
        heading.append(textElement('span', community.nameEn, community.nameAr, 'profile-heading-place'));
        const decoration = document.createElement('span');
        decoration.className = 'profile-heading-decoration';
        decoration.setAttribute('aria-hidden', 'true');
        decoration.textContent = '✌️ 👀 ✌️';
        heading.append(decoration);
        profile.append(heading);
        profile.append(textElement('p', community.governorateEn, community.governorateAr, 'profile-area'));
        if (community.descriptionEn && community.descriptionAr) {
            profile.append(textElement('p', community.descriptionEn, community.descriptionAr));
        }
        if (community.imagePath) {
            const image = document.createElement('img');
            image.src = community.imagePath;
            image.alt = `${community.nameEn} / ${community.nameAr}`;
            image.loading = 'lazy';
            profile.append(image);
        }
        profile.append(textElement('h4', 'Community background', 'خلفية عن المجتمع'));
        if (community.backgroundEn && community.backgroundAr) {
            const english = community.backgroundEn.split('\n\n');
            const arabic = community.backgroundAr.split('\n\n');
            for (let index = 0; index < Math.max(english.length, arabic.length); index++) {
                profile.append(textElement('p', english[index] || '', arabic[index] || ''));
            }
        } else {
            profile.append(textElement('p', 'Research pending: the community background is still being researched.',
                'البحث قيد الانتظار: لا يزال البحث جاريًا حول خلفية المجتمع.', 'research-pending'));
        }
        if (community.concernsEn && community.concernsAr) {
            profile.append(textElement('h4', 'Community concerns', 'قضايا المجتمع'),
                textElement('p', community.concernsEn, community.concernsAr));
        }
        profile.append(textElement('h4', 'Community location', 'موقع المجتمع'));
        if (isMapUrl(community.locationMap?.embedUrl, '/export/embed.html')) {
            const map = document.createElement('figure');
            map.className = 'community-location-map';
            const frame = document.createElement('iframe');
            frame.src = community.locationMap.embedUrl;
            frame.title = community.locationMap.titleEn && community.locationMap.titleAr
                ? `${community.locationMap.titleEn} / ${community.locationMap.titleAr}`
                : `Approximate community location: ${community.nameEn} / الموقع التقريبي للمجتمع: ${community.nameAr}`;
            frame.loading = 'lazy';
            frame.width = '600';
            frame.height = '300';
            map.append(frame);
            map.append(textElement('figcaption',
                community.locationMap.captionEn || 'Approximate community location, not an exact residential address.',
                community.locationMap.captionAr || 'موقع تقريبي للمجتمع، وليس عنوانًا سكنيًا دقيقًا.'));
            if (isMapUrl(community.locationMap.largerMapUrl)) {
                const larger = textElement('a', community.locationMap.buttonLabelEn || 'Open larger map',
                    community.locationMap.buttonLabelAr || 'فتح خريطة أكبر', 'community-map-button');
                const pin = document.createElement('span');
                pin.className = 'community-map-button-icon';
                pin.setAttribute('aria-hidden', 'true');
                pin.textContent = '⚲';
                larger.prepend(pin);
                const external = document.createElement('span');
                external.className = 'community-map-button-icon';
                external.setAttribute('aria-hidden', 'true');
                external.textContent = '↗';
                larger.append(external);
                setLinkDestination(larger, community.locationMap.largerMapUrl);
                map.append(larger);
            }
            profile.append(map);
        } else if (webUrl(community.locationUrl)) {
            const location = textElement('a', 'View community location', 'اعرض موقع المجتمع');
            setLinkDestination(location, community.locationUrl);
            profile.append(location);
        } else {
            profile.append(textElement('p', 'Location pending: a reliable map link has not yet been confirmed.', 'الموقع قيد البحث: لم يُؤكَّد بعد رابط خريطة موثوق.', 'research-pending'));
        }
        renderCurrentReport(community);
        // Prefer multiple claim-specific references; preserve older single-source entries.
        const sources = Array.isArray(community.sources) && community.sources.length
            ? community.sources
            : community.sourceUrl ? [{ url: community.sourceUrl,
                labelEn: 'Read community source', labelAr: 'اقرأ مصدر المجتمع',
                publicationDate: community.sourcePublicationDate }] : [];
        if (sources.length) profile.append(textElement('h4', 'Community sources', 'مصادر المجتمع'));
        sources.forEach(source => {
            if (!source?.labelEn || !source.labelAr || (source.url !== null && !webUrl(source.url))) return;
            appendSource(profile, source);
            if (source.supportEn && source.supportAr) {
                profile.append(textElement('p', `Supports: ${source.supportEn}`, `يدعم: ${source.supportAr}`));
            }
        });
        const records = document.createElement('a');
        records.className = 'community-history-link';
        records.href = archiveUrl(community.id);
        records.append(
            textElement('span', 'Nobody Archives', 'أرشيف نوبودي'),
            textElement('small', 'Past Reports', 'التقارير السابقة')
        );
        profile.append(records);
    }
    function selectRegion(region) {
        regionButtons.forEach((button, id) => {
            button.setAttribute('aria-pressed', String(id === region.id));
        });
        const members = communities.filter(community => community.regionId === region.id);
        communityRoot.replaceChildren();
        communityButtons.clear();
        members.forEach(community => {
            const button = textElement('button', community.nameEn, community.nameAr, 'community-choice');
            button.type = 'button';
            button.id = `gaza-choose-${community.id}`;
            button.setAttribute('aria-controls', 'gaza-community-profile');
            button.addEventListener('click', () => selectCommunity(community));
            communityButtons.set(community.id, button);
            communityRoot.append(button);
        });
        if (members.length) selectCommunity(members[0]);
    }
    regions.forEach(region => {
        const button = textElement('button', region.en, region.ar, 'region-choice');
        button.type = 'button';
        button.dataset.regionId = region.id;
        button.setAttribute('aria-controls', 'gaza-community-buttons gaza-community-profile');
        button.addEventListener('click', () => selectRegion(region));
        regionButtons.set(region.id, button);
        regionRoot.append(button);
    });
    function syncLanguage() {
        const ar = isArabic();
        explorer.querySelectorAll('.lang-en, .lang-ar').forEach(span => {
            span.classList.toggle('hidden', span.classList.contains('lang-ar') !== ar);
        });
        const records = profile.querySelector('.community-history-link');
        if (records) records.href = archiveUrl(profile.dataset.communityId);
        profile.lang = ar ? 'ar' : 'en';
        profile.dir = ar ? 'rtl' : 'ltr';
    }
    // Read shared state; do not register a second language-toggle handler.
    new MutationObserver(syncLanguage).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    selectRegion(regions.get(communities[0].regionId));
    syncLanguage();
    document.getElementById('gaza-explorer-controls').hidden = false;
})();

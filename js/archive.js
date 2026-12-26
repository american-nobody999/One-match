/*
Author: Leslie Brockman
Date: 10-21-2026
We keep moving forward. All our ways.
Date Modified: 12-18-2026

*/
/* American Nobody Archives: manifest index + validated monthly HTML fragments. */
"use strict";

const archiveManifestURL = new URL('../archives/manifest.json', document.currentScript.src);

document.addEventListener('DOMContentLoaded', async () => {
    const main = document.getElementById('archive-main');
    if (!main || !document.getElementById('archive-entry-dialog')) return;

    let seriesButtons = [...main.querySelectorAll('.archive-series-card')];
    let monthButtons = [];
    const monthGrid = main.querySelector('.archive-month-grid');
    let renderedSeries;
    const list = main.querySelector('.archive-entry-list');
    const status = document.getElementById('archive-phase-note');
    const dialog = document.getElementById('archive-entry-dialog');
    const closeButton = dialog.querySelector('.archive-dialog-close');
    const heading = document.getElementById('archive-entry-title');
    const dateLabel = document.getElementById('archive-entry-date');
    const sampleNote = document.getElementById('archive-entry-sample-note');
    const writing = document.getElementById('archive-entry-writing');
    const english = document.getElementById('archive-entry-en');
    const arabic = document.getElementById('archive-entry-ar');
    const manifestURL = archiveManifestURL;
    const knownSeries = new Set();
    
    const cache = new Map();
    const emptyMonths = new Set();
    const historyKey = 'americanNobodyArchive';
    let manifest;
    let route = { series: null, month: null, entry: null };
    let loadedKey = null;
    let records = [];
    let generation = 0;
    let opener = null;
    let scrollState = null;
    let ignoredCloseEvents = 0;

    function applyLanguage(root) {
        const isArabic = document.documentElement.lang === 'ar';
        root.querySelectorAll('.lang-en, .lang-ar').forEach(element => {
            element.classList.toggle('hidden', element.classList.contains('lang-ar') !== isArabic);
        });
    }

    function translated(en, ar) {
        const fragment = document.createDocumentFragment();
        for (const [language, text] of [['en', en], ['ar', ar]]) {
            const span = document.createElement('span');
            span.className = `lang-${language}`;
            span.lang = language;
            span.dir = language === 'ar' ? 'rtl' : 'ltr';
            span.textContent = text;
            fragment.append(span);
        }
        return fragment;
    }

    function message(en, ar) {
        status.replaceChildren(translated(en, ar));
        applyLanguage(status);
    }

    function emptyList(en, ar) {
        const item = document.createElement('li');
        item.className = 'archive-empty';
        item.append(translated(en, ar));
        list.replaceChildren(item);
        applyLanguage(list);
    }

    function markSelected(button, selected) {
        button.setAttribute('aria-pressed', String(selected));
        button.classList.toggle('is-active', selected);
        let badge = button.querySelector('.archive-selected-label');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'archive-selected-label';
            badge.append(translated('✓ Selected', '✓ محدد'));
            button.append(badge);
        }
        badge.hidden = !selected;
    }

    function available(series, month) {
        return Boolean(manifest?.series[series]?.months[month]) && !emptyMonths.has(`${series}/${month}`);
    }

    function isVatican(series) {
        return main.dataset.archiveCollection === 'world-leaders' && series === 'pope-leo';
    }

    // Use the same validated, cached fragments for month discovery and reading.
    async function cardMonths(series) {
        const months = Object.keys(manifest.series[series].months);
        const results = await Promise.allSettled(months.map(month => loadMonth(series, month)));
        return {
            populated: new Set(months.filter((month, i) => results[i].value?.length)),
            failed: results.some(result => result.status === 'rejected')
        };
    }

    function renderMonths(populated) {
        if (renderedSeries === route.series) return;
        renderedSeries = route.series;
        const fragment = document.createDocumentFragment();
        const months = Object.keys(manifest.series[route.series]?.months || {}).sort().reverse();
        for (const month of months) {
            if (populated && !populated.has(month)) continue;
            const item = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'archive-choice archive-month-card';
            button.dataset.archiveMonth = month;
            button.setAttribute('aria-controls', 'archive-entries');
            button.setAttribute('aria-describedby', 'archive-month-note');
            const date = new Date(`${month}-01T00:00:00Z`);
            const label = language => new Intl.DateTimeFormat(language, {
                month: 'long', year: 'numeric', timeZone: 'UTC'
            }).format(date);
            button.append(translated(label('en'), label('ar')));
            item.append(button);
            fragment.append(item);
        }
        monthGrid.replaceChildren(fragment);
        monthButtons = [...monthGrid.querySelectorAll('.archive-month-card')];
    }

    function renderSelections(populated) {
        renderMonths(populated);
        seriesButtons.forEach(button => markSelected(button, button.dataset.archiveSeries === route.series));
        monthButtons.forEach(button => {
            const month = button.dataset.archiveMonth;
            button.disabled = !available(route.series, month);
            markSelected(button, !button.disabled && month === route.month);
            let note = button.querySelector('.archive-availability');
            if (!note) {
                note = document.createElement('span');
                note.className = 'archive-availability archive-entry-note';
                button.append(note);
            }
            note.replaceChildren(button.disabled
                ? translated('No entries available', 'لا توجد إدخالات متاحة')
                : translated('Available', 'متاح'));
        });
        applyLanguage(main);
    }

    // Manifest paths are relative to its own directory, never to the reader page.
    // Reject traversal, encodings, query strings, origins and unexpected filenames.
    function validateManifest(value) {
        const object = item => item && typeof item === 'object' && !Array.isArray(item);
        const slug = /^[a-z][a-z0-9-]*$/;
        if (!object(value) || value.version !== 2 || !object(value.collections) || !object(value.series)) {
            throw new Error('Invalid archive index.');
        }
        const title = item => object(item) && ['en', 'ar'].every(lang => typeof item[lang] === 'string' && item[lang].trim());
        for (const [collection, data] of Object.entries(value.collections)) {
            if (!slug.test(collection) || !title(data)) throw new Error('Invalid collection index.');
        }
        const paths = new Set();
        for (const [series, data] of Object.entries(value.series)) {
            if (!slug.test(series) || !object(data) || !Object.hasOwn(value.collections, data.collection) ||
                !title(data.title) || !object(data.months) || typeof data.directory !== 'string') {
                throw new Error('Invalid series index.');
            }
            const segments = data.directory.split('/');
            if (segments[0] !== data.collection || !segments.every(part => slug.test(part))) {
                throw new Error('Invalid collection directory.');
            }
            for (const [month, file] of Object.entries(data.months)) {
                if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month) || typeof file !== 'string' ||
                    file !== `${data.directory}/${month}.html` || paths.has(file)) {
                    throw new Error('Invalid monthly path.');
                }
                const base = new URL('.', manifestURL);
                const resolved = new URL(file, base);
                if (resolved.origin !== base.origin || !resolved.pathname.startsWith(base.pathname)) {
                    throw new Error('Archive path outside archive directory.');
                }
                paths.add(file);
            }
        }
        return value;
    }

    function prepareSeries() {
        const collection = main.dataset.archiveCollection || 'ok-series';
        const grid = main.querySelector('.archive-series-grid');
        const fragment = document.createDocumentFragment();
        for (const [series, data] of Object.entries(manifest.series)) {
            if (data.collection !== collection) continue;
            knownSeries.add(series);
            const item = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'archive-choice archive-series-card';
            button.dataset.archiveSeries = series;
            button.setAttribute('aria-controls', 'archive-months');
            button.setAttribute('aria-pressed', 'false');
            const label = translated(data.title.en, data.title.ar);
            if (collection === 'world-leaders') {
                for (const language of label.children) {
                    const parts = language.textContent.split(' — ');
                    if (parts.length !== 2) continue;
                    const country = document.createElement('span');
                    country.className = 'archive-leader-country';
                    country.textContent = parts[0];
                    const person = document.createElement('span');
                    person.className = 'archive-leader-person';
                    person.textContent = parts[1];
                    language.replaceChildren(country, person);
                }
            }
            button.append(label);
            item.append(button);
            fragment.append(item);
        }
        grid.replaceChildren(fragment);
        seriesButtons = [...grid.querySelectorAll('.archive-series-card')];
    }

    function validDate(value) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        const date = new Date(`${value}T00:00:00Z`);
        return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
    }

    function parseMonth(source, series, month, url) {
        if (/<!doctype|<\/?(?:html|head|body)(?:\s|\/?>)/i.test(source)) throw new Error('Expected HTML fragments only.');
        const parsed = new DOMParser().parseFromString(source, 'text/html');
        const tags = new Set(['ARTICLE', 'H2', 'H3', 'H4', 'H5', 'H6', 'TIME', 'DIV', 'SPAN', 'BDI', 'P', 'UL', 'OL', 'LI', 'A', 'STRONG', 'EM', 'B', 'I', 'U', 'S', 'BLOCKQUOTE', 'BR', 'HR', 'CODE', 'PRE', 'DL', 'DT', 'DD', 'SUP', 'SUB', 'CITE', 'ABBR', 'IMG', 'SECTION', 'IFRAME', 'FIGURE']);
        const attributes = new Set(['class', 'id', 'lang', 'dir', 'datetime', 'href', 'title', 'rel', 'target', 'start', 'type', 'value', 'data-entry-date', 'data-demo']);
        const ids = new Set();
        if (parsed.head.children.length) throw new Error('Unexpected document metadata.');
        for (const element of parsed.body.querySelectorAll('*')) {
            const isTrumpChoice = ['DETAILS', 'SUMMARY'].includes(element.tagName)
                && element.closest('article')?.id === 'trump-2026-11-06';
            if (element.namespaceURI !== 'http://www.w3.org/1999/xhtml' || (!tags.has(element.tagName) && !isTrumpChoice)) {
                throw new Error('Unexpected active or unsupported content.');
            }
            for (const attribute of element.attributes) {
                if (element.tagName === 'IMG' && ['src', 'alt', 'loading'].includes(attribute.name)) continue;
                if (element.tagName === 'IMG' && ['width', 'height'].includes(attribute.name) &&
                    /^[1-9][0-9]*$/.test(attribute.value)) continue;
                if (element.tagName === 'IFRAME' && ['src', 'loading', 'allow', 'referrerpolicy', 'allowfullscreen'].includes(attribute.name)) continue;
                if (element.tagName === 'SECTION' && attribute.name === 'aria-labelledby' &&
                    /^[a-z][a-z0-9-]*$/.test(attribute.value)) continue;
                if (element.tagName === 'DIV' && element.classList.contains('scrollable-gallery') &&
                    ((attribute.name === 'role' && attribute.value === 'region') ||
                     attribute.name === 'aria-label' || (attribute.name === 'tabindex' && attribute.value === '0'))) continue;
                if (!attributes.has(attribute.name) || attribute.name.startsWith('on')) {
                    throw new Error('Unexpected content attribute.');
                }
                if (['href', 'target', 'rel'].includes(attribute.name) && element.tagName !== 'A') {
                    throw new Error('Unexpected link attribute.');
                }
            }
            if (element.tagName === 'IFRAME') {
                const source = new URL(element.getAttribute('src') || '', url);
                if (source.origin !== 'https://www.youtube-nocookie.com' ||
                    !/^\/embed\/[A-Za-z0-9_-]{11}$/.test(source.pathname) || source.search || source.hash ||
                    source.username || source.password || !element.getAttribute('title')) throw new Error('Unsupported video embed.');
                if (element.getAttribute('loading') !== 'lazy' ||
                    element.getAttribute('referrerpolicy') !== 'strict-origin-when-cross-origin' ||
                    !['accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
                        'encrypted-media; picture-in-picture; fullscreen'].includes(element.getAttribute('allow'))) throw new Error('Unsupported video attributes.');
            }
            if (element.tagName === 'IMG') {
                const src = element.getAttribute('src');
                if (!src || !element.hasAttribute('alt')) throw new Error('Missing image source or alternative text.');
                const resolved = new URL(src, url);
                if (!['http:', 'https:'].includes(resolved.protocol)) throw new Error('Unsafe image source.');
                if (element.hasAttribute('loading') && !['lazy', 'eager'].includes(element.getAttribute('loading'))) throw new Error('Unsupported image loading mode.');
                element.setAttribute('src', resolved.href);
            }
            if (element.id) {
                if (ids.has(element.id)) throw new Error('Duplicate fragment ID.');
                ids.add(element.id);
            }
            if (element.hasAttribute('href')) {
                const href = element.getAttribute('href');
                const resolved = new URL(href, url);
                if (!['http:', 'https:', 'mailto:', 'tel:'].includes(resolved.protocol)) throw new Error('Unsafe link.');
                // Hash links remain local to the inserted writing. Other relative links
                // resolve against the monthly file, not the public archive page.
                if (!href.startsWith('#')) element.setAttribute('href', resolved.href);
            }
            if (element.hasAttribute('target')) {
                if (!['_blank', '_self'].includes(element.getAttribute('target'))) throw new Error('Unsupported link target.');
                if (element.getAttribute('target') === '_blank') element.setAttribute('rel', 'noopener noreferrer');
            }
        }
        if ([...parsed.body.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim())) {
            throw new Error('Unexpected text outside an entry.');
        }
        const entries = [...parsed.body.children].map(article => {
            const date = article.dataset.entryDate || '';
            if (article.tagName !== 'ARTICLE' || !article.classList.contains('archive-entry') || !validDate(date) || date.slice(0, 7) !== month) {
                throw new Error('Invalid dated entry.');
            }
            const prefix = `${series}-${date}`;
            if (article.id !== prefix && !new RegExp(`^${prefix}-[a-z0-9-]+$`).test(article.id)) throw new Error('Invalid stable entry ID.');
            if (article.hasAttribute('data-demo') && article.dataset.demo !== 'true') throw new Error('Invalid demonstration marker.');
            // Namespaced inner IDs avoid collisions between entries and the page.
            for (const element of article.querySelectorAll('[id]')) {
                if (!element.id.startsWith(`${article.id}-`)) throw new Error('Inner IDs must start with the entry ID.');
            }
            const title = article.querySelector(':scope > h3');
            const time = article.querySelector(':scope > time');
            const content = article.querySelector(':scope > .archive-entry-content');
            if (article.children.length !== 3 || !title || !time || !content || content.tagName !== 'DIV' || content.children.length !== 2 || time.dateTime !== date) throw new Error('Missing entry structure.');
            const getLanguage = (parent, language) => {
                const nodes = parent.querySelectorAll(`:scope > .lang-${language}[lang="${language}"]`);
                if (nodes.length !== 1 || !nodes[0].textContent.trim() || (language === 'ar' && nodes[0].dir !== 'rtl')) {
                    throw new Error('Missing bilingual entry content.');
                }
                return nodes[0];
            };
            const en = getLanguage(content, 'en');
            const ar = getLanguage(content, 'ar');
            if (en.tagName !== 'DIV' || ar.tagName !== 'DIV' || en.dir !== 'ltr') throw new Error('Invalid writing containers.');
            return {
                id: article.id, date, demo: article.dataset.demo === 'true',
                // Preserve line breaks in the Iran reader without changing the console labels.
                readerTitle: series === 'iran' && title.querySelector('br') ? title : null,
                titles: { en: getLanguage(title, 'en').textContent.trim(), ar: getLanguage(title, 'ar').textContent.trim() },
                dates: { en: getLanguage(time, 'en').textContent.trim(), ar: getLanguage(time, 'ar').textContent.trim() },
                en, ar
            };
        });
        return entries.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
    }

    async function loadMonth(series, month) {
        const key = `${series}/${month}`;
        if (!cache.has(key)) {
            const promise = (async () => {
                const url = new URL(manifest.series[series].months[month], manifestURL);
                const response = await fetch(url);
                if (!response.ok) throw new Error('Monthly file unavailable.');
                return parseMonth(await response.text(), series, month, url);
            })();
            cache.set(key, promise);
            // Failed loads are retryable; successful loads remain cached in memory.
            promise.catch(() => { if (cache.get(key) === promise) cache.delete(key); });
        }
        return cache.get(key);
    }

    function urlFor(selection) {
        const url = new URL(location.href);
        for (const name of ['series', 'month', 'entry']) {
            if (selection[name]) url.searchParams.set(name, selection[name]);
            else url.searchParams.delete(name);
        }
        return url;
    }

    function writeURL(selection, mode) {
        if (mode === 'none') return;
        const url = urlFor(selection);
        if (url.href === location.href) return;
        const parent = mode === 'push' && selection.entry && !new URL(location.href).searchParams.has('entry')
            ? location.href : null;
        history[mode === 'push' ? 'pushState' : 'replaceState'](
            { ...history.state, [historyKey]: { entryParent: parent } }, '', url
        );
    }

    function readURL() {
        const params = new URL(location.href).searchParams;
        const selection = { series: null, month: null, entry: null };
        const invalid = () => ({ selection, invalid: true });
        if (['series', 'month', 'entry'].some(name => params.getAll(name).length > 1)) return invalid();
        const series = params.get('series');
        const month = params.get('month');
        const entry = params.get('entry');
        if (!series) {
            if (month !== null || entry !== null || params.has('series')) return invalid();
            if (knownSeries.size === 1) selection.series = [...knownSeries][0];
            return { selection };
        }
        if (!knownSeries.has(series) || !manifest.series[series]) return invalid();
        selection.series = series;
        if (month === null) return entry !== null ? invalid() : { selection };
        if (!available(series, month)) return invalid();
        selection.month = month;
        if (entry !== null) {
            if (!new RegExp(`^${series}-${month}-[0-9]{2}(?:-[a-z0-9-]+)?$`).test(entry)) return invalid();
            selection.entry = entry;
        }
        return { selection };
    }

    // Archive labels verified against the original New York target in world-leaders.js.
    const presidentialLabels = [
        'Countdown to January 20, 2029, noon New York time',
        'العد التنازلي إلى ٢٠ يناير ٢٠٢٩، الساعة الثانية عشرة ظهرًا بتوقيت نيويورك'
    ];

    function presidentialDeadline(clock) {
        const times = clock.querySelectorAll('time[datetime]');
        if (times.length) {
            if (times.length !== 1) return null;
            const value = times[0].dateTime;
            // Require an explicit zone and reject calendar rollover (e.g. February 30).
            if (!/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(value)
                || !validDate(value.slice(0, 10))) return null;
            const target = Date.parse(value);
            return Number.isFinite(target) ? target : null;
        }
        const caption = clock.querySelector(':scope > p') || clock.previousElementSibling;
        if (!caption || caption.tagName !== 'P' || !presidentialLabels.includes(caption.textContent.trim())) return null;
        if (clock.title && clock.title !== presidentialLabels.join(' / ')) return null;
        return Date.parse('2029-01-20T12:00:00-05:00');
    }

    function instrumentCoil() {
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('class', 'instrument-coil');
        svg.setAttribute('viewBox', '62 12 218 226');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        const assembly = document.createElementNS(ns, 'use');
        assembly.setAttribute('href', '#network-side');
        svg.append(assembly);
        return svg;
    }

    // Share one recolored copy of the console artwork between both pavilion coils.
    function iranCoilPair() {
        const left = instrumentCoil();
        const right = instrumentCoil();
        const defs = document.createElementNS(left.namespaceURI, 'defs');
        const paints = {
            'url(#network-aura)': 'none', 'url(#network-wire)': 'var(--rose-wire)',
            '#131B24': 'var(--jade)', '#101C25': 'var(--persian-blue)',
            '#242E38': 'var(--sage)', '#AABBCB': 'var(--ivory)',
            '#B78D69': 'var(--hardware)', '#D8B18A': 'var(--gold)',
            '#55D6D2': 'var(--ivory)', '#B58AFF': 'var(--lavender)',
            '#A6F578': 'var(--jade)'
        };
        for (const part of ['bolt', 'node', 'turn', 'coil', 'bus', 'side']) {
            const source = document.getElementById('network-' + part);
            if (!source) return [];
            const copy = source.cloneNode(true);
            copy.id = 'iran-network-' + part;
            for (const element of [copy, ...copy.querySelectorAll('*')]) {
                for (const attribute of ['stroke', 'fill', 'color']) {
                    const paint = paints[element.getAttribute(attribute)];
                    if (paint) element.setAttribute(attribute, paint);
                }
                const ref = element.getAttribute('href');
                if (ref?.startsWith('#network-')) element.setAttribute('href', '#iran-' + ref.slice(1));
            }
            defs.append(copy);
        }
        for (const svg of [left, right]) {
            svg.querySelector('use').setAttribute('href', '#iran-network-side');
        }
        left.prepend(defs);
        return [left, right];
    }

    function prepareInstrument(clock) {
        const target = presidentialDeadline(clock);
        const ar = clock.closest('[lang]')?.lang === 'ar';
        const status = document.createElement('div');
        status.className = 'instrument-status';
        if (target === null) {
            clock.dataset.state = 'historical';
            status.textContent = ar ? 'قيمة مسجلة في الأرشيف' : 'Historical display';
            clock.prepend(status);
            return null;
        }

        // Keep the original wording visible and the archived fields available verbatim.
        const caption = clock.querySelector(':scope > time[datetime]') || clock.querySelector(':scope > p');
        const original = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = ar ? 'العرض الأصلي' : 'Original display';
        original.append(summary);
        for (const child of [...clock.childNodes]) {
            if (child !== caption) original.append(child);
        }
        const display = document.createElement('div');
        display.className = 'instrument-digits';
        display.setAttribute('role', 'timer');
        display.setAttribute('aria-live', 'off');
        display.setAttribute('aria-label', ar ? 'الوقت المتبقي' : 'Time remaining');
        const labels = ar ? ['أيام', 'ساعات', 'دقائق', 'ثوانٍ'] : ['Days', 'Hours', 'Minutes', 'Seconds'];
        const fields = labels.map(label => {
            const cell = document.createElement('div');
            const number = document.createElement('bdi');
            cell.append(number, ' ' + label);
            display.append(cell);
            return number;
        });
        clock.append(instrumentCoil(), display, instrumentCoil(), status);
        if (original.children.length > 1 || original.textContent.trim() !== summary.textContent) clock.append(original);
        clock.dataset.state = 'active';
        status.setAttribute('role', 'status');
        return now => {
            const remaining = Math.max(0, Math.ceil((target - now) / 1000));
            const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24,
                Math.floor(remaining / 60) % 60, remaining % 60];
            fields.forEach((field, index) => {
                const text = String(values[index]).padStart(2, '0');
                if (field.textContent !== text) field.textContent = text;
            });
            if (remaining) return true;
            clock.dataset.state = 'expired';
            status.textContent = ar ? 'انتهى العد التنازلي' : 'Countdown Expired';
            return false;
        };
    }

    let instrumentInterval = null;
    function stopInstruments() {
        if (instrumentInterval !== null) clearInterval(instrumentInterval);
        instrumentInterval = null;
    }

    function startInstruments() {
        stopInstruments();
        let clocks = [...writing.querySelectorAll('.trump-countdown')].map(prepareInstrument).filter(Boolean);
        function refresh() {
            const now = Date.now();
            clocks = clocks.filter(update => update(now));
            if (!clocks.length) stopInstruments();
        }
        refresh();
        if (clocks.length) instrumentInterval = setInterval(refresh, 1000);
    }

    function releaseModal() {
        stopInstruments();
        if (scrollState) {
            document.body.style.overflow = scrollState.body;
            document.documentElement.style.overflow = scrollState.html;
            scrollState = null;
        }
        if (opener?.isConnected && !opener.disabled) opener.focus({ preventScroll: true });
        opener = null;
    }

    function closeSilently() {
        if (!dialog.open) return;
        ignoredCloseEvents += 1;
        dialog.close();
        releaseModal();
    }

    const envelopeTemplate = main.querySelector('#letter-envelope');

    function usesEnvelopes() {
        return main.dataset.archiveCollection === 'love-letters-palestine' && envelopeTemplate
            && knownSeries.size === 1 && knownSeries.has('love-letters-palestine');
    }

    function envelopeLabels(entries) {
        const counts = new Map();
        const sequence = new Map();
        for (const { date } of entries) {
            for (const key of [date.slice(0, 7), date]) counts.set(key, (counts.get(key) || 0) + 1);
        }
        return entries.map(({ date }) => {
            const index = (sequence.get(date) || 0) + 1;
            sequence.set(date, index);
            const format = language => {
                const options = { month: 'long', year: 'numeric', timeZone: 'UTC' };
                if (counts.get(date.slice(0, 7)) > 1) options.day = 'numeric';
                const label = new Intl.DateTimeFormat(language, options).format(new Date(date + 'T00:00:00Z'));
                return counts.get(date) > 1 ? label + ' · ' + index.toLocaleString(language) : label;
            };
            return { en: format('en'), ar: format('ar') };
        });
    }

    // Keep the same envelope nodes mounted during dialog and history transitions.
    async function showEnvelopes(ticket, invalid) {
        const series = 'love-letters-palestine';
        if (loadedKey !== series) {
            list.setAttribute('aria-busy', 'true');
            message('Loading letters…', 'جارٍ تحميل الرسائل…');
            const months = Object.keys(manifest.series[series].months);
            const results = await Promise.allSettled(months.map(month => loadMonth(series, month)));
            if (ticket !== generation) return;
            const unique = new Map();
            for (const result of results) {
                if (result.status !== 'fulfilled') continue;
                for (const record of result.value) unique.set(record.id, record);
            }
            records = [...unique.values()].sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
            loadedKey = series;
            renderEntries(envelopeLabels(records));
            const failed = results.some(result => result.status === 'rejected');
            if (failed) {
                const item = document.createElement('li');
                item.className = 'archive-empty';
                item.append(translated('Some letters could not be loaded.', 'تعذّر تحميل بعض الرسائل.'));
                const retry = document.createElement('button');
                retry.type = 'button';
                retry.className = 'letter-retry';
                retry.append(translated('Retry', 'إعادة المحاولة'));
                retry.addEventListener('click', async () => {
                    retry.disabled = true;
                    loadedKey = null;
                    await applyRoute(route);
                    if (!dialog.open && !retry.isConnected) {
                        (list.querySelector('.letter-retry, .archive-entry-card') || main).focus();
                    }
                });
                item.append(retry);
                list.append(item);
                applyLanguage(item);
            } else if (!records.length) {
                emptyList('No archived letters yet.', 'لا توجد رسائل مؤرشفة بعد.');
            }
            list.setAttribute('aria-busy', 'false');
            message(...(failed
                ? ['Some letters could not be loaded.', 'تعذّر تحميل بعض الرسائل.']
                : [records.length + ' letters available.', 'عدد الرسائل المتاحة: ' + records.length]));
        }
        const entry = records.find(record => record.id === route.entry);
        if (entry) openEntry(entry);
        else if (invalid || route.entry) {
            if (route.entry && !list.querySelector('.letter-retry')) {
                route.entry = null;
                writeURL(route, 'replace');
            }
            message('The requested letter is unavailable.', 'الرسالة المطلوبة غير متاحة.');
        }
    }

    function renderEntries(labels) {
        const fragment = document.createDocumentFragment();
        for (const [index, entry] of records.entries()) {
            const item = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.id = `archive-button-${entry.id}`;
            button.className = 'archive-choice archive-entry-card';
            button.dataset.archiveEntry = entry.id;
            button.dataset.archiveSeries = route.series;
            const month = labels ? entry.date.slice(0, 7) : route.month;
            button.dataset.archiveMonth = month;
            button.setAttribute('aria-haspopup', 'dialog');
            button.setAttribute('aria-controls', dialog.id);
            const time = document.createElement('time');
            time.dateTime = entry.date;
            const date = labels ? labels[index] : entry.dates;
            time.append(translated(date.en, date.ar));
            const title = document.createElement('strong');
            if (labels) {
                title.append(translated('Open Letter', 'فتح الرسالة'));
                button.append(time, envelopeTemplate.content.cloneNode(true), title);
            } else {
                title.append(translated(entry.titles.en, entry.titles.ar));
                button.append(time, title);
            }
            if (entry.demo) {
                const note = document.createElement('span');
                note.className = 'archive-entry-note';
                note.append(translated('Test record · Not a historical publication', 'سجل تجريبي · ليس منشورًا تاريخيًا'));
                button.append(note);
            }
            button.addEventListener('click', () => applyRoute({ ...route, month, entry: entry.id }, 'push'));
            item.append(button);
            fragment.append(item);
        }
        list.replaceChildren(fragment);
        applyLanguage(list);
    }

    function linkArchivePhoto(image) {
        // Keep any existing editorial link intact, including on repeat passes.
        if (image.closest('a')) return;
        const link = document.createElement('a');
        link.className = 'archive-photo-link';
        link.href = image.src;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const action = image.closest('[lang]')?.lang === 'ar'
            ? 'عرض بالحجم الكامل' : 'View full size';
        if (dialog.hasAttribute('data-iran-reader')) {
            link.setAttribute('aria-label', [image.alt, action].filter(Boolean).join(' — '));
            image.replaceWith(link);
            link.append(image);
            return;
        }
        const label = document.createElement('span');
        label.textContent = action;
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = ' ↗';
        label.append(arrow);
        image.replaceWith(link);
        link.append(image, label);
    }

    function linkLetterPhotos(series) {
        if (series === 'ok-israelis' || series === 'ok-palestine') {
            writing.querySelectorAll('img').forEach(linkArchivePhoto);
        } else if (series === 'ok-america') {
            for (const gallery of writing.querySelectorAll('.ok-america-gallery')) {
                // Only America's grid replaces the horizontal scroller.
                gallery.removeAttribute('tabindex');
                gallery.querySelectorAll('.gallery-card > img').forEach(linkArchivePhoto);
            }
        }
    }

    function plateHistoricalCounts() {
        // Older records nest both language variants inside each counter.
        for (const counter of writing.querySelectorAll('.day-counter')) {
            const variants = counter.querySelectorAll(':scope > .lang-en, :scope > .lang-ar');
            for (const label of variants.length ? variants : [counter]) {
                if (label.childElementCount) continue;
                const match = label.textContent.match(/^(\D*?)([0-9٠-٩۰-۹]+)(\s*)$/u);
                if (!match) continue;
                const [, prefix, digits, suffix] = match;
                const original = document.createElement('span');
                original.className = 'archive-count-original';
                original.textContent = digits;
                const plates = document.createElement('span');
                plates.className = 'archive-count-plates';
                plates.dir = 'ltr';
                plates.setAttribute('aria-hidden', 'true');
                for (const digit of digits) {
                    const plate = document.createElement('span');
                    plate.dataset.digit = digit;
                    plates.append(plate);
                }
                label.replaceChildren(prefix, original, plates, suffix);
            }
        }
    }

    function decorateCard(header, entry) {
        // Fixed ornament only. The heading, date and message remain archive HTML.
        header.insertAdjacentHTML('afterbegin', `
            <svg class="card-crest" viewBox="0 0 360 82" aria-hidden="true" focusable="false">
              <defs>
                <g id="card-bloom" stroke="#82738D" stroke-width=".85">
                  <path fill="#D8B9BE" d="M0-7C7-14 11-6 7-2C16 2 8 10 3 6C1 15-9 10-6 4C-16 3-11-8-5-5Q-6-12 0-7Z"/>
                  <path fill="none" d="M-5-5Q-5 6 4 5M7-2Q-2-6-3 3"/>
                  <circle r="2.5" fill="#D8C18A"/>
                </g>
                <g id="card-vine">
                  <path fill="none" stroke="#A98370" d="M4 64Q60 33 111 57T165 54M45 49Q10 46 29 28Q40 20 41 33Q38 41 33 34M88 50Q109 25 124 40Q132 51 119 48"/>
                  <path fill="#B8C5AF" stroke="#82738D" stroke-width=".6" d="M24 55Q8 53 8 39Q22 41 24 55M48 49Q62 33 76 39Q67 51 48 49M79 49Q65 66 50 59Q58 49 79 49M111 57Q130 51 139 66Q119 69 111 57"/>
                  <path fill="#C5C9D9" stroke="#D8C18A" d="M70 9L78 22L70 35L62 22Z"/>
                  <path fill="#82738D" d="M70 15L74 22L70 29L66 22Z"/>
                  <use href="#card-bloom" x="44" y="45"/><use href="#card-bloom" x="98" y="52"/>
                </g>
              </defs>
              <use href="#card-vine"/><use href="#card-vine" transform="translate(360 0) scale(-1 1)"/>
              <g stroke="#82738D" stroke-width="1.2" fill="white" stroke-linejoin="round">
                <path d="M177 49Q189 19 217 6L211 18L221 14Q216 33 191 49Z"/>
                <path d="M184 44Q194 46 201 36Q211 27 219 39L213 43Q207 66 171 57L147 72L150 63L137 61L147 55L139 48L165 46Q141 32 136 9L154 19L149 5Q172 14 184 44Z"/>
                <path fill="none" d="M148 23Q162 39 177 40M163 23L177 34M165 46Q175 52 185 46"/>
              </g>
              <circle cx="211" cy="37" r="1.5" fill="#62556D"/>
              <path fill="#D8C18A" d="M216 36L225 40L215 42Z"/>
              <path fill="#B8C5AF" stroke="#58664F" stroke-width=".9" d="M217 48L233 20M223 37Q214 31 219 23Q225 28 223 37M226 32Q231 22 240 27Q234 34 226 32M232 21Q229 11 238 9Q239 17 232 21"/>
            </svg>`);
        // Only this card uses a single paragraph with five line-delimited passages.
        if (entry.id !== 'pope-leo-2026-10-16') return;
        for (const copy of [english, arabic]) {
            const paragraph = copy.querySelector(':scope > p');
            if (!paragraph || paragraph.querySelectorAll('br').length !== 4) continue;
            const lines = document.createDocumentFragment();
            let line = document.createElement('span');
            lines.append(line);
            for (const node of [...paragraph.childNodes]) {
                if (node.nodeName === 'BR') {
                    line = document.createElement('span');
                    lines.append(line);
                } else line.append(node);
            }
            paragraph.classList.add('card-message');
            paragraph.replaceChildren(lines);
        }
    }

    function openEntry(entry) {
        if (dialog.open && dialog.dataset.archiveEntry === entry.id) return;
        closeSilently();
        const isLetter = (main.dataset.archiveCollection || 'ok-series') === 'ok-series'
            && ['ok-america', 'ok-humanity', 'ok-israelis', 'ok-palestine'].includes(route.series);
        const isPrayer = main.dataset.archiveCollection === 'friday-prayers' && route.series === 'friday-prayers';
        const worldLeaders = main.dataset.archiveCollection === 'world-leaders';
        const presidential = worldLeaders && route.series === 'trump';
        const iran = worldLeaders && route.series === 'iran';
        const standardCorrespondence = presidential && entry.id !== 'trump-2026-11-06';
        const card = isVatican(route.series);
        const continuous = isLetter || isPrayer || presidential || iran || card;
        const wasContinuous = dialog.hasAttribute('data-letter-series') || dialog.hasAttribute('data-prayer-reader')
            || dialog.hasAttribute('data-presidential-reader') || dialog.hasAttribute('data-iran-reader') || dialog.hasAttribute('data-vatican-card');
        stopInstruments();
        const header = dialog.querySelector('.archive-dialog-header');
        header.querySelectorAll('.instrument-coil, .card-crest').forEach(coil => coil.remove());
        dialog.toggleAttribute('data-presidential-reader', presidential);
        dialog.toggleAttribute('data-iran-reader', iran);
        dialog.toggleAttribute('data-vatican-card', card);
        if (presidential || iran) {
            const [left, right] = iran ? iranCoilPair() : [instrumentCoil(), instrumentCoil()];
            if (left && right) {
                header.prepend(left);
                header.append(right);
            }
        }
        dialog.toggleAttribute('data-prayer-reader', isPrayer);
        if (isLetter) dialog.dataset.letterSeries = route.series;
        else delete dialog.dataset.letterSeries;

        if (continuous) {
            heading.tabIndex = -1;
            closeButton.replaceChildren(card
                ? translated('Close Card', 'إغلاق البطاقة')
                : isPrayer ? translated('Close Prayer', 'إغلاق الدعاء')
                : translated('Close Letter', 'إغلاق الرسالة'));
            writing.after(closeButton);
        } else if (wasContinuous) {
            heading.removeAttribute('tabindex');
            closeButton.replaceChildren(translated('Close', 'إغلاق'));
            dialog.querySelector('.archive-dialog-header').append(closeButton);
        }
        if (iran && entry.readerTitle) {
            heading.replaceChildren(...[...entry.readerTitle.childNodes].map(node => node.cloneNode(true)));
        } else {
            heading.replaceChildren(translated(entry.titles.en, entry.titles.ar));
        }
        const time = document.createElement('time');
        time.dateTime = entry.date;
        time.append(translated(entry.dates.en, entry.dates.ar));
        dateLabel.replaceChildren(translated(entry.demo ? 'Sample date: ' : 'Publication date: ', entry.demo ? 'تاريخ تجريبي: ' : 'تاريخ النشر: '), time);
        english.replaceChildren(...[...entry.en.childNodes].map(node => node.cloneNode(true)));
        arabic.replaceChildren(...[...entry.ar.childNodes].map(node => node.cloneNode(true)));
        if (card) decorateCard(header, entry);
        if (isPrayer || standardCorrespondence || iran) {
            writing.querySelectorAll('img').forEach(linkArchivePhoto);
        }
        if (isLetter) {
            linkLetterPhotos(route.series);
            if (route.series === 'ok-palestine') plateHistoricalCounts();
        }
        sampleNote.hidden = !entry.demo;
        dialog.setAttribute('aria-describedby', entry.demo ? 'archive-entry-date archive-entry-sample-note' : 'archive-entry-date');
        dialog.dataset.archiveEntry = entry.id;
        applyLanguage(dialog);
        opener = document.getElementById(`archive-button-${entry.id}`);
        dialog.showModal();
        if (standardCorrespondence) startInstruments();
        scrollState = { body: document.body.style.overflow, html: document.documentElement.style.overflow };
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        writing.scrollTop = 0;
        if (continuous) dialog.scrollTop = 0;
        (continuous ? heading : closeButton).focus({ preventScroll: true });
    }

    async function applyRoute(selection, mode = 'none', invalid = false) {
        const ticket = ++generation;
        if (selection.entry !== route.entry || selection.month !== route.month || selection.series !== route.series) closeSilently();
        route = { ...selection };
        if (usesEnvelopes()) route.series = 'love-letters-palestine';
        writeURL(route, mode);
        if (usesEnvelopes()) return showEnvelopes(ticket, invalid);
        let cardIndex;
        if (isVatican(route.series) && renderedSeries !== route.series) {
            renderedSeries = undefined;
            monthGrid.replaceChildren();
            list.replaceChildren();
            loadedKey = null;
            records = [];
            list.setAttribute('aria-busy', 'true');
            seriesButtons.forEach(button => markSelected(button, button.dataset.archiveSeries === route.series));
            message('Checking available months…', 'جارٍ التحقق من الأشهر المتاحة…');
            cardIndex = await cardMonths(route.series);
            if (ticket !== generation) return;
        }
        renderSelections(cardIndex?.populated);
        list.setAttribute('aria-busy', 'false');
        if (!route.series || !route.month) {
            loadedKey = null;
            records = [];
            list.replaceChildren();
            if (cardIndex?.failed) {
                message('Some months could not be verified. Reload to retry.', 'تعذّر التحقق من بعض الأشهر. أعد تحميل الصفحة للمحاولة مجددًا.');
                return;
            }
            message(...(invalid
                ? ['This archive link is unavailable or malformed. Please choose a series and an available month.', 'رابط الأرشيف غير متاح أو غير صالح. يُرجى اختيار سلسلة وشهر متاح.']
                : route.series && !monthButtons.some(button => !button.disabled)
                    ? ['No archived writing is available in this collection yet.', 'لا توجد نصوص مؤرشفة متاحة في هذه المجموعة بعد.']
                    : route.series ? ['Choose an available month. Unavailable months have no entries yet.', 'اختر شهرًا متاحًا. لا توجد إدخالات للأشهر غير المتاحة بعد.']
                        : ['Choose a series to browse available months.', 'اختر سلسلة لتصفّح الأشهر المتاحة.']));
            return;
        }
        const key = `${route.series}/${route.month}`;
        try {
            if (loadedKey !== key) {
                loadedKey = null;
                records = [];
                list.replaceChildren();
                list.setAttribute('aria-busy', 'true');
                message('Loading the selected month…', 'جارٍ تحميل الشهر المختار…');
                const result = await loadMonth(route.series, route.month);
                if (ticket !== generation) return;
                records = result;
                loadedKey = key;
                if (!records.length) {
                    emptyMonths.add(key);
                    route.month = null;
                    route.entry = null;
                    writeURL(route, 'replace');
                    renderSelections();
                    emptyList('This monthly file contains no entries yet.', 'لا يحتوي ملف هذا الشهر على إدخالات بعد.');
                    message('This month has no entries yet. Choose another available month or series.', 'لا توجد إدخالات لهذا الشهر بعد. اختر شهرًا متاحًا أو سلسلة أخرى.');
                    return;
                }
                renderEntries();
            }
            const entry = records.find(item => item.id === route.entry);
            if (route.entry && !entry) {
                route.entry = null;
                writeURL(route, 'replace');
                invalid = true;
            }
            if (entry) openEntry(entry);
            message(...(invalid
                ? ['The requested entry is unavailable. Choose one of the entries below.', 'الإدخال المطلوب غير متاح. اختر أحد الإدخالات أدناه.']
                : [`${records.length} entries available, newest first. Demonstration records are labeled.`, `عدد الإدخالات المتاحة: ${records.length}، من الأحدث إلى الأقدم. السجلات التوضيحية مميّزة.`]));
        } catch (error) {
            if (ticket !== generation) return;
            closeSilently();
            route.entry = null;
            loadedKey = null;
            records = [];
            writeURL(route, 'replace');
            emptyList('Entries could not be loaded.', 'تعذّر تحميل الإدخالات.');
            message('The monthly file could not be loaded or validated. Select the month again to retry. Use Live Server or the published site.', 'تعذّر تحميل ملف الشهر أو التحقّق منه. اختر الشهر مجددًا للمحاولة. استخدم Live Server أو الموقع المنشور.');
        } finally {
            if (ticket === generation) list.setAttribute('aria-busy', 'false');
        }
    }

    function restoreURL() {
        const result = readURL();
        if (result.invalid) writeURL(result.selection, 'replace');
        return applyRoute(result.selection, 'none', result.invalid);
    }

    // Delegation also covers dynamically generated month buttons; bind once.
    main.addEventListener('click', event => {
        const series = event.target.closest('button[data-archive-series].archive-series-card');
        if (series && main.contains(series) && manifest && series.dataset.archiveSeries !== route.series) {
            applyRoute({ series: series.dataset.archiveSeries, month: null, entry: null }, 'push');
            return;
        }
        const month = event.target.closest('button[data-archive-month].archive-month-card');
        if (month && main.contains(month) && manifest && !month.disabled) {
            applyRoute({ series: route.series, month: month.dataset.archiveMonth, entry: null }, 'push');
        }
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
        if (ignoredCloseEvents) { ignoredCloseEvents -= 1; return; }
        releaseModal();
        route.entry = null;
        const parent = history.state?.[historyKey]?.entryParent;
        if (usesEnvelopes()) route.month = null;
        if (parent && (usesEnvelopes() || parent === urlFor(route).href)) history.back();
        else writeURL(route, 'replace');
    });
    window.addEventListener('popstate', () => { if (manifest) restoreURL(); });

    const syncLanguage = () => { applyLanguage(main); applyLanguage(dialog); };
    document.addEventListener('languagechange', syncLanguage);
    window.addEventListener('languagechange', syncLanguage);
    // The current shared script changes html.lang without dispatching an event.
    // Observe that signal locally; do not add another toggle or change global state.
    new MutationObserver(syncLanguage).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    try {
        const response = await fetch(manifestURL);
        if (!response.ok) throw new Error('Archive index unavailable.');
        manifest = validateManifest(await response.json());
        prepareSeries();
        await restoreURL();
    } catch (error) {
        manifest = null;
        emptyList('The archive index is unavailable.', 'فهرس الأرشيف غير متاح.');
        message('The archive index could not be loaded. Please reload using Live Server or the published site.', 'تعذّر تحميل فهرس الأرشيف. أعد تحميل الصفحة باستخدام Live Server أو الموقع المنشور.');
    }
});

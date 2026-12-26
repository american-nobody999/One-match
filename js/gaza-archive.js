
'use strict';
//Author:leslie Brockman
// Date Modified: 12-18-2026
// Only archived records supply report text. The live dataset supplies the directory.
(() => {
    const archive = document.querySelector('[data-gaza-archive]');
    if (!archive) return;
    const isArabic = () => document.documentElement.lang === 'ar';
    function bilingual(en, ar) {
        const fragment = document.createDocumentFragment();
        for (const [lang, text] of [['en', en], ['ar', ar]]) {
            const span = document.createElement('span');
            span.className = `lang-${lang}`;
            span.lang = lang;
            span.dir = lang === 'ar' ? 'rtl' : 'ltr';
            span.textContent = text;
            span.classList.toggle('hidden', (lang === 'ar') !== isArabic());
            fragment.append(span);
        }
        return fragment;
    }
    function element(tag, en, ar) {
        const node = document.createElement(tag);
        node.append(bilingual(en, ar));
        return node;
    }
    function updateCard(update) {
        const card = document.createElement('article');
        const date = element('time', update.dateLabelEn || update.date, update.dateLabelAr || update.date);
        date.dateTime = update.date;
        const heading = document.createElement('h4');
        const link = document.createElement('a');
        link.href = '?' + new URLSearchParams({
            community: update.communityId, year: update.date.slice(0, 4),
            month: update.date.slice(5, 7), report: update.id
        });
        link.className = 'gz-report-link';
        if (isArabic()) link.href += '&lang=ar';
        link.append(date);
        heading.append(link);
        card.id = 'gz-report-' + update.id;
        card.append(heading);
        for (const [lang, text] of [['en', update.textEn], ['ar', update.textAr]]) {
            const body = document.createElement('div');
            body.className = 'lang-' + lang;
            body.classList.toggle('hidden', (lang === 'ar') !== isArabic());
            body.lang = lang;
            body.dir = lang === 'ar' ? 'rtl' : 'ltr';
            const paragraphs = text.split(/\n\s*\n/);
            paragraphs.forEach((value, i) => {
                const paragraph = document.createElement('p');
                if (update.emphasizeFinalParagraph && i === paragraphs.length - 1) {
                    const strong = document.createElement('strong');
                    strong.textContent = value;
                    paragraph.append(strong);
                } else paragraph.textContent = value;
                body.append(paragraph);
            });
            card.append(body);
        }
        if (update.sources?.length) {
            const links = document.createElement('ul');
            for (const source of update.sources) {
                const item = document.createElement('li');
                const link = element(source.url ? 'a' : 'span', source.labelEn, source.labelAr);
                if (source.url) link.href = source.url;
                item.append(link);
                if (source.publicationDate) {
                    const published = document.createElement('time');
                    published.dateTime = published.textContent = source.publicationDate;
                    item.append(' — ', published);
                }
                links.append(item);
            }
            card.append(element('h5', 'Sources', 'المصادر'), links);
        }
        return card;
    }

    const get = id => document.getElementById('gz-' + id);
    const files = get('files');
    const search = get('search');
    const list = get('records');
    const regions = new Map();
    const index = new Map();
    const byId = new Map();
    const normalize = text => text.toLowerCase().normalize('NFKD')
        .replace(/[\p{M}ـ'’]/gu, '').replace(/[-\s]+/g, ' ').trim();

    if (!Array.isArray(window.GAZA_COMMUNITIES) || !Array.isArray(window.GAZA_HISTORY)) {
        get('browser').before(element('p', 'Community history could not be loaded.',
            'تعذّر تحميل سجلات المجتمعات.'));
        return;
    }
    for (const community of window.GAZA_COMMUNITIES) {
        const { id, regionId, governorateEn, governorateAr, nameEn, nameAr } = community;
        if (index.has(id)) continue;
        if (!regions.has(regionId)) {
            regions.set(regionId, { count: 0, labels: [governorateEn, governorateAr] });
        }
        regions.get(regionId).count++;
        index.set(id, { community, records: [], terms: normalize([nameEn, nameAr, id].join(' ')) });
    }
    for (const update of window.GAZA_HISTORY) {
        const row = index.get(update.communityId);
        if (!row || byId.has(update.id)) continue;
        byId.set(update.id, update);
        const sources = update.sources.flatMap(source => Object.values(source));
        const terms = normalize([update.id, update.date, update.dateLabelEn, update.dateLabelAr,
            update.textEn, update.textAr, ...sources].join(' '));
        row.records.push({ update, terms });
    }
    for (const { records } of index.values()) {
        records.sort((a, b) => b.update.date.localeCompare(a.update.date) || a.update.id.localeCompare(b.update.id));
    }
    const params = new URLSearchParams(location.search);
    // Existing date links still filter history without visible selectors.
    const requested = params.get('report');
    if (params.get('lang') === 'ar') {
        document.addEventListener('DOMContentLoaded', () => {
            if (!isArabic()) document.getElementById('lang-toggle').click();
        }, { once: true });
    }
    const initialCommunity = params.get('community') || byId.get(requested)?.communityId;
    let selected = null;
    // A saved search must not hide an explicitly linked community.
    if (index.has(initialCommunity)) search.value = '';
    let query = normalize(search.value);
    let region = regions.has(params.get('region')) ? params.get('region') : '';
    if (index.has(initialCommunity)) region = index.get(initialCommunity).community.regionId;
    function button(labels, action) {
        const node = element('button', ...labels);
        node.type = 'button';
        node.addEventListener('click', action);
        return node;
    }
    for (const [id, { labels, count }] of regions) {
        const node = button(labels, () => {
            region = region === id ? '' : id;
            search.value = '';
            filterDirectory();
        });
        node.dataset.region = id;
        node.setAttribute('aria-controls', 'gz-files');
        node.append(element('b', String(count), String(count)));
        get('regions').append(node);
    }
    function matchingRecords(row) {
        if (!query || row.terms.includes(query)) return row.records;
        return row.records.filter(record => record.terms.includes(query));
    }

    function filterDirectory() {
        query = normalize(search.value);
        selected = null;
        list.replaceChildren();
        get('reader').hidden = true;
        files.replaceChildren();
        for (const node of get('regions').children) {
            node.setAttribute('aria-expanded', String(node.dataset.region === region));
        }
        const status = get('matches');
        status.hidden = !query && !region;
        files.hidden = true;
        if (status.hidden) return;

        for (const row of index.values()) {
            const { community } = row;
            if (region && community.regionId !== region) continue;
            if (query && !row.terms.includes(query) && !matchingRecords(row).length) continue;
            const node = button([community.nameEn, community.nameAr], () => {
                if (selected === community.id) closeReader();
                else openCommunity(community.id);
            });
            node.dataset.community = community.id;
            node.setAttribute('aria-controls', 'gz-reader');
            node.setAttribute('aria-expanded', 'false');
            const count = row.records.length;
            node.append(element('b', String(count), String(count)));
            files.append(node);
        }
        const total = files.children.length;
        files.hidden = !total;
        status.replaceChildren(total
            ? bilingual(`Communities: ${total} · Counts show historical updates`, `المجتمعات: ${total} · الأعداد تبيّن التحديثات السابقة`)
            : bilingual('No matching communities or reports.', 'لا توجد مجتمعات أو تقارير مطابقة.'));
    }

    function closeReader() {
        const active = files.querySelector('[aria-expanded="true"]');
        selected = null;
        get('reader').hidden = true;
        list.replaceChildren();
        active?.setAttribute('aria-expanded', 'false');
        active?.focus();
    }

    function openCommunity(id, fromLink = false) {
        selected = id;
        for (const node of files.children) {
            node.setAttribute('aria-expanded', String(node.dataset.community === selected));
        }
        const reportId = fromLink ? requested || '' : '';
        const year = fromLink ? params.get('year') || '' : '';
        const month = fromLink ? params.get('month') || '' : '';
        read(reportId, year, month);
        get('name').focus();
    }

    function read(reportId, year, month) {
        const row = index.get(selected);
        list.replaceChildren();
        get('reader').hidden = !row;
        if (!row) return;
        const { community } = row;
        const records = matchingRecords(row);
        get('name').replaceChildren(bilingual(community.nameEn, community.nameAr));

        const matches = records.filter(({ update }) =>
            (!year || update.date.slice(0, 4) === year) &&
            (!month || update.date.slice(5, 7) === month) &&
            (!reportId || update.id === reportId));
        get('status').replaceChildren(matches.length
            ? bilingual(`Historical reports: ${matches.length}`, `التقارير السابقة: ${matches.length}`)
            : bilingual('No historical records for this selection yet.', 'لا توجد سجلات تاريخية لهذا الاختيار حتى الآن.'));
        const latest = row.records[0];
        if (latest && matches.includes(latest)) list.append(updateCard(latest.update));
        const older = matches.filter(record => record !== latest);
        if (!older.length) return;

        const drawer = document.createElement('details');
        drawer.className = 'gz-older';
        drawer.append(element('summary', 'Older Records', 'السجلات الأقدم'));
        drawer.open = Boolean(reportId || year || month || (query && !row.terms.includes(query)));
        list.append(drawer);
        let shown = 0;
        const more = button(['Load older records', 'عرض سجلات أقدم'], loadPage);
        more.className = 'gz-more';
        function loadPage() {
            more.remove();
            let first;
            for (const { update } of older.slice(shown, shown + 3)) {
                const details = document.createElement('details');
                const summary = document.createElement('summary');
                const date = element('time', update.dateLabelEn || update.date, update.dateLabelAr || update.date);
                date.dateTime = update.date;
                summary.append(date);
                details.append(summary, updateCard(update));
                details.open = reportId === update.id;
                drawer.append(details);
                if (!first) first = summary;
            }
            if (shown) first.focus();
            shown += 3;
            if (shown < older.length) drawer.append(more);
        }
        loadPage();
    }

    function syncLanguage() {
        archive.lang = isArabic() ? 'ar' : 'en';
        archive.dir = isArabic() ? 'rtl' : 'ltr';
        for (const link of list.querySelectorAll('.gz-report-link')) {
            const url = new URL(link.href);
            if (isArabic()) url.searchParams.set('lang', 'ar');
            else url.searchParams.delete('lang');
            link.href = url.href;
        }
    }

    search.addEventListener('keydown', event => {
        if (event.key === 'ArrowDown' && files.firstElementChild) {
            event.preventDefault();
            files.firstElementChild.focus();
        }
    });
    files.addEventListener('keydown', event => {
        const node = event.target.closest('button');
        if (!node) return;
        const targets = {
            ArrowUp: node.previousElementSibling, ArrowDown: node.nextElementSibling,
            Home: files.firstElementChild, End: files.lastElementChild
        };
        if (!Object.hasOwn(targets, event.key)) return;
        event.preventDefault();
        const next = targets[event.key];
        next?.focus();
    });
    search.addEventListener('input', () => {
        region = '';
        filterDirectory();
    });
    get('back').addEventListener('click', closeReader);
    get('browser').hidden = false;
    filterDirectory();
    if (index.has(initialCommunity) && !query) openCommunity(initialCommunity, true);
    syncLanguage();
    new MutationObserver(syncLanguage).observe(document.documentElement, {
        attributes: true, attributeFilter: ['lang']
    });
})();

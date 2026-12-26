"use strict";
//author: Leslie Brockman
// Date Modified: 12-25-2026
// Shared report selection/presentation for the explorer and these archive pages only.
(() => {
    const communities = window.WEST_BANK_COMMUNITIES || [];
    const communityById = new Map(communities.map(community => [community.id, community]));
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
    function select({ communityId = '', regionId = '', month = '', limit } = {}) {
        const community = communityById.get(communityId);
        if (communityId && !community) return [];
        if (community && regionId && community.regionId !== regionId) return [];
        return (window.WEST_BANK_REPORTS || []).filter(report => {
            const direct = community && report.communityIds.includes(communityId);
            const area = community && report.coverageScope === 'broader-area' && report.regionIds.includes(community.regionId);
            return (!communityId || direct || area)
                && (!regionId || report.regionIds.includes(regionId))
                && (!month || report.publicationDate.startsWith(`${month}-`));
        }).slice().sort((a, b) => b.publicationDate.localeCompare(a.publicationDate) || a.id.localeCompare(b.id))
            .slice(0, limit === undefined ? Infinity : limit);
    }
    function scope(report, communityId) {
        return report.communityIds.includes(communityId) || report.coverageScope === 'community-specific'
            ? ['Direct community reporting', 'تغطية مباشرة للمجتمع']
            : ['Broader area reporting', 'تغطية للمنطقة الأوسع'];
    }
    function renderList(root, reports, { communityId = '', headingLevel = 'h3' } = {}) {
        root.replaceChildren();
        if (!reports.length) {
            root.append(element('p', 'No reviewed reports match this selection.', 'لا توجد تقارير تمت مراجعتها تطابق هذا الاختيار.'));
            return;
        }
        reports.forEach(report => {
            const card = document.createElement('article');
            card.className = 'reporting-entry';
            card.dataset.reportId = report.id;
            card.append(element(headingLevel, report.titleEn, report.titleAr));
            card.append(element('p', report.sourceOrganization, report.sourceOrganizationAr));
            const dates = document.createElement('p');
            dates.append(bilingual('Published: ', 'نُشر في: '));
            const published = document.createElement('time');
            published.dateTime = published.textContent = report.publicationDate;
            dates.append(published);
            card.append(dates);
            const reviewed = document.createElement('p');
            reviewed.append(bilingual('Source reviewed: ', 'تمت مراجعة المصدر: '));
            const date = document.createElement('time');
            date.dateTime = date.textContent = report.reviewedDate;
            reviewed.append(date);
            card.append(reviewed);
            card.append(element('p', ...scope(report, communityId)));
            card.append(element('p', report.summaryEn, report.summaryAr));
            const source = element('a', 'Read original reporting', 'اقرأ التقرير الأصلي');
            source.href = report.sourceUrl;
            card.append(source);
            root.append(card);
        });
    }
    function syncLanguage(root) {
        root.querySelectorAll('.lang-en, .lang-ar').forEach(span => {
            span.classList.toggle('hidden', span.classList.contains('lang-ar') !== isArabic());
        });
        root.lang = isArabic() ? 'ar' : 'en';
        root.dir = isArabic() ? 'rtl' : 'ltr';
    }
    window.WestBankReporting = { select, scope, renderList };

    const archive = document.querySelector('[data-west-bank-archive]');
    if (!archive) return;
    // The November page still uses the original monthly filters below.
    if (archive.hasAttribute('data-records-room')) {
        initRecordsRoom();
        return;
    }
    const communityFilter = document.getElementById('report-community');
    const regionFilter = document.getElementById('report-region');
    const list = document.getElementById('report-list');
    const count = document.getElementById('report-count');
    const options = [];
    function addOption(selectNode, value, en, ar) {
        const option = document.createElement('option');
        option.value = value;
        options.push({ option, en, ar });
        selectNode.append(option);
    }
    addOption(communityFilter, '', 'All communities', 'جميع المجتمعات');
    communities.forEach(community => addOption(communityFilter, community.id, community.nameEn, community.nameAr));
    addOption(regionFilter, '', 'All regions', 'جميع المناطق');
    const regions = new Map();
    communities.forEach(community => {
        if (!regions.has(community.regionId)) {
            regions.set(community.regionId, true);
            addOption(regionFilter, community.regionId,
                community.regionId === 'other-areas' ? 'Other Areas' : community.governorateEn,
                community.regionId === 'other-areas' ? 'مناطق أخرى' : community.governorateAr);
        }
    });
    const initial = new URLSearchParams(window.location.search);
    communityFilter.value = communityById.has(initial.get('community')) ? initial.get('community') : '';
    regionFilter.value = regions.has(initial.get('region')) ? initial.get('region') : '';
    function syncArchiveLanguage() {
        syncLanguage(archive);
        options.forEach(({ option, en, ar }) => { option.textContent = isArabic() ? ar : en; });
        for (const filter of [communityFilter, regionFilter]) {
            filter.lang = isArabic() ? 'ar' : 'en';
            filter.dir = isArabic() ? 'rtl' : 'ltr';
        }
    }
    function render() {
        const reports = select({ communityId: communityFilter.value, regionId: regionFilter.value, month: archive.dataset.month || '' });
        renderList(list, reports, { communityId: communityFilter.value });
        count.replaceChildren(bilingual(`${reports.length} reviewed reports`, `${reports.length} من التقارير التي تمت مراجعتها`));
        syncArchiveLanguage();
    }
    communityFilter.addEventListener('change', render);
    regionFilter.addEventListener('change', render);
    new MutationObserver(syncArchiveLanguage).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    document.getElementById('reporting-filters').hidden = false;
    render();

    // The monthly source browser and live explorer do not load history.js.
    function recordsFor(community, history) {
        const records = history.map(update => ({ kind: 'history', date: update.date, update }));
        const reportIds = new Set();
        const urls = new Set();
        for (const report of select({ communityId: community.id })) {
            if (reportIds.has(report.id) || urls.has(report.sourceUrl)) continue;
            reportIds.add(report.id);
            urls.add(report.sourceUrl);
            const kind = report.communityIds.includes(community.id) ? 'direct' : 'regional';
            records.push({ kind, date: report.publicationDate, report });
        }
        return records.sort((a, b) => b.date.localeCompare(a.date));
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
        link.className = 'wb-report-link';
        if (isArabic()) link.href += '&lang=ar';
        link.append(date);
        heading.append(link);
        card.id = 'wb-report-' + update.id;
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
                links.append(item);
            }
            card.append(element('h5', 'Sources', 'المصادر'), links);
        }
        return card;
    }

    function initRecordsRoom() {
        const get = id => document.getElementById('wb-' + id);
        const files = get('files');
        const search = get('search');
        const list = get('records');
        const types = {
            all: ['All records', 'كل السجلات'],
            history: ['Historical community updates', 'تحديثات المجتمع السابقة'],
            direct: ['Direct community source reports', 'تقارير المصادر المباشرة عن المجتمع'],
            regional: ['Related regional reporting', 'تقارير إقليمية ذات صلة']
        };
        const regions = new Map();
        const index = new Map();
        if (!Array.isArray(window.WEST_BANK_HISTORY)) {
            get('browser').before(element('p', 'Community history could not be loaded.',
                'تعذّر تحميل سجلات المجتمعات.'));
            return;
        }
        const history = new Map();
        const byId = new Map();
        for (const update of window.WEST_BANK_HISTORY) {
            if (byId.has(update.id)) continue;
            byId.set(update.id, update);
            if (!history.has(update.communityId)) history.set(update.communityId, []);
            history.get(update.communityId).push(update);
        }
        const normalize = text => text.toLowerCase().normalize('NFKD')
            .replace(/[\p{M}ـ'’]/gu, '').replace(/[-\s]+/g, ' ').trim();
        for (const community of communityById.values()) {
            const { id, regionId, governorateEn, governorateAr, nameEn, nameAr } = community;
            if (!regions.has(regionId)) {
                regions.set(regionId, { count: 0, labels: regionId === 'other-areas'
                    ? ['Other Areas', 'مناطق أخرى'] : [governorateEn, governorateAr] });
            }
            regions.get(regionId).count++;
            const records = recordsFor(community, history.get(id) || []);
            for (const record of records) {
                const data = record.update || record.report;
                const sources = (data.sources || []).flatMap(source => Object.values(source));
                record.terms = normalize([...Object.values(data).filter(v => typeof v === 'string'), ...sources].join(' '));
            }
            index.set(id, {
                community, records,
                terms: normalize([nameEn, nameAr, id].join(' '))
            });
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
        let returnId = index.has(initialCommunity) ? initialCommunity : null;
        function syncReturnLink() {
            const query = new URLSearchParams();
            if (returnId) query.set('community', returnId);
            if (isArabic()) query.set('lang', 'ar');
            const suffix = query.toString();
            get('explorer').href = '../../west-bank.html' + (suffix ? '?' + suffix : '') +
                (returnId ? '#community-profile' : '#explorer-heading');
        }
        let reportId = '';
        // A saved search must not hide an explicitly linked community.
        if (index.has(initialCommunity)) search.value = '';
        let query = normalize(search.value);
        let region = regions.has(params.get('region')) ? params.get('region') : '';
        if (index.has(initialCommunity)) region = index.get(initialCommunity).community.regionId;
        let kind = 'all';
        let year = '';
        let month = '';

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
            node.setAttribute('aria-controls', 'wb-files');
            node.append(element('b', String(count), String(count)));
            get('regions').append(node);
        }
        for (const [key, labels] of Object.entries(types)) {
            const node = button(labels, () => {
                reportId = '';
                year = month = '';
                kind = key;
                read();
            });
            node.dataset.kind = key;
            node.append(document.createElement('b'));
            get('types').append(node);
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
                node.setAttribute('aria-controls', 'wb-reader');
                node.setAttribute('aria-expanded', 'false');
                const count = history.get(community.id)?.length || 0;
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
            returnId = id;
            syncReturnLink();
            for (const node of files.children) {
                node.setAttribute('aria-expanded', String(node.dataset.community === selected));
            }
            kind = fromLink ? 'history' : 'all';
            reportId = fromLink ? requested || '' : '';
            year = fromLink ? params.get('year') || '' : '';
            month = fromLink ? params.get('month') || '' : '';
            read();
            get('name').focus();
        }

        function read() {
            const row = index.get(selected);
            list.replaceChildren();
            get('reader').hidden = !row;
            if (!row) return;
            const { community } = row;
            const records = matchingRecords(row);
            get('name').replaceChildren(bilingual(community.nameEn, community.nameAr));
            for (const node of get('types').children) {
                const key = node.dataset.kind;
                node.setAttribute('aria-pressed', String(key === kind));
                node.querySelector('b').textContent = key === 'all' ? records.length :
                    records.filter(record => record.kind === key).length;
            }
            const matches = records.filter(record => {
                if (kind === 'all') return true;
                if (record.kind !== kind) return false;
                if (kind !== 'history') return true;
                return (!year || record.date.slice(0, 4) === year)
                    && (!month || record.date.slice(5, 7) === month)
                    && (!reportId || record.update.id === reportId);
            });
            const { nameEn, nameAr } = community;
            get('status').replaceChildren(matches.length
                ? bilingual(`${nameEn} · Records: ${matches.length}`, `${nameAr} · السجلات: ${matches.length}`)
                : bilingual('No records for this selection yet.', 'لا توجد سجلات لهذا الاختيار حتى الآن.'));

            // Compare with the full chronology so an older search hit isn't promoted to latest.
            const latest = row.records.find(record => record.update);
            if (latest && matches.includes(latest)) list.append(updateCard(latest.update));
            const older = matches.filter(record => record.update && record !== latest);
            if (older.length) {
                const drawer = document.createElement('details');
                drawer.className = 'wb-older';
                drawer.append(element('summary', 'Older Records', 'السجلات الأقدم'));
                drawer.open = Boolean(reportId || year || month || (query && !row.terms.includes(query)));
                list.append(drawer);
                paginate(drawer, older);
            }
            paginate(list, matches.filter(record => record.report));
        }

        // History and reviewed sources each advance independently.
        function paginate(container, records) {
            if (!records.length) return;
            let shown = 0;
            const more = button(['Load older records', 'عرض سجلات أقدم'], () => {
                more.remove();
                loadPage();
            });
            more.className = 'wb-more';
            function loadPage() {
                const start = shown;
                let first;
                for (const record of records.slice(start, start + 3)) {
                    const period = record.date.slice(0, 7);
                    if (!shown || records[shown - 1].date.slice(0, 7) !== period) {
                        const date = new Date(period + '-01T00:00:00Z');
                        const format = lang => date.toLocaleDateString(lang, {
                            month: 'long', year: 'numeric', timeZone: 'UTC', calendar: 'gregory'
                        });
                        container.append(element('h4', format('en'), format('ar')));
                    }
                    const details = document.createElement('details');
                    const summary = document.createElement('summary');
                    const data = record.update || record.report;
                    const stamp = element('time', data.dateLabelEn || record.date, data.dateLabelAr || record.date);
                    stamp.dateTime = record.date;
                    summary.append(stamp, element('span', ...types[record.kind]));
                    if (record.report) summary.append(element('strong', data.titleEn, data.titleAr));
                    details.append(summary);
                    if (!first) first = summary;
                    details.open = !!reportId && reportId === data.id;
                    let card;
                    if (record.update) {
                        card = updateCard(record.update);
                    } else {
                        const fragment = document.createDocumentFragment();
                        renderList(fragment, [record.report], { communityId: selected, headingLevel: 'h4' });
                        card = fragment.firstElementChild;
                        const stamp = document.createElement('time');
                        stamp.dateTime = stamp.textContent = record.report.reportDate;
                        const line = element('p', 'Report date: ', 'تاريخ التقرير: ');
                        line.append(stamp);
                        card.querySelector('h4').after(line);
                    }
                    details.append(card);
                    container.append(details);
                    shown++;
                }
                if (shown < records.length) container.append(more);
                if (start) first.focus();
            }
            loadPage();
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
        syncReturnLink();
        get('browser').hidden = false;
        filterDirectory();
        if (index.has(initialCommunity) && !query) openCommunity(initialCommunity, true);
        syncLanguage(archive);
        new MutationObserver(() => {
            syncLanguage(archive);
            syncReturnLink();
            for (const link of list.querySelectorAll('.wb-report-link')) {
                const url = new URL(link.href);
                if (isArabic()) url.searchParams.set('lang', 'ar');
                else url.searchParams.delete('lang');
                link.href = url.href;
            }
        })
            .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
})();

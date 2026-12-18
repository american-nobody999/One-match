"use strict";
// Author: Leslie Brockman
// Date: 12-11-2026
// Date Modified: 12-18-2026
// Retain unmatched checks independently of the technical page catalog.
const reviewPage = ["Review and update page.","مراجعة الصفحة وتحديثها."];
const maintenance = ["Review page when needed.","مراجعة الصفحة عند الحاجة."];
const retainedTasks = {
    "united.html": [
        {id: "united:review", label: reviewPage},
        {id: "united:organizations", label: ["Review organizations.","مراجعة المنظمات."]},
        {id: "united:links", label: ["Verify social and website links.","التحقق من روابط التواصل والمواقع."]},
        {id: "united:permissions", label: ["Review support destinations and permissions.","مراجعة وجهات الدعم والأذونات."]},
        {id: "united:add", label: ["Add organizations where needed.","إضافة منظمات عند الحاجة."]},
        {id: "united:introductions", label: ["Update bilingual introductions.","تحديث المقدمات باللغتين."]},
        {id: "united:stories", label: ["Update full stories.","تحديث القصص الكاملة."]},
        {id: "united:images", label: ["Verify organization images.","التحقق من صور المنظمات."]}
    ],
    "ticket.html": [{id: "ticket:review", label: reviewPage}],
    "leslie.html": [{id: "leslie:review", label: reviewPage}],
    "circus.html": [
        {id: "circus:review", label: reviewPage},
        {id: "circus:teaser", label: ["Review the Coming Soon teaser.","مراجعة إعلان قريبًا."]},
        {id: "circus:animation", label: ["Check tent and curtain animation.","فحص حركة الخيمة والستارة."]},
        {id: "circus:collaboration", label: ["Review collaboration updates.","مراجعة تحديثات التعاون."]},
        {id: "circus:languages", label: ["Verify bilingual content.","التحقق من المحتوى باللغتين."]},
        {id: "circus:responsive", label: ["Test mobile and reduced-motion behavior.","اختبار الهاتف ووضع تقليل الحركة."]}
    ],
    "about.html": [{id: "about:maintenance", label: maintenance}],
    "arcade.html": [{id: "arcade:maintenance", label: maintenance}],
    "sailing-gaza.html": [{id: "sailing-gaza:review", label: ["Review game content, levels, and destinations.","مراجعة محتوى اللعبة ومستوياتها ووجهاتها."]}],
    "archive.html": [{id: "archive:maintenance", label: maintenance}],
    "art.html": [{id: "art:maintenance", label: maintenance}],
    "biosite/about.html": [{id: "biosite/about:maintenance", label: maintenance}],
    "biosite/hobby.html": [{id: "biosite/hobby:maintenance", label: maintenance}],
    "biosite/index.html": [{id: "biosite/index:maintenance", label: maintenance}],
    "contact.html": [{id: "contact:maintenance", label: maintenance}],
    "docs.html": [{id: "docs:maintenance", label: maintenance}],
    "education/abc123.html": [{id: "education/abc123:maintenance", label: maintenance}],
    "education/history.html": [{id: "education/history:maintenance", label: maintenance}],
    "education/math.html": [{id: "education/math:maintenance", label: maintenance}],
    "education/recess.html": [{id: "education/recess:maintenance", label: maintenance}],
    "education/science.html": [{id: "education/science:maintenance", label: maintenance}],
    "eighth-front.html": [{id: "eighth-front:maintenance", label: maintenance}],
    "face.html": [{id: "face:maintenance", label: maintenance}],
    "faithc.html": [{id: "faithc:maintenance", label: maintenance}],
    "faithi.html": [{id: "faithi:maintenance", label: maintenance}],
    "faithj.html": [{id: "faithj:maintenance", label: maintenance}],
    "featured-hero.html": [{id: "featured-hero:maintenance", label: maintenance}],
    "flip.html": [{id: "flip:maintenance", label: maintenance}],
    "legal.html": [{id: "legal:maintenance", label: maintenance}],
    "link.html": [{id: "link:maintenance", label: maintenance}],
    "mpga.html": [{id: "mpga:maintenance", label: maintenance}],
    "progress.html": [{id: "progress:maintenance", label: maintenance}],
    "quests.html": [{id: "quests:maintenance", label: maintenance}],
    "reddoor.html": [{id: "reddoor:maintenance", label: maintenance}],
    "rocks.html": [{id: "rocks:maintenance", label: maintenance}],
    "rose.html": [{id: "rose:maintenance", label: maintenance}],
    "education/color-garden.html": [{id: "education/color-garden:maintenance", label: maintenance}],
    "education/abc-numbers.html": [{id: "education/abc-numbers:maintenance", label: maintenance}],
    "education/abc-shapes.html": [{id: "education/abc-shapes:maintenance", label: maintenance}],
    "cosmic-oracle.html": [{id: "cosmic-oracle:maintenance", label: maintenance}]
};
// Keep the v1 migration independent of asynchronous catalog loading.
const linkedProjectIds = new Set([
    "index:card-reorganization",
    "index:card-replacement",
    "index:header-redesign",
    "index:footer-redesign",
    "index:double-check-completed-changes",
    "index:big-top-phase-5-completion",
    "world_leader:css-redesign-rethink",
    "world_leader:add-world-leaders"
]);
// Verified direct local references; mapped:false means unaudited resolution.
(() => {
    const legacyKey = 'american-nobody:leslie-missions:v1';
    const plannedPages = document.getElementById('planned-pages');
    const status = document.getElementById('storage-status');
    const selector = document.getElementById('dependency-page');
    const map = document.getElementById('dependency-map');
    const details = document.getElementById('dependency-details');
    const isArabic = () => document.documentElement.lang === 'ar';
    const periods = ['weekly', 'monthly', 'as-needed'];
    const permanentIds = new Set([...linkedProjectIds, ...Object.values(retainedTasks).flat().map(task => task.id)]);
    const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
    const isPage = path => typeof path === 'string' && /^(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.html$/.test(path);

    function validateOperations(data) {
        const seen = new Set(permanentIds);
        const check = valid => { if (!valid) throw new Error('Invalid mission data'); };
        function checkList(list) {
            check(Array.isArray(list) && list.length);
            for (const item of list) {
                check(isRecord(item) && typeof item.id === 'string' &&
                    /^[a-z0-9][a-z0-9_:/-]*$/.test(item.id) && !seen.has(item.id));
                seen.add(item.id);
                check(Array.isArray(item.label) && item.label.length === 2 &&
                    item.label.every(text => typeof text === 'string' && text.trim()));
            }
        }
        check(data.version === 1);
        const resources = data.resources ?? {};
        check(isRecord(resources));
        for (const [page, paths] of Object.entries(resources)) {
            check(isPage(page) && Array.isArray(paths) && new Set(paths).size === paths.length);
            check(paths.every(path => typeof path === 'string' &&
                /^(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.(css|js|json)$/.test(path)));
        }
        checkList(data.groups);
        const components = [];
        for (const group of data.groups) {
            checkList(group.components);
            for (const component of group.components) {
                const {page, archive, recurrence, cycle, tasks} = component;
                check(isPage(page) && (archive === undefined || isPage(archive)));
                check(periods.includes(recurrence));
                checkList(tasks);
                if (recurrence === 'as-needed') {
                    check(cycle === 'manual' && tasks.length === 1 && !tasks[0].conditional && !tasks[0].legacy);
                } else check(cycle === undefined);
                check(tasks.every(t => [t.conditional, t.legacy].every(flag =>
                    flag === undefined || typeof flag === 'boolean')));
                components.push(component);
            }
        }
        check(periods.every(period => components.some(c => c.recurrence === period)));
        return components;
    }

    // v1 is read-only. Resolve operational IDs only after the catalog validates.
    function readProgress(current, legacy) {
        const state = {version: 2, migrationPending: true, permanent: {}, weekly: {}, monthly: {}, 'as-needed': {}, review: {}};
        if (current !== null) {
            const saved = JSON.parse(current);
            if (saved.version !== 2 || ![undefined, true].includes(saved.migrationPending)) {
                throw new Error('Unknown progress version');
            }
            for (const name of ['permanent', ...periods, 'review']) {
                if (!isRecord(saved[name]) || !Object.values(saved[name]).every(value =>
                    value === true || (periods.includes(name) && value === 'na'))) {
                    throw new Error('Invalid progress');
                }
            }
            return saved;
        }
        const checks = legacy === null ? {} : JSON.parse(legacy);
        if (!isRecord(checks) || !Object.values(checks).every(value => typeof value === 'boolean')) {
            throw new Error('Invalid legacy progress');
        }
        const marked = Object.entries(checks).filter(([, done]) => done);
        state.permanent = Object.fromEntries(marked.filter(([id]) => permanentIds.has(id)));
        state.review = Object.fromEntries(marked.filter(([id]) => !permanentIds.has(id)));
        return state;
    }

    function resolveLegacy(state, components) {
        for (const {recurrence, tasks} of components) {
            for (const {id, legacy} of tasks) {
                if (legacy && state.review[id] === true) {
                    state[recurrence][id] = true;
                    delete state.review[id];
                }
            }
        }
    }

    function totals(tasks, checks) {
        let done = 0, skipped = 0;
        for (const task of tasks) {
            if (checks[task.id] === true) done++;
            if (checks[task.id] === 'na') skipped++;
        }
        const required = tasks.length - skipped;
        return {done, skipped, required, pending: required - done};
    }

    const storageKey = 'american-nobody:leslie-missions:v2';
    let snapshot, state, storageFailed = false;
    try {
        snapshot = localStorage.getItem(storageKey);
        state = readProgress(snapshot, snapshot === null ? localStorage.getItem(legacyKey) : null);
    } catch (_) {
        storageFailed = true;
        state = readProgress(null, null);
    }
    const completed = state.permanent;

    function bilingual(parent, tag, labels) {
        const el = document.createElement(tag);
        labels.forEach((text, index) => {
            const span = document.createElement('span');
            span.className = index ? 'lang-ar' : 'lang-en';
            span.lang = index ? 'ar' : 'en';
            span.dir = index ? 'rtl' : 'ltr';
            span.classList.toggle('hidden', index ? !isArabic() : isArabic());
            span.textContent = text;
            el.append(span);
        });
        parent.append(el);
        return el;
    }
    function save() {
        if (!storageFailed) {
            try {
                // A newer tab's edits must not be overwritten by a stale tab.
                if (localStorage.getItem(storageKey) !== snapshot) throw new Error('Progress changed');
                const next = JSON.stringify(state);
                localStorage.setItem(storageKey, next);
                snapshot = next;
            } catch (_) { storageFailed = true; }
        }
        updateStatus();
    }
    function updateStatus() {
        status.hidden = !storageFailed;
        status.replaceChildren();
        if (storageFailed) {
            bilingual(status, 'span', ['Storage unavailable, invalid or changed elsewhere. Edits are temporary. Reload before continuing.', 'التخزين غير متاح أو غير صالح أو تغيّر في نافذة أخرى. التعديلات مؤقتة. أعد التحميل قبل المتابعة.']);
        }
    }
    const switches = Array.from(document.querySelectorAll('#switchboard button'));
    const consolePanel = document.getElementById('development-console');

    function activateWorkstation(id) {
        const panel = document.getElementById(id);
        for (const button of switches) {
            const target = button.getAttribute('aria-controls');
            const selected = target === id;
            button.setAttribute('aria-pressed', String(selected));
            document.getElementById(target).hidden = !selected;
        }
        consolePanel.hidden = !consolePanel.contains(panel);
    }

    switches.forEach((button, index) => {
        button.addEventListener('click', () => activateWorkstation(button.getAttribute('aria-controls')));
        button.addEventListener('keydown', event => {
            const forward = isArabic() ? -1 : 1;
            const steps = {ArrowRight: forward, ArrowLeft: -forward, ArrowUp: -1, ArrowDown: 1};
            if (!Object.hasOwn(steps, event.key)) return;
            event.preventDefault();
            switches[(index + steps[event.key] + switches.length) % switches.length].focus();
        });
    });

    const message = document.getElementById('mission-message');
    const operations = document.getElementById('operations');
    const grid = document.getElementById('operation-grid');
    const filters = operations.querySelectorAll('[data-period]');
    const choices = [['Pending', 'قيد الانتظار'], ['Complete', 'مكتملة'], ['Not Applicable', 'لا تنطبق']];
    const cards = [];
    let loadError = false;
    let currentView = 'weekly';
    function buildTask(list, component, task) {
        const conditional = task.conditional;
        const row = document.createElement('label');
        row.className = 'mission-task';
        const input = document.createElement(conditional ? 'select' : 'input');
        input.id = 'op-' + task.id;
        row.htmlFor = input.id;
        if (conditional) {
            bilingual(row, 'span', task.label);
            for (const value of ['pending', 'done', 'na']) {
                const option = document.createElement('option');
                option.value = value;
                input.append(option);
            }
        } else input.type = 'checkbox';
        row.append(input);
        if (!conditional) bilingual(row, 'span', task.label);
        list.append(row);
        input.addEventListener('change', () => {
            const checks = state[component.recurrence];
            if (conditional && input.value === 'na') checks[task.id] = 'na';
            else if (conditional ? input.value === 'done' : input.checked) checks[task.id] = true;
            else delete checks[task.id];
            save();
            updateOperations(component);
        });
        return {input, task, conditional};
    }

    // Group each monthly or optional destination with its supporting files.
    function responsibilityFiles(component, resources) {
        const list = document.createElement('ul');
        list.className = 'responsibility-files';
        function addFiles(path, label) {
            const entry = document.createElement('li');
            const link = bilingual(entry, 'a', label);
            link.href = path;
            link.append(' ');
            list.append(entry);
            for (const file of [path, ...(resources[path] ?? [])]) {
                const name = document.createElement('bdi');
                name.dir = 'ltr';
                name.textContent = file;
                if (file === path) link.append(name);
                else {
                    const item = document.createElement('li');
                    item.append(name);
                    list.append(item);
                }
            }
        }
        addFiles(component.page, ['Page', 'الصفحة']);
        if (component.archive) addFiles(component.archive, ['Archive', 'الأرشيف']);
        return list;
    }

    function operationLinks(component, resources) {
        const links = document.createElement('div');
        links.className = 'operation-links';
        const page = document.createElement('a');
        page.dir = 'ltr';
        page.href = component.page;
        page.textContent = component.page;
        links.append(page);
        if (component.archive) bilingual(links, 'a', ['Archive', 'الأرشيف']).href = component.archive;

        const files = (paths, label) => {
            if (!paths?.length) return;
            const line = bilingual(links, 'small', label);
            const names = document.createElement('bdi');
            names.dir = 'ltr';
            names.textContent = paths.join(' · ');
            line.append(names);
        };
        files(resources[component.page], ['Page files · ', 'ملفات الصفحة · ']);
        files(resources[component.archive], ['Archive files · ', 'ملفات الأرشيف · ']);
        return links;
    }

    function buildCard(group, component, resources) {
        const optional = component.recurrence === 'as-needed';
        const card = document.createElement(optional ? 'article' : 'details');
        card.className = 'operation-card';
        card.dataset.group = group.id;
        const links = component.recurrence === 'weekly'
            ? operationLinks(component, resources)
            : responsibilityFiles(component, resources);
        if (optional) {
            card.classList.add('reminder-card');
            const row = buildTask(card, component, component.tasks[0]);
            card.append(links);
            cards.push({card, component, rows: [row]});
            grid.append(card);
            return;
        }
        const title = document.createElement('summary');
        card.append(title);
        bilingual(title, 'small', group.label);
        const heading = bilingual(title, 'strong', component.label);
        heading.id = 'component-' + component.id;
        const count = document.createElement('bdi');
        count.dir = 'ltr';
        const bar = document.createElement('progress');
        bar.setAttribute('aria-labelledby', heading.id);
        title.append(count, bar);
        card.append(links);
        const rows = component.tasks.map(task => buildTask(card, component, task));
        grid.append(card);
        cards.push({card, component, count, bar, rows});
    }

    function labelChoices() {
        for (const {rows} of cards) {
            for (const {input, conditional} of rows) {
                if (conditional) choices.forEach((names, i) => {
                    input.options[i].textContent = names[isArabic() ? 1 : 0];
                });
            }
        }
    }

    function updateOperations(changed) {
        for (const {card, component, count, bar, rows} of cards) {
            if (changed && component !== changed) continue;
            // Monthly and optional cards share a view, never a storage bucket.
            card.hidden = (component.recurrence === 'weekly') !== (currentView === 'weekly');
            if (card.hidden) continue;
            const checks = state[component.recurrence];
            const result = totals(component.tasks, checks);
            card.dataset.status = result.pending ? 'pending' : result.required ? 'complete' : 'na';
            if (bar) {
                count.textContent = result.done + '/' + result.required;
                bar.hidden = !result.required;
                bar.max = result.required || 1;
                bar.value = result.done;
            }
            for (const {task, input, conditional} of rows) {
                const value = checks[task.id];
                if (conditional) input.value = value === true ? 'done' : value === 'na' ? 'na' : 'pending';
                else input.checked = value === true;
            }
        }
        message.replaceChildren();
        if (!cards.length) {
            bilingual(message, 'p', loadError
                ? ['Operations unavailable. Check the mission data and reload.', 'تعذّر تحميل المهام. تحقّق من بيانات المهام وأعد تحميل الصفحة.']
                : ['Loading operations…', 'جارٍ تحميل المهام…']);
        }
    }

    function applyPeriod() {
        filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.period === currentView)));
        updateOperations();
    }
    filters.forEach(button => button.addEventListener('click', () => {
        currentView = button.dataset.period;
        applyPeriod();
    }));

    async function loadOperations() {
        try {
            const data = await loadCatalog('missions');
            const validated = validateOperations(data);
            for (const {recurrence, tasks} of validated) {
                for (const task of tasks) {
                    if (!task.conditional && state[recurrence][task.id] === 'na') {
                        storageFailed = true;
                        delete state[recurrence][task.id];
                        updateStatus();
                    }
                }
            }
            // Show monthly checklists before the compact optional reminders.
            for (const period of periods) {
                for (const group of data.groups) {
                    for (const component of group.components) {
                        if (component.recurrence === period) buildCard(group, component, data.resources ?? {});
                    }
                }
            }
            labelChoices();
            if (state.migrationPending) {
                resolveLegacy(state, validated);
                delete state.migrationPending;
                save();
            }
        } catch (_) {
            grid.replaceChildren();
            cards.length = 0;
            loadError = true;
        }
        applyPeriod();
    }

    // Project definitions are independent of the operational catalog and its cycle.
    const projectStatuses = new Map([
        ['active', ['Active', 'قيد التطوير']],
        ['planned', ['Planned', 'مخطط']],
        ['on-hold', ['On hold', 'معلّق']],
        ['needs-review', ['Needs review', 'يحتاج إلى مراجعة']],
        ['completed', ['Completed', 'مكتمل']]
    ]);
    const projectStatus = document.getElementById('project-status');
    const activeProjects = document.getElementById('active-projects');
    const projectCards = [];
    const stagesOf = project => project.final ? [...project.phases, project.final] : project.phases;

    function validateProjects(data) {
        const ids = new Set();
        const pages = new Set();
        const linkedTasks = new Set();
        const check = ok => { if (!ok) throw new Error('Invalid project catalog'); };
        const labels = pair => Array.isArray(pair) && pair.length === 2 &&
            pair.every(text => typeof text === 'string' && text.trim());
        function identify(item) {
            check(isRecord(item) && typeof item.id === 'string' && /^[a-z0-9][a-z0-9_:-]*$/.test(item.id));
            check(!ids.has(item.id) && labels(item.label));
            ids.add(item.id);
        }
        function files(list) {
            check(Array.isArray(list) && list.every(path => typeof path === 'string' &&
                /^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*\.(html|css|js|json|py|png|svg|jpe?g|webp|gif|woff2?)$/.test(path)));
        }
        check(data.version === 1 && Array.isArray(data.projects) && data.projects.length);
        files(data.shared);
        for (const project of data.projects) {
            identify(project);
            const {page, status, dependencies, phases, note} = project;
            check(projectStatuses.has(status) && Array.isArray(phases));
            check(note === undefined || labels(note));
            if (page !== null) {
                check(isPage(page) && !pages.has(page));
                pages.add(page);
            } else check(status !== 'active');
            const deps = [dependencies.files, dependencies.shared, dependencies.planned];
            deps.forEach(files);
            const paths = [...data.shared, ...deps.flat()];
            check(new Set(paths).size === paths.length);
            check(!paths.includes(page) || dependencies.planned.includes(page));
            check(project.final === undefined || isRecord(project.final));
            if (status === 'active') check(phases.length && !dependencies.planned.includes(page));
            for (const phase of stagesOf(project)) {
                identify(phase);
                check(Array.isArray(phase.tasks) && phase.tasks.length);
                for (const task of phase.tasks) {
                    identify(task);
                    check(task.inventory === undefined || task.inventory === true);
                    if (task.inventory) {
                        check(linkedProjectIds.has(task.id));
                        linkedTasks.add(task.id);
                    } else check(!permanentIds.has(task.id));
                }
            }
        }
        for (const id of linkedProjectIds) check(linkedTasks.has(id));
        return data;
    }

    function bindPermanent(input, id, refresh) {
        input.checked = completed[id] === true;
        input.addEventListener('change', () => {
            if (input.checked) completed[id] = true;
            else delete completed[id];
            save();
            if (refresh) refresh();
        });
    }

    function projectFiles(card, project, common) {
        const {page, dependencies: deps} = project;
        const types = new Map([
            ['html', ['HTML', 'HTML']], ['css', ['CSS', 'CSS']], ['js', ['JavaScript', 'جافاسكريبت']],
            ['json', ['Data / JSON', 'بيانات / JSON']], ['py', ['Python', 'بايثون']],
            ['other', ['Resources', 'الموارد']]
        ]);
        const groups = new Map();
        function group(paths, badge, planned = false) {
            for (const path of paths) {
                const ext = path.split('.').pop();
                const key = types.has(ext) ? ext : 'other';
                if (!groups.has(key)) groups.set(key, document.createElement('ul'));
                const li = document.createElement('li');
                const file = document.createElement(planned ? 'bdi' : 'a');
                if (!planned) file.href = path;
                file.dir = 'ltr';
                file.textContent = path;
                li.append(file);
                const kind = planned ? badge : ext === 'html' ? ['Related page', 'صفحة ذات صلة']
                    : ext === 'py' ? ['Development tool', 'أداة تطوير'] : badge;
                bilingual(li, 'small', kind);
                if (planned) li.className = 'proposed';
                groups.get(key).append(li);
            }
        }
        group(deps.files, ['Project', 'المشروع']);
        group([...(page ? common : []), ...deps.shared], ['Shared project file', 'ملف مشترك للمشروع']);
        group(deps.planned, ['Planned', 'مخطط'], true);
        if (!groups.size) return;
        const box = document.createElement('details');
        box.className = 'project-files';
        bilingual(box, 'summary', ['Project files', 'ملفات المشروع']);
        for (const [key, name] of types) {
            if (!groups.has(key)) continue;
            bilingual(box, 'h4', name);
            box.append(groups.get(key));
        }
        if (page) {
            const inspect = bilingual(box, 'button', ['Inspect snapshot', 'فحص اللقطة']);
            inspect.type = 'button';
            inspect.addEventListener('click', () => inspectPage(page));
        }
        card.append(box);
    }

    function renderPhase(parent, phase, refresh) {
        const section = document.createElement('details');
        const heading = bilingual(section, 'summary', phase.label);
        const count = document.createElement('bdi');
        heading.append(count);
        for (const task of phase.tasks) {
            const label = document.createElement('label');
            label.className = 'mission-task';
            const input = document.createElement('input');
            input.type = 'checkbox';
            label.append(input);
            bilingual(label, 'span', task.label);
            bindPermanent(input, task.id, refresh);
            section.append(label);
        }
        parent.append(section);
        return {phase, section, count};
    }

    function projectProgress(stages, checks) {
        const counts = stages.map(stage => totals(stage.tasks, checks));
        const next = counts.findIndex(result => result.pending > 0);
        const done = counts.reduce((sum, result) => sum + result.done, 0);
        const pending = counts.reduce((sum, result) => sum + result.pending, 0);
        return {counts, next, done, pending};
    }

    function renderProject(project, shared) {
        const {page, status, label, dependencies} = project;
        const planned = status === 'planned';
        const card = document.createElement('article');
        card.className = 'project-module';
        card.dataset.state = status;
        const heading = document.createElement('h3');
        heading.id = 'project-' + project.id;
        card.setAttribute('aria-labelledby', heading.id);
        card.append(heading);
        if (page) {
            const exists = !dependencies.planned.includes(page);
            const file = document.createElement(exists ? 'a' : 'bdi');
            if (exists) file.href = page;
            file.dir = 'ltr';
            file.textContent = page.split('/').pop();
            heading.append(file);
            bilingual(card, 'strong', label);
        } else bilingual(heading, 'span', label);
        bilingual(card, 'p', projectStatuses.get(status)).className = 'project-state';
        const stages = stagesOf(project);
        if (stages.length) {
            const meter = document.createElement('progress');
            meter.setAttribute('aria-labelledby', heading.id);
            const info = document.createElement('div');
            info.setAttribute('role', 'status');
            const roadmap = document.createElement('details');
            bilingual(roadmap, 'summary', planned ? ['Blueprint', 'المخطط'] : ['Phases', 'المراحل']);
            if (project.note) bilingual(roadmap, 'p', project.note);
            const rows = stages.map(stage => renderPhase(roadmap, stage, refresh));
            function refresh() {
                const {counts, next, done, pending} = projectProgress(stages, completed);
                rows.forEach(({section, count}, i) => {
                    section.classList.toggle('wired', !counts[i].pending);
                    count.textContent = counts[i].done + '/' + counts[i].required;
                });
                meter.hidden = planned && done === 0;
                meter.max = done + pending;
                meter.value = done;
                info.replaceChildren();
                bilingual(info, 'p', [
                    'Local · ' + done + ' checked · ' + pending + ' outstanding',
                    'محليًا · المنجز ' + done + ' · المتبقي ' + pending
                ]);
                if (next >= 0) {
                    bilingual(info, 'p', ['Next · ' + stages[next].label[0], 'التالي · ' + stages[next].label[1]]);
                }
                card.classList.toggle('wired', !pending);
            }
            card.append(meter, info, roadmap);
            refresh();
        } else if (project.note) bilingual(card, 'p', project.note);
        projectFiles(card, project, shared);
        (planned ? plannedPages : activeProjects).append(card);
        projectCards.push({card, project});
    }

    async function loadProjects() {
        try {
            const {projects, shared} = validateProjects(await loadCatalog('projects'));
            for (const project of projects) {
                if (project.status !== 'completed') renderProject(project, shared);
            }
            linkDirectoryProjects();
            projectStatus.replaceChildren();
        } catch (_) {
            activeProjects.replaceChildren();
            plannedPages.replaceChildren();
            projectStatus.replaceChildren();
            bilingual(projectStatus, 'span', ['Projects unavailable. Check the project data and reload.', 'المشاريع غير متاحة. تحقّق من بيانات المشاريع وأعد التحميل.']);
        }
    }

    const directorySearch = document.getElementById('inventory-search');
    const categorySelect = document.getElementById('inventory-category');
    const directoryStatus = document.getElementById('inventory-status');
    const results = document.getElementById('inventory-results');
    const directoryGroups = [];
    const directoryProjects = new Map();
    const categories = new Map([
        ['', ['All categories', 'كل الفئات']],
        ['main', ['Main navigation and utilities', 'التنقل الرئيسي والأدوات']],
        ['content', ['Content and collections', 'المحتوى والمجموعات']],
        ['education', ['Schoolhouse', 'المدرسة']],
        ['arcade', ['Arcade', 'صالة الألعاب']],
        ['circus', ['Gaza Circus', 'سيرك غزة']],
        ['biosite', ['Biography site', 'موقع السيرة']],
        ['archives', ['Archive navigation and readers', 'فهارس الأرشيف وقارئاته']],
        ['records', ['Archive files', 'ملفات الأرشيف']],
        ['support', ['Supporting markup', 'ملفات مساندة']],
        ['review', ['Legacy and review', 'ملفات قديمة وقيد المراجعة']]
    ]);
    const archiveKinds = new Map([
        ['fragment', ['Monthly fragment', 'مقتطف شهري']],
        ['standalone', ['Standalone record', 'سجل مستقل']],
        ['legacy', ['Legacy archive', 'أرشيف سابق']]
    ]);

    async function loadCatalog(name) {
        const response = await fetch('data/command-center/' + name + '.json');
        if (!response.ok) throw new Error('Catalog unavailable');
        return response.json();
    }

    function validateInventory(data) {
        const ids = new Set();
        const paths = new Set();
        const roles = ['primary', 'secondary', 'utility', 'activity', 'game', 'landing', 'reader',
            'legacy', 'placeholder', 'fragment', 'record', 'supporting'];
        const check = valid => { if (!valid) throw new Error('Invalid inventory'); };
        check(data.version === 1 && Array.isArray(data.pages) && data.pages.length);
        for (const item of data.pages) {
            const {id, path, label, category, role, status, project, archive} = item;
            check(typeof id === 'string' && /^[a-z0-9][a-z0-9._-]*$/.test(id) && !ids.has(id));
            check(isPage(path) && !paths.has(path));
            check(Array.isArray(label) && label.length === 2 &&
                label.every(text => typeof text === 'string' && text.trim()));
            check(category && categories.has(category) && roles.includes(role));
            check(['verified', 'review'].includes(status));
            check(project === undefined || (typeof project === 'string' && /^[a-z0-9][a-z0-9_-]*$/.test(project)));
            check(archive === undefined || archiveKinds.has(archive) || ['reader', 'landing'].includes(archive));
            check((role === 'fragment') === (archive === 'fragment'));
            if (role === 'fragment') check(typeof item.parent === 'string');
            check((category === 'records') === ['fragment', 'record'].includes(role));
            ids.add(id);
            paths.add(path);
        }
        const readers = new Set(data.pages.filter(item => item.role === 'reader').map(item => item.id));
        for (const {id, parent, role} of data.pages) {
            if (role === 'fragment') check(readers.has(parent));
            check(parent === undefined || (parent !== id && ids.has(parent)));
        }
        return data.pages;
    }

    function labelCategories() {
        for (const option of categorySelect.options) {
            option.textContent = categories.get(option.value)[isArabic() ? 1 : 0];
        }
    }

    function filterInventory() {
        const query = directorySearch.value.trim().toLowerCase();
        const category = categorySelect.value;
        let total = 0, matches = 0;
        for (const group of directoryGroups) {
            let visible = 0;
            for (const {row, terms} of group.rows) {
                row.hidden = Boolean(category && category !== group.category) || !terms.includes(query);
                if (!row.hidden) visible++;
            }
            group.box.hidden = !visible;
            group.count.textContent = String(visible);
            group.box.open = visible > 0 && Boolean(category || query);
            total += group.rows.length;
            matches += visible;
        }
        directoryStatus.replaceChildren();
        bilingual(directoryStatus, 'span', [
            matches + ' of ' + total + ' HTML files',
            'ملفات HTML المعروضة ' + matches + ' من ' + total
        ]);
    }

    // Either catalog may arrive first. Only link to a rendered project.
    function linkDirectoryProjects() {
        for (const [host, page] of directoryProjects) {
            const id = page.project;
            const target = projectCards.find(item => item.project.id === id);
            if (!target || host.childElementCount) continue;
            const labels = target.project.label.map((name, i) =>
                target.project.page === page.path || name === page.label[i]
                    ? ['Open project', 'فتح المشروع'][i]
                    : ['Project · ', 'المشروع · '][i] + name);
            const link = bilingual(host, 'a', labels);
            link.setAttribute('aria-describedby', 'file-' + page.id);
            link.href = '#project-' + id;
            link.addEventListener('click', event => {
                event.preventDefault();
                const {card, project} = target;
                activateWorkstation(project.status === 'planned' ? 'planned-workstation' : 'active-development');
                const heading = card.querySelector('h3');
                heading.tabIndex = -1;
                heading.focus();
                heading.scrollIntoView({block: 'nearest'});
            });
        }
    }

    function directoryRow(page, parents) {
        const row = document.createElement('li');
        const file = document.createElement('a');
        file.href = page.path;
        file.dir = 'ltr';
        file.textContent = page.path;
        file.className = 'inventory-path';
        const entry = document.createElement('div');
        entry.append(file);
        row.append(entry);
        const name = bilingual(entry, 'div', page.label);
        name.className = 'inventory-description';
        if (archiveKinds.has(page.archive)) bilingual(name, 'small', archiveKinds.get(page.archive));
        if (page.status === 'review') bilingual(name, 'small', ['Needs review', 'للمراجعة']);
        if (page.project) {
            const links = document.createElement('span');
            directoryProjects.set(links, page);
            name.append(links);
        }
        if (page.role === 'fragment') {
            const reader = bilingual(name, 'a', ['Open reader', 'فتح القارئ']);
            reader.href = parents.get(page.parent);
            reader.setAttribute('aria-describedby', 'file-' + page.id);
        }
        const button = bilingual(row, 'button', ['Project files', 'ملفات المشروع']);
        button.type = 'button';
        button.setAttribute('aria-describedby', 'file-' + page.id);
        file.id = 'file-' + page.id;
        button.addEventListener('click', () => inspectPage(page.path));
        return {row, terms: [page.path, ...page.label].join(' ').toLowerCase()};
    }

    function renderInventory(pages) {
        const parents = new Map(pages.map(page => [page.id, page.path]));
        for (const [category, title] of categories) {
            const entries = pages.filter(page => page.category === category);
            if (category && !entries.length) continue;
            const option = document.createElement('option');
            option.value = category;
            categorySelect.append(option);
            if (!category) continue;
            const box = document.createElement('details');
            box.className = 'inventory-group';
            box.dataset.category = category;
            const count = document.createElement('bdi');
            bilingual(box, 'summary', title).append(count);
            const list = document.createElement('ul');
            const rows = entries.map(page => directoryRow(page, parents));
            list.append(...rows.map(item => item.row));
            box.append(list);
            results.append(box);
            directoryGroups.push({category, box, count, rows});
        }
        labelCategories();
        linkDirectoryProjects();
        filterInventory();
        directorySearch.disabled = categorySelect.disabled = false;
        directorySearch.addEventListener('input', filterInventory);
        categorySelect.addEventListener('change', filterInventory);
    }

    async function loadInventory() {
        try {
            const pages = validateInventory(await loadCatalog('inventory'));
            renderInventory(pages);
            return pages;
        } catch (_) {
            results.replaceChildren();
            directoryStatus.replaceChildren();
            bilingual(directoryStatus, 'span', [
                'Inventory unavailable. Check the inventory data and reload.',
                'تعذّر تحميل الجرد. تحقّق من بيانات الجرد وأعد تحميل الصفحة.'
            ]);
        }
    }

    function renderRetainedTasks() {
        const legacy = document.getElementById('inventory-legacy');
        for (const [page, tasks] of Object.entries(retainedTasks)) {
            const box = document.createElement('details');
            const title = document.createElement('summary');
            title.dir = 'ltr';
            title.textContent = page;
            box.append(title);
            for (const task of tasks) {
                const label = document.createElement('label');
                label.className = 'mission-task';
                const input = document.createElement('input');
                input.type = 'checkbox';
                input.id = 'task-' + task.id;
                label.append(input);
                bilingual(label, 'span', task.label);
                bindPermanent(input, task.id);
                box.append(label);
            }
            legacy.append(box);
        }
    }


    // Dependency snapshot v1. Validate before following any edge numbers.
    const modes = [document.getElementById('dependency-forward'), document.getElementById('dependency-reverse')];
    const consumerSearch = document.getElementById('consumer-search');
    const pathSearch = document.getElementById('dependency-search');
    const types = {
        html: ['HTML', 'HTML'], javascript: ['JavaScript', 'جافاسكريبت'], css: ['CSS', 'CSS'],
        json: ['JSON', 'JSON'], python: ['Python', 'بايثون'], image: ['Image', 'صورة'],
        font: ['Font', 'خط'], audio: ['Audio', 'صوت'], video: ['Video', 'فيديو'], resource: ['Resource', 'مورد']
    };
    const statuses = {
        verified: ['Verified static reference', 'مرجع ثابت متحقق منه'],
        inferred: ['Inferred reference', 'مرجع مستنتج'],
        external: ['External host', 'مضيف خارجي'],
        missing: ['Missing local file', 'ملف محلي مفقود'],
        'case-mismatch': ['Case mismatch', 'اختلاف حالة الأحرف'],
        dynamic: ['Unresolved expression', 'تعبير ديناميكي غير محسوم'],
        planned: ['Planned requirement', 'متطلب مخطط'],
        fragment: ['Same document', 'المستند نفسه'],
        mailto: ['Email link', 'رابط بريد إلكتروني'], tel: ['Telephone link', 'رابط هاتف'],
        blocked: ['Blocked path', 'مسار محظور'], unsupported: ['Unsupported URL', 'عنوان غير مدعوم'],
        review: ['Needs review', 'بحاجة إلى مراجعة'], 'outside-base': ['Outside deployment', 'خارج نطاق النشر'],
        'circular-import': ['Circular import', 'استيراد دائري']
    };
    const relations = new Set(('link js-link directory-entry mission-page mission-archive project-page project-file ' +
        'planned tool-input tool-output stylesheet script module css-import css-url media embed svg resource srcset ' +
        'poster data-src data-video-src data-intro-src data-flyer-image data-lazy-src data-creator-video data-poster ' +
        'data-original js-media script-url document-url computed-url fetch catalog-load archive-month').split(' '));
    const issueTypes = new Set(['missing', 'case-mismatch', 'dynamic', 'planned', 'blocked', 'unsupported',
        'review', 'outside-base', 'circular-import']);
    const local = edge => edge.status === 'verified' || edge.status === 'inferred';
    const runtime = edge => edge.context === 'runtime' && local(edge);
    const owns = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
    const safePath = path => typeof path === 'string' && path.split('/').every(part =>
        /^[A-Za-z0-9_][A-Za-z0-9_ ,.-]*$/.test(part) && !part.endsWith('.'));
    const uniqueList = list => Array.isArray(list) && new Set(list).size === list.length;
    const natural = n => Number.isSafeInteger(n) && n >= 0;
    let graph;
    let reverseMode = false;
    let requestedPage = 'leslie-updates.html';

    function validateGraph(data, inventory) {
        function check(ok) { if (!ok) throw new Error('Invalid dependency snapshot'); }
        check(isRecord(data) && data.version === 1 && typeof data.scannedUTC === 'string' &&
            /^\d{4}-\d\d-\d\dT.*(?:Z|\+00:00)$/.test(data.scannedUTC) && Number.isFinite(Date.parse(data.scannedUTC)));
        check([data.files, data.counts, data.html, data.inventory, data.shared, data.issues, data.skipped].every(isRecord));
        check(Array.isArray(data.edges) && Array.isArray(data.limitations) &&
            data.limitations.every(item => typeof item === 'string') && /^\/(?:[\w-]+\/)*$/.test(data.deploymentPrefix));
        const {edges, issues, shared} = data;
        const files = new Map(Object.entries(data.files));
        const pages = new Map((inventory || []).map(page => [page.path, page]));
        const ids = new Set();
        const counts = new Map(), forms = new Map();
        const index = n => natural(n) && n < edges.length;
        const validId = id => typeof id === 'string' && /^[a-z0-9._-]+$/.test(id);
        check(Object.values(data.skipped).every(natural) && data.limitations.length > 0);
        check(files.size && natural(data.inventory.entries) && uniqueList(data.inventory.absent) &&
            uniqueList(data.inventory.unlisted) && [...data.inventory.absent, ...data.inventory.unlisted].every(safePath));
        for (const [path, file] of files) {
            check(safePath(path) && isRecord(file) && owns(types, file.type));
            counts.set(file.type, (counts.get(file.type) || 0) + 1);
            if (file.type === 'html') {
                check(isPage(path) && ['document', 'fragment', 'support'].includes(file.form));
                forms.set(file.form, (forms.get(file.form) || 0) + 1);
                if (file.pageId !== undefined) {
                    check(validId(file.pageId) && !ids.has(file.pageId));
                    ids.add(file.pageId);
                    if (inventory) {
                        const page = pages.get(path);
                        check(page && page.id === file.pageId);
                        const form = page.role === 'fragment' ? 'fragment' : page.role === 'supporting' ? 'support' : 'document';
                        check(form === file.form);
                    }
                } else check(data.inventory.unlisted.includes(path));
            } else check(file.form === undefined && file.pageId === undefined);
            check(file.localOnly === undefined || typeof file.localOnly === 'boolean');
            for (const key of ['incoming', 'outgoing']) check(uniqueList(file[key]) && file[key].every(index));
            if (file.form === 'document') check(uniqueList(file.transitive));
            else check(file.transitive === undefined);
            check(file.usedBy === undefined || uniqueList(file.usedBy));
        }
        for (const [actual, declared] of [[counts, data.counts], [forms, data.html]]) {
            check(actual.size === Object.keys(declared).length && [...actual].every(([key, n]) => declared[key] === n));
        }
        check(forms.has('document') && ids.size + data.inventory.absent.length === data.inventory.entries);
        check(data.inventory.absent.every(path => !files.has(path) && (!inventory || pages.has(path))));
        check(data.inventory.unlisted.every(path => files.get(path)?.type === 'html' && !files.get(path).pageId));
        if (inventory) check(pages.size === data.inventory.entries);

        const expectedIssues = new Map();
        for (const [kind, list] of Object.entries(issues)) {
            check(issueTypes.has(kind) && uniqueList(list) && list.every(index));
            expectedIssues.set(kind, new Set(list));
        }
        for (const [n, edge] of edges.entries()) {
            check(isRecord(edge) && files.has(edge.from) && relations.has(edge.relation));
            check(['runtime', 'navigation', 'development', 'reference'].includes(edge.context));
            check(owns(statuses, edge.status) && edge.status !== 'circular-import');
            check(edge.path === undefined && edge.evidence === undefined);
            if (edge.to !== undefined) check(safePath(edge.to));
            if (edge.status === 'planned') check(edge.relation === 'planned' && edge.context === 'reference' && validId(edge.record));
            if (['link', 'js-link', 'directory-entry', 'mission-page', 'mission-archive', 'project-page'].includes(edge.relation)) {
                check(['navigation', 'development'].includes(edge.context));
            }
            if (local(edge)) check(files.has(edge.to));
            if (['planned', 'missing', 'case-mismatch'].includes(edge.status)) check(edge.to && !files.has(edge.to));
            if (edge.status === 'external') check(edge.to === undefined);
            if (edge.host !== undefined) check(edge.status === 'external' && typeof edge.host === 'string' && /^[a-z0-9.-]+$/.test(edge.host));
            if (edge.document !== undefined) check(files.get(edge.document)?.form === 'document');
            for (const key of ['line', 'occurrences']) if (edge[key] !== undefined) check(natural(edge[key]) && edge[key] > 0);
            for (const key of ['collection', 'record']) if (edge[key] !== undefined) check(validId(edge[key]));
            if (edge.status === 'case-mismatch') check(uniqueList(edge.candidates) && edge.candidates.length &&
                edge.candidates.every(path => files.has(path) && path.toLowerCase() === edge.to.toLowerCase()));
            else check(edge.candidates === undefined);
            if (issueTypes.has(edge.status)) check(expectedIssues.get(edge.status)?.delete(n));
        }
        for (const [kind, remaining] of expectedIssues) {
            if (kind === 'circular-import') check([...remaining].every(n => ['module', 'css-import'].includes(edges[n].relation)));
            else check(!remaining.size);
        }

        let incoming = 0, outgoing = 0;
        const consumers = new Map();
        for (const [path, file] of files) {
            check(file.outgoing.every(n => edges[n].from === path) && file.incoming.every(n => edges[n].to === path));
            outgoing += file.outgoing.length;
            incoming += file.incoming.length;
            if (file.form !== 'document') continue;
            const direct = new Set(file.outgoing.map(n => edges[n]).filter(runtime).map(edge => edge.to));
            for (const target of file.transitive) {
                check(files.has(target) && target !== path && !direct.has(target));
            }
            direct.delete(path);
            for (const target of [...direct, ...file.transitive]) {
                if (!consumers.has(target)) consumers.set(target, new Set());
                consumers.get(target).add(path);
            }
        }
        check(outgoing === edges.length && incoming === edges.filter(edge => files.has(edge.to)).length);
        check(Object.keys(shared).every(path => files.has(path)));
        for (const [path, file] of files) {
            const usage = consumers.get(path) || new Set();
            const users = file.usedBy || [];
            check(users.length === usage.size && users.every(page => usage.has(page)));
            check(usage.size > 1 ? shared[path] === usage.size : !owns(shared, path));
        }
        return {files, pages, edges, issues, shared};
    }
    // Presentation order only. Keep original scanner classifications in evidence.
    const groupNames = {
        css: ['Stylesheets', 'أوراق الأنماط'],
        javascript: ['JavaScript', 'جافاسكريبت'],
        data: ['JSON and data', 'ملفات JSON والبيانات'],
        tools: ['Development relationships', 'علاقات التطوير'],
        requirements: ['Project and catalog references', 'مراجع المشاريع والفهارس'],
        incoming: ['Incoming runtime references', 'مراجع التشغيل الواردة'],
        directUsers: ['Direct document consumers', 'المستندات المستخدمة مباشرة'],
        indirectUsers: ['Indirect document consumers', 'المستندات المستخدمة بشكل غير مباشر'],
    };
    const forms = {
        document: ['HTML document', 'مستند HTML'], fragment: ['Archive fragment', 'مقتطف أرشيف'],
        support: ['Supporting HTML', 'ملف HTML مساند']
    };

    function indexGraph(snapshot) {
        const {files, edges, issues} = snapshot;
        const nodes = new Map(), proposals = new Map();
        for (const [path, file] of files) {
            const outgoing = file.outgoing.map(n => edges[n]);
            const incoming = file.incoming.map(n => edges[n]);
            const direct = new Set(outgoing.filter(runtime).map(edge => edge.to));
            nodes.set(path, {outgoing, incoming, direct, indirect: new Set(file.transitive || [])});
        }
        for (const n of issues.planned || []) {
            const edge = edges[n];
            if (!proposals.has(edge.record)) proposals.set(edge.record, []);
            proposals.get(edge.record).push(edge);
        }
        const planned = new Map();
        for (const list of proposals.values()) {
            for (const edge of list) if (isPage(edge.to)) planned.set(edge.to, list);
        }
        const resources = [...files.keys()].sort();
        const html = resources.filter(path => files.get(path).type === 'html');
        return {...snapshot, nodes, planned, resources, html: [...html, ...planned.keys()]};
    }

    function addGroup(groups, key, item) {
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(item);
    }

    function resourceGroup(type) {
        return {css: 'css', javascript: 'javascript', json: 'data'}[type];
    }

    function forwardGroups(path) {
        const groups = new Map([['css', []], ['javascript', []], ['data', []]]);
        const node = graph.nodes.get(path);
        if (!node) return groups;
        for (const edge of node.outgoing) {
            if (edge.context !== 'runtime') continue;
            let key;
            if (local(edge)) key = resourceGroup(graph.files.get(edge.to).type);
            else if (edge.status === 'external') {
                if (['stylesheet', 'css-import'].includes(edge.relation)) key = 'css';
                if (['script', 'module'].includes(edge.relation)) key = 'javascript';
                if (['catalog-load', 'fetch'].includes(edge.relation)) key = 'data';
            }
            if (key) groups.get(key).push(edge);
        }
        const reached = new Set([path, ...node.direct, ...node.indirect]);
        for (const target of node.indirect) {
            const key = resourceGroup(graph.files.get(target).type);
            if (!key) continue;
            const evidence = graph.nodes.get(target).incoming.filter(edge =>
                runtime(edge) && reached.has(edge.from) && (!edge.document || edge.document === path));
            groups.get(key).push({path: target, evidence, indirect: true});
        }
        return groups;
    }

    function reverseGroups(path) {
        const groups = new Map();
        for (const page of graph.files.get(path).usedBy || []) {
            const node = graph.nodes.get(page);
            const key = node.direct.has(path) ? 'directUsers' : 'indirectUsers';
            addGroup(groups, key, {path: page});
        }
        for (const edge of graph.nodes.get(path).incoming) {
            if (edge.context === 'navigation') continue;
            const key = {runtime: 'incoming', development: 'tools', reference: 'requirements'}[edge.context];
            addGroup(groups, key, edge);
        }
        return groups;
    }

    function pathText(parent, path) {
        const text = document.createElement('bdi');
        text.dir = 'ltr';
        text.textContent = path;
        parent.append(text);
        return text;
    }

    function lookupButton(parent, path, reverse, compact = false) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dir = 'ltr';
        pathText(button, path);
        const action = bilingual(button, 'small', reverse ? [' · Reverse', ' · عكسي'] : [' · Inspect page', ' · فحص الصفحة']);
        if (compact) action.className = 'lookup-action';
        button.dataset.lookup = reverse ? 'reverse' : 'forward';
        button.dataset.path = path;
        parent.append(button);
    }

    function fileLabel(parent, path) {
        const file = graph.files.get(path);
        const page = graph.pages.get(path);
        if (!file) return;
        bilingual(parent, 'small', forms[file.form] || types[file.type]);
        if (page) {
            bilingual(parent, 'small', page.label);
            if (archiveKinds.has(page.archive)) bilingual(parent, 'small', archiveKinds.get(page.archive));
            if (page.role === 'placeholder') bilingual(parent, 'small', ['Placeholder', 'صفحة مؤقتة']);
            if (page.role === 'legacy') bilingual(parent, 'small', ['Legacy', 'صفحة سابقة']);
            if (page.status === 'review') bilingual(parent, 'small', ['Needs review', 'للمراجعة']);
        }
        if (file.localOnly) bilingual(parent, 'small', ['Local only', 'محلي فقط']);
        if (graph.shared[path]) {
            const n = graph.shared[path];
            bilingual(parent, 'small', ['Shared · ' + n + ' documents', 'مشترك · ' + n + ' مستندات']);
        }
    }

    // Populate a compartment only on first opening. Its nodes survive language changes.
    function compartment(parent, label, count, populate) {
        const box = document.createElement('details');
        const title = bilingual(box, 'summary', label);
        pathText(title, String(count));
        box.addEventListener('toggle', () => {
            if (!box.open || box.dataset.ready) return;
            box.dataset.ready = 'true';
            const body = document.createElement('div');
            populate(body);
            box.append(body);
        });
        parent.append(box);
        return box;
    }

    function evidenceLine(parent, edge) {
        const line = document.createElement('p');
        pathText(line, edge.from + (edge.line ? ' · L' + edge.line : '') + ' · ' + edge.relation);
        for (const [field, labels] of [['document', ['Document', 'المستند']], ['collection', ['Collection', 'المجموعة']], ['record', ['Record', 'السجل']]]) {
            if (!edge[field]) continue;
            bilingual(line, 'span', labels.map(text => ' · ' + text + ' '));
            pathText(line, edge[field]);
        }
        if (edge.occurrences) pathText(line, ' × ' + edge.occurrences);
        bilingual(line, 'span', statuses[edge.status].map(label => ' · ' + label));
        if (edge.candidates) {
            bilingual(line, 'span', [' · Possible spelling ', ' · تهجئة محتملة ']);
            pathText(line, edge.candidates.join(', '));
        }
        parent.append(line);
    }

    function renderRows(parent, rows, incoming = false) {
        const entries = new Map();
        for (const item of rows) {
            const path = item.path || (incoming ? item.from : item.to);
            const source = !path && !item.host ? item.from : null;
            const key = JSON.stringify([path, item.host, source, item.status, item.path ? null : item.relation]);
            if (!entries.has(key)) entries.set(key, {item, path, evidence: []});
            const entry = entries.get(key);
            if (item.path) entry.evidence.push(...(item.evidence || []));
            else entry.evidence.push(item);
        }
        for (const {item, path, evidence} of entries.values()) {
            const row = document.createElement('div');
            row.className = incoming ? 'dependency-row' : 'dependency-row page-resource';
            const info = document.createElement('div');
            if (path && graph.files.has(path) && (item.path || local(item))) {
                const html = graph.files.get(path).type === 'html';
                lookupButton(row, path, !(incoming && html));
                fileLabel(info, path);
            } else {
                pathText(row, path || item.host || item.from);
            }
            row.append(info);
            if (item.indirect) bilingual(info, 'small', ['Indirect', 'غير مباشر']);
            if (item.path && evidence.length) {
                const status = evidence.some(edge => edge.status === 'inferred') ? 'inferred' : 'verified';
                bilingual(info, 'small', statuses[status]);
            }
            if (item.status) {
                const badge = bilingual(info, 'small', statuses[item.status]);
                if (issueTypes.has(item.status)) badge.className = 'dependency-warning';
            }
            if (incoming && evidence.length) {
                compartment(row, ['Evidence', 'الأدلة'], evidence.length, body => {
                    for (const edge of evidence) evidenceLine(body, edge);
                });
            }
            parent.append(row);
        }
    }

    function selectorType(path) {
        return graph.files.get(path)?.type || (graph.planned.has(path) ? 'html' : '');
    }

    function consumerPanel(headline, path, file, page) {
        headline.className = 'consumer-panel';
        const identity = document.createElement('div');
        identity.className = 'consumer-file';
        if (file.type === 'html') lookupButton(identity, path, false, true);
        else pathText(identity, path);
        if (page) bilingual(identity, 'span', page.label);
        bilingual(identity, 'small', forms[file.form] || types[file.type]);

        const meter = document.createElement('div');
        meter.className = 'consumer-count';
        const count = file.usedBy?.length || 0;
        pathText(meter, String(count));
        bilingual(meter, 'small', ['Potential runtime consumers', 'مستندات التشغيل المحتملة']);
        if (!count) bilingual(meter, 'span', [
            'No resource consumers detected in the current snapshot.',
            'لم تُكتشف أي ملفات تستخدم هذا المورد في اللقطة الحالية.'
        ]);
        headline.append(identity, meter);
    }

    function showDependencies() {
        const path = selector.value;
        selector.dataset.type = selectorType(path);
        map.replaceChildren();
        details.replaceChildren();
        if (!path) {
            bilingual(map, 'span', ['No matching files.', 'لا توجد ملفات مطابقة.']);
            return;
        }
        const file = graph.files.get(path);
        if (!reverseMode) requestedPage = path;
        const groups = reverseMode ? reverseGroups(path) : forwardGroups(path);
        const headline = document.createElement('div');
        const page = graph.pages.get(path);
        if (reverseMode) consumerPanel(headline, path, file, page);
        else {
            if (file?.type === 'html') lookupButton(headline, path, true, true);
            else pathText(headline, path);
            if (page) bilingual(headline, 'span', page.label);
            else if (!file) bilingual(headline, 'span', statuses.planned);
            else bilingual(headline, 'span', types[file.type]);
        }
        map.append(headline);
        const colors = {
            tools: 'internal', requirements: 'internal',
            directUsers: 'navigation', indirectUsers: 'navigation', incoming: 'internal'
        };
        const incoming = reverseMode;
        for (const [key, label] of Object.entries(groupNames)) {
            const items = groups.get(key);
            if (!items) continue;
            const box = compartment(details, label, items.length, body => renderRows(body, items, incoming));
            box.dataset.kind = colors[key] || key;
        }
    }

    function selectFile(path = '') {
        const query = reverseMode ? pathSearch.value.trim().toLowerCase() : '';
        const paths = reverseMode ? graph.resources : graph.html;
        const options = [];
        for (const name of paths) {
            if (!name.toLowerCase().includes(query)) continue;
            const option = document.createElement('option');
            option.value = name;
            option.dataset.type = selectorType(name);
            option.textContent = name;
            options.push(option);
        }
        selector.replaceChildren(...options);
        selector.disabled = !options.length;
        if (options.some(option => option.value === path)) selector.value = path;
        else selector.value = options[0]?.value || '';
        showDependencies();
    }

    function openLookup(path, reverse) {
        activateWorkstation('system-dependencies');
        if (!graph) {
            if (!reverse) requestedPage = path;
            map.focus();
            return;
        }
        reverseMode = reverse;
        consumerSearch.hidden = !reverse;
        pathSearch.disabled = !reverse;
        modes.forEach((button, i) => button.setAttribute('aria-pressed', String(reverse === Boolean(i))));
        pathSearch.value = '';
        if (!reverse && !graph.html.includes(path)) path = requestedPage;
        if (reverse && !graph.files.has(path)) path = graph.resources[0];
        selectFile(path);
        selector.focus();
    }

    function inspectPage(path) {
        openLookup(path, false);
    }

    async function loadDependencies(inventoryPromise) {
        try {
            const [snapshot, pages] = await Promise.all([loadCatalog('dependencies'), inventoryPromise]);
            graph = indexGraph(validateGraph(snapshot, pages));
            modes.forEach((button, i) => {
                button.disabled = false;
                button.addEventListener('click', () => openLookup(selector.value, Boolean(i)));
            });
            pathSearch.addEventListener('input', () => {
                if (reverseMode) selectFile(selector.value);
            });
            selector.addEventListener('change', showDependencies);
            document.getElementById('system-dependencies').addEventListener('click', event => {
                const button = event.target.closest('button[data-lookup]');
                if (button) openLookup(button.dataset.path, button.dataset.lookup === 'reverse');
            });
            selectFile(requestedPage);
        } catch (_) {
            graph = null;
            map.replaceChildren();
            map.dataset.error = 'true';
            details.replaceChildren();
            modes.forEach(button => { button.disabled = true; });
            selector.disabled = pathSearch.disabled = true;
            bilingual(map, 'span', [
                'Dependency snapshot unavailable or invalid. Check the generated file and reload.',
                'لقطة الاعتماديات غير متاحة أو غير صالحة. تحقّق من الملف المولّد وأعد التحميل.'
            ]);
        }
    }

    renderRetainedTasks();
    applyPeriod();
    loadOperations();
    loadProjects();
    loadDependencies(loadInventory());

    function syncLanguage() {
        document.getElementById('command-center').querySelectorAll('.lang-en, .lang-ar').forEach(el => {
            el.classList.toggle('hidden', el.classList.contains('lang-ar') ? !isArabic() : isArabic());
        });
        labelChoices();
        labelCategories();
        updateOperations();
        updateStatus();
    }
    new MutationObserver(syncLanguage).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
    syncLanguage();
})();

(() => {
    const template = document.getElementById('world-clock-face');
    const clocks = Array.from(document.querySelectorAll('.world-clock'), clock => {
        const face = template.content.firstElementChild.cloneNode(true);
        clock.querySelector('.world-clock-dial').append(face);
        return {
            face,
            names: { en: clock.dataset.nameEn, ar: clock.dataset.nameAr },
            hands: ['hour', 'minute', 'second'].map(unit => face.querySelector(`.world-clock-${unit}`)),
            formatter: new Intl.DateTimeFormat('en-GB', {
                timeZone: clock.dataset.zone, hourCycle: 'h23',
                hour: '2-digit', minute: '2-digit', second: '2-digit'
            })
        };
    });

    function updateClocks() {
        const now = new Date();
        const language = document.documentElement.lang === 'ar' ? 'ar' : 'en';
        clocks.forEach(({face, names, hands, formatter}) => {
            const parts = formatter.formatToParts(now);
            const [hour, minute, second] = parts.filter(part => part.type !== 'literal').map(part => Number(part.value));
            const angles = [30 * (hour % 12 + minute / 60 + second / 3600), 6 * (minute + second / 60), 6 * second];
            hands.forEach((hand, index) => hand.setAttribute('transform', `rotate(${angles[index]} 50 50)`));
            face.setAttribute('lang', language);
            face.setAttribute('aria-label', `${names[language]}: ${parts.map(part => part.value).join('')}`);
        });
    }

    updateClocks();
    window.setInterval(updateClocks, 1000);
})();

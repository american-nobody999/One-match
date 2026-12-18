"use strict";
//Author: Leslie Brockman
//Date: 12-18-2026
// The lounge owns its dialogs and wheel; main.js owns language and navigation.
(() => {
    const page = document.querySelector('.drinking-games-page');
    if (!page) return;
    const dialogs = [...page.querySelectorAll('.lounge-dialog')];
    const triggers = new WeakMap();
    let activeDialog = null;
    const jukebox = document.getElementById('jukebox-dialog');
    const jukeboxFrames = [...jukebox.querySelectorAll('iframe[data-src]')];
    const jukeboxOrigin = 'https://www.youtube-nocookie.com';
    // Subscribe once per loaded player; retain the existing native YouTube controls.
    jukeboxFrames.forEach((frame, index) => {
        frame.addEventListener('load', () => {
            if (!jukebox.open || !frame.hasAttribute('src')) return;
            frame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: `jukebox-${index}` }), jukeboxOrigin);
            frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onStateChange'] }), jukeboxOrigin);
        });
    });
    window.addEventListener('message', event => {
        if (!jukebox.open || event.origin !== jukeboxOrigin) return;
        const playingFrame = jukeboxFrames.find(frame => frame.contentWindow === event.source);
        if (!playingFrame) return;
        let message;
        try { message = typeof event.data === 'string' ? JSON.parse(event.data) : event.data; }
        catch { return; }
        if (message?.event !== 'onStateChange' || message.info !== 1) return;
        jukeboxFrames.forEach(frame => {
            if (frame !== playingFrame) {
                frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), jukeboxOrigin);
            }
        });
    });

    function stopMedia(dialog) {
        dialog.querySelectorAll('iframe[data-src]').forEach(frame => frame.removeAttribute('src'));
    }

    page.querySelectorAll('[data-open-dialog]').forEach(button => {
        button.addEventListener('click', () => {
            const dialog = document.getElementById(button.dataset.openDialog);
            if (!dialog || dialog.open) return;
            activeDialog?.close();
            triggers.set(dialog, button);
            dialog.showModal();
            activeDialog = dialog;
            page.classList.add('lounge-modal-open');
            if (dialog === wheelDialog && selected !== null && !surpriseView.hidden) {
                loadSurpriseMedia(sectionsById.get(surprises[selected].sectionId));
                renderResult();
                title.focus({ preventScroll: true });
            }
            if (dialog === jukebox) {
                dialog.querySelectorAll('iframe[data-src]').forEach(frame => {
                    frame.src = `${frame.dataset.src}?enablejsapi=1`;
                });
            }
        });
    });
    dialogs.forEach(dialog => {
        dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
        // Native Escape cancellation closes the dialog and reaches this same cleanup.
        dialog.addEventListener('close', () => {
            stopMedia(dialog);
            if (dialog === wheelDialog) closeWheel();
            if (activeDialog === dialog) {
                activeDialog = null;
                page.classList.remove('lounge-modal-open');
                triggers.get(dialog)?.focus({ preventScroll: true });
            }
        });
    });

    // Weekly edits belong here. Null mediaUrl means a complete text-only surprise.
    // Supported content types: text, image, video, embed (approved URLs only).
    const surprises = [
        { sectionId: 1, id: 'bonus-song', titleEn: 'Bonus Song', titleAr: 'أغنية إضافية', type: 'embed', descriptionEn: "I close my eyes...Heaven help MEEEEEEEE.... 😂", descriptionAr: "أغمض عينيّ... يا رب ساعدنييييييي.... 😂", mediaUrl: "https://www.youtube-nocookie.com/embed/UXDuCWQtciI", mediaTitleEn: 'Bonus Song — YouTube video', mediaTitleAr: 'أغنية إضافية — فيديو يوتيوب' },
        {
            sectionId: 2, id: 'meme-madness', titleEn: 'Meme Madness', titleAr: 'جنون الميمات', type: 'image',
            descriptionEn: "Millions of Us, 24/7. Go Take a Nap.",
            descriptionAr: "الملايين منا، على مدار الساعة. اذهب وخذ قيلولة.",
            mediaUrl: "https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/arcade/alert.png",
            mediaTitleEn: "Fictional editorial satire — Millions of Us, 24/7. Go Take a Nap.",
            mediaTitleAr: "عمل ساخر تحريري خيالي — الملايين منا، على مدار الساعة. اذهب وخذ قيلولة.",
            satire: true
        },
        {
            sectionId: 3, id: 'surprise-video', type: 'text', mediaUrl: null,
            titleEn: 'Important Big Words to Know',
            titleAr: 'كلمات مهمة وكبيرة يجب معرفتها',
            numberAr: '٣',
            descriptionEn: "Sanctions\n(noun)\n\nA diplomatic instrument designed to put pressure on governments, with the unfortunate tendency to deliver the pressure directly to ordinary people's kitchen tables.\n\nWhen sanctions are imposed on nations for opposing the occupation, ordinary families are made to bear the consequences of political disagreements. When economic pressure deprives innocent civilians of basic necessities, where does diplomacy end and collective punishment begin? And where is that same political resolve when it comes to accountability for alleged* Israeli war crimes?",
            descriptionAr: "العقوبات\n(اسم)\n\nأداة دبلوماسية تهدف إلى الضغط على الحكومات، لكنها تميل، للأسف، إلى إيصال هذا الضغط مباشرةً إلى موائد المواطنين العاديين.\n\nعندما تُفرض العقوبات على الدول بسبب معارضتها للاحتلال، تُجبر الأسر العادية على تحمل عواقب الخلافات السياسية. وعندما يحرم الضغط الاقتصادي المدنيين الأبرياء من احتياجاتهم الأساسية، أين تنتهي الدبلوماسية وأين يبدأ العقاب الجماعي؟ وأين تلك الإرادة السياسية نفسها عندما يتعلق الأمر بالمساءلة عن جرائم الحرب المزعومة* التي ارتكبتها إسرائيل؟",
            footnoteEn: '*Legal reasons.',
            footnoteAr: '*لأسباب قانونية.'
        },
        {
            sectionId: 4, id: 'mystery-box', type: 'image',
            titleEn: 'Breaking News: Reality Has Entered the Chat',
            titleAr: 'خبر عاجل: الواقع انضمّ إلى الدردشة',
            descriptionEn: "Just Sit Down, Princesses. The People Will Take It From Here.",
            descriptionAr: "اجلسوا فحسب، أيتها الأميرات. سيتولى الشعب الأمر من هنا.",
            mediaUrl: "https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/arcade/tower.png",
            mediaTitleEn: "Fictional editorial satire — Just Sit Down, Princesses. The People Will Take It From Here.",
            mediaTitleAr: "عمل ساخر تحريري خيالي — اجلسوا فحسب، أيتها الأميرات. سيتولى الشعب الأمر من هنا.",
            disclaimerCommentEn: 'Are you happy now? Does everyone in the room know I used an AI tool for this? Can you see it in the back? 😉',
            disclaimerCommentAr: 'هل أنتم سعداء الآن؟ هل يعرف الجميع في القاعة أنني استخدمت أداة ذكاء اصطناعي لهذا؟ هل ترون ذلك في الصفوف الخلفية؟ 😉',
            satire: true
        },
        {
            sectionId: 5, id: 'ridiculous-challenge', titleEn: 'Ridiculous Challenge', titleAr: 'تحدٍّ طريف', type: 'embed',
            descriptionEn: "I'm going to the station to get more coffee ☕, anyone want anything?",
            descriptionAr: "سأذهب إلى المحطة لإحضار المزيد من القهوة ☕، هل يريد أحد شيئًا؟",
            mediaUrl: "https://www.youtube-nocookie.com/embed/iMHlDRWX5kg",
            mediaTitleEn: 'Ridiculous Challenge — YouTube video',
            mediaTitleAr: 'تحدٍّ طريف — فيديو يوتيوب'
        },
        {
            sectionId: 6, id: 'wild-card', titleEn: 'Wild Card', titleAr: 'المفاجأة الحرة', type: 'text',
            descriptionEn: 'I said I will flip this whole world over for Palestine.',
            descriptionAr: 'قلتُ إنني سأقلب هذا العالم رأسًا على عقب من أجل فلسطين.',
            emphasisEn: 'I MEANT THAT.',
            emphasisAr: 'وكنتُ أعني ما قلتُه تمامًا.',
            afterwordEn: "Apparently, flipping tables wasn't enough. Now we're making waves.",
            afterwordAr: 'يبدو أن قلب الطاولات لم يكن كافيًا. والآن نُحدث الأمواج.',
            mediaUrl: null
        }
    ];
    const wheelDialog = document.getElementById('wheel-dialog');
    const wheel = page.querySelector('.challenge-wheel');
    const labels = page.querySelector('.wheel-labels');
    const spin = document.getElementById('spin-wheel');
    const result = document.getElementById('wheel-result');
    const playView = document.getElementById('wheel-play');
    const surpriseView = document.getElementById('wheel-surprise');
    const title = document.getElementById('surprise-title');
    const description = document.getElementById('surprise-description');
    const media = document.getElementById('surprise-media');
    const back = document.getElementById('surprise-back');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const colors = ['#b94e45', '#194f38', '#fff5df', '#742b30', '#151515', '#68733d'];
    const step = 360 / surprises.length;
    const sectionsById = new Map(surprises.map(surprise => [surprise.sectionId, surprise]));
    const visitedSections = new Set();
    let availableCards = [...sectionsById.keys()];
    const completedCards = new Set();
    const statusDots = new Map();
    let activeSectionId = null;
    const sectionPaths = new Map();
    const svgNS = 'http://www.w3.org/2000/svg';
    const wedges = document.createElementNS(svgNS, 'svg');
    wedges.setAttribute('viewBox', '0 0 200 200');
    wedges.setAttribute('aria-hidden', 'true');
    wedges.classList.add('wheel-sections');
    const shading = document.createElementNS(svgNS, 'defs');
    colors.forEach((color, i) => {
        const gradient = document.createElementNS(svgNS, 'radialGradient');
        gradient.id = `wheel-paint-${i + 1}`;
        gradient.setAttribute('cx', '40%');
        gradient.setAttribute('cy', '32%');
        gradient.setAttribute('r', '78%');
        [[0, color], [1, i === 2 ? '#d8cfb6' : '#0e100c']].forEach(([offset, shade]) => {
            const stop = document.createElementNS(svgNS, 'stop');
            stop.setAttribute('offset', String(offset));
            stop.setAttribute('stop-color', shade);
            gradient.append(stop);
        });
        shading.append(gradient);
    });
    wedges.append(shading);
    function pointAt(degrees) {
        const radians = degrees * Math.PI / 180;
        return `${100 + 97 * Math.sin(radians)} ${100 - 97 * Math.cos(radians)}`;
    }
    surprises.forEach((surprise, i) => {
        const path = document.createElementNS(svgNS, 'path');
        path.id = `wheel-section-${surprise.sectionId}`;
        path.dataset.sectionId = String(surprise.sectionId);
        path.setAttribute('d', `M100 100 L${pointAt(i * step)} A97 97 0 0 1 ${pointAt((i + 1) * step)} Z`);
        path.setAttribute('fill', `url(#wheel-paint-${surprise.sectionId})`);
        wedges.append(path);
        sectionPaths.set(surprise.sectionId, path);
        const label = document.createElement('span');
        label.textContent = String(surprise.sectionId);
        label.style.setProperty('--angle', `${(i + .5) * step}deg`);
        const labelAngle = (i + .5) * step * Math.PI / 180;
        label.style.left = `${50 + 32 * Math.sin(labelAngle)}%`;
        label.style.top = `${50 - 32 * Math.cos(labelAngle)}%`;
        labels.append(label);
        const dot = document.createElement('span');
        dot.className = 'wheel-status-dot';
        dot.textContent = '☮';
        dot.dataset.sectionId = String(surprise.sectionId);
        dot.style.left = label.style.left;
        dot.style.top = label.style.top;
        statusDots.set(surprise.sectionId, dot);
        wheel.append(dot);
    });
    wheel.prepend(wedges);
    const lights = wheelDialog.querySelector('.wheel-lights');
    for (let i = 0; i < 24; i++) {
        const bulb = document.createElement('span');
        const radians = i * Math.PI / 12;
        bulb.style.left = `${50 + 48 * Math.sin(radians)}%`;
        bulb.style.top = `${50 - 48 * Math.cos(radians)}%`;
        bulb.style.setProperty('--bulb-delay', `${-(i % 4) * .3}s`);
        lights.append(bulb);
    }
    function trackSection(sectionId) {
        if (!sectionsById.has(sectionId)) return;
        visitedSections.add(sectionId);
        activeSectionId = sectionId;
        renderSectionStates();
    }
    function renderSectionStates() {
        sectionPaths.forEach((path, id) => {
            path.classList.toggle('is-visited', visitedSections.has(id) && id !== activeSectionId);
            path.classList.toggle('is-current', id === activeSectionId);
            statusDots.get(id).classList.toggle('is-completed', completedCards.has(id));
        });
    }
    let selected = null;
    let spinning = false;
    let rotation = 0;
    let timer;
    function renderResult() {
        const ar = document.documentElement.lang === 'ar';
        result.lang = surpriseView.lang = ar ? 'ar' : 'en';
        result.dir = surpriseView.dir = ar ? 'rtl' : 'ltr';
        const tagline = result.querySelector('.wheel-carnival-tagline');
        tagline.hidden = spinning;
        tagline.querySelectorAll('.lang-en, .lang-ar').forEach(span => {
            span.classList.toggle('hidden', span.classList.contains('lang-ar') !== ar);
        });
        result.querySelector('.wheel-spin-status').textContent = spinning
            ? (ar ? 'العجلة تدور…' : 'Spinning…') : '';
        if (selected !== null && !surpriseView.hidden) {
            const surprise = sectionsById.get(surprises[selected].sectionId);
            const titleNumber = (ar ? surprise.numberAr : undefined) ?? surprise.sectionId;
            title.textContent = `${titleNumber}. ${surprise[ar ? 'titleAr' : 'titleEn']}`;
            description.classList.toggle('wheel-result-statement', surprise.sectionId === 6);
            const descriptionText = surprise[ar ? 'descriptionAr' : 'descriptionEn'];
            description.textContent = descriptionText;
            if (surprise.sectionId === 3) {
                const [headword, ...paragraphs] = descriptionText.split('\n\n');
                const [term, ...pronunciationAndPart] = headword.split('\n');
                const part = pronunciationAndPart.pop();
                const name = document.createElement('strong');
                name.textContent = term;
                const grammar = document.createElement('em');
                grammar.textContent = part;
                description.replaceChildren(name, '\n', ...pronunciationAndPart.map(line => line + '\n'), grammar);
                paragraphs.forEach((text, index) => {
                    description.append('\n\n');
                    if (index === 1 || index === 2) {
                        const label = document.createElement('strong');
                        const labelEnd = text.indexOf(':') + 1;
                        label.textContent = text.slice(0, labelEnd);
                        description.append(label, text.slice(labelEnd));
                    } else description.append(text);
                });
                const note = surprise[ar ? 'footnoteAr' : 'footnoteEn'];
                if (note) {
                    const footnote = document.createElement('small');
                    const italic = document.createElement('i');
                    italic.textContent = note;
                    footnote.append(italic);
                    description.append(document.createElement('br'), footnote);
                }
            }
            const emphasisText = surprise[ar ? 'emphasisAr' : 'emphasisEn'];
            if (emphasisText) {
                const lead = document.createElement('span');
                lead.textContent = descriptionText;
                const emphasis = document.createElement('strong');
                emphasis.textContent = emphasisText;
                description.replaceChildren(lead, ' ', emphasis);
            }
            if (surprise.afterwordEn) {
                const afterword = document.createElement('small');
                afterword.textContent = surprise[ar ? 'afterwordAr' : 'afterwordEn'];
                description.append(afterword);
            }
            description.hidden = surprise.type !== 'text' && !descriptionText;
            surpriseView.dataset.sectionId = String(surprise.sectionId);
            const image = media.querySelector('img');
            if (image) image.alt = surprise[ar ? 'mediaTitleAr' : 'mediaTitleEn'] || surprise[ar ? 'titleAr' : 'titleEn'];
            const disclaimer = media.querySelector('small');
            if (disclaimer) {
                disclaimer.textContent = ar
                    ? 'عمل ساخر سياسي مولّد بالذكاء الاصطناعي. مشهد خيالي.'
                    : 'AI-generated political satire. Fictional scene.';
                const comment = surprise[ar ? 'disclaimerCommentAr' : 'disclaimerCommentEn'];
                if (comment) disclaimer.append(document.createElement('br'), comment);
            }
            const frame = media.querySelector('iframe');
            if (frame) frame.title = surprise[ar ? 'mediaTitleAr' : 'mediaTitleEn'] || surprise[ar ? 'titleAr' : 'titleEn'];
        }
    }
    function clearSurpriseMedia() {
        media.querySelectorAll('video').forEach(video => video.pause());
        media.querySelectorAll('iframe').forEach(frame => frame.removeAttribute('src'));
        media.replaceChildren();
    }
    function loadSurpriseMedia(surprise) {
        clearSurpriseMedia();
        if (!surprise.mediaUrl || surprise.type === 'text') return;
        const tag = { image: 'img', video: 'video', embed: 'iframe' }[surprise.type];
        if (!tag) return;
        const element = document.createElement(tag);
        element.src = surprise.mediaUrl;
        element.className = 'wheel-result-media';
        const ar = document.documentElement.lang === 'ar';
        if (tag === 'img') {
            element.alt = surprise[ar ? 'mediaTitleAr' : 'mediaTitleEn'] || surprise[ar ? 'titleAr' : 'titleEn'];
            if (surprise.descriptionEn && surprise.descriptionAr) element.setAttribute('aria-describedby', description.id);
        }
        if (tag === 'video') element.controls = true;
        if (tag === 'iframe') {
            element.title = surprise[ar ? 'mediaTitleAr' : 'mediaTitleEn'] || surprise[ar ? 'titleAr' : 'titleEn'];
            element.allowFullscreen = true;
            if (surprise.mediaLoading) element.loading = surprise.mediaLoading;
            element.allow = 'encrypted-media; picture-in-picture';
            element.referrerPolicy = 'strict-origin-when-cross-origin';
        }
        media.append(element);
        if (surprise.satire) media.append(document.createElement('small'));
    }
    function resetWheelView(moveFocus = false) {
        clearSurpriseMedia();
        surpriseView.hidden = true;
        playView.hidden = false;
        if (moveFocus) spin.focus({ preventScroll: true });
    }
    function finishSpin() {
        clearTimeout(timer);
        if (!spinning) return;
        spinning = false;
        spin.disabled = true;
        result.removeAttribute('aria-busy');
        if (!wheelDialog.open) return;
        trackSection(surprises[selected].sectionId);
        playView.hidden = true;
        surpriseView.hidden = false;
        loadSurpriseMedia(sectionsById.get(surprises[selected].sectionId));
        renderResult();
        title.focus({ preventScroll: true });
    }
    spin.addEventListener('click', () => {
        if (spinning || !wheelDialog.open || !surpriseView.hidden || selected !== null || !availableCards.length) return;
        activeSectionId = null;
        renderSectionStates();
        spinning = true;
        spin.disabled = true;
        const poolIndex = Math.floor(Math.random() * availableCards.length);
        const sectionId = availableCards.splice(poolIndex, 1)[0];
        selected = surprises.findIndex(surprise => surprise.sectionId === sectionId);
        result.setAttribute('aria-busy', 'true');
        renderResult();
        // Segment centers land beneath the fixed pointer at twelve o'clock.
        const target = (360 - (selected + .5) * step) % 360;
        rotation += 360 * 5 + ((target - rotation % 360 + 360) % 360);
        wheel.style.transform = `rotate(${rotation}deg)`;
        if (reducedMotion.matches) finishSpin();
        else timer = window.setTimeout(finishSpin, 3300);
    });
    back.addEventListener('click', () => {
        if (spinning || surpriseView.hidden || selected === null) return;
        completedCards.add(surprises[selected].sectionId);
        selected = null;
        activeSectionId = null;
        if (completedCards.size === sectionsById.size) {
            availableCards = [...sectionsById.keys()];
            completedCards.clear();
            visitedSections.clear();
        }
        renderSectionStates();
        spin.disabled = false;
        resetWheelView(true);
        renderResult();
    });
    // The existing dialog close handler calls this cleanup for Close and Escape.
    function closeWheel() {
        if (spinning) {
            // Cancelled, unviewed results remain available in the current round.
            if (selected !== null) availableCards.push(surprises[selected].sectionId);
            selected = null;
            activeSectionId = null;
            renderSectionStates();
            wheel.style.transition = 'none';
            wheel.style.transform = `rotate(${rotation}deg)`;
            void wheel.offsetWidth;
            wheel.style.removeProperty('transition');
        }
        clearTimeout(timer);
        spinning = false;
        result.removeAttribute('aria-busy');
        if (!surpriseView.hidden && selected !== null) {
            // Keep a viewed result pending until Back; reopening restores its media.
            clearSurpriseMedia();
            spin.disabled = true;
        } else {
            spin.disabled = false;
            resetWheelView();
        }
        renderResult();
    }
    reducedMotion.addEventListener('change', () => {
        if (spinning && reducedMotion.matches) finishSpin();
    });
    new MutationObserver(renderResult).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    renderResult();
})();

"use strict";

//Author:Leslie Brockman
//Date: 2026-10-30
(() => {
    const root = document.getElementById('loser-of-the-week');
    if (!root) return;
    // Manual weekly rotation: one featured winner per update; archive the previous winner when replaced.
    // An explicit editorial decision may extend a winner for another week; retain every award date.
    // Returning winners reuse their existing archive record and awardDates, never duplicate trophies.
    // No timers, scheduling, backend or browser persistence.
    const archivedNikol = {
        "id": "nikol-stelmashvski-2026-11-11",
        "nameEn": "Nikol Stelmashvski",
        "nameAr": "نيكول ستيلماشفسكي",
        "awardDate": "2026-11-11",
        "awardDates": [
            "2026-11-11"
        ],
        "flipLabelEn": "What She Did",
        "flipLabelAr": "ماذا فعلت؟",
        "frontImages": [
            {
                "src": "https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/l-2-2.jpg",
                "altEn": "Editorial artwork accompanying the reporting on Mahmoud Al-Drimli — l-2-2.jpg",
                "altAr": "صورة تحريرية مرافقة للتقارير عن محمود الدريملي — l-2-2.jpg"
            },
            {
                "src": "https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/1-2-3.jpg",
                "altEn": "Editorial artwork accompanying the reporting on Mahmoud Al-Drimli — 1-2-3.jpg",
                "altAr": "صورة تحريرية مرافقة للتقارير عن محمود الدريملي — 1-2-3.jpg"
            }
        ],
        "backImages": [
            {
                "src": "https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/l-2-1.jpg",
                "altEn": "Editorial artwork accompanying the reporting on Mahmoud Al-Drimli — l-2-1.jpg",
                "altAr": "صورة تحريرية مرافقة للتقارير عن محمود الدريملي — l-2-1.jpg"
            },
            {
                "src": "https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/l-2-2.jpg",
                "altEn": "Editorial artwork accompanying the reporting on Mahmoud Al-Drimli — l-2-2.jpg",
                "altAr": "صورة تحريرية مرافقة للتقارير عن محمود الدريملي — l-2-2.jpg"
            },
            {
                "src": "https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/1-2-3.jpg",
                "altEn": "Editorial artwork accompanying the reporting on Mahmoud Al-Drimli — 1-2-3.jpg",
                "altAr": "صورة تحريرية مرافقة للتقارير عن محمود الدريملي — 1-2-3.jpg"
            }
        ],
        "storyHeadingEn": "WHERE IS MAHMOUD?",
        "storyHeadingAr": "أين محمود؟",
        "story": [
            {
                "en": "In July 2026, an Instagram post attributed in news reporting to Nikol Stelmashvski circulated photographs from her military service. One photograph showed two women posing beside a blindfolded and restrained Palestinian detainee.",
                "ar": "في يوليو/تموز 2026، انتشرت صور من منشور على إنستغرام نسبته تقارير صحفية إلى نيكول ستيلماشفسكي، يوثّق فترة خدمتها العسكرية. وأظهرت إحدى الصور امرأتين تقفان بجانب معتقل فلسطيني معصوب العينين ومقيّد."
            },
            {
                "en": "The image sparked public criticism and was subsequently removed from the post.",
                "ar": "أثارت الصورة انتقادات واسعة، ثم حُذفت من المنشور."
            },
            {
                "en": "The detainee's family recognized him as Mahmoud Al-Drimli, a young Palestinian man from Gaza who had been missing since November 2, 2024.",
                "ar": "وتعرّفت عائلة المعتقل عليه بوصفه محمود الدريملي، وهو شاب فلسطيني من غزة فُقد منذ 2 نوفمبر/تشرين الثاني 2024."
            },
            {
                "en": "For his family, the photograph was not a souvenir. It was evidence that their missing son had been alive in custody when the photograph was taken.",
                "ar": "بالنسبة إلى عائلته، لم تكن الصورة تذكارًا، بل دليلًا على أن ابنها المفقود كان حيًا رهن الاحتجاز وقت التقاطها."
            },
            {
                "en": "In September 2026, the Los Angeles Times reported that Mahmoud's parents had spent nearly two years searching for answers. Israeli military and prison authorities denied holding him.",
                "ar": "وفي سبتمبر/أيلول 2026، ذكرت صحيفة لوس أنجلوس تايمز أن والدي محمود أمضيا ما يقارب عامين في البحث عن إجابات. ونفت السلطات العسكرية وسلطات السجون الإسرائيلية احتجازه."
            },
            {
                "en": "The photograph does not establish his current whereabouts or condition.",
                "ar": "ولا تثبت الصورة مكان وجوده الحالي أو حالته الراهنة."
            },
            {
                "en": "Where is Mahmoud Al-Drimli?",
                "ar": "أين محمود الدريملي؟",
                "strong": true
            },
            {
                "en": "His family deserves answers.",
                "ar": "من حق عائلته معرفة مصيره."
            }
        ],
        "sourcesHeadingEn": "Sources & Reporting",
        "sourcesHeadingAr": "المصادر والتقارير",
        "sources": [
            {
                "url": "https://www.latimes.com/world-nation/story/2026-09-12/viral-photo-gives-gaza-family-bittersweet-glimpse-of-their-missing-son",
                "labelEn": "Los Angeles Times — September 12, 2026",
                "labelAr": "لوس أنجلوس تايمز — 12 سبتمبر 2026"
            },
            {
                "url": "https://www.aljazeera.net/news/2026/7/29/تفاخر-بالتنكيل-مجندة-إسرائيلية-تنشر",
                "labelEn": "Al Jazeera Arabic — July 29, 2026",
                "labelAr": "الجزيرة نت — 29 يوليو 2026"
            },
            {
                "url": "https://en.hathalyoum.net/amp/287357",
                "labelEn": "Middle East Eye — Reporting on the photograph (Hatha Alyoum republication)",
                "labelAr": "ميدل إيست آي — تقرير عن الصورة (إعادة نشر عبر هذا اليوم)"
            }
        ]
    };
    // Copy this schema for the next winner; null fields are intentionally unpublished.
    // Images: { src, altEn, altAr }; story: [{ en, ar }]; sources: [{ url, labelEn, labelAr }].
    const pendingLoser = { id: null, nameEn: null, nameAr: null, awardDate: null,
        frontImages: null, backImages: null, story: null, sources: null,
        flipLabelEn: 'What He Did', flipLabelAr: 'ماذا فعل؟' };
    const previousLosers = [
        archivedNikol,
        { id: 'andrey', nameEn: 'Attack on Andrey', nameAr: 'الاعتداء على أندريه', awardDates: ['2026-10-23', '2026-11-06'],
          cardHtml: "          <div class=\"loser-week-card\" data-loser-card>\n            <div id=\"loser-week-front\" class=\"loser-week-face\" data-loser-face=\"front\">\n              <div class=\"loser-week-images\">\n                <img src=\"https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/Andrey/l-2.jpg\" alt=\"Front editorial image 1 of 2 / صورة تحريرية 2\" loading=\"lazy\">\n                <img src=\"https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/Andrey/l-1.jpg\" alt=\"Front editorial image 2 of 2 / صورة تحريرية 1\" loading=\"lazy\">\n              </div>\n              <button type=\"button\" id=\"loser-week-more\" class=\"loser-week-button\" data-loser-flip=\"back\" aria-controls=\"loser-week-back\" aria-expanded=\"false\"><span class=\"lang-en\">What He Did</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">ماذا فعل؟</span></button>\n            </div>\n            <div id=\"loser-week-back\" class=\"loser-week-face\" data-loser-face=\"back\" hidden inert aria-hidden=\"true\">\n              <div class=\"loser-week-images\">\n                <img src=\"https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/Andrey/l-3.jpg\" alt=\"Back editorial image 1 of 3 / صورة تحريرية 3\" loading=\"lazy\">\n                <img src=\"https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/Andrey/l-4.jpg\" alt=\"Back editorial image 2 of 3 / صورة تحريرية 4\" loading=\"lazy\">\n                <img src=\"https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/Andrey/l-5.jpg\" alt=\"Back editorial image 3 of 3 / صورة تحريرية 5\" loading=\"lazy\">\n              </div>\n              <h3><span class=\"lang-en\">What They Did</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">ماذا فعلوا؟</span></h3>\n              <div class=\"loser-week-description loser-week-intro\">\n                <p><span class=\"lang-en\">Violence isn't strength. It's a failure of humanity.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">العنف ليس قوة. إنه إخفاق في الإنسانية.</span></p>\n                <p><span class=\"lang-en\">This week's spotlight is reserved for acts of violence captured and documented by those who witnessed them.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">نسلّط الضوء هذا الأسبوع على أعمال عنف التقطها ووثّقها من شهدوها.</span></p>\n                <p><span class=\"lang-en\">No threats. No retaliation. No celebration of harm.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">لا تهديدات. لا انتقام. لا احتفاء بالأذى.</span></p>\n                <p><span class=\"lang-en\">Just a reminder that actions have consequences, witnesses have voices, and accountability begins when we refuse to look away.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">إنه مجرد تذكير بأن للأفعال عواقب، وللشهود أصواتًا، وأن المساءلة تبدأ حين نرفض أن نُشيح بأنظارنا.</span></p>\n                <p><span class=\"lang-en\">Our rocks are made of truth, evidence, and peaceful resistance.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">حجارتنا مصنوعة من الحقيقة والأدلة والمقاومة السلمية.</span></p>\n              </div>\n              <details id=\"andrey-coverage\" class=\"andrey-coverage\">\n                <summary class=\"loser-week-button\"><span class=\"lang-en\">View Andrey Coverage</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">عرض تغطية أندريه</span></summary>\n                <div class=\"andrey-coverage-content\">\n        <h2 id=\"meet-andrey-heading\" class=\"west-bank-heading\"><span class=\"west-bank-alert\"><span class=\"lang-en\">ALL EYES ON THE WEST BANK!</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">كل الأنظار على الضفة الغربية!</span></span><span class=\"west-bank-place\"><span class=\"lang-en\">AL-KHAIR</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">أم الخير</span></span></h2>\n        <div class=\"west-bank-decoration\" aria-hidden=\"true\">✌️ 👀 ✌️</div>\n      <section class=\"meet-andrey\" aria-labelledby=\"meet-andrey-heading\">\n        <img class=\"meet-andrey-portrait\"\n             src=\"https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/Andrey/617.jpg\"\n             alt=\"Andrey X peace in cuffs / أندريه إكس: السلام مكبّل اليدين\"\n             loading=\"lazy\">\n        <div class=\"andrey-account\">\n          <p><span class=\"lang-en\">On October 28, 2026, journalist and activist Andrey X was attacked near the Palestinian village of Umm al-Khair in the occupied West Bank.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">في 28 أكتوبر 2026، تعرّض الصحفي والناشط أندريه إكس لاعتداء قرب قرية أم الخير الفلسطينية في الضفة الغربية المحتلة.</span></p>\n          <p><span class=\"lang-en\">Andrey was there alongside American journalist Jasper Nathaniel and fellow journalist Adele Shoko. Video footage shared by Shoko shows a violent confrontation with Israeli settlers, including an armed individual.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">كان أندريه هناك برفقة الصحفي الأمريكي جاسبر ناثانيال وزميلتهما الصحفية أديل شوكو. وتُظهر لقطات فيديو نشرتها شوكو مواجهة عنيفة مع مستوطنين إسرائيليين، بينهم شخص مسلّح.</span></p>\n          <p><span class=\"lang-en\">According to Shoko, Andrey was beaten, suffered a head injury, and lost consciousness multiple times. She also reported that his phone was stolen and that he was denied hospital treatment.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">وبحسب شوكو، تعرّض أندريه للضرب، وأُصيب في رأسه، وفقد الوعي عدة مرات. وأفادت أيضًا بأن هاتفه سُرق وأنه حُرم من العلاج في المستشفى.</span></p>\n          <p><span class=\"lang-en\">Instead of receiving hospital care, Andrey and Jasper were taken into Israeli police custody.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">وبدلًا من تلقي الرعاية في المستشفى، اقتيد أندريه وجاسبر إلى عهدة الشرطة الإسرائيلية.</span></p>\n          <p><span class=\"lang-en\">Israeli police stated that they were investigating allegations arising from the confrontation. Both men were subsequently released, but reportedly barred from entering the West Bank for the remainder of 2026.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">وقالت الشرطة الإسرائيلية إنها تحقق في ادعاءات نشأت عن المواجهة. وأُفرج عن الرجلين لاحقًا، لكن ورد أنهما مُنعا من دخول الضفة الغربية حتى نهاية عام 2026.</span></p>\n          <p><span class=\"lang-en\">Andrey has spent years documenting the experiences of Palestinian communities and bringing attention to violence in the West Bank. His work has helped people around the world witness events they might otherwise never see.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">أمضى أندريه سنوات في توثيق تجارب المجتمعات الفلسطينية وتسليط الضوء على العنف في الضفة الغربية. وقد ساعد عمله الناس في أنحاء العالم على مشاهدة أحداث ربما لم يكونوا ليروها لولاه.</span></p>\n          <p><span class=\"lang-en\">Journalists and witnesses should not face violence for documenting what happens around them.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">لا ينبغي أن يتعرّض الصحفيون والشهود للعنف بسبب توثيق ما يجري من حولهم.</span></p>\n          <p><span class=\"lang-en\">To Andrey, Jasper, Adele, and the people of Umm al-Khair: we see you. Your courage matters, your safety matters, and your voices deserve to be heard.</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">إلى أندريه وجاسبر وأديل وأهل أم الخير: نحن نراكم. شجاعتكم مهمة، وسلامتكم مهمة، وأصواتكم تستحق أن تُسمع.</span></p>\n        </div>\n        <div class=\"andrey-modal-actions\">\n          <button class=\"modal-back-button\" id=\"andrey-modal-back\" type=\"button\" onclick=\"window.location.href='index.html'\">\n            <span class=\"lang-en\">Back</span>\n            <span class=\"lang-ar hidden\">رجوع</span>\n          </button>\n          <a class=\"andrey-profile-link\" href=\"hero.html#journalist-13\">\n            <span class=\"lang-en\">Learn More About Andrey</span>\n            <span class=\"lang-ar hidden\">تعرّف أكثر على أندريه</span>\n          </a>\n        </div>\n      </section>\n                </div>\n              </details>\n              <button type=\"button\" id=\"loser-week-return\" class=\"loser-week-button\" data-loser-flip=\"front\" aria-controls=\"loser-week-front\"><span class=\"lang-en\">Back</span><span class=\"lang-ar hidden\" lang=\"ar\" dir=\"rtl\">رجوع</span></button>\n            </div>\n          </div>" }
    ];
    const featured = root.querySelector('[data-current-loser]');
    const currentLoser = {
        id: 'itamar-ben-gvir-2026-12-18',
        nameEn: 'Itamar Ben-Gvir',
        nameAr: 'إيتمار بن غفير',
        awardDate: '2026-12-18',
        frontImages: [{
            src: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/skunk.jpg',
            altEn: 'Itamar Ben-Gvir — Loser of the Week',
            altAr: 'إيتمار بن غفير — خاسر الأسبوع'
        }],
        backArtwork: {
            src: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/loserw.jpg',
            altEn: 'Editorial artwork for the Itamar Ben-Gvir feature',
            altAr: 'رسم تحريري لموضوع إيتمار بن غفير'
        },
        story: [{
            en: "No words needed. We could add so much more, but I'm not wasting 1s and 0s.",
            ar: 'لا حاجة للكلام. يمكننا إضافة الكثير، لكنني لن أهدر المزيد من الأصفار والآحاد.'
        }],
        sources: [
            {
                labelEn: 'Times of Israel — Ben-Gvir taunts detained flotilla activists',
                labelAr: 'تايمز أوف إسرائيل — بن غفير يسخر من نشطاء الأسطول المحتجزين',
                url: 'https://www.timesofisrael.com/ben-gvir-posts-video-of-himself-taunting-bound-and-detained-gaza-flotilla-activists/'
            },
            {
                labelEn: 'The Guardian — International outrage over flotilla video',
                labelAr: 'الغارديان — غضب دولي إزاء فيديو الأسطول',
                url: 'https://www.theguardian.com/world/2026/may/20/israeli-security-minister-itamar-ben-gvir-stirs-diplomatic-outrage-with-flotilla-activist-abuse-video'
            },
            {
                labelEn: 'ABC News — Treatment of detained Global Sumud Flotilla activists',
                labelAr: 'إيه بي سي نيوز — معاملة نشطاء أسطول الصمود العالمي المحتجزين',
                url: 'https://www.abc.net.au/news/2026-05-20/itamar-ben-gvir-flotilla-detainees-video-x/106704000'
            },
            {
                labelEn: "Le Monde — Ben-Gvir's video and treatment of Palestinian prisoners",
                labelAr: 'لوموند — فيديو بن غفير ومعاملة الأسرى الفلسطينيين',
                url: 'https://www.lemonde.fr/en/international/article/2026/05/21/ben-gvir-video-of-european-activists-exhibits-his-ill-treatment-of-palestinian-prisoners_6753685_4.html'
            },
            {
                labelEn: 'ABC News — Allegations of mistreatment during the 2025 flotilla',
                labelAr: 'إيه بي سي نيوز — ادعاءات بسوء معاملة نشطاء أسطول 2025',
                url: 'https://www.abc.net.au/news/2025-10-07/australians-from-flotilla-to-gaza-reports-from-israel-prison/105860420'
            },
            {
                labelEn: 'ABC News — Flotilla activists submit evidence of alleged abuse to the ICC',
                labelAr: 'إيه بي سي نيوز — نشطاء الأسطول يقدّمون أدلة على انتهاكات مزعومة إلى المحكمة الجنائية الدولية',
                url: 'https://www.abc.net.au/news/2026-05-31/flotilla-activists-take-evidence-of-alleged-abuse-to-icc/106741964'
            },
            {
                labelEn: 'Reuters — Italian investigation into Ben-Gvir',
                labelAr: 'رويترز — تحقيق إيطالي بشأن بن غفير',
                url: 'https://www.investing.com/news/world-news/israeli-minister-bengvir-under-investigation-in-italy-over-gaza-flotilla-4731351'
            },
            {
                labelEn: 'Reuters — Italy expands flotilla investigation',
                labelAr: 'رويترز — إيطاليا توسّع تحقيقها بشأن الأسطول',
                url: 'https://www.reuters.com/world/middle-east/italy-names-senior-israelis-katz-probe-over-gaza-flotilla-activists-2026-10-16/'
            },
            {
                labelEn: 'ABC News — Australian Federal Police inquiries into assault allegations',
                labelAr: 'إيه بي سي نيوز — الشرطة الفيدرالية الأسترالية تستقصي ادعاءات بالاعتداء',
                url: 'https://www.abc.net.au/news/2026-06-15/flotilla-activists-say-afp-to-investigate-assault-allegations/106800664'
            },
            {
                labelEn: 'Jerusalem Post — Order to remove flotilla video',
                labelAr: 'جيروزاليم بوست — أمر بإزالة فيديو الأسطول',
                url: 'https://www.jpost.com/israel-news/politics-and-diplomacy/article-899958'
            }
        ]
    };
    const archivedKatz = {
        id: 'israel-katz-2026-11-27',
        nameEn: 'Israel Katz',
        nameAr: 'يسرائيل كاتس',
        awardDate: '2026-11-27',
        repeatAward: {
            heading: { en: 'Winner Two Weeks in a Row 🏆🏆', ar: 'الفائز لأسبوعين على التوالي 🏆🏆' },
            dates: { en: 'Awarded: Nov 27, 2026 & Dec 4, 2026', ar: 'تاريخ التكريم: 27 نوفمبر 2026 و4 ديسمبر 2026' }
        },
        frontHeading: { en: 'Israel Katz', ar: 'يسرائيل كاتس' },
        frontCopy: [
            { en: 'Israeli Defense Minister', ar: 'وزير الدفاع الإسرائيلي' }
        ],
        frontImages: [
            { src: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/loser34.jpg', altEn: 'Israel Katz, Israeli Defense Minister', altAr: 'يسرائيل كاتس، وزير الدفاع الإسرائيلي' }
        ],
        backArtwork: {
            src: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/doom.jpg',
            altEn: 'Illustration of a perpetual doomsday clock',
            altAr: 'رسم توضيحي لساعة يوم القيامة التي لا تتوقف'
        },
        storyHeadingEn: 'The Perpetual Doomsday Clock',
        storyHeadingAr: 'ساعة يوم القيامة التي لا تتوقف',
        editorialLabelEn: 'MPGA editorial satire — not a direct quotation or factual countdown.',
        editorialLabelAr: 'سخرية تحريرية من MPGA — ليست اقتباسًا مباشرًا ولا عدًّا تنازليًا حقيقيًا.',
        editorialHeadlineEn: 'New threat. Same clock.',
        editorialHeadlineAr: 'تهديد جديد، والساعة نفسها.',
        editorialTaglineEn: 'Batteries apparently last thirty years.',
        editorialTaglineAr: 'يبدو أن البطاريات تدوم ثلاثين عاماً.',
        reportHeadingEn: 'Documented reporting',
        reportHeadingAr: 'التقارير الموثقة',
        story: [
            { en: 'On November 24, 2026, Israeli Defense Minister Israel Katz alleged that Iran was developing chemical weapons, citing intelligence shared with the United States. Katz did not publicly disclose the location or exact stage of the alleged program. The Jerusalem Post reported that Iran had not yet acquired the capability to attack Israel with such weapons. Iranian officials rejected the allegations.', ar: 'في 24 نوفمبر 2026، ادّعى وزير الدفاع الإسرائيلي يسرائيل كاتس أن إيران تعمل على تطوير أسلحة كيميائية، مستنداً إلى معلومات استخباراتية تمت مشاركتها مع الولايات المتحدة. ولم يكشف كاتس علناً عن موقع البرنامج المزعوم أو المرحلة الدقيقة التي بلغها. وأفادت صحيفة جيروزاليم بوست بأن إيران لم تكتسب بعد القدرة على مهاجمة إسرائيل بهذه الأسلحة. وقد رفض المسؤولون الإيرانيون هذه الاتهامات.' },
            { en: 'Iran denies allegations that it is developing chemical weapons. However, Human Rights Watch and Amnesty International have documented Israel\'s use of white phosphorus munitions in Gaza, Palestine, and Lebanon, including in populated civilian areas. White phosphorus is classified as an incendiary weapon when used for its burning effects, rather than a chemical weapon, but its indiscriminate use against civilians is prohibited under international humanitarian law.', ar: 'تنفي إيران الاتهامات بأنها تعمل على تطوير أسلحة كيميائية. ومع ذلك، وثّقت منظمة هيومن رايتس ووتش ومنظمة العفو الدولية استخدام إسرائيل لذخائر الفوسفور الأبيض في غزة، فلسطين، ولبنان، بما في ذلك مناطق مدنية مأهولة بالسكان. ويُصنّف الفوسفور الأبيض كسلاح حارق عند استخدامه لإحداث الحروق، وليس كسلاح كيميائي، إلا أن استخدامه العشوائي ضد المدنيين محظور بموجب القانون الدولي الإنساني.' }
        ],
        sourcesHeadingEn: 'Sources',
        sourcesHeadingAr: 'المصادر',
        sources: [
            { url: 'https://www.foxnews.com/world/israel-raises-prospect-preemptive-strike-emerging-iranian-chemical-weapons-threat', labelEn: 'Fox News — November 24, 2026', labelAr: 'فوكس نيوز — 24 نوفمبر 2026' },
            { url: 'https://www.jpost.com/israel-news/defense-news/article-915994', labelEn: 'The Jerusalem Post — November 24, 2026', labelAr: 'جيروزاليم بوست — 24 نوفمبر 2026' },
            { url: 'https://www.timesofisrael.com/amid-politicized-debate-in-us-and-israel-katz-warns-iran-developing-chemical-weapons/', labelEn: 'The Times of Israel — November 24, 2026', labelAr: 'تايمز أوف إسرائيل — 24 نوفمبر 2026' },
            { url: 'https://iranwire.com/en/news/160769-araghchi-accuses-israel-of-trying-to-drag-us-into-new-war-over-chemical-weapons-claims/', labelEn: 'IranWire — November 26, 2026', labelAr: 'إيران واير — 26 نوفمبر 2026' },
            { url: 'https://www.hrw.org/news/2023/10/12/questions-and-answers-israels-use-white-phosphorus-gaza-and-lebanon', labelEn: 'Human Rights Watch — Gaza and Lebanon, October 12, 2023', labelAr: 'هيومن رايتس ووتش — غزة ولبنان، 12 أكتوبر 2023' },
            { url: 'https://www.amnesty.org/en/latest/news/2023/10/lebanon-evidence-of-israels-unlawful-use-of-white-phosphorus-in-southern-lebanon-as-cross-border-hostilities-escalate/', labelEn: 'Amnesty International — Lebanon, October 31, 2023', labelAr: 'منظمة العفو الدولية — لبنان، 31 أكتوبر 2023' },
            { url: 'https://www.hrw.org/news/2024/06/05/lebanon-israels-white-phosphorous-use-risks-civilian-harm', labelEn: 'Human Rights Watch — Lebanon, June 5, 2024', labelAr: 'هيومن رايتس ووتش — لبنان، 5 يونيو 2024' },
            { url: 'https://www.hrw.org/news/2026/03/09/lebanon-israel-unlawfully-using-white-phosphorus', labelEn: 'Human Rights Watch — Lebanon, March 9, 2026', labelAr: 'هيومن رايتس ووتش — لبنان، 9 مارس 2026' }
        ]
    };
    previousLosers.unshift({
        ...archivedKatz,
        id: 'yinon-levi-2026-11-19',
        nameEn: 'Yinon Levi',
        nameAr: 'ينون ليفي',
        awardDate: '2026-11-19',
        frontHeading: { en: 'Yinon Levi — Umm al-Khair', ar: 'ينون ليفي — أم الخير' },
        frontCopy: [
            { en: 'A Palestinian teacher was killed. The outpost kept growing.', ar: 'قُتل معلّم فلسطيني، واستمرّت البؤرة الاستيطانية في التوسّع.', strong: true },
            { en: 'Apparently, accountability is still under construction.', ar: 'يبدو أن المساءلة لا تزال قيد الإنشاء.' }
        ],
        frontImages: [
            { src: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/l1.jpg', altEn: 'First portrait accompanying the Umm al-Khair feature', altAr: 'الصورة الشخصية الأولى المرافقة لموضوع أم الخير' },
            { src: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/l2.jpg', altEn: 'Second portrait accompanying the Umm al-Khair feature', altAr: 'الصورة الشخصية الثانية المرافقة لموضوع أم الخير' }
        ],
        backArtwork: undefined,
        backImages: [
            { src: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/111.jpg', altEn: 'First image accompanying the Umm al-Khair reporting', altAr: 'الصورة الأولى المرافقة للتغطية عن أم الخير' },
            { src: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/113.jpg', altEn: 'Second image accompanying the Umm al-Khair reporting', altAr: 'الصورة الثانية المرافقة للتغطية عن أم الخير' },
            { src: 'https://raw.githubusercontent.com/american-nobody999/three-match-image/main/image/loser/112.jpg', altEn: 'Third image accompanying the Umm al-Khair reporting', altAr: 'الصورة الثالثة المرافقة للتغطية عن أم الخير' }
        ],
        storyHeadingEn: 'Awdah Hathaleen — Umm al-Khair',
        storyHeadingAr: 'عودة الهذالين — أم الخير',
        editorialLabelEn: undefined,
        editorialLabelAr: undefined,
        editorialHeadlineEn: undefined,
        editorialHeadlineAr: undefined,
        editorialTaglineEn: undefined,
        editorialTaglineAr: undefined,
        reportHeadingEn: undefined,
        reportHeadingAr: undefined,
        story: [
            { en: 'On July 28, 2025, Palestinian teacher and human rights defender Awdah Hathaleen was fatally shot during a confrontation involving Israeli settlers in Umm al-Khair, in the occupied West Bank, Palestine.', ar: 'في ٢٨ يوليو ٢٠٢٥، قُتل المعلّم الفلسطيني والمدافع عن حقوق الإنسان عودة الهذالين بالرصاص خلال مواجهة شارك فيها مستوطنون إسرائيليون في أم الخير، في الضفة الغربية المحتلة، فلسطين.' },
            { en: 'Al-Haq and Amnesty International reviewed video evidence and identified Israeli settler Yinon Levi as the person who fired the fatal shot.', ar: 'راجعت مؤسسة الحق ومنظمة العفو الدولية تسجيلات الفيديو، وحدّدتا المستوطن الإسرائيلي ينون ليفي بوصفه من أطلق الرصاصة القاتلة.' },
            { en: 'Al-Haq’s forensic reconstruction concluded that Hathaleen was unarmed and posed no imminent threat when he was shot.', ar: 'خلصت إعادة بناء الواقعة التي أجرتها وحدة التحقيق الجنائي في مؤسسة الحق إلى أن الهذالين كان أعزل ولم يشكّل تهديدًا وشيكًا عند إطلاق النار عليه.' },
            { en: 'According to The Times of Israel, Israeli prosecutors charged Levi in August 2026 with reckless homicide, armed trespass, and malicious damage. The report says Levi told the court he acted in self-defense and disputed that he fired the fatal shot.', ar: 'بحسب صحيفة تايمز أوف إسرائيل، وجّه الادعاء الإسرائيلي إلى ليفي في أغسطس ٢٠٢٦ تهم القتل نتيجة التهوّر، والتعدّي على ملكية الغير وهو مسلّح، وإلحاق أضرار عمدًا. وذكرت الصحيفة أن ليفي قال أمام المحكمة إنه تصرّف دفاعًا عن النفس، ونفى أن يكون قد أطلق الرصاصة القاتلة.' },
            { en: 'Levi has also been subject to international sanctions related to violence and intimidation against Palestinian communities.', ar: 'وسبق أن فُرضت على ليفي عقوبات دولية على خلفية أعمال عنف وترهيب طالت مجتمعات فلسطينية.' },
            { en: 'Human rights reporting has documented continuing settler outpost construction and displacement pressures affecting Umm al-Khair and surrounding communities.', ar: 'وثّقت تقارير حقوقية استمرار بناء البؤر الاستيطانية والضغوط التي تدفع إلى التهجير في أم الخير والتجمّعات المحيطة بها.' },
            { en: 'The evidence deserves attention. The community deserves protection. Accountability deserves more than another press release.', ar: 'الأدلّة تستحقّ الاهتمام. وأهالي القرية يستحقّون الحماية. والمساءلة تستحقّ أكثر من مجرّد بيان صحفي آخر.' },
            { en: 'In memory of Awdah Hathaleen — teacher, father, and defender of his community.', ar: 'في ذكرى عودة الهذالين — معلّم وأب ومدافع عن مجتمعه.', strong: true }
        ],
        sourcesHeadingEn: 'Sources and attribution',
        sourcesHeadingAr: 'المصادر ونَسب التغطية',
        sources: [
            { url: 'https://www.alhaq.org/FAI-Unit/27750.html', labelEn: 'Al-Haq — Forensic Investigation', labelAr: 'مؤسسة الحق — التحقيق الجنائي' },
            { url: 'https://www.timesofisrael.com/extremist-settler-charged-with-reckless-homicide-over-death-of-palestinian-activist/', labelEn: 'The Times of Israel — August 2026 indictment reporting', labelAr: 'تايمز أوف إسرائيل — تغطية لائحة الاتهام في أغسطس ٢٠٢٦' },
            { url: 'https://www.amnesty.org.au/wp-content/uploads/2026/06/Amnesty-International-Report-Erasing-anything-Palestinian.pdf', labelEn: 'Amnesty International — Documentation of displacement and outpost activity', labelAr: 'منظمة العفو الدولية — توثيق التهجير ونشاط البؤر الاستيطانية' }
        ]
    });
    // Keep one trophy per recipient, including consecutive award weeks.
    archivedKatz.awardDates = ['2026-11-27', '2026-12-04', '2026-12-11'];
    previousLosers.unshift(archivedKatz);
    const grid = root.querySelector('[data-trophy-grid]');
    const archive = root.querySelector('[data-archived-loser]');
    let activeTrophy = null;
    const arabic = () => document.documentElement.lang === 'ar';
    function bilingual(en, ar) {
        const fragment = document.createDocumentFragment();
        [['en', en], ['ar', ar]].forEach(([lang, text]) => {
            const span = document.createElement('span');
            span.className = `lang-${lang}`;
            span.lang = lang;
            span.dir = lang === 'ar' ? 'rtl' : 'ltr';
            span.textContent = text;
            span.classList.toggle('hidden', (lang === 'ar') !== arabic());
            fragment.append(span);
        });
        return fragment;
    }
    function element(tag, en, ar, className) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        node.append(bilingual(en, ar));
        return node;
    }
    function syncLanguage(container) {
        container.querySelectorAll('.lang-en, .lang-ar').forEach(span => {
            span.classList.toggle('hidden', span.classList.contains('lang-ar') !== arabic());
        });
        container.querySelectorAll('[data-winner-image]').forEach(image => {
            image.alt = image.dataset[arabic() ? 'altAr' : 'altEn'];
        });
    }
    function imageGallery(images) {
        const gallery = document.createElement('div');
        gallery.className = 'loser-week-images';
        images.forEach(data => {
            const image = document.createElement('img');
            image.src = data.src;
            image.loading = 'lazy';
            image.dataset.winnerImage = '';
            image.dataset.altEn = data.altEn;
            image.dataset.altAr = data.altAr;
            gallery.append(image);
        });
        return gallery;
    }
    function ready(winner) {
        return winner && winner.id && winner.nameEn && winner.nameAr && winner.awardDate
            && /^\d{4}-\d{2}-\d{2}$/.test(winner.awardDate)
            && winner.frontImages?.length >= 1 && winner.frontImages.length <= 2
            && winner.frontImages.every(image => image.src && image.altEn && image.altAr)
            && (winner.backArtwork
                ? winner.backArtwork.src && winner.backArtwork.altEn && winner.backArtwork.altAr
                : winner.backImages?.length === 3 && winner.backImages.every(image => image.src && image.altEn && image.altAr))
            && winner.story?.length && winner.story.every(p => p.en && p.ar)
            && winner.sources?.length && winner.sources.every(s => s.url && s.labelEn && s.labelAr);
    }
    function dateLabel(winner, lang) {
        const dates = winner.awardDates?.length ? winner.awardDates : winner.awardDate ? [winner.awardDate] : [];
        if (!dates.length) return lang === 'ar' ? 'تاريخ الجائزة غير مسجل' : 'Award date not recorded';
        const sameYear = dates.every(date => date.slice(0, 4) === dates[0].slice(0, 4));
        const format = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', {
            day: 'numeric', month: lang === 'ar' ? 'long' : 'short', numberingSystem: lang === 'ar' ? 'arab' : 'latn',
            ...(sameYear ? {} : { year: 'numeric' }), timeZone: 'UTC'
        });
        let label = dates.map(date => format.format(new Date(date + 'T12:00:00Z')))
            .join(lang === 'ar' ? ' و' : ' & ');
        if (sameYear) {
            const year = new Intl.NumberFormat(lang === 'ar' ? 'ar' : 'en', { useGrouping: false, numberingSystem: lang === 'ar' ? 'arab' : 'latn' }).format(Number(dates[0].slice(0, 4)));
            label += (lang === 'ar' ? ' ' : ', ') + year;
        }
        return (lang === 'ar' ? 'مُنحت الجائزة: ' : 'Awarded: ') + label;
    }
    function renderCard(winner, container) {
        container.replaceChildren();
        if (winner.cardHtml) {
            // Trusted, preserved source markup only; never accept remote/user HTML here.
            const template = document.createElement('template');
            template.innerHTML = winner.cardHtml;
            container.append(template.content.cloneNode(true));
        } else {
            if (!ready(winner)) return;
            const card = document.createElement('div');
            card.className = winner.backArtwork ? 'loser-week-card loser-week-card-doomsday' : 'loser-week-card';
            card.dataset.loserCard = '';
            const front = document.createElement('div');
            front.id = `loser-${winner.id}-front`;
            front.className = 'loser-week-face';
            front.dataset.loserFace = 'front';
            const repeatAward = winner === currentLoser ? winner.repeatAward : null;
            if (repeatAward) front.append(element('h3', repeatAward.heading.en, repeatAward.heading.ar));
            front.append(element('h3', winner.frontHeading?.en ?? winner.nameEn, winner.frontHeading?.ar ?? winner.nameAr));
            if (container === archive) {
                front.append(element('p', dateLabel(winner, 'en'), dateLabel(winner, 'ar')));
            }
            winner.frontCopy?.forEach(copy => {
                const paragraph = document.createElement('p');
                paragraph.append(element(copy.strong ? 'strong' : 'span', copy.en, copy.ar));
                front.append(paragraph);
            });
            front.append(imageGallery(winner.frontImages));
            const back = document.createElement('div');
            back.id = `loser-${winner.id}-back`;
            back.className = 'loser-week-face';
            back.dataset.loserFace = 'back';
            if (winner.backArtwork && winner.storyHeadingEn && winner.storyHeadingAr) {
                back.append(element('h3', winner.storyHeadingEn, winner.storyHeadingAr));
            }
            const backImages = imageGallery(winner.backArtwork ? [winner.backArtwork] : winner.backImages);
            if (winner.backArtwork) backImages.classList.add('loser-week-featured-art');
            back.append(backImages);
            const story = document.createElement('div');
            story.className = 'loser-week-description';
            if (!winner.backArtwork && winner.storyHeadingEn && winner.storyHeadingAr) {
                story.append(element('h3', winner.storyHeadingEn, winner.storyHeadingAr));
            }
            if (winner.editorialLabelEn && winner.editorialLabelAr) {
                story.append(element('p', winner.editorialLabelEn, winner.editorialLabelAr, 'loser-week-editorial-label'));
            }
            if (winner.editorialHeadlineEn && winner.editorialHeadlineAr) {
                story.append(element('p', winner.editorialHeadlineEn, winner.editorialHeadlineAr, 'loser-week-editorial-headline'));
            }
            if (winner.editorialTaglineEn && winner.editorialTaglineAr) {
                story.append(element('p', winner.editorialTaglineEn, winner.editorialTaglineAr, 'loser-week-editorial-tagline'));
            }
            if (winner.reportHeadingEn && winner.reportHeadingAr) {
                story.append(element('h4', winner.reportHeadingEn, winner.reportHeadingAr));
            }
            winner.story.forEach(p => {
                const paragraph = document.createElement('p');
                paragraph.append(element(p.strong ? 'strong' : 'span', p.en, p.ar));
                story.append(paragraph);
            });
            if (winner.sourcesHeadingEn && winner.sourcesHeadingAr) {
                story.append(element('h4', winner.sourcesHeadingEn, winner.sourcesHeadingAr));
            }
            const sources = document.createElement('div');
            sources.className = 'loser-week-sources';
            winner.sources.forEach(source => {
                const link = element('a', source.labelEn, source.labelAr, 'loser-source-link');
                link.href = source.url;
                if (new URL(source.url, location.href).origin !== location.origin) {
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                }
                const paragraph = document.createElement('p');
                paragraph.append(link);
                sources.append(paragraph);
            });
            story.append(sources);
            back.append(story);
            [['back', front, back.id, winner.flipLabelEn || pendingLoser.flipLabelEn, winner.flipLabelAr || pendingLoser.flipLabelAr],
             ['front', back, front.id, 'Back', 'رجوع']].forEach(([face, parent, controls, en, ar]) => {
                const button = element('button', en, ar, 'loser-week-button');
                button.type = 'button';
                button.dataset.loserFlip = face;
                button.setAttribute('aria-controls', controls);
                parent.append(button);
            });
            card.append(front, back);
            container.append(card);
        }
        const card = container.querySelector('[data-loser-card]');
        showFace(card, false, false);
        syncLanguage(container);
    }
    function showFace(card, showBack, moveFocus = true) {
        const front = card.querySelector('[data-loser-face="front"]');
        const back = card.querySelector('[data-loser-face="back"]');
        const more = front.querySelector('[data-loser-flip="back"]');
        const reset = back.querySelector('[data-loser-flip="front"]');
        const visible = showBack ? back : front;
        const concealed = showBack ? front : back;
        visible.hidden = false;
        visible.inert = false;
        visible.removeAttribute('aria-hidden');
        visible.classList.toggle('is-revealed', moveFocus);
        more.setAttribute('aria-expanded', String(showBack));
        if (moveFocus) (showBack ? reset : more).focus({ preventScroll: true });
        concealed.hidden = true;
        concealed.inert = true;
        concealed.setAttribute('aria-hidden', 'true');
        concealed.classList.remove('is-revealed');
    }
    const trophySvg = '<svg viewBox="0 0 80 88" aria-hidden="true" focusable="false"><defs><linearGradient id="TROPHY_PAINT" x2="1" y2="1"><stop stop-color="#fff0ac"/><stop offset=".5" stop-color="#d5aa52"/><stop offset="1" stop-color="#93602b"/></linearGradient></defs><g fill="url(#TROPHY_PAINT)" stroke="#e9bd69" stroke-width="2"><path d="M23 10h34v24c0 25-34 25-34 0Z"/><path d="M23 16H9v12q0 19 19 19v-8Q17 38 17 24h6Zm34 0h14v12q0 19-19 19v-8q11-1 11-15h-6Z"/><path d="M36 53h8v15h12v9H24v-9h12Z"/><rect x="20" y="77" width="40" height="6" rx="3"/></g><path d="m40 21 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="#fff2bd"/></svg>';
    previousLosers.forEach((winner, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'loser-trophy';
        button.dataset.loserArchive = String(index);
        button.setAttribute('aria-controls', 'loser-archive-view');
        button.setAttribute('aria-expanded', 'false');
        button.innerHTML = trophySvg.replaceAll('TROPHY_PAINT', `loser-trophy-gold-${index}`);
        button.append(element('span', winner.nameEn, winner.nameAr, 'loser-trophy-name'));
        button.append(element('span', dateLabel(winner, 'en'), dateLabel(winner, 'ar'), 'loser-trophy-date'));
        grid.append(button);
    });
    archive.id = 'loser-archive-view';
    root.addEventListener('click', event => {
        const flip = event.target.closest('[data-loser-flip]');
        if (flip) {
            showFace(flip.closest('[data-loser-card]'), flip.dataset.loserFlip === 'back');
            return;
        }
        const trophy = event.target.closest('[data-loser-archive]');
        if (trophy) {
            if (activeTrophy) activeTrophy.setAttribute('aria-expanded', 'false');
            activeTrophy = trophy;
            renderCard(previousLosers[Number(trophy.dataset.loserArchive)], archive);
            const back = element('button', 'Back to the Trophy Case', 'العودة إلى خزانة الجوائز', 'loser-week-button');
            back.type = 'button';
            back.dataset.trophyReturn = '';
            archive.prepend(back);
            archive.hidden = false;
            trophy.setAttribute('aria-expanded', 'true');
            back.focus({ preventScroll: true });
            return;
        }
        if (event.target.closest('[data-trophy-return]')) {
            activeTrophy?.setAttribute('aria-expanded', 'false');
            activeTrophy?.focus({ preventScroll: true });
            archive.hidden = true;
            archive.replaceChildren();
        }
    });
    if (ready(currentLoser)) renderCard(currentLoser, featured);
    syncLanguage(root);
    new MutationObserver(() => syncLanguage(root)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

// Cinematic intro sequence for the webpage, handling animations, skip functionality, and accessibility.
//author: Leslie Brockman
//date modified: 01-02-2027
(() => {
    'use strict';

    const intro = document.getElementById('cinematic-intro');
    if (!intro || intro.dataset.initialized) return;
    intro.dataset.initialized = 'true';

    const sessionKey = 'mpga.cinematicIntro.2027';
    const replay = new URLSearchParams(window.location.search).get('intro') === 'replay';
    try {
        if (!replay && window.sessionStorage.getItem(sessionKey) === 'seen') {
            intro.remove();
            return;
        }
    } catch {
        // Restricted storage cannot remember earlier visits.
    }

    const skip = intro.querySelector('.intro-skip');
    const effects = [];
    const background = [];
    let stopAudio = () => {};
    let recovery;
    let dismissed = false;

    function dismiss() {
        if (dismissed) return;
        dismissed = true;
        window.clearTimeout(recovery);
        window.removeEventListener('pagehide', dismiss);
        document.removeEventListener('focusin', onFocus);
        intro.remove();
        background.forEach(element => { element.inert = false; });
        stopAudio();
        effects.forEach(effect => effect.cancel());
    }

    function onFocus(event) {
        if (!intro.contains(event.target)) dismiss();
    }

    intro.hidden = false;
    const fade = intro.getAnimations?.().find(effect => effect.animationName === 'cinematic-intro-fade');
    if (!skip || !fade || getComputedStyle(intro).visibility === 'hidden') {
        intro.remove();
        return;
    }
    const elapsed = fade.currentTime || 0;
    const end = fade.effect.getComputedTiming().endTime;
    // CSS hides the overlay independently. Recover inert controls if animationend is missed.
    recovery = window.setTimeout(dismiss, end - elapsed + 100);
    window.addEventListener('pagehide', dismiss);
    function onFadeEnd(event) {
        if (event.target === intro && event.animationName === 'cinematic-intro-fade') dismiss();
    }
    intro.addEventListener('animationend', onFadeEnd);
    intro.addEventListener('animationcancel', onFadeEnd);
    intro.addEventListener('keydown', event => {
        if (event.key === 'Escape' || event.key === 'Tab') dismiss();
    });
    document.addEventListener('focusin', onFocus);
    skip.addEventListener('click', dismiss);
    skip.hidden = false;
    try {
        window.sessionStorage.setItem(sessionKey, 'seen');
    } catch {
        // Continue this presentation even if writes are blocked.
    }
    document.querySelectorAll('body > header, body > main, body > footer').forEach(element => {
        if (!element.inert) {
            background.push(element);
            element.inert = true;
        }
    });
    skip.focus({ preventScroll: true });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Cue points in milliseconds, measured from the CSS fallback animation.
    const enter = 300, arrive = 2800, ignite = 3200, lit = 3500;
    // Each landing is an absolute cue, independent of the length of its fall.
    const impacts = [
        { name: 'year', start: lit, land: 4000, force: .72 },
        { name: 'of', start: 4000, land: 4400, force: .5 },
        { name: 'palestine', start: 4400, land: 5000, force: 1 }
    ];
    const rise = impacts[2].land;
    setupDrums(fade, impacts, rise, ignite, end);

    function play(selector, frames, start, finish, iterations = 1, easing = 'linear', fill = 'both') {
        intro.querySelectorAll(selector).forEach(element => {
            const effect = element.animate(frames, {
                delay: start - elapsed,
                duration: (finish - start) / iterations,
                iterations, easing, fill
            });
            effects.push(effect);
        });
    }

    const transforms = values => values.map(transform => ({ transform }));
    const turns = angles => transforms(angles.map(angle => `rotate(${angle}deg)`));
    const ease = 'ease-in-out';

    // Convert the viewport distance to SVG units once. Keep strides short on wide screens.
    const width = intro.querySelector('.intro-stage svg').getBoundingClientRect().width;
    if (!width) return;
    const distance = window.innerWidth * 160 / width;
    const cycles = Math.min(5, Math.max(2, Math.round(distance / 112)));
    const stride = Math.min(16, distance / (8 * cycles));
    play('.intro-stage', [{ opacity: 0 }, { opacity: 1 }], enter, enter + 80);
    play('#intro-walker', transforms([`translateX(-${distance}px)`, 'translateX(0px)']), enter, arrive);

    // During contact the boot moves back against the travel. Lift on the return stroke.
    for (const [side, sign] of [['left', 1], ['right', -1]]) {
        const steps = [0, -.5, -1, -.7, 0, .7, 1, .5, 0].map(value => value * sign);
        const lift = sign === 1
            ? [0, 0, 0, -7, -11, -7, 0, 0, 0]
            : [0, -6, 0, 0, 0, 0, 0, -6, 0];
        play(`#intro-${side}-leg`, transforms(steps.map((x, i) =>
            `translate(${x * stride}px, ${lift[i]}px)`)), enter, arrive, cycles);
        play(`#intro-${side}-foot`, turns(lift.map(y => -y * sign)), enter, arrive, cycles);
    }

    play('#intro-chassis', transforms(['translateY(0)', 'translateY(-4px)', 'translateY(0)']),
        enter, arrive, cycles * 2, ease);
    play('#intro-antenna', turns([0, 9, 0, -9, 0]), enter, arrive, cycles);
    play('#intro-left-arm', turns([0, -18, 0, 18, 0]), enter, arrive, cycles);
    play('#intro-right-arm', turns([-23, -5, -23, -41, -23]), enter, arrive, cycles);

    play('#intro-head', turns([0, 10]), arrive, ignite, 1, ease);
    play('#intro-gaze', transforms(['translate(0,0)', 'translate(7px,3px)']), arrive, ignite, 1, ease);
    // A 62-unit reach from (99,99) puts the fingertip at (160,88).
    // Only take over the arm transform once the walking swing has finished.
    const reach = turns([-23, -100, -100, -23]);
    reach[1].offset = (ignite - arrive) / (lit - arrive);
    reach[2].offset = reach[1].offset + 0.05;
    reach.forEach(frame => { frame.easing = ease; });
    play('#intro-right-arm', reach, arrive, lit, 1, 'linear', 'forwards');

    play('#intro-spark', [
        { opacity: 0, transform: 'scale(.1)' },
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(1.4)' }
    ], ignite, ignite + 150);
    play('.intro-light', [
        { opacity: 0, transform: 'scale(.45)' },
        { opacity: 1, transform: 'scale(1)' }
    ], ignite, lit);
    play('#intro-floor', [{ opacity: 0 }, { opacity: 1 }], ignite, lit);
    play('#intro-walker, #intro-candle', [{ opacity: .43 }, { opacity: 1 }], ignite, lit);
    play('#intro-walker', [
        { filter: 'drop-shadow(0px 0px 0px transparent)' },
        { filter: 'drop-shadow(2px 0px 3px #ffa43a80)' }
    ], ignite, lit);
    play('#intro-flame', transforms([
        'scale(1)', 'skewX(5deg) scale(.95,1.08)', 'skewX(-3deg) scale(1.04,.96)',
        'skewX(2deg) scale(.98,1.03)', 'skewX(-6deg) scale(1,.92)', 'scale(1)'
    ]), ignite, end, 14);

    const titleWidth = intro.querySelector('.intro-monument').getBoundingClientRect().width;
    if (!titleWidth) return;
    const above = 460 + Math.ceil(window.innerHeight * 300 / titleWidth);

    for (const { name, start, land, force } of impacts) {
        const id = '#intro-' + name;
        const settle = 105;
        const contact = (land - start) / (land + settle - start);
        play(id, [
            { opacity: 1, transform: `translateY(-${above}px)`, easing: 'cubic-bezier(.4,0,.75,.52)' },
            { opacity: 1, transform: 'translateY(0)', offset: contact, easing: 'ease-out' },
            { opacity: 1, transform: `translateY(-${4 * force}px)`, offset: contact + (1 - contact) * .42 },
            { opacity: 1, transform: 'translateY(0)' }
        ], start, land + settle);

        // Shake only the artwork. Leave the skip control and homepage stationary.
        const shake = [[0, 0], [1, 3], [-1.5, -2], [.7, 1], [0, 0]];
        play('.intro-world', transforms(shake.map(([x, y]) =>
            `translate(${x * force}px, ${y * force}px)`)), land, land + 145, 1, 'linear', 'none');
        play('#intro-flame-impact', transforms([0, 17, -9, 4, 0].map(angle =>
            `skewX(${angle * force}deg)`)), land, land + 230, 1, 'linear', 'none');

        play(id + '-dust', [
            { opacity: 0, transform: 'scale(.72,.2)' },
            { opacity: .77 * force, transform: 'translateY(-4px) scale(1,.8)', offset: .18 },
            { opacity: 0, transform: 'translateY(-17px) scale(1.18,1.35)' }
        ], land, land + 690, 1, 'ease-out', 'none');
        play(id + '-chips', [
            { opacity: .9, transform: 'translateY(0) scaleX(1)', easing: 'ease-out' },
            { opacity: .8, transform: `translateY(-${16 * force}px) scaleX(1.07)`, offset: .36, easing: 'ease-in' },
            { opacity: 0, transform: 'translateY(20px) scaleX(1.18)' }
        ], land, land + 310, 1, 'linear', 'none');
        play(id + '-specks', [
            { opacity: 0, transform: 'translateY(-8px)' },
            { opacity: .85 * force, transform: 'translateY(-3px)', offset: .14 },
            { opacity: 0, transform: 'translateY(34px) scaleX(1.11)' }
        ], land, land + 900, 1, 'linear', 'none');
    }

    play('#intro-flag', [
        { opacity: 1, transform: 'translateY(205px)' },
        { opacity: 1, transform: 'translateY(0)' }
    ], rise, rise + 950, 1, ease);
    const unfurl = rise + 310;
    play('#intro-cloth', [
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)' }
    ], unfurl, rise + 1000, 1, ease);
    waveFlag();

    const rain = intro.querySelector('.intro-rain');
    if (rain) {
        rain.style.setProperty('--rain-cue', (unfurl - elapsed) + 'ms');
        rain.hidden = false;
    }

    function waveFlag() {
        // Shared stripe boundaries keep the hoist fixed as the wave travels outward.
        const cloth = intro.querySelector('#intro-cloth');
        const frames = Array.from({ length: 25 }, (_, frame) => {
            const phase = frame * Math.PI / 12;
            const point = (x, y) => {
                const wave = x * .043 - phase;
                const dy = x / 200 * (10 * Math.sin(wave) + 3 * Math.sin(2 * wave + .6));
                return `${(x - x * .018 * Math.cos(wave)).toFixed(2)} ${(y + dy).toFixed(2)}`;
            };
            function band(top, bottom) {
                const edge = Array.from({ length: 26 }, (_, i) => i * 8);
                return 'M' + edge.map(x => point(x, top)).join('L') +
                    'L' + edge.reverse().map(x => point(x, bottom)).join('L') + 'Z';
            }
            return [band(0,100), band(100/3,68), band(200/3,100),
                'M0 0L' + point(67,50) + 'L0 100Z', band(0,100)];
        });
        Array.from(cloth.children).forEach((path, i) => {
            const wave = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
            wave.setAttribute('attributeName', 'd');
            wave.setAttribute('values', frames.map(frame => frame[i]).join(';'));
            wave.setAttribute('dur', '2.25s');
            wave.setAttribute('repeatCount', String(Math.ceil(end / 2250)));
            path.append(wave);
        });
    }

    function setupDrums(clock, impacts, rise, ignite, end) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;

        const fadeStart = Math.min(clock.effect.getTiming().delay, end - 1000);
        // Cue in ms, fundamental in Hz, strength, decay in seconds, ensemble size.
        // The opening pulse is independent of David's viewport-dependent gait.
        const score = [
            [110, 44, .24, 2.2, 1],
            [1590, 51, .32, 1.8, 1],
            [2570, 46, .4, 1.2, 2],
            [impacts[0].land, 43, .83, 2.1, 2],
            [impacts[1].land, 52, .78, 1.8, 3],
            [impacts[2].land, 35, 1, 3.8, 4],
            [rise + 310, 67, .28, 1.1, 1],
            [rise + 650, 57, .43, 1.5, 2],
            [rise + 1000, 45, .68, 2.6, 3],
            [7560, 49, .44, 2.4, 2],
            [9260, 42, .51, 2.7, 2],
            [10620, 38, .39, 2.8, 2]
        ];
        let context;
        try {
            context = new Audio({ latencyHint: 'interactive' });
        } catch {
            return;
        }
        let master;
        let disposed = false;
        const sources = new Set();

        function clearScore() {
            master?.disconnect();
            master = null;
            for (const source of sources) {
                source.onended = null;
                source.stop();
                source.disconnect();
            }
            sources.clear();
        }

        function schedule(ctx) {
            const elapsed = clock.currentTime || 0;
            if (elapsed >= fadeStart) return stopAudio();
            const now = ctx.currentTime;
            const origin = now - elapsed / 1000;
            master = ctx.createGain();
            master.connect(ctx.destination);
            const level = .42;
            const volume = master.gain;
            volume.setValueAtTime(level, now);
            // Leave space around ignition, including the room's returning sound.
            for (const [cue, gain] of [[ignite - 220, level], [ignite, 0], [ignite + 300, 0],
                [impacts[0].land - 60, level], [fadeStart, level], [end, 0]]) {
                if (cue > elapsed) volume.linearRampToValueAtTime(gain, origin + cue / 1000);
            }

            const mix = ctx.createDynamicsCompressor();
            mix.threshold.value = -10;
            mix.knee.value = 9;
            mix.ratio.value = 4;
            mix.attack.value = .012;
            mix.release.value = .28;
            mix.connect(master);

            function noise(seconds, room = false) {
                const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate);
                const data = buffer.getChannelData(0);
                for (let i = 0; i < data.length; i++) {
                    const t = i / ctx.sampleRate;
                    const envelope = room ? Math.min(1, t * 30) * Math.exp(-2.1 * t) : 1;
                    data[i] = (Math.random() * 2 - 1) * envelope;
                }
                return buffer;
            }

            const hall = ctx.createConvolver();
            hall.buffer = noise(3.3, true);
            const reflections = ctx.createGain();
            reflections.gain.value = .27;
            hall.connect(reflections).connect(mix);
            const texture = noise(2.6);

            function voice(source, at, attack, length, strength, destination) {
                const amp = ctx.createGain();
                amp.gain.setValueAtTime(0, at);
                amp.gain.linearRampToValueAtTime(strength, at + attack);
                amp.gain.exponentialRampToValueAtTime(.0001, at + length);
                source.connect(amp);
                amp.connect(destination);
                source.onended = () => {
                    sources.delete(source);
                    source.disconnect();
                };
                source.start(at);
                sources.add(source);
                source.stop(at + length);
            }

            function grain(at, cutoff, attack, length, strength, destination) {
                const source = ctx.createBufferSource();
                source.buffer = texture;
                const filter = ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.value = cutoff;
                filter.Q.value = .5;
                filter.connect(destination);
                voice(source, at, attack, length, strength, filter);
            }

            for (const [cue, pitch, power, decay, count] of score) {
                const at = origin + cue / 1000;
                // Graph construction can take time on mobile. Never backfill a missed hit.
                if (cue < elapsed || at < ctx.currentTime) continue;
                const drum = ctx.createGain();
                drum.connect(mix);
                drum.connect(hall);
                // Soft mallet, rolling low air, then slightly staggered drum heads.
                grain(at, 930, .009, .21, power * .58, drum);
                grain(at, 92, .08, Math.min(2.55, decay), power * 1.7, drum);
                const heads = [[1, .62], [1.47, .32], [2.13, .21], [1.16, .24]];
                heads.slice(0, count).forEach(([ratio, weight], index) => {
                    const strike = at + index * .009;
                    for (const [mode, amplitude, tail] of [[1, 1, 1], [1.61, .42, .65], [2.36, .23, .38]]) {
                        const tone = ctx.createOscillator();
                        const hz = pitch * ratio * mode;
                        tone.frequency.setValueAtTime(hz * 1.24, strike);
                        tone.frequency.exponentialRampToValueAtTime(hz, strike + .13);
                        voice(tone, strike, .015, decay * tail, power * weight * amplitude, drum);
                    }
                });
            }
        }

        function sync() {
            if (disposed) return;
            if (context.state !== 'running') {
                if (master) clearScore();
                return;
            }
            // Both statechange and the resume promise may signal the same start.
            if (master) return;
            try {
                schedule(context);
            } catch {
                stopAudio();
            }
        }

        function resume() {
            if (disposed || context.state === 'closed') return;
            if (context.state === 'running') return sync();
            // A blocked automatic request may stay pending until user activation.
            // A trusted gesture must be able to retry on the same context.
            try {
                context.resume().then(sync, () => {}); // Autoplay denial is expected.
            } catch {
                // A later trusted gesture can retry.
            }
        }

        function resumeOnGesture(event) {
            if (!event.isTrusted || master || skip.contains(event.target)) return;
            if (event.type === 'keydown' && (event.repeat || event.key === 'Tab')) return;
            resume();
        }

        const gestures = ['pointerup', 'keydown', 'click'];
        stopAudio = () => {
            if (disposed) return;
            disposed = true;
            gestures.forEach(type => document.removeEventListener(type, resumeOnGesture));
            context.onstatechange = null;
            clearScore();
            if (context.state !== 'closed') context.close().catch(() => {});
        };
        gestures.forEach(type => document.addEventListener(type, resumeOnGesture));
        context.onstatechange = sync;
        resume();
    }
})();

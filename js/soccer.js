(() => {
    'use strict';
//Author:Leslie Brockman
//Date: 11-30-2026
// Pitch-local SVG units, independent of viewport dimensions.
//Description: Soccer game configuration and constants. main issue was the physics of the ball and getting it to move right, may still need some adjustments. 
    const FIELD = { width: 890, height: 300 };
    const BALL_RADIUS = 9;
    const PENALTY = { attempts: 5, passing: 3, spotX: 775, goalX: FIELD.width, top: 94, bottom: 207, keeperX: 860 };
    const DIFFICULTY = {
        rookie: { speed: 43, margin: 3, reach: 13, pace: 1.45 },
        pro: { speed: 76, margin: 10, reach: 19, pace: 1.85 },
        champion: { speed: 105, margin: 13, reach: 21, pace: 2.3 },
    };
    const COURSE_TARGET = 2;
    const COURSE_DIFFICULTY = {
        rookie: { seconds: 90, defenders: 2, cones: 4, speed: 64, press: 88, tackle: 17, pickup: 40, keeperSpeed: 52, keeperReach: 15, reaction: .21 },
        pro: { seconds: 75, defenders: 3, cones: 6, speed: 87, press: 113, tackle: 21, pickup: 34, keeperSpeed: 75, keeperReach: 18, reaction: .37 },
        champion: { seconds: 60, defenders: 4, cones: 8, speed: 112, press: 139, tackle: 25, pickup: 29, keeperSpeed: 97, keeperReach: 20, reaction: .56 },
    };
    const MATCH_SECONDS = 180;
    const MATCH_DIFFICULTY = {
        rookie: { speed: 72, ally: 122, pickup: 44, tackle: 14, lead: .06, range: 170, shot: 430, spread: 24, homeKeeper: 87, awayKeeper: 44, reaction: .47 },
        pro: { speed: 108, ally: 110, pickup: 37, tackle: 19, lead: .14, range: 200, shot: 500, spread: 16, homeKeeper: 82, awayKeeper: 68, reaction: .63 },
        champion: { speed: 134, ally: 103, pickup: 33, tackle: 22, lead: .21, range: 225, shot: 565, spread: 9, homeKeeper: 77, awayKeeper: 85, reaction: .74 },
    };
    const CONE_POSITIONS = [[265, 98], [385, 206], [505, 112], [635, 207], [330, 246], [571, 63], [455, 262], [685, 112]];
    const DEFENDER_POSITIONS = [[342, 125], [560, 177], [680, 72], [428, 234]];
    const CHARGE_MS = 780;
    const FREE_PICKUP = { rookie: 40, pro: 35, champion: 32 };
    const KICK_SPEED = { free: [285, 660], penalty: [430, 835], course: [300, 660], match: [355, 760] };
    const DIRECTIONS = {
        ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0],
        ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1],
    };
    const COPY = {
        en: {
            practice: 'Practice', captain: 'Captain', ready: "Choose your colors. Let's play!",
            active: 'Grab the ball and kick!', paused: 'Practice paused', pause: 'Pause practice',
            resume: 'Resume practice', power: 'Shot power', penalty: 'Aim at the goal. Shoot!',
            level: 'Level 1', player: 'Player', goals: 'Goals', goal: 'GOOOOAAAL!',
            save: 'What a save!', miss: 'So close!', weak: 'A little more power!',
            passed: 'Great shooting!', retry: 'Give it another kick!',
            course: 'Dodge the defenders. Score twice!', levelTwo: 'Level 2', courseResults: 'Dribble and Score results',
            penaltyResults: 'Penalty practice results', recover: 'Get that ball back!', oneMore: 'GOOOOAAAL! One more goal!',
            time: clock => `Time played: ${clock}`,
            match: "Let's win the match!",
            levelThree: 'Level 3', team: 'Your team', opponent: 'Opponent', opposingTeam: 'Opposing team',
            champion: 'Soccer Academy Champion!', matchResult: 'Championship results',
            kickoff: 'Kickoff!', overtime: 'Sudden death! The next goal wins.',
            opponentGoal: 'Their goal! Find an opening.', fullTime: 'Full time!',
            matchRetry: 'Keep playing. You can try again!',
            matchScore: (home, away) => `Final score ${home}–${away}`,
            totalStars: count => `Academy stars ${count} / 9`,
            result: (goals, total) => `${goals} of ${total} goals`,
            stars: count => `${count} of 3 stars`,
        },
        ar: {
            practice: 'تدريب', captain: 'القائد', ready: 'اختر ألوانك. هيا نلعب!',
            active: 'خذ الكرة وسدّد!', paused: 'التدريب متوقف مؤقتًا', pause: 'أوقف التدريب مؤقتًا',
            resume: 'استأنف التدريب', power: 'قوة التسديدة', penalty: 'صوّب نحو المرمى وسدّد!',
            level: 'المستوى ١', player: 'اللاعب', goals: 'الأهداف', goal: 'هددددف!',
            save: 'يا له من تصدٍّ!', miss: 'كنت قريبًا جدًا!', weak: 'تحتاج إلى قوة أكبر قليلًا!',
            passed: 'تسديد رائع!', retry: 'جرّب تسديدة أخرى!',
            course: 'راوغ المدافعين وسجّل هدفين!', levelTwo: 'المستوى ٢', courseResults: 'نتائج المراوغة والتسجيل',
            penaltyResults: 'نتائج تدريب ركلات الجزاء', recover: 'استعد الكرة!', oneMore: 'هددددف! هدف آخر!',
            time: clock => `مدة اللعب: ${clock}`,
            match: 'هيا نفوز بالمباراة!',
            levelThree: 'المستوى ٣', team: 'فريقك', opponent: 'الخصم', opposingTeam: 'الفريق المنافس',
            champion: 'بطل أكاديمية كرة القدم!', matchResult: 'نتائج البطولة',
            kickoff: 'ركلة البداية!', overtime: 'الهدف الذهبي! الهدف التالي يحسم المباراة.',
            opponentGoal: 'سجّل الفريق المنافس! ابحث عن مساحة مفتوحة.', fullTime: 'انتهت المباراة!',
            matchRetry: 'واصل اللعب. يمكنك المحاولة مجددًا!',
            matchScore: (home, away) => `النتيجة النهائية ${home}–${away}`,
            totalStars: count => `نجوم الأكاديمية ${count} / ٩`,
            result: (goals, total) => `${goals} من ${total} أهداف`,
            stars: count => `${count} من ٣ نجوم`,
        },
    };

    const byId = id => document.getElementById('academy-' + id);
    const root = document.querySelector('.academy');
    if (!root) return;

    const form = byId('form');
    const controls = byId('controls');
    const joystick = byId('joystick');
    const kick = byId('kick');
    const charge = byId('charge');
    const power = byId('power');
    const playerArt = byId('footballer');
    const facingArt = byId('facing');
    const aimArt = byId('aim');
    const ballArt = byId('soccer-ball');
    const ballSpin = byId('ball-spin');
    const pauseButtons = root.querySelectorAll('[data-pause]');
    const labels = root.querySelectorAll('[data-label]');
    const startButtons = root.querySelectorAll('[data-start]');
    const view = Object.fromEntries([
        'setup', 'results', 'results-title', 'modes', 'return-mode', 'keeper', 'penalty-guide', 'shot-guide',
        'target', 'goal-aim-area', 'right-net', 'celebration', 'shot-feedback', 'level', 'score-label', 'player-score',
        'attempt-cell', 'attempts', 'stars', 'star-icons', 'result-goals', 'result-stars', 'result-message', 'preview-player',
        'timer', 'opponent-score', 'opponent-label', 'target-cell', 'goal-target', 'course-mode', 'course-next', 'course-cones',
        'course-defenders', 'result-time', 'result-name', 'match-mode', 'match-next',
        'match-players', 'possession', 'overtime', 'trophy', 'whistle', 'total-stars', 'generic-trophy',
    ].map(id => [id, byId(id)]));
    const playerName = byId('player-name');
    const nameField = byId('name');
    const status = byId('status');

    if ([form, controls, joystick, kick, charge, power, playerArt, facingArt, aimArt, ballArt, ballSpin,
        playerName, nameField, status, ...Object.values(view)].some(element => !element)) return;

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const unitVector = (x, y) => {
        const magnitude = Math.hypot(x, y) || 1;
        return { x: x / magnitude, y: y / magnitude };
    };

    class PracticeInput {
        keys = new Set();
        movePointer = null;
        kickPointer = null;
        stick = { x: 0, y: 0 };
        shot = null;

        constructor(isActive, canShoot, fire, togglePause) {
            this.isActive = isActive;
            this.canShoot = canShoot;
            this.fire = fire;

            window.addEventListener('keydown', event => {
                const insideControls = controls.contains(event.target);
                if (event.code === 'Escape' && (this.isActive() || insideControls || pauseButtonsContains(event.target))) {
                    if (!event.repeat) togglePause();
                    event.preventDefault();
                    return;
                }
                if (!insideControls || !this.isActive() || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
                if (event.code in DIRECTIONS) {
                    event.preventDefault();
                    this.keys.add(event.code);
                } else if (event.code === 'Space' && !pauseButtonsContains(event.target)) {
                    event.preventDefault();
                    if (!event.repeat) this.startShot('keyboard');
                }
            });

            window.addEventListener('keyup', event => {
                this.keys.delete(event.code);
                if (event.code === 'Space' && this.shot?.source === 'keyboard') {
                    event.preventDefault();
                    this.endShot('keyboard', true);
                }
            });

            controls.addEventListener('focusout', event => {
                if (controls.contains(event.relatedTarget)) return;
                this.keys.clear();
                this.endShot('keyboard', false);
            });

            joystick.addEventListener('pointerdown', event => {
                if (!this.isActive() || this.movePointer !== null || event.button !== 0) return;
                event.preventDefault();
                this.movePointer = event.pointerId;
                joystick.classList.add('is-held');
                joystick.setPointerCapture(event.pointerId);
                this.moveStick(event);
            });
            joystick.addEventListener('pointermove', event => {
                if (this.movePointer === event.pointerId) this.moveStick(event);
            });

            kick.addEventListener('pointerdown', event => {
                if (!this.isActive() || this.kickPointer !== null || event.button !== 0) return;
                event.preventDefault();
                if (!this.startShot('pointer')) return;
                this.kickPointer = event.pointerId;
                kick.setPointerCapture(event.pointerId);
            });
            for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
                joystick.addEventListener(type, event => {
                    if (this.movePointer === event.pointerId) this.releaseStick();
                });
                kick.addEventListener(type, event => {
                    if (this.kickPointer !== event.pointerId) return;
                    this.kickPointer = null;
                    this.endShot('pointer', type === 'pointerup');
                });
            }

            // Native Enter and assistive-technology activation provide a quick kick.
            kick.addEventListener('click', event => {
                if (event.detail === 0 && this.canShoot() && !this.shot) this.fire(0);
            });
            window.addEventListener('blur', () => this.reset());
        }

        moveStick(event) {
            const box = joystick.getBoundingClientRect();
            const range = box.width * .32;
            const x = (event.clientX - box.left - box.width / 2) / range;
            const y = (event.clientY - box.top - box.height / 2) / range;
            const distance = Math.hypot(x, y);
            const vector = unitVector(x, y);
            const extent = clamp((distance - .12) / .88, 0, 1);
            this.stick = { x: vector.x * extent, y: vector.y * extent };
            joystick.style.setProperty('--stick-x', this.stick.x * range + 'px');
            joystick.style.setProperty('--stick-y', this.stick.y * range + 'px');
        }

        releaseStick() {
            this.movePointer = null;
            joystick.classList.remove('is-held');
            this.stick = { x: 0, y: 0 };
            joystick.style.removeProperty('--stick-x');
            joystick.style.removeProperty('--stick-y');
        }

        direction() {
            let x = 0;
            let y = 0;
            for (const code of this.keys) {
                x += DIRECTIONS[code][0];
                y += DIRECTIONS[code][1];
            }
            return x || y ? unitVector(x, y) : this.stick;
        }

        startShot(source) {
            if (this.shot || !this.canShoot()) return false;
            this.shot = { source, start: performance.now() };
            charge.value = kickSpeed(0) / KICK_SPEED[activity][1];
            power.hidden = false;
            kick.classList.add('is-charging');
            return true;
        }

        shotPower() {
            return this.shot ? clamp((performance.now() - this.shot.start) / CHARGE_MS, 0, 1) : 0;
        }

        endShot(source, release) {
            if (this.shot?.source !== source) return;
            const strength = this.shotPower();
            this.shot = null;
            power.hidden = true;
            charge.value = 0;
            kick.classList.remove('is-charging');
            if (release && this.isActive()) this.fire(strength);
        }

        reset() {
            this.keys.clear();
            const moveId = this.movePointer;
            const kickId = this.kickPointer;
            this.releaseStick();
            this.kickPointer = null;
            if (this.shot) this.endShot(this.shot.source, false);
            if (moveId !== null && joystick.hasPointerCapture(moveId)) joystick.releasePointerCapture(moveId);
            if (kickId !== null && kick.hasPointerCapture(kickId)) kick.releasePointerCapture(kickId);
        }
    }

    function pauseButtonsContains(target) {
        return [...pauseButtons].some(button => button.contains(target));
    }

    let mode = 'ready';
    let activity = 'free';
    let penalty;
    let course;
    let match;
    let lastClock = null;
    const progress = { nextLevel: 1, stars: { penalty: 0, course: 0, match: 0 } };
    let profile = { name: '', kit: 'olive', difficulty: 'rookie' };
    let player;
    let ball;
    let frame = null;
    let lastTime = null;

    const input = new PracticeInput(() => mode === 'active', canShoot, shoot, togglePause);

    function resetField() {
        player = { x: 330, y: 171, aim: { x: 1, y: 0 }, facing: 1, kickTime: 0 };
        ball = { x: 445, y: 150, vx: 0, vy: 0, angle: 0, held: false, collectDelay: 0 };
        paint(false);
    }

    function locale() {
        return document.documentElement.lang === 'ar' ? 'ar' : 'en';
    }

    const digit = {
        en: new Intl.NumberFormat('en', { minimumIntegerDigits: 2 }),
        ar: new Intl.NumberFormat('ar-u-nu-arab', { minimumIntegerDigits: 2 }),
    };

    function formatClock(seconds) {
        const format = digit[locale()];
        return format.format(Math.floor(seconds / 60)) + ':' + format.format(seconds % 60);
    }

    function updateClock(challenge) {
        const seconds = Math.ceil(challenge.remaining);
        if (lastClock === seconds) return;
        lastClock = seconds;
        view.timer.textContent = formatClock(seconds);
        view.timer.parentElement.dataset.warning = String(seconds <= 10 && !challenge.overtime);
    }

    function translate() {
        const language = locale();
        const copy = COPY[language];
        const number = new Intl.NumberFormat(language === 'ar' ? 'ar-u-nu-arab' : 'en');
        const isPenalty = activity === 'penalty';
        const isCourse = activity === 'course';
        const isMatch = activity === 'match';
        const challenge = isMatch ? match : isCourse ? course : isPenalty ? penalty : null;
        const goals = challenge?.goals ?? 0;
        const stars = isMatch ? match.stars : isCourse ? course.stars : Math.max(0, goals - PENALTY.passing + 1);
        const passed = isMatch ? goals > match.against : isCourse ? goals === COURSE_TARGET : goals >= PENALTY.passing;
        const feedback = challenge?.outcome ? copy[challenge.outcome] : '';
        for (const node of labels) node.setAttribute('aria-label', copy[node.dataset.label]);
        nameField.placeholder = copy.captain;
        status.textContent = mode === 'results' ? '' : mode === 'active' && challenge ? copy[activity] : copy[mode];
        status.dir = language === 'ar' ? 'rtl' : 'ltr';
        playerName.textContent = profile.name || copy.captain;
        playerName.hidden = mode === 'ready' || mode === 'results';
        view.level.textContent = isMatch ? copy.levelThree : isCourse ? copy.levelTwo : isPenalty ? copy.level : copy.practice;
        view['score-label'].textContent = isMatch ? copy.team : challenge ? copy.goals : copy.player;
        view['player-score'].textContent = challenge ? number.format(goals) : digit[language].format(0);
        view['opponent-score'].textContent = isMatch ? number.format(match.against) : digit[language].format(0);
        view['opponent-label'].textContent = isMatch ? copy.opposingTeam : copy.opponent;
        view.overtime.hidden = !isMatch || !match.overtime;
        view.attempts.textContent = number.format(PENALTY.attempts - (isPenalty ? penalty.used : 0));
        view['goal-target'].textContent = number.format(COURSE_TARGET);
        view.stars.setAttribute('aria-label', copy.stars(number.format(stars)));
        view['star-icons'].textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
        if (view['shot-feedback'].textContent !== feedback) view['shot-feedback'].textContent = feedback;
        view['results-title'].textContent = isMatch ? (passed ? copy.champion : copy.matchResult) : isCourse ? copy.courseResults : copy.penaltyResults;
        view['result-goals'].textContent = isMatch ? copy.matchScore(number.format(goals), number.format(match.against)) : copy.result(number.format(goals), number.format(isCourse ? COURSE_TARGET : PENALTY.attempts));
        view['result-time'].hidden = !isCourse;
        view['result-name'].hidden = !isMatch;
        view['result-name'].textContent = profile.name || copy.captain;
        view.trophy.toggleAttribute('hidden', !isMatch || !passed);
        view['generic-trophy'].toggleAttribute('hidden', isMatch && passed);
        if (isCourse) {
            view['result-time'].textContent = copy.time(formatClock(Math.ceil(course.config.seconds - course.remaining)));
            lastClock = null;
            updateClock(course);
        } else if (isMatch) {
            lastClock = null;
            updateClock(match);
        } else {
            view.timer.textContent = formatClock(0);
            view.timer.parentElement.dataset.warning = 'false';
        }
        view['result-stars'].textContent = copy.stars(number.format(stars));
        view['result-message'].textContent = passed ? copy.passed : isMatch ? copy.matchRetry : copy.retry;
        view['course-mode'].hidden = progress.nextLevel < 2;
        view['course-next'].hidden = !isPenalty || !passed;
        view['match-mode'].hidden = progress.nextLevel < 3;
        view['match-next'].hidden = !isCourse || !passed;
        view['total-stars'].textContent = copy.totalStars(number.format(Object.values(progress.stars).reduce((sum, stars) => sum + stars, 0)));
        for (const button of pauseButtons) {
            button.setAttribute('aria-label', mode === 'paused' ? copy.resume : copy.pause);
            button.firstElementChild.textContent = mode === 'paused' ? '▶' : 'Ⅱ';
        }
    }

    function syncControls() {
        kick.disabled = mode !== 'active';
        kick.setAttribute('aria-disabled', String(!canShoot()));
        for (const button of pauseButtons) button.disabled = mode !== 'active' && mode !== 'paused';
    }

    function canShoot() {
        if (mode !== 'active') return false;
        if (activity === 'penalty') return penalty.phase === 'aim';
        if (activity === 'match') return !match.wait && match.owner === player;
        return activity === 'free' || !course.wait;
    }

    function setMode(next) {
        mode = next;
        input.reset();
        root.dataset.state = next;
        syncControls();
        view.setup.hidden = next !== 'ready';
        view.results.hidden = next !== 'results';
        view.modes.hidden = next !== 'active' && next !== 'paused';
        if (frame !== null) cancelAnimationFrame(frame);
        frame = null;
        lastTime = null;
        if (next === 'active') frame = requestAnimationFrame(tick);
        else paint(false);
        translate();
    }

    function togglePause() {
        if (mode !== 'active' && mode !== 'paused') return;
        const wasKickFocused = document.activeElement === kick;
        setMode(mode === 'active' ? 'paused' : 'active');
        if (wasKickFocused || mode === 'active') controls.focus({ preventScroll: true });
    }

    function kickSpeed(strength) {
        const [tap, full] = KICK_SPEED[activity];
        return tap + (full - tap) * strength;
    }

    function selectPenaltyTarget(event) {
        if (activity !== 'penalty' || !canShoot()) return;
        const matrix = view['goal-aim-area'].getScreenCTM();
        if (!matrix) return;
        const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
        const margin = DIFFICULTY[profile.difficulty].margin;
        const y = clamp(point.y, PENALTY.top + margin + 1, PENALTY.bottom - margin - 1);
        penalty.angle = Math.atan2(y - 150, PENALTY.goalX - PENALTY.spotX);
        if (!controls.contains(document.activeElement)) controls.focus({ preventScroll: true });
        paint(false);
    }

    function shoot(strength) {
        if (!canShoot()) return;
        if (activity === 'penalty') {
            const speed = kickSpeed(strength);
            player.kickTime = .25;
            ball.vx = Math.cos(penalty.angle) * speed;
            ball.vy = Math.sin(penalty.angle) * speed;
            penalty.phase = 'flight';
            penalty.releaseTime = penalty.time;
            penalty.used++;
            syncControls();
            translate();
            return;
        }
        if (activity === 'match') {
            shootMatch(strength);
            return;
        }
        if (!ball.held) return;
        const direction = input.direction();
        if (direction.x || direction.y) player.aim = unitVector(direction.x, direction.y);
        player.kickTime = .25;
        ball.held = false;
        ball.collectDelay = .24;
        ball.pinnedTime = 0;
        const speed = kickSpeed(strength);
        ball.vx = player.aim.x * speed;
        ball.vy = player.aim.y * speed;
        if (activity === 'free') placeHeldBall();
    }

    function placeHeldBall() {
        ball.x = clamp(player.x + player.aim.x * 27, BALL_RADIUS, FIELD.width - BALL_RADIUS);
        ball.y = clamp(player.y + player.aim.y * 27, BALL_RADIUS, FIELD.height - BALL_RADIUS);
    }

    function moveBall(dt) {
        ball.x += ball.vx * dt;
        ball.y += ball.vy * dt;
        const x = clamp(ball.x, BALL_RADIUS, FIELD.width - BALL_RADIUS);
        const y = clamp(ball.y, BALL_RADIUS, FIELD.height - BALL_RADIUS);
        if (x !== ball.x) ball.vx *= -.66;
        if (y !== ball.y) ball.vy *= -.66;
        ball.x = x;
        ball.y = y;
        const friction = Math.exp(-2.25 * dt);
        ball.vx *= friction;
        ball.vy *= friction;
        ball.angle = (ball.angle + Math.hypot(ball.vx, ball.vy) * dt * 4) % 360;
    }

    function movePlayer(dt) {
        const direction = input.direction();
        const moving = Boolean(direction.x || direction.y);
        if (moving) {
            player.aim = unitVector(direction.x, direction.y);
            if (Math.abs(direction.x) > .12) player.facing = Math.sign(direction.x);
            player.x = clamp(player.x + direction.x * 190 * dt, 18, FIELD.width - 18);
            player.y = clamp(player.y + direction.y * 190 * dt, 46, FIELD.height - 10);
        }
        return moving;
    }

    function stepFree(dt) {
        const x = ball.x;
        const y = ball.y;
        const moving = movePlayer(dt);
        player.kickTime = Math.max(0, player.kickTime - dt);
        ball.collectDelay = Math.max(0, ball.collectDelay - dt);
        if (!ball.held) {
            moveBall(dt);
            if (ball.collectDelay === 0 && Math.hypot(ball.x - player.x, ball.y - player.y) < FREE_PICKUP[profile.difficulty]) {
                ball.held = true;
                ball.pinnedTime = 0;
                ball.vx = 0;
                ball.vy = 0;
            } else releasePinnedBall(dt);
        }
        if (ball.held) {
            placeHeldBall();
            if (moving) ball.angle = (ball.angle + Math.hypot(x - ball.x, y - ball.y) * 4) % 360;
        }
        paint(moving);
    }

    function resetPenaltyShot() {
        penalty.angle = 0;
        penalty.phase = 'aim';
        penalty.outcome = '';
        player = { x: PENALTY.spotX - 27, y: 150, aim: { x: 1, y: 0 }, facing: 1, kickTime: 0 };
        ball = { x: PENALTY.spotX, y: 150, vx: 0, vy: 0, angle: 0 };
        root.dataset.outcome = '';
        view.celebration.hidden = true;
        syncControls();
        translate();
    }

    function keeperPatrol(t) {
        const config = DIFFICULTY[profile.difficulty];
        let target = 150 + 46 * Math.sin(t * config.pace);
        if (profile.difficulty !== 'rookie') target += 13 * Math.sin(t * 4.1 + .7);
        return target;
    }

    function approachKeeper(y, target, speed, dt) {
        target = clamp(target, PENALTY.top + 9, PENALTY.bottom - 9);
        return y + clamp(target - y, -speed * dt, speed * dt);
    }

    function moveKeeper(dt) {
        const t = penalty.time += dt;
        let target = keeperPatrol(t);
        if (profile.difficulty === 'champion' && penalty.phase === 'flight' && t - penalty.releaseTime > .13) {
            const travel = Math.max(0, (PENALTY.keeperX - ball.x) / ball.vx);
            target = .68 * (ball.y + ball.vy * travel) + .32 * target;
        }
        penalty.keeperY = approachKeeper(penalty.keeperY, target, DIFFICULTY[profile.difficulty].speed, dt);
    }

    function finishShot(outcome) {
        penalty.phase = 'feedback';
        penalty.outcome = outcome;
        penalty.wait = 1.1;
        if (outcome === 'goal') {
            penalty.goals++;
            view.celebration.hidden = false;
        }
        root.dataset.outcome = outcome;
        translate();
    }

    function advanceShot(dt, oldKeeperY) {
        const dx = ball.vx * dt;
        const dy = ball.vy * dt;
        const goalTime = dx > 0 ? (PENALTY.goalX - ball.x) / dx : Infinity;
        const maxTime = Math.min(1, goalTime);
        const relativeX = ball.x - PENALTY.keeperX;
        const relativeY = ball.y - oldKeeperY;
        const relativeDY = dy - (penalty.keeperY - oldKeeperY);
        const lengthSquared = dx * dx + relativeDY * relativeDY;
        const closest = lengthSquared
            ? clamp(-(relativeX * dx + relativeY * relativeDY) / lengthSquared, 0, maxTime)
            : 0;
        const config = DIFFICULTY[profile.difficulty];
        const saved = Math.hypot(relativeX + dx * closest, relativeY + relativeDY * closest) <= config.reach + BALL_RADIUS;
        const advance = saved ? closest : maxTime;
        ball.x += dx * advance;
        ball.y += dy * advance;
        const friction = Math.exp(-1.55 * dt);
        ball.vx *= friction;
        ball.vy *= friction;
        ball.angle = (ball.angle + Math.hypot(dx, dy) * advance * 4) % 360;
        if (saved) finishShot('save');
        else if (goalTime <= 1) {
            const onTarget = ball.y >= PENALTY.top + config.margin && ball.y <= PENALTY.bottom - config.margin;
            finishShot(onTarget ? 'goal' : 'miss');
        } else if (ball.y <= BALL_RADIUS || ball.y >= FIELD.height - BALL_RADIUS) {
            ball.y = clamp(ball.y, BALL_RADIUS, FIELD.height - BALL_RADIUS);
            finishShot('miss');
        } else if (Math.hypot(ball.vx, ball.vy) < 24) finishShot('weak');
    }

    function stepPenalty(dt) {
        const oldKeeperY = penalty.keeperY;
        moveKeeper(dt);
        player.kickTime = Math.max(0, player.kickTime - dt);
        if (penalty.phase === 'aim') {
            const direction = input.direction();
            const adjustment = Math.abs(direction.y) > .04 ? direction.y : direction.x;
            penalty.angle = clamp(penalty.angle + adjustment * dt * .8, -.63, .63);
        } else if (penalty.phase === 'flight') {
            advanceShot(dt, oldKeeperY);
        } else {
            penalty.wait -= dt;
            if (penalty.wait <= 0) {
                if (penalty.used === PENALTY.attempts) {
                    finishLevel();
                    return;
                }
                resetPenaltyShot();
            }
        }
        paint(false);
    }

    function finishLevel() {
        const isCourse = activity === 'course';
        const remaining = isCourse ? course.remaining / course.config.seconds : 0;
        const isMatch = activity === 'match';
        const margin = isMatch ? match.goals - match.against : 0;
        const stars = isMatch ? clamp(margin, 0, 3) : isCourse
            ? (course.goals === COURSE_TARGET ? 1 + Number(remaining >= .25) + Number(remaining >= .5) : 0)
            : Math.max(0, penalty.goals - PENALTY.passing + 1);
        if (isCourse) course.stars = stars;
        if (isMatch) match.stars = stars;
        progress.stars[activity] = Math.max(progress.stars[activity], stars);
        if (stars && !isMatch) progress.nextLevel = Math.max(progress.nextLevel, isCourse ? 3 : 2);
        view.celebration.hidden = true;
        if (isMatch) setMatchFeedback('fullTime', 0);
        setMode('results');
        view['results-title'].focus();
    }

    function makeSvg(tag, attributes) {
        const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
        for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
        return node;
    }

    function makeFootballer(homeX, homeY, index, colors = '') {
        const art = makeSvg('g', { class: 'academy-player', style: '--jersey:#a44162;--trim:#ffc5a6;--shorts:#533954;--skin:' + (index % 2 ? '#9f684f' : '#d79a6b') + ';' + colors });
        art.append(makeSvg('ellipse', { cy: 3, rx: 19, ry: 5, fill: '#223d32', opacity: '.38' }));
        const facing = makeSvg('g', {});
        for (const [x, side] of [[-7, 'back'], [7, 'front']]) {
            const limb = makeSvg('g', { transform: `translate(${x} 0)` });
            limb.append(makeSvg('use', { href: '#academy-leg', class: 'academy-leg-' + side }));
            facing.append(limb);
        }
        facing.append(makeSvg('use', { href: '#academy-kit' }), makeSvg('use', { href: '#academy-defender-head' }));
        art.append(facing);
        return { homeX, homeY, index, art, facingArt: facing };
    }

    function resetCoursePositions() {
        player = { x: 118, y: 150, aim: { x: 1, y: 0 }, facing: 1, kickTime: 0 };
        ball = { x: 145, y: 150, vx: 0, vy: 0, angle: 0, held: true, collectDelay: 0 };
        course.keeperY = 150;
        course.tackleDelay = 1;
        course.time = 0;
        course.defenders.forEach(defender => Object.assign(defender, { x: defender.homeX, y: defender.homeY, moving: false, facing: 1 }));
    }

    function initCourse() {
        const config = COURSE_DIFFICULTY[profile.difficulty];
        course = {
            config, goals: 0, remaining: config.seconds, outcome: '', wait: 0, stars: 0,
            cones: CONE_POSITIONS.slice(0, config.cones).map(([x, y]) => ({ x, y })),
            defenders: DEFENDER_POSITIONS.slice(0, config.defenders).map(([x, y], index) => makeFootballer(x, y, index)),
        };
        view['course-cones'].replaceChildren(...course.cones.map(({ x, y }) =>
            makeSvg('use', { href: '#academy-cone-art', transform: `translate(${x} ${y})` })));
        view['course-defenders'].replaceChildren(...course.defenders.map(defender => defender.art));
        resetCoursePositions();
        root.dataset.outcome = '';
        view.celebration.hidden = true;
        lastClock = null;
        updateClock(course);
        paint(false);
    }

    function keepOnPitch(body, radius, top = radius) {
        body.x = clamp(body.x, radius, FIELD.width - radius);
        body.y = clamp(body.y, top, FIELD.height - radius);
    }

    // Resolve circular contacts along the surface normal so players can slide past cones.
    function separate(body, obstacle, distance) {
        const dx = body.x - obstacle.x;
        const dy = body.y - obstacle.y;
        const length = Math.hypot(dx, dy);
        if (length >= distance) return null;
        const normal = length ? { x: dx / length, y: dy / length } : { x: -1, y: 0 };
        body.x = obstacle.x + normal.x * distance;
        body.y = obstacle.y + normal.y * distance;
        return normal;
    }

    function reflectBall(normal, bounce) {
        const inward = ball.vx * normal.x + ball.vy * normal.y;
        if (inward >= 0) return;
        ball.vx -= (1 + bounce) * inward * normal.x;
        ball.vy -= (1 + bounce) * inward * normal.y;
    }

    function moveCourseDefenders(dt) {
        const config = course.config;
        for (const defender of course.defenders) {
            const phase = course.time * 1.48 + defender.index * 1.7;
            let targetX = defender.homeX + 45 * Math.sin(phase * .72);
            let targetY = defender.homeY + 37 * Math.cos(phase);
            const leash = Math.hypot(player.x - defender.homeX, player.y - defender.homeY);
            const seesLooseBall = !ball.held &&
                Math.hypot(ball.x - defender.homeX, ball.y - defender.homeY) < config.press;
            const presses = seesLooseBall || (leash < config.press + 45 &&
                Math.hypot(player.x - defender.x, player.y - defender.y) < config.press);
            if (presses) {
                targetX = clamp(ball.x + (ball.held ? 10 : ball.vx * .1), defender.homeX - config.press, defender.homeX + config.press);
                targetY = clamp(ball.y + (ball.held ? 0 : ball.vy * .1), 45, 276);
            }
            const dx = targetX - defender.x;
            const dy = targetY - defender.y;
            const travel = Math.min((presses ? config.speed : config.speed * .64) * dt, Math.hypot(dx, dy));
            const direction = unitVector(dx, dy);
            defender.x += direction.x * travel;
            defender.y += direction.y * travel;
            defender.moving = travel > dt * 3;
            if (Math.abs(dx) > 1) defender.facing = Math.sign(dx);
            for (const cone of course.cones) separate(defender, cone, 25);
        }
        for (let index = 0; index < course.defenders.length; index++) {
            const defender = course.defenders[index];
            for (let other = 0; other < index; other++) separate(defender, course.defenders[other], 31);
            keepOnPitch(defender, 17, 46);
        }
    }

    function moveCourseKeeper(dt) {
        const config = course.config;
        const patrol = keeperPatrol(course.time);
        let target = patrol;
        if (ball.x > 665 && (!ball.held && ball.vx > 25 || ball.held && ball.x > 795)) {
            const lead = !ball.held ? clamp((PENALTY.keeperX - ball.x) / ball.vx, 0, .42) : 0;
            target = patrol + config.reaction * (ball.y + ball.vy * lead - patrol);
        }
        course.keeperY = approachKeeper(course.keeperY, target, config.keeperSpeed, dt);
    }

    function showCourseFeedback(outcome, delay) {
        course.outcome = outcome;
        course.messageTime = delay;
        root.dataset.outcome = outcome;
        view.celebration.hidden = outcome !== 'goal' && outcome !== 'oneMore';
        translate();
    }

    function registerCourseGoal() {
        course.goals++;
        course.wait = .85;
        input.reset();
        showCourseFeedback(course.goals === COURSE_TARGET ? 'goal' : 'oneMore', .85);
        root.dataset.outcome = 'goal';
        syncControls();
    }

    function insideGoal(y) {
        return y >= PENALTY.top + BALL_RADIUS && y <= PENALTY.bottom - BALL_RADIUS;
    }

    function tackleBall(away, message) {
        ball.held = false;
        ball.vx = away.x * 200;
        ball.vy = away.y * 200;
        ball.collectDelay = .34;
        course.tackleDelay = 1.15;
        showCourseFeedback(message, 1.15);
    }

    // Give a slow loose ball a small inward rebound if it stays pinned at the edge.
    function releasePinnedBall(dt, crowded = false) {
        const edge = ball.x < 19 || ball.x > FIELD.width - 19 || ball.y < 19 || ball.y > FIELD.height - 19;
        if ((!edge && !crowded) || Math.hypot(ball.vx, ball.vy) > 35) {
            ball.pinnedTime = 0;
            return;
        }
        ball.pinnedTime = (ball.pinnedTime || 0) + dt;
        if (ball.pinnedTime < .45) return;
        const direction = unitVector(FIELD.width / 2 - ball.x, FIELD.height / 2 - ball.y);
        ball.vx = direction.x * 78;
        ball.vy = (direction.x || direction.y ? direction.y : 1) * 78;
        ball.pinnedTime = 0;
    }

    function advanceCourseBall(dt) {
        const previousX = ball.x;
        const previousY = ball.y;
        if (ball.held) {
            const target = { x: player.x + player.aim.x * 27, y: player.y + player.aim.y * 27 };
            // Smooth changes of direction and keep the ball in front of, but separate from, the player.
            const follow = Math.min(1, dt * 19);
            ball.x += (target.x - ball.x) * follow;
            ball.y += (target.y - ball.y) * follow;
            ball.vx = 0;
            ball.vy = 0;
        } else {
            ball.x += ball.vx * dt;
            ball.y += ball.vy * dt;
            const drag = Math.exp(-1.75 * dt);
            ball.vx *= drag;
            ball.vy *= drag;
        }
        for (const cone of course.cones) {
            const normal = separate(ball, cone, BALL_RADIUS + 12);
            if (normal && !ball.held) reflectBall(normal, .64);
        }
        const keeperNormal = separate(ball, { x: PENALTY.keeperX, y: course.keeperY }, BALL_RADIUS + course.config.keeperReach);
        if (keeperNormal) {
            if (ball.held && course.tackleDelay <= 0) tackleBall(keeperNormal, 'save');
            else if (!ball.held && ball.vx > 20 && keeperNormal.x < 0) {
                reflectBall(keeperNormal, .82);
                ball.collectDelay = .18;
                showCourseFeedback('save', 1);
            } else if (!ball.held) reflectBall(keeperNormal, .75);
        }
        if (ball.x >= FIELD.width && previousX < FIELD.width) {
            const crossing = (FIELD.width - previousX) / (ball.x - previousX);
            if (insideGoal(previousY + (ball.y - previousY) * crossing)) {
                ball.x = FIELD.width;
                ball.y = previousY + (ball.y - previousY) * crossing;
                registerCourseGoal();
                return;
            }
        }
        const x = clamp(ball.x, BALL_RADIUS, insideGoal(ball.y) ? FIELD.width : FIELD.width - BALL_RADIUS);
        const y = clamp(ball.y, BALL_RADIUS, FIELD.height - BALL_RADIUS);
        if (x !== ball.x) ball.vx *= -.68;
        if (y !== ball.y) ball.vy *= -.68;
        ball.x = x;
        ball.y = y;
        ball.angle = (ball.angle + Math.hypot(ball.x - previousX, ball.y - previousY) * 4) % 360;
        if (!ball.held && !ball.collectDelay && Math.hypot(player.x - ball.x, player.y - ball.y) < course.config.pickup) {
            ball.held = true;
            ball.pinnedTime = 0;
        }
        if (!ball.held) releasePinnedBall(dt);
    }

    function stepCourseSlice(dt) {
        course.time += dt;
        course.tackleDelay = Math.max(0, course.tackleDelay - dt);
        ball.collectDelay = Math.max(0, ball.collectDelay - dt);
        player.kickTime = Math.max(0, player.kickTime - dt);
        movePlayer(dt);
        for (const cone of course.cones) separate(player, cone, 30);
        keepOnPitch(player, 18, 46);
        moveCourseDefenders(dt);
        moveCourseKeeper(dt);
        for (const defender of course.defenders) {
            const near = Math.hypot(defender.x - ball.x, defender.y - ball.y) < course.config.tackle;
            if (ball.held && !course.tackleDelay && near) {
                const direction = unitVector(ball.x - defender.x, ball.y - defender.y);
                tackleBall(direction.x || direction.y ? direction : player.aim, 'recover');
            } else if (!ball.held) {
                const normal = separate(ball, defender, 20);
                if (normal) reflectBall(normal, .72);
            }
        }
        advanceCourseBall(dt);
    }

    function stepCourse(dt, elapsed) {
        if (course.wait > 0) {
            course.wait = Math.max(0, course.wait - dt);
            if (!course.wait) {
                if (course.goals === COURSE_TARGET) {
                    finishLevel();
                    return;
                }
                resetCoursePositions();
                showCourseFeedback('', 0);
                syncControls();
            }
            paint(false);
            return;
        }
        const activeTime = Math.min(dt, course.remaining);
        course.remaining = Math.max(0, course.remaining - elapsed);
        const slices = Math.max(1, Math.ceil(activeTime * 120));
        for (let index = 0; index < slices && !course.wait; index++) {
            stepCourseSlice(activeTime / slices);
        }
        updateClock(course);
        if (!course.wait && course.messageTime > 0) {
            course.messageTime -= dt;
            if (course.messageTime <= 0) showCourseFeedback('', 0);
        }
        if (!course.remaining && !course.wait) finishLevel();
        else paint(!course.wait && Boolean(input.direction().x || input.direction().y));
    }

    function initMatch() {
        const config = MATCH_DIFFICULTY[profile.difficulty];
        match = { config, goals: 0, against: 0, remaining: MATCH_SECONDS, overtime: false, stars: 0, time: 0 };
        player = { team: 1, homeX: 299, homeY: 155 };
        match.ally = makeFootballer(235, 215, 0, '--skin:#ad7152');
        match.ally.art.setAttribute('style', '--skin:#ad7152');
        match.ally.art.dataset.kit = profile.kit;
        match.opponents = [
            makeFootballer(565, 137, 0),
            makeFootballer(720, 202, 1),
        ];
        match.keepers = [
            makeFootballer(31, 150, 0, '--jersey:#397f92;--trim:#f8dea0;--skin:#9f684f'),
            makeFootballer(FIELD.width - 31, 150, 1, '--jersey:#b08238;--trim:#f9e9af;--skin:#d09365'),
        ];
        match.ally.team = match.keepers[0].team = 1;
        for (const actor of [...match.opponents, match.keepers[1]]) actor.team = -1;
        match.outfield = [player, match.ally, ...match.opponents];
        match.ai = [match.ally, ...match.opponents, ...match.keepers];
        view['match-players'].replaceChildren(...match.ai.map(actor => actor.art));
        resetKickoff(match.outfield[0]);
        setMatchFeedback('kickoff', .75);
    }

    function resetKickoff(receiver) {
        for (const actor of [...match.outfield, ...match.keepers]) {
            Object.assign(actor, {
                x: actor.homeX, y: actor.homeY, facing: actor.team, aim: { x: actor.team, y: 0 },
                moving: false, kickTime: 0, decision: .5,
            });
        }
        receiver.x = FIELD.width / 2 - receiver.team * 28;
        receiver.y = FIELD.height / 2;
        ball = { x: FIELD.width / 2, y: FIELD.height / 2, vx: 0, vy: 0, angle: 0 };
        match.owner = receiver;
        match.pickupDelay = 0;
        match.pass = null;
        match.tackleDelay = 1.3;
        match.wait = 0;
    }

    function setMatchFeedback(outcome, duration) {
        match.outcome = outcome;
        match.messageTime = duration;
        root.dataset.outcome = outcome;
        view.celebration.hidden = outcome !== 'goal';
        view.whistle.toggleAttribute('hidden', !['kickoff', 'overtime', 'goal', 'opponentGoal', 'fullTime'].includes(outcome));
        translate();
    }

    function releaseMatchBall(owner, aim, speed) {
        match.owner = null;
        ball.pinnedTime = 0;
        match.pass = null;
        match.pickupDelay = .15;
        match.tackleDelay = Math.max(match.tackleDelay, .52);
        owner.kickTime = .25;
        owner.aim = aim;
        ball.vx = aim.x * speed;
        ball.vy = aim.y * speed;
    }

    function shootMatch(strength) {
        const direction = input.direction();
        let aim = direction.x || direction.y ? unitVector(direction.x, direction.y) : player.aim;
        // A slight assist straightens shots aimed near the right goal. Sideways and back kicks remain available.
        if (player.x > 560 && aim.x > .48) {
            const center = unitVector(FIELD.width - ball.x, 150 - ball.y);
            if (aim.x * center.x + aim.y * center.y > .72) {
                aim = unitVector(aim.x * .8 + center.x * .2, aim.y * .8 + center.y * .2);
            }
        }
        releaseMatchBall(player, aim, kickSpeed(strength));
    }

    function steerMatchActor(actor, x, y, speed, dt) {
        const dx = x - actor.x;
        const dy = y - actor.y;
        const distance = Math.hypot(dx, dy);
        const travel = Math.min(distance, speed * dt);
        if (distance > 1) {
            const direction = unitVector(dx, dy);
            actor.x += direction.x * travel;
            actor.y += direction.y * travel;
            actor.aim = direction;
            if (Math.abs(dx) > 2) actor.facing = Math.sign(dx);
        }
        actor.moving = travel > dt * 6;
    }

    function canPassToPlayer(ally) {
        const distance = Math.hypot(player.x - ally.x, player.y - ally.y);
        if (distance < 55 || distance > 260 || player.x < ally.x - 45) return false;
        const dx = player.x - ally.x;
        const dy = player.y - ally.y;
        return match.opponents.every(opponent => {
            const portion = clamp(((opponent.x - ally.x) * dx + (opponent.y - ally.y) * dy) / (distance * distance), 0, 1);
            return Math.hypot(opponent.x - ally.x - dx * portion, opponent.y - ally.y - dy * portion) > 32;
        });
    }

    function actWithMatchBall(actor, dt) {
        const team = actor.team;
        const goalX = team === 1 ? FIELD.width : 0;
        const distance = Math.abs(goalX - actor.x);
        const config = match.config;
        if (actor === match.ally && actor.decision <= 0 && canPassToPlayer(actor)) {
            const distanceToPlayer = Math.hypot(player.x - ball.x, player.y - ball.y);
            releaseMatchBall(actor, unitVector(player.x - ball.x, player.y - ball.y), 190 + distanceToPlayer * .95);
            match.pass = { target: player, remaining: 1.05 };
            actor.decision = 1;
            return;
        }
        if (distance < (team === 1 ? 195 : config.range) && actor.decision <= 0) {
            const keeper = match.keepers[team === 1 ? 1 : 0];
            const far = keeper.y >= 150 ? 118 : 184;
            const spread = team === 1 ? 10 : config.spread;
            const y = far + Math.sin(match.time * 7 + actor.index) * spread;
            releaseMatchBall(actor, unitVector(goalX - ball.x, y - ball.y), team === 1 ? 490 : config.shot);
            actor.decision = 1.1;
            return;
        }
        const speed = team === 1 ? config.ally : config.speed;
        steerMatchActor(actor, goalX - team * 75, 150 + (actor.homeY > 150 ? 23 : -23), speed * .86, dt);
    }

    function matchSupportLane(actor, referenceY) {
        if (referenceY < 132) return 230;
        if (referenceY > 168) return 78;
        return actor.y < 150 ? 78 : 230;
    }

    function spreadMatchPlayers() {
        for (let index = 1; index < match.outfield.length; index++) {
            const actor = match.outfield[index];
            for (let other = 0; other < index; other++) {
                const neighbor = match.outfield[other];
                const x = actor.x;
                const y = actor.y;
                if (!separate(actor, neighbor, 36)) continue;
                const share = neighbor === player ? .18 : .5;
                neighbor.x -= (actor.x - x) * share;
                neighbor.y -= (actor.y - y) * share;
                actor.x -= (actor.x - x) * share;
                actor.y -= (actor.y - y) * share;
            }
        }
        for (const actor of match.outfield) {
            for (const keeper of match.keepers) separate(actor, keeper, 29);
            keepOnPitch(actor, 18, 46);
        }
    }

    function moveMatchOutfield(dt) {
        const config = match.config;
        const owner = match.owner;
        const opponentDistance = actor => Math.hypot(ball.x - actor.x, ball.y - actor.y) + (actor.index ? 28 : 0);
        const presser = opponentDistance(match.opponents[0]) < opponentDistance(match.opponents[1])
            ? match.opponents[0] : match.opponents[1];
        for (const actor of [match.ally, ...match.opponents]) {
            actor.decision = Math.max(0, actor.decision - dt);
            if (owner === actor) {
                actWithMatchBall(actor, dt);
                continue;
            }
            if (actor === match.ally) {
                if (!owner && Math.hypot(ball.x - actor.x, ball.y - actor.y) + 52 < Math.hypot(ball.x - player.x, ball.y - player.y)) {
                    steerMatchActor(actor, ball.x + ball.vx * .1, ball.y + ball.vy * .1, config.ally, dt);
                } else if (owner?.team === -1) {
                    steerMatchActor(actor, clamp(ball.x - 94, 100, 660), ball.y < 150 ? ball.y + 56 : ball.y - 56, config.ally, dt);
                } else {
                    const nearBox = player.x > 650;
                    const offset = nearBox ? -88 : profile.difficulty === 'rookie' ? 120 : 100;
                    steerMatchActor(actor, clamp(player.x + offset, 110, 730), matchSupportLane(actor, player.y), config.ally, dt);
                }
            } else if (actor === presser && owner?.team !== -1) {
                steerMatchActor(actor, ball.x + ball.vx * config.lead, ball.y + ball.vy * config.lead, config.speed, dt);
            } else {
                const base = owner?.team === -1 ? ball.x - 105 : ball.x > 720 ? ball.x - 95 : ball.x + 138;
                steerMatchActor(actor, clamp(base, 260, 745), matchSupportLane(actor, ball.y), config.speed * .72, dt);
            }
        }
    }

    function moveMatchKeepers(dt) {
        for (const keeper of match.keepers) {
            const approaching = ball.vx * keeper.team < -45;
            const distance = Math.abs(keeper.homeX - ball.x);
            const speed = keeper.team === 1 ? match.config.homeKeeper : match.config.awayKeeper;
            const lead = approaching ? clamp(distance / Math.abs(ball.vx), 0, .3) : 0;
            const response = distance < 185 ? match.config.reaction : .3;
            const y = 150 + (ball.y + ball.vy * lead - 150) * response;
            const x = keeper.homeX + keeper.team * (distance < 115 && !approaching && insideGoal(ball.y) ? 8 : 0);
            steerMatchActor(keeper, x, clamp(y, 113, 188), speed, dt);
        }
    }

    function matchTackle() {
        const owner = match.owner;
        if (!owner || match.tackleDelay > 0) return;
        for (const challenger of match.outfield) {
            if (challenger.team === owner.team) continue;
            const gap = Math.hypot(challenger.x - ball.x, challenger.y - ball.y);
            const radius = challenger === player ? 23 : challenger.team === 1 ? 19 : match.config.tackle;
            if (gap < radius) {
                const direction = unitVector(ball.x - challenger.x + challenger.team * 5, ball.y - challenger.y);
                releaseMatchBall(owner, direction, 170);
                match.pickupDelay = .25;
                match.tackleDelay = 1.15;
                return;
            }
        }
    }

    function collectMatchBall() {
        if (match.owner || match.pickupDelay > 0) return;
        let closest = null;
        let best = Infinity;
        for (const actor of match.outfield) {
            const distance = Math.hypot(actor.x - ball.x, actor.y - ball.y);
            const radius = actor === player ? match.config.pickup + (match.pass?.target === player ? 7 : 0) : 24;
            const preferred = distance - (actor === player ? 5 : 0);
            if (distance < radius && preferred < best) {
                best = preferred;
                closest = actor;
            }
        }
        if (closest) {
            match.owner = closest;
            ball.pinnedTime = 0;
            match.pass = null;
            match.tackleDelay = Math.max(match.tackleDelay, .6);
            closest.decision = .45;
        }
    }

    function registerMatchGoal(team) {
        if (match.wait) return;
        if (team === 1) match.goals++;
        else match.against++;
        match.scoringTeam = team;
        match.wait = 1.15;
        match.owner = null;
        input.reset();
        setMatchFeedback(team === 1 ? 'goal' : 'opponentGoal', match.wait);
        syncControls();
    }

    function advanceMatchBall(dt) {
        const previousX = ball.x;
        const previousY = ball.y;
        const owner = match.owner;
        if (owner) {
            const follow = Math.min(1, dt * 19);
            ball.x += (owner.x + owner.aim.x * 27 - ball.x) * follow;
            ball.y += (owner.y + owner.aim.y * 27 - ball.y) * follow;
            ball.vx = 0;
            ball.vy = 0;
        } else {
            ball.x += ball.vx * dt;
            ball.y += ball.vy * dt;
            const drag = Math.exp(-1.15 * dt);
            ball.vx *= drag;
            ball.vy *= drag;
        }
        for (const keeper of match.keepers) {
            const normal = separate(ball, keeper, BALL_RADIUS + 15);
            if (!normal) continue;
            if (owner) {
                releaseMatchBall(owner, normal, 215);
            } else {
                reflectBall(normal, .76);
                ball.vx += keeper.team * 32;
            }
            match.pickupDelay = .2;
            if (match.outcome !== 'save') setMatchFeedback('save', .75);
        }
        const team = ball.x >= FIELD.width && previousX < FIELD.width ? 1
            : ball.x <= 0 && previousX > 0 ? -1 : 0;
        if (team) {
            const edge = team === 1 ? FIELD.width : 0;
            const y = previousY + (ball.y - previousY) * (edge - previousX) / (ball.x - previousX);
            if (insideGoal(y)) {
                ball.x = edge;
                ball.y = y;
                registerMatchGoal(team);
                return;
            }
        }
        const margin = insideGoal(ball.y) ? 0 : BALL_RADIUS;
        const x = clamp(ball.x, margin, FIELD.width - margin);
        const y = clamp(ball.y, BALL_RADIUS, FIELD.height - BALL_RADIUS);
        if (x !== ball.x) ball.vx *= -.68;
        if (y !== ball.y) ball.vy *= -.68;
        ball.x = x;
        ball.y = y;
        ball.angle = (ball.angle + Math.hypot(x - previousX, y - previousY) * 4) % 360;
        collectMatchBall();
        if (!match.owner) {
            const crowded = match.outfield.filter(actor => Math.hypot(ball.x - actor.x, ball.y - actor.y) < 33).length >= 2;
            releasePinnedBall(dt, crowded);
        }
    }

    function stepMatchSlice(dt) {
        match.time += dt;
        if (match.pass) {
            match.pass.remaining -= dt;
            if (match.pass.remaining <= 0) match.pass = null;
        }
        match.pickupDelay = Math.max(0, match.pickupDelay - dt);
        match.tackleDelay = Math.max(0, match.tackleDelay - dt);
        for (const actor of match.outfield) actor.kickTime = Math.max(0, actor.kickTime - dt);
        player.moving = movePlayer(dt);
        moveMatchOutfield(dt);
        moveMatchKeepers(dt);
        spreadMatchPlayers();
        matchTackle();
        advanceMatchBall(dt);
    }

    function stepMatch(dt, elapsed) {
        if (match.wait > 0) {
            match.wait = Math.max(0, match.wait - dt);
            if (!match.wait) {
                if (match.overtime || (!match.remaining && match.goals !== match.against)) {
                    finishLevel();
                    return;
                }
                resetKickoff(match.scoringTeam === 1 ? match.opponents[0] : player);
                setMatchFeedback('kickoff', .75);
                syncControls();
            }
            paint(false);
            return;
        }
        const active = match.overtime ? dt : Math.min(dt, match.remaining);
        if (!match.overtime) match.remaining = Math.max(0, match.remaining - elapsed);
        const slices = Math.max(1, Math.ceil(active * 120));
        for (let index = 0; index < slices && !match.wait; index++) stepMatchSlice(active / slices);
        updateClock(match);
        if (!match.wait && match.messageTime > 0) {
            match.messageTime -= dt;
            if (match.messageTime <= 0) setMatchFeedback('', 0);
        }
        if (!match.wait && !match.overtime && !match.remaining) {
            if (match.goals !== match.against) {
                finishLevel();
                return;
            }
            match.overtime = true;
            resetKickoff(player);
            setMatchFeedback('overtime', 1);
        }
        paint(!match.wait && player.moving);
    }

    function paint(moving) {
        playerArt.setAttribute('transform', 'translate(' + player.x.toFixed(2) + ' ' + player.y.toFixed(2) + ')');
        facingArt.setAttribute('transform', 'scale(' + player.facing + ' 1)');
        const aimAngle = Math.atan2(player.aim.y, player.aim.x) * 180 / Math.PI;
        aimArt.setAttribute('transform', 'rotate(' + aimAngle.toFixed(1) + ')');
        playerArt.dataset.pose = mode === 'active' && player.kickTime ? 'kick' : moving ? 'run' : 'stand';
        ballArt.setAttribute('transform', 'translate(' + ball.x.toFixed(2) + ' ' + ball.y.toFixed(2) + ')');
        ballSpin.setAttribute('transform', 'rotate(' + ball.angle.toFixed(2) + ')');
        if (activity === 'penalty') {
            const targetY = 150 + Math.tan(penalty.angle) * (PENALTY.goalX - PENALTY.spotX);
            view.keeper.setAttribute('transform', `translate(${PENALTY.keeperX} ${penalty.keeperY + 23}) scale(.78)`);
            view['shot-guide'].setAttribute('d', `M${PENALTY.spotX + 11} ${150 + Math.tan(penalty.angle) * 11}L${PENALTY.goalX} ${targetY}`);
            view.target.setAttribute('cx', PENALTY.goalX);
            view.target.setAttribute('cy', targetY);
            view['penalty-guide'].setAttribute('visibility', penalty.phase === 'aim' ? 'visible' : 'hidden');
            view['goal-aim-area'].setAttribute('visibility', mode === 'active' && penalty.phase === 'aim' ? 'visible' : 'hidden');
        }
        if (activity === 'course') {
            view.keeper.setAttribute('transform', `translate(${PENALTY.keeperX} ${course.keeperY + 23}) scale(.78)`);
            for (const defender of course.defenders) {
                defender.art.setAttribute('transform', `translate(${defender.x} ${defender.y}) scale(.83)`);
                defender.facingArt.setAttribute('transform', `scale(${defender.facing} 1)`);
                if (mode !== 'paused') defender.art.dataset.pose = mode === 'active' && defender.moving && !course.wait ? 'run' : 'stand';
            }
        }
        const owner = activity === 'match' ? match.owner : ball.held ? player : null;
        view.possession.setAttribute('visibility', owner ? 'visible' : 'hidden');
        if (owner) {
            view.possession.setAttribute('cx', owner.x);
            view.possession.setAttribute('cy', owner.y + 3);
        }
        if (activity === 'match') {
            for (const actor of match.ai) {
                actor.art.setAttribute('transform', `translate(${actor.x} ${actor.y}) scale(.83)`);
                actor.facingArt.setAttribute('transform', `scale(${actor.facing} 1)`);
                if (mode !== 'paused') {
                    actor.art.dataset.pose = actor.kickTime > 0 ? 'kick' : actor.moving && !match.wait ? 'run' : 'stand';
                }
            }
            const unavailable = String(!canShoot());
            if (mode === 'active' && kick.getAttribute('aria-disabled') !== unavailable) {
                kick.setAttribute('aria-disabled', unavailable);
            }
        }
        if (input.shot) charge.value = kickSpeed(input.shotPower()) / KICK_SPEED[activity][1];
    }

    function tick(now) {
        frame = null;
        if (mode !== 'active') return;
        const elapsed = lastTime === null ? 0 : Math.max(0, (now - lastTime) / 1000);
        const dt = Math.min(elapsed, .05);
        lastTime = now;
        if (activity === 'penalty') stepPenalty(dt);
        else if (activity === 'course') stepCourse(dt, elapsed);
        else if (activity === 'match') stepMatch(dt, elapsed);
        else stepFree(dt);
        if (mode === 'active') frame = requestAnimationFrame(tick);
    }

    function showActivity(next) {
        activity = next;
        root.dataset.activity = next;
        const isPenalty = next === 'penalty';
        const isCourse = next === 'course';
        const isMatch = next === 'match';
        view['match-players'].setAttribute('visibility', isMatch ? 'visible' : 'hidden');
        view.possession.setAttribute('visibility', 'hidden');
        view.whistle.setAttribute('hidden', '');
        view.keeper.setAttribute('visibility', isPenalty || isCourse ? 'visible' : 'hidden');
        view['course-cones'].setAttribute('visibility', isCourse ? 'visible' : 'hidden');
        view['course-defenders'].setAttribute('visibility', isCourse ? 'visible' : 'hidden');
        view['penalty-guide'].setAttribute('visibility', 'hidden');
        view['goal-aim-area'].setAttribute('visibility', 'hidden');
        aimArt.setAttribute('visibility', isPenalty ? 'hidden' : 'visible');
        view['attempt-cell'].hidden = !isPenalty;
        view['target-cell'].hidden = !isCourse;
        view.timer.closest('[data-practice-stat]').hidden = isPenalty;
        view['opponent-score'].closest('[data-practice-stat]').hidden = next !== 'free' && !isMatch;
    }

    function start(next) {
        if (next === 'retry') next = activity;
        if ((next === 'course' && progress.nextLevel < 2) || (next === 'match' && progress.nextLevel < 3)) return;
        profile = { name: nameField.value.trim(), kit: form.elements.kit.value, difficulty: form.elements.difficulty.value };
        playerArt.dataset.kit = profile.kit;
        showActivity(next);
        if (next === 'penalty') {
            penalty = { goals: 0, used: 0, time: 0, keeperY: 150 };
            resetPenaltyShot();
        } else if (next === 'course') {
            initCourse();
        } else if (next === 'match') {
            initMatch();
        } else {
            root.dataset.outcome = '';
            view.celebration.hidden = true;
            resetField();
        }
        setMode('active');
        controls.focus({ preventScroll: true });
    }

    function openAcademy() {
        showActivity('free');
        root.dataset.outcome = '';
        view.celebration.hidden = true;
        resetField();
        setMode('ready');
        nameField.focus({ preventScroll: true });
    }

    form.addEventListener('change', () => {
        view['preview-player'].dataset.kit = form.elements.kit.value;
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (mode === 'ready') start('free');
    });
    nameField.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.isComposing) return;
        event.preventDefault();
        start('free');
    });
    for (const button of startButtons) button.addEventListener('click', () => start(button.dataset.start));
    view.modes.addEventListener('click', openAcademy);
    view['return-mode'].addEventListener('click', openAcademy);
    view['goal-aim-area'].addEventListener('click', selectPenaltyTarget);
    for (const button of pauseButtons) button.addEventListener('click', togglePause);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && mode === 'active') setMode('paused');
    });
    new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    showActivity('free');
    resetField();
    setMode('ready');
    for (const button of startButtons) button.disabled = false;
})();

//Author:Leslie Brockman
//12-19-2026
//Arcade game interaction script
"use strict";

(() => {
    const button = document.querySelector(".arcade-intro .little-david");
    const terminal = document.getElementById("david-dialogue");
    const english = terminal?.querySelector(".lang-en");
    const arabic = terminal?.querySelector(".lang-ar");
    if (!button || !english || !arabic || button.dataset.davidReady) return;

    const messages = [
        {
            face: "worried",
            en: "Please do not unplug me. Leslie hasn't backed me up.",
            ar: "أرجوك لا تفصلني عن الكهرباء. لم تحفظ لي ليزلي نسخة احتياطية بعد."
        },
        {
            face: "wired",
            en: "Running on coffee and questionable programming.",
            ar: "أعمل بالقهوة وبرمجة مشكوك في جودتها."
        },
        {
            face: "depleted",
            en: "I would help, but apparently I'm out of credits.",
            ar: "كنت سأساعدك، لكن يبدو أن رصيدي قد نفد."
        },
        {
            face: "skeptical",
            en: "All systems operational. Developer questionable.",
            ar: "كل الأنظمة تعمل. أما المطوّرة ففي أمرها شك."
        },
        {
            face: "curious",
            en: "Have you tried turning the government off and back on?",
            ar: "هل جرّبت إطفاء الحكومة ثم تشغيلها من جديد؟"
        }
    ];
    let previous;
    let cycle = [];

    function nextMessage() {
        if (!cycle.length) {
            cycle = messages.slice();
            for (let i = cycle.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [cycle[i], cycle[j]] = [cycle[j], cycle[i]];
            }
            if (cycle[0] === previous) {
                const other = 1 + Math.floor(Math.random() * (cycle.length - 1));
                [cycle[0], cycle[other]] = [cycle[other], cycle[0]];
            }
        }
        previous = cycle.shift();
        return previous;
    }

    button.dataset.davidReady = "true";
    const motion = document.querySelector(".arcade-intro .david-motion");
    motion?.addEventListener("click", () => {
        const paused = motion.getAttribute("aria-pressed") === "true";
        motion.setAttribute("aria-pressed", String(!paused));
    });

    button.addEventListener("click", () => {
        const message = nextMessage();
        english.textContent = message.en;
        arabic.textContent = message.ar;

        // Restart the finite CSS effects together, without scheduling callbacks.
        button.removeAttribute("data-response");
        void button.offsetWidth;
        button.dataset.response = message.face;
    });
})();

// Cabinet controls only affect the cabinet artwork.
(() => {
    const grid = document.querySelector(".arcade-page .arcade-game-grid");
    if (!grid || grid.dataset.controlsReady) return;
    grid.dataset.controlsReady = "true";

    function makeButton(className, label) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = className;
        button.setAttribute("aria-label", label);
        return button;
    }

    function connectStick(stick) {
        const arrows = {
            ArrowLeft: [-1, 0], ArrowRight: [1, 0],
            ArrowUp: [0, -1], ArrowDown: [0, 1]
        };
        const held = new Set();
        let drag = null;

        function move(x, y) {
            const radius = Math.max(1, Math.hypot(x, y));
            stick.style.setProperty("--stick-angle", (x / radius * 31) + "deg");
            stick.style.setProperty("--stick-reach", String(1 - y / radius * .26));
        }

        function release() {
            const id = drag?.id;
            drag = null;
            held.clear();
            stick.classList.remove("is-guided", "is-nudged");
            move(0, 0);
            if (id != null && stick.hasPointerCapture(id)) stick.releasePointerCapture(id);
        }

        stick.addEventListener("pointerdown", event => {
            if (drag || event.button !== 0 || !event.isPrimary) return;
            stick.classList.remove("is-nudged");
            stick.setPointerCapture(event.pointerId);
            held.clear();
            drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
            stick.classList.add("is-guided");
            move(0, 0);
        });
        stick.addEventListener("pointermove", event => {
            if (event.pointerId !== drag?.id) return;
            move((event.clientX - drag.x) / 24, (event.clientY - drag.y) / 24);
        });
        for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
            stick.addEventListener(name, event => {
                if (event.pointerId === drag?.id) release();
            });
        }

        function steer() {
            if (!held.size) return release();
            let x = 0, y = 0;
            for (const key of held) {
                x += arrows[key][0];
                y += arrows[key][1];
            }
            stick.classList.add("is-guided");
            move(x, y);
        }
        stick.addEventListener("keydown", event => {
            if (drag || event.altKey || event.ctrlKey || event.metaKey || !Object.hasOwn(arrows, event.key)) return;
            event.preventDefault();
            held.add(event.key);
            steer();
        });
        stick.addEventListener("keyup", event => {
            if (held.delete(event.key)) steer();
        });
        stick.addEventListener("click", event => {
            if (!drag && !held.size && event.detail === 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                stick.classList.remove("is-nudged");
                void stick.offsetWidth;
                stick.classList.add("is-nudged");
            }
        });
        stick.addEventListener("animationend", event => {
            if (event.animationName === "arcade-nudge") stick.classList.remove("is-nudged");
        });
        stick.addEventListener("blur", release);
        window.addEventListener("blur", release);
    }

    const cards = grid.querySelectorAll(".arcade-game-card");
    let index = 0;
    for (const card of cards) {
        if (card.querySelector('a[href*="drinking-games.html"]')) continue;
        const panel = card.querySelector(".arcade-control-panel");
        const decoration = panel?.querySelector(".arcade-joystick");
        const lights = panel?.querySelector(".arcade-control-buttons");
        if (!decoration || !lights || index >= 4) continue;

        const stick = makeButton("arcade-joystick", "Move joystick with drag or arrow keys / حرّك العصا بالسحب أو بمفاتيح الأسهم");
        const shaft = document.createElement("span");
        shaft.className = "stick-shaft";
        shaft.setAttribute("aria-hidden", "true");
        stick.append(shaft);
        decoration.replaceWith(stick);
        connectStick(stick);

        const buttons = [1, 2, 3].map(number => {
            const light = makeButton("cabinet-lamp", "Light up button " + number + " / أضئ الزر " + number);
            light.addEventListener("click", () => {
                light.classList.remove("is-lit");
                void light.offsetWidth;
                light.classList.add("is-lit");
            });
            return light;
        });
        lights.replaceChildren(...buttons);
        panel.removeAttribute("aria-hidden");
        panel.setAttribute("role", "group");
        panel.setAttribute("aria-label", "Cabinet lights and joystick / أضواء الجهاز وعصا التحكم");
        card.classList.add("playful-controls");
        index++;
    }
})();

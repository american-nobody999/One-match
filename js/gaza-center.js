//Author: Leslie Brockman
//Date: 12-28-2026
//Description: JavaScript for handling the interactive elements in the Gaza Center virtual room.
(() => {
  'use strict';

  const messages = {
    globe: {
      en: "I'm programming a trip around the world! Pack your imagination. I haven't programmed the suitcases yet!",
      ar: "أُبرمج رحلة حول العالم! خذوا خيالكم معكم، فلم أُبرمج حقائب السفر بعد!"
    },
    makers: {
      en: "We're building a place where you can create your own little worlds! I've already spilled the digital paint.",
      ar: "نُجهّز لكم مكانًا تصنعون فيه عوالمكم الصغيرة! وأنا سكبتُ الألوان الرقمية بالفعل!"
    }
  };

  const room = document.querySelector('.gc-interior');
  const david = room.querySelector('.gc-david');
  const bubble = room.querySelector('.gc-speech');
  const message = bubble.querySelector('.gc-speech-message');
  const close = bubble.querySelector('.gc-speech-close');
  const floor = room.querySelector('.gc-foreground');
  const entrances = room.querySelectorAll('[data-announcement]');
  const targets = room.querySelectorAll('.gc-wall :is(a, button, summary, [tabindex="0"])');
  let active;
  let timer;

  const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

  function positionMessage() {
    if (!active) return;
    const bounds = room.getBoundingClientRect();
    const robot = david.getBoundingClientRect();
    const width = bubble.offsetWidth;
    const height = bubble.offsetHeight;
    const faceX = robot.left + robot.width * .46;
    const faceY = robot.top + robot.height * .34;
    const right = bounds.right - width - 12;
    const roomBottom = bounds.bottom - height - 12;
    const top = Math.min(roomBottom, Math.max(bounds.top, 0) + 12);
    const bottom = Math.min(roomBottom, window.innerHeight - height - 12);

    // Prefer a clear space beside David, then above him on narrow screens.
    const obstacles = Array.from(targets, target => target.getBoundingClientRect())
      .filter(rect => rect.width && rect.height);
    const side = robot.right + 16;
    const above = robot.top - height - 16;
    const xs = [Math.min(side, right), bounds.left + 12, right];
    const ys = [faceY - height / 2, above, robot.bottom + 16, top, bottom];
    for (const rect of obstacles) ys.push(rect.top - height - 8, rect.bottom + 8);

    let best;
    for (const x of xs) {
      for (const candidate of ys) {
        const y = clamp(candidate, top, bottom);
        const overlap = rect => Math.max(0, Math.min(x + width, rect.right) - Math.max(x, rect.left))
          * Math.max(0, Math.min(y + height, rect.bottom) - Math.max(y, rect.top));
        const covered = obstacles.reduce((area, rect) => area + overlap(rect), 0);
        const distance = Math.hypot(x - faceX, y + height / 2 - faceY);
        const score = covered + overlap(robot) * 4 + distance * .1;
        if (!best || score < best.score) best = { x, y, score };
      }
    }

    const { x, y } = best;
    bubble.style.left = (x - bounds.left) + 'px';
    bubble.style.top = (y - bounds.top) + 'px';

    // Aim the tail at the face even when scrolling pushes David off screen.
    const dx = faceX - x;
    const dy = faceY - y;
    const tailX = dy < 0 || dy > height ? clamp(dx, 24, width - 24) : 0;
    const tailY = dy < 0 ? 0 : dy > height ? height : clamp(dy, 24, height - 24);
    bubble.style.setProperty('--tail-x', (tailX - 2) + 'px');
    bubble.style.setProperty('--tail-y', (tailY - 2) + 'px');
    bubble.style.setProperty('--tail-angle', Math.atan2(dy - tailY, dx - tailX) + 'rad');
  }

  function render() {
    if (!active) return;
    const arabic = document.documentElement.lang === 'ar';
    bubble.lang = arabic ? 'ar' : 'en';
    bubble.dir = arabic ? 'rtl' : 'ltr';
    close.setAttribute('aria-label', arabic ? 'إغلاق رسالة ديفيد' : 'Close David’s message');
    close.hidden = false;
    message.textContent = messages[active.dataset.announcement][bubble.lang];
    positionMessage();
    bubble.classList.add('is-open');
  }

  function dismiss() {
    clearTimeout(timer);
    if (document.activeElement === close) active?.focus({ preventScroll: true });
    active = null;
    close.hidden = true;
    bubble.classList.remove('is-open');
    message.textContent = '';
  }

  close.addEventListener('click', dismiss);

  for (const entrance of entrances) {
    function announce() {
      clearTimeout(timer);
      active = entrance;
      render();
      timer = setTimeout(dismiss, 10000);
    }

    entrance.addEventListener('click', announce);
  }

  new MutationObserver(render).observe(document.documentElement, {
    attributes: true, attributeFilter: ['lang']
  });
  function updateLayout() {
    room.style.setProperty('--gc-floor-depth', floor.offsetHeight + 'px');
    positionMessage();
  }

  const layout = new ResizeObserver(updateLayout);
  layout.observe(room);
  layout.observe(floor);
  layout.observe(bubble);
  updateLayout();
  window.addEventListener('resize', positionMessage);
  window.addEventListener('scroll', positionMessage, { passive: true });
  document.addEventListener('keydown', event => {
    if (active && event.key === 'Escape') dismiss();
  });
})();

// Keep the Center–Workshop trip in the chosen language. main.js registers its
// toggle first, so its own language state and the translated spans stay in sync.
document.addEventListener("DOMContentLoaded", () => {
  const link = document.querySelector(".gc-fidget");
  const destination = link.getAttribute("href");
  const stickerLink = document.querySelector(".gc-art a.gc-shelf-trigger");
  const stickerDestination = stickerLink?.getAttribute("href");
  const toggle = document.querySelector("#lang-toggle");
  if (new URLSearchParams(location.search).get("lang") === "ar" && document.documentElement.lang !== "ar") {
    toggle.click();
  }

  // Read the current language after each toggle. Returning to English restores
  // the plain local path without changing other navigation links.
  function updateDestination() {
    const arabic = document.documentElement.lang === "ar";
    link.setAttribute("href", destination + (arabic ? "?lang=ar" : ""));
    stickerLink?.setAttribute("href", stickerDestination + (arabic ? "?lang=ar" : ""));
  }
  updateDestination();
  toggle.addEventListener("click", updateDestination);

  // The native link handles Enter. Keep the spinner's original Space shortcut too.
  link.addEventListener("keydown", event => {
    if (event.key !== " ") return;
    event.preventDefault();
    if (!event.repeat) location.assign(link.getAttribute("href"));
  });
}, { once: true });

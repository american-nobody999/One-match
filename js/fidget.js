// Adapted from Leslie Brockman's Digital Fidget Arcade.
// This script manages the interactive fidget toys for the workshop stations.
//date Modified: 12-22-2023
"use strict";

// New labels must start in the current language. main.js handles later changes.
function setFidgetLabel(element, english, arabic) {
  element.replaceChildren();
  for (const language of ["en", "ar"]) {
    const label = document.createElement("span");
    label.lang = language;
    label.dir = language === "ar" ? "rtl" : "ltr";
    label.className = "lang-" + language;
    label.classList.toggle("hidden", document.documentElement.lang !== language);
    label.textContent = language === "ar" ? arabic : english;
    element.append(label);
  }
}

// All activities are local. If lookup fails, compare data-id with the list below.
function loadActivity(id, activities) {
  const activity = activities.find(item => item.id === id);
  if (!activity) throw new Error("Unknown workshop station: " + id);
  return activity;
}

// Each toy uses a 100 by 100 drawing. Each point lists x, y and a palette index.
// The same drawing and points make both the miniature and the playable toy.
const bubbleToys = [
  {
    id: "dolphin", en: "Dolphin", ar: "دلفين", size: 15,
    colors: ["#9bcbd8", "#64c5bf", "#bde8f2"],
    art: `<path fill="#569dae" d="M42 31Q54 7 69 12Q60 20 64 35M46 56Q46 83 67 80L60 56"/>
      <path fill="#81cbdc" d="M5 49Q11 22 44 23Q77 23 84 66Q90 55 99 59Q98 72 87 76Q82 91 67 88Q68 78 78 72Q72 55 56 61Q24 76 3 59Q-3 53 5 49"/>
      <path fill="#d6f5ef" d="M4 56Q24 64 51 60Q22 73 4 56"/>
      <circle cx="15" cy="43" r="3" fill="#344758"/><circle cx="14" cy="42" r="1" fill="white"/>
      <path d="M4 54q8 4 14-2" fill="none" stroke="#365764" stroke-width="1.5"/>`,
    points: [[31,36,0],[49,34,1],[66,40,2],[24,52,1],[41,52,2],[57,52,0],[75,55,1]]
  },
  {
    id: "cat", en: "Cat", ar: "قطة", size: 17,
    colors: ["#eab38d", "#fff0ce", "#b9a7d5"],
    art: `<path fill="#eab38d" d="M8 46Q5 0 14 5L36 20Q50 16 64 20L86 5Q95 0 92 46C107 111-7 111 8 46"/>
      <path fill="#b9a7d5" d="M14 15L29 26L15 34ZM86 15L71 26L85 34Z"/>
      <ellipse cx="50" cy="52" rx="18" ry="10" fill="#fff0ce"/>
      <g fill="#59483d"><circle cx="37" cy="44" r="3"/><circle cx="63" cy="44" r="3"/><path d="M46 48h8l-4 5Z"/></g>
      <path fill="none" stroke="#59483d" stroke-width="1.5" d="M42 54q4 5 8-1q4 6 8 1M12 53L1 50M13 57L2 60M88 53l11-3M87 57l11 3"/>`,
    points: [[50,30,1],[20,42,2],[80,42,2],[24,66,1],[41,72,0],[59,72,2],[76,66,1]]
  },
  {
    id: "frog", en: "Frog", ar: "ضفدع", size: 17,
    colors: ["#a8c5ae", "#80b399", "#d6e7ac"],
    art: `<g fill="#92be92"><ellipse cx="50" cy="56" rx="47" ry="37"/>
      <circle cx="24" cy="26" r="19"/><circle cx="76" cy="26" r="19"/></g>
      <g fill="#fff9de"><circle cx="24" cy="25" r="12"/><circle cx="76" cy="25" r="12"/></g>
      <g fill="#374e42"><circle cx="26" cy="26" r="7"/><circle cx="74" cy="26" r="7"/></g>
      <g fill="white"><circle cx="24" cy="23" r="2"/><circle cx="72" cy="23" r="2"/></g>
      <path d="M37 33Q50 46 63 33" fill="none" stroke="#416447" stroke-width="2" stroke-linecap="round"/>`,
    points: [[19,51,0],[40,52,1],[60,52,2],[81,51,0],[30,70,2],[50,75,0],[70,70,1]]
  },
  {
    id: "palestine", en: "Palestine Square", ar: "مربع علم فلسطين", size: 18,
    colors: ["#262626", "#ffffff", "#007a3d", "#ce1126"],
    art: `<rect width="100" height="100" rx="12" fill="white"/>
      <path fill="#151515" d="M0 33.33V12Q0 0 12 0H88Q100 0 100 12V33.33Z"/>
      <path fill="#007a3d" d="M0 66.67V88Q0 100 12 100H88Q100 100 100 88V66.67Z"/>
      <path fill="#ce1126" d="M4 4Q0 8 0 12V88Q0 92 4 96L50 50Z"/>`,
    points: [[34,16,0],[58,16,0],[82,16,0],[14,32,3],[14,52,3],[34,50,3],
      [64,50,1],[86,50,1],[14,72,3],[34,84,2],[58,84,2],[82,84,2]]
  },
  {
    id: "peace", en: "Peace Circle", ar: "دائرة السلام", size: 15,
    colors: ["#b9a7d5", "#f3cc98", "#a8c5ae", "#9bcbd8"],
    art: `<circle cx="50" cy="50" r="50" fill="#e9def6"/>
      <g stroke="#ad96cd" stroke-width="17" fill="none"><circle cx="50" cy="50" r="40"/>
      <path d="M50 10V90M22 78L50 50L78 78"/></g>`,
    points: [[50,10,0],[70,15,1],[85,30,2],[90,50,3],[85,70,0],[70,85,1],
      [50,90,0],[30,85,2],[15,70,3],[10,50,1],[15,30,0],[30,15,3],
      [50,30,2],[50,50,1],[35,65,0],[50,72,3],[65,65,0]]
  }
];

// Each visit owns one panel. Its single click listener also handles keyboard clicks.
function showBubbles(display) {
  const panel = document.querySelector("#bubble-panel").content.firstElementChild.cloneNode(true);
  const choices = panel.querySelector(".bubble-choices");
  const stage = panel.querySelector(".bubble-stage");
  display.append(panel);

  for (const toy of bubbleToys) {
    const choice = document.createElement("button");
    choice.type = "button";
    choice.dataset.toy = toy.id;
    // CSS hides these names visually while main.js switches the spoken language.
    setFidgetLabel(choice, toy.en, toy.ar);
    choice.prepend(renderBubbleToy(toy, true));
    choices.append(choice);
  }

  panel.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.toy) {
      if (button.dataset.toy !== stage.dataset.toy) selectBubbleToy(stage, button.dataset.toy);
    } else if (button.matches(".bubble-dot")) {
      popBubble(stage, button);
    } else if (button.matches(".bubble-final")) {
      popFinalBubble(stage);
    }
  });
  selectBubbleToy(stage, bubbleToys[0].id);
}

// Match the card's ID to the configuration. Only the selected card stays pressed.
function selectBubbleToy(stage, id) {
  stage.dataset.toy = id;
  stage.parentElement.querySelectorAll(".bubble-choices button").forEach(choice => {
    choice.setAttribute("aria-pressed", String(choice.dataset.toy === id));
  });
  resetBubbleToy(stage);
}

function renderBubbleToy(toy, preview) {
  const board = document.createElement("span");
  board.className = "bubble-board";
  // Only fixed local SVG artwork goes into this drawing.
  board.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${toy.art}</svg>`;
  board.style.setProperty("--diameter", toy.size + "%");
  // Percentages match the SVG coordinates. Check these points if a dot misses its shape.
  toy.points.forEach(([x, y, color], index) => {
    const dot = document.createElement(preview ? "span" : "button");
    dot.className = "bubble-dot";
    dot.style.left = x + "%";
    dot.style.top = y + "%";
    dot.style.setProperty("--silicone", toy.colors[color]);
    if (!preview) {
      dot.type = "button";
      dot.setAttribute("aria-pressed", "false");
      setFidgetLabel(dot, toy.en + " bubble " + (index + 1), "فقاعة " + toy.ar + " " + (index + 1));
    }
    board.append(dot);
  });
  return board;
}

// aria-pressed stores each dot's state and selects its recessed CSS style.
function popBubble(stage, dot) {
  if (stage.dataset.phase !== "playing" || dot.getAttribute("aria-pressed") === "true") return;
  dot.setAttribute("aria-pressed", "true");
  // Only a fresh pop lifts the tube beads. Alternating animation names lets
  // quick presses restart the lift without timers or extra click handlers.
  // If the tubes stay still, check data-lift and reduced-motion settings.
  const scenery = stage.closest(".fidget-screen").querySelector(".bench-scenery");
  scenery.dataset.lift = scenery.dataset.lift === "a" ? "b" : "a";
  if (checkAllBubblesPopped(stage)) mergeBubbles(stage);
}

// If the final bubble never appears, check for a remaining unpressed dot.
function checkAllBubblesPopped(stage) {
  return !stage.querySelector('.bubble-dot[aria-pressed="false"]');
}

// Wait for the CSS effects on this board only. Reduced motion skips the merge.
// A motion preference change can cancel an effect. Continue only on a live board.
function afterBubbleEffects(board, next) {
  const effects = board.getAnimations({ subtree: true });
  Promise.allSettled(effects.map(effect => effect.finished)).then(() => {
    if (board.isConnected) next();
  });
}

function mergeBubbles(stage) {
  // Lock immediately so rapid presses cannot create a second final bubble.
  stage.dataset.phase = "merging";
  const board = stage.firstElementChild;
  // CSS moves the dots to 50% on both axes. Check the board size if they miss.
  board.querySelectorAll("button").forEach(dot => dot.setAttribute("aria-disabled", "true"));
  afterBubbleEffects(board, () => {
    const moveFocus = board.contains(document.activeElement);
    const final = document.createElement("button");
    final.type = "button";
    final.className = "bubble-final";
    setFidgetLabel(final, "Pop the final bubble", "فرقع الفقاعة الأخيرة");
    board.replaceChildren(final);
    stage.dataset.phase = "ready";
    if (moveFocus) final.focus();
  });
}

// Only a deliberate press on the ready bubble starts the celebration.
function popFinalBubble(stage) {
  if (stage.dataset.phase !== "ready") return;
  stage.dataset.phase = "celebrating";
  const board = stage.firstElementChild;
  board.firstElementChild.setAttribute("aria-disabled", "true");
  createConfetti(board);
  afterBubbleEffects(board, () => resetBubbleToy(stage));
}

// Keep the burst inside the board's DOM so clearBubbleStage cancels every
// animation and removes the whole layer on reset, toy change or exit.
function createConfetti(board) {
  // Adjust intensity here. 48 is three times the original 16 pieces.
  const particleCount = 48;
  // Adjust the longest flight here (milliseconds). Others finish up to 350 ms sooner.
  const duration = 2850;
  const colors = ["#efb428", "#19bcb8", "#ef79a7", "#a387de", "#51b980",
    "var(--fidget-apricot)", "var(--fidget-blue)", "var(--fidget-lavender)"];
  // Cycle through five small SVG drawings so every burst includes each shape.
  const shapes = [
    // Star, heart, circle, curled ribbon and peace symbol.
    '<path d="M12 1l3 7 8 1-6 6 2 8-7-4-7 4 2-8-6-6 8-1Z"/>',
    '<path d="M12 22C-9 8 6-3 12 6C18-3 33 8 12 22Z"/>',
    '<circle cx="12" cy="12" r="9"/>',
    '<path d="M8 2C24 9 0 15 16 22" fill="none" stroke="currentColor" stroke-width="5"/>',
    '<g fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="12" cy="12" r="10"/><path d="M12 2V22M5 19L12 12L19 19"/></g>'
  ];

  // Measure once before drawing. Extend the clipping layer to the panel edges
  // while keeping the launch point at the center of the final bubble.
  const panel = board.closest(".fidget-screen").getBoundingClientRect();
  const bounds = board.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2 - panel.left;
  const y = bounds.top + bounds.height / 2 - panel.top;
  const layer = document.createElement("span");
  layer.className = "bubble-shower";
  layer.setAttribute("aria-hidden", "true");
  layer.style.inset = [panel.top - bounds.top, bounds.right - panel.right,
    bounds.bottom - panel.bottom, panel.left - bounds.left].map(value => value + "px").join(" ");
  layer.style.setProperty("--origin-x", x + "px");
  layer.style.setProperty("--origin-y", y + "px");

  for (let i = 0; i < particleCount; i++) {
    const piece = document.createElement("span");
    piece.className = "bubble-confetti";
    piece.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor">${shapes[i % shapes.length]}</svg>`;
    piece.style.color = colors[i % colors.length];
    // Vary size, spin direction and speed. Some larger pieces tumble end over end.
    const size = 11 + Math.random() * 13;
    piece.style.width = size + "px";
    piece.style.setProperty("--spin", (Math.random() - .5) * 840 + "deg");
    piece.style.setProperty("--tumble", size > 18 && Math.random() < .6 ? "360deg" : "0deg");
    piece.style.setProperty("--flight", duration - Math.random() * 350 + "ms");

    // Scatter around the center, favoring upward flights to leave room to fall.
    // CSS uses the first 20% for the burst and the rest for drifting down.
    const angle = (i + Math.random()) * 2 * Math.PI / particleCount;
    const reach = .48 + Math.random() * .46;
    const dx = Math.cos(angle) * reach * panel.width / 2;
    const dy = Math.sin(angle) * reach * y * .66 - y * .29;
    piece.style.setProperty("--dx", dx + "px");
    piece.style.setProperty("--dy", dy + "px");
    piece.style.setProperty("--drift", (Math.random() - .5) * 48 + "px");
    piece.style.setProperty("--fall", (panel.height - y) * (.72 + Math.random() * .3) + "px");
    layer.append(piece);
  }
  // afterBubbleEffects waits for the last piece before the automatic reset.
  board.append(layer);
}

// Cancel pending animations and remove confetti. Check here if old toys reappear.
function clearBubbleStage(stage) {
  if (!stage) return;
  stage.getAnimations({ subtree: true }).forEach(effect => effect.cancel());
  stage.replaceChildren();
}

// Selecting a toy or finishing the celebration restores all raised dots.
function resetBubbleToy(stage) {
  const moveFocus = stage.contains(document.activeElement);
  clearBubbleStage(stage);
  stage.dataset.phase = "playing";
  const toy = bubbleToys.find(item => item.id === stage.dataset.toy);
  const board = renderBubbleToy(toy, false);
  stage.append(board);
  if (moveFocus) board.querySelector("button").focus();
}

// IDs match the SVG drawings in fidget.html. Only toothed wheels can connect.
const spinToys = [
  { id: "brass-gear", en: "Brass Gear", ar: "ترس نحاسي", gear: true },
  { id: "sage-gear", en: "Sage Gear", ar: "ترس أخضر", gear: true },
  { id: "spinner", en: "Fidget Spinner", ar: "لعبة دوارة" },
  { id: "pinwheel", en: "Pinwheel", ar: "مروحة ورقية" },
  { id: "wheel", en: "Color Wheel", ar: "عجلة الألوان" }
];

// Reference one local drawing for both the miniature and the full-size toy.
function spinDrawing(toy) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const drawing = document.createElementNS(svg.namespaceURI, "use");
  drawing.setAttribute("href", "#spin-" + toy.id);
  svg.append(drawing);
  return svg;
}

function showGear(display) {
  const panel = document.querySelector("#spin-panel").content.firstElementChild.cloneNode(true);
  const choices = panel.querySelector(".spin-choices");
  const rotor = panel.querySelector(".spin-rotor");
  const tools = panel.querySelector(".spin-tools");
  const add = panel.querySelector(".spin-add");
  const remove = panel.querySelector(".spin-remove");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  display.append(panel);

  let selectedToy; // One selection owns the whole row of wheels.
  let extraGears = 0;
  let wheels = [];
  let angle = 0; // Degrees. Keep this at rest to prevent jumps when restarting.
  // Adjust these speeds in degrees per second, keeping Off first.
  const speeds = [0, 90, 180, 360]; // Off, Low, Medium, High
  const acceleration = 180; // Speed gained each second.
  const deceleration = 120; // Speed lost each second. High coasts to rest in three seconds.
  let speedSetting = 0; // Index of the selected setting.
  let targetVelocity = speeds[speedSetting]; // Requested speed.
  let velocity = 0; // Actual speed approaches the target over several frames.
  let previousTime = null; // Timestamp of the previous browser frame.
  let frameId = null; // A pending frame means a second loop must not start.

  // Reverse every other gear. A half-tooth offset fits teeth into neighboring gaps.
  // Check the index and sign here if neighbors turn in the same direction.
  function drawRotation() {
    wheels.forEach((wheel, index) => {
      const degrees = index % 2 ? 15 - angle : angle;
      wheel.style.transform = "rotate(" + degrees + "deg)";
    });
  }

  // cancelAnimationFrame removes unfinished work. If a previous toy keeps spinning,
  // check the selection and exit handlers below. Stopping never erases the angle.
  function stopSpin() {
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    previousTime = null;
    speedSetting = 0;
    targetVelocity = speeds[0];
    velocity = 0;
  }

  function animateSpin(time) {
    // Use seconds between frames so different refresh rates give the same motion.
    const elapsed = previousTime === null ? 0 : Math.max(0, time - previousTime) / 1000;
    previousTime = time;

    // Move toward the new speed without overshooting, even if a press changes
    // the target while the toy is still slowing down.
    const difference = targetVelocity - velocity;
    const rate = difference > 0 ? acceleration : deceleration;
    const rampTime = Math.min(elapsed, Math.abs(difference) / rate);
    const nextVelocity = Math.abs(difference) <= rate * elapsed
      ? targetVelocity
      : velocity + Math.sign(difference) * rate * elapsed;

    // Use average speed during the ramp, then hold the target for any time left.
    const turn = (velocity + nextVelocity) * .5 * rampTime
      + targetVelocity * (elapsed - rampTime);
    angle = (angle + turn) % 360;
    velocity = nextVelocity;
    drawRotation();

    // If Off never stops, check that speeds[0] is zero and deceleration is positive.
    // Keep requesting frames until both the target and actual speed reach zero.
    if (targetVelocity === 0 && velocity === 0) stopSpin();
    else frameId = requestAnimationFrame(animateSpin);
  }

  // Native button clicks cover keyboard, mouse and touch. Reduced motion uses one step.
  rotor.addEventListener("click", () => {
    if (reduced.matches) {
      angle = (angle + 15) % 360;
      drawRotation();
      return;
    }
    // Advance one setting per press. The remainder wraps High back to Off.
    speedSetting = (speedSetting + 1) % speeds.length;
    targetVelocity = speeds[speedSetting];
    // A running loop picks up the new target without starting a second loop.
    if (frameId === null) frameId = requestAnimationFrame(animateSpin);
  });

  // Rebuild only the drawings, preserving the same button, angle and animation loop.
  function arrangeWheels() {
    wheels = [];
    for (let i = 0; i <= extraGears; i++) wheels.push(spinDrawing(selectedToy));
    const label = document.createElement("span");
    label.className = "spin-label";
    setFidgetLabel(label, "Spin " + selectedToy.en, "أدر " + selectedToy.ar);
    rotor.replaceChildren(label, ...wheels);
    rotor.dataset.count = wheels.length;
    drawRotation();
    tools.hidden = !selectedToy.gear;
    add.disabled = extraGears === 2;
    remove.hidden = extraGears === 0;
  }

  // Switching toys clears momentum. The shared language switch only changes labels.
  function selectSpinToy(toy) {
    if (toy === selectedToy) return;
    stopSpin();
    selectedToy = toy;
    angle = 0;
    extraGears = 0;
    for (const button of choices.children) {
      button.setAttribute("aria-pressed", String(button.dataset.spin === toy.id));
    }
    arrangeWheels();
  }

  for (const toy of spinToys) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.spin = toy.id;
    setFidgetLabel(button, toy.en, toy.ar);
    button.prepend(spinDrawing(toy));
    button.addEventListener("click", () => selectSpinToy(toy));
    choices.append(button);
  }

  // Keep the gear icons decorative and supply localized names for both controls.
  for (const button of [add, remove]) {
    const label = document.createElement("span");
    label.className = "spin-label";
    if (button === add) setFidgetLabel(label, "Add gear", "أضف ترسًا");
    else setFidgetLabel(label, "Remove gear", "أزل ترسًا");
    button.prepend(label, spinDrawing(spinToys[0]));
  }

  add.addEventListener("click", () => {
    if (extraGears >= 2) return;
    extraGears++;
    arrangeWheels();
    if (add.disabled) remove.focus();
  });
  remove.addEventListener("click", () => {
    if (!extraGears) return;
    extraGears--;
    arrangeWheels();
    if (remove.hidden) add.focus();
  });

  // Stop immediately on a motion preference change. Release this visit's listener on exit.
  reduced.addEventListener("change", stopSpin);
  document.querySelector("#return-stations").addEventListener("click", () => {
    stopSpin();
    reduced.removeEventListener("change", stopSpin);
  }, { once: true });
  selectSpinToy(spinToys[0]);
}

// Invention configuration: art matches an HTML template and control selects
// its CSS switch design. Check both names here if the wrong pair appears.
const switchInventions = [
  { id: "light", en: "Magical Lightbulb", ar: "المصباح السحري", control: "slider", art: "invention-lamp" },
  { id: "bubbles", en: "Bubble Machine", ar: "آلة الفقاعات", control: "lever", art: "invention-vessel" },
  { id: "stars", en: "Star Maker", ar: "صانع النجوم", control: "rocker", art: "invention-stars" },
  { id: "flower", en: "Magical Flower", ar: "الزهرة السحرية", control: "dial", art: "invention-flower" },
  { id: "rainbow", en: "Rainbow Machine", ar: "آلة قوس قزح", control: "heart", art: "invention-rainbow" }
];

function showToggle(display) {
  const panel = document.querySelector("#switch-panel").content.firstElementChild.cloneNode(true);
  const choices = panel.querySelector(".invention-choices");
  const stand = panel.querySelector(".invention-stand");
  const toggle = panel.querySelector(".fidget-toggle");
  const label = toggle.querySelector(".switch-name");
  display.append(panel);

  // Boolean state belongs to this visit. Check the false reset in selectInvention
  // if a newly selected invention starts powered on.
  let isOn = false;

  function updatePower() {
    // classList.toggle adds or removes power for the drawing and edge wiring.
    // If only the handle responds, check .is-powered in styles/fidget.css.
    panel.classList.toggle("is-powered", isOn);
    // setAttribute reports the same Boolean to assistive technology and the handle.
    // Check aria-checked here if the spoken and visible switch states disagree.
    toggle.setAttribute("aria-checked", String(isOn));
  }

  function selectInvention(invention, artwork) {
    if (panel.dataset.invention === invention.id) return;
    isOn = false;
    updatePower();
    panel.dataset.invention = invention.id;
    toggle.dataset.control = invention.control;
    // Shared language spans change the accessible name without resetting power.
    setFidgetLabel(label, invention.en, invention.ar);
    // Cleanup: replacing the drawing discards all of its CSS animations. On exit
    // the existing Back handler removes this entire panel from #activity.
    // Check these removal points if motion survives a station change.
    stand.replaceChildren(artwork.cloneNode(true));
    for (const choice of choices.children) {
      choice.setAttribute("aria-pressed", String(choice.dataset.invention === invention.id));
    }
  }

  // Each card has a static preview. Its artwork is also the source for the stand.
  for (const invention of switchInventions) {
    const artwork = document.getElementById(invention.art).content.firstElementChild;
    const choice = document.createElement("button");
    choice.type = "button";
    choice.dataset.invention = invention.id;
    setFidgetLabel(choice, invention.en, invention.ar);
    choice.prepend(artwork.cloneNode(true));
    choice.addEventListener("click", () => selectInvention(invention, artwork));
    choices.append(choice);
  }

  // One handler serves all five switches. Logical NOT (!) reverses true and false.
  // If a press toggles twice, check that this listener is registered only once.
  toggle.addEventListener("click", () => {
    isOn = !isOn;
    updatePower();
  });

  // Tune fade time, glow and decorative motion in the CSS [data-station="toggle"] settings.
  const first = switchInventions[0];
  selectInvention(first, document.getElementById(first.art).content.firstElementChild);
}

// These IDs also name the SVG drawings shared by the dish and image-only cards.
const slimeCreatures = [
  { id: "blob", en: "Jelly Blob", ar: "كتلة هلامية" },
  { id: "alien", en: "Alien", ar: "كائن فضائي" },
  { id: "cat", en: "Stretchy Cat", ar: "قطة مطاطية" },
  { id: "fish", en: "Jellyfish", ar: "قنديل البحر" },
  { id: "monster", en: "Gummy Monster", ar: "وحش هلامي" }
];

// Leslie can tune the jelly here. Fractions refer to the resting SVG dimensions.
const slimeSettings = {
  sensitivity: 1.12,    // Response to the first part of a pull.
  maxStretch: .45,      // 45% extra length, previously 30%.
  maxCompression: .24,  // Retain at least 76% of the original width and height.
  bulge: .32,           // Perpendicular expansion per unit of compression.
  jiggleHz: 3.6,        // Grab and drag oscillations per second.
  grabAmplitude: .036,  // Initial squeeze as a fraction of the resting size.
  dragAmplitude: .014,  // Small movement pulse. A reversal gets twice this.
  jiggleDecay: 6,       // Higher damping makes a held jiggle settle sooner.
  returnDuration: 1350, // Milliseconds for the whole recovery.
  halfSwings: 9,        // Nine alternating peaks give about 4.5 oscillations.
  wobble: .23,          // First overshoot as a fraction of the pull.
  damping: .65,         // Fraction remaining after each later half swing.
  crossBounce: .10,     // Opposing width and height motion during recovery.
  followTime: 85,       // Milliseconds for soft details to follow the body.
  followAmount: .34,    // How much delayed motion is mixed into those details.
  detailSwing: 4,       // Maximum extra sway in degrees for loose features.
  maxLag: .035          // Cap detail travel at 3.5% of the resting size.
};

function renderSlimeCreature(creature, playable = false) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 200 200");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  if (playable) {
    // A local copy exposes the movable groups without changing the card or SVG source.
    const body = document.getElementById("slime-" + creature.id).cloneNode(true);
    body.removeAttribute("id");
    svg.append(body);
  } else {
    const preview = document.createElementNS(svg.namespaceURI, "use");
    preview.setAttribute("href", "#slime-" + creature.id);
    svg.append(preview);
  }
  return svg;
}

function showSlime(display) {
  const panel = document.querySelector("#slime-panel").content.firstElementChild.cloneNode(true);
  const choices = panel.querySelector(".slime-choices");
  const surface = panel.querySelector(".slime-surface");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const language = document.querySelector("#lang-toggle");
  const back = document.querySelector("#return-stations");
  display.append(panel);

  // main.js cannot see labels inside a template until it is opened.
  const help = panel.querySelector("#slime-help");
  setFidgetLabel(help, help.querySelector(".lang-en").textContent, help.querySelector(".lang-ar").textContent);

  let selectedCreature;
  let drawing;
  let activePointerId = null; // A non-null ID means one pointer owns the drag.
  let startX, startY, originalBounds, grabX, grabY;
  let pullX = 0, pullY = 0;
  const rest = { x: 0, y: 0, width: 1, height: 1 };
  let deformation = rest;
  let startShape = rest;
  let followers = [];
  let trailing = rest; // A slightly delayed copy of the body's position and size.
  let targetShape = rest; // The pointer's pose before adding temporary motion.
  let jiggle = null;
  let jiggleAmount = 0;
  let sampleX = 0, sampleY = 0, lastDX = 0, lastDY = 0;
  let recovery = null;
  let motionFrame = null;
  let lastTime = null;

  // The dish is wider than the resting surface. Read that ratio once per grab
  // so even a long diagonal pull leaves a small margin at each edge.
  const dish = panel.querySelector(".slime-dish");
  function measureRoom() {
    originalBounds = surface.getBoundingClientRect();
    const bounds = dish.getBoundingClientRect();
    return {
      x: Math.max(0, (bounds.width / originalBounds.width - 1) / 2 - .015),
      y: Math.max(0, (bounds.height / originalBounds.height - 1) / 2 - .015)
    };
  }
  let room;

  // Each axis has its own localized grip. The closer the finger is to an
  // edge, the more firmly we hold the opposite edge. Center grabs follow
  // the direction of travel. A pull back toward the center compresses an edge.
  function stretchAxis(size, grab, distance) {
    // A small central grip can pull either way. Outside it, keep the side
    // fixed throughout the drag, even if the pointer crosses the center.
    const local = grab - .5;
    const direction = Math.abs(local) < .08 ? Math.sign(distance) : Math.sign(local);
    const change = distance * direction;
    const strength = .72 + .28 * Math.min(1, Math.abs(local) * 2);

    // Progressive resistance: tanh responds almost linearly at first, then
    // gradually flattens as the remaining stretch or compression is used up.
    const minSize = 1 - slimeSettings.maxCompression;
    const maxSize = 1 + slimeSettings.maxStretch;
    const available = change > 0 ? maxSize - size : size - minSize;
    const delta = available > 0 ? available * Math.tanh(change / available) : 0;
    return { delta, anchor: (1 - direction * strength) / 2 };
  }

  function placeAxis(offset, size, axis, crossAxis, clearance) {
    // Inward pressure on the other axis spreads jelly equally on both sides.
    // Two inward pulls can still compress both axes without folding either over.
    const bulge = Math.max(0, -crossAxis.delta) * slimeSettings.bulge;
    const nextSize = Math.max(1 - slimeSettings.maxCompression,
      Math.min(size + axis.delta + bulge, 1 + slimeSettings.maxStretch, 1 + 2 * clearance));
    // With the SVG origin at the upper left, shifting by the anchor's share
    // of the size change keeps that point steady until the dish edge intervenes.
    const position = offset - axis.anchor * axis.delta - bulge / 2;
    return {
      size: nextSize,
      offset: Math.max(-clearance, Math.min(position, 1 + clearance - nextSize))
    };
  }

  function stretchSlime() {
    const x = stretchAxis(startShape.width, grabX, pullX);
    const y = stretchAxis(startShape.height, grabY, pullY);
    const horizontal = placeAxis(startShape.x, startShape.width, x, y, room.x);
    const vertical = placeAxis(startShape.y, startShape.height, y, x, room.y);
    targetShape = { x: horizontal.offset, y: vertical.offset, width: horizontal.size, height: vertical.size };
    // Apply the pull immediately. Always add wobble to the target, never to
    // the previous frame, or small jiggles will gradually move the creature.
    applyShape(jellyPose(targetShape, jiggleAmount));
    if (!motion.matches) requestMotion();
  }

  // Widen while shortening, then narrow while lengthening. Center both changes
  // and reuse the dish and scale limits, even during an energetic reversal.
  function jellyPose(shape, amount) {
    if (!amount) return shape;
    const min = 1 - slimeSettings.maxCompression;
    const max = 1 + slimeSettings.maxStretch;
    const width = Math.max(min, Math.min(max, shape.width + amount, 1 + 2 * room.x));
    const height = Math.max(min, Math.min(max, shape.height - amount, 1 + 2 * room.y));
    return {
      width, height,
      x: Math.max(-room.x, Math.min(shape.x + (shape.width - width) / 2, 1 + room.x - width)),
      y: Math.max(-room.y, Math.min(shape.y + (shape.height - height) / 2, 1 + room.y - height))
    };
  }

  // Amplitude sets the size of the squeeze. Lower grabAmplitude or dragAmplitude
  // if it distracts from tracking. Restart from the visible amount without jumping.
  function startJiggle(amplitude) {
    if (motion.matches) return;
    jiggle = { started: performance.now(), from: jiggleAmount, amplitude };
    requestMotion();
  }

  function updateJiggle(time) {
    const seconds = Math.max(0, time - jiggle.started) / 1000;
    // Frequency controls how quickly the jelly alternates between wide and tall.
    // Lower jiggleHz if the motion looks too quick.
    const phase = 2 * Math.PI * slimeSettings.jiggleHz * seconds;
    // Exponential damping loses energy over time. Raise jiggleDecay if the
    // creature keeps moving too long after the pointer comes to a stop.
    const energy = Math.exp(-slimeSettings.jiggleDecay * seconds);
    jiggleAmount = energy * (jiggle.from * Math.cos(phase) + jiggle.amplitude * Math.sin(phase));
    if (energy < .01) {
      jiggle = null;
      jiggleAmount = 0;
    }
  }

  // Ignore tiny pointer noise. A negative dot product means the two sampled
  // directions point against each other, so give the reversal a stronger pulse.
  function noticeDirection() {
    const dx = pullX - sampleX;
    const dy = pullY - sampleY;
    if (Math.hypot(dx, dy) < .025) return;
    const reversed = dx * lastDX + dy * lastDY < 0;
    if (reversed || !jiggle) {
      const sign = Math.abs(dx) >= Math.abs(dy) ? 1 : -1;
      startJiggle(sign * slimeSettings.dragAmplitude * (reversed ? 2 : 1));
    }
    sampleX = pullX;
    sampleY = pullY;
    lastDX = dx;
    lastDY = dy;
  }

  // Mix two poses without changing the saved grab or release geometry.
  function blendShape(from, to, fraction) {
    return {
      x: from.x + (to.x - from.x) * fraction,
      y: from.y + (to.y - from.y) * fraction,
      width: from.width + (to.width - from.width) * fraction,
      height: from.height + (to.height - from.height) * fraction
    };
  }

  function applyShape(shape) {
    deformation = shape;
    drawing.style.transform = `translate(${shape.x * 100}%, ${shape.y * 100}%) scale(${shape.width}, ${shape.height})`;
    if (motion.matches || trailing === shape) {
      trailing = shape;
      followers.forEach(group => group.removeAttribute("transform"));
      return;
    }
    // Only the marked details lag slightly. The outer SVG already moves them,
    // so divide out its scale and convert the remaining offset to 200 SVG units.
    // Limit the largest edge gap so a fast reversal keeps each detail attached.
    const leftGap = trailing.x - shape.x;
    const topGap = trailing.y - shape.y;
    const gap = Math.max(Math.abs(leftGap), Math.abs(topGap),
      Math.abs(leftGap + trailing.width - shape.width),
      Math.abs(topGap + trailing.height - shape.height));
    const mix = gap ? Math.min(slimeSettings.followAmount, slimeSettings.maxLag / gap) : 0;
    const detail = blendShape(shape, trailing, mix);
    const dx = 200 * (detail.x - shape.x) / shape.width;
    const dy = 200 * (detail.y - shape.y) / shape.height;
    const transform = `translate(${dx} ${dy}) scale(${detail.width / shape.width} ${detail.height / shape.height})`;
    // The gap between poses drives secondary motion, so nothing sways at rest.
    // Pivot tentacles at the bell, antennae at the head and limbs at the body.
    const lag = Math.max(-1, Math.min(1, (dx - dy + 80 * (detail.width - shape.width)) / 8));
    const swing = lag * slimeSettings.detailSwing;
    let extra = "";
    switch (selectedCreature.id) {
      case "fish":
        extra = `rotate(${swing} 100 105)`;
        break;
      case "alien":
        extra = `rotate(${-swing} 100 62)`;
        break;
      case "monster":
        extra = `rotate(${swing * .65} 100 99)`;
        break;
      case "cat":
        // Ears share the outline. Bounce the top while holding the chin still.
        extra = `translate(0 166) scale(1 ${1 + lag * .025}) translate(0 -166)`;
        break;
      case "blob":
        // Shear the soft rim around its middle, leaving the face steady.
        extra = `translate(0 100) skewX(${swing * .7}) translate(0 -100)`;
        break;
    }
    followers.forEach(group => group.setAttribute("transform", transform + " " + extra));
  }

  // Body recovery and delayed details share a single, temporary frame request.
  function requestMotion() {
    if (motionFrame === null) motionFrame = requestAnimationFrame(animateSlime);
  }

  function animateSlime(time) {
    motionFrame = null;
    const elapsed = lastTime === null ? 0 : Math.max(0, time - lastTime);
    lastTime = time;
    if (jiggle) updateJiggle(time);
    let shape = jellyPose(targetShape, jiggleAmount);
    if (recovery) {
      const progress = Math.max(0, time - recovery.started) / slimeSettings.returnDuration;
      if (progress >= 1) {
        resetSlimeShape();
        return;
      }
      // The first swing crosses rest. Alternating signs give four more small
      // oscillations. Damping shrinks each peak, then the final stop is exact.
      const stops = recovery.stops;
      const step = progress * (stops.length - 1);
      const index = Math.floor(step);
      const blend = (1 - Math.cos((step - index) * Math.PI)) / 2;
      const amount = stops[index] + (stops[index + 1] - stops[index]) * blend;
      // Introduce opposite-axis bounce gradually so release starts exactly at
      // the last visible pose. More halfSwings at the same duration means faster motion.
      const cross = recovery.cross * amount * (index === 0 ? blend : 1);
      shape = jellyPose(blendShape(rest, recovery.released, amount), cross);
    }

    // Elapsed time keeps the lag consistent across refresh rates. Stop asking
    // for frames when the finger holds still and the details have caught up.
    // Secondary movement delay: raise followTime if small features feel rigid,
    // or lower it if they trail too far behind the main body.
    const catchUp = slimeSettings.followTime > 0 ? 1 - Math.exp(-elapsed / slimeSettings.followTime) : 1;
    trailing = blendShape(trailing, shape, catchUp);
    if (Object.keys(rest).every(key => Math.abs(trailing[key] - shape[key]) < .0005)) {
      trailing = shape;
    }
    applyShape(shape);
    if (jiggle || recovery || trailing !== shape) requestMotion();
    else lastTime = null;
  }

  // Interrupt recovery without changing either pose. A new grab starts from
  // exactly what was visible, even during an overshoot.
  function stopReturn() {
    if (motionFrame !== null) cancelAnimationFrame(motionFrame);
    motionFrame = null;
    lastTime = null;
    recovery = null;
    jiggle = null;
    jiggleAmount = 0;
    targetShape = deformation;
  }

  function resetSlimeShape(elastic = false) {
    stopReturn();
    pullX = pullY = 0;
    // A keyboard reset can arrive before the first grab or dish measurement.
    const atRest = Object.keys(rest).every(key => deformation[key] === rest[key]);
    if (atRest || !elastic || motion.matches || !slimeSettings.returnDuration) {
      targetShape = trailing = rest;
      applyShape(rest);
      return;
    }

    const stops = [1];
    let peak = -slimeSettings.wobble;
    // Raise damping toward 1 for slower energy loss, or lower it if the last
    // oscillations remain too strong. Keep it below 1 so each peak is smaller.
    for (let swing = 0; swing < slimeSettings.halfSwings; swing++) {
      stops.push(peak);
      peak *= -slimeSettings.damping;
    }
    stops.push(0);
    // Match the release to the dominant stretch. Tiny pulls get a smaller
    // cross-axis response so a light tap never produces a full-sized bounce.
    const widthChange = deformation.width - 1;
    const heightChange = deformation.height - 1;
    const strength = Math.min(1, Math.hypot(widthChange, heightChange) / .35);
    const direction = widthChange >= heightChange ? 1 : -1;
    const cross = direction * strength * slimeSettings.crossBounce;
    recovery = { started: performance.now(), released: deformation, stops, cross };
    requestMotion();
  }

  // pointerdown records the first grab. If nothing happens, check the surface
  // selector and that another pointer has not claimed this drag.
  function handleSlimePointerDown(event) {
    if (activePointerId !== null || event.button !== 0) return;
    // setPointerCapture keeps events coming outside the toy. Check this call
    // if a fast stretch stops at the edge of the creature.
    surface.setPointerCapture(event.pointerId);
    activePointerId = event.pointerId;
    stopReturn();
    startShape = deformation;
    // A held re-grab keeps the visible pose as its base while delayed details settle.
    if (trailing !== deformation && !motion.matches) requestMotion();
    // clientX/Y and getBoundingClientRect() both use viewport pixels.
    // The surface stays fixed while the SVG inside it changes shape.
    startX = event.clientX;
    startY = event.clientY;
    room = measureRoom();
    const visible = drawing.getBoundingClientRect();
    // Fractions of the visible SVG give the local grab point without relying
    // on a particular screen size or the drawing's 200-unit viewBox.
    grabX = (startX - visible.left) / visible.width;
    grabY = (startY - visible.top) / visible.height;
    pullX = pullY = 0;
    sampleX = sampleY = lastDX = lastDY = 0;
    surface.classList.add("is-grabbed");
    startJiggle(slimeSettings.grabAmplitude);
  }

  // pointermove subtracts the start from the current coordinates. If the pull
  // goes the wrong way, check these signs and the anchored side in stretchAxis.
  function handleSlimePointerMove(event) {
    if (event.pointerId !== activePointerId) return;
    pullX = (event.clientX - startX) / originalBounds.width * slimeSettings.sensitivity;
    pullY = (event.clientY - startY) / originalBounds.height * slimeSettings.sensitivity;
    noticeDirection();
    stretchSlime();
  }

  function cleanupSlimeInteraction(elastic = false) {
    const id = activePointerId;
    activePointerId = null; // Clear first so a later capture-loss event is harmless.
    surface.classList.remove("is-grabbed");
    // releasePointerCapture gives control back only if the browser still holds it.
    if (id !== null && surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
    resetSlimeShape(elastic);
  }

  // pointerup ends the drag and starts the elastic return. Check this ID match
  // if a released creature stays stretched.
  function handleSlimePointerUp(event) {
    if (event.pointerId === activePointerId) cleanupSlimeInteraction(true);
  }

  // pointercancel resets interruptions. lostpointercapture also handles an
  // unexpected loss of control. Check both if dragging ever gets stuck.
  function interruptSlime(event) {
    if (event.pointerId === activePointerId) cleanupSlimeInteraction();
  }

  function selectSlimeCreature(creature) {
    if (selectedCreature === creature) return;
    if (drawing) {
      cleanupSlimeInteraction();
      drawing.remove();
    }
    selectedCreature = creature;
    drawing = renderSlimeCreature(creature, true);
    followers = drawing.querySelectorAll("[data-slime-follow]");
    surface.append(drawing);
    setFidgetLabel(surface.querySelector(".slime-name"), creature.en, creature.ar);
    for (const choice of choices.children) {
      choice.setAttribute("aria-pressed", String(choice.dataset.creature === creature.id));
    }
  }

  for (const creature of slimeCreatures) {
    const choice = document.createElement("button");
    choice.type = "button";
    choice.dataset.creature = creature.id;
    setFidgetLabel(choice, creature.en, creature.ar);
    choice.prepend(renderSlimeCreature(creature));
    choice.addEventListener("click", () => selectSlimeCreature(creature));
    choices.append(choice);
  }
  selectSlimeCreature(slimeCreatures[0]);

  surface.addEventListener("pointerdown", handleSlimePointerDown);
  surface.addEventListener("pointermove", handleSlimePointerMove);
  surface.addEventListener("pointerup", handleSlimePointerUp);
  surface.addEventListener("pointercancel", interruptSlime);
  surface.addEventListener("lostpointercapture", interruptSlime);

  // Arrow presses build a bounded stretch. Escape or native button activation
  // (Enter, Space or assistive technology) returns the creature to rest.
  surface.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      cleanupSlimeInteraction();
      return;
    }
    if (activePointerId !== null || !event.key.startsWith("Arrow")) return;
    event.preventDefault();
    stopReturn();
    startShape = rest;
    room = measureRoom();
    grabX = grabY = .5;
    const step = .08;
    const limit = 2 * slimeSettings.maxStretch; // Leave room for the resistance curve.
    const dx = Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
    const dy = Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp");
    pullX = Math.max(-limit, Math.min(limit, pullX + dx * step));
    pullY = Math.max(-limit, Math.min(limit, pullY + dy * step));
    stretchSlime();
  });
  surface.addEventListener("click", event => {
    if (event.detail === 0 && activePointerId === null) resetSlimeShape(true);
  });

  // Keep the chosen creature across language changes but end interrupted grabs.
  // Release capture before the shared Back handler removes this visit's panel.
  function cancelSlime() {
    cleanupSlimeInteraction();
  }
  language.addEventListener("click", cancelSlime);
  motion.addEventListener("change", cancelSlime);
  window.addEventListener("blur", cancelSlime);
  back.addEventListener("click", () => {
    cancelSlime();
    language.removeEventListener("click", cancelSlime);
    motion.removeEventListener("change", cancelSlime);
    window.removeEventListener("blur", cancelSlime);
  }, { capture: true, once: true });
}

// Reuse the card title and build only the selected toy.
function renderActivity(activity, display, button) {
  const title = button.querySelector(".station-name").cloneNode(true);
  document.querySelector("#activity-name").replaceChildren(title);
  setFidgetLabel(document.querySelector("#instructions"), activity.en, activity.ar);

  if (activity.id === "bubble") {
    showBubbles(display);
  } else if (activity.id === "gear") {
    showGear(display);
  } else if (activity.id === "toggle") {
    showToggle(display);
  } else if (activity.id === "slime") {
    showSlime(display);
  }
}

// Remove old controls and their listeners before opening another station.
function selectActivity(button, activities) {
  const display = document.querySelector("#activity");
  const status = document.querySelector("#status");
  display.replaceChildren();
  status.hidden = true;
  try {
    const activity = loadActivity(button.dataset.id, activities);
    renderActivity(activity, display, button);
    document.querySelector(".fidget-controls").hidden = true;
    // CSS pairs this station ID with the matching card's miniature scene.
    // If a theme is missing, compare data-station with the card's data-id.
    const screen = document.querySelector(".fidget-screen");
    screen.dataset.station = activity.id;
    screen.hidden = false;
    document.querySelector("#activity-name").focus();
  } catch (error) {
    // Check the console for a missing selector or mismatched station ID.
    console.error(error);
    status.hidden = false;
  }
}

// Start on the chooser. Register navigation once, outside the activity renderers.
function startArcade() {
  const activities = [
    { id: "bubble", en: "Choose a toy and press its bubbles.", ar: "اختر لعبة واضغط على فقاعاتها." },
    { id: "gear", en: "Choose a toy and press it to spin.", ar: "اختر لعبة واضغط عليها لتدور." },
    { id: "toggle", en: "Press the switch to turn it on or off.", ar: "اضغط على المفتاح لتشغيله أو إيقافه." },
    { id: "slime", en: "Grab, stretch and let go!", ar: "أمسك، ومدّد، ثم اترك!" }
  ];
  const controls = document.querySelector(".fidget-controls");
  let lastStation; // Remember where to return keyboard focus.
  controls.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      lastStation = button;
      selectActivity(button, activities);
    });
  });

  // Leaving the play area resets the toy for the next visit.
  document.querySelector("#return-stations").addEventListener("click", () => {
    // Remove the active theme and stop any tube lift before showing the
    // original wooden chooser. The next visit starts with still decorations.
    const screen = document.querySelector(".fidget-screen");
    screen.hidden = true;
    delete screen.dataset.station;
    delete screen.querySelector(".bench-scenery").dataset.lift;
    clearBubbleStage(document.querySelector("#activity .bubble-stage"));
    document.querySelector("#activity").replaceChildren();
    controls.hidden = false;
    lastStation.focus();
  });
}

document.addEventListener("DOMContentLoaded", startArcade, { once: true });

// David stays outside the changing activity panel. If he stops responding,
// check these IDs against fidget.html and the one-time startup call below.
function startWorkshopDavid() {
  const david = document.querySelector("#workshop-david");
  const speech = document.querySelector("#david-speech");
  const message = document.querySelector("#david-message");
  const close = document.querySelector("#david-close");

  // Each entry keeps one thought and its Arabic translation together.
  const messages = [
    { en: "I'm held together by imagination and a few loose screws!", ar: "يجمعني الخيال وبعض البراغي المفكوكة!" },
    { en: "Have you tried turning me upside down?", ar: "هل جربت أن تقلبني رأسًا على عقب؟" },
    { en: "My favorite invention is a smile.", ar: "اختراعي المفضل هو الابتسامة." },
    { en: "No instructions needed. Just play!", ar: "لا حاجة للتعليمات، فقط العب!" },
    { en: "Even little inventors need a break sometimes.", ar: "حتى المخترعون الصغار يحتاجون إلى استراحة أحيانًا." }
  ];
  let nextMessage = 0;

  // Open on demand. Each press advances one message, wrapping after the fifth.
  david.addEventListener("click", () => {
    const thought = messages[nextMessage];
    nextMessage = (nextMessage + 1) % messages.length;
    speech.hidden = false;
    david.setAttribute("aria-expanded", "true");
    // main.js switches these language spans without choosing a new thought.
    setFidgetLabel(message, thought.en, thought.ar);
  });

  // Closing returns keyboard focus to David without disturbing the current toy.
  function closeSpeech() {
    speech.hidden = true;
    david.setAttribute("aria-expanded", "false");
    david.focus();
  }

  close.addEventListener("click", closeSpeech);
  david.closest(".workshop-welcome").addEventListener("keydown", event => {
    if (event.key === "Escape" && !speech.hidden) closeSpeech();
  });
}

// Register once per page, independent of station visits.
document.addEventListener("DOMContentLoaded", startWorkshopDavid, { once: true });

// Keep the Center–Workshop trip in the chosen language. main.js registers its
// toggle first, so its own language state and the translated spans stay in sync.
document.addEventListener("DOMContentLoaded", () => {
  const link = document.querySelector(".center-return");
  const destination = link.getAttribute("href");
  const toggle = document.querySelector("#lang-toggle");
  if (new URLSearchParams(location.search).get("lang") === "ar" && document.documentElement.lang !== "ar") {
    toggle.click();
  }

  // Read the current language after each toggle. Returning to English restores
  // the plain local path without changing other navigation links.
  function updateDestination() {
    const arabic = document.documentElement.lang === "ar";
    link.setAttribute("href", destination + (arabic ? "?lang=ar" : ""));
  }
  updateDestination();
  toggle.addEventListener("click", updateDestination);
}, { once: true });

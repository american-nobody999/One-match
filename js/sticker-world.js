//Don't touch me, dont ever ever touch me. Ever.
//Author:Leslie Brockman
//Date: 12-28-2026


(() => {
  'use strict';
  const find = selector => document.querySelector(selector);
  // Scene management — IDs also identify the inline artwork templates.
  const scenes = [
    { id: 'garden', icon: '🌷', en: 'The Magical Garden', ar: 'الحديقة السحرية', paper: '#ffdfed' },
    { id: 'coast', icon: '🪁', en: 'Under the Palestinian Sky', ar: 'تحت سماء فلسطين', paper: '#d5efff' },
    { id: 'stars', icon: '🪐', en: 'Beyond the Stars', ar: 'ما وراء النجوم', paper: '#e7dcff' },
    { id: 'village', icon: '🫒', en: 'My Little Palestine', ar: 'فلسطيني الصغيرة', paper: '#dbf4d5' },
    { id: 'circus', icon: '🎪', en: 'The Wonderful Circus', ar: 'السيرك العجيب', paper: '#ffebaf' }
  ];

  // Scene state management — independent in-memory collections for Phase 3.
  const sceneState = new Map(scenes.map(({ id }) => [id, { placements: [], undo: [] }]));
  const preview = find('#preview');
  function selectScene(id) {
    if (preview.dataset.scene === id) return;
    cancelGesture();
    const artwork = find('#art-' + id).content.cloneNode(true);
    find('#scene-background').replaceChildren(artwork);
    preview.dataset.scene = id;
    restoreScene();
    find('#scene-name')?.removeAttribute('id');
    document.querySelectorAll('#scenes button').forEach(button => {
      const selected = button.dataset.scene === id;
      button.setAttribute('aria-pressed', selected);
      if (selected) button.lastElementChild.id = 'scene-name';
    });
  }

  scenes.forEach(({ id, icon, en, ar, paper }) => {
    const button = document.createElement('button');
    const name = document.createElement('span');
    name.dataset.ar = ar;
    name.textContent = en;
    button.innerHTML = '<span aria-hidden="true"></span>';
    button.firstChild.textContent = icon;
    button.append(name);
    button.dataset.scene = id;
    button.style.backgroundColor = paper;
    button.addEventListener('click', () => selectScene(id));
    find('#scenes').append(button);
  });

  // Sticker artwork definitions. Only trusted, local markup enters these templates.
  const smile = (x, y) => `<g transform="translate(${x} ${y})" fill="#392e51">
    <circle cx="-10" r="3"/><circle cx="10" r="3"/>
    <path d="M-5 6q5 6 10 0" fill="none" stroke="#392e51" stroke-width="2.5"/></g>`;
  const rays = (count, shape) => Array.from({ length: count }, (_, i) =>
    `<g transform="rotate(${360 * i / count} 50 50)">${shape}</g>`).join('');
  const premadeArtwork = [
    ['dolphin', 'Dolphin', 'دلفين', `
      <path fill="#438cc6" d="M42 31Q39 15 22 13Q46 5 54 28M23 68Q7 63 6 83Q19 82 24 77Q26 90 40 89Q39 73 23 68"/>
      <path fill="#63c8ea" d="M20 75C9 22 61 5 80 37Q96 37 93 46Q90 57 66 55Q38 51 25 75Z"/>
      <path fill="#daffff" d="M25 73Q39 39 73 49L91 49Q84 58 63 55Q38 55 25 73"/>
      <path fill="#438cc6" d="M46 45Q49 63 69 66L58 48"/><circle cx="66" cy="35" r="4" fill="#273856"/>`],
    ['frog', 'Frog', 'ضفدع', `
      <ellipse cx="50" cy="73" rx="42" ry="15" fill="#479c64"/>
      <circle cx="50" cy="64" r="26" fill="#ace466"/>
      <g fill="#70ce6a"><rect x="12" y="26" width="76" height="41" rx="21"/>
      <circle cx="29" cy="29" r="18"/><circle cx="71" cy="29" r="18"/></g>
      <g fill="white"><circle cx="29" cy="28" r="12"/><circle cx="71" cy="28" r="12"/></g>
      <g fill="#352e4a"><circle cx="31" cy="29" r="6"/><circle cx="69" cy="29" r="6"/></g>
      <path d="M33 48Q50 66 67 48" stroke="#276349" stroke-width="4" fill="none"/>`],
    ['cat', 'Cat', 'قطة', `
      <path fill="#ffad54" d="M13 51L12 12L36 27Q50 23 64 27L88 12L87 51Q98 88 50 89Q2 88 13 51"/>
      <path fill="#ef7876" d="M20 25L31 33L20 40M80 25L69 33L80 40"/>
      <ellipse fill="#ffe6bd" cx="50" cy="67" rx="24" ry="15"/>${smile(50,54)}
      <path stroke="#935540" stroke-width="3" d="M27 62L7 58M27 68L8 72M73 62L93 58M73 68L92 72M50 29v10M42 30v6M58 30v6"/>`],
    ['butterfly', 'Butterfly', 'فراشة', `
      <path fill="#bb73d6" d="M50 45C-6-28 1 58 25 55C-4 82 41 105 50 63C59 105 104 82 75 55C99 58 106-28 50 45"/>
      <g fill="#ffc56d"><circle cx="25" cy="35" r="10"/><circle cx="75" cy="35" r="10"/></g>
      <g fill="#ffb3dc"><circle cx="31" cy="70" r="8"/><circle cx="69" cy="70" r="8"/></g>
      <path d="M37 13Q50 17 50 45Q50 17 63 13" fill="none" stroke="#553e78" stroke-width="4"/>
      <rect x="44" y="34" width="12" height="44" rx="6" fill="#553e78"/>`],
    ['bird', 'Bird', 'عصفور', `
      <path fill="#f5a339" d="M68 28L94 39L69 46M39 72H46V92H39M56 72H63V92H56"/>
      <path fill="#42bbbc" d="M7 49L31 54C29-1 87-1 80 48Q75 91 34 79Q16 74 7 49"/>
      <path fill="#96e6ce" d="M24 46Q43 80 60 54Q54 39 24 46"/><circle cx="66" cy="31" r="4"/>`],
    ['sunflower', 'Sunflower', 'دوّار الشمس', `
      <path fill="#53ac68" d="M46 93V58H54V82Q63 65 82 69Q75 91 46 93"/>
      <g transform="translate(6 1) scale(.88)">
        ${rays(12,'<ellipse cx="50" cy="25" rx="11" ry="17" fill="#ffbd33"/>')}
        <circle cx="50" cy="50" r="24" fill="#bc7342"/>${smile(50,47)}</g>`],
    ['olive', 'Olive branch', 'غصن زيتون', `
      <path stroke="#88643c" stroke-width="6" fill="none" d="M14 89Q49 70 76 23"/>
      <path fill="#77ab53" d="M34 74Q6 69 12 38Q39 53 34 74M51 56Q27 44 39 15Q60 32 51 56M63 42Q58 14 89 8Q90 32 63 42M53 55Q69 33 93 46Q79 65 53 55M31 77Q63 60 78 80Q60 96 31 77"/>
      <g fill="#514066"><ellipse cx="34" cy="58" rx="8" ry="11"/><ellipse cx="63" cy="64" rx="8" ry="11"/></g>`],
    ['tree', 'Tree', 'شجرة', `
      <path fill="#a46c43" d="M37 92Q48 63 32 42H67Q52 66 64 92"/>
      <path fill="#50b77d" d="M50 63C4 86-4 35 23 33C21 0 78 0 77 33C104 35 96 86 50 63"/>
      <circle cx="48" cy="30" r="20" fill="#87d573"/>
      <g fill="#ff755f"><circle cx="28" cy="46" r="7"/><circle cx="55" cy="26" r="7"/><circle cx="72" cy="50" r="7"/></g>`],
    ['rainbow', 'Rainbow', 'قوس قزح', `
      <g fill="none" stroke-width="9">${['#f77687','#ffb947','#ffdf62','#61c590','#68aff0','#9667c2'].map((color,i) =>
        `<path stroke="${color}" d="M${10+i*7} 68a${40-i*7} ${40-i*7} 0 0 1 ${80-i*14} 0"/>`).join('')}</g>
      <g fill="#daf4ff"><ellipse cx="21" cy="70" rx="16" ry="10"/><ellipse cx="79" cy="70" rx="16" ry="10"/></g>`],
    ['sun', 'Sun', 'شمس', `
      ${rays(12,'<path d="M50 9V16" stroke="#fa9739" stroke-width="7"/>')}
      <circle cx="50" cy="50" r="29" fill="#ffda47"/>${smile(50,48)}`],
    ['moon', 'Moon', 'قمر', `
      <path fill="#ffdb70" d="M61 9A41 41 0 1 0 91 63Q55 77 45 42Q42 22 61 9"/>
      <path fill="#ac85e4" d="M72 15L77 29L90 34L77 39L72 53L67 39L54 34L67 29Z"/>
      ${smile(36,58)}`],
    ['star', 'Star', 'نجمة', `
      <path fill="#ffcf44" stroke="#ffcf44" stroke-width="7" d="M50 11L62 36L89 40L69 59L74 87L50 74L26 87L31 59L11 40L38 36Z"/>${smile(50,49)}`],
    ['cloud', 'Cloud', 'غيمة', `
      <path fill="#a0dafa" d="M24 78C0 77 2 42 23 42C22 11 69 9 72 40C99 38 102 76 76 78Z"/>
      <path fill="#d7f5ff" d="M17 54Q15 45 30 45C28 22 59 17 66 42Q45 35 39 53Z"/>${smile(52,57)}`],
    ['heart', 'Heart', 'قلب', `
      <path fill="#ed5580" d="M50 89C-44 26 46-9 50 35C54-9 144 26 50 89"/>
      <path d="M22 40Q22 30 32 30" stroke="#ffb0ca" stroke-width="7" fill="none"/>${smile(50,51)}`],
    ['peace', 'Peace sign', 'رمز السلام', `
      <g stroke="#9263cb" stroke-width="10" fill="none"><circle cx="50" cy="50" r="37"/>
      <path d="M50 13V87M24 76L50 50L76 76"/></g>`],
    ['flag', 'Palestinian flag', 'علم فلسطين', `
      <path fill="#000" d="M8 29H92V43H8Z"/><path fill="#fff" d="M8 43H92V57H8Z"/>
      <path fill="#009736" d="M8 57H92V71H8Z"/><path fill="#ee2a35" d="M8 29L36 50L8 71Z"/>`],
    ['sailboat', 'Sailboat', 'قارب شراعي', `
      <path d="M50 11V74" stroke="#6e4b75" stroke-width="5"/>
      <path fill="#f97970" d="M45 15L12 61H45Z"/><path fill="#ffc349" d="M55 25Q79 39 85 61H55Z"/>
      <path fill="#3989bf" d="M8 68H92L74 86H26Z"/><path stroke="#62d6d2" stroke-width="5" d="M19 90H81"/>`],
    ['balloon', 'Balloon', 'بالون', `
      <path stroke="#825485" stroke-width="3" fill="none" d="M50 57C32 75 68 77 47 92"/>
      <path fill="#f35d87" d="M48 62C-5-8 105-8 52 62L58 69H42Z"/>
      <path d="M36 32Q35 22 45 20" stroke="#ffcede" stroke-width="6" fill="none"/>`],
    ['house', 'House', 'بيت', `
      <rect x="17" y="40" width="66" height="48" rx="5" fill="#ffcf78"/>
      <path fill="#df6468" stroke="#df6468" stroke-width="6" d="M10 46L50 12L90 46Z"/>
      <path fill="#5e629e" d="M31 88V66a9 9 0 0 1 18 0V88Z"/>
      <rect x="58" y="57" width="15" height="15" rx="3" fill="#50babc" stroke="white" stroke-width="3"/>`],
    ['david', 'Little David robot', 'الروبوت ديفيد الصغير', `
      <path stroke="#40536c" stroke-width="6" d="M50 10V27M36 78V90H27M64 78V90H73M27 64L13 74M73 64L89 51"/>
      <circle cx="50" cy="10" r="6" fill="#63c6b3"/>
      <rect x="26" y="51" width="48" height="31" rx="9" fill="#df9462"/>
      <rect x="14" y="19" width="72" height="43" rx="15" fill="#efa76c"/>
      <rect x="21" y="25" width="58" height="31" rx="12" fill="#283f57"/>
      <path stroke="#acf1dc" stroke-width="5" d="M37 35v5M63 35v5"/>
      <path stroke="#fff4df" stroke-width="3" fill="none" d="M44 46q6 6 12 0"/>
      <circle cx="50" cy="72" r="6" fill="#f4d66d"/>`]
  ];

  // Custom sticker integration — register a DOM factory, never user-supplied markup.
  const definitions = new Map();
  const tray = find('#tray');
  const personal = find('#personal');
  const collectionButtons = () => document.querySelectorAll('#tray [data-art], #personal [data-art]');
  const layer = find('#sticker-layer');
  const marker = find('#placement');
  const toolbar = find('.tools');
  const state = () => sceneState.get(preview.dataset.scene);
  const arabic = () => document.documentElement.lang === 'ar';
  const nodes = new Map();
  // The active scene lives on preview.dataset.scene. Only instance IDs are scene-local selections.
  let selectedId = null;
  const selectedInstance = () => state().placements.find(item => item.id === selectedId);
  let pending = null;
  let gesture = null;
  let nextId = 1;
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

  // Sticker collection rendering
  function registerSticker(definition, collection) {
    definitions.set(definition.id, definition);
    const button = document.createElement('button');
    button.dataset.art = definition.id;
    button.setAttribute('aria-pressed', 'false');
    button.append(definition.render());
    labelSticker(button, definition.id);
    collection.append(button);
  }

  function labelSticker(button, key) {
    const art = definitions.get(key);
    button.title = arabic() ? art.ar : art.en;
    button.setAttribute('aria-label', button.title);
  }

  function artwork(key) {
    return definitions.get(key).render();
  }

  premadeArtwork.forEach(([id, en, ar, drawing]) => {
    const template = document.createElement('template');
    template.innerHTML = `<svg class="sticker-art" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <g filter="url(#die-cut)" stroke-linecap="round" stroke-linejoin="round">${drawing}</g></svg>`;
    registerSticker({ id, en, ar, render: () => template.content.cloneNode(true) }, tray);
  });

  // Sticker instances — size is a percentage of scene width. Reserve rotated corners.
  function bounded(item) {
    const size = clamp(item.size, 8, 32);
    const angle = item.rotation * Math.PI / 180;
    const margin = size / 200 * (Math.abs(Math.cos(angle)) + Math.abs(Math.sin(angle)));
    return { ...item, size, x: clamp(item.x, margin, 1 - margin),
      y: clamp(item.y, margin * 1.6, 1 - margin * 1.6) };
  }

  function position(button, item) {
    button.style.left = item.x * 100 + '%';
    button.style.top = item.y * 100 + '%';
    button.style.width = item.size + '%';
    button.style.setProperty('--diameter', item.size + 'cqw');
    button.style.setProperty('--angle', item.rotation + 'deg');
  }

  function place(key, point, source = {}) {
    const item = bounded({ size: 16, rotation: 0, ...source, ...point, key, id: nextId++ });
    commit(null, item);
  }

  // Scene rendering preserves button identity and keyboard focus for edits.
  function mount(item, index) {
    const button = document.createElement('button');
    button.dataset.instance = item.id;
    button.append(definitions.get(item.key).render());
    labelSticker(button, item.key);
    position(button, item);
    nodes.set(item.id, button);
    layer.insertBefore(button, layer.children[index + 1] || null);
  }

  function restoreScene() {
    nodes.forEach(button => button.remove());
    nodes.clear();
    state().placements.forEach(mount);
    select(null);
  }

  // Undo history — one reversible change at its original stacking index.
  function applyChange(index, previous, next) {
    const items = state().placements;
    if (!next) {
      items.splice(index, 1);
      nodes.get(previous.id).remove();
      nodes.delete(previous.id);
    } else if (!previous) {
      items.splice(index, 0, next);
      mount(next, index);
    } else {
      items[index] = next;
      position(nodes.get(next.id), next);
    }
    select(next);
  }

  function commit(before, after) {
    const { placements, undo } = state();
    // New instances append even when the toolbar has another instance selected.
    const index = before ? placements.findIndex(item => item.id === before.id) : placements.length;
    if (index < 0) return;
    undo.push({ index, before, after });
    applyChange(index, before, after);
  }

  // Selection management
  let cursor = { x: .5, y: .5, size: 16, rotation: 0 };
  function setPending(key) {
    pending = key;
    for (const button of collectionButtons()) {
      button.setAttribute('aria-pressed', button.dataset.art === key);
    }
  }

  function select(item) {
    selectedId = item?.id ?? null;
    nodes.forEach((button, id) => button.setAttribute('aria-pressed', id === selectedId));
    marker.hidden = !pending || !!item;
    marker.replaceChildren();
    if (!marker.hidden) {
      marker.append(definitions.get(pending).render());
      position(marker, cursor);
    }
    for (const button of toolbar.children) {
      const command = button.dataset.command;
      button.disabled = command === 'undo' ? !state().undo.length :
        !item || (command === 'smaller' && item.size <= 8) || (command === 'larger' && item.size >= 32);
    }
  }

  function choose(button, keyboard) {
    setPending(button.dataset.art);
    select(null);
    if (keyboard && pending) marker.focus();
  }

  // Sticker transformations
  function move(item, point) {
    const next = bounded({ ...item, ...point });
    if (item.x !== next.x || item.y !== next.y) commit(item, next);
    else position(nodes.get(item.id), item);
  }

  function command(action) {
    cancelGesture();
    if (action === 'undo') {
      const change = state().undo.pop();
      if (change) applyChange(change.index, change.after, change.before);
      return;
    }
    const item = selectedInstance();
    if (!item) return;
    switch (action) {
      case 'remove': commit(item, null); break;
      case 'copy':
        place(item.key, { x: item.x + (item.x > .5 ? -.05 : .05),
          y: item.y + (item.y > .5 ? -.08 : .08) }, item);
        break;
      case 'rotate': commit(item, bounded({ ...item, rotation: (item.rotation + 15) % 360 })); break;
      case 'smaller':
      case 'larger': {
        const next = bounded({ ...item, size: item.size + (action === 'larger' ? 2 : -2) });
        if (next.size !== item.size) commit(item, next);
        break;
      }
    }
  }

  // Shared board coordinates and instance lookup.
  function coordinates(event) {
    const rect = layer.getBoundingClientRect();
    return { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
  }

  function instanceFor(target) {
    const id = Number(target.closest('[data-instance]')?.dataset.instance);
    return state().placements.find(item => item.id === id);
  }

  // Pointer gestures have one owner and one completion path.
  function begin(event) {
    if (!event.isPrimary || event.button !== 0 || gesture) return;

    const target = event.target.closest('[data-art], [data-instance]');
    const item = target ? instanceFor(target) : null;
    const key = target?.dataset.art;
    const onBoard = layer.contains(event.target);

    if (!key && !onBoard) return;

    const point = coordinates(event);

    gesture = {
      target: target || layer,
      item,
      key,
      onBoard,
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dx: item ? item.x - point.x : 0,
      dy: item ? item.y - point.y : 0
    };

    if (key) choose(target, false);

    if (key || item) {
      try {
        gesture.target.setPointerCapture(event.pointerId);
      } catch (_) {
        // Document listeners remain active.
      }
    }
  }

  function destination(g, event) {
    const point = coordinates(event);

    return {
      x: point.x + g.dx,
      y: point.y + g.dy
    };
  }

  function track(event) {
    const g = gesture;

    if (!g || event.pointerId !== g.id || (!g.key && !g.item)) return;

    if (
      !g.drag &&
      Math.hypot(
        event.clientX - g.startX,
        event.clientY - g.startY
      ) < 6
    ) return;

    g.drag = true;

    if (g.key) {
      if (!g.ghost) {
        g.ghost = document.createElement('div');
        g.ghost.className = 'drag-copy';
        g.ghost.append(artwork(g.key));
        document.body.append(g.ghost);
      }

      g.ghost.style.width = layer.clientWidth * .16 + 'px';
      g.ghost.style.left = event.clientX + 'px';
      g.ghost.style.top = event.clientY + 'px';

    } else {
      position(
        g.target,
        bounded({
          ...g.item,
          ...destination(g, event)
        })
      );
    }
  }

  function cancelGesture(event) {
    const g = gesture;

    if (!g || (event && event.pointerId !== g.id)) return;

    gesture = null;

    g.ghost?.remove();

    if (g.item && g.drag) {
      position(g.target, g.item);
    }

    if (g.target.hasPointerCapture?.(g.id)) {
      g.target.releasePointerCapture(g.id);
    }
  }

  function finish(event) {
    const g = gesture;

    if (!g || event.pointerId !== g.id) return;

    const point = coordinates(event);

    const inside =
      point.x >= 0 &&
      point.x <= 1 &&
      point.y >= 0 &&
      point.y <= 1;

    const dragged =
      g.drag ||
      Math.hypot(
        event.clientX - g.startX,
        event.clientY - g.startY
      ) >= 6;

    cancelGesture();

    if (g.key) {
      if (inside) {
        place(g.key, point);
      }

    } else if (g.item && dragged) {
      select(g.item);
      move(g.item, destination(g, event));

    } else if (inside && g.onBoard) {
      if (pending) {
        place(pending, point);
      } else {
        select(g.item ?? null);
      }
    }
  }

  for (const surface of [tray, personal, layer]) {
    surface.addEventListener('pointerdown', begin);
  }

  document.addEventListener('pointermove', track);
  document.addEventListener('pointerup', finish);
  document.addEventListener('pointercancel', cancelGesture);

  window.addEventListener('blur', () => cancelGesture());

  // Keyboard and assistive activation.
  // Pointer actions are already completed above.
  function activateThumbnail(event) {
    const button = event.target.closest('[data-art]');

    if (button && event.detail === 0) {
      choose(button, true);
    }
  }

  tray.addEventListener('click', activateThumbnail);
  personal.addEventListener('click', activateThumbnail);

  layer.addEventListener('click', event => {
    if (event.detail !== 0) return;

    if (event.target === marker && pending) {
      place(pending, cursor);
      nodes.get(selectedId)?.focus();
    } else {
      select(instanceFor(event.target) ?? null);
    }
  });

  const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  layer.addEventListener('keydown', event => {
    if (gesture || event.altKey || event.ctrlKey || event.metaKey) return;
    const item = state().placements.find(i => i.id === Number(event.target.dataset.instance));
    const direction = directions[event.key];
    if (direction) {
      event.preventDefault();
      const origin = item || cursor;
      const step = event.shiftKey ? .05 : .01;
      const point = { x: origin.x + direction[0] * step, y: origin.y + direction[1] * step * 1.6 };
      if (item) {
        select(item);
        move(item, point);
      } else {
        cursor = bounded({ ...cursor, ...point });
        position(marker, cursor);
      }
    } else if (item && ['Delete', 'Backspace', '+', '-', '=', 'r', 'R'].includes(event.key)) {
      event.preventDefault();
      select(item);
      command(({ '+': 'larger', '=': 'larger', '-': 'smaller', r: 'rotate', R: 'rotate' })[event.key] || 'remove');
      if (selectedId === null) toolbar.lastElementChild.focus();
    }
  });
  document.addEventListener('keydown', event => {
    if (find('dialog').open) return;
    if (event.key === 'Escape') {
      cancelGesture();
      if (pending) find('[data-art][aria-pressed="true"]')?.focus();
      setPending(null);
      select(null);
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z' && !event.shiftKey) {
      event.preventDefault();
      command('undo');
    }
  });

  function addTool(parent, icon, en, ar) {
    const button = document.createElement('button');
    button.disabled = true;
    button.textContent = icon;
    button.setAttribute('aria-label', en);
    button.dataset.label = ar;
    find(parent).append(button);
    return button;
  }
  const undo = ['↶', 'Undo', 'تراجع'];
  [
    ['−', 'Shrink', 'تصغير'], ['+', 'Enlarge', 'تكبير'],
    ['↻', 'Rotate', 'تدوير'], ['⧉', 'Duplicate', 'نسخ'],
    ['🗑', 'Remove', 'حذف'], undo
  ].forEach((tool, index) => {
    const button = addTool('.tools', ...tool);
    button.dataset.command = ['smaller', 'larger', 'rotate', 'copy', 'remove', 'undo'][index];
  });
  toolbar.addEventListener('click', event => {
    const button = event.target.closest('[data-command]');
    if (!button || button.disabled) return;
    command(button.dataset.command);
    if (button.disabled && event.detail === 0) {
      (nodes.get(selectedId) || toolbar.querySelector(':enabled') || tray.firstElementChild).focus();
    }
  });
  selectScene(scenes[0].id);

  // Personal collection — retain artwork referenced by live scenes or undo records.
  let customNumber = 0;
  function addPersonalSticker(png) {
    const number = ++customNumber;
    const id = 'custom-' + number;
    const row = document.createElement('div');
    registerSticker({
      id, en: 'My sticker ' + number, ar: 'ملصقي ' + number,
      render() {
        const image = new Image();
        image.className = 'sticker-art';
        image.alt = '';
        image.draggable = false;
        image.src = png;
        return image;
      }
    }, row);

    const remove = document.createElement('button');
    remove.textContent = '×';
    remove.dataset.original = 'Remove sticker ' + number + ' from My stickers';
    remove.dataset.label = 'إزالة الملصق ' + number + ' من ملصقاتي';
    remove.title = arabic() ? remove.dataset.label : remove.dataset.original;
    remove.setAttribute('aria-label', remove.title);
    remove.addEventListener('click', () => {
      if (gesture?.key === id) cancelGesture();
      if (pending === id) {
        setPending(null);
        select(selectedInstance());
      }
      row.remove();
      const used = Array.from(sceneState.values()).some(scene =>
        scene.placements.some(item => item.key === id) ||
        scene.undo.some(change => change.before?.key === id || change.after?.key === id));
      if (!used) definitions.delete(id);
      (personal.querySelector('[data-art]') || find('#open')).focus();
    });
    row.append(remove);
    personal.append(row);
    return row.firstElementChild;
  }

  // Workshop — stable backing resolution keeps the draft intact across CSS resizes.
  function initWorkshop() {
    const dialog = find('dialog');
    const canvas = dialog.querySelector('canvas');
    const message = find('#drawing-status');
    const scale = clamp(window.devicePixelRatio || 1, 1, 2);
    canvas.width = Math.round(640 * scale);
    canvas.height = Math.round(400 * scale);
    const ctx = canvas.getContext('2d');
    const base = document.createElement('canvas');
    base.width = canvas.width;
    base.height = canvas.height;
    const baseContext = base.getContext('2d');
    const history = [];
    const future = [];
    let active = null;
    let color = '#803cb8';
    let size = 14;
    let erasing = false;
    const eraserWidth = 36;

    // Palette and tools use the same bilingual labelling as the scene toolbar.
    const swatches = [
      ['#eb343f', 'Red', 'أحمر'], ['#ff8825', 'Orange', 'برتقالي'],
      ['#ffda25', 'Yellow', 'أصفر'], ['#9cdd27', 'Lime green', 'أخضر ليموني'],
      ['#299545', 'Green', 'أخضر'], ['#009c96', 'Teal', 'أخضر مزرق'],
      ['#66c7fa', 'Light blue', 'أزرق فاتح'], ['#2346a3', 'Dark blue', 'أزرق داكن'],
      ['#803cb8', 'Purple', 'بنفسجي'], ['#c7a6f9', 'Lavender', 'بنفسجي فاتح'],
      ['#f572ac', 'Pink', 'وردي'], ['#945431', 'Brown', 'بني'],
      ['#ffbc93', 'Peach', 'خوخي'], ['#8c9099', 'Gray', 'رمادي'],
      ['#17151b', 'Black', 'أسود'], ['#ffffff', 'White', 'أبيض']
    ];
    function tool(parent, labels, action) {
      const button = addTool(parent, ...labels);
      button.disabled = false;
      button.addEventListener('click', () => {
        if (active) return;
        message.textContent = '';
        action();
        updateTools();
      });
      return button;
    }
    const colors = swatches.map(([hex, en, ar]) => {
      const button = tool('#palette', ['', en, ar], () => {
        color = hex;
        erasing = false;
      });
      button.style.setProperty('--swatch', hex);
      return button;
    });
    const brushes = [
      [5, 'Small brush', 'فرشاة صغيرة'], [14, 'Medium brush', 'فرشاة متوسطة'],
      [32, 'Large brush', 'فرشاة كبيرة']
    ].map(([width, en, ar]) => {
      const button = tool('#brushes', ['', en, ar], () => {
        size = width;
        erasing = false;
      });
      button.dataset.size = width;
      button.style.setProperty('--dot', width + 'px');
      return button;
    });
    const eraser = tool('#brushes', ['', 'Eraser', 'ممحاة'], () => { erasing = !erasing; });
    eraser.innerHTML = `<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <g stroke="#51316e" stroke-width="2" stroke-linejoin="round">
        <path fill="#f58ba8" d="M11 13 21 3Q23 1 25 3L30 8Q32 10 30 12L20 22Z"/>
        <path fill="#b6defa" d="M11 13 20 22 14 28H9L3 22Q2 21 4 19Z"/>
        <path d="M14 28H29" stroke-linecap="round"/>
      </g>
    </svg>`;
    const back = tool('#brushes', undo, () => {
      future.push(history.pop());
      replay();
    });
    const forward = tool('#brushes', ['↷', 'Redo', 'إعادة'], () => {
      const stroke = future.pop();
      history.push(stroke);
      paint(ctx, stroke);
    });
    const clear = tool('#brushes', ['🗑', 'Clear drawing', 'مسح الرسم'], () => {
      if (bounds() && window.confirm(arabic() ? 'هل تريد مسح الرسم؟' : 'Clear this drawing?')) {
        const stroke = { clear: true };
        paint(ctx, stroke);
        remember(stroke);
      }
    });

    function updateTools() {
      colors.forEach((button, i) => button.setAttribute('aria-pressed', !erasing && color === swatches[i][0]));
      brushes.forEach(button => button.setAttribute('aria-pressed', !erasing && size === Number(button.dataset.size)));
      eraser.setAttribute('aria-pressed', erasing);
      back.disabled = !history.length;
      forward.disabled = !future.length;
      clear.disabled = !history.length && !hasBase;
    }

    // Replayable strokes. Flatten older commands into one transparent bitmap.
    let hasBase = false;
    function remember(stroke) {
      history.push(stroke);
      future.length = 0;
      if (history.length > 40) {
        paint(baseContext, history.shift());
        hasBase = true;
      }
    }
    function replay() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(base, 0, 0);
      history.forEach(stroke => paint(ctx, stroke));
    }
    function paint(context, stroke, start = 0) {
      if (stroke.clear) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      context.save();
      context.globalCompositeOperation = stroke.erasing ? 'destination-out' : 'source-over';
      context.fillStyle = context.strokeStyle = stroke.color;
      context.lineWidth = stroke.width;
      context.lineCap = context.lineJoin = 'round';
      for (let i = start; i < stroke.points.length; i++) {
        const point = stroke.points[i];
        context.beginPath();
        if (i === 0) {
          context.arc(point.x, point.y, stroke.width / 2, 0, 2 * Math.PI);
          context.fill();
        } else {
          const previous = stroke.points[i - 1];
          context.moveTo(previous.x, previous.y);
          context.lineTo(point.x, point.y);
          context.stroke();
        }
      }
      context.restore();
    }

    // Keep sampled points even if drawing is interrupted.
    function sample(event) {
      if (!active || active.id !== event.pointerId) return;
      const rect = canvas.getBoundingClientRect();
      const x = (event.clientX - rect.left) * canvas.width / rect.width;
      const y = (event.clientY - rect.top) * canvas.height / rect.height;
      const points = active.stroke.points;
      const last = points[points.length - 1];
      if (last && Math.hypot(last.x - x, last.y - y) < .5) return;
      points.push({ x, y });
      paint(ctx, active.stroke, points.length - 1);
    }
    function stop(event, complete = true) {
      if (!active || (event && active.id !== event.pointerId)) return;

      if (complete && event?.type === 'pointerup') {
        sample(event);
      }

      const { id, stroke } = active;

      active = null;

      // Preserve artwork before releasing pointer capture.
      if (stroke.points.length > 0) {
        remember(stroke);
      }

      if (canvas.hasPointerCapture(id)) {
        canvas.releasePointerCapture(id);
      }

      updateTools();
    }

    canvas.addEventListener('pointerdown', event => {
      if (active || !event.isPrimary || event.button !== 0) return;

      event.preventDefault();
      message.textContent = '';

      active = {
        id: event.pointerId,
        stroke: {
          color,
          erasing,
          width: (erasing ? eraserWidth : size) * scale,
          points: []
        }
      };

      try {
        canvas.setPointerCapture(event.pointerId);
      } catch (_) {
        // Drawing can continue without pointer capture.
      }

      sample(event);
    });

    canvas.addEventListener('pointermove', sample);

    document.addEventListener('pointerup', event => {
      stop(event, true);
    });

    canvas.addEventListener('pointercancel', event => {
      stop(event, false);
    });

    canvas.addEventListener('lostpointercapture', event => {
      stop(event, false);
    });

    window.addEventListener('blur', () => stop());
    dialog.addEventListener('close', () => stop());

    find('#open').addEventListener('click', () => {
      cancelGesture();
      message.textContent = '';
      dialog.showModal();
    });

    // Check alpha only, so white ink is visible and fully erased art is empty.
    function bounds() {
      const { width, height } = canvas;
      const pixels = ctx.getImageData(0, 0, width, height).data;
      let left = width, top = height, right = -1, bottom = -1;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (!pixels[(y * width + x) * 4 + 3]) continue;
          left = Math.min(left, x);
          top = Math.min(top, y);
          right = Math.max(right, x);
          bottom = Math.max(bottom, y);
        }
      }
      return right < 0 ? null : { left, top, width: right - left + 1, height: bottom - top + 1 };
    }

    find('#create').addEventListener('click', () => {
      if (active) return;
      let thumbnail;
      try {
        const box = bounds();
        if (!box) {
          message.textContent = arabic() ? 'ارسم شيئًا أولًا' : 'Draw something first';
          return;
        }
        const padding = Math.max(1, Math.ceil(Math.max(box.width, box.height) * .04));
        const crop = document.createElement('canvas');
        crop.width = box.width + padding * 2;
        crop.height = box.height + padding * 2;
        crop.getContext('2d').drawImage(canvas, box.left, box.top, box.width, box.height,
          padding, padding, box.width, box.height);
        const png = crop.toDataURL('image/png');
        if (!png.startsWith('data:image/png;base64,')) throw new Error('PNG export failed');
        thumbnail = addPersonalSticker(png);
      } catch {
        message.textContent = arabic() ? 'تعذّر إنشاء الملصق. حاول مجددًا.' : 'Couldn’t create the sticker. Please try again.';
        return;
      }
      history.length = future.length = 0;
      baseContext.clearRect(0, 0, base.width, base.height);
      hasBase = false;
      replay();
      updateTools();
      dialog.close();
      thumbnail.focus({ preventScroll: true });
      personal.scrollTop = personal.scrollHeight;
    });
    updateTools();
  }
  initWorkshop();

  // Match the Center's language query and return link.
  function setLanguage(arabic) {
    const root = document.documentElement;
    root.lang = arabic ? 'ar' : 'en';
    root.dir = arabic ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar]').forEach(node => {
      node.dataset.en ??= node.textContent;
      node.textContent = arabic ? node.dataset.ar : node.dataset.en;
    });
    document.querySelectorAll('[data-label]').forEach(node => {
      node.dataset.original ??= node.getAttribute('aria-label');
      const label = arabic ? node.dataset.label : node.dataset.original;
      node.setAttribute('aria-label', label);
      if (node.matches('button')) node.title = label;
    });
    for (const button of collectionButtons()) labelSticker(button, button.dataset.art);
    state().placements.forEach(item => labelSticker(nodes.get(item.id), item.key));
    document.title = find('h1').textContent;
    find('#language').lang = arabic ? 'en' : 'ar';
    find('#language').textContent = arabic ? 'English' : 'العربية';
    find('#back').href = arabic ? 'gaza-center.html?lang=ar' : 'gaza-center.html';
  }
  setLanguage(new URLSearchParams(location.search).get('lang') === 'ar');
  find('#language').addEventListener('click', () => setLanguage(document.documentElement.lang !== 'ar'));
})();

//Author:Leslie Brockman
//12-29-2026
//Bilal game interaction script

(() => {
  'use strict';

  // Aid item definitions correspond to the local SVG symbols.
  const supplies = [
    { id: 'bread', en: 'Bread', ar: 'خبز', tint: '#ffe1ac' },
    { id: 'water', en: 'Water', ar: 'ماء', tint: '#bceaff' },
    { id: 'tin', en: 'Canned food', ar: 'طعام معلّب', tint: '#ffdbc1' },
    { id: 'blanket', en: 'Blankets', ar: 'بطانيات', tint: '#e3d3ff' },
    { id: 'kit', en: 'Medical supplies', ar: 'مستلزمات طبية', tint: '#ffd5da' },
    { id: 'bear', en: "Children's toys", ar: 'ألعاب أطفال', tint: '#ffe9b9' },
    { id: 'clean', en: 'Cleaning supplies', ar: 'مواد تنظيف', tint: '#c6f3dc' },
    { id: 'school', en: 'School materials', ar: 'مستلزمات مدرسية', tint: '#cdddfa' },
    { id: 'palestine-flag', en: 'Palestine flag', ar: 'علم فلسطين', tint: '#cef1e6' },
    { id: 'peace-sign', en: 'Peace sign', ar: 'رمز السلام', tint: '#ebddff' },
    { id: 'shoes', en: 'Shoes', ar: 'أحذية', tint: '#ffdadd' },
    { id: 'shelter', en: 'Shelter supplies', ar: 'مستلزمات الإيواء', tint: '#ffedb2' },
    { id: 'baby', en: 'Baby supplies', ar: 'مستلزمات الرضّع', tint: '#fce3f2' },
    { id: 'vegetables', en: 'Fresh vegetables', ar: 'خضروات طازجة', tint: '#dff5b9' },
    { id: 'oil', en: 'Olive oil', ar: 'زيت الزيتون', tint: '#ffeaaa' }
  ];

  const side = 6;
  const cells = Array(side * side);
  const board = document.querySelector('#board');
  const progress = document.querySelector('#progress');
  const guide = document.querySelector('#guide');
  const instructions = { en: guide.textContent, ar: guide.dataset.ar };
  const reshuffled = {
    en: 'No moves left. We shuffled the supplies and kept your progress.',
    ar: 'لم تبقَ حركات ممكنة. خلطنا الإمدادات وحافظنا على تقدّمك.'
  };
  let selected = null;
  let total = 0;
  let resolving = false;

  // The final five supplies unlock in medal order. Rotate older items after each box.
  const poolSize = 10;
  const hint = document.querySelector('#hint');
  const discoveryList = document.querySelector('#supply-list');
  function activePool() {
    const unlocked = earnedFor(total).length;
    if (!unlocked) return Array.from({ length: poolSize }, (_, i) => i);
    const newest = poolSize + unlocked - 1;
    const start = boxesFor(total) % newest;
    return [newest, ...Array.from({ length: poolSize - 1 }, (_, i) => (start + i) % newest)];
  }
  const pick = types => types[Math.floor(Math.random() * types.length)];
  const row = i => Math.floor(i / side);
  const column = i => i % side;

  // Adjacency excludes diagonals and wrapping between consecutive rows.
  function adjacent(a, b) {
    return Math.abs(row(a) - row(b)) + Math.abs(column(a) - column(b)) === 1;
  }

  function swap(a, b) {
    [cells[a], cells[b]] = [cells[b], cells[a]];
  }

  // Every longer run contains overlapping triples. Count intersections once.
  function findMatches() {
    const matches = new Set();
    for (let i = 0; i < cells.length; i++) {
      if (cells[i] == null) continue;
      for (const step of [1, side]) {
        if (step === 1 && column(i) > side - 3) continue;
        if (cells[i] === cells[i + step] && cells[i] === cells[i + 2 * step]) {
          matches.add(i).add(i + step).add(i + 2 * step);
        }
      }
    }
    return matches;
  }

  // Check each neighboring pair once on a settled board, restoring every probe.
  function findMove() {
    for (let i = 0; i < cells.length; i++) {
      for (const j of [i + 1, i + side]) {
        if (j >= cells.length || !adjacent(i, j) || cells[i] === cells[j]) continue;
        swap(i, j);
        const playable = findMatches().size > 0;
        swap(i, j);
        if (playable) return [i, j];
      }
    }
    return null;
  }

  function hasMove() {
    return findMove() !== null;
  }

  // Generate left to right, excluding supplies that complete an initial triple.
  function generateBoard() {
    const pool = activePool();
    for (let attempt = 0; attempt < 12; attempt++) {
      for (let i = 0; i < cells.length; i++) {
        const choices = pool.filter(type =>
          !(column(i) >= 2 && cells[i - 1] === type && cells[i - 2] === type) &&
          !(row(i) >= 2 && cells[i - side] === type && cells[i - 2 * side] === type)
        );
        cells[i] = pick(choices);
      }
      if (hasMove()) return;
    }

    // Bounded fallback. Swapping positions 1 and 7 completes the top-left triple.
    const offset = Math.floor(Math.random() * pool.length);
    for (let i = 0; i < cells.length; i++) {
      cells[i] = pool[(offset + row(i) + column(i)) % pool.length];
    }
    cells[2] = cells[7] = cells[0];
  }

  // Render stable native buttons so focus stays at the same board position.
  function renderBoard(frame = cells) {
    const lang = document.documentElement.lang;
    frame.forEach((type, i) => {
      const supply = supplies[type];
      let tile = board.children[i];
      if (!tile) {
        tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'tile';
        tile.dataset.index = i;
        board.append(tile);
      }
      if (tile.dataset.item !== supply.id) {
        tile.dataset.item = supply.id;
        tile.style.setProperty('--tint', supply.tint);
        tile.innerHTML = `<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><use href="#${supply.id}"/></svg>`;
      }
      const location = lang === 'ar'
        ? `الصف ${row(i) + 1}، العمود ${column(i) + 1}`
        : `row ${row(i) + 1}, column ${column(i) + 1}`;
      tile.setAttribute('aria-label', `${supply[lang]}, ${location}`);
      tile.setAttribute('aria-pressed', i === selected);
    });
  }

  // Count before removing so each supply contributes once per cascade.
  function removeMatches(matches) {
    total += matches.size;
    for (const i of matches) cells[i] = null;
  }

  // Gravity preserves the relative order of survivors in each column.
  function applyGravity() {
    for (let col = 0; col < side; col++) {
      let write = cells.length - side + col;
      for (let read = write; read >= 0; read -= side) {
        if (cells[read] === null) continue;
        cells[write] = cells[read];
        write -= side;
      }
      for (; write >= 0; write -= side) cells[write] = null;
    }
  }

  function replenish() {
    const pool = activePool();
    for (let i = 0; i < cells.length; i++) {
      if (cells[i] === null) cells[i] = pick(pool);
    }
  }

  // All packing indicators derive from the same cumulative total.
  function updateCounters() {
    document.querySelector('#matched').textContent = total;
    document.querySelector('#packed').textContent = Math.floor(total / progress.max);
    progress.value = total % progress.max;
    fill.style.transform = 'scaleX(' + progress.value / progress.max + ')';
    document.querySelector('#amount').textContent = `${progress.value} / ${progress.max}`;
  }

  // Keep a reshuffle notice visible until the next action, without a timer.
  function showGuide(copy) {
    guide.dataset.en = copy.en;
    guide.dataset.ar = copy.ar;
    guide.textContent = copy[document.documentElement.lang];
  }

  // Mission thresholds use the same box capacity as the packing gauge.
  const missions = [
    { id: 'bronze', boxes: 5, en: 'A Helping Hand', ar: 'يد العون', reward: 'Bronze Heart', rewardAr: 'القلب البرونزي' },
    { id: 'silver', boxes: 10, en: 'Delivering Hope', ar: 'إيصال الأمل', reward: 'Silver Heart', rewardAr: 'القلب الفضي' },
    { id: 'gold', boxes: 15, en: 'Community Builder', ar: 'باني المجتمع', reward: 'Golden Heart', rewardAr: 'القلب الذهبي' },
    { id: 'platinum', boxes: 20, en: 'Kindness Ambassador', ar: 'سفير العطاء', reward: 'Platinum Heart', rewardAr: 'القلب البلاتيني' },
    { id: 'kindness', boxes: 25, en: 'Hero of Humanity', ar: 'بطل الإنسانية', reward: "Bilal's Medal of Kindness", rewardAr: 'وسام بلال للعطاء' }
  ];
  const medals = document.querySelector('#medals');
  const details = document.querySelector('#details');
  const boxesFor = count => Math.floor(count / progress.max);
  const earnedFor = count => missions.filter(m => m.boxes <= boxesFor(count));
  const arabic = () => document.documentElement.lang === 'ar';
  const nameOf = m => arabic() ? m.ar : m.en;
  const rewardOf = m => arabic() ? m.rewardAr : m.reward;

  // The five stable buttons double as the entry points to the detail panel.
  function buildCollection() {
    supplies.forEach(supply => {
      const entry = document.createElement('li');
      entry.innerHTML = `<svg viewBox="0 0 80 80" aria-hidden="true"><use href="#${supply.id}"/></svg><span></span><small></small>`;
      discoveryList.append(entry);
    });
    missions.forEach(m => {
      const button = document.createElement('button');
      button.className = 'award';
      button.setAttribute('aria-controls', 'details');
      button.innerHTML = `<svg viewBox="0 0 100 102" aria-hidden="true"><use href="#${m.id}"/></svg><span></span>`;
      button.addEventListener('click', () => {
        if (boxesFor(total) < m.boxes) return;
        details.dataset.medal = m.id;
        details.hidden = false;
        renderMissions();
        details.focus();
        details.scrollIntoView({ block: 'start' });
      });
      medals.append(button);
    });
  }

  function renderDiscoveries() {
    const count = poolSize + earnedFor(total).length;
    const lang = document.documentElement.lang;
    document.querySelector('#discovered').textContent = `${count}/${supplies.length}`;
    supplies.forEach((supply, i) => {
      const entry = discoveryList.children[i];
      const locked = i >= count;
      entry.classList.toggle('locked', locked);
      entry.querySelector('span').textContent = supply[lang];
      const boxes = missions[i - poolSize]?.boxes;
      entry.querySelector('small').textContent = locked
        ? (arabic() ? `🔒 ${boxes} صندوقًا` : `🔒 ${boxes} boxes`) : '';
    });
  }

  function renderMissions() {
    renderDiscoveries();
    const boxes = boxesFor(total);
    const next = missions.find(m => m.boxes > boxes);
    const ar = arabic();
    document.querySelector('#next-medal').setAttribute('href', '#' + (next?.id ?? 'kindness'));
    document.querySelector('#mission-name').textContent = next ? nameOf(next) :
      (ar ? 'أحسنت! أكملت جميع المهمات!' : 'You completed every mission!');
    document.querySelector('#mission-progress').textContent = next
      ? (ar ? `${boxes} من ${next.boxes} صندوقًا · المتبقي ${next.boxes - boxes}`
        : `${boxes} of ${next.boxes} boxes · ${next.boxes - boxes} left`)
      : (ar ? 'واصل اللعب وافتح شهادتك من وسام بلال.' : 'Keep playing! Select Bilal’s medal for your certificate.');
    missions.forEach((m, i) => {
      const button = medals.children[i];
      button.disabled = boxes < m.boxes;
      const requirement = ar ? `${m.boxes} صندوقًا` : `${m.boxes} boxes`;
      button.querySelector('span').textContent = nameOf(m);
      const status = button.disabled ? (ar ? 'مقفل' : 'Locked') : (ar ? 'مكتسب' : 'Earned');
      button.setAttribute('aria-label', [nameOf(m), rewardOf(m), requirement, status].join(' · '));
      button.setAttribute('aria-expanded', details.dataset.medal === m.id);
    });
    if (details.hidden) return;
    const medal = missions.find(m => m.id === details.dataset.medal);
    const finalMission = missions[missions.length - 1];
    details.classList.toggle('final', medal === finalMission);
    const goal = finalMission.boxes;
    const required = goal * progress.max;
    document.querySelector('#certificate-goal').textContent = ar
      ? `استحققت الشهادة بتجهيز ${goal} صندوقًا رمزيًا ومطابقة ${required} من الإمدادات.`
      : `Certificate earned at ${goal} virtual aid boxes and ${required} matched supplies.`;
    document.querySelector('#detail-medal').setAttribute('href', '#' + medal.id);
    document.querySelector('#detail-title').textContent = nameOf(medal);
    document.querySelector('#reward-name').textContent = rewardOf(medal);
    document.querySelector('#statistics').textContent = ar
      ? `المهمات المكتملة ${earnedFor(total).length} · الصناديق ${boxes} · الإمدادات ${total}`
      : `${earnedFor(total).length} missions completed · ${boxes} boxes · ${total} supplies`;
  }

  function closeDetail() {
    const index = missions.findIndex(m => m.id === details.dataset.medal);
    if (index >= 0) medals.children[index].focus();
    details.hidden = true;
    delete details.dataset.medal;
    details.classList.remove('final');
    renderMissions();
  }

  // Announce each crossed boundary once, never during restore or language changes. Cuss words
  function reward(m) {
    const index = missions.indexOf(m);
    const button = medals.children[index];
    const supply = supplies[poolSize + index];
    const message = document.createElement('div');
    message.className = 'discovery-card';
    message.innerHTML = `<svg viewBox="0 0 100 102" aria-hidden="true"><use href="#${m.id}"/></svg>
      <span></span><svg class="new-supply" viewBox="0 0 80 80" aria-hidden="true"><use href="#${supply.id}"/></svg>`;
    const label = message.querySelector('span');
    label.dataset.en = `New supply unlocked!
${supply.en} · ${m.reward}`;
    label.dataset.ar = `تم فتح عنصر مساعدات جديد!
${supply.ar} · ${m.rewardAr}`;
    label.textContent = label.dataset[document.documentElement.lang];
    document.querySelector('#reward-toast').append(message);
    if (!message.animate) return;
    animate(message, [{ opacity: 1 }, { opacity: 1, offset: .85 }, { opacity: 0 }],
      2400, { easing: 'linear' }).finally(() => message.remove());
    if (reduced.matches) return;
    animate(message.querySelector('.new-supply'), [
      { transform: 'scale(.9)' },
      { transform: 'translateY(-4px) scale(1.06)', filter: 'drop-shadow(0 0 6px #ffdf66)' },
      { transform: 'none' }
    ], 620);
    animate(button.querySelector('svg'), [
      { transform: 'scale(.92)' },
      { transform: 'translateY(-5px) scale(1.08)', filter: 'drop-shadow(0 0 9px #ffdf66)' },
      { transform: 'none' }
    ], 680);
    const rect = message.getBoundingClientRect();
    for (let i = 0; i < 8; i++) {
      const spark = document.createElement('i');
      spark.style.background = ['#ffcf57', '#44cdad', '#fb777a', '#b496ff'][i % 4];
      decorate(spark, 'spark', rect.left + rect.width / 2, rect.top, [
        { opacity: 1, transform: 'translate(0,0)' },
        { opacity: 0, transform: `translate(${(i - 3.5) * 35}px, -${40 + (i % 3) * 26}px) rotate(200deg)` }
      ], 760);
    }
  }

  function recordProgress(previousTotal) {
    renderMissions();
    for (const medal of earnedFor(total)) {
      if (boxesFor(previousTotal) < medal.boxes) reward(medal);
    }
  }

  function resetAchievements() {
    if (!window.confirm(arabic() ? 'هل تريد حذف كل التقدّم والأوسمة وبدء رحلة جديدة؟'
      : 'Clear all progress and earned medals and start a new journey?')) return;
    restartGame();
  }

  // Presentation only. The board and totals have settled before playback starts.
  const fill = document.querySelector('#fill');
  const crate = document.querySelector('#crate');
  const notice = document.querySelector('#celebration');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tileEffects = new Set();
  const stationEffects = new Set();
  let playback = 0;
  let celebrationEnd = 0;

  function animate(node, frames, duration, options = {}, group = stationEffects) {
    const effect = node.animate(frames, { duration, easing: 'ease-out', ...options });
    group.add(effect);
    // Both completion and cancellation release the reference.
    return effect.finished.catch(() => {}).finally(() => group.delete(effect));
  }

  function finishTiles() {
    playback++;
    hint.disabled = false;
    for (const effect of tileEffects) effect.cancel();
    tileEffects.clear();
  }

  function clearEffects() {
    finishTiles();
    for (const effect of stationEffects) effect.cancel();
    stationEffects.clear();
    document.querySelector('#reward-toast').replaceChildren();
    document.querySelectorAll('.bilal .parcel, .bilal .spark').forEach(node => node.remove());
    celebrationEnd = 0;
  }
  reduced.addEventListener('change', () => {
    clearEffects();
    renderBoard();
  });

  // Fixed decorative copies never replace or move the actual tile buttons.
  function decorate(node, className, x, y, frames, duration, options) {
    node.classList.add(className);
    node.setAttribute('aria-hidden', 'true');
    node.style.left = x + 'px';
    node.style.top = y + 'px';
    document.body.append(node);
    animate(node, frames, duration, options).finally(() => node.remove());
  }

  function flySupplies(matches) {
    const box = crate.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height * .35;
    for (const i of matches) {
      const tile = board.children[i];
      const rect = tile.getBoundingClientRect();
      const left = rect.left + rect.width / 2;
      const top = rect.top + rect.height / 2;
      decorate(tile.firstElementChild.cloneNode(true), 'parcel', left - 15, top - 15, [
        { opacity: 0, transform: 'scale(.8)' },
        { opacity: 1, transform: 'translateY(-10px)', offset: .18 },
        { opacity: .9, offset: .8 },
        { opacity: 0, transform: `translate(${x-left}px,${y-top}px) scale(.45)` }
      ], 310, { easing: 'ease-in-out' });
    }
    animate(crate, [{ transform: 'none' }, { transform: 'translateY(4px) scale(1.04,.94)' },
      { transform: 'translateY(-3px)' }, { transform: 'none' }], 180, { delay: 265 });
  }

  function pulse(id, options = {}) {
    animate(document.querySelector(id), [
      { filter: 'brightness(1)' }, { filter: 'brightness(1.6)', color: '#dcffad',
        textShadow: '0 0 14px #60ffab' }, { filter: 'brightness(1)' }
    ], 300, options);
  }

  // Queue one close/open cycle per crossed box boundary without blocking play.
  function celebrate(boxes) {
    const now = performance.now();
    const delay = Math.max(celebrationEnd - now, reduced.matches ? 0 : 395);
    const duration = 980;
    const options = { delay, iterations: boxes };
    celebrationEnd = now + delay + duration * boxes;
    animate(notice, reduced.matches ? [{ opacity: 1 }, { opacity: 1 }] :
      [{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .86 }, { opacity: 0 }],
      duration, { ...options, easing: 'linear' });
    if (reduced.matches) return;
    for (const id of ['#front-flaps', '#back-flaps']) {
      animate(document.querySelector(id), [
        { transform: 'scaleY(1)' }, { transform: 'scaleY(-.92)', offset: .24 },
        { transform: 'scaleY(-.92)', offset: .64 }, { transform: 'scaleY(1)' }
      ], duration, options);
    }
    animate(document.querySelector('#packed'), [
      { transform: 'scale(1)' }, { transform: 'scale(1.1)', filter: 'brightness(1.6)', offset: .2 },
      { transform: 'scale(1)', filter: 'brightness(1)', offset: .6 }
    ], duration, options);
    const rect = crate.getBoundingClientRect();
    const colors = ['#df605c', '#ffd052', '#37b49d', '#9770ce'];
    for (let i = 0; i < 8; i++) {
      const spark = document.createElement('i');
      spark.style.background = colors[i % colors.length];
      const dx = (i - 3.5) * 21;
      decorate(spark, 'spark', rect.left + rect.width / 2, rect.top + rect.height * .36, [
        { opacity: 0, transform: 'translate(0,0)' },
        { opacity: 1, transform: `translate(${dx}px,-${45 + i % 3 * 12}px) rotate(130deg)`, offset: .33 },
        { opacity: 0, transform: `translate(${dx * 1.3}px,24px) rotate(320deg)` }
      ], duration, options);
    }
  }

  function pack(previousTotal) {
    const capacity = progress.max;
    const boxes = Math.floor(total / capacity) - Math.floor(previousTotal / capacity);
    if (boxes) celebrate(boxes);
    if (reduced.matches) return;
    pulse('#matched', { delay: 310 });
    const frames = [{ transform: `scaleX(${previousTotal % capacity / capacity})` }];
    if (boxes) frames.push({ transform: 'scaleX(1)', offset: .55 }, { transform: 'scaleX(0)', offset: .56 });
    frames.push({ transform: fill.style.transform });
    animate(fill, frames, 320, { delay: 120, fill: 'backwards' });
  }

  // Each surviving tile falls by the number of holes below its old row.
  // Fresh supplies fill the remaining slots starting above the board.
  function fall(matches) {
    const step = board.children[side].offsetTop - board.children[0].offsetTop;
    const drops = [];
    for (let col = 0; col < side; col++) {
      let holes = 0;
      function drop(i) {
        drops.push(animate(board.children[i], [
          { transform: `translateY(${-holes * step}px)` }, { transform: 'translateY(0)' }
        ], 145, { easing: 'cubic-bezier(.35,0,.6,1)' }, tileEffects));
      }
      for (let i = cells.length - side + col; i >= 0; i -= side) {
        if (matches.has(i)) holes++;
        else if (holes) drop(i + holes * side);
      }
      for (let r = 0; r < holes; r++) drop(col + r * side);
    }
    return Promise.all(drops);
  }

  async function playMove(a, b, waves, previousTotal) {
    const token = playback;
    try {
      if (!board.animate) return;
      if (waves.length) pack(previousTotal);
      if (reduced.matches) {
        if (!waves.length) animate(board.children[b], [{ background: '#ffd1b4' },
          { background: '#ffd1b4' }], 160, {}, tileEffects);
        return;
      }
      if (waves.length) renderBoard(waves[0].before);
      const first = board.children[a];
      const second = board.children[b];
      const dx = second.offsetLeft - first.offsetLeft;
      const dy = second.offsetTop - first.offsetTop;
      await Promise.all([first, second].map((tile, index) => {
        const sign = index ? -1 : 1;
        const from = `translate(${dx * sign}px,${dy * sign}px)`;
        const frames = waves.length ? [{ transform: from }, { transform: 'none' }] :
          [{ transform: 'none' }, { transform: 'rotate(-4deg) translateX(-3px)' },
            { transform: 'rotate(4deg) translateX(3px)' }, { transform: 'none' }];
        return animate(tile, frames, waves.length ? 105 : 175, {}, tileEffects);
      }));
      for (const wave of waves) {
        if (token !== playback) return;
        flySupplies(wave.matches);
        await Promise.all(Array.from(wave.matches, i => animate(board.children[i], [
          { opacity: 1 }, { filter: 'brightness(1.25)', boxShadow: '0 0 14px #ffda62', offset: .32 },
          { opacity: 0, transform: 'scale(.25)' }
        ], 125, {}, tileEffects)));
        if (token !== playback) return;
        renderBoard(wave.after);
        await fall(wave.matches);
      }
    } catch (error) {
      console.warn('Supply animation skipped', error);
    } finally {
      if (token === playback) {
        hint.disabled = false;
        renderBoard();
      }
    }
  }

  // Resolve synchronously. A safety limit also handles a stuck random source.
  function resolveCascades(matches, waves = []) {
    for (let wave = 0; matches.size && wave < 100; wave++) {
      // Only the presentation needs snapshots. Cap playback for unusually long chains.
      const snapshot = waves.length < 6 ? { before: cells.slice(), matches } : null;
      removeMatches(matches);
      applyGravity();
      replenish();
      if (snapshot) waves.push({ ...snapshot, after: cells.slice() });
      matches = findMatches();
    }
    if (matches.size) {
      // Credit the last detected wave before replacing a pathological refill.
      removeMatches(matches);
      generateBoard();
      showGuide({
        en: 'Fresh supplies are ready. Your progress is saved for this round.',
        ar: 'الإمدادات الجديدة جاهزة. احتفظنا بتقدّمك في هذه الجولة.'
      });
    } else if (!hasMove()) {
      recoverBoard();
    }
    updateCounters();
  }

  function recoverBoard() {
    generateBoard();
    showGuide(reshuffled);
  }

  // A hint reads the settled position and leaves the suggested move to the player.
  function clearHint() {
    document.querySelector('#hint-status').textContent = '';
    for (const tile of board.children) tile.classList.remove('suggested');
  }

  function showHint() {
    if (resolving || hint.disabled) return;
    clearHint();
    let pair = findMove();
    if (!pair) {
      selected = null;
      recoverBoard();
      renderBoard();
      pair = findMove();
    }
    for (const i of pair) board.children[i].classList.add('suggested');
    const [a, b] = pair;
    const position = i => arabic()
      ? `الصف ${row(i) + 1} والعمود ${column(i) + 1}`
      : `row ${row(i) + 1}, column ${column(i) + 1}`;
    document.querySelector('#hint-status').textContent = arabic()
      ? `بدّل بين ${position(a)} و${position(b)}`
      : `Swap ${position(a)} with ${position(b)}`;
  }

  function attemptSwap(a, b) {
    hint.disabled = true;
    const previousTotal = total;
    const waves = [];
    resolving = true;
    try {
      swap(a, b);
      const matches = findMatches();
      if (!matches.size) swap(a, b);
      else resolveCascades(matches, waves);
    } finally {
      resolving = false;
    }
    renderBoard();
    playMove(a, b, waves, previousTotal);
    if (total > previousTotal) recordProgress(previousTotal);
  }

  // Native clicks cover mouse, touch and keyboard activation.
  function selectTile(i) {
    if (resolving) return;
    clearHint();
    finishTiles();
    showGuide(instructions);
    const first = selected;
    if (first === i) selected = null;
    else if (first === null || !adjacent(first, i)) selected = i;
    else {
      selected = null;
      attemptSwap(first, i);
      return;
    }
    renderBoard();
  }

  function restartGame() {
    resetBoard({ restart: true });
  }

  // Shuffle keeps progress. Restart clears it before choosing the supply pool.
  function resetBoard({ restart = false } = {}) {
    if (resolving) return;
    clearHint();
    clearEffects();
    selected = null;
    if (restart) {
      total = 0;
      if (!details.hidden) closeDetail();
    }
    generateBoard();
    updateCounters();
    showGuide(instructions);
    renderBoard();
    renderMissions();
  }

  // Bilingual interface — retain tile positions, selection and progress.
  const toggle = document.querySelector('#lang-toggle');
  function setLanguage(lang) {
    clearHint();
    finishTiles();
    const arabic = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = arabic ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar]').forEach(node => {
      node.dataset.en ??= node.textContent;
      node.textContent = node.dataset[lang];
    });
    document.title = document.querySelector('h1').textContent;
    document.querySelectorAll('.brand img, #certificate img').forEach(image => {
      image.alt = document.querySelector('#team-name').textContent;
    });
    toggle.textContent = arabic ? 'العربية | English' : 'English | العربية';
    toggle.setAttribute('aria-label', arabic ? 'Switch to English' : 'التبديل إلى العربية');
    renderBoard();
    renderMissions();
  }

  board.addEventListener('click', event => {
    const tile = event.target.closest('.tile');
    if (tile) selectTile(Number(tile.dataset.index));
  });
  hint.addEventListener('click', showHint);
  document.querySelector('#restart').addEventListener('click', restartGame);
  document.querySelector('#shuffle').addEventListener('click', () => resetBoard());
  document.querySelector('#reset-missions').addEventListener('click', resetAchievements);
  document.querySelector('#close-detail').addEventListener('click', closeDetail);
  document.querySelector('#print-certificate').addEventListener('click', () => window.print());
  toggle.addEventListener('click', () => setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar'));

  function startSession() {
    // Discard the legacy save without touching language or other games.
    try {
      localStorage.removeItem('mpga.arcade.bilal.v1');
    } catch {
      // Storage may be blocked. Gameplay is entirely in memory.
    }
    restartGame();
  }

  buildCollection();
  startSession();
  setLanguage(new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'en');

  // A back-forward cache restore resumes this script without rerunning setup.
  window.addEventListener('pageshow', event => {
    if (event.persisted) startSession();
  });
})();

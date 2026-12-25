// Fish Count — a school of 1–10 fish of one species swims in the tank; tap the right number.
// No login, no saved state: everything lives only while the page is open.
(function () {
  "use strict";

  const SPECIES = window.SPECIES || [];
  const $ = (id) => document.getElementById(id);
  const tank = $("tank"), school = $("school"), fx = $("fx"), pad = $("pad");
  const promptEl = $("prompt"), starsEl = $("stars"), starCountEl = $("star-count");
  const banner = $("banner"), bannerText = $("banner-text"), btnNext = $("btn-next");
  const bubblesEl = $("bubbles");

  const AUTO_NEXT_MS = 2600;
  const MARGIN = 6;       // px between a fish box and the tank edge
  const GAP = 5;          // px of clear space kept between fish boxes

  // ---------- shuffled bags so counts and species spread out evenly ----------
  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function makeBag(items, lastOf) {
    let bag = [];
    return function next() {
      const last = lastOf();
      if (!bag.length) bag = shuffled(items);
      // Prefer an item that is not the one just shown, even if a test hook set the round.
      let idx = -1;
      for (let i = bag.length - 1; i >= 0; i--) {
        if (bag[i] !== last) { idx = i; break; }
      }
      if (idx < 0) {
        // Everything left in this bag matches the previous item: start the next bag,
        // and keep the leftover for later so it is not dropped.
        const leftover = bag;
        bag = shuffled(items);
        for (let i = bag.length - 1; i >= 0; i--) {
          if (bag[i] !== last) { idx = i; break; }
        }
        const item = idx >= 0 ? bag.splice(idx, 1)[0] : bag.pop();
        bag = bag.concat(leftover);
        return item;
      }
      return bag.splice(idx, 1)[0];
    };
  }

  const state = {
    round: 0,
    count: 0,
    species: null,
    solved: false,
    wrong: new Set(),
    stars: 0,
    missesThisRound: 0,
    nextTimer: null,
  };

  let lastCount = null, lastSlug = null;
  const nextCount = makeBag([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], () => lastCount);
  const nextSpecies = makeBag(SPECIES.map((s) => s.slug), () => lastSlug);

  const bySlug = (slug) => SPECIES.find((s) => s.slug === slug) || SPECIES[0];

  // ---------- number pad ----------
  const buttons = [];
  for (let n = 1; n <= 10; n++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "num c" + (n - 1);
    b.textContent = String(n);
    b.dataset.n = String(n);
    b.setAttribute("aria-label", String(n));
    b.addEventListener("click", () => onPick(n, b));
    pad.appendChild(b);
    buttons.push(b);
  }

  // ---------- background bubbles ----------
  (function makeBubbles() {
    for (let i = 0; i < 14; i++) {
      const b = document.createElement("i");
      const size = 8 + Math.random() * 22;
      b.style.width = b.style.height = size.toFixed(1) + "px";
      b.style.left = (Math.random() * 100).toFixed(1) + "%";
      b.style.setProperty("--rise", (420 + Math.random() * 300).toFixed(0) + "px");
      const dur = 7 + Math.random() * 7;
      b.style.animationDuration = dur.toFixed(1) + "s";
      b.style.animationDelay = (-Math.random() * dur).toFixed(1) + "s";
      bubblesEl.appendChild(b);
    }
  })();

  // ---------- image loading (natural sizes per species) ----------
  const images = {};
  function loadSpecies(sp) {
    if (images[sp.slug]) return images[sp.slug];
    const img = new Image();
    img.src = "img/fish/" + sp.slug + ".webp";
    const rec = { img, ready: false, aspect: 1.7, waiters: [] };
    const done = () => {
      rec.ready = img.naturalWidth > 0;
      if (rec.ready) rec.aspect = img.naturalWidth / img.naturalHeight;
      rec.waiters.splice(0).forEach((fn) => fn());
    };
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener("load", done); img.addEventListener("error", done); }
    images[sp.slug] = rec;
    return rec;
  }
  SPECIES.forEach(loadSpecies);

  // ---------- swimming school ----------
  let fish = [];          // { el, img, x, y, vx, vy, w, h, dir, face, phase, bobAmp, bobRate, speed }
  let tankW = 0, tankH = 0;
  let sizeScale = 1;      // shrinks if the school cannot be separated at the chosen size

  function measureTank() {
    tankW = school.clientWidth;
    tankH = school.clientHeight;
  }

  // Fish size: big for 1–3 fish, gracefully smaller for 8–10, always crisp.
  function chooseSize(count, aspect) {
    const byCount = { 1: 1.0, 2: 0.92, 3: 0.84, 4: 0.76, 5: 0.70, 6: 0.65, 7: 0.60, 8: 0.56, 9: 0.53, 10: 0.50 }[count] || 0.5;
    let w = Math.min(tankW * 0.62, tankH * 0.62 * aspect) * byCount;
    // Area budget: the fish boxes plus their gaps should use at most ~40% of the tank,
    // which leaves room for the school to swim without crowding.
    const budget = (tankW * tankH * 0.40) / count;
    const wBudget = Math.sqrt(budget * aspect);
    w = Math.min(w, wBudget * 1.08);
    let h = w / aspect;
    // Tall fish (seahorse): cap height so several fit vertically.
    const maxH = tankH * (count <= 3 ? 0.62 : count <= 6 ? 0.40 : 0.30);
    if (h > maxH) { h = maxH; w = h * aspect; }
    const maxW = tankW * (count <= 2 ? 0.70 : 0.46);
    if (w > maxW) { w = maxW; h = w / aspect; }
    return { w, h };
  }

  function clearSchool() {
    fish = [];
    school.innerHTML = "";
  }

  function buildSchool(count, sp) {
    clearSchool();
    measureTank();
    const rec = loadSpecies(sp);
    const aspect = rec.aspect || 1.7;
    sizeScale = 1;
    const base = chooseSize(count, aspect);
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "swimmer";
      el.dataset.index = String(i);
      const img = document.createElement("img");
      img.src = "img/fish/" + sp.slug + ".webp";
      img.alt = "";
      img.draggable = false;
      el.appendChild(img);
      school.appendChild(el);
      const dir = Math.random() < 0.5 ? -1 : 1;
      fish.push({
        el, img,
        x: 0, y: 0, vx: 0, vy: 0,
        w: base.w, h: base.h,
        dir,
        face: dir === (sp.facesRight ? 1 : -1) ? 1 : -1,
        phase: Math.random() * Math.PI * 2,
        bobAmp: 3 + Math.random() * 2.5,
        bobRate: 1.6 + Math.random() * 0.8,
        speed: 26 + Math.random() * 12,
        turn: 0,
        happy: 0,
      });
    }
    el_size();
    placeApart();
    for (let k = 0; k < 60; k++) separate(true);
    render(0);
  }

  function el_size() {
    fish.forEach((f) => {
      f.el.style.width = f.w.toFixed(1) + "px";
      f.el.style.height = f.h.toFixed(1) + "px";
    });
  }

  // Start on a loose jittered grid so the fish begin well spread out.
  function placeApart() {
    const n = fish.length;
    if (!n) return;
    const w = fish[0].w, h = fish[0].h;
    const cols = Math.max(1, Math.min(n, Math.round(Math.sqrt(n * (tankW / Math.max(1, tankH)) * ((h + GAP) / (w + GAP))))));
    const rows = Math.ceil(n / cols);
    const order = shuffled(fish.map((_, i) => i));
    const cellW = tankW / cols, cellH = tankH / rows;
    order.forEach((fi, k) => {
      const f = fish[fi];
      const c = k % cols, r = Math.floor(k / cols);
      const cx = cellW * (c + 0.5) + (Math.random() - 0.5) * Math.max(0, cellW - w - 2 * MARGIN) * 0.5;
      const cy = cellH * (r + 0.5) + (Math.random() - 0.5) * Math.max(0, cellH - h - 2 * MARGIN) * 0.5;
      f.x = cx; f.y = cy;
      clampFish(f);
      f.vx = f.dir * f.speed;
      f.vy = (Math.random() - 0.5) * 10;
    });
  }

  function clampFish(f) {
    const minX = MARGIN + f.w / 2, maxX = tankW - MARGIN - f.w / 2;
    const minY = MARGIN + f.h / 2, maxY = tankH - MARGIN - f.h / 2;
    f.x = maxX < minX ? tankW / 2 : Math.min(maxX, Math.max(minX, f.x));
    f.y = maxY < minY ? tankH / 2 : Math.min(maxY, Math.max(minY, f.y));
  }

  // Push overlapping (or nearly overlapping) boxes apart along the axis of least overlap.
  // Returns true if any pair was too close.
  function separate(hard) {
    let touched = false;
    const n = fish.length;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = fish[i], b = fish[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const px = (a.w + b.w) / 2 + GAP - Math.abs(dx);
        const py = (a.h + b.h) / 2 + GAP - Math.abs(dy);
        if (px > 0 && py > 0) {
          touched = true;
          if (px < py) {
            const s = dx === 0 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(dx);
            const push = hard ? px / 2 : px * 0.25;
            a.x -= s * push; b.x += s * push;
            if (!hard) { a.vx -= s * px * 0.6; b.vx += s * px * 0.6; }
          } else {
            const s = dy === 0 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(dy);
            const push = hard ? py / 2 : py * 0.25;
            a.y -= s * push; b.y += s * push;
            if (!hard) { a.vy -= s * py * 0.6; b.vy += s * py * 0.6; }
          }
        }
      }
    }
    fish.forEach(clampFish);
    return touched;
  }

  function step(dt, t) {
    const n = fish.length;
    for (let i = 0; i < n; i++) {
      const f = fish[i];
      // gentle wandering
      f.vy += Math.sin(t * 0.7 + f.phase) * 6 * dt;
      f.vx += Math.sin(t * 0.43 + f.phase * 1.7) * 4 * dt;

      // soft pairwise repulsion when neighbours get close (starts before boxes touch)
      for (let j = 0; j < n; j++) {
        if (j === i) continue;
        const o = fish[j];
        const dx = f.x - o.x, dy = f.y - o.y;
        const rx = (f.w + o.w) / 2 + GAP * 3;
        const ry = (f.h + o.h) / 2 + GAP * 3;
        const nx = dx / rx, ny = dy / ry;
        const d2 = nx * nx + ny * ny;
        if (d2 < 1 && d2 > 1e-6) {
          const d = Math.sqrt(d2);
          const strength = (1 - d) * 90;
          f.vx += (nx / d) * strength * dt * (rx / Math.max(rx, ry)) * 1.2;
          f.vy += (ny / d) * strength * dt * 0.9;
        } else if (d2 <= 1e-6) {
          f.vx += (Math.random() - 0.5) * 40 * dt;
        }
      }

      // steer away from the edges well before reaching them (smooth turning)
      const edge = Math.max(26, f.w * 0.35);
      const left = f.x - f.w / 2 - MARGIN, right = tankW - MARGIN - (f.x + f.w / 2);
      const top = f.y - f.h / 2 - MARGIN, bottom = tankH - MARGIN - (f.y + f.h / 2);
      if (left < edge) f.vx += (1 - left / edge) * 140 * dt;
      if (right < edge) f.vx -= (1 - right / edge) * 140 * dt;
      const vedge = Math.max(20, f.h * 0.4);
      if (top < vedge) f.vy += (1 - top / vedge) * 90 * dt;
      if (bottom < vedge) f.vy -= (1 - bottom / vedge) * 90 * dt;

      // keep a lively horizontal cruise; vertical drift stays gentle
      const dirSign = f.vx >= 0 ? 1 : -1;
      const minVx = f.speed * 0.55, maxVx = f.speed * 1.45;
      if (Math.abs(f.vx) < minVx) f.vx += dirSign * (minVx - Math.abs(f.vx)) * Math.min(1, dt * 3);
      if (Math.abs(f.vx) > maxVx) f.vx = dirSign * maxVx;
      const maxVy = f.speed * 0.55;
      f.vy = Math.max(-maxVy, Math.min(maxVy, f.vy)) * (1 - Math.min(1, dt * 0.6));
    }

    for (let i = 0; i < n; i++) {
      const f = fish[i];
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      clampFish(f);
      // hard wall: if clamped at an edge while heading out, turn around
      if (f.x - f.w / 2 <= MARGIN + 0.01 && f.vx < 0) f.vx = Math.abs(f.vx);
      if (f.x + f.w / 2 >= tankW - MARGIN - 0.01 && f.vx > 0) f.vx = -Math.abs(f.vx);
      if (f.y - f.h / 2 <= MARGIN + 0.01 && f.vy < 0) f.vy = Math.abs(f.vy);
      if (f.y + f.h / 2 >= tankH - MARGIN - 0.01 && f.vy > 0) f.vy = -Math.abs(f.vy);
    }

    // firm separation so boxes never overlap, then keep inside
    for (let k = 0; k < 3; k++) separate(false);
    separate(true);
  }

  function render(t) {
    const sp = state.species;
    for (let i = 0; i < fish.length; i++) {
      const f = fish[i];
      // facing: flip horizontally only when clearly swimming the other way (hysteresis avoids flicker)
      const natural = sp && sp.facesRight ? 1 : -1;
      if (f.vx > 4) f.dir = 1; else if (f.vx < -4) f.dir = -1;
      const target = f.dir === natural ? 1 : -1;
      // quick turn: ease the horizontal scale toward the target, and never linger edge-on
      f.face += (target - f.face) * 0.42;
      if (Math.abs(target - f.face) < 0.02) f.face = target;
      if (Math.abs(f.face) < 0.45) f.face = target * 0.45;
      const bob = Math.sin(t * f.bobRate + f.phase) * f.bobAmp;
      const tilt = Math.max(-6, Math.min(6, f.vy * 0.12)) * (f.dir === natural ? 1 : -1) * (f.face < 0 ? -1 : 1) * 0 + Math.max(-5, Math.min(5, f.vy * 0.1)) * f.dir * (natural === -1 ? 1 : -1);
      f.el.style.transform = "translate3d(" + (f.x - f.w / 2).toFixed(2) + "px," + (f.y - f.h / 2).toFixed(2) + "px,0)";
      // squash a little while turning so the flip reads as a turn, never a backwards swim
      const sx = f.face;
      f.img.style.transform = "translateY(" + bob.toFixed(2) + "px) scaleX(" + sx.toFixed(3) + ") rotate(" + tilt.toFixed(2) + "deg)";
    }
  }

  let lastT = performance.now();
  let simTime = 0;
  function frame(now) {
    let dt = (now - lastT) / 1000;
    lastT = now;
    if (!(dt > 0)) dt = 0;
    dt = Math.min(dt, 0.05);
    simTime += dt;
    if (fish.length && tankW > 0) {
      step(dt, simTime);
      render(simTime);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function onResize() {
    fitPrompt();
    const oldW = tankW, oldH = tankH;
    measureTank();
    if (!fish.length || !state.species) return;
    if (Math.abs(oldW - tankW) < 1 && Math.abs(oldH - tankH) < 1) return;
    const rec = images[state.species.slug];
    const base = chooseSize(fish.length, (rec && rec.aspect) || 1.7);
    fish.forEach((f) => {
      const rx = oldW > 0 ? f.x / oldW : 0.5, ry = oldH > 0 ? f.y / oldH : 0.5;
      f.w = base.w * sizeScale; f.h = base.h * sizeScale;
      f.x = rx * tankW; f.y = ry * tankH;
      clampFish(f);
    });
    el_size();
    for (let k = 0; k < 40; k++) separate(true);
    render(simTime);
  }
  window.addEventListener("resize", onResize);
  if (window.ResizeObserver) new ResizeObserver(onResize).observe(school);

  // ---------- tap a fish: sparkle + bubbles ----------
  school.addEventListener("pointerdown", (e) => {
    const el = e.target.closest && e.target.closest(".swimmer");
    if (!el) return;
    const f = fish[Number(el.dataset.index)];
    if (!f) return;
    sparkleAt(f);
    if (window.Sound && Sound.pop) Sound.pop();
  });

  function sparkleAt(f) {
    f.el.classList.add("glow");
    setTimeout(() => f.el.classList.remove("glow"), 650);
    const rect = tank.getBoundingClientRect();
    const er = f.el.getBoundingClientRect();
    const cx = er.left - rect.left + er.width / 2, cy = er.top - rect.top + er.height / 2;
    for (let i = 0; i < 4; i++) {
      const b = document.createElement("span");
      b.className = "pop";
      const s = 8 + Math.random() * 12;
      b.style.width = b.style.height = s + "px";
      b.style.left = (cx + (Math.random() - 0.5) * f.w * 0.6) + "px";
      b.style.top = (cy - f.h * 0.3 + (Math.random() - 0.5) * 10) + "px";
      b.style.setProperty("--dx", ((Math.random() - 0.5) * 30).toFixed(1) + "px");
      b.style.animationDelay = (i * 0.06).toFixed(2) + "s";
      fx.appendChild(b);
      setTimeout(() => b.remove(), 1100);
    }
    for (let i = 0; i < 3; i++) {
      const s = document.createElement("span");
      s.className = "sparkle";
      s.style.left = (cx + (Math.random() - 0.5) * f.w * 0.8) + "px";
      s.style.top = (cy + (Math.random() - 0.5) * f.h * 0.8) + "px";
      s.style.setProperty("--dx", ((Math.random() - 0.5) * 36).toFixed(1) + "px");
      s.style.setProperty("--dy", ((Math.random() - 0.5) * 36).toFixed(1) + "px");
      fx.appendChild(s);
      setTimeout(() => s.remove(), 800);
    }
  }

  const CONFETTI = ["#ffc531", "#ff5c9e", "#7a56f0", "#38d27a", "#ff9638", "#ffffff", "#3fb4f5"];
  function celebrateFx() {
    const W = tank.clientWidth, H = tank.clientHeight;
    for (let i = 0; i < 36; i++) {
      const c = document.createElement("span");
      c.className = "confetti";
      c.style.left = (Math.random() * W).toFixed(0) + "px";
      c.style.background = CONFETTI[i % CONFETTI.length];
      if (i % 3 === 0) { c.style.borderRadius = "50%"; c.style.height = "12px"; }
      c.style.setProperty("--dx", ((Math.random() - 0.5) * 120).toFixed(0) + "px");
      c.style.setProperty("--fall", (H + 40).toFixed(0) + "px");
      c.style.setProperty("--rot", ((Math.random() - 0.5) * 900).toFixed(0) + "deg");
      const dur = 1.6 + Math.random() * 1.0;
      c.style.setProperty("--dur", dur.toFixed(2) + "s");
      c.style.animationDelay = (Math.random() * 0.35).toFixed(2) + "s";
      fx.appendChild(c);
      setTimeout(() => c.remove(), (dur + 0.5) * 1000);
    }
    for (let i = 0; i < 12; i++) {
      const b = document.createElement("span");
      b.className = "pop";
      const s = 10 + Math.random() * 18;
      b.style.width = b.style.height = s + "px";
      b.style.left = (W * (0.1 + Math.random() * 0.8)).toFixed(0) + "px";
      b.style.top = (H * (0.55 + Math.random() * 0.4)).toFixed(0) + "px";
      b.style.setProperty("--dx", ((Math.random() - 0.5) * 40).toFixed(1) + "px");
      b.style.animationDelay = (Math.random() * 0.5).toFixed(2) + "s";
      fx.appendChild(b);
      setTimeout(() => b.remove(), 1500);
    }
    fish.forEach((f, i) => {
      setTimeout(() => {
        f.el.classList.remove("happy");
        void f.el.offsetWidth;
        f.el.classList.add("happy");
        setTimeout(() => f.el.classList.remove("happy"), 650);
      }, i * 60);
    });
  }

  // ---------- rounds ----------
  // Shrink the prompt just enough that long names ("Porcupine Pufferfish") stay fully visible.
  function fitPrompt() {
    promptEl.style.fontSize = "";
    let size = parseFloat(getComputedStyle(promptEl).fontSize) || 24;
    let guard = 0;
    while (promptEl.scrollWidth > promptEl.clientWidth + 1 && size > 15 && guard < 24) {
      size -= 0.75;
      promptEl.style.fontSize = size.toFixed(2) + "px";
      guard += 1;
    }
  }

  function setPrompt(sp) {
    promptEl.textContent = "How many " + sp.plural + "?";
    promptEl.classList.toggle("long", promptEl.textContent.length > 22);
    fitPrompt();
  }

  function startRound(count, slug) {
    clearTimeout(state.nextTimer);
    state.nextTimer = null;
    state.round += 1;
    state.count = count;
    state.species = bySlug(slug);
    state.solved = false;
    state.wrong = new Set();
    state.missesThisRound = 0;
    lastCount = count;
    lastSlug = state.species.slug;

    setPrompt(state.species);
    banner.hidden = true;
    fx.innerHTML = "";
    pad.classList.remove("locked");
    buttons.forEach((b) => {
      b.classList.remove("wrong-pick", "right-pick");
      b.disabled = false;
      b.removeAttribute("aria-disabled");
    });

    const rec = loadSpecies(state.species);
    if (rec.ready || rec.img.complete) buildSchool(count, state.species);
    else {
      clearSchool();
      const roundAtCall = state.round;
      rec.waiters.push(() => { if (state.round === roundAtCall) buildSchool(count, state.species); });
    }
  }

  function newRound() {
    const count = nextCount();
    const slug = nextSpecies();
    startRound(count, slug);
  }

  function onPick(n, btn) {
    if (state.solved || state.wrong.has(n)) return;
    if (window.Sound && Sound.unlock) Sound.unlock();
    if (n === state.count) onCorrect(btn);
    else onWrong(n, btn);
  }

  function onWrong(n, btn) {
    state.wrong.add(n);
    state.missesThisRound += 1;
    btn.classList.remove("wrong-pick");
    void btn.offsetWidth;
    btn.classList.add("wrong-pick");
    btn.setAttribute("aria-disabled", "true");
    if (window.Sound && Sound.fail) Sound.fail();
  }

  function onCorrect(btn) {
    state.solved = true;
    btn.classList.add("right-pick");
    pad.classList.add("locked");
    buttons.forEach((b) => { if (b !== btn) b.disabled = true; });
    if (window.Sound && Sound.success) Sound.success();
    const sp = state.species;
    const label = state.count === 1 ? sp.name : sp.plural;
    bannerText.textContent = "Yay! " + state.count + " " + label + "!";
    banner.hidden = false;
    celebrateFx();
    if (state.missesThisRound === 0) {
      state.stars += 1;
      starCountEl.textContent = String(state.stars);
      starsEl.classList.remove("bump");
      void starsEl.offsetWidth;
      starsEl.classList.add("bump");
    }
    state.nextTimer = setTimeout(advance, AUTO_NEXT_MS);
  }

  function advance() {
    if (!state.solved) return;
    newRound();
  }

  btnNext.addEventListener("click", (e) => {
    e.stopPropagation();
    advance();
  });

  // ---------- test hook ----------
  window.__fishCount = {
    setRound(count, slug) {
      startRound(Math.max(1, Math.min(10, Number(count) || 1)), slug || (state.species && state.species.slug) || SPECIES[0].slug);
    },
    next() { newRound(); },
    getState() {
      return {
        round: state.round,
        count: state.count,
        slug: state.species ? state.species.slug : null,
        name: state.species ? state.species.name : null,
        solved: state.solved,
        wrong: Array.from(state.wrong),
        stars: state.stars,
        prompt: promptEl.textContent,
        banner: banner.hidden ? null : bannerText.textContent,
        tank: { width: tankW, height: tankH },
        fish: fish.map((f) => ({
          x: f.x, y: f.y, w: f.w, h: f.h, vx: f.vx, vy: f.vy, dir: f.dir, face: f.face,
          facesRight: state.species ? state.species.facesRight : false,
        })),
      };
    },
    species: SPECIES.map((s) => s.slug),
  };

  newRound();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => fitPrompt()).catch(() => {});
  }

  // ---------- service worker ----------
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
})();

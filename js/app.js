// Fish Count — a school of 1–10 fish of one species swims in the tank; tap the right number.
// No login, no saved state: everything lives only while the page is open.
(function () {
  "use strict";

  const SPECIES = window.SPECIES || [];
  const HABITATS = window.HABITATS || {};
  // James picked steady lanes and the calm school parade. Normal rounds draw from this bag.
  const PATTERNS = ["lanes", "parade"];

  const $ = (id) => document.getElementById(id);
  const tank = $("tank"), school = $("school"), fx = $("fx"), pad = $("pad");
  const bubblesEl = $("bubbles");
  const promptEl = $("prompt"), starsEl = $("stars"), starCountEl = $("star-count");
  const banner = $("banner"), bannerText = $("banner-text"), btnNext = $("btn-next");

  const AUTO_NEXT_MS = 2600;
  const MARGIN = 6;           // px between a fish box and the tank edge
  const GAP = 5;              // px of clear space kept between fish boxes
  const SWIM_FRAMES = 8;
  const TURN_ANIM_SEC = 0.34; // duration of the 6-frame turn keyframe animation
  const TURN_COOLDOWN = 0.85; // s: prevents rapid direction flicker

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
      let idx = -1;
      for (let i = bag.length - 1; i >= 0; i--) {
        if (bag[i] !== last) { idx = i; break; }
      }
      if (idx < 0) {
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
    habitat: "reef",
    pattern: "lanes",
    solved: false,
    wrong: new Set(),
    stars: 0,
    missesThisRound: 0,
    nextTimer: null,
  };

  let lastCount = null, lastSlug = null, lastHabitat = null, lastPattern = null;
  const nextCount = makeBag([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], () => lastCount);
  const nextSpecies = makeBag(SPECIES.map((s) => s.slug), () => lastSlug);
  const nextPattern = makeBag(PATTERNS, () => lastPattern);
  const bySlug = (slug) => SPECIES.find((s) => s.slug === slug) || SPECIES[0];

  function pickHabitat(sp, forced) {
    if (forced && HABITATS[forced]) return forced;
    const list = (sp && sp.habitats && sp.habitats.length) ? sp.habitats : ["reef"];
    if (list.length === 1) return list[0];
    const diff = list.filter((h) => h !== lastHabitat);
    const pool = diff.length ? diff : list;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function applyHabitat(id) {
    const hab = HABITATS[id] ? id : "reef";
    state.habitat = hab;
    lastHabitat = hab;
    tank.dataset.habitat = hab;
  }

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

  // ---------- sprite sheet loading (natural single-frame aspect per species) ----------
  const images = {};
  function loadSpecies(sp) {
    if (images[sp.slug]) return images[sp.slug];
    const swimImg = new Image();
    swimImg.src = "img/fish-anim/" + sp.slug + "-swim.webp";
    const turnImg = new Image();
    turnImg.src = "img/fish-anim/" + sp.slug + "-turn.webp";
    const rec = { img: swimImg, turnImg, ready: false, aspect: 1.5, waiters: [] };
    const done = () => {
      rec.ready = swimImg.naturalWidth > 0 && swimImg.naturalHeight > 0;
      if (rec.ready) rec.aspect = (swimImg.naturalWidth / SWIM_FRAMES) / swimImg.naturalHeight;
      rec.waiters.splice(0).forEach((fn) => fn());
    };
    if (swimImg.complete && swimImg.naturalWidth) done();
    else { swimImg.addEventListener("load", done); swimImg.addEventListener("error", done); }
    images[sp.slug] = rec;
    return rec;
  }
  SPECIES.forEach(loadSpecies);

  // ---------- swimming school ----------
  let fish = [];
  let tankW = 0, tankH = 0;
  let paradeDir = 1;
  let lastParadeTurn = -10;

  function measureTank() {
    tankW = school.clientWidth;
    tankH = school.clientHeight;
  }

  // Pick a clean (cols, rows) grid and fish size so every row has open swimming lane room
  // and fish never cross rows or overlap, even at count=10 on iPhone SE.
  function planLanes(count, aspect) {
    const innerW = Math.max(40, tankW - 2 * MARGIN);
    const innerH = Math.max(40, tankH - 2 * MARGIN);
    const byCount = { 1: 1.0, 2: 0.90, 3: 0.82, 4: 0.74, 5: 0.68, 6: 0.63, 7: 0.58, 8: 0.54, 9: 0.51, 10: 0.48 }[count] || 0.48;
    const tall = aspect < 0.9;

    let best = null;
    for (let cols = 1; cols <= count; cols++) {
      const rows = Math.ceil(count / cols);
      // Prefer calm horizontal lanes: cap columns at 4 for normal fish, 5 for tall seahorses
      if (!tall && cols > 3 && count <= 10) continue;
      if (tall && cols > 5) continue;

      const cellW = innerW / cols;
      const cellH = innerH / rows;

      // Reserve horizontal swim slack in each lane so fish can glide smoothly and turn around
      const minLaneSlack = cols === 1 ? Math.min(innerW * 0.34, 120) : Math.max(66, cols * 26);
      const maxWFromLane = (innerW - minLaneSlack - (cols - 1) * GAP) / cols;
      const maxHFromRow = cellH - GAP - 2;
      if (maxWFromLane < 22 || maxHFromRow < 22) continue;

      let w = Math.min(innerW * 0.62, innerH * 0.62 * aspect) * byCount;
      w = Math.min(w, maxWFromLane, maxHFromRow * aspect);
      let h = w / aspect;
      const maxH = innerH * (count <= 3 ? 0.56 : count <= 6 ? 0.36 : (tall ? 0.25 : 0.26));
      if (h > maxH) { h = maxH; w = h * aspect; }
      const maxW = innerW * (count <= 2 ? 0.64 : 0.44);
      if (w > maxW) { w = maxW; h = w / aspect; }

      const slack = innerW - cols * w - (cols - 1) * GAP;
      // Score balances generous fish visibility with open lane travel distance
      const score = Math.sqrt(w * h) * (0.7 + 0.3 * Math.min(1, slack / 110));
      if (!best || score > best.score) {
        best = { cols, rows, cellW, cellH, w, h, score };
      }
    }

    if (!best) {
      const cols = Math.min(count, Math.max(1, Math.round(Math.sqrt(count))));
      const rows = Math.ceil(count / cols);
      const cellW = innerW / cols, cellH = innerH / rows;
      let h = Math.max(20, cellH - GAP - 4);
      let w = h * aspect;
      if (w > cellW - GAP - 8) { w = Math.max(20, cellW - GAP - 8); h = w / aspect; }
      best = { cols, rows, cellW, cellH, w, h };
    }
    return best;
  }

  function clearSchool() {
    fish = [];
    school.innerHTML = "";
  }

  function triggerTurnAnim(f, newDir, t) {
    // Turn sheet goes Frame 0 (facing LEFT) -> Frame 5 (facing RIGHT).
    // Turning to RIGHT (+1): scaleX(1) plays left -> right.
    // Turning to LEFT (-1): scaleX(-1) plays right -> left.
    f.turnWrap.style.transform = newDir > 0 ? "scaleX(1)" : "scaleX(-1)";
    f.el.classList.add("turning");
    f.turnImg.classList.remove("play");
    void f.turnImg.offsetWidth;
    f.turnImg.classList.add("play");
    f.turningUntil = t + TURN_ANIM_SEC;
    // Update underlying swim direction immediately so when turn finishes it matches seamlessly
    f.swimWrap.style.transform = newDir > 0 ? "scaleX(-1)" : "scaleX(1)";
  }

  function turnFish(f, t) {
    f.dir = -f.dir;
    f.vx = f.dir * f.speed;
    f.lastTurn = t;
    f.pendingTurnAt = null;
    triggerTurnAnim(f, f.dir, t);
  }

  function buildSchool(count, sp) {
    clearSchool();
    measureTank();
    const rec = loadSpecies(sp);
    const aspect = rec.aspect || 1.5;
    const plan = planLanes(count, aspect);
    const innerW = Math.max(40, tankW - 2 * MARGIN);
    const innerH = Math.max(40, tankH - 2 * MARGIN);

    // Distribute fish evenly across rows (e.g. 10 fish in 4 rows -> 3, 3, 2, 2)
    const rowCounts = [];
    const basePerRow = Math.floor(count / plan.rows);
    const extra = count % plan.rows;
    for (let r = 0; r < plan.rows; r++) rowCounts.push(basePerRow + (r < extra ? 1 : 0));

    paradeDir = Math.random() < 0.5 ? 1 : -1;
    lastParadeTurn = -10;

    let idx = 0;
    for (let r = 0; r < plan.rows; r++) {
      const rc = rowCounts[r];
      const cellW = innerW / rc;
      const cellH = innerH / plan.rows;
      const laneY = MARGIN + cellH * (r + 0.5);

      for (let c = 0; c < rc; c++) {
        const el = document.createElement("div");
        el.className = "swimmer";
        el.dataset.index = String(idx);

        const bobEl = document.createElement("div");
        bobEl.className = "sprite-bob";

        const clipEl = document.createElement("div");
        clipEl.className = "sprite-clip";

        const swimWrap = document.createElement("div");
        swimWrap.className = "swim-wrap";
        const swimImg = document.createElement("img");
        swimImg.className = "swim-strip";
        swimImg.src = "img/fish-anim/" + sp.slug + "-swim.webp";
        swimImg.alt = "";
        swimImg.draggable = false;
        swimWrap.appendChild(swimImg);

        const turnWrap = document.createElement("div");
        turnWrap.className = "turn-wrap";
        const turnImg = document.createElement("img");
        turnImg.className = "turn-strip";
        turnImg.src = "img/fish-anim/" + sp.slug + "-turn.webp";
        turnImg.alt = "";
        turnImg.draggable = false;
        turnWrap.appendChild(turnImg);

        clipEl.appendChild(swimWrap);
        clipEl.appendChild(turnWrap);
        bobEl.appendChild(clipEl);
        el.appendChild(bobEl);
        school.appendChild(el);

        // Alternate initial headings in lanes so kids see both left & right swimmers and natural head-on turns
        let dir;
        if (state.pattern === "parade") dir = paradeDir;
        else dir = ((r + c) % 2 === 0) ? 1 : -1;

        const speed = 30 + (idx % 4) * 3.5 + Math.random() * 3;
        const swimDur = Math.max(0.72, Math.min(1.12, 34 / speed));
        swimImg.style.setProperty("--swim-dur", swimDur.toFixed(2) + "s");
        swimImg.style.setProperty("--swim-delay", (-Math.random() * swimDur).toFixed(2) + "s");
        swimWrap.style.transform = dir > 0 ? "scaleX(-1)" : "scaleX(1)";

        const homeX = MARGIN + cellW * (c + 0.5);
        const jitterX = (Math.random() - 0.5) * Math.max(0, cellW - plan.w - GAP) * 0.35;
        const startX = Math.min(tankW - MARGIN - plan.w / 2, Math.max(MARGIN + plan.w / 2, homeX + jitterX));

        const laneBobAmp = Math.min(5.0, Math.max(1.5, (cellH - plan.h - GAP) * 0.34));

        fish.push({
          el, bobEl, swimWrap, turnWrap, img: swimImg, turnImg,
          row: r, col: c, rowCount: rc,
          cellW, cellH,
          homeX, homeY: laneY, laneY, laneBobAmp,
          x: startX, y: laneY,
          vx: dir * speed, vy: 0,
          w: plan.w, h: plan.h,
          dir,
          face: dir > 0 ? -1 : 1,
          phase: Math.random() * Math.PI * 2,
          bobAmp: 2.2 + Math.random() * 1.6,
          bobRate: 1.5 + Math.random() * 0.6,
          speed,
          lastTurn: -10,
          turningUntil: -1,
          pendingTurnAt: null,
          nextHoverTurn: 2.4 + idx * 0.75 + Math.random() * 1.6,
          blockedT: 0,
        });
        idx += 1;
      }
    }

    el_size();
    enforceRowSeparation();
    render(simTime);
  }

  function el_size() {
    fish.forEach((f) => {
      f.el.style.width = f.w.toFixed(1) + "px";
      f.el.style.height = f.h.toFixed(1) + "px";
    });
  }

  function clampFish(f) {
    const minX = MARGIN + f.w / 2, maxX = tankW - MARGIN - f.w / 2;
    const minY = MARGIN + f.h / 2, maxY = tankH - MARGIN - f.h / 2;
    f.x = maxX < minX ? tankW / 2 : Math.min(maxX, Math.max(minX, f.x));
    f.y = maxY < minY ? tankH / 2 : Math.min(maxY, Math.max(minY, f.y));
  }

  // Keep fish strictly separated within each horizontal row (guarantees 0 overlap and neat rows).
  function enforceRowSeparation() {
    const rows = new Map();
    for (let i = 0; i < fish.length; i++) {
      const f = fish[i];
      if (!rows.has(f.row)) rows.set(f.row, []);
      rows.get(f.row).push(f);
    }
    rows.forEach((rowFish) => {
      rowFish.sort((a, b) => a.x - b.x);
      // Left-to-right pass
      for (let i = 0; i < rowFish.length; i++) {
        const f = rowFish[i];
        const minX = MARGIN + f.w / 2;
        if (i === 0) {
          if (f.x < minX) f.x = minX;
        } else {
          const prev = rowFish[i - 1];
          const need = prev.x + (prev.w + f.w) / 2 + GAP;
          if (f.x < need) f.x = need;
        }
      }
      // Right-to-left pass
      for (let i = rowFish.length - 1; i >= 0; i--) {
        const f = rowFish[i];
        const maxX = tankW - MARGIN - f.w / 2;
        if (i === rowFish.length - 1) {
          if (f.x > maxX) f.x = maxX;
        } else {
          const next = rowFish[i + 1];
          const limit = next.x - (next.w + f.w) / 2 - GAP;
          if (f.x > limit) f.x = limit;
        }
      }
      rowFish.forEach(clampFish);
    });
  }

  // ---------- Pattern 1: Steady lanes (default) ----------
  // Each fish stays in its own horizontal row, turns smoothly at walls and on head-on encounters.
  function stepLanes(dt, t) {
    const rows = new Map();
    for (let i = 0; i < fish.length; i++) {
      const f = fish[i];
      if (!rows.has(f.row)) rows.set(f.row, []);
      rows.get(f.row).push(f);
    }

    rows.forEach((rowFish) => {
      rowFish.sort((a, b) => a.x - b.x);
      const m = rowFish.length;

      // 1. Check wall turnarounds
      for (let i = 0; i < m; i++) {
        const f = rowFish[i];
        const distLeft = f.x - f.w / 2 - MARGIN;
        const distRight = tankW - MARGIN - (f.x + f.w / 2);
        if (f.dir < 0 && distLeft <= 4 && t - f.lastTurn > TURN_COOLDOWN) {
          turnFish(f, t);
        } else if (f.dir > 0 && distRight <= 4 && t - f.lastTurn > TURN_COOLDOWN) {
          turnFish(f, t);
        }
      }

      // 2. Check head-on encounters & catch-up between adjacent fish in this lane
      for (let i = 0; i < m - 1; i++) {
        const a = rowFish[i], b = rowFish[i + 1];
        const gap = (b.x - b.w / 2) - (a.x + a.w / 2);
        const turnDist = Math.max(14, Math.min(34, a.w * 0.24));

        // Head-on encounter: swimming toward each other -> turn around instead of pointing at each other!
        if (a.dir > 0 && b.dir < 0 && gap < turnDist) {
          const aLeftFree = i === 0
            ? (a.x - a.w / 2 - MARGIN)
            : ((a.x - a.w / 2) - (rowFish[i - 1].x + rowFish[i - 1].w / 2) - GAP);
          const bRightFree = i + 1 === m - 1
            ? (tankW - MARGIN - (b.x + b.w / 2))
            : ((rowFish[i + 2].x - rowFish[i + 2].w / 2) - (b.x + b.w / 2) - GAP);

          if (t - a.lastTurn > TURN_COOLDOWN && aLeftFree > 8) turnFish(a, t);
          if (t - b.lastTurn > TURN_COOLDOWN && bRightFree > 8) turnFish(b, t);
        }
        // Catch-up: faster fish approaching slower same-direction fish ahead
        else if (a.dir > 0 && b.dir > 0 && gap < GAP + 6) {
          const aLeftFree = i === 0
            ? (a.x - a.w / 2 - MARGIN)
            : ((a.x - a.w / 2) - (rowFish[i - 1].x + rowFish[i - 1].w / 2) - GAP);
          if (t - a.lastTurn > TURN_COOLDOWN && aLeftFree > 18) turnFish(a, t);
        } else if (a.dir < 0 && b.dir < 0 && gap < GAP + 6) {
          const bRightFree = i + 1 === m - 1
            ? (tankW - MARGIN - (b.x + b.w / 2))
            : ((rowFish[i + 2].x - rowFish[i + 2].w / 2) - (b.x + b.w / 2) - GAP);
          if (t - b.lastTurn > TURN_COOLDOWN && bRightFree > 18) turnFish(b, t);
        }
      }

      // 3. Advance horizontally along lane + gentle row-safe vertical bob
      for (let i = 0; i < m; i++) {
        const f = rowFish[i];
        const prevX = f.x;
        // Slightly slower during the 0.34s turn arc so the turnaround reads smoothly
        const turnFactor = t < f.turningUntil ? 0.55 : 1.0;
        f.vx = f.dir * f.speed * turnFactor;
        f.x += f.vx * dt;
        const targetY = f.laneY + Math.sin(t * f.bobRate + f.phase) * f.laneBobAmp;
        f.vy = (targetY - f.y) / Math.max(0.016, dt);
        f.y = targetY;
        f._prevX = prevX;
      }
    });

    enforceRowSeparation();

    // 4. Anti-stall guard: if a fish made almost no progress in its lane, turn toward open space
    for (let i = 0; i < fish.length; i++) {
      const f = fish[i];
      const moved = Math.abs(f.x - (f._prevX !== undefined ? f._prevX : f.x));
      if (dt > 0 && moved / dt < 8) {
        f.blockedT += dt;
        if (f.blockedT > 0.22 && t - f.lastTurn > TURN_COOLDOWN) {
          turnFish(f, t);
          f.blockedT = 0;
        }
      } else {
        f.blockedT = 0;
      }
    }
  }

  // ---------- Pattern 2: Calm school parade ----------
  // All fish swim together in neat rows, wheeling smoothly together at the tank edges.
  function stepParade(dt, t) {
    const paradeSpeed = 30;
    // Check if the leading edge of the school reached the wall
    let hitWall = false;
    for (let i = 0; i < fish.length; i++) {
      const f = fish[i];
      if (paradeDir > 0 && f.x + f.w / 2 >= tankW - MARGIN - 8) hitWall = true;
      if (paradeDir < 0 && f.x - f.w / 2 <= MARGIN + 8) hitWall = true;
    }
    if (hitWall && t - lastParadeTurn > 1.2) {
      paradeDir = -paradeDir;
      lastParadeTurn = t;
      for (let i = 0; i < fish.length; i++) {
        const f = fish[i];
        // Tiny calm wave stagger (0..0.12s) so the school wheels smoothly together
        const leadOrder = paradeDir < 0 ? (f.rowCount - 1 - f.col) : f.col;
        f.pendingTurnAt = t + leadOrder * 0.045;
      }
    }

    for (let i = 0; i < fish.length; i++) {
      const f = fish[i];
      if (f.pendingTurnAt !== null && t >= f.pendingTurnAt) {
        if (f.dir !== paradeDir) turnFish(f, t);
        f.pendingTurnAt = null;
      }
      const turnFactor = t < f.turningUntil ? 0.45 : 1.0;
      f.vx = f.dir * paradeSpeed * turnFactor;
      f.x += f.vx * dt;
      const targetY = f.laneY + Math.sin(t * 1.35 + f.phase) * f.laneBobAmp;
      f.vy = (targetY - f.y) / Math.max(0.016, dt);
      f.y = targetY;
    }
    enforceRowSeparation();
  }

  function step(dt, t) {
    if (state.pattern === "parade") stepParade(dt, t);
    else stepLanes(dt, t);
  }

  function render(t) {
    for (let i = 0; i < fish.length; i++) {
      const f = fish[i];
      if (f.turningUntil > 0 && t >= f.turningUntil) {
        f.turningUntil = -1;
        f.el.classList.remove("turning");
        f.turnImg.classList.remove("play");
      }
      f.face = f.dir > 0 ? -1 : 1;
      const bob = Math.sin(t * f.bobRate + f.phase) * f.bobAmp;
      f.el.style.transform = "translate3d(" + (f.x - f.w / 2).toFixed(2) + "px," + (f.y - f.h / 2).toFixed(2) + "px,0)";
      f.bobEl.style.transform = "translate3d(0," + bob.toFixed(2) + "px,0)";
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
    buildSchool(state.count, state.species);
  }
  window.addEventListener("resize", onResize);
  if (window.ResizeObserver) new ResizeObserver(onResize).observe(school);

  // ---------- gentle ambient rising bubbles ----------
  (function makeBubbles() {
    if (!bubblesEl) return;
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

  function startRound(count, slug, habitat) {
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

    applyHabitat(pickHabitat(state.species, habitat));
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
    // Mix steady lanes and the calm school parade evenly across normal rounds.
    // setRound (tests / previews) leaves the current pattern alone so setPattern stays deterministic.
    state.pattern = nextPattern();
    lastPattern = state.pattern;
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

  // ---------- test & preview hook ----------
  window.__fishCount = {
    setRound(count, slug, habitat) {
      startRound(
        Math.max(1, Math.min(10, Number(count) || 1)),
        slug || (state.species && state.species.slug) || SPECIES[0].slug,
        habitat
      );
    },
    setPattern(name) {
      if (PATTERNS.indexOf(name) < 0) return false;
      state.pattern = name;
      lastPattern = name;
      if (state.species && state.count) buildSchool(state.count, state.species);
      return true;
    },
    next() { newRound(); },
    getState() {
      return {
        round: state.round,
        count: state.count,
        slug: state.species ? state.species.slug : null,
        name: state.species ? state.species.name : null,
        habitat: state.habitat,
        pattern: state.pattern,
        solved: state.solved,
        wrong: Array.from(state.wrong),
        stars: state.stars,
        prompt: promptEl.textContent,
        banner: banner.hidden ? null : bannerText.textContent,
        tank: { width: tankW, height: tankH },
        fish: fish.map((f) => ({
          x: f.x, y: f.y, w: f.w, h: f.h, vx: f.vx, vy: f.vy, dir: f.dir, face: f.face,
          row: f.row, turning: simTime < f.turningUntil,
          facesRight: state.species ? state.species.facesRight : false,
        })),
      };
    },
    species: SPECIES.map((s) => s.slug),
    habitats: Object.keys(HABITATS),
    patterns: PATTERNS.slice(),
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

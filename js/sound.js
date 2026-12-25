// Fish Count sounds, synthesised with the Web Audio API (no audio files).
// Same iOS-safe unlock / resume handling as Fish ID: before every sound the
// context is resumed with a short timeout; if it will not run, it is replaced,
// so only one context is ever alive. Sounds asked for while audio wakes up
// wait briefly and play once it runs; stale ones are dropped.
(function () {
  const Ctor = window.AudioContext || window.webkitAudioContext;
  const RESUME_TIMEOUT = 400;
  const STALE_AFTER = 600;
  const LEAD = 0.025;
  let ctx = null;
  let inflight = null;
  let unlocked = false;

  const now = () => (window.performance && performance.now ? performance.now() : Date.now());

  function closeQuietly(c) {
    if (!c || c.state === "closed") return;
    try {
      const p = c.close();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (e) { /* ignore */ }
  }

  function create() {
    if (!Ctor) return null;
    closeQuietly(ctx);
    ctx = null;
    try { ctx = new Ctor(); } catch (e) { ctx = null; }
    return ctx;
  }

  function ensure() {
    if (!ctx || ctx.state === "closed") create();
    return ctx;
  }

  function resumeWithin(c, ms) {
    let p;
    try { p = c.resume(); } catch (e) { return Promise.resolve(false); }
    if (!p || typeof p.then !== "function") return Promise.resolve(c.state === "running");
    return Promise.race([
      p.then(() => true, () => false),
      new Promise((res) => setTimeout(() => res(false), ms)),
    ]);
  }

  function ready() {
    if (inflight) return inflight;
    inflight = (async () => {
      let c = ensure();
      if (!c) return null;
      if (c.state === "running") { unlocked = true; return c; }
      await resumeWithin(c, RESUME_TIMEOUT);
      if (c.state !== "running" && unlocked) {
        c = create();
        if (!c) return null;
        if (c.state !== "running") await resumeWithin(c, RESUME_TIMEOUT);
      }
      if (c.state === "running") unlocked = true;
      return c;
    })().finally(() => { inflight = null; });
    return inflight;
  }

  function resumeSoft() {
    if (!ctx) return;
    const p = ready();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }

  // Inside a user gesture: resume synchronously and play a one-sample silent buffer,
  // which is what makes iOS fully unlock Web Audio.
  function unlockInGesture() {
    const c = ensure();
    if (!c) return Promise.resolve(null);
    try {
      if (c.state !== "running") {
        const p = c.resume();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
      const src = c.createBufferSource();
      src.buffer = c.createBuffer(1, 1, c.sampleRate || 22050);
      src.connect(c.destination);
      src.start(0);
    } catch (e) { /* ignore */ }
    return ready();
  }

  function waitForState(c, ms) {
    return new Promise((res) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        try { c && c.removeEventListener && c.removeEventListener("statechange", finish); } catch (e) { /* ignore */ }
        res();
      };
      try { c && c.addEventListener && c.addEventListener("statechange", finish); } catch (e) { /* ignore */ }
      setTimeout(finish, ms);
    });
  }

  async function withCtx(play) {
    const asked = now();
    for (;;) {
      const c = await ready();
      const waited = now() - asked;
      if (c && c.state === "running") {
        if (waited > STALE_AFTER) return false;
        play(c, c.currentTime + LEAD);
        return true;
      }
      if (waited >= STALE_AFTER) return false;
      await waitForState(c, Math.min(150, STALE_AFTER - waited));
    }
  }

  // ---------- instruments ----------
  function masterBus(c, t, level) {
    const m = c.createGain();
    m.gain.setValueAtTime(level, t);
    m.connect(c.destination);
    return m;
  }

  // Marimba / bell: a soft triangle fundamental plus a quiet sine two octaves up
  // (the bright "ping"), with a quick attack and a natural ringing decay.
  function marimba(c, out, freq, start, dur, vol) {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol, start + 0.006);
    g.gain.exponentialRampToValueAtTime(vol * 0.35, start + Math.min(dur, 0.18));
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    g.connect(out);
    const o = c.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(freq, start);
    o.connect(g);
    o.start(start); o.stop(start + dur + 0.03);

    const g2 = c.createGain();
    g2.gain.setValueAtTime(0.0001, start);
    g2.gain.exponentialRampToValueAtTime(vol * 0.28, start + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, start + Math.min(dur, 0.22));
    g2.connect(out);
    const o2 = c.createOscillator();
    o2.type = "sine";
    o2.frequency.setValueAtTime(freq * 4, start);
    o2.connect(g2);
    o2.start(start); o2.stop(start + dur + 0.03);
  }

  function bell(c, out, freq, start, dur, vol) {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol, start + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    g.connect(out);
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(freq, start);
    o.connect(g);
    o.start(start); o.stop(start + dur + 0.03);
  }

  // Soft bubble "bloop": a sine that sweeps upward quickly.
  function bubble(c, out, start, f0, f1, dur, vol) {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol, start + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    g.connect(out);
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(f0, start);
    o.frequency.exponentialRampToValueAtTime(f1, start + dur * 0.8);
    o.connect(g);
    o.start(start); o.stop(start + dur + 0.03);
  }

  const N = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
    C6: 1046.50, D6: 1174.66, E6: 1318.51, F6: 1396.91, G6: 1567.98, A6: 1760.00,
    C7: 2093.00, E7: 2637.02, G7: 3135.96,
  };

  // ---------- success songs: three joyful variations ----------
  // A: bouncy rising C-major run into a bright chord with sparkles.
  function successA(c, t, out) {
    const step = 0.13;
    [N.C5, N.E5, N.G5, N.C6, N.E6].forEach((f, i) => marimba(c, out, f, t + i * step, 0.32, 0.30));
    marimba(c, out, N.D6, t + 5 * step, 0.22, 0.22);
    const ch = t + 6 * step + 0.04;
    [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => marimba(c, out, f, ch, 1.1, 0.20 - i * 0.015));
    bell(c, out, N.C7, ch, 0.9, 0.07);
    [N.E7, N.G7, N.E7, N.C7].forEach((f, i) => bell(c, out, f, ch + 0.12 + i * 0.09, 0.2, 0.035));
    bubble(c, out, ch + 0.05, 500, 1200, 0.16, 0.16);
    bubble(c, out, ch + 0.24, 650, 1500, 0.16, 0.14);
  }

  // B: skipping "ta-da-da-DAA" fanfare in G major, ending on a shimmering chord.
  function successB(c, t, out) {
    marimba(c, out, N.G5, t + 0.00, 0.20, 0.28);
    marimba(c, out, N.G5, t + 0.12, 0.16, 0.24);
    marimba(c, out, N.B5, t + 0.24, 0.22, 0.28);
    marimba(c, out, N.D6, t + 0.38, 0.22, 0.28);
    marimba(c, out, N.B5, t + 0.52, 0.18, 0.22);
    marimba(c, out, N.D6, t + 0.64, 0.26, 0.30);
    const ch = t + 0.82;
    [N.G4, N.B4, N.D5, N.G5, N.B5].forEach((f, i) => marimba(c, out, f, ch, 1.05, 0.18 - i * 0.012));
    [N.G6, N.B5 * 2, N.D6 * 2, N.G6 * 2].forEach((f, i) => bell(c, out, f, ch + 0.10 + i * 0.08, 0.22, 0.035));
    bubble(c, out, t + 0.70, 520, 1300, 0.15, 0.15);
    bubble(c, out, ch + 0.20, 700, 1600, 0.15, 0.13);
  }

  // C: playful up-and-down hop (C E G E G C) then a happy chord and bubbles.
  function successC(c, t, out) {
    const seq = [N.E5, N.G5, N.E5, N.A5, N.G5, N.C6, N.E6];
    seq.forEach((f, i) => marimba(c, out, f, t + i * 0.115, 0.26, i === seq.length - 1 ? 0.32 : 0.26));
    const ch = t + seq.length * 0.115 + 0.05;
    [N.F4 * 1.0, N.A4, N.C5, N.F5, N.A5].forEach((f, i) => marimba(c, out, f, ch, 1.0, 0.17 - i * 0.01));
    [N.C6 * 2, N.A6, N.C7, N.A6].forEach((f, i) => bell(c, out, f, ch + 0.1 + i * 0.09, 0.2, 0.032));
    bubble(c, out, t + 0.30, 480, 1100, 0.15, 0.14);
    bubble(c, out, ch + 0.02, 600, 1400, 0.16, 0.15);
    bubble(c, out, ch + 0.22, 760, 1700, 0.14, 0.12);
  }

  const SUCCESS = [successA, successB, successC];
  let lastSuccess = -1;
  function successSong(c, t) {
    const out = masterBus(c, t, 0.75);
    let i = Math.floor(Math.random() * SUCCESS.length);
    if (i === lastSuccess) i = (i + 1 + Math.floor(Math.random() * (SUCCESS.length - 1))) % SUCCESS.length;
    lastSuccess = i;
    SUCCESS[i](c, t, out);
    return i;
  }

  // ---------- fail songs: gentle, playful "try again" phrases ----------
  // Soft rounded reed: triangle + a little sine, slight downward bend at the end.
  function softNote(c, out, freq, start, dur, vol, bendTo) {
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1800, start);
    lp.Q.value = 0.8;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol, start + 0.03);
    g.gain.setValueAtTime(vol, start + Math.max(0.04, dur - 0.1));
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    lp.connect(g).connect(out);
    const o = c.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(freq, start);
    if (bendTo) {
      o.frequency.setValueAtTime(freq, start + dur * 0.45);
      o.frequency.exponentialRampToValueAtTime(bendTo, start + dur);
    }
    o.connect(lp);
    o.start(start); o.stop(start + dur + 0.03);
    const o2 = c.createOscillator();
    const g2 = c.createGain();
    o2.type = "sine";
    o2.frequency.setValueAtTime(freq * 2, start);
    g2.gain.setValueAtTime(vol * 0.18, start);
    o2.connect(g2).connect(lp);
    o2.start(start); o2.stop(start + dur + 0.03);
  }

  // A: "wah wah wah-wahhh" — three gentle steps down, last one drooping with a wobble.
  function failA(c, t, out) {
    softNote(c, out, N.G4, t + 0.00, 0.26, 0.30);
    softNote(c, out, N.E4, t + 0.27, 0.26, 0.30);
    softNote(c, out, N.D4, t + 0.54, 0.24, 0.28);
    softNote(c, out, N.C4, t + 0.80, 0.62, 0.30, N.C4 * 0.89);
  }

  // B: friendly "uh-oh" slide down and a little bounce back up, like a question.
  function failB(c, t, out) {
    softNote(c, out, N.A4, t + 0.00, 0.30, 0.30, N.G4);
    softNote(c, out, N.F4, t + 0.32, 0.30, 0.28, N.E4);
    softNote(c, out, N.D4, t + 0.66, 0.26, 0.28);
    softNote(c, out, N.E4, t + 0.92, 0.40, 0.26);
  }

  const FAIL = [failA, failB];
  let lastFail = -1;
  function failSong(c, t) {
    const out = masterBus(c, t, 0.7);
    let i = (lastFail + 1) % FAIL.length;
    lastFail = i;
    FAIL[i](c, t, out);
    return i;
  }

  // Tiny soft "blup" when a fish is tapped.
  function tapPop(c, t) {
    const out = masterBus(c, t, 0.6);
    bubble(c, out, t, 420, 1100, 0.14, 0.22);
  }

  const Sound = {
    unlock() { return unlockInGesture(); },
    success() { return withCtx((c, t) => successSong(c, t)); },
    fail() { return withCtx((c, t) => failSong(c, t)); },
    pop() { return withCtx((c, t) => tapPop(c, t)); },
    _ready: ready,
    _ctx() { return ctx; },
  };

  let warmed = false;
  function firstGesture() {
    if (warmed && ctx && ctx.state === "running") return;
    warmed = true;
    unlockInGesture().catch(() => {});
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") resumeSoft();
  });
  window.addEventListener("pageshow", resumeSoft);
  window.addEventListener("focus", resumeSoft);
  window.addEventListener("pointerdown", firstGesture, { passive: true, capture: true });
  window.addEventListener("touchend", firstGesture, { passive: true, capture: true });

  window.Sound = Sound;
})();

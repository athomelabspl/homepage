// Breathe with me: the app breathing sheet on a canvas. Markup: the [data-breathe] block in reference/pages/landing.html; strings come from data-str (JSON) built from strings.json breathe.* keys.
// Use as the body of an Astro <script> in the component that renders the markup (Astro bundles it once per page).
// 8. Breathe with me. A small copy of the app's breathing sheet (BreathingDotField.tsx, breathClock.ts):
//    4-1-5 rhythm, S = (150 + 280 p) on a 26px dot grid, lime disc of dots, pale ring at its edge,
//    glow that swells with the breath, a soft wash during the hold, and the settling wave at the end.
document.querySelectorAll('[data-breathe]').forEach(function(w){
  var S = JSON.parse(w.getAttribute('data-str'));
  var CYCLES = parseInt(w.getAttribute('data-cycles'), 10) || 3;
  var DUR = [4000, 1000, 5000], KIND = ['inhale', 'hold', 'exhale'], CYCLE_MS = 10000;
  var PITCH = 26, ROW0 = 6;
  var LIME = '143,191,122', RING = '214,235,190';
  var cv = w.querySelector('canvas'), ctx = cv.getContext('2d');
  var word = w.querySelector('[data-word]'), meta = w.querySelector('[data-meta]'), live = w.querySelector('[data-live]');
  var center = w.querySelector('[data-center]'), btn = w.querySelector('[data-breathe-btn]'), done = w.querySelector('[data-done]');
  var bar = w.querySelector('[data-dots]'), pips = [].slice.call(bar.children), foot = w.querySelector('.breathe-foot'), head = w.querySelector('.breathe-head');
  var panel = w.closest('.tour-panel'), tour = w.closest('.tour');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var W = 0, H = 0, HF = 1, k = 1, cx = 0, cy = 0, dots = [], wave = [];
  var state = 'idle', elapsed = 0, last = 0, raf = 0, onScreen = true;
  var p = 0, hold = 0, rp = 0, cycleP = 0, cycle = 0, key = '', secs = 0;
  var doneAt = 0;

  function ease(x){ x = Math.min(1, Math.max(0, x)); return 0.5 - 0.5 * Math.cos(Math.PI * x); }
  function easeOutCubic(x){ return 1 - Math.pow(1 - x, 3); }
  // Ring leaves slowly and gathers pace: cubic-bezier(.12,0,.39,0), close enough as a sine ease-in.
  function easeInSine(x){ return 1 - Math.cos((x * Math.PI) / 2); }

  function fade(y){ var t = y / HF; if (t <= 0) return 0; if (t < 0.24) return t / 0.24; if (t <= 0.66) return 1; if (t < 0.84) return 1 - (t - 0.66) / 0.18; return 0; }
  function size(){
    var r = w.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height; if (!W || !H) return;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // The field sits between the title and the controls, so the full breath never runs under either.
    var headB = head.offsetTop + head.offsetHeight + 4, footTop0 = foot.offsetTop - 8; HF = footTop0 / 0.84; cx = W / 2; cy = (headB + footTop0) / 2;
    k = Math.min(W / 390, (footTop0 - headB) / 2 / 175); w.style.setProperty('--cy', Math.round(cy) + 'px');
    var ox = ((cx % PITCH) + PITCH) % PITCH; dots = [];
    for (var y = ROW0; y < H; y += PITCH) { var f = fade(y); if (f > 0) for (var x = ox; x < W; x += PITCH) dots.push([x, y, f]); }
    // Settling wave: 9 x 5 on the grid, below the closing line and above the controls.
    var footTop = foot.offsetTop - 14, first = Math.ceil((H * 0.4 - ROW0) / PITCH), rows = 0; wave = [];
    while (rows < 5 && ROW0 + (first + rows) * PITCH <= footTop) rows++;
    var c0 = Math.round((cx - ox) / PITCH) - 4;
    for (var c = 0; c < 9; c++) for (var rr = 0; rr < rows; rr++) wave.push([ox + (c0 + c) * PITCH, ROW0 + (first + rr) * PITCH, [0.5, 0.6, 0.7, 0.8, 0.9][rr + 5 - rows], c * 0.45 + rr * 0.2]);
    draw(performance.now());
  }

  function circle(x, y, r, color){ ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
  function radial(r, stops, alpha, drawR){
    var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(r, 1));
    stops.forEach(function(s){ g.addColorStop(s[0], s[1]); });
    ctx.globalAlpha = alpha; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, Math.max(drawR || r, 1), 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
  }

  function draw(now){
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    var finished = state === 'done', t = finished ? Math.min(1, (now - doneAt) / 4200) : 0;
    var Spx = (150 + 280 * p) * k, i, d, a, dx, dy;
    if (!finished) {
      var R = 0.55 * Math.max(W, H);
      radial(R, [[0, 'rgba(' + LIME + ',.34)'], [0.6, 'rgba(' + LIME + ',0)'], [1, 'rgba(' + LIME + ',0)']], 0.1 + 0.5 * p, R * (0.5 + 0.9 * p));
      if (hold > 0.001) radial(Spx * 0.36, [[0, 'rgba(' + LIME + ',1)'], [0.72, 'rgba(' + LIME + ',0)'], [1, 'rgba(' + LIME + ',0)']], hold * 0.38);
    } else {
      var R2 = 0.72 * Math.max(W, H);
      radial(R2, [[0, 'rgba(' + LIME + ',.3)'], [0.55, 'rgba(' + LIME + ',0)'], [1, 'rgba(' + LIME + ',0)']], reduce.matches ? 1 : easeOutCubic(t));
    }
    // Base grid.
    for (i = 0; i < dots.length; i++) circle(dots[i][0], dots[i][1], 1.5, 'rgba(255,255,255,' + (0.08 * dots[i][2]).toFixed(3) + ')');
    // Disc: solid to 0.318 S, gone by 0.481 S. The light is dots, not a blob.
    if (!finished) {
      var inner = 0.318 * Spx, outer = 0.481 * Spx;
      for (i = 0; i < dots.length; i++) { dx = dots[i][0] - cx; dy = dots[i][1] - cy; d = Math.sqrt(dx * dx + dy * dy);
        if (d >= outer) continue; a = d <= inner ? 1 : 1 - (d - inner) / (outer - inner); circle(dots[i][0], dots[i][1], 2.6, 'rgba(' + LIME + ',' + (a * Math.min(1, dots[i][2] * 1.5)).toFixed(3) + ')'); }
    }
    // Ring at the edge of the breath; when finished it spreads out across the field and fades.
    var ringS = finished ? (120 + 880 * easeInSine(t)) * k : Spx, ringA = 1;
    if (finished) ringA = reduce.matches ? 0 : t <= 0.45 ? 1 : Math.max(0, 1 - (t - 0.45) / 0.3);
    if (ringA > 0) {
      var rr = 0.488 * ringS, a0 = 0.389 / 0.488, pk = 0.438 / 0.488;
      for (i = 0; i < dots.length; i++) { dx = dots[i][0] - cx; dy = dots[i][1] - cy; d = Math.sqrt(dx * dx + dy * dy) / rr;
        if (d <= a0 || d >= 1) continue; a = d < pk ? (d - a0) / (pk - a0) : 1 - (d - pk) / (1 - pk);
        circle(dots[i][0], dots[i][1], 3.4, 'rgba(' + RING + ',' + (a * dots[i][2] * ringA).toFixed(3) + ')'); }
    }
    // Settling wave, after the ring has gone.
    if (finished) {
      var since = now - doneAt, fin = reduce.matches ? 1 : Math.max(0, Math.min(1, (since - 3800) / 2000)), clock = since / 8000;
      if (fin > 0) for (i = 0; i < wave.length; i++) { var v = wave[i], ph = (clock + v[3] / 8) % 1, tri = ph < 0.5 ? ph * 2 : (1 - ph) * 2;
        var yy = reduce.matches ? 0 : -9 + 18 * ease(tri);
        circle(v[0], v[1] + yy, 4, 'rgba(' + LIME + ',' + (v[2] * easeOutCubic(fin)).toFixed(3) + ')'); }
    }
  }

  function setWord(text, sub){
    if (word.textContent !== text) { word.textContent = text; word.classList.remove('enter'); void word.offsetWidth; word.classList.add('enter'); live.textContent = text; }
    meta.textContent = sub;
  }
  function setPips(){
    pips.forEach(function(el, n){ el.style.opacity = state === 'done' || n < cycle ? 1 : n > cycle || state === 'idle' ? 0.18 : (0.25 + 0.75 * cycleP).toFixed(3); });
    var now = state === 'done' ? CYCLES : state === 'idle' ? 0 : cycle + 1;
    bar.setAttribute('aria-valuenow', now); bar.setAttribute('aria-label', S.countOf.replace('{c}', now).replace('{t}', CYCLES));
  }

  function step(now){
    raf = 0;
    if (state === 'running') {
      // Leave the tour step or scroll away: pause, like the app does when it goes to the background.
      if (!onScreen || (panel && tour && tour.classList.contains('is-pinned') && !panel.classList.contains('on'))) { pause(); return; }
      var dt = Math.min(100, now - last); last = now; elapsed += dt;
      if (elapsed >= CYCLE_MS * CYCLES) { finish(now); return; }
      cycle = Math.floor(elapsed / CYCLE_MS); var inC = elapsed - cycle * CYCLE_MS, acc = 0, ph = 0;
      while (ph < 2 && inC >= acc + DUR[ph]) { acc += DUR[ph]; ph++; }
      var tt = (inC - acc) / DUR[ph], kind = KIND[ph];
      var target = kind === 'inhale' ? ease(tt) : kind === 'hold' ? 1 : 1 - ease(tt);
      if (reduce.matches) { var tp = kind === 'exhale' ? 0 : 1; p += (tp - p) * Math.min(1, dt / 300); }
      else p = target;
      var ht = !reduce.matches && kind === 'hold' ? 0.5 - 0.5 * Math.cos(((inC - acc) / 4200) * Math.PI * 2) : 0;
      hold += (ht - hold) * Math.min(1, dt / 520);
      cycleP = inC / CYCLE_MS;
      secs = Math.max(1, Math.ceil((DUR[ph] - (inC - acc)) / 1000));
      setWord(S[kind], String(secs));
      setPips();
    }
    draw(now);
    if (state === 'running' || (state === 'done' && !reduce.matches && onScreen)) raf = requestAnimationFrame(step);
  }
  function loop(){ if (!raf) raf = requestAnimationFrame(step); }

  function start(){ state = 'running'; elapsed = 0; p = 0; hold = 0; cycle = 0; cycleP = 0; w.dataset.state = 'running'; btn.textContent = S.pause; center.setAttribute('aria-label', S.pause); last = performance.now(); loop(); }
  function pause(){ state = 'paused'; w.dataset.state = 'paused'; btn.textContent = S.resume; center.setAttribute('aria-label', S.resume); setWord(S.paused, S.tapResume); draw(performance.now()); }
  function resume(){ state = 'running'; w.dataset.state = 'running'; btn.textContent = S.pause; center.setAttribute('aria-label', S.pause); last = performance.now(); loop(); }
  function finish(now){ state = 'done'; w.dataset.state = 'done'; doneAt = now; p = 0; hold = 0; btn.textContent = S.again; live.textContent = S.done; setPips(); loop(); }
  function toggle(){ if (state === 'idle' || state === 'done') start(); else if (state === 'running') pause(); else resume(); }

  btn.addEventListener('click', toggle);
  center.addEventListener('click', toggle);
  if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ onScreen = es[0].isIntersecting; if (onScreen && state === 'done') loop(); }).observe(w);
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(w); else window.addEventListener('resize', size);
  setPips(); size();
});

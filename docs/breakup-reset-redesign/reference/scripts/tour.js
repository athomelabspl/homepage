// Feature tour: pins the night band and switches one step at a time on wide screens (tour at least 900px wide); plain list otherwise. Markup: reference/pages/landing.html ([data-tour], [data-track], [data-stage], [data-tabs], [data-tab], [data-panel], .tour-phone img.shot).
// Use as the body of an Astro <script> in the component that renders the markup (Astro bundles it once per page).
// 7. Feature tour. Wide screens (tour at least 900px wide): the stage pins and the scroll position picks one
//    step at a time. Each step owns a fixed stretch of scroll (stepLen), so the words and the phone always
//    change together and two topics are never on screen at once. Tabs show progress and jump to a step.
//    Narrow screens or no script: the markup stays a stacked list.
document.querySelectorAll('[data-tour]').forEach(function(tour){
  var track = tour.querySelector('[data-track]'), stage = tour.querySelector('[data-stage]');
  var panels = [].slice.call(tour.querySelectorAll('[data-panel]'));
  var tabs = [].slice.call(tour.querySelectorAll('[data-tab]'));
  var bars = tabs.map(function(t){ return t.querySelector('.bar i'); });
  var shots = [].slice.call(tour.querySelectorAll('.tour-phone img.shot'));
  var tablist = tour.querySelector('[data-tabs]');
  var N = panels.length, pinned = false, active = -1, stepLen = 600, stageH = 800, top = 0, ticking = false;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');

  function setActive(i){
    if (i === active) return; active = i;
    panels.forEach(function(p, n){ p.classList.toggle('on', n === i); });
    shots.forEach(function(s, n){ s.classList.toggle('on', n === i); });
    tabs.forEach(function(t, n){ t.setAttribute('aria-selected', String(n === i)); t.tabIndex = n === i ? 0 : -1; });
  }
  function roles(on){
    if (on) { tablist.setAttribute('role', 'tablist'); tabs.forEach(function(t){ t.setAttribute('role', 'tab'); });
      panels.forEach(function(p, n){ p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', tabs[n].id); }); }
    else { tablist.removeAttribute('role'); tabs.forEach(function(t){ t.removeAttribute('role'); });
      panels.forEach(function(p){ p.removeAttribute('role'); p.removeAttribute('aria-labelledby'); }); }
  }
  function scrolled(){ return top - track.getBoundingClientRect().top; }
  function update(){
    ticking = false; if (!pinned) return;
    var y = Math.max(0, Math.min(scrolled(), N * stepLen - 1));
    var i = Math.min(N - 1, Math.floor(y / stepLen));
    setActive(i);
    // Each tab's bar fills while you scroll through its step (scroll-linked, so no transition).
    bars.forEach(function(b, n){ var f = n < i ? 1 : n > i ? 0 : (y - i * stepLen) / stepLen; b.style.transform = 'scaleX(' + f.toFixed(3) + ')'; });
  }
  function onScroll(){ if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  function layout(){
    var wide = tour.clientWidth >= 900;
    if (wide !== pinned) { pinned = wide; tour.classList.toggle('is-pinned', wide); roles(wide); }
    if (!pinned) { track.style.height = ''; stage.style.height = ''; panels.forEach(function(p){ p.classList.add('on'); }); active = -1; return; }
    top = parseFloat(getComputedStyle(stage).top) || 0;
    // Capped in px: the stage and each step never grow with a very tall window or an auto-sized frame.
    stageH = Math.min(window.innerHeight - top, 860);
    stepLen = Math.round(Math.min(window.innerHeight * 0.7, 620));
    stage.style.height = stageH + 'px';
    track.style.height = (stageH + N * stepLen) + 'px';
    tour.style.setProperty('--phone-w', Math.round(Math.min(330, (stageH - 120) * 0.47)) + 'px');
    active = -1; update();
  }
  function go(i, focus){
    var y = track.getBoundingClientRect().top + window.scrollY - top + i * stepLen + Math.round(stepLen * 0.15);
    window.scrollTo({ top: y, behavior: reduce.matches ? 'auto' : 'smooth' });
    setActive(i); if (focus) tabs[i].focus();
  }
  tabs.forEach(function(t, n){ t.addEventListener('click', function(){ go(n, false); }); });
  tablist.addEventListener('keydown', function(e){
    var k = e.key, i = active < 0 ? 0 : active;
    if (k === 'ArrowRight' || k === 'ArrowDown') i = Math.min(N - 1, i + 1);
    else if (k === 'ArrowLeft' || k === 'ArrowUp') i = Math.max(0, i - 1);
    else if (k === 'Home') i = 0; else if (k === 'End') i = N - 1; else return;
    e.preventDefault(); go(i, true);
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', layout);
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(tour);
  layout();
});

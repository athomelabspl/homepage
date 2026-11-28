// Mobile menu: opens and closes the header menu, traps focus while open, closes on Escape. Markup: reference/pages/global.html (.menu-btn, data-menu-root, panel with id = aria-controls).
// Use as the body of an Astro <script> in the component that renders the markup (Astro bundles it once per page).
// 3. Mobile menu: open/close, focus trap, Escape.
document.querySelectorAll('.menu-btn').forEach(function(btn){
  var panel = document.getElementById(btn.getAttribute('aria-controls'));
  var lbl = btn.querySelector('.ml');
  function set(open, focusBtn){
    btn.setAttribute('aria-expanded', String(open)); panel.hidden = !open;
    lbl.textContent = open ? btn.dataset.labelClose : btn.dataset.labelOpen;
    if (open) { var f = panel.querySelector('a'); if (f) f.focus(); } else if (focusBtn) btn.focus();
  }
  btn.addEventListener('click', function(){ set(btn.getAttribute('aria-expanded') !== 'true', true); });
  btn.closest('[data-menu-root]').addEventListener('keydown', function(e){
    if (btn.getAttribute('aria-expanded') !== 'true') return;
    if (e.key === 'Escape') { set(false, true); return; }
    if (e.key !== 'Tab') return;
    var items = [btn].concat([].slice.call(panel.querySelectorAll('a,button')));
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
});

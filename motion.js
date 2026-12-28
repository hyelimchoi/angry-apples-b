/* Page transition and pointer card. Both are skipped for reduced motion; the card is for mouse users only. */
(function () {
  var html = document.documentElement, rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (rm) return;
  var A = '<svg viewBox="0 0 95 82.26" aria-hidden="true"><path d="M48.78 62.89L56.13 75.64L59.96 82.26L94.98 82.26L75.84 49.11L71.15 40.98L47.49 0L28.28 33.27L32.73 40.98L37.43 49.11L19.13 49.11L0 82.26L37.6 82.26L41.42 75.64Z"></path></svg>';
  var pt = document.createElement('div'); pt.className = 'aa-pt'; pt.setAttribute('aria-hidden', 'true'); pt.innerHTML = A; document.body.appendChild(pt);
  function reset() { pt.className = 'aa-pt'; html.classList.remove('pt-in'); }
  if (html.classList.contains('pt-in')) {
    try { sessionStorage.removeItem('aaPt'); } catch (e) {}
    pt.className = 'aa-pt full'; html.classList.remove('pt-in');
    var tries = 0;
    (function wait() {
      if (!document.querySelector('.hd') && tries++ < 40) { setTimeout(wait, 50); return; }
      setTimeout(function () { pt.className = 'aa-pt lift'; setTimeout(reset, 620); }, 90);
    })();
  }
  window.addEventListener('pageshow', function (e) { if (e.persisted) { try { sessionStorage.removeItem('aaPt'); } catch (x) {} reset(); } });
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target || a.hasAttribute('download')) return;
    var u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
    if (!/(\.html|\/)$/.test(u.pathname)) return;
    e.preventDefault();
    try { sessionStorage.setItem('aaPt', '1'); } catch (x) {}
    pt.className = 'aa-pt cover';
    setTimeout(function () { location.href = u.href; }, 430);
    setTimeout(reset, 4000);
  });
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var pv, cur = null, x = 0, y = 0, tx = 0, ty = 0, sc = 0, raf = 0, T = ['#370f61', '#890149', '#232246'];
  function draw() {
    x += (tx - x) * .16; y += (ty - y) * .16; sc += ((cur ? 1 : 0) - sc) * .2;
    pv.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + sc.toFixed(3) + ') rotate(' + Math.max(-9, Math.min(9, (tx - x) * .06)).toFixed(2) + 'deg)';
    raf = cur || sc > .004 ? requestAnimationFrame(draw) : 0; if (!raf) pv.style.visibility = 'hidden';
  }
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var r = e.target.closest && e.target.closest('a[data-num]');
    if (r && innerWidth < 1200) r = null;
    if (!r && !cur) return;
    if (!pv) { pv = document.createElement('div'); pv.className = 'aa-pv'; pv.setAttribute('aria-hidden', 'true'); document.body.appendChild(pv); }
    if (r) pv.classList.toggle('sm', r.classList.contains('pg-row'));
    /* stay in the empty part of the row so the card never covers its text */
    var w = pv.offsetWidth, sm = pv.classList.contains('sm'), lo = innerWidth * (sm ? .36 : .73), hi = sm ? innerWidth * .485 - w : innerWidth - w - 12;
    tx = lo + (hi - lo) * Math.max(0, Math.min(1, e.clientX / innerWidth)); ty = Math.max(12, Math.min(innerHeight - w - 12, e.clientY - w * .5));
    if (r !== cur) {
      if (r) { pv.innerHTML = '<b></b><span></span>'; pv.firstChild.textContent = r.getAttribute('data-num'); pv.lastChild.textContent = r.getAttribute('data-cap'); pv.style.background = T[[].indexOf.call(r.parentNode.children, r) % 3]; if (sc < .02) { x = tx; y = ty; } }
      cur = r;
    }
    pv.style.visibility = 'visible'; if (!raf) raf = requestAnimationFrame(draw);
  }, { passive: true });
  document.addEventListener('scroll', function () { cur = null; }, { passive: true });
})();

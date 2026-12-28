/* Angry Apples sub-pages: clock, menu, reveals, forms */
(function () {
  var root = document.querySelector('[data-aa="w"]');
  function clock() {
    var t = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }).format(new Date());
    [].forEach.call(document.querySelectorAll('[data-nyc]'), function (e) { e.textContent = t; });
  }
  clock(); setInterval(clock, 20000);
  var menu = document.getElementById('w-menu'), ob = document.querySelector('[data-menu-open]'), cb = document.querySelector('[data-menu-close]');
  function setMenu(on) { if (!menu) return; menu.classList.toggle('open', on); if (ob) ob.setAttribute('aria-expanded', on ? 'true' : 'false'); document.documentElement.style.overflow = on ? 'hidden' : ''; }
  if (ob) ob.addEventListener('click', function () { setMenu(true); if (cb) cb.focus(); });
  if (cb) cb.addEventListener('click', function () { setMenu(false); if (ob) ob.focus(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = [].slice.call(document.querySelectorAll('[data-rv]'));
  function split(el) {
    var n = 0, w = document.createTreeWalker(el, 4, null), t, T = [], total = el.textContent.length, step = total > 26 ? 26 / total : 1;
    while ((t = w.nextNode())) T.push(t);
    if (/^H[1-3]$/.test(el.tagName)) el.setAttribute('aria-label', T.map(function (x) { return x.nodeValue; }).join(' ').replace(/\s+/g, ' ').trim());
    T.forEach(function (x) {
      var f = document.createDocumentFragment();
      x.nodeValue.split(/(\s+)/).forEach(function (p) {
        if (!p) return;
        if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; }
        var wd = document.createElement('span'); wd.className = 'wd';
        p.split('').forEach(function (ch) { var c = document.createElement('span'); c.className = 'c'; c.textContent = ch; c.style.setProperty('--i', (n++ * step).toFixed(2)); wd.appendChild(c); });
        f.appendChild(wd);
      });
      x.parentNode.replaceChild(f, x);
    });
  }
  if (!rm && 'IntersectionObserver' in window && root) {
    [].forEach.call(root.querySelectorAll('.pg-h,.pg-h2,.fe-slg,.pg-scr .n'), function (e) { split(e); if (e.hasAttribute('data-rv')) e.setAttribute('data-rv', 'zc'); });
    [].forEach.call(root.querySelectorAll('.pg-row .t,.pg-next b'), function (e) { if (e.closest('[data-rv]')) { split(e); e.classList.add('fx'); } });
    root.classList.add('armed');
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -3% 0px' });
    els.forEach(function (e) { if (e.closest('.fe')) e.classList.add('in'); else io.observe(e); });
  } else els.forEach(function (e) { e.classList.add('in'); });
})();

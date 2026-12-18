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
  if (!rm && 'IntersectionObserver' in window && root) {
    root.classList.add('armed');
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { if (e.closest('.fe')) e.classList.add('in'); else io.observe(e); });
  } else els.forEach(function (e) { e.classList.add('in'); });
  var sign = document.querySelector('.fe-in');
  if (sign && window.AAForms) window.AAForms.signup(sign);
})();

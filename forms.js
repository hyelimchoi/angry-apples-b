/* Sends the three site forms (contact, hero chat email, footer sign-up) to the inbox in forms-config.js */
(function () {
  var RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function val(id) { var e = document.getElementById(id); return e ? String(e.value || '').trim() : ''; }
  function send(subject, data) {
    var to = String(window.AA_FORM_TO || '').trim();
    if (!to) return Promise.resolve(false);
    data._subject = subject + ' (goangry.com)'; data._template = 'table'; data._captcha = 'false'; data.page = location.pathname.split('/').pop() || 'index.html';
    return fetch('https://formsubmit.co/ajax/' + encodeURIComponent(to), { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.ok; }).catch(function () { return false; });
  }
  window.AAForms = { send: send };
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f || !f.querySelector) return;
    if (f.classList.contains('cp-mail')) {
      var m = val('w-ag-m'), q = document.querySelector('.cv-me p');
      if (RE.test(m)) send('Website chat request', { email: m, message: q ? q.textContent.trim() : '' });
    } else if (f.querySelector('#w-f-email')) {
      var n = val('w-f-name'), em = val('w-f-email');
      if (n && RE.test(em)) send('Website contact request', { name: n, email: em, topic: val('w-f-topic'), message: val('w-f-msg') });
    }
  }, true);
  function sign(box) {
    var inp = box.querySelector('input'), btn = box.querySelector('button'); if (!inp || !btn || btn.disabled) return;
    var m = String(inp.value || '').trim();
    if (!RE.test(m)) { inp.setAttribute('aria-invalid', 'true'); inp.value = ''; inp.placeholder = 'Enter a valid email'; inp.focus(); return; }
    inp.removeAttribute('aria-invalid'); btn.disabled = true; btn.textContent = 'Sending';
    send('Newsletter sign-up', { email: m }).then(function () { inp.value = ''; inp.placeholder = 'Thanks, you’re signed up'; btn.textContent = 'Done'; setTimeout(function () { btn.disabled = false; btn.textContent = 'Sign up'; }, 4000); });
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.fe-in button'); if (b) sign(b.parentNode); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.closest && e.target.closest('.fe-in')) { e.preventDefault(); sign(e.target.closest('.fe-in')); } });
})();

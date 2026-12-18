/* Home page helpers: jump to a section when arriving from a sub-page, preselect the contact topic */
(function () {
  var id = (location.hash || '').slice(1), tries = 0;
  if (!/^w-[a-z-]+$/.test(id)) return;
  var topic = new URLSearchParams(location.search).get('topic');
  (function go() {
    var el = document.getElementById(id);
    if (!el || !document.querySelector('.fe')) { if (tries++ < 80) setTimeout(go, 100); return; }
    setTimeout(function () {
      var n = 0;
      (function jump() {
        var e2 = document.getElementById(id); if (!e2) return;
        var y = Math.round(e2.getBoundingClientRect().top + window.scrollY);
        window.scrollTo({ top: y, behavior: 'instant' });
        if (n++ < 4) setTimeout(jump, 300);
      })();
      var sel = document.getElementById('w-f-topic');
      if (topic && sel && sel.options) [].forEach.call(sel.options, function (o) {
        if (o.text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === topic) { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); }
      });
    }, 350);
  })();
})();

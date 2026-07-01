/* ── Ruler rail: scroll-position readout ── */
(function () {
  var fig = document.getElementById('ruler-fig');
  if (!fig) return;
  function update() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
    fig.textContent = String(Math.max(0, Math.min(100, pct))).padStart(3, '0');
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

/* ── Mobile nav drawer ── */
(function () {
  var navToggle = document.querySelector('.nav-toggle');
  var navDrawer = document.getElementById('nav-drawer');
  if (!navToggle || !navDrawer) return;
  navToggle.addEventListener('click', function () {
    var open = navDrawer.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navDrawer.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navDrawer.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* ── Contact form submit feedback (no backend wired up) ── */
(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('[type="submit"]');
    var original = btn.innerHTML;
    btn.textContent = 'Sending…';
    setTimeout(function () {
      btn.textContent = 'Enquiry sent';
    }, 900);
  });
})();

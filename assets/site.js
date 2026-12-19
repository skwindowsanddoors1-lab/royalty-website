(function () {
  var t = document.getElementById('navToggle');
  var m = document.getElementById('mobileMenu');
  if (!t || !m) return;
  t.addEventListener('click', function () {
    var open = t.getAttribute('aria-expanded') === 'true';
    t.setAttribute('aria-expanded', String(!open));
    t.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    m.classList.toggle('open', !open);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1100) {
      m.classList.remove('open');
      t.setAttribute('aria-expanded', 'false');
      t.setAttribute('aria-label', 'Open menu');
    }
  });
})();

(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var t = document.getElementById('navToggle');
  var m = document.getElementById('mobileMenu');
  if (t && m) {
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
  }

  var sections = document.querySelectorAll('main section');
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-in');
          io.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    for (var s = 0; s < sections.length; s++) {
      sections[s].classList.add('reveal');
      io.observe(sections[s]);
    }
    window.setTimeout(function () {
      for (var i = 0; i < sections.length; i++) sections[i].classList.add('is-in');
    }, 1400);
  } else {
    for (var r = 0; r < sections.length; r++) {
      sections[r].classList.add('is-in');
    }
  }

  var root = document.getElementById('closerLook');
  if (!root) return;

  var tabs = root.querySelectorAll('[data-closer-tab]');
  var panels = root.querySelectorAll('[data-closer-panel]');
  var prev = root.querySelector('[data-closer-prev]');
  var next = root.querySelector('[data-closer-next]');
  var stage = root.querySelector('.closer-stage');
  var index = 0;
  var startX = 0;

  function show(i) {
    if (!tabs.length) return;
    index = (i + tabs.length) % tabs.length;
    for (var k = 0; k < tabs.length; k++) {
      var on = k === index;
      tabs[k].classList.toggle('is-on', on);
      tabs[k].setAttribute('aria-selected', on ? 'true' : 'false');
      tabs[k].tabIndex = on ? 0 : -1;
    }
    for (var p = 0; p < panels.length; p++) {
      var active = p === index;
      panels[p].classList.toggle('is-on', active);
      if (active) panels[p].removeAttribute('hidden');
      else panels[p].setAttribute('hidden', '');
    }
  }

  for (var n = 0; n < tabs.length; n++) {
    (function (el, i) {
      el.addEventListener('click', function () { show(i); });
      el.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowRight') { ev.preventDefault(); show(index + 1); tabs[index].focus(); }
        if (ev.key === 'ArrowLeft') { ev.preventDefault(); show(index - 1); tabs[index].focus(); }
      });
    })(tabs[n], n);
  }
  if (prev) prev.addEventListener('click', function () { show(index - 1); });
  if (next) next.addEventListener('click', function () { show(index + 1); });

  if (stage) {
    stage.addEventListener('touchstart', function (ev) {
      if (!ev.changedTouches || !ev.changedTouches[0]) return;
      startX = ev.changedTouches[0].clientX;
    }, { passive: true });
    stage.addEventListener('touchend', function (ev) {
      if (!ev.changedTouches || !ev.changedTouches[0]) return;
      var dx = ev.changedTouches[0].clientX - startX;
      if (dx > 40) show(index - 1);
      if (dx < -40) show(index + 1);
    }, { passive: true });
  }

  show(0);
})();

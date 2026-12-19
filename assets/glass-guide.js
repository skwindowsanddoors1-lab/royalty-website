(function () {
  var B = [
    { n: 'Clear glass \u2014 no coating', s: 'The baseline everything else is measured against.', vt: 80, shgc: 0.72, u: 0.45, uv: 52, coat: 0 },
    { n: 'Low-E 180 \u2014 single Low-E', s: 'One silver layer. Highest solar gain \u2014 built to let the winter sun in.', vt: 77, shgc: 0.60, u: 0.26, uv: 76, coat: 1 },
    { n: 'Low-E\u00B2 272 \u2014 double Low-E', s: 'Two silver layers. The balanced coating, and half of our standard package.', vt: 70, shgc: 0.40, u: 0.25, uv: 86, coat: 1 },
    { n: 'Low-E\u00B3 366 \u2014 triple Low-E', s: 'Three silver layers. Maximum solar control and UV protection.', vt: 63, shgc: 0.27, u: 0.24, uv: 96, coat: 1 }
  ];

  function $(id) {
    return document.getElementById(id);
  }

  function draw(coat) {
    var T = 44;
    var Bt = 200;
    var xs = [150, 232];
    var panes = $('panes');
    if (!panes) return;
    while (panes.firstChild) panes.removeChild(panes.firstChild);
    var ns = 'http://www.w3.org/2000/svg';
    for (var i = 0; i < xs.length; i++) {
      var rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('class', 'gc-pane');
      rect.setAttribute('x', String(xs[i]));
      rect.setAttribute('y', String(T));
      rect.setAttribute('width', '13');
      rect.setAttribute('height', String(Bt - T));
      panes.appendChild(rect);
      if (coat && i === 0) {
        var line = document.createElementNS(ns, 'line');
        line.setAttribute('class', 'gc-coat');
        line.setAttribute('x1', String(xs[i] + 13));
        line.setAttribute('y1', String(T));
        line.setAttribute('x2', String(xs[i] + 13));
        line.setAttribute('y2', String(Bt));
        panes.appendChild(line);
      }
    }
  }

  function render(i) {
    var b = B[i];
    if (!b) return;
    var name = $('gcName');
    var sub = $('gcSub');
    if (name) name.textContent = b.n;
    if (sub) sub.textContent = b.s;
    if ($('vVT')) $('vVT').textContent = b.vt + '%';
    if ($('vHT')) $('vHT').textContent = b.shgc.toFixed(2);
    if ($('vUV')) $('vUV').textContent = b.uv + '%';
    if ($('vU')) $('vU').textContent = b.u.toFixed(2);
    if ($('bVT')) $('bVT').style.setProperty('--w', b.vt + '%');
    if ($('bHT')) $('bHT').style.setProperty('--w', Math.round(b.shgc * 100) + '%');
    if ($('bUV')) $('bUV').style.setProperty('--w', b.uv + '%');
    if ($('bU')) $('bU').style.setProperty('--w', Math.round(Math.max(6, (0.50 - b.u) / 0.40 * 100)) + '%');
    if ($('rayVT')) $('rayVT').setAttribute('stroke-width', (b.vt / 100 * 11).toFixed(1));
    if ($('rayHT')) $('rayHT').setAttribute('stroke-width', (b.shgc * 11).toFixed(1));
    if ($('rayUV')) $('rayUV').setAttribute('stroke-width', Math.max(0.7, (100 - b.uv) / 100 * 11).toFixed(1));
    draw(b.coat);
    var tabs = document.querySelectorAll('.gc-tab');
    for (var k = 0; k < tabs.length; k++) {
      if (k === i) tabs[k].classList.add('is-on');
      else tabs[k].classList.remove('is-on');
      tabs[k].setAttribute('aria-pressed', k === i ? 'true' : 'false');
    }
  }

  var tabs = document.querySelectorAll('.gc-tab');
  for (var k = 0; k < tabs.length; k++) {
    (function (el) {
      el.addEventListener('click', function () {
        render(+el.getAttribute('data-i'));
      });
    })(tabs[k]);
  }
  if (tabs.length) render(2);
})();

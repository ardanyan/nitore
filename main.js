(function () {
  'use strict';

  var COLORS = [
    { name: 'Tuz Beyazı', hex: '#EEEAE0', rib: '#E4DFD3', text: '#1C1C1E', ref: 'Kırık beyaz', story: 'Çeşme tuzlası gibi: saf ama soğuk değil. Her şeyin başladığı renk.' },
    { name: 'Zeytin Karası', hex: '#1D1D1F', rib: '#151517', text: '#EEEAE0', ref: 'Siyah', story: 'Dalda olgunlaşmış zeytin. Logonun kendi rengi, dolabın temeli.' },
    { name: 'Çeşme Kumu', hex: '#D8CAB2', rib: '#CDBEA4', text: '#1C1C1E', ref: 'Kum / badem', story: 'Öğle güneşinde ılık kum. Yazın en zarif nötrü.' },
    { name: 'Kordon Taşı', hex: '#A8A8A3', rib: '#9C9C97', text: '#1C1C1E', ref: 'Gri melanj', story: 'Kordon boyunca yürüyen taş. Her güne, her şeye uyar.' },
    { name: 'Zeytin Yaprağı', hex: '#97A285', rib: '#8B9679', text: '#1C1C1E', ref: 'Adaçayı yeşili', story: 'Rüzgârda dönen yaprağın gümüşi yüzü. Sakin bir yeşil.' },
    { name: 'Kiremit', hex: '#AE644A', rib: '#A25A41', text: '#F6F1E8', ref: 'Toprak', story: 'Şirince damları, akşamüstü. Sezonun toprak rengi.' },
    { name: 'Kahve Telvesi', hex: '#4A3328', rib: '#402B21', text: '#EFE6D8', ref: 'Çikolata', story: 'Fincanın dibinde kalan. Siyaha sıcak bir alternatif.' },
    { name: 'Körfez Gecesi', hex: '#1F2B45', rib: '#18233A', text: '#EEEAE0', ref: 'Gece mavisi', story: 'Son vapurdan körfez. Işıklar suya düşer.' },
    { name: 'Ilıca', hex: '#8BCFC2', rib: '#7EC4B6', text: '#14302C', ref: 'Su yeşili', story: 'Ilıca koyunun suyu, sabah dokuzda. Yazın kendisi.' },
    { name: 'Çini Mavisi', hex: '#22509E', rib: '#1C4689', text: '#F2F0EA', ref: 'Kobalt', story: 'Eski çinilerin derin mavisi. Cesur, ama zarif.' }
  ];

  var BODY = 'M140 30 C160 52 240 52 260 30 L330 52 C350 60 362 72 370 90 L398 168 L338 190 L320 150 L322 420 C260 428 140 428 78 420 L80 150 L62 190 L2 168 L30 90 C38 72 50 60 70 52 Z';

  function tee(c, i) {
    var g = 'g' + i;
    return '<svg class="tee" viewBox="0 0 400 440" role="img" aria-label="' + c.name + ' renk tişört">' +
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset=".25" stop-color="#000" stop-opacity="0"/>' +
      '<stop offset=".5" stop-color="#fff" stop-opacity=".07"/><stop offset=".75" stop-color="#000" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>' +
      '<path d="' + BODY + '" fill="' + c.hex + '"/>' +
      '<path d="' + BODY + '" fill="url(#' + g + ')"/>' +
      '<path d="M8 158 L64 179 M392 158 L336 179 M80 410 C140 418 260 418 320 410" fill="none" stroke="#000" stroke-opacity=".14" stroke-width="2"/>' +
      '<path d="M150 28 C168 58 232 58 250 28 C230 38 170 38 150 28 Z" fill="#000" opacity=".28"/>' +
      '<path d="M138 28 C156 72 244 72 262 28 L250 27 C234 58 166 58 150 27 Z" fill="' + c.rib + '"/>' +
      '</svg>';
  }

  // ---- build palette panels
  var track = document.getElementById('track');
  var dots = document.getElementById('dots');
  if (track) {
    var html = '', dh = '';
    COLORS.forEach(function (c, i) {
      var n = (i + 1 < 10 ? '0' : '') + (i + 1);
      html += '<article class="panel" style="--c:' + c.hex + ';--t:' + c.text + '">' +
        '<div><div class="idx">' + n + ' / 10 · EGE\'DEN ON RENK</div>' +
        '<h2>' + c.name + '</h2><p>' + c.story + '</p>' +
        '<div class="meta">' + c.ref.toUpperCase() + ' · ' + c.hex + '</div></div>' +
        tee(c, i) + '</article>';
      dh += '<span style="--c:' + c.hex + '"></span>';
    });
    track.innerHTML = html;
    dots.innerHTML = dh;
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var section = document.getElementById('renkler');
  var dotEls = dots ? dots.children : [];

  function onScroll() {
    if (reduce || !section || !track) return;
    var r = section.getBoundingClientRect();
    var total = section.offsetHeight - window.innerHeight;
    var p = Math.min(1, Math.max(0, -r.top / total));
    var x = p * (COLORS.length - 1) * window.innerWidth;
    track.style.transform = 'translate3d(' + (-x) + 'px,0,0)';
    var active = Math.round(p * (COLORS.length - 1));
    for (var i = 0; i < dotEls.length; i++) dotEls[i].classList.toggle('on', i === active);
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(function () { onScroll(); ticking = false; }); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // ---- weight selector
  var W = {
    190: { title: 'Hafif, serin.', text: 'Orta ağırlık: sıcak günler için daha hafif bir seçenek. Satışlara göre koleksiyona eklenecek.', bars: [3, 3, 3, 3, 3] },
    200: { title: 'Dolgun, ama yazlık.', text: 'İlk koleksiyonun standardı: %100 pamuk, 200 g/m². Ne ince ne ağır; üzerinde duruşu olan ama Ege sıcağında nefes alan bir tişört.', bars: [6, 6, 6, 6, 6] },
    210: { title: 'Tok, yapılı.', text: 'Kalın seçenek: daha yapılı bir duruş, daha tok bir his. Satışlara göre koleksiyona eklenecek.', bars: [9, 9, 9, 9, 9] }
  };
  var num = document.getElementById('gsmNum');
  var title = document.getElementById('gsmTitle');
  var text = document.getElementById('gsmText');
  var fabric = document.getElementById('fabric');
  var pills = document.querySelectorAll('[data-gsm]');
  function setGsm(v) {
    var d = W[v];
    num.textContent = v;
    title.textContent = d.title;
    text.textContent = d.text;
    var bars = fabric.children;
    for (var i = 0; i < bars.length; i++) bars[i].style.setProperty('--h', d.bars[i] + 'px');
    pills.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.gsm === String(v))); });
  }
  pills.forEach(function (b) { b.addEventListener('click', function () { setGsm(Number(b.dataset.gsm)); }); });
  if (num) setGsm(200);

  // ---- fit selector
  var fitBtns = document.querySelectorAll('button[data-fit]');
  var fitPaths = document.querySelectorAll('path[data-fit]');
  fitBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      fitBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      fitPaths.forEach(function (p) { p.classList.toggle('on', p.dataset.fit === b.dataset.fit); });
    });
  });

  // ---- reveal on scroll
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }
})();

(function () {
  'use strict';

  var COLORS = [
    { name: 'Tuz Beyazı', hex: '#EEEAE0', rib: '#E4DFD3' },
    { name: 'Zeytin Karası', hex: '#1D1D1F', rib: '#151517' },
    { name: 'Çeşme Kumu', hex: '#D8CAB2', rib: '#CDBEA4' },
    { name: 'Kordon Taşı', hex: '#A8A8A3', rib: '#9C9C97' },
    { name: 'Zeytin Yaprağı', hex: '#97A285', rib: '#8B9679' },
    { name: 'Kiremit', hex: '#AE644A', rib: '#A25A41' },
    { name: 'Kahve Telvesi', hex: '#4A3328', rib: '#402B21' },
    { name: 'Körfez Gecesi', hex: '#1F2B45', rib: '#18233A' },
    { name: 'Ilıca', hex: '#8BCFC2', rib: '#7EC4B6' },
    { name: 'Çini Mavisi', hex: '#22509E', rib: '#1C4689' }
  ];

  var BODY = 'M140 30 C160 52 240 52 260 30 L330 52 C350 60 362 72 370 90 L398 168 L338 190 L320 150 L322 420 C260 428 140 428 78 420 L80 150 L62 190 L2 168 L30 90 C38 72 50 60 70 52 Z';

  function tee(c, i) {
    var g = 'bg' + i;
    return '<svg viewBox="0 0 400 440" role="img" aria-label="' + c.name + ' tişört">' +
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

  // Basic row
  var row = document.getElementById('basicRow');
  if (row) {
    row.innerHTML = COLORS.map(function (c, i) {
      return '<a class="prod" href="#yakinda" aria-label="' + c.name + ' Basic Tişört — yakında">' +
        '<figure>' + tee(c, i) + '</figure>' +
        '<h3>' + c.name + '</h3>' +
        '<p><span class="dotc" style="--c:' + c.hex + '"></span>Basic Tişört · 200 g/m²</p></a>';
    }).join('');
  }

  // Hero wordmark: each letter one whole colour, with a soft fabric fold
  var word = document.getElementById('word');
  if (word) {
    var letters = 'NITORE'.split('');
    var fills = ['#1D1D1F', '#AE644A', '#1F2B45', '#8BCFC2', '#22509E', '#97A285'];
    word.innerHTML = letters.map(function (l, i) {
      var c = fills[i];
      var b = 'linear-gradient(115deg,' + c + ' 0%,' + c + ' 46%,rgba(255,255,255,.18) 50%,' + c + ' 56%,' + c + ' 100%),' + c;
      return '<span aria-hidden="true" style="--b:' + b + '">' + l + '</span>';
    }).join('');
  }
})();

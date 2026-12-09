/* Desenhos próprios das placas usadas nas questões (padrão do Manual Brasileiro de Sinalização de Trânsito). */
(function () {
  var R = '#d81e1e', Y = '#f6c200', K = '#111', W = '#fff';
  function reg(inner) { // placa circular de regulamentação: fundo branco, orla vermelha
    return '<circle cx="60" cy="60" r="56" fill="' + R + '"/><circle cx="60" cy="60" r="44" fill="' + W + '"/>' + inner;
  }
  var bar = '<line x1="29" y1="29" x2="91" y2="91" stroke="' + R + '" stroke-width="9"/>';
  function adv(inner) { // losango amarelo de advertência
    return '<rect x="20" y="20" width="80" height="80" rx="6" transform="rotate(45 60 60)" fill="' + K + '"/>' +
      '<rect x="24" y="24" width="72" height="72" rx="4" transform="rotate(45 60 60)" fill="' + Y + '"/>' + inner;
  }
  var E = '<text x="60" y="78" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="52" fill="' + K + '">E</text>';
  var P = {
    R1: function () {
      var pts = [], i, a;
      for (i = 0; i < 8; i++) { a = Math.PI / 8 + i * Math.PI / 4; pts.push((60 + 56 * Math.cos(a)).toFixed(1) + ',' + (60 + 56 * Math.sin(a)).toFixed(1)); }
      var pts2 = pts.map(function (p) { var xy = p.split(','); return (60 + (xy[0] - 60) * .88).toFixed(1) + ',' + (60 + (xy[1] - 60) * .88).toFixed(1); });
      return '<polygon points="' + pts.join(' ') + '" fill="' + W + '"/><polygon points="' + pts2.join(' ') + '" fill="' + R + '"/>' +
        '<text x="60" y="71" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="31" fill="' + W + '">PARE</text>';
    },
    R2: function () {
      return '<polygon points="6,14 114,14 60,108" fill="' + R + '"/><polygon points="24,25 96,25 60,88" fill="' + W + '"/>';
    },
    R3: function () {
      return '<circle cx="60" cy="60" r="56" fill="' + R + '"/><rect x="22" y="51" width="76" height="18" fill="' + W + '"/>';
    },
    R4a: function () {
      return reg('<path d="M72 92 V58 Q72 46 60 46 H44" fill="none" stroke="' + K + '" stroke-width="9"/><polygon points="30,46 46,34 46,58" fill="' + K + '"/>' + bar);
    },
    R4b: function () {
      return reg('<path d="M48 92 V58 Q48 46 60 46 H76" fill="none" stroke="' + K + '" stroke-width="9"/><polygon points="90,46 74,34 74,58" fill="' + K + '"/>' + bar);
    },
    R6a: function () { return reg(E + bar); },
    R6b: function () { return reg(E); },
    R6c: function () { return reg(E + bar + '<line x1="91" y1="29" x2="29" y2="91" stroke="' + R + '" stroke-width="9"/>'); },
    R19: function () {
      return reg('<text x="60" y="70" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" fill="' + K + '">60</text>' +
        '<text x="60" y="88" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="13" fill="' + K + '">km/h</text>');
    },
    A1a: function () {
      return adv('<path d="M66 88 V52 H48" fill="none" stroke="' + K + '" stroke-width="9"/><polygon points="34,52 50,40 50,64" fill="' + K + '"/>');
    },
    A1b: function () {
      return adv('<path d="M54 88 V52 H72" fill="none" stroke="' + K + '" stroke-width="9"/><polygon points="86,52 70,40 70,64" fill="' + K + '"/>');
    },
    A14: function () {
      return adv('<rect x="48" y="30" width="24" height="60" rx="5" fill="' + K + '"/><circle cx="60" cy="42" r="7" fill="#e53935"/><circle cx="60" cy="60" r="7" fill="#ffb300"/><circle cx="60" cy="78" r="7" fill="#43a047"/>');
    },
    A18: function () {
      return adv('<path d="M30 74 H42 Q60 44 78 74 H90" fill="none" stroke="' + K + '" stroke-width="7"/><rect x="30" y="74" width="60" height="5" fill="' + K + '"/>');
    }
  };
  window.placaSVG = function (id, size) {
    if (!P[id]) return '';
    size = size || 132;
    return '<svg class="placa" viewBox="0 0 120 120" width="' + size + '" height="' + size + '" role="img" aria-label="Placa de trânsito">' + P[id]() + '</svg>';
  };
})();

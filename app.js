/* Simulado da Teórica: app do comprador. O progresso fica salvo só neste aparelho. */
(function () {
  'use strict';
  var SUPORTE = 'seguruspagamentos@gmail.com';
  var SITE = 'https://simulado-da-teorica.onrender.com';
  var MAT = { leg: 'Legislação de trânsito', sin: 'Placas e sinalização', def: 'Direção defensiva', soc: 'Primeiros socorros', amb: 'Meio ambiente e cidadania', mec: 'Mecânica básica' };
  var ORDER = ['leg', 'sin', 'def', 'soc', 'amb', 'mec'];
  var PROVA = { leg: 12, sin: 5, def: 6, soc: 3, amb: 2, mec: 2 };   // 30 questões, como na prova oficial
  var TOTAL = 30, MIN_OK = 20, MIN = 60;
  var COR = { leg: '#2f7bff', sin: '#f0a500', def: '#12a66b', soc: '#e5384c', amb: '#0fa3a3', mec: '#8b5cf6' };

  var S_ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
  var ICO = {
    leg: S_ + '<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/></svg>',
    sin: S_ + '<rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="7" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="17" r="1.5"/></svg>',
    def: S_ + '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    soc: S_ + '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>',
    amb: S_ + '<path d="M5 20c0-9 6-15 15-15 0 9-6 15-15 15z"/><path d="M5 20l8-8"/></svg>',
    mec: S_ + '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>'
  };
  var I = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path class="draw" d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path class="draw" d="M6 6l12 12M18 6L6 18"/></svg>',
    arrow: S_.replace('stroke-width="2"', 'stroke-width="2.5"') + '<path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: S_.replace('stroke-width="2"', 'stroke-width="2.5"') + '<path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    x: S_.replace('stroke-width="2"', 'stroke-width="2.5"') + '<path d="M6 6l12 12M18 6L6 18"/></svg>',
    clock: S_.replace('stroke-width="2"', 'stroke-width="2.5"') + '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/></svg>',
    doc: S_ + '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    redo: S_ + '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    bolt: S_ + '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    flag: S_ + '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
    fire: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2.5 1.2-4 2.5-5 0 2 1 3 2 3 0-3-1-5.5.5-9z"/></svg>',
    alert: S_ + '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>',
    play: S_ + '<path d="M7 4v16l13-8z"/></svg>'
  };

  var app = document.getElementById('app');
  var BANK = [], BY = {}, cur = null, tick = null;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- armazenamento (em aba anônima pode falhar: segue em memória) ----------
  var KEY = 'simteorica.v1', CKEY = 'simteorica.prova';
  function load(k) { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } }
  function put(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var S = load(KEY) || {};
  S.q = S.q || {}; S.provas = S.provas || []; S.days = S.days || [];
  function save() { put(KEY, S); }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function cls(p) { return p == null ? '' : p >= 67 ? 'hi' : p >= 50 ? 'mid' : 'lo'; }
  function corP(p) { return p == null ? 'var(--mute)' : p >= 67 ? 'var(--ok)' : p >= 50 ? 'var(--warn)' : 'var(--bad)'; }
  function fmt(ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function dia(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function vib(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }

  // ---------- registro de uso (vai para /api/track; o servidor anota o IP) ----------
  var SID = (function () { try { var s = sessionStorage.getItem('sid'); if (!s) { s = Math.random().toString(36).slice(2, 10); sessionStorage.setItem('sid', s); } return s; } catch (e) { return 'x'; } })();
  var EVQ = [];
  function track(t, d) { EVQ.push({ t: t, d: d || {}, s: SID, at: Date.now() }); if (EVQ.length >= 10) flush(); }
  function flush(beacon) {
    if (!EVQ.length) return;
    var body = JSON.stringify({ e: EVQ.splice(0, 50) });
    try {
      if (beacon && navigator.sendBeacon && navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }))) return;
      fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  setInterval(flush, 5000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(true); });
  addEventListener('pagehide', function () { flush(true); });
  (function () {
    var p = {}, u = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { if (u.get(k)) p[k] = u.get(k).slice(0, 80); });
    if (document.referrer) p.ref = document.referrer.slice(0, 120);
    p.tela = screen.width + 'x' + screen.height;
    track('abriu', p);
  })();

  function record(id, ok) {
    var r = S.q[id] || (S.q[id] = { n: 0, k: 0, last: 0 });
    r.n++; if (ok) r.k++; r.last = ok ? 1 : -1;
    var t = dia(); if (S.days[S.days.length - 1] !== t) { S.days.push(t); if (S.days.length > 400) S.days.shift(); }
    save();
  }
  function streak() {
    var set = {}, n = 0, d = new Date();
    S.days.forEach(function (x) { set[x] = 1; });
    if (!set[dia(d)]) d.setDate(d.getDate() - 1);           // ainda vale se estudou ontem
    while (set[dia(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function stat(m) {
    var n = 0, k = 0, seen = 0, list = m ? BANK.filter(function (q) { return q.m === m; }) : BANK;
    list.forEach(function (q) { var r = S.q[q.id]; if (r) { seen++; n += r.n; k += r.k; } });
    return { pct: n ? Math.round(k / n * 100) : null, seen: seen, total: list.length, n: n };
  }
  function wrongList() { return BANK.filter(function (q) { return S.q[q.id] && S.q[q.id].last === -1; }); }
  // escolhe primeiro as que você errou, depois as nunca vistas, depois o resto
  function pick(list, n) {
    var w = {};
    list.forEach(function (q) { var r = S.q[q.id]; w[q.id] = (!r ? 2 : r.last === -1 ? 3 : 1) + Math.random(); });
    return list.slice().sort(function (a, b) { return w[b.id] - w[a.id]; }).slice(0, n);
  }
  function makeItem(q) { return { q: q, ord: shuffle([0, 1, 2, 3]), ans: null, f: false }; }

  // ---------- peças visuais ----------
  function ring(frac, color, size, inner, stroke, track) {
    stroke = stroke || 10; var r = size / 2 - stroke / 2 - 1, C = 2 * Math.PI * r, f = Math.max(0, Math.min(1, frac || 0));
    var a = 2 * Math.PI * (MIN_OK / TOTAL), tx = size / 2 + r * Math.cos(a), ty = size / 2 + r * Math.sin(a);
    return '<div class="ringw"><svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (track || 'var(--ringbg)') + '" stroke-width="' + stroke + '"/>' +
      '<circle class="arc" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '" data-off="' + (C * (1 - f)).toFixed(1) + '" style="filter:drop-shadow(0 0 6px ' + color + '66)"/>' +
      '<circle cx="' + tx.toFixed(1) + '" cy="' + ty.toFixed(1) + '" r="' + (stroke / 2 - 1) + '" fill="#fff" opacity=".9"/>' +
      '</svg><div class="c">' + inner + '</div></div>';
  }
  function mchip(m) { return '<span class="mchip" style="background:' + COR[m] + '1f;color:' + COR[m] + '">' + ICO[m] + esc(MAT[m]) + '</span>'; }
  function sIcon(m, cl) { return '<span class="' + cl + '" style="background:' + COR[m] + '1f;color:' + COR[m] + '">' + ICO[m] + '</span>'; }
  function animate() {
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      app.querySelectorAll('[data-off]').forEach(function (el) { el.style.strokeDashoffset = el.getAttribute('data-off'); });
      app.querySelectorAll('[data-w]').forEach(function (el) { el.style.width = el.getAttribute('data-w'); });
      app.querySelectorAll('[data-h]').forEach(function (el) { el.style.height = el.getAttribute('data-h'); });
      app.querySelectorAll('[data-count]').forEach(function (el) {
        var to = +el.getAttribute('data-count'), k = 0; if (RM || to <= 0) { el.textContent = to; return; }
        var step = Math.max(1, Math.ceil(to / 30)), iv = setInterval(function () { k = Math.min(to, k + step); el.textContent = k; if (k >= to) clearInterval(iv); }, 1000 / Math.min(to, 30));
      });
    }); });
  }
  function render(h, cl) { app.innerHTML = '<div class="scr ' + (cl || '') + '">' + h + '</div>'; animate(); }

  function modal(o) {
    var ov = document.createElement('div'); ov.className = 'ov';
    ov.innerHTML = '<div class="md" role="dialog" aria-modal="true"><div class="mi">' + (o.icon || I.alert) + '</div><h3>' + o.title + '</h3><p>' + o.text + '</p>' +
      '<button class="btn ' + (o.yel ? 'yel' : '') + '" data-ok>' + o.ok + '</button><button class="btn ghost" data-no>' + (o.no || 'Cancelar') + '</button></div>';
    document.body.appendChild(ov);
    function close() { ov.remove(); document.removeEventListener('keydown', esc_); }
    function esc_(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', esc_);
    ov.onclick = function (e) { if (e.target === ov) close(); };
    ov.querySelector('[data-no]').onclick = function () { close(); if (o.onNo) o.onNo(); };
    ov.querySelector('[data-ok]').onclick = function () { close(); o.onOk(); };
    ov.querySelector('[data-ok]').focus();
  }
  function confetti() {
    if (RM) return;
    var c = document.createElement('div'), cols = ['#ffc61a', '#2ad48a', '#2f7bff', '#ff5a6a', '#8b5cf6'];
    c.className = 'cf';
    for (var k = 0; k < 90; k++) {
      var s = document.createElement('span');
      s.style.left = Math.random() * 100 + '%'; s.style.background = cols[k % cols.length];
      s.style.setProperty('--x', (Math.random() * 200 - 100) + 'px'); s.style.setProperty('--r', (Math.random() * 1000 - 500) + 'deg');
      s.style.setProperty('--t', (2 + Math.random() * 1.8) + 's'); s.style.animationDelay = (Math.random() * .5) + 's';
      c.appendChild(s);
    }
    document.body.appendChild(c); setTimeout(function () { c.remove(); }, 4600);
  }

  // ---------- prova salva (continua depois de fechar o app) ----------
  function saveCur() {
    if (!cur || cur.mode !== 'prova') return;
    put(CKEY, { i: cur.i, t0: cur.t0, end: cur.end, items: cur.items.map(function (x) { return { id: x.q.id, ord: x.ord, ans: x.ans, f: x.f }; }) });
  }
  function savedProva() {
    var p = load(CKEY); if (!p || !p.items) return null;
    var items = [];
    for (var k = 0; k < p.items.length; k++) { var x = p.items[k], q = BY[x.id]; if (!q) return null; items.push({ q: q, ord: x.ord, ans: x.ans, f: !!x.f }); }
    return { mode: 'prova', items: items, i: p.i || 0, t0: p.t0, end: p.end, title: 'Prova completa' };
  }

  // ---------- tela inicial: um botão só ----------
  function splash() {
    var h = '<section class="splash"><div class="sg">' + (window.placaSVG ? window.placaSVG('R1', 128) : '') + '</div>' +
      '<h1>Bora treinar para a prova teórica?</h1><p>Questões no formato da prova do Detran, com a correção explicada em cada erro.</p>' +
      '<div class="feats"><div style="--d:0"><b>170</b><span>questões com correção</span></div><div style="--d:1"><b>30</b><span>questões por prova</span></div><div style="--d:2"><b>60</b><span>minutos, igual à oficial</span></div></div>' +
      '<button class="go" id="go">Iniciar' + I.arrow + '</button><small>Seu progresso fica salvo neste aparelho.</small></section>' + foot();
    render(h);
    document.getElementById('go').onclick = function () {
      try { sessionStorage.setItem('entrou', '1'); } catch (e) {}
      track('iniciar'); flush(); vib(15); home();
    };
  }

  // ---------- início ----------
  function home() {
    stop(); cur = null; window.scrollTo(0, 0);
    var g = stat(), last = S.provas.slice(-3), avg = null, wr = wrongList().length, st = streak();
    if (last.length) avg = Math.round(last.reduce(function (s, p) { return s + p.k; }, 0) / last.length);
    var frac = avg != null ? avg / TOTAL : g.pct != null ? g.pct / 100 : 0;
    var pc = avg != null ? Math.round(avg / TOTAL * 100) : g.pct;
    var inner = avg != null ? '<div class="n"><em style="font-style:normal" data-count="' + avg + '">0</em><small>/30</small></div><span>média</span>'
      : g.pct != null ? '<div class="n"><em style="font-style:normal" data-count="' + g.pct + '">0</em><small>%</small></div><span>acerto</span>'
      : '<div class="n">—</div><span>acerto</span>';
    var msg = avg != null
      ? (avg >= MIN_OK ? 'Você está <b>passando</b>. Continue treinando os pontos fracos para chegar com folga.' : (MIN_OK - avg === 1 ? 'Falta <b>1 acerto</b>' : 'Faltam <b>' + (MIN_OK - avg) + ' acertos</b>') + ' para a meta de 20. Treine as matérias em vermelho.')
      : 'Na prova são <b>30 questões</b> e é preciso acertar <b>20 (67%)</b>. Faça uma prova completa para ver onde você está.';
    var answered = 0; Object.keys(S.q).forEach(function (k) { answered += S.q[k].n; });

    var h = '<section class="hero"><div class="hero-top">' + ring(frac, pc == null ? 'rgba(255,255,255,.3)' : pc >= 67 ? '#2ad48a' : pc >= 50 ? '#ffc61a' : '#ff5a6a', 112, inner, 10, 'rgba(255,255,255,.12)') +
      '<div><div class="eyebrow">' + (avg != null ? 'Média das suas últimas ' + last.length + (last.length > 1 ? ' provas' : ' prova') : 'Seu acerto até agora') + '</div><p>' + msg + '</p></div></div>' +
      '<div class="chips">' + (st ? '<span class="chip fire">' + I.fire + '<b>' + st + '</b> ' + (st > 1 ? 'dias seguidos' : 'dia de estudo') + '</span>' : '') +
      '<span class="chip"><b>' + answered + '</b> respostas</span><span class="chip"><b>' + S.provas.length + '</b> ' + (S.provas.length === 1 ? 'prova feita' : 'provas feitas') + '</span>' +
      '<span class="chip"><b>' + g.seen + '</b>/' + g.total + ' questões vistas</span></div></section>';

    var sp = savedProva();
    if (sp && sp.end > Date.now()) {
      var resp = sp.items.filter(function (x) { return x.ans != null; }).length;
      h += '<div class="resume"><span class="ri">' + I.play + '</span><div class="rt"><b>Prova em andamento</b>' + resp + ' de 30 respondidas · ' + fmt(sp.end - Date.now()) + ' restantes</div>' +
        '<div class="rb"><button id="cont">Continuar</button><button class="x" id="desc">Descartar</button></div></div>';
    } else if (sp) put(CKEY, null);

    h += '<button class="cta" id="go-prova"><span class="ci">' + I.doc + '</span><span><b>Fazer prova completa</b><small>30 questões · 60 minutos · formato da prova oficial</small></span><span class="ar">' + I.arrow + '</span></button>';
    h += '<div class="duo"><button class="tile" id="go-erros"' + (wr ? '' : ' disabled') + '>' + (wr ? '<span class="badge">' + wr + '</span>' : '') +
      '<span class="ti" style="background:var(--badbg);color:var(--bad)">' + I.redo + '</span><b>Revisar meus erros</b><small>' + (wr ? 'Até 15 questões que você errou' : 'Nenhum erro para revisar') + '</small></button>' +
      '<button class="tile" id="go-rapido"><span class="ti" style="background:var(--selbg);color:var(--acc)">' + I.bolt + '</span><b>Treino rápido</b><small>10 questões de todas as matérias</small></button></div>';

    var weak = null, wp = 101;
    ORDER.forEach(function (m) { var s = stat(m); if (s.pct != null && s.pct < 67 && s.pct < wp) { wp = s.pct; weak = m; } });
    h += '<h2><span>Onde você erra mais</span></h2><div class="subj">';
    ORDER.forEach(function (m, k) {
      var s = stat(m);
      h += '<button class="sj" style="--d:' + k + '" data-m="' + m + '">' + sIcon(m, 'si') + '<span class="st"><b>' + MAT[m] + (m === weak ? ' <span class="weak">Mais fraca</span>' : '') + '</b>' +
        '<small>' + s.seen + ' de ' + s.total + ' questões vistas</small><span class="pbar"><i style="background:' + COR[m] + '" data-w="' + (s.seen / s.total * 100) + '%"></i></span></span>' +
        '<span class="pc ' + (s.pct == null ? 'na' : cls(s.pct)) + '">' + (s.pct == null ? '—' : s.pct + '%') + '</span></button>';
    });
    h += '</div><p class="muted" style="margin:10px 2px 0">Toque numa matéria para treinar 10 questões com a correção na hora.</p>';

    if (S.provas.length) {
      var ps = S.provas.slice(-8);
      h += '<h2><span>Sua evolução nas provas</span></h2><div class="card"><div class="bars"><div class="gl"><span>meta 20</span></div>';
      ps.forEach(function (p, k) { h += '<div class="col"><i style="--d:' + k + ';background:' + (p.k >= MIN_OK ? 'linear-gradient(180deg,#2ad48a,#12855a)' : 'linear-gradient(180deg,#ff7d8b,#d23246)') + '" data-h="' + (p.k / TOTAL * 100) + '%"><b>' + p.k + '</b></i></div>'; });
      h += '</div><div class="lbls">';
      ps.forEach(function (p) { var d = new Date(p.d); h += '<span>' + ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '</span>'; });
      h += '</div><div class="hist">';
      S.provas.slice(-4).reverse().forEach(function (p) {
        var d = new Date(p.d);
        h += '<div class="hrow"><span class="hd"><b>' + d.toLocaleDateString('pt-BR') + '</b> às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + ' · ' + Math.max(1, Math.round(p.ms / 60000)) + ' min</span>' +
          '<span class="pill ' + (p.k >= MIN_OK ? 'ok' : 'bad') + '">' + p.k + '/30</span></div>';
      });
      h += '</div></div>';
    }
    h += foot();
    render(h);

    var b = document.getElementById('cont'); if (b) b.onclick = function () { cur = sp; startTick(); question(true); track('prova_continuou', { respondidas: resp }); };
    b = document.getElementById('desc'); if (b) b.onclick = function () { modal({ title: 'Descartar a prova?', text: 'As respostas dessa prova em andamento serão apagadas.', ok: 'Descartar', onOk: function () { put(CKEY, null); track('prova_descartada'); home(); } }); };
    document.getElementById('go-prova').onclick = function () {
      if (sp && sp.end > Date.now()) return modal({ title: 'Começar uma prova nova?', text: 'Você tem uma prova em andamento. Se começar outra, ela será descartada.', ok: 'Começar nova prova', yel: true, onOk: startProva });
      startProva();
    };
    document.getElementById('go-erros').onclick = function () { startTreino(pick(wrongList(), 15), 'Revisão dos erros'); };
    document.getElementById('go-rapido').onclick = function () { startTreino(pick(BANK, 10), 'Treino rápido'); };
    app.querySelectorAll('.sj').forEach(function (el) { el.onclick = function () { var m = el.getAttribute('data-m'); startTreino(pick(BANK.filter(function (q) { return q.m === m; }), 10), MAT[m]); }; });
  }
  function foot() {
    return '<p class="foot">Conteúdo próprio, baseado no Código de Trânsito Brasileiro e nas regras da Resolução Contran 1.020/2025. Não somos ligados ao Detran nem à Senatran.<br>' +
      'Seu progresso fica salvo neste aparelho. Registramos o uso do app (IP, cidade aproximada e ações) para melhorar o simulado.<br>Dúvidas: <a href="mailto:' + SUPORTE + '">' + SUPORTE + '</a><br>' +
      '<a href="' + SITE + '/termos" target="_blank" rel="noopener">Termos</a> · <a href="' + SITE + '/privacidade" target="_blank" rel="noopener">Privacidade</a></p>';
  }

  // ---------- prova e treino ----------
  function startProva() {
    var items = [];
    ORDER.forEach(function (m) { pick(BANK.filter(function (q) { return q.m === m; }), PROVA[m]).forEach(function (q) { items.push(makeItem(q)); }); });
    cur = { mode: 'prova', items: shuffle(items), i: 0, t0: Date.now(), end: Date.now() + MIN * 60000, title: 'Prova completa' };
    saveCur(); startTick(); question(true); track('prova_inicio');
  }
  function startTreino(qs, title) { stop(); track('treino_inicio', { tipo: title, n: qs.length }); cur = { mode: 'treino', items: qs.map(makeItem), i: 0, t0: Date.now(), title: title, hits: 0 }; question(true); }
  function startTick() {
    stop();
    tick = setInterval(function () {
      if (!cur || cur.mode !== 'prova') return stop();
      var left = cur.end - Date.now();
      if (left <= 0) { finish(true); return; }
      var el = document.getElementById('tm');
      if (el) { el.lastChild.textContent = fmt(left); el.className = 'timer' + (left < 60000 ? ' crit' : left < 300000 ? ' warn' : ''); }
    }, 1000);
  }
  function stop() { if (tick) { clearInterval(tick); tick = null; } }
  function answeredN() { return cur.items.filter(function (x) { return x.ans != null; }).length; }

  function question(anim) {
    window.scrollTo(0, 0);
    var it = cur.items[cur.i], q = it.q, prova = cur.mode === 'prova', n = cur.items.length, left = prova ? cur.end - Date.now() : 0;
    var h = '<div class="qbar"><button class="x" id="quit" aria-label="Voltar ao início">' + I.x + '</button><div class="mid"><div class="tt"><b>' + esc(cur.title) + '</b><span id="cnt">' +
      (prova ? answeredN() + '/' + n + ' respondidas' : (cur.i + 1) + ' de ' + n) + '</span></div><div class="prog"><i id="pg" style="width:' +
      (prova ? answeredN() / n * 100 : cur.i / n * 100) + '%"></i></div></div>' +
      (prova ? '<span class="timer' + (left < 60000 ? ' crit' : left < 300000 ? ' warn' : '') + '" id="tm">' + I.clock + '<span>' + fmt(left) + '</span></span>'
        : '<span class="hits" id="hits">' + I.check.replace(' class="draw"', '') + '<span>' + cur.hits + '</span></span>') + '</div>';
    h += '<div class="qmeta">' + mchip(q.m) + (prova ? '<button class="flag' + (it.f ? ' on' : '') + '" id="flag">' + I.flag + (it.f ? 'Marcada' : 'Marcar') + '</button>' : '<span class="muted">Questão ' + (cur.i + 1) + ' de ' + n + '</span>') + '</div>';
    h += '<div class="qtext">' + esc(q.p) + '</div>';
    if (q.placa && window.placaSVG) h += '<div class="sign">' + window.placaSVG(q.placa, 136) + '</div>';
    it.ord.forEach(function (o, k) {
      h += '<button class="opt' + (prova && it.ans === o ? ' sel' : '') + '" style="--d:' + k + '" data-o="' + o + '"><span class="k">' + 'ABCD'[k] + '</span><span class="t">' + esc(q.o[o]) + '</span><span class="ic"></span></button>';
    });
    if (prova) {
      h += '<div class="nav"><button class="btn ghost" id="prev"' + (cur.i ? '' : ' disabled') + '>' + I.back + 'Anterior</button>' +
        (cur.i < n - 1 ? '<button class="btn" id="next">Próxima' + I.arrow + '</button>' : '<button class="btn yel" id="fim">Entregar prova</button>') + '</div>';
      h += '<div class="map"><div class="mh"><span>Mapa da prova</span><span class="lg"><span><i style="background:var(--acc)"></i>respondida</span><span><i style="background:var(--y)"></i>marcada</span></span></div><div class="dots" id="dots">' + dots() + '</div></div>';
      h += '<button class="btn ghost" id="fim2" style="margin-top:14px">Entregar prova agora</button>';
      h += '<p class="kbd">Teclas: A, B, C, D para responder · ← → para navegar</p>';
    } else h += '<div id="after"></div><p class="kbd" id="kbd">Dica: use as teclas A, B, C ou D</p>';
    render(h, anim ? 'anim' : '');

    app.querySelectorAll('.opt').forEach(function (b) { b.onclick = function () { choose(+b.getAttribute('data-o')); }; });
    document.getElementById('quit').onclick = goHome;
    if (prova) {
      var p = document.getElementById('prev'); if (p) p.onclick = function () { move(-1); };
      var nx = document.getElementById('next'); if (nx) nx.onclick = function () { move(1); };
      ['fim', 'fim2'].forEach(function (id) { var f = document.getElementById(id); if (f) f.onclick = entregar; });
      document.getElementById('flag').onclick = function () { it.f = !it.f; this.classList.toggle('on', it.f); this.innerHTML = I.flag + (it.f ? 'Marcada' : 'Marcar'); refreshMap(); saveCur(); };
      bindDots();
    }
  }
  function dots() { return cur.items.map(function (x, k) { return '<button data-k="' + k + '" class="' + (x.ans != null ? 'a' : '') + (k === cur.i ? ' c' : '') + (x.f ? ' f' : '') + '">' + (k + 1) + '</button>'; }).join(''); }
  function bindDots() { app.querySelectorAll('#dots button').forEach(function (b) { b.onclick = function () { cur.i = +b.getAttribute('data-k'); saveCur(); question(true); }; }); }
  function refreshMap() {
    var d = document.getElementById('dots'); if (d) { d.innerHTML = dots(); bindDots(); }
    var c = document.getElementById('cnt'); if (c) c.textContent = answeredN() + '/' + cur.items.length + ' respondidas';
    var pg = document.getElementById('pg'); if (pg) pg.style.width = answeredN() / cur.items.length * 100 + '%';
  }
  function move(d) { var j = cur.i + d; if (j < 0 || j >= cur.items.length) return; cur.i = j; saveCur(); question(true); }

  function choose(o) {
    var it = cur.items[cur.i];
    if (cur.mode === 'prova') {
      it.ans = o; vib(10);
      app.querySelectorAll('.opt').forEach(function (b) { b.classList.toggle('sel', +b.getAttribute('data-o') === o); });
      refreshMap(); saveCur();
      return;
    }
    if (it.ans != null) return;
    it.ans = o; var ok = o === 0; record(it.q.id, ok); track('resposta', { q: it.q.id, m: it.q.m, ok: ok ? 1 : 0, tipo: cur.title });
    if (ok) cur.hits++; else vib(60);
    app.querySelectorAll('.opt').forEach(function (b) {
      var v = +b.getAttribute('data-o'); b.disabled = true;
      if (v === 0) { b.classList.add('ok'); b.querySelector('.ic').innerHTML = I.check; }
      else if (v === o) { b.classList.add('bad'); b.querySelector('.ic').innerHTML = I.cross; }
      else b.classList.add('dim');
    });
    var hs = document.getElementById('hits'); if (hs) { hs.lastChild.textContent = cur.hits; if (ok) { hs.classList.remove('pop'); void hs.offsetWidth; hs.classList.add('pop'); } }
    var pg = document.getElementById('pg'); if (pg) pg.style.width = (cur.i + 1) / cur.items.length * 100 + '%';
    var k = document.getElementById('kbd'); if (k) k.remove();
    var last = cur.i >= cur.items.length - 1;
    var a = document.getElementById('after');
    a.innerHTML = '<div class="fb ' + (ok ? 'y' : 'n') + '"><span class="fi">' + (ok ? I.check : I.cross) + '</span><span><b>' + (ok ? 'Acertou!' : 'Errou. A certa é: ' + esc(it.q.o[0])) + '</b><span class="muted">' + esc(it.q.x) + '</span></span></div>' +
      '<button class="btn next" id="nx">' + (last ? 'Ver resultado' : 'Próxima questão') + I.arrow + '</button>';
    var nx = document.getElementById('nx');
    nx.onclick = function () { if (last) finish(); else { cur.i++; question(true); } };
    try { nx.focus({ preventScroll: true }); } catch (e) {}
    setTimeout(function () { var r = nx.getBoundingClientRect(); if (r.bottom > innerHeight) nx.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'end' }); }, 300);
  }

  function entregar() {
    var blank = cur.items.filter(function (x) { return x.ans == null; }).length;
    if (!blank) return modal({ title: 'Entregar a prova?', text: 'Você respondeu as 30 questões. Depois de entregar, não dá para mudar as respostas.', ok: 'Entregar prova', yel: true, icon: I.doc, onOk: function () { finish(); } });
    modal({ title: 'Ainda faltam ' + blank + (blank > 1 ? ' questões' : ' questão'), text: 'Questões em branco contam como erro. Quer entregar mesmo assim?', ok: 'Entregar mesmo assim', no: 'Continuar respondendo', onOk: function () { finish(); } });
  }
  function goHome() {
    if (cur && cur.mode === 'prova') {
      return modal({ title: 'Pausar a prova?', text: 'Suas respostas ficam salvas e o cronômetro continua correndo. Você pode continuar pelo início.', ok: 'Voltar ao início', no: 'Continuar a prova', icon: I.clock, onOk: function () { saveCur(); track('prova_pausou', { respondidas: answeredN() }); home(); } });
    }
    if (cur && cur.items.some(function (x) { return x.ans != null; }) && cur.i < cur.items.length - 1) {
      return modal({ title: 'Sair do treino?', text: 'O que você já respondeu fica salvo no seu progresso.', ok: 'Voltar ao início', no: 'Continuar treinando', onOk: home });
    }
    home();
  }

  function finish(timeout) {
    stop();
    var c = cur, k = 0, by = {};
    c.items.forEach(function (it) {
      var ok = it.ans === 0; if (ok) k++;
      var b = by[it.q.m] || (by[it.q.m] = { n: 0, k: 0 }); b.n++; if (ok) b.k++;
      if (c.mode === 'prova') record(it.q.id, ok);
    });
    var ms = Math.min(Date.now(), c.end || Date.now()) - c.t0;
    if (c.mode === 'prova') { S.provas.push({ d: Date.now(), k: k, ms: ms }); if (S.provas.length > 50) S.provas.shift(); save(); put(CKEY, null); }
    track(c.mode === 'prova' ? 'prova_fim' : 'treino_fim', { tipo: c.title, acertos: k, total: c.items.length, seg: Math.round(ms / 1000), tempo_esgotado: timeout ? 1 : 0 }); flush();
    cur = null; window.scrollTo(0, 0);
    var tot = c.items.length, prova = c.mode === 'prova', pass = prova ? k >= MIN_OK : k / tot >= 2 / 3, pct = Math.round(k / tot * 100);
    var col = pass ? '#12a66b' : pct >= 50 ? '#f0a500' : '#e5384c';
    var h = '<div class="card res" style="margin-top:16px"><div class="muted" style="font-weight:700">' + esc(c.title) + '</div>' +
      ring(k / tot, col, 168, '<div class="n"><em style="font-style:normal" data-count="' + k + '">0</em><small> / ' + tot + '</small></div><span>acertos</span>', 13) +
      '<div><span class="tag ' + (pass ? 'ok' : 'bad') + '">' + (prova ? (pass ? '🎉 Aprovado: você passaria' : 'Reprovado: precisava de ' + MIN_OK) : pct + '% de acerto') + '</span></div>' +
      (timeout ? '<div class="note">⏱ O tempo acabou e a prova foi entregue automaticamente.</div>' : '') +
      '<div class="stats"><div><b>' + fmt(ms) + '</b><span>tempo</span></div><div><b>' + pct + '%</b><span>acerto</span></div><div><b>' + (tot - k) + '</b><span>' + (tot - k === 1 ? 'erro' : 'erros') + '</span></div></div></div>';
    if (prova) {
      h += '<h2><span>Por matéria</span></h2><div class="card bm">';
      ORDER.forEach(function (m) {
        var b = by[m]; if (!b) return; var p = Math.round(b.k / b.n * 100);
        h += '<div class="r">' + sIcon(m, 'si') + '<div class="bt">' + MAT[m] + '<div class="pbar"><i style="background:' + corP(p) + '" data-w="' + p + '%"></i></div></div><span class="bv ' + cls(p) + '">' + b.k + '/' + b.n + '</span></div>';
      });
      h += '</div>';
    }
    var wrong = c.items.filter(function (it) { return it.ans !== 0; });
    h += '<button class="btn" id="again">' + I.redo + (prova ? 'Fazer outra prova' : 'Treinar de novo') + '</button><button class="btn ghost" id="back">Voltar ao início</button>';
    if (wrong.length) {
      h += '<h2><span>Questões que você errou</span><span>' + wrong.length + '</span></h2><div class="card">';
      wrong.forEach(function (it) {
        h += '<div class="rev"><div class="rq">' + (it.q.placa && window.placaSVG ? window.placaSVG(it.q.placa, 56) : '') + '<p>' + esc(it.q.p) + '</p></div>' +
          '<div class="ra n">' + I.cross.replace(' class="draw"', '') + '<span>' + (it.ans != null ? 'Sua resposta: ' + esc(it.q.o[it.ans]) : 'Sem resposta') + '</span></div>' +
          '<div class="ra y">' + I.check.replace(' class="draw"', '') + '<span>Certa: ' + esc(it.q.o[0]) + '</span></div><div class="rx">' + esc(it.q.x) + '</div></div>';
      });
      h += '</div>';
    } else h += '<p class="muted" style="text-align:center;margin-top:18px">Nenhum erro. Mandou muito bem! 🎯</p>';
    render(h);
    document.getElementById('again').onclick = function () {
      if (prova) startProva(); else startTreino(c.title === 'Revisão dos erros' ? pick(wrongList(), 15) : pick(c.title === 'Treino rápido' ? BANK : BANK.filter(function (q) { return q.m === c.items[0].q.m; }), tot), c.title);
    };
    document.getElementById('back').onclick = home;
    if (pass && (prova || pct === 100)) setTimeout(confetti, 500);
    if (!pass) vib([40, 60, 40]);
  }

  // ---------- atalhos de teclado ----------
  document.addEventListener('keydown', function (e) {
    if (!cur || document.querySelector('.ov') || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = 'abcd'.indexOf(e.key.toLowerCase()); if (k < 0) k = '1234'.indexOf(e.key);
    if (k >= 0) { var b = app.querySelectorAll('.opt')[k]; if (b && !b.disabled) { e.preventDefault(); b.click(); } return; }
    if (cur.mode === 'prova' && e.key === 'ArrowRight') move(1);
    if (cur.mode === 'prova' && e.key === 'ArrowLeft') move(-1);
  });

  document.getElementById('home').onclick = goHome;
  document.getElementById('brand').onclick = function (e) { e.preventDefault(); goHome(); };

  fetch('questions.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) {
    BANK = j.questions; BANK.forEach(function (q) { BY[q.id] = q; });
    var entrou = false; try { entrou = !!sessionStorage.getItem('entrou'); } catch (e) {}
    if (entrou) home(); else splash();
  }).catch(function () { app.innerHTML = '<div class="load">Não foi possível carregar as questões.<br>Confira sua internet e recarregue a página.</div>'; });
})();

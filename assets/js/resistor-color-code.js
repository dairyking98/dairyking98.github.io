// /resistor-color-code/ : tap bands -> value, or type a value -> bands.
// Codes per IEC 60062:2016. The logic part has no page access, so it can be tested in node.
(function () {
  'use strict';

  // key = digit keys 0-9 on a keyboard are the index of the first ten
  var COLORS = [
    { id: 'black',  name: 'Black',  digit: 0, exp: 0, ppm: 250 },
    { id: 'brown',  name: 'Brown',  digit: 1, exp: 1, tol: 1, ppm: 100 },
    { id: 'red',    name: 'Red',    digit: 2, exp: 2, tol: 2, ppm: 50 },
    { id: 'orange', name: 'Orange', digit: 3, exp: 3, tol: 0.05, ppm: 15 },
    { id: 'yellow', name: 'Yellow', digit: 4, exp: 4, tol: 0.02, ppm: 25 },
    { id: 'green',  name: 'Green',  digit: 5, exp: 5, tol: 0.5, ppm: 20 },
    { id: 'blue',   name: 'Blue',   digit: 6, exp: 6, tol: 0.25, ppm: 10 },
    { id: 'violet', name: 'Violet', digit: 7, exp: 7, tol: 0.1, ppm: 5 },
    { id: 'grey',   name: 'Grey',   digit: 8, exp: 8, tol: 0.01, ppm: 1 },
    { id: 'white',  name: 'White',  digit: 9, exp: 9 },
    { id: 'gold',   name: 'Gold',   exp: -1, tol: 5 },
    { id: 'silver', name: 'Silver', exp: -2, tol: 10 },
    { id: 'none',   name: 'No band', tol: 20 }
  ];
  var BY_ID = {};
  COLORS.forEach(function (c) { BY_ID[c.id] = c; });

  var ROLES = {
    4: ['digit', 'digit', 'exp', 'tol'],
    5: ['digit', 'digit', 'digit', 'exp', 'tol'],
    6: ['digit', 'digit', 'digit', 'exp', 'tol', 'ppm']
  };

  function clean(x) { return String(Number(x.toPrecision(6))); }

  function formatOhms(v) {
    if (v >= 1e9) return clean(v / 1e9) + ' GΩ';
    if (v >= 1e6) return clean(v / 1e6) + ' MΩ';
    if (v >= 1e3) return clean(v / 1e3) + ' kΩ';
    return clean(v) + ' Ω';
  }

  function formatMultiplier(exp) {
    return '×' + (exp < 0 ? (exp === -1 ? '0.1' : '0.01')
      : ['1', '10', '100', '1k', '10k', '100k', '1M', '10M', '100M', '1G'][exp]);
  }

  // Can this color stand in band i?
  function allowed(count, i, id) {
    var c = BY_ID[id], role = ROLES[count][i];
    if (id === 'none') return count === 4 && role === 'tol';
    if (i === 0 && id === 'black') return false; // a value never starts with 0
    return c[role] !== undefined;
  }

  function meaning(count, i, id) {
    var c = BY_ID[id], role = ROLES[count][i];
    if (role === 'digit') return String(c.digit);
    if (role === 'exp') return formatMultiplier(c.exp);
    if (role === 'tol') return '±' + c.tol + '%';
    return c.ppm + ' ppm';
  }

  // ohms, tol and ppm are null until their bands are in
  function read(count, bands) {
    var digits = '', exp = null, tol = null, ppm = null, missing = false;
    ROLES[count].forEach(function (role, i) {
      var c = bands[i] && BY_ID[bands[i]];
      if (!c) { if (role === 'digit' || role === 'exp') missing = true; return; }
      if (role === 'digit') digits += c.digit;
      if (role === 'exp') exp = c.exp;
      if (role === 'tol') tol = c.tol;
      if (role === 'ppm') ppm = c.ppm;
    });
    return { ohms: missing ? null : Number(digits + 'e' + exp), tol: tol, ppm: ppm };
  }

  // 4.7k, 4k7, 470, 470R, R47, 1M5, 4,700, "10 kohm". null if it is not a value.
  // Small m counts as mega: milliohms are below what color bands can show.
  function parseOhms(text) {
    var s = text.trim().replace(/\s+/g, '').replace(/ohms?$/i, '').replace(/[ΩΩ]$/, '').toLowerCase();
    if (/^\d{1,3}(,\d{3})+(\.\d*)?[rkmg]?$/.test(s)) s = s.replace(/,/g, '');
    s = s.replace(',', '.');
    var mult = { r: 1, k: 1e3, m: 1e6, g: 1e9 };
    var m = s.match(/^(\d+\.?\d*|\.\d+)([rkmg]?)$/);
    if (m) return Number((Number(m[1]) * (mult[m[2]] || 1)).toPrecision(12));
    m = s.match(/^(\d*)([rkmg])(\d+)$/);
    if (m) return Number((Number((m[1] || '0') + '.' + m[3]) * mult[m[2]]).toPrecision(12));
    return null;
  }

  // Value bands (digits + multiplier) for n digits; null when the multiplier has no color
  function valueBands(ohms, n) {
    var p = ohms.toExponential(n - 1).split('e');
    var exp = Number(p[1]) - (n - 1);
    var mult = COLORS.filter(function (c) { return c.exp === exp; })[0];
    if (!mult) return null;
    return {
      bands: p[0].replace('.', '').split('').map(function (d) { return COLORS[d].id; }).concat(mult.id),
      exact: Math.abs(Number(ohms.toExponential(n - 1)) / ohms - 1) < 1e-9
    };
  }

  // Keep the wanted band count when it can show the value, else take the one that can.
  function encode(ohms, count) {
    if (!(ohms > 0) || !isFinite(ohms)) return null;
    var wide = count === 4 ? 5 : count;
    var two = valueBands(ohms, 2), three = valueBands(ohms, 3);
    if (count === 4 && two && two.exact) return { count: 4, bands: two.bands, exact: true };
    if (count !== 4 && three) return { count: count, bands: three.bands, exact: three.exact };
    if (two && two.exact) return { count: 4, bands: two.bands, exact: true };
    if (three) return { count: wide, bands: three.bands, exact: three.exact };
    return two ? { count: 4, bands: two.bands, exact: false } : null;
  }

  var E24 = [100, 110, 120, 130, 150, 160, 180, 200, 220, 240, 270, 300,
    330, 360, 390, 430, 470, 510, 560, 620, 680, 750, 820, 910];
  function formulaSeries(n) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(Math.round(100 * Math.pow(10, i / n)));
    return out;
  }
  var SERIES = {
    E12: E24.filter(function (v, i) { return i % 2 === 0; }),
    E24: E24,
    E96: formulaSeries(96),
    // IEC 60063 lists 9.20 where the formula gives 9.19
    E192: formulaSeries(192).map(function (v) { return v === 919 ? 920 : v; })
  };

  function seriesOf(ohms) {
    var e = Math.floor(Math.log10(ohms) + 1e-9);
    var m = ohms / Math.pow(10, e) * 100;
    var names = Object.keys(SERIES);
    for (var i = 0; i < names.length; i++) {
      if (SERIES[names[i]].some(function (v) { return Math.abs(v - m) < 1e-6; })) return names[i];
    }
    return null;
  }

  function nearest(ohms, name) {
    var e = Math.floor(Math.log10(ohms) + 1e-9), best = null, bestErr = Infinity;
    SERIES[name].concat(1000).forEach(function (v) {
      var candidate = Number(v + 'e' + (e - 2));
      var err = Math.abs(Math.log(candidate / ohms));
      if (err < bestErr) { bestErr = err; best = candidate; }
    });
    return best;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { COLORS: COLORS, ROLES: ROLES, SERIES: SERIES, formatOhms: formatOhms, allowed: allowed,
      read: read, parseOhms: parseOhms, encode: encode, seriesOf: seriesOf, nearest: nearest };
    return;
  }

  // ---------------------------------------------------------------- page

  function $(id) { return document.getElementById(id); }
  var ORDINAL = ['1st', '2nd', '3rd'];
  var state = { auto: true, count: 4, bands: [], active: 0, fresh: false, loaded: false, note: '' };
  // auto: band count follows the colors. fresh: complete, so the next color starts a new one.
  // loaded: the bands come from a value, not from taps

  var bandsEl = $('rc-bands'), swatchesEl = $('rc-swatches'), input = $('rc-input');
  var swatchButtons = {};

  function full() {
    for (var i = 0; i < state.count; i++) if (!state.bands[i]) return false;
    return true;
  }

  function moveOn() {
    for (var i = 0; i < state.count; i++) {
      if (!state.bands[i]) { state.active = i; state.fresh = false; return; }
    }
    state.active = 0;
    state.fresh = true;
  }

  // Band count if this color goes in the active band. A 4th band that is not gold, silver or
  // missing nearly always means there is a 5th one; black and white there always do.
  function countWith(id) {
    if (state.count !== 4 || state.active !== 3 || id === 'none') return state.count;
    if (!allowed(4, 3, id)) return 5;
    return state.auto && !state.bands[3] && id !== 'gold' && id !== 'silver' ? 5 : 4;
  }

  function clear() {
    if (state.auto) state.count = 4;
    state.loaded = false;
    state.bands = []; state.active = 0; state.fresh = false; state.note = '';
    input.value = '';
    render();
  }

  function pick(id) {
    var count = countWith(id);
    if (!allowed(count, state.active, id)) return;
    if (state.fresh) {
      state.bands = [];
      if (state.auto) count = 4;
    }
    state.count = count;
    state.loaded = false;
    state.bands[state.active] = id;
    state.note = '';
    input.value = '';
    moveOn();
    render();
  }

  function undo() {
    var i = state.count - 1;
    while (i > 0 && !state.bands[i]) i--;
    state.bands[i] = undefined;
    if (state.auto && i < 4) state.count = 4;
    state.loaded = false;
    state.active = i; state.fresh = false; state.note = '';
    input.value = '';
    render();
  }

  function select(i) {
    state.active = i; state.fresh = false;
    render();
  }

  // Load a value, keeping tolerance and tempco where the new band count has them
  function load(ohms, count) {
    var r = encode(ohms, count);
    if (!r) return null;
    var old = read(state.count, state.bands), tolAt = r.count === 4 ? 3 : 4;
    var keep = state.bands[state.count === 4 ? 3 : 4];
    var sameKind = (state.count === 4) === (r.count === 4);
    state.count = r.count;
    state.bands = r.bands.slice();
    state.bands[tolAt] = old.tol !== null && sameKind && allowed(r.count, tolAt, keep) ? keep
      : (r.count === 4 ? 'gold' : 'brown');
    if (r.count === 6) {
      state.bands[5] = old.ppm !== null ? COLORS.filter(function (c) { return c.ppm === old.ppm; })[0].id : 'brown';
    }
    state.active = 0; state.fresh = true; state.loaded = true;
    return r;
  }

  // Tapped colors stay put when the count changes; a typed value stays the same value.
  function setCount(count) {
    state.auto = false;
    state.note = '';
    input.value = '';
    if (count === state.count) { render(); return; }
    var now = read(state.count, state.bands), wasFull = full();
    var kept = state.bands.slice(0, state.count === 6 ? 5 : state.count).filter(Boolean);
    var keep = !state.loaded && kept.length <= count &&
      kept.every(function (id, i) { return state.bands[i] === id && allowed(count, i, id); });
    var r = !keep && wasFull ? encode(now.ohms, count) : null;
    if (keep) { state.count = count; state.bands = kept; moveOn(); }
    else if (r && r.exact && r.count === count) load(now.ohms, count);
    else { state.bands = []; state.active = 0; state.fresh = false; }
    state.count = count;
    render();
  }

  function setAuto() { state.auto = true; clear(); }

  function flipped() {
    if (!full()) return null;
    var b = state.bands.slice(0, state.count).reverse();
    return b.every(function (id, i) { return allowed(state.count, i, id); }) ? b : null;
  }

  function typed() {
    var text = input.value.trim();
    state.note = '';
    if (!text) { render(); return; }
    var ohms = parseOhms(text), before = state.auto ? 4 : state.count, r = null;
    if (ohms === 0) state.note = 'Zero ohms is a single black band.';
    else if (ohms === null) state.note = 'Try 4.7k, 4k7, 470 or 1M.';
    else {
      r = load(ohms, before);
      if (!r) state.note = 'Color bands only go from 0.1 Ω to 999 GΩ.';
      else if (!r.exact) state.note = formatOhms(ohms) + ' has too many digits, rounded.';
      else if (r.count !== before && !state.auto) state.note = 'This value needs ' + r.count + ' bands.';
    }
    if (!r) { state.bands = []; state.active = 0; state.fresh = false; }
    render();
  }

  function bandTitle(i) {
    return { digit: ORDINAL[i] + ' digit', exp: 'Multiplier', tol: 'Tolerance', ppm: 'Tempco' }[ROLES[state.count][i]];
  }

  function buildBands() {
    if (bandsEl.children.length === state.count) return;
    bandsEl.innerHTML = '';
    bandsEl.className = 'n' + state.count;
    for (var i = 0; i < state.count; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<i></i><span></span>';
      b.addEventListener('click', select.bind(null, i));
      bandsEl.appendChild(b);
    }
  }

  function renderStandard(v) {
    var el = $('rc-standard');
    el.textContent = '';
    if (!v.ohms || !full()) return;
    var name = seriesOf(v.ohms);
    if (name) { el.textContent = 'Standard ' + name + ' value'; return; }
    el.appendChild(document.createTextNode('Not a standard value. Nearest: '));
    ['E24', 'E96'].forEach(function (s) {
      var near = nearest(v.ohms, s), b = document.createElement('button');
      b.type = 'button';
      b.textContent = s + ' ' + formatOhms(near);
      b.addEventListener('click', function () {
        input.value = ''; state.note = '';
        load(near, state.count); render();
      });
      el.appendChild(b);
      el.appendChild(document.createTextNode(' '));
    });
  }

  function render() {
    buildBands();
    var v = read(state.count, state.bands);

    [4, 5, 6].forEach(function (n) { $('rc-n' + n).setAttribute('aria-pressed', String(!state.auto && n === state.count)); });
    $('rc-auto').setAttribute('aria-pressed', String(state.auto));

    for (var i = 0; i < state.count; i++) {
      var b = bandsEl.children[i], id = state.bands[i];
      b.firstChild.className = id ? 'rc-' + id : 'rc-empty';
      b.lastChild.textContent = id ? meaning(state.count, i, id).replace(' ppm', '') : '?';
      b.setAttribute('aria-pressed', String(i === state.active && !state.fresh));
      b.setAttribute('aria-label', bandTitle(i) + ': ' + (id ? BY_ID[id].name + ', ' + meaning(state.count, i, id) : 'not set'));
    }

    COLORS.forEach(function (c) {
      var s = swatchButtons[c.id], n = countWith(c.id), ok = allowed(n, state.active, c.id);
      s.disabled = !ok;
      s.lastChild.textContent = ok ? meaning(n, state.active, c.id) : '';
      s.setAttribute('aria-pressed', String(!state.fresh && state.bands[state.active] === c.id));
    });
    swatchButtons.none.hidden = state.count !== 4;

    var value = v.ohms !== null ? formatOhms(v.ohms) : '– Ω';
    if (v.ohms !== null && v.tol !== null) value += ' ±' + v.tol + '%';
    $('rc-value').textContent = value;
    var detail = '';
    if (v.ohms !== null && v.tol !== null) {
      detail = formatOhms(v.ohms * (1 - v.tol / 100)) + ' to ' + formatOhms(v.ohms * (1 + v.tol / 100));
      if (v.ppm !== null) detail += ', ' + v.ppm + ' ppm/K';
    }
    $('rc-range').textContent = detail;
    renderStandard(v);

    $('rc-prompt').textContent = state.note || (state.fresh ? 'Done. Next color starts a new one.'
      : state.auto && state.count === 4 && state.active === 3 && !state.bands[3] ? '4th band: pick a color'
      : state.auto && state.count === 5 && state.active === 4 && !state.bands[4] ? '5th band? Only 4 bands: tap 4'
      : bandTitle(state.active) + ': pick a color');
    $('rc-flip').disabled = !flipped();
    $('rc-clear').disabled = !state.bands.some(Boolean) && !input.value;
  }

  COLORS.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'rc-' + c.id;
    b.innerHTML = '<b>' + c.name + '</b><span></span>';
    b.addEventListener('click', function () { pick(c.id); });
    swatchButtons[c.id] = b;
    swatchesEl.appendChild(b);
  });
  [4, 5, 6].forEach(function (n) { $('rc-n' + n).addEventListener('click', function () { setCount(n); }); });
  $('rc-auto').addEventListener('click', setAuto);
  $('rc-clear').addEventListener('click', clear);
  $('rc-flip').addEventListener('click', function () {
    var b = flipped();
    if (!b) return;
    state.bands = b; state.active = 0; state.fresh = true; state.note = ''; input.value = '';
    render();
  });
  input.addEventListener('input', typed);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === 'Escape') { if (e.key === 'Escape') clear(); input.blur(); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var k = e.key.toLowerCase();
    if (/^[0-9]$/.test(k)) pick(COLORS[k].id);
    else if (k === 'g') pick('gold');
    else if (k === 's') pick('silver');
    else if (k === 'n') pick('none');
    else if (k === 'backspace') undo();
    else if (k === 'escape') clear();
    else if (k === 'arrowleft') select(Math.max(0, state.active - 1));
    else if (k === 'arrowright') select(Math.min(state.count - 1, state.active + 1));
    else if (k === '/') input.focus();
    else return;
    e.preventDefault();
  });

  render();
  $('rc-tool').hidden = false;

  // Keeps a copy of this one page for use without a signal
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/resistor-color-code/sw.js').catch(function () {});
})();

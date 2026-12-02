---
layout: single
title: "Typefaces for Type Elements"
permalink: /projects/type-elements/typefaces/
description: "Typefaces I've checked for 3D-printed typewriter type elements: a specimen of each at its element size, which characters it has, and what it covers in English, German, Scandinavian, French and Spanish."
classes: wide
author_profile: false
header:
  teaser: /assets/img/typefaces/steile-zierschrift-average.webp
---

These are the typefaces I've checked and can cut into a [type element](/projects/type-elements/): a Blickensderfer
typewheel, a Selectric ball, a Hammond shuttle or a type slug. Each specimen is drawn the way the element is made,
one character per 10-pitch cell, starting at the size I'd use; drag a card's slider to try it bigger or smaller.
Amber marks a character that grows wider than its cell. A <span class="tf-miss-key"></span> red box means the
typeface has no glyph for that character. Missing characters can often be drawn in, as I did for several of the
custom faces below.

{% assign faces = site.data.typefaces %}
<div class="tf-controls">
  <input id="tf-q" type="search" placeholder="Search {{ faces.size }} typefaces" aria-label="Search typefaces">
  <select id="tf-cat" aria-label="Category"><option value="">All styles</option>
    {% assign cats = faces | map: "category" | uniq | sort %}{% for c in cats %}<option>{{ c }}</option>{% endfor %}
  </select>
  <span class="tf-need">Needs every character for:
    <label><input type="checkbox" value="US typewriter 88"> English (88 keys)</label>
    <label><input type="checkbox" value="German"> German</label>
    <label><input type="checkbox" value="Scandinavian"> Scandinavian</label>
    <label><input type="checkbox" value="French"> French</label>
    <label><input type="checkbox" value="Spanish"> Spanish</label>
  </span>
  <span id="tf-count"></span>
</div>

<div class="tf-list">
{% for f in faces %}
  <article class="tf" id="{{ f.slug }}" data-name="{{ f.name | downcase }} {{ f.credit | downcase }}" data-cat="{{ f.category }}"
    data-full="{% for c in f.coverage %}{% if c.have == c.of %}{{ c.set }}|{% endif %}{% endfor %}">
    <header>
      <h2><a href="#{{ f.slug }}">{{ f.name }}</a></h2>
      <span class="tf-meta">{{ f.category }}{% if f.mono %} · monospaced{% endif %}{% if f.credit %} · by {{ f.credit }}{% endif %}
        · {{ f.chars }} characters · {{ f.size_mm }} mm</span>
    </header>
    {% if f.thin %}<div class="tf-var" role="group" aria-label="Weight">
      <button type="button" class="on" data-v="-thin">Thinnest: {{ f.thin.style }}</button><button type="button" data-v="">{{ f.name }}</button>
    </div>{% endif %}
    <div class="tf-draw" data-slug="{{ f.slug }}" data-size="{{ f.size_mm }}" data-est="{{ f.est_mm }}" data-v="{{ f.v }}"
         data-extras="{{ f.extras | escape }}">
      <noscript>
        <img src="{{ '/assets/img/typefaces/' | append: f.slug | append: '.webp?v=' | append: f.v | relative_url }}" alt="{{ f.name }}: specimen of the 88-key typewriter character set">
        <img class="tf-sample" src="{{ '/assets/img/typefaces/' | append: f.slug | append: '-sample.webp?v=' | append: f.v | relative_url }}" alt="{{ f.name }}: sample sentence">
      </noscript>
    </div>
    <div class="tf-size"><label>size <input type="range" min="1" max="6" step="0.05" value="{{ f.size_mm }}" aria-label="Type size for {{ f.name }}"></label>
      <b></b><span class="tf-read"></span><button type="button" class="tf-reset" title="Back to the size I'd use">reset</button></div>
    <ul class="tf-cov">
    {% for c in f.coverage %}
      <li class="{% if c.have == c.of %}tf-ok{% elsif c.have > 0 %}tf-some{% else %}tf-no{% endif %}"
          title="{% if c.missing != '' %}missing: {{ c.missing | escape }}{% else %}complete{% endif %}">
        {{ c.set | replace: 'US typewriter 88', 'English 88' }} {{ c.have }}/{{ c.of }}</li>
    {% endfor %}
    </ul>
    {% if f.note != "" %}<p class="tf-note">{{ f.note }}</p>{% endif %}
  </article>
{% endfor %}
</div>

Want an element in one of these, or a typeface that isn't here? [Get in touch](/contact/). The elements themselves are
made with [Type Elements](https://type-elements.leonardchau.com/app/), and some of these faces were digitized from old
type samples with [Digitype](/projects/digitype/).

<style>
  .tf-controls { display: flex; flex-wrap: wrap; gap: .5em 1em; align-items: center; margin: 1.2em 0; font-size: .8em; }
  .tf-controls input[type=search], .tf-controls select { width: auto; margin: 0; padding: .3em .5em; font-size: 1em; }
  .tf-need { display: flex; flex-wrap: wrap; align-items: center; gap: .2em .9em; }
  .tf-need label { display: inline-flex; align-items: center; gap: .3em; margin: 0; white-space: nowrap; font-weight: normal; }
  .tf-need input[type=checkbox] { display: inline-block; width: auto; margin: 0; }
  #tf-count { color: #777; }
  .tf-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(520px, 1fr)); gap: 1.4em; }
  @media (max-width: 600px) { .tf-list { grid-template-columns: 1fr; } }
  .tf { border: 1px solid #e3e3e3; border-radius: 6px; padding: .8em 1em; background: #fff; }
  .tf header { display: flex; flex-wrap: wrap; align-items: baseline; gap: .2em .8em; margin-bottom: .4em; }
  .tf h2 { font-size: 1.05em; margin: 0; border: 0; padding: 0; }
  .tf h2 a { text-decoration: none; color: inherit; }
  .tf-meta { font-size: .72em; color: #777; }
  .tf img { display: block; width: 100%; height: auto; background: #fbf9f4; border-radius: 3px; }
  .tf img.tf-sample { margin-top: .4em; }
  .tf-cov { list-style: none; margin: .6em 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: .3em; font-size: .7em; }
  .tf-cov li { margin: 0; padding: .1em .5em; border-radius: 3px; background: #eee; color: #555; cursor: help; }
  .tf-cov li.tf-ok { background: #e3f3ea; color: #1d6b43; }
  .tf-cov li.tf-some { background: #fbf0dc; color: #8a5a00; }
  .tf-note { font-size: .75em; color: #555; margin: .5em 0 0; }
  .tf-draw canvas { display: block; width: 100%; height: auto; image-rendering: auto; background: #fbf9f4; border-radius: 3px; }
  .tf-draw canvas + canvas { margin-top: .4em; }
  .tf-size { display: flex; flex-wrap: wrap; align-items: center; gap: .2em .7em; font-size: .72em; color: #666; margin-top: .5em; }
  .tf-size label { display: flex; align-items: center; gap: .5em; margin: 0; flex: 1; min-width: 180px; font-weight: normal; }
  .tf-size input[type=range] { flex: 1; margin: 0; padding: 0; }
  .tf-size b { color: #333; min-width: 4.2em; font-variant-numeric: tabular-nums; }
  .tf-size .tf-warn { color: #a86400; }
  .tf-reset { font-size: 1em; padding: .1em .6em; border: 1px solid #ddd; border-radius: 3px; background: #fff; cursor: pointer; }
  .tf-also { font-size: .68em; color: #777; margin: .5em 0 .2em; }
  .tf-var { display: inline-flex; margin: 0 0 .4em; border: 1px solid #ddd; border-radius: 4px; overflow: hidden; font-size: .7em; }
  .tf-var button { border: 0; background: #fff; padding: .2em .7em; cursor: pointer; color: #555; }
  .tf-var button + button { border-left: 1px solid #ddd; }
  .tf-var button.on { background: #eef3f7; color: #222; font-weight: 600; }
  .tf-miss-key { display: inline-block; width: .7em; height: .9em; border: 1px dashed #c82828; vertical-align: -.1em; }
</style>
<script>
(function () {
  var q = document.getElementById("tf-q"), cat = document.getElementById("tf-cat"), count = document.getElementById("tf-count");
  var need = [].slice.call(document.querySelectorAll(".tf-need input")), cards = [].slice.call(document.querySelectorAll(".tf"));
  function apply() {
    var t = q.value.toLowerCase().trim(), c = cat.value, sets = need.filter(function (n) { return n.checked; }).map(function (n) { return n.value; }), n = 0;
    cards.forEach(function (el) {
      var ok = (!t || el.dataset.name.indexOf(t) >= 0) && (!c || el.dataset.cat === c) &&
               sets.every(function (s) { return el.dataset.full.split("|").indexOf(s) >= 0; });
      el.style.display = ok ? "" : "none"; if (ok) n++;
    });
    count.textContent = n + " of " + cards.length;
  }
  [q, cat].concat(need).forEach(function (el) { el.addEventListener("input", apply); el.addEventListener("change", apply); });
  apply();

  // Specimens drawn like a type element (Type-Elements scale and centring): one 10-pitch cell per character, each glyph
  // centred on its advance, at the slider's size. Glyphs come from a picture of each one (no font files).
  var TE = 100 / 72, CELL = 2.54, CAP = 2.4, COLS = 22, DPR = Math.min(3, window.devicePixelRatio || 1);
  var SET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!\"#$%&'()*+,-./:;=?@_¢½¼";
  var SAMPLE = "The quick brown fox jumps over the lazy dog.";
  var base = "{{ '/assets/img/typefaces/' | relative_url }}";
  function draw(box, sheet, m, size) {
    var out = [], over = 0, res = {};
    var jobs = [[SET, COLS], [SAMPLE, COLS]];
    var ex = Array.from(box.dataset.extras || "").filter(function (c) { return m.g[c]; }).join("");
    if (ex) jobs.push([ex, COLS]);
    jobs.forEach(function (job, n) {
      // draw at the card's real pixel size (no stretching): px per mm from the width this canvas will be shown at
      var cols = job[1], PX = Math.max(4, (box.clientWidth || 600) * DPR / (cols * CELL));
      var k = size * TE * PX / m.em, cell = CELL * PX, top = m.top * k, bot = m.bot * k;
      if (n === 0) res = { cap: m.cap * k / PX, wide: m.wmax * k / PX };
      var chs = Array.from(job[0]);
      if (n === 1) {                            // the sentence wraps at spaces, padded to full lines
        var lines = [""]; job[0].split(" ").forEach(function (w) { var L = lines[lines.length - 1];
          if (!L) lines[lines.length - 1] = w; else if ((L + " " + w).length <= cols) lines[lines.length - 1] = L + " " + w; else lines.push(w); });
        chs = []; lines.forEach(function (L) { var a = Array.from(L); while (a.length < cols) a.push(" "); chs = chs.concat(a); });
      }
      var rows = Math.ceil(chs.length / cols), lineH = top - bot + 0.5 * PX;
      var cv = document.createElement("canvas"); cv.width = Math.round(cols * cell); cv.height = Math.round(rows * lineH + 0.3 * PX);
      var g = cv.getContext("2d"); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
      chs.forEach(function (ch, i) {
        var x0 = (i % cols) * cell, y = Math.floor(i / cols) * lineH + top + 0.25 * PX;
        g.strokeStyle = "rgba(0,0,0,.07)"; g.lineWidth = 1; g.strokeRect(x0 + .5, y - top, cell, lineH - 0.5 * PX);
        if (!ch.trim()) return;
        var t = m.g[ch];
        if (!t && n === 2) return;
        if (!t) { g.save(); g.setLineDash([3, 3]); g.strokeStyle = "rgba(200,40,40,.8)"; g.strokeRect(x0 + cell * .15, y - CAP * PX, cell * .7, CAP * PX); g.restore(); return; }
        var ox = x0 + cell / 2 - t[6] * k / 2, l = ox + t[4] * k, r = l + t[2] * k;
        if (n === 0 && (l < x0 - 1 || r > x0 + cell + 1)) { over++; g.fillStyle = "rgba(201,133,0,.16)";
          g.fillRect(Math.min(l, x0), y + t[5] * k, Math.max(r, x0 + cell) - Math.min(l, x0), t[3] * k); }
        g.drawImage(sheet, t[0], t[1], t[2], t[3], l, y + t[5] * k, t[2] * k, t[3] * k);
      });
      for (var r = 0; r < rows; r++) { var yb = r * lineH + top + 0.25 * PX; g.fillStyle = "rgba(0,0,0,.12)"; g.fillRect(0, yb, cv.width, 1); }
      out.push(cv);
    });
    if (ex) { var lab = document.createElement("div"); lab.className = "tf-also"; lab.textContent = "Also has " + Array.from(ex).length + " more characters:";
              out.splice(2, 0, lab); }
    box.replaceChildren.apply(box, out);
    res.over = over; return res;
  }
  function setup(card) {
    var box = card.querySelector(".tf-draw"), rng = card.querySelector(".tf-size input"), val = card.querySelector(".tf-size b"),
        read = card.querySelector(".tf-read"), slug = box.dataset.slug, sheet = new Image(), m = null, cache = {};
    function go() {
      if (!m || !sheet.complete) return;
      var s = +rng.value, r = draw(box, sheet, m, s);
      val.textContent = s.toFixed(2) + " mm";
      read.innerHTML = "cap " + r.cap.toFixed(2) + " mm · widest " + r.wide.toFixed(2) + "/" + CELL.toFixed(2) + " mm" +
        (r.over ? ' · <span class="tf-warn">' + r.over + " wider than the cell</span>" : "");
    }
    rng.addEventListener("input", go);
    card.querySelector(".tf-reset").addEventListener("click", function () { rng.value = box.dataset.size; go(); });
    function load(v) {                       // v: "" = the listed face, "-thin" = the family's lightest upright weight
      if (cache[v]) { m = cache[v].m; sheet = cache[v].img; go(); return; }
      var img = new Image();
      var q = "?v=" + box.dataset.v;
      fetch(base + slug + v + "-glyphs.json" + q).then(function (r) { return r.json(); }).then(function (j) {
        img.onload = function () { cache[v] = { m: j, img: img }; m = j; sheet = img; go(); };
        img.src = base + slug + v + "-glyphs.webp" + q; });
    }
    card.querySelectorAll(".tf-var button").forEach(function (b) {
      b.addEventListener("click", function () {
        card.querySelectorAll(".tf-var button").forEach(function (x) { x.classList.toggle("on", x === b); });
        load(b.dataset.v); });
    });
    card._redraw = go;
    load(card.querySelector(".tf-var") ? "-thin" : "");
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); setup(e.target); } }); },
                                    { rootMargin: "600px" });
  cards.forEach(function (c) { io.observe(c); });
  var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () {
    cards.forEach(function (c) { if (c._redraw) c._redraw(); }); }, 200); });
})();
</script>

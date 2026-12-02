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
one character per 10-pitch cell at the size the font would print. A <span class="tf-miss-key"></span> red box means the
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
    <img src="{{ '/assets/img/typefaces/' | append: f.slug | append: '.webp' | relative_url }}" alt="{{ f.name }}: specimen of the 88-key typewriter character set" loading="lazy">
    <img class="tf-sample" src="{{ '/assets/img/typefaces/' | append: f.slug | append: '-sample.webp' | relative_url }}" alt="{{ f.name }}: sample sentence" loading="lazy">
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
})();
</script>

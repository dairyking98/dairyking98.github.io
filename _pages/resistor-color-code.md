---
layout: single
title: "Resistor Color Code"
section: /reference/
permalink: /resistor-color-code/
description: Tap the bands on a 4, 5 or 6 band resistor and read its value, or type a value and see its bands. Color code table included.
---

<div id="rc-tool" hidden>
<div class="rc-row">
<span>Bands</span><button type="button" id="rc-auto">Auto</button><button type="button" id="rc-n4" aria-label="4 bands">4</button><button type="button" id="rc-n5" aria-label="5 bands">5</button><button type="button" id="rc-n6" aria-label="6 bands">6</button>
<a href="#table">Table</a>
</div>
<div id="rc-result" role="status"><div id="rc-value"></div><div id="rc-range"></div></div>
<div id="rc-body"><div id="rc-bands"></div></div>
<div id="rc-prompt"></div>
<div id="rc-swatches"></div>
<div class="rc-row">
<button type="button" id="rc-clear">Clear</button><button type="button" id="rc-flip">Read from other end</button>
</div>
<div id="rc-standard"></div>
<div class="rc-row"><label for="rc-input">Or type a value</label>
<input type="text" id="rc-input" placeholder="4k7" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"></div>
<div id="rc-keys">Keys: <b>0</b> to <b>9</b> for black to white, <b>G</b> gold, <b>S</b> silver, <b>N</b> no band, <b>Backspace</b> undo, <b>Esc</b> clear, <b>/</b> type a value.</div>
</div>

<div id="rc-ref">
<h2 id="table">Color table</h2>
<table class="g rc-table">
<thead><tr><th scope="col">Color</th><th scope="col">Digit</th><th scope="col">Multiplier</th><th scope="col">Tolerance</th><th scope="col">ppm/K</th></tr></thead>
<tbody>
<tr><th scope="row" class="rc-black">Black</th><td>0</td><td>×1</td><td>–</td><td>250</td></tr>
<tr><th scope="row" class="rc-brown">Brown</th><td>1</td><td>×10</td><td>±1%</td><td>100</td></tr>
<tr><th scope="row" class="rc-red">Red</th><td>2</td><td>×100</td><td>±2%</td><td>50</td></tr>
<tr><th scope="row" class="rc-orange">Orange</th><td>3</td><td>×1k</td><td>±0.05%</td><td>15</td></tr>
<tr><th scope="row" class="rc-yellow">Yellow</th><td>4</td><td>×10k</td><td>±0.02%</td><td>25</td></tr>
<tr><th scope="row" class="rc-green">Green</th><td>5</td><td>×100k</td><td>±0.5%</td><td>20</td></tr>
<tr><th scope="row" class="rc-blue">Blue</th><td>6</td><td>×1M</td><td>±0.25%</td><td>10</td></tr>
<tr><th scope="row" class="rc-violet">Violet</th><td>7</td><td>×10M</td><td>±0.1%</td><td>5</td></tr>
<tr><th scope="row" class="rc-grey">Grey</th><td>8</td><td>×100M</td><td>±0.01%</td><td>1</td></tr>
<tr><th scope="row" class="rc-white">White</th><td>9</td><td>×1G</td><td>–</td><td>–</td></tr>
<tr><th scope="row" class="rc-gold">Gold</th><td>–</td><td>×0.1</td><td>±5%</td><td>–</td></tr>
<tr><th scope="row" class="rc-silver">Silver</th><td>–</td><td>×0.01</td><td>±10%</td><td>–</td></tr>
<tr><th scope="row" class="rc-none">No band</th><td>–</td><td>–</td><td>±20%</td><td>–</td></tr>
</tbody>
</table>

<h2 id="reading">Which band is which</h2>
<table class="g">
<tr><th>4 bands</th><td>2 digits, multiplier, tolerance</td></tr>
<tr><th>5 bands</th><td>3 digits, multiplier, tolerance</td></tr>
<tr><th>6 bands</th><td>3 digits, multiplier, tolerance, temperature coefficient</td></tr>
</table>
<ul>
<li>Start from the end where the bands sit closer together. The tolerance band is often wider or set apart.</li>
<li>Gold and silver are never digits, so a gold or silver band at one end means start from the other end.</li>
<li>Three bands: the tolerance band is missing, which means ±20%.</li>
<li>One black band: a zero ohm link.</li>
<li>Red, orange and brown are easy to mix up on old or overheated parts. If the value is not a standard one, look again or measure it.</li>
</ul>

<h2 id="examples">Examples</h2>
<table class="g rc-examples">
<tr><td><span class="rc-ex"><i class="rc-yellow"></i><i class="rc-violet"></i><i class="rc-red"></i><i class="rc-gold"></i></span></td><td>yellow, violet, red, gold</td><td>47 × 100, ±5%</td><td><b>4.7 kΩ</b></td></tr>
<tr><td><span class="rc-ex"><i class="rc-yellow"></i><i class="rc-violet"></i><i class="rc-black"></i><i class="rc-brown"></i><i class="rc-brown"></i></span></td><td>yellow, violet, black, brown, brown</td><td>470 × 10, ±1%</td><td><b>4.7 kΩ</b></td></tr>
<tr><td><span class="rc-ex"><i class="rc-orange"></i><i class="rc-black"></i><i class="rc-black"></i><i class="rc-red"></i><i class="rc-brown"></i><i class="rc-red"></i></span></td><td>orange, black, black, red, brown, red</td><td>300 × 100, ±1%, 50 ppm/K</td><td><b>30 kΩ</b></td></tr>
</table>

<h2 id="e24">Standard values</h2>
<p>The E24 series, for 5% parts. Bold values are also in E12, for 10% parts. Multiply by any power of ten.</p>
<table class="g rc-e24">
<tr><td><b>10</b></td><td>11</td><td><b>12</b></td><td>13</td><td><b>15</b></td><td>16</td></tr>
<tr><td><b>18</b></td><td>20</td><td><b>22</b></td><td>24</td><td><b>27</b></td><td>30</td></tr>
<tr><td><b>33</b></td><td>36</td><td><b>39</b></td><td>43</td><td><b>47</b></td><td>51</td></tr>
<tr><td><b>56</b></td><td>62</td><td><b>68</b></td><td>75</td><td><b>82</b></td><td>91</td></tr>
</table>

<p class="rc-src">Colors follow IEC 60062:2016. That edition changed the 0.05%, 0.02% and 0.01% tolerance colors, so older precision parts can differ (grey used to mean 0.05%). It also added pink as a ×0.001 multiplier, which is rare and left out here. Standard values follow IEC 60063.</p>
</div>

<script src="{{ '/assets/js/resistor-color-code.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>

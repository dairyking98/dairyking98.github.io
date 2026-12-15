---
layout: single
title: Digitype - Typewriter Type Samples to Fonts
description: Turn scans of typewriter type samples, dirty, skewed and at any resolution, into clean monospaced fonts. Label where each character is; Digitype averages every impression of each character and traces it. Runs in the browser.
header:
  teaser: https://leonardchau.com/Digitype/assets/results.jpg
importance: 2
category: typewriters
github: https://github.com/dairyking98/Digitype
---

Many typewriter typefaces survive only as printed samples: a few lines in an old catalogue, a page of a type-style book,
a letter someone typed in 1930. Digitype turns those samples into fonts. Draw a box around a line of type, say what it
reads, and Digitype finds every impression of every character, averages them so the ink spread and dirt of any single
strike drop out, traces the result and builds a monospaced font.

<div class="notice--success">
  <strong>Try it in your browser:</strong> <a href="https://leonardchau.com/Digitype/app/">leonardchau.com/Digitype/app</a>.
  Nothing to install; your scans stay on your computer. Documentation: <a href="https://leonardchau.com/Digitype/">leonardchau.com/Digitype</a>.
</div>

![Test type in the two generated fonts, and glyphs averaged, traced and regrown](https://leonardchau.com/Digitype/assets/results.jpg)

## How it works

1. **Label.** Draw a box around a line of type and type what it says. Digitype splits the line into fixed-pitch cells,
   fits the baseline (following lines that drift or wave), and cuts out every impression of every character, with its
   dots and accents.
2. **Average.** All the impressions of a character are scaled to one size, lined up to a fraction of a pixel, and
   averaged. Ink spread, weak strikes and dirt are different in every impression and fade; the letter is the same in
   every one and stays. With three or more samples, one that doesn't match the rest is left out.
3. **Trace.** The outline is drawn where at least half the samples have ink. That is the glyph.
4. **Font.** Every glyph goes into a monospaced font, one cell per character, placed as it was typed.

Characters the scans never show can come from a clean picture instead (cleaned up, drawn, or from another source),
sized to match the face.

![Labelling in Digitype: a box around a line of type, and what it says](https://leonardchau.com/Digitype/assets/label.jpg)

## The seed: the idea it started from

Digitype began as a different idea. Lower each letter into water a little at a time; where the shore from two sides
meets and goes under, it leaves a trail, and the depth where each point went under is the stroke's half-width. That
trail is the letter's *seed*. Prune the trails that specks and fuzz leave, grow the letter back, and you get a clean
letter that could also be made bolder, lighter or more even.

![The sinking island: a k, its trail and the seed grown back](https://leonardchau.com/Digitype/assets/island-k.png)

Digitype still writes a Seed font next to the Average one. On real scans the average won: with enough clean
impressions it had already done the cleaning, and the seed only added round stroke ends, soft corners and lumps where
strokes meet. The full story is in
[Digitizing Steile Zierschrift: the average beat the seed](/blog/2026/digitype-steile-zierschrift/), and every step is
in [How it works](https://leonardchau.com/Digitype/how-it-works.html).

![The same text in the Average and Seed fonts of Steile Zierschrift](/assets/img/2026/digitype/steile-average-vs-seed.webp)

## In use: Steile Zierschrift

**Steile Zierschrift**, a decorative Raro typewriter face, was made with it from 676 impressions of 76 characters in
Raro type catalogue scans (81 of them of the letter *e*). The scanned Average font is the standard; version 4 adds
characters built from its own parts, 213 in all. It is on the list of
[typefaces for type elements](/projects/type-elements/typefaces/#steile-zierschrift), and the fonts Digitype makes go
straight into [Type Elements](/projects/type-elements/) to be cut into typewheels, typeballs and slugs.

## What's next (maybe)

- More faces. The quality comes mostly from the input: clean scans, many repeats, capitals as well as lowercase.
- A confidence map per glyph, since a letter averaged from 81 samples and one from a single sample aren't equally sure.
- Other things printed many times from one shape: rubber stamps, letterpress and wood type, embossing.
- The seed as a tool for changing a clean letter (weight, one stroke width) rather than for cleaning a dirty one.

---
layout: single
title: Digitype - Typewriter Type Samples to Fonts
description: Turn scans of typewriter type samples, dirty, skewed and at any resolution, into clean monospaced fonts. Label where each character is; Digitype averages every impression, traces it and rebuilds it. Runs in the browser.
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

## How it works: a sinking island

Lower each letter into water a little at a time. The shoreline at each level is the letter thinned by that much; where
shore from two sides meets and goes under, it leaves a trail. The trail, plus the depth at which each point of it went
under, is the letter's *seed*, and a disc of that radius at every trail point gives the letter back exactly.

The seed is where the cleanup happens. Specks and edge fuzz leave short, shallow trails that get pruned; ink blobs are
bumps in an otherwise steady stroke depth. From the seeds the whole alphabet can be standardized (one stem width, true
verticals, a shared baseline and x-height) and grown back, faithfully or lighter, bolder or monoline. The full write-up
is in [How it works](https://leonardchau.com/Digitype/how-it-works.html).

## In use

**Steile Zierschrift**, a decorative Raro typewriter face, was made with it: 76 characters averaged
from scans of Raro type catalogues, with the rest drawn in to match. It is on the list of
[typefaces for type elements](/projects/type-elements/typefaces/#steile-zierschrift), and the fonts Digitype makes go straight into
[Type Elements](/projects/type-elements/) to be cut into typewheels, typeballs and slugs.

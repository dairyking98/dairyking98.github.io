---
title: "Digitizing Steile Zierschrift: the average beat the seed"
subtitle: How I turned old catalogue scans of a typewriter face into a font, and why the clever idea lost to the simple one
date: 2026-10-22 22:00:00 -0700
permalink: /blog/2026/digitype-steile-zierschrift/
description: "Steile Zierschrift, a decorative Raro typewriter face, digitized from catalogue scans with Digitype. I started out to rebuild each letter from a skeleton (the seed). A plain average of every clean impression came out better."
tags: typewriters typefaces fonts digitype python image-processing
categories: Projects
topic: "Typewriter Parts"
---

Steile Zierschrift is a decorative typewriter face from Raro, the German type maker. As far as I know it only survives as
printed samples: a few lines in old Raro type catalogues. I wanted it as a font, so I could cut it into
[type elements](/projects/type-elements/) and type with it again. This is how that went, and why the idea I started with
is not the one that made the font.

<!--more-->

![Steile Zierschrift, the Average font Digitype made from the catalogue scans](/assets/img/typefaces/steile-zierschrift-sample.webp)

## The seed idea

A typewriter impression is never clean. The ink spreads, the ribbon is uneven, the paper has fibre, the scan adds its own
noise. My first thought was to get past all of that by finding the letter's skeleton.

Picture the letter as an island and lower it into water a little at a time. Where the shore from two sides meets and goes
under, it leaves a trail, and the depth where each point went under is the stroke's half-width there. That trail plus its
depth is the letter's *seed*. Specks and fuzzy edges leave short, shallow trails that can be cut off. Then you grow the
letter back from the seed: faithfully, or lighter, bolder, more even. The seed was also going to let me standardize the
whole alphabet, one stem width, true verticals, one baseline.

![The sinking island: a k, its trail and the seed grown back](https://leonardchau.com/Digitype/assets/island-k.png)

On October 21 I wrote the first prototype ("Type Seed") and tested it on letters from ordinary fonts, dirtied on purpose
to look like bad scans. It worked well enough on those to be exciting.

## Then I needed real scans, and labels

To use real scans, the program has to know which ink is which letter. That turned into most of the work, and the project
got its name, Digitype. You draw a box around a line of type and type what it says. Digitype splits the line into
fixed-pitch cells, finds the baseline, cuts out every impression of every character, and works out where the dots and
accents belong.

![Labelling in Digitype: a box around a line of type, and what it says](https://leonardchau.com/Digitype/assets/label.jpg)

Once you have many impressions of the same letter, there is a second, much plainer way to get a clean one: line them all
up and average them. Ink spread, a weak strike, a speck of dirt are different in every impression, so they fade. The
letter is the same in every impression, so it stays. Trace where at least half the samples have ink, and that outline is
the glyph.

So every time I pressed Regenerate, Digitype wrote two fonts: **Average** (the averaged ink, traced) and **Seed** (the
same average, sunk to a seed and grown back).

![Results: each glyph averaged, traced, and regrown from its seed, with the test text set in both fonts](https://leonardchau.com/Digitype/assets/results.jpg)

## Steile Zierschrift

For Steile Zierschrift I labelled lines from the Raro catalogue scans until I had 676 impressions of 76 characters. The
common lowercase letters came out of running text, so they have a lot: 81 samples of *e*, about 50 each of *i* and *r*.
Many capitals appear once.

Here is the same text in both fonts:

![The same text set in the Average font and the Seed font](/assets/img/2026/digitype/steile-average-vs-seed.webp)

By the numbers they're close. The regrown seed covers the same ink as the average with an overlap (IoU) of about 0.92
for the typical letter. But look at the shapes. The seed rounds every stroke end, softens the corners, puts small lumps
where strokes meet (the *R*, the *a*), and evens out the swelling and tapering that make this face decorative in the
first place. The average keeps all of that, because it never tried to understand the letter. It just kept what the
impressions agreed on.

That was the lesson. The seed was meant to clean up dirty input, but averaging had already done the cleaning, and done it
better. A good average has nothing left for the seed to fix, so the seed can only add its own mistakes. Most of the
quality came from the input: clean catalogue printing, many repeats, careful labels. I labelled several other faces from the same pile of
scans, and none of them turned out as well, whichever method I used. I think the scans are most of the reason. Steile
Zierschrift is the only one I'm happy with so far.

I use the Average font. The Seed font stays as a comparison.

## Filling in what the scans don't have

76 characters isn't a typewriter keyboard. The catalogues never show `#`, `@`, `&` and most punctuation. Digitype can take
a clean picture of a character in place of scans, so the first version filled those from another digitization of the
same face, cut to the scanned letters' size and stroke.

*Update, December 2:* version 4 has 213 characters, enough for a US typewriter keyboard plus German and most accented
Latin letters. The scanned Average font is the standard: none of its glyphs were changed. The new characters are built
from its own parts wherever possible (its scanned accents and dots, its strokes at its stroke width). A handful of
symbols are redrawn from other digitizations and re-stroked to match. It's on my
[list of typefaces for type elements](/projects/type-elements/typefaces/#steile-zierschrift).

## Where this could go (maybe)

The method is simple: collect many impressions of the same shape, line them up well, average, trace. I think it could
work for more than this one face, though I haven't tested any of this yet.

- **Other typewriter faces.** The obvious next step. I suspect the input matters more than anything I change in the code:
  more clean scans, and more lines with capitals in them.
- **Showing where the average is weak.** A letter from 81 samples and a letter from one sample come out of the same
  process but aren't equally trustworthy. Maybe the font should come with a confidence map, so I know which glyphs to
  check by eye first.
- **Other repeated impressions.** Rubber stamps, letterpress and wood type, embossed lettering, old printed forms,
  anything where one shape was printed many times and every print is imperfect in its own way.
- **A smaller job for the seed.** It lost as a cleaner, but it might still be useful for *changing* a clean letter: a
  bolder or lighter weight, or one stroke width across the alphabet. That would only work if it learns to keep flat ends
  and sharp corners, and I'm not sure it's worth it.
- **Fewer samples.** How few clean impressions are enough? With 3 or more, Digitype can already throw out a bad one. I'd
  like to know where the curve flattens.

If you have clean scans of an old typewriter face and want to try it, Digitype runs in the browser:
[leonardchau.com/Digitype/app](https://leonardchau.com/Digitype/app/). More on the project page:
[Digitype](/projects/digitype/).

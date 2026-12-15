---
title: "Hobbing Selectric pulleys and hubs"
date: 2026-12-13 13:00:00 -0800
permalink: /blog/2026/hobbing-selectric-pulleys-and-hubs/
description: "Cutting pulley and hub teeth for a modern T5 belt in an IBM Selectric, by rolling a virtual belt around the part. Then scanning the old and new belts to see how close the real thing is to the book."
topic: "Typewriter Parts"
---

The IBM Selectric has a small toothed belt inside with a 3/16" pitch. I'm replacing that belt with a standard T5 belt, which has a 5 mm pitch. A different pitch needs different teeth, so I'm also making a new 8-tooth pulley and a new 29-tooth hub to match.

![The virtual hob cutting a pulley](/assets/img/2026/hobbing/hobbing.gif)

<!--more-->

## Letting the belt cut the teeth

<div class="r"><a href="/assets/img/2026/hobbing/rev-f-render.jpg"><img src="/assets/img/2026/hobbing/rev-f-render.jpg" width="220" alt="3D render of the Rev F pulley in brass"></a><br>Rev F, the current pulley. 3D render, not a photo.</div>

In a machine shop, a gear tooth can be cut by hobbing: the cutter and the blank turn together, and the tooth shape comes out of that motion. I did the same thing in OpenSCAD, with no metal involved.

The cutter is a straight rack shaped like the belt's teeth. The code rolls it around a round blank in small steps and subtracts it each time. What's left is a pulley tooth the belt can roll into and out of. I don't have to draw the curve, only describe the belt.

## From a thousand tiny cuts to a clean curve

The raw result is made of many short straight lines, which is a poor thing to hand to a machine shop. I used to trace over it by hand in Fusion. Now a script does it: it runs the hob at 256 steps per tooth, then fits one smooth curve to each side of the tooth. The fit is within 0.0015 mm on the pulley and 0.003 mm on the hub, and the pulley trace takes about seven seconds.

Those curves go into SolidCraft, where the rest of the part gets built around them. The small rounding on the tooth tips is added there too.

## The bumpy one

I printed an earlier pulley in carbon fiber PLA and rolled the belt on it. It felt a bit bumpy. The reason turned out to be simple: I had made the cutter exactly the size of the belt tooth, so there was no clearance at all. I made the grooves wider.

![Old groove and wider groove](/assets/img/2026/hobbing/groove.gif)

That raised a better question: wider by how much? To answer it I needed the real belt, not the book.

## Measuring the real belt

I stood the belt on its edge on an Epson V600 flatbed scanner, put a steel ruler next to it, and scanned it at 1600 dpi (one pixel is 0.016 mm). A script found the belt's edge, straightened the loop out, and measured 18 of its 58 teeth one by one. The ruler checks the scale: it came out within 0.1%.

{% include figure image_path="assets/img/2026/hobbing/t5-belt-straightened.jpg" alt="Two strips of the scanned T5 belt, straightened out" caption="The new belt after the script straightened the loop. The faint dashed line inside the belt is the cord." %}

Here is each tooth against the published T5 shape:

{% include figure image_path="assets/img/2026/hobbing/belt-vs-standard-per-tooth.png" alt="Four small charts: tooth height, tip width, base width and flank angle of 18 teeth against the T5 standard" caption="Every one of the 18 teeth is shorter than the standard. The tip width is right on. The standard base width is worked out from the tip width and the 40° angle." %}

| | T5 standard | My belt (median of 18) | Range |
|---|---|---|---|
| Tooth height | 1.20 mm | 1.17 mm | 1.15 to 1.20 |
| Tooth tip width | 1.80 mm | 1.81 mm | 1.71 to 1.84 |
| Tooth base width | 2.67 mm | 2.58 mm | 2.47 to 2.63 |
| Flank angle | 40° | 37° | 35 to 42 |
| Cord line, outside the tooth root | about 0.43 mm | about 0.44 mm | |

So the real teeth are a little shorter and a little slimmer at the base than the book says. That's good news for clearance: a groove sized for the textbook tooth already has a bit of room around this one.

## The original IBM parts

While the scanner was out I scanned the original belt and pulley too, just to see what IBM did. The belt is old, cracked, and its tooth tips are frayed, so take the belt numbers within about 0.05 mm.

{% include figure image_path="assets/img/2026/hobbing/ibm-belt-scan.jpg" alt="Scan of the original IBM Selectric belt lying flat" caption="The original belt, 58 teeth." %}

| IBM belt | Should be (3/16" pitch) | Measured |
|---|---|---|
| Pitch | 4.763 mm | 4.745 mm |
| Length of 58 teeth | 276.2 mm | 275.2 mm |
| Tooth height | | 1.30 mm |
| Tooth tip width | | 1.69 mm |
| Flank angle | | 33° |
| Total thickness | | 2.38 mm |

The pitch comes out 0.4% short, about a millimetre over the whole belt. Either the old belt has shrunk a little or the measurement is a hair off; I can't tell which from a scan. Its teeth are taller and narrower than a T5 tooth, with steeper sides:

{% include figure image_path="assets/img/2026/hobbing/belt-teeth-compared.png" alt="Three tooth outlines overlaid: IBM belt, my T5 belt and the T5 standard" caption="All three tooth shapes on top of each other. The IBM tooth is the tallest. Its flat top is partly the frayed rubber." %}

<div class="r"><a href="/assets/img/2026/hobbing/ibm-pulley-scan.jpg"><img src="/assets/img/2026/hobbing/ibm-pulley-scan.jpg" width="220" alt="Scan of the original IBM pulley standing on end, showing its 8 teeth"></a><br>The IBM pulley, tooth end down on the scanner glass.</div>

I scanned the pulley standing on end at 3200 dpi.

Here is each belt in its own pulley, at the same scale:

{% include figure image_path="assets/img/2026/hobbing/ibm-vs-rev-f-groove.png" alt="Two cross sections: IBM belt in the IBM pulley, and my belt in the Rev F pulley" caption="Left from the scans, right from the CAD model and the scanned belt. IBM's groove hugs the tooth, and its wall over the bore is only 0.36 mm." %}

Two things stood out. IBM's belt tooth is as tall as the groove is deep (1.30 mm in a 1.26 mm groove), so it touches the bottom. And there's only about 0.12 mm of space on each side of the tooth. That's tighter than I expected.

## How loose is right?

I check every pulley design two ways against the scanned belt. First, with the tooth sitting still in the middle of the groove: how much room is on each side? Second, with the tooth rolling in and out as the belt wraps around: how far can it shift before it hits? The second check treats the tooth as solid, so it's strict. Even IBM's own belt and pulley rub in it. Real rubber gives a little.

For a reference I drew a catalog T5 pulley from Misumi's published groove dimensions, a 10-tooth one, the closest catalog size to my 8 teeth. Then I put my belt through the same two checks.

{% include figure image_path="assets/img/2026/hobbing/fit-by-revision.png" alt="Bar chart of play each side for the IBM original, Revs C to F and a catalog 10-tooth T5 pulley" caption="All of these use the scanned belts. Rev C is the bumpy print. Rev E went too far, looser than a catalog pulley. Rev F brings it back close to catalog." %}

Rev E was meant to be the final one. Next to the catalog pulley it was clearly too loose, so I never had it made. Rev F narrows the grooves from 2.2 to 2.0 mm and rounds the tooth tips a little more. It ends up a few hundredths of a millimetre looser than catalog, which I'm fine with.

| Rev | What changed | Groove width / depth |
|---|---|---|
| A | First model, in Fusion | 1.8 / 1.2 mm |
| B | Rebuilt in SolidCraft | 1.8 / 1.2 mm |
| C | Lengths taken from the original pulley | 1.8 / 1.2 mm |
| D | Wider grooves after the bumpy print | 2.2 / 1.2 mm |
| E | Deeper grooves and rounder corners, for machining | 2.2 / 1.3 mm |
| **F** | **Grooves narrowed to catalog fit, rounder tooth tips** | **2.0 / 1.3 mm** |

## Where it stands

**Pulley:** Rev F is meant to be machined in brass. Its grooves are 1.3 mm deep, so the belt tooth can't bottom out even if the part comes out 0.05 mm off. The inside corners are round enough for a 1.2 mm end mill. The wall over the bore is 0.59 mm, where IBM's is 0.36. **Rev F has not been made or tested.** All the fit numbers above are calculated, not felt.

**Hub:** the 29-tooth hub is designed, along with the jigs and drivers that press it on and off. My earlier printed hubs slid on by hand, which is too loose, so I made the bore smaller. **The new bore has not been printed or tested yet.**

Next: get the parts made, roll the belt on the brass pulley, and press on a hub.

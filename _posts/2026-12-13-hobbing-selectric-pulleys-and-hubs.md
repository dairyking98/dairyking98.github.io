---
title: "Hobbing Selectric pulleys and hubs"
date: 2026-12-13 13:00:00 -0800
permalink: /blog/2026/hobbing-selectric-pulleys-and-hubs/
description: "Cutting pulley and hub teeth for a modern T5 belt in an IBM Selectric, by rolling a virtual belt around the part."
topic: "Typewriter Parts"
---

The IBM Selectric has a small toothed belt inside with a 3/16" pitch. I'm replacing that belt with a standard T5 belt, which has a 5 mm pitch. A different pitch needs different teeth, so I'm also making a new 8-tooth pulley and a new 29-tooth hub to match.

## Letting the belt cut the teeth

In a machine shop, a gear tooth can be cut by hobbing: the cutter and the blank turn together, and the tooth shape comes out of that motion. I did the same thing in OpenSCAD, with no metal involved.

The cutter is a straight rack shaped like the belt's teeth. The code rolls it around a round blank in small steps and subtracts it each time. What's left is a pulley tooth the belt can roll into and out of. I don't have to draw the curve, only describe the belt.

![The virtual hob cutting a pulley](/assets/img/2026/hobbing/hobbing.gif)

<!--more-->

## From a thousand tiny cuts to a clean curve

The raw result is made of many short straight lines, which is a poor thing to hand to a machine shop. I used to trace over it by hand in Fusion. Now a script does it: it runs the hob at 256 steps per tooth, then fits one smooth curve to each side of the tooth. The fit is within 0.0015 mm on the pulley and 0.003 mm on the hub, and the pulley trace takes about seven seconds.

Those curves go into SolidCraft, where the rest of the part gets built around them. The small rounding on the tooth tips is added there too.

## The bumpy one

I printed an earlier pulley in carbon fiber PLA and rolled the belt on it. It felt a bit bumpy. The reason turned out to be simple: I had made the cutter exactly the size of the belt tooth, so there was no clearance at all. I made the grooves wider.

![Old groove and wider groove](/assets/img/2026/hobbing/groove.gif)

## Measuring the real belt

Up to then I was trusting the textbook T5 shape. So I stood the belt on its edge on an Epson V600 flatbed scanner, put a steel ruler next to it, and scanned it at 1600 dpi. A script straightened out the loop and measured 18 of its 58 teeth.

| | T5 standard | My belt |
|---|---|---|
| Tooth height | 1.20 mm | about 1.16 mm |
| Tooth tip width | 1.80 mm | 1.80 mm |
| Tooth angle | 40° | about 37° |

The real teeth are slightly slimmer than the book says. The scan also shows the line where the cord runs inside the belt, which is what sets the true pitch diameter.

![My belt against the T5 standard](/assets/img/2026/hobbing/tooth.gif)

## Where it stands

**Pulley:** the current design, Rev F, is meant to be machined in brass. Its grooves are 1.3 mm deep, and the inside corners are round enough for a 1.2 mm end mill. By calculation the belt fits about as loosely as it would on a catalog T5 pulley. **Rev F has not been made or tested.** The bumpy print was an older version.

**Hub:** the 29-tooth hub is designed, along with the jigs and drivers that press it on and off. My earlier printed hubs slid on by hand, which is too loose, so I made the bore smaller. **The new bore has not been printed or tested yet.**

I also scanned the original belt and pulley. IBM's fit is snugger than mine: about 0.12 mm of space on each side of a belt tooth, against about 0.27 mm in my design. Its wall between the grooves and the bore is only about 0.36 mm thick.

Next: get the parts made, roll the belt on the brass pulley, and press on a hub.

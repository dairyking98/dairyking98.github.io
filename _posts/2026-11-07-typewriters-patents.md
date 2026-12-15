---
title: "10,518 typewriter patents, read and sorted"
subtitle: How the Typewriters & Patents library was gathered, read, linked and organized
date: 2026-11-07 12:00:00 -0800
permalink: /blog/2026/typewriters-patents/
description: "How Typewriters & Patents was made: 10,518 typewriter patents from the US, Germany and Japan and 1,074 machines from Dingwerth's Lexikon, read by an AI, linked to machines, inventors, companies and mechanisms, and organized into timelines, guides, countries and a searchable library."
tags: typewriters patents history ocr japanese german mkdocs open-source
categories: Projects
topic: "Typewriters"
lead:
  image: "/typewriters-patents/assets/social-card.png"
  caption: "Typewriters & Patents: the typewriter's history through its patents and the machines they became"
---

When I want to know how an old typewriter mechanism works, the answer is usually in a patent. The trouble is finding the right one: there are thousands, spread over three patent offices, mostly as scanned paper, in three languages. So over two weeks in October and November I gathered every typewriter patent I could find, had each one read, and tied them all to the machines they became. The result is [Typewriters & Patents](/typewriters-patents/), free to search and browse.

<!--more-->

<div class="notice--success">
  <strong><a href="/typewriters-patents/">leonardchau.com/typewriters-patents</a></strong>: 10,518 patents, 1,074 machines, one page each, with a search box at the top.
</div>

I did this with Claude, an AI assistant. It did the reading, the sorting and the page building, in batches over many sessions. I chose the sources, decided how things should be organized, and checked what came out. This post is about what went into it and how it fits together.

## Gathering the patents

Each country needed its own route.

- **United States, 1829 to 1951: 6,269 patents.** I started from the [Typewriter Database's list of US typewriter patents](https://typewriterdatabase.com/patentbase.php), which comes from Dirk Schumann's "Patentbase" DVD: from William Burt's Typographer of 1829 onward, each with its inventor, assignee and a category. The text, the drawings and the patent classes came from Google Patents. The text there is OCR of 19th-century print, so some of it is rough.
- **Germany, 1877 to 1950: 3,932 patents.** Google Patents alone missed many: a first list by patent class gave 2,670, because old German patents often have no priority date to search by. DEPATISnet, the German patent office's own database, gave a list of 3,284 with their German titles and applicants. Following the "similar documents" links from those patents turned up 304 more, mostly from the 1880s and 1890s. Old patents without a listed date get one estimated from the patent number, and untitled ones a title derived from the text (marked with a ~). The text is Google's English translation, and every page links the original scan.
- **Japan, 1888 to 1949: 317 patents and utility models.** This was the hard one. Google Patents doesn't have them at all. J-PlatPat, the Japan Patent Office's database, has the scans but almost no data about them, and its downloads sit behind a CAPTCHA. A search of the typewriter class found 566 documents, and I downloaded all 566 by hand, in batches of about 20 over two days.

## Reading them

10,518 patents is too many to read yourself, so each one got a reading card: what problem it took on, how it solves it, how the mechanism works, which features it shows and which parts it names.

Not every patent deserves the same effort, so they were sorted first. Of the 7,892 patents still unread at that point, 4,635 were about the core of a typewriter, 1,650 about one part, 1,410 related (adding machines, telegraph printers, ribbons), and 198 off topic. The important ones were read in full, the rest from their opening pages. On the site today:

| Read | Patents |
|---|---|
| In full | 1,333 |
| The opening pages | 2,546 |
| A short summary from the opening | 6,627 |

Every patent page says which kind of reading it has, and when the OCR was poor.

The Japanese patents had no usable text, so they were read twice, two different ways. One route ran ordinary Japanese OCR (NDLOCR-Lite, from the National Diet Library) on the page images. The other had the AI transcribe each page as printed and translate it. A small program then lined the two up and listed every place they disagreed. Across the readings they agreed on about 92% of the text (the median), and the disagreements pointed straight at misprints and misreadings worth a second look. Reading them also showed that 61 had been filed under the wrong class at the patent office. Those got corrected, with a note.

A few things I didn't know before:

- [Kyōta Sugimoto's 1914 patent](/typewriters-patents/patents/JP27877/), the founding Japanese-language typewriter, and the patents of addition that followed it.
- [Yasujirō Sakai's 1911 typewriter](/typewriters-patents/patents/JP22193/) with a type cylinder of about 4,000 characters, three years before Sugimoto.
- [A Korean Hangul typewriter](/typewriters-patents/patents/JP33896/) filed in Japan by Underwood, with keys that type a syllable without spacing.
- Japanese filings of familiar Western machines: the Corona, Roebuck's Woodstock design, Pickett's ribbonless machine. Those are linked to the same invention in the US or Germany.

## The machines

The machines come from Leonhard Dingwerth's *Kleines Lexikon historischer Schreibmaschinen* (1997), from the scan Otto Koponen put on the Internet Archive. Parsing its OCR gave 896 machines with their year, maker, country, how they print, how they ink, the shift, the number of characters, sales, price and rarity, translated into English.

The OCR had missed many of the machine names, which in the Lexikon sit in boxes. 626 of them were read off the scans and checked by eye. Machines the Lexikon doesn't have came from collectors: everything on antiquetypewriters.com and the Typewriter Database's brands before 1951 was checked against the list, which added machines like the Hamilton Automatic and models like the Underwood 1 and Oliver 2. That makes 1,074 machines from 18 countries.

Notes from Dingwerth's twelve volumes on German typewriter factories (units built, prices, features) went onto the machine pages in my own words. 465 machine pages link out to what collectors and museums say about them, sites found through Richard Polt's typewriter links.

## Tying it together

A pile of patents and a pile of machines isn't a library yet. The work that made it useful was linking them:

- **Patents to machines.** A patent is linked to a machine when the inventor is the machine's designer, when the assignee is its maker, and when the mechanism fits. Each link says how sure it is: 138 confirmed, 1,152 high, 948 medium and 3,700 low, about 5,900 links on 1,644 patents. Low means the evidence is a surname and a year, so treat it as a lead.
- **Inventors and companies.** 3,425 people and 997 companies, each with a page. Names were the messiest part: joint inventors listed as one person, companies in the inventor field, and spellings like Mc Cool, Malling Hansen and Heß. Fixing those found about 2,300 more patent–machine links in one go.
- **Mechanisms.** 99 features in 10 subsystems, from selecting a character to the frame: a pointer over a chart, a pawl-and-rack escapement, a backspace key, a type basket shift. Every patent is tagged with the features it shows, so each feature has a page listing when it first appeared and where.
- **Families.** Patents are grouped by how similar they are, and the same invention filed in several countries is linked across them.
- **Drawings.** 16,516 drawing sheets for the US patents, linked from Google Patents and shown in a viewer that zooms, pans and rotates. Hover over a patent number to see its first sheet.

![A drawing sheet from C. Latham Sholes's 1878 patent US207559](https://patentimages.storage.googleapis.com/7a/ce/72/3e3fde0e86f61d/US207559-drawings-page-3.png){: width="480"}
*Sholes's 1878 patent [US207559](/typewriters-patents/patents/US207559/): the carriage, bell and ribbon feed of the early Sholes machines.*

## How the site is organized

Two kinds of page hold the facts: one for every patent and one for every machine. Everything else is a way into them.

- **Timelines:** the American typewriter landmark by landmark (Sholes & Glidden to the IBM Executive, with sources for every entry), a master timeline of index, type-element and typebar machines side by side, when each feature arrived and became standard, and an interactive timeline browser with every machine as a dot by year, country or kind.
- **Guides:** written introductions to each kind of machine: typebar, type element and index. Index typewriters get the most depth, with a guide to how they work and one to the German ones.
- **Countries:** one page per country with the same analysis for each (patents by decade and kind, what they worked on, features first seen there, inventors, companies, machines made there), so they compare directly.
- **Machines & mechanisms:** the analysis across all countries: the index machines, every mechanism feature by subsystem, the inventors.
- **Browse:** every page by kind: machines, patents, people, companies, families, features, tags.
- **Search:** the box at the top finds any machine, patent number, inventor or page.

Every number is counted from the same patents and readings, so a figure on one page agrees with the others. When another country's patents come in, they join all of it at once.

## What to trust

The summaries and links were made by machine, from OCR and translations. They are good for finding the right patent, not for quoting it. Check the patent and its drawings before relying on a detail. Patents are public domain; the Lexikon's text is not reproduced, only its facts, with a page reference to the scan. Every source is listed on the [Sources and credits](/typewriters-patents/about/sources/) page.

The whole library is also a [GitHub repository](https://github.com/dairyking98/typewriters-patents) of Markdown pages. You can clone it and open it as an Obsidian vault for backlinks and the graph view.

## What's next

England, France, Italy and Switzerland have 135 machines in the library but none of their patents yet. Those are next. If you find a wrong link, a missing machine or a patent that belongs to something, [open an issue](https://github.com/dairyking98/typewriters-patents/issues) or [get in touch](/contact/).

---
layout: single
title: "My typewriters"
permalink: /collections/typewriters/
description: The old typewriters in my collection, with years, serial numbers and typefaces.
---

There are {{ site.data.typewriters | size }} of them. Click on one for its page. Click on a column name to sort. Where something is blank, I haven't written it down yet.

{% include collection-table.html
   items=site.data.machines_sorted
   link_url_column="model"
   empty=" "
   columns="manufacturer:Maker,model:Model,year:Year,serial_number:Serial no.,typeface:Typeface" %}

I also have some [other old machines](/collections/machines/): adding machines, sewing machines, fans and cameras.

---
id: kmplot
name: "KmPlot function plot (FKT)"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["fkt"]
mime_types: []
platforms: ["Linux"]
developers: ["KDE"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# KmPlot function plot (FKT)

Graphs of mathematical functions made with KmPlot, the function plotter of KDE. The file keeps the formulas and the looks, not a picture.

## How to recognise it

XML with the root element `kmpdoc`.

## Versions and variants

- The attribute `version` is `4` in the source code that was read. Files with 1 to 3 are older, and files without it count as version 0.

## What opens it

| Program | What it does |
|---|---|
| KmPlot | the original program, open source |

## Documentation

- [kmplotio.cpp](https://github.com/KDE/kmplot/blob/ff5d09121e0fb4f80bf577724748c05fa79e0696/kmplot/kmplotio.cpp): the code that reads and writes the file
- [KmPlot](https://github.com/KDE/kmplot/blob/ff5d09121e0fb4f80bf577724748c05fa79e0696/README.md)

## Samples

None recorded yet.

## Original software

- [KmPlot 0.3](https://archive.org/details/tucows_31897_kmplot), April 2001, source code
- [Page of KmPlot at KDE](https://apps.kde.org/kmplot/): the present version

None of them was opened for this page.

## Related formats

None known.

## Technical specification

- Elements: `axes`, `grid`, `scale`, `function`, `fonts`, `constant`, `differential`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [kmplotio.cpp](https://github.com/KDE/kmplot/blob/ff5d09121e0fb4f80bf577724748c05fa79e0696/kmplot/kmplotio.cpp)
- [KmPlot](https://github.com/KDE/kmplot/blob/ff5d09121e0fb4f80bf577724748c05fa79e0696/README.md)

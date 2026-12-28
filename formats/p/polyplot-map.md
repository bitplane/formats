---
id: polyplot-map
name: "PolyPlot map files"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["kar", "lay", "seg", "sym", "txd", "dia"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2003"
date_basis: "sourced limit: [the download page](https://web.archive.org/web/20040819182748/http://www.polyplot.de:80/Download-Center/download-center.html), dated 9 October 2003, offers PolyPlot 5.3"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "developer", "samples", "specification"]
---

# PolyPlot map files

The files that make up a map in PolyPlot, a German program that draws maps from figures.

## How to recognise it

Each kind has its name near the start, followed by the byte `1A` (TrID, for example [K](https://mark0.net/soft-trid-deflist-k.html) and [S](https://mark0.net/soft-trid-deflist-s.html)):

| Ending | Bytes before the name | Name | Files behind the definition |
|---|---|---|---|
| `.kar`, map | `16 08` | `Polyplot Kartendatei` | 17 |
| `.lay`, layer | `19 08` | `Polyplot 3.0 Layerdatei` | 17 |
| `.seg`, segments | any byte, then `00 1D 08 08 08` | `Polyplot 3.0 Segmentdatei` | 16 |
| `.sym`, symbol | any byte, then `00 13 08 08 08` | `Polyplot Symbol` | 17 |
| `.txd`, text | any byte, then `00 20 08 08 08` | `Polyplot Textdefintionsdatei` | 10 |
| `.dia`, diagram | `2C 00 24 08 08 08` | `Polyplot Diagrammdefintionsdatei` | 4 |

The spelling `defintion` is the program's own.

## Versions and variants

Some names have `3.0` in them; the program itself had reached 5.5 by 2017.

## What opens it

| Program | What it does |
|---|---|
| PolyPlot (Windows, closed) | the program itself |

## Documentation

- [PolyPlot, copy of 2017](https://web.archive.org/web/20170626004204/http://polyplot.de/) (in German)
- [Download page of 2003](https://web.archive.org/web/20040819182748/http://www.polyplot.de:80/Download-Center/download-center.html) (in German): demo, tutorial, help and sets of symbols

## Samples

- [Sets of line, symbol and hatching types](https://web.archive.org/web/20051018144439/http://www.polyplot.de:80/Download-Center/alle_Typen.zip), kept by the web archive in 2005, not unpacked

## Original software

- [Polyplot.zip](https://web.archive.org/web/20051018145754/http://www.polyplot.de:80/Download-Center/Polyplot.zip), 1.7 MB, the program file for updating version 5.2 or later, kept in 2005
- [Help](https://web.archive.org/web/20051018143623/http://www.polyplot.de:80/Download-Center/Polyhelp.zip) and [tutorial](https://web.archive.org/web/20051018145620/http://www.polyplot.de:80/Download-Center/Tutorial.zip) of the same date
- The full demo of version 5, which could not save, was not found

## Related formats

- [PolyPlot font](../p/polyplot-font.md): the program's fonts

## Technical specification

Not described.

## Open questions and notes

None recorded yet.

## Sources

- [PolyPlot, copy of 2017](https://web.archive.org/web/20170626004204/http://polyplot.de/)
- [Download page of 2003](https://web.archive.org/web/20040819182748/http://www.polyplot.de:80/Download-Center/download-center.html)

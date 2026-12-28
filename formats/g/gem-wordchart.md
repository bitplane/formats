---
id: gem-wordchart
name: "GEM WordChart chart"
also_known_as: ["WCH"]
kinds: ["vector"]
extensions: ["wch"]
mime_types: []
platforms: ["DOS"]
developers: ["Digital Research"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# GEM WordChart chart

Text slides of GEM WordChart, a small program by Digital Research for its GEM desktop: boxes of text in different fonts, inside a ready-made border.

## How to recognise it

The file starts with these 16 bytes, by TrID's list (hexadecimal): 03 00 06 00 0C 00 15 00 89 01 91 01 A7 02 A7 0A

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GEM WordChart (DOS with GEM, closed) | the program itself |

Every chart is also saved as a GEM metafile, which [other programs](../g/gem-vdi-metafile.md) can read.

## Documentation

The file itself isn't described anywhere that was found.

- [GEM WordChart](https://archive.org/details/bitsavers_digitalResChartAug87_2456470), the manual of August 1987: which files the program writes
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wch-gem.trid.xml), from 11 files
- [WinWorld](https://winworldpc.com/product/gem-wordchart): what the program is
- [Introducing the GEM publication and presentation graphics team](https://archive.org/details/introducing-the-gem-publication-and-presentation-graphics-team-1987), a leaflet of 1987 by the maker

## Samples

None recorded yet.

## Original software

- [GEM WordChart 1.0](https://winworldpc.com/product/gem-wordchart) (1986) at WinWorld

It was not opened for this page. The manual names three examples in the folder `WCHARTS`: `PROMO.WCH`, `TUTOR1.WCH` and `SLIDESHO.WCH`.

## Related formats

- [GEM VDI Metafile](../g/gem-vdi-metafile.md): the second file of each chart, and the borders

## Technical specification

Saving writes two files, by the manual: the `.WCH` that WordChart opens again, and a `.GEM` metafile for the other GEM programs. The borders around a chart are `.GEM` files too. A new chart is called `UNTITLED.WCH`.

Inside the `.WCH` only the first 16 bytes are known. As 16-bit numbers with the low byte first they are 3, 6, 12, 21, 393, 401, 679 and 2,727. They only get bigger, so they may be offsets.

## Open questions and notes

None recorded yet.

## Sources

- Date: [WinWorld](https://winworldpc.com/product/gem-wordchart), which has two copies dated 19 February and 22 April 1986
- [GEM WordChart](https://archive.org/details/bitsavers_digitalResChartAug87_2456470)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wch-gem.trid.xml)
- [Introducing the GEM publication and presentation graphics team](https://archive.org/details/introducing-the-gem-publication-and-presentation-graphics-team-1987)

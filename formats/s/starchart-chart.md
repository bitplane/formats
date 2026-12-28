---
id: starchart-chart
name: "StarOffice chart"
also_known_as: ["SDS", "StarChart"]
kinds: ["vector"]
extensions: ["sds"]
mime_types: []
platforms: ["Windows", "Linux", "Solaris"]
developers: ["Star Division", "Sun Microsystems"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# StarOffice chart

Charts of StarOffice, the German office suite that OpenOffice and LibreOffice come from.

## How to recognise it

The file is an OLE compound file (D0 CF 11 E0 A1 B1 1A E1). In it stands the name `StarDrawDocument`, by TrID's list. A StarDraw drawing has that name too, so only the ending tells them apart.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| StarOffice (closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sds.trid.xml), from 4 files
- [WinWorld](https://winworldpc.com/product/staroffice): the history of the program

## Samples

None recorded yet.

## Original software

- [StarOffice 5.2](https://archive.org/details/staroffice52) (2000) at the Internet Archive
- [Star Division Business Pack](https://winworldpc.com/product/staroffice) (1995, German) at WinWorld. This older collection has StarBase, StarCalc and StarWriter 2

None of them was opened for this page. The list of contents of the disc of 4.0 shows no chart.
- [StarOffice 3.1 for OpenLinux](https://archive.org/details/starofficev31_openlinux_700star001) (1997), the version for Linux
- [StarOffice 4.0](https://archive.org/details/staroffice-4-0-oem-sp2-star-division-1998) (1998, German)
- [StarOffice 6](https://archive.org/details/so6-windows-en) (2002) for Windows

## Related formats

- [SDA (StarOffice)](../s/sda-staroffice.md): drawings of the same suite
- [StarOffice Gallery](../s/staroffice-gallery.md): its clip art

## Technical specification

The chart is stored like a drawing. TrID's list shows the stream names `StarDrawDocument` and `SfxStyleSheets`, and German names of drawing layers and styles, such as `STANDARD~LT~GLIEDERUNG 1` and `HINTERGRUNDOBJEKTE`. That is what [StarDraw](../s/sda-staroffice.md) files have. How the numbers of the chart are stored isn't known.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sds.trid.xml)
- [WinWorld](https://winworldpc.com/product/staroffice)

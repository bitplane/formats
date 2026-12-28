---
id: kyplot
name: "KyPlot document"
also_known_as: []
kinds: ["document, catalogue or container", "vector"]
extensions: ["kyp", "fun"]
mime_types: []
platforms: ["Windows"]
developers: ["KyensLab"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# KyPlot document

Documents of KyPlot, a Windows program for calculating with tables of data and drawing graphs from them. Version 6 also draws maps, pie charts, and graphs on a sphere or a cylinder.

## How to recognise it

By TrID's list:

| File | How it starts | Made from |
|---|---|---|
| document, `.kyp` | `09 00`, then `05 00` at offset 3 and two zero bytes at 7, all in hexadecimal; the text `PAGE` occurs | 235 files |
| formulas, `.fun` | the text `[KyPlot Function Formula File]` | 62 files |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| KyPlot 6.0 (Windows, closed) | the program itself; it exports WMF, EMF, BMP, JPEG, TIFF, PNG, PSD and EPS |

## Documentation

No description was found.

- [TrID's definition of the document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kyp-kyplot.trid.xml), from 235 files
- [TrID's definition of the formulas](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fun-kyplot.trid.xml), from 62 files
- [KyPlot](https://www.kyenslab.com/en-us/kyplot/) at the maker's site
- [About KyPlot 6.0](https://www.kyenslab.com/en-us/about-kyplot-6/), the maker's list of what it can do

## Samples

No sample with an address of its own was found. By [the maker](https://www.kyenslab.com/en-us/about-kyplot-6/) sample files come with the program, among them `SpherG`, `Map3DG`, `PieG`, `ScatterBarG`, `MapG`, `MapWorld` and `CylindG`.

## Original software

- [KyPlot 6.0](https://www.kyenslab.com/en-us/) at the maker's site

It was not opened for this page.

## Related formats

- [Statistica graph](../s/statistica-graph.md): graphs of another program for statistics

## Technical specification

The layout of `.kyp` isn't known. The formula files are plain text, with entries such as `NoteLength`, `nParams`, `Parameters`, `Equations` and `Options`.

## Open questions and notes

- KyPlot 6.0 came out on 4 February 2020 by the maker's site. How old the format is wasn't found.

## Sources

- Date: no source
- [TrID's definition of the document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kyp-kyplot.trid.xml)
- [TrID's definition of the formulas](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fun-kyplot.trid.xml)
- [KyPlot](https://www.kyenslab.com/en-us/kyplot/)
- [About KyPlot 6.0](https://www.kyenslab.com/en-us/about-kyplot-6/)

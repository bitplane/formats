---
id: dgn-microstation-intergraph
name: "DGN (MicroStation / Intergraph)"
also_known_as: []
kinds: ["vector"]
extensions: ["dgn", "cel", "dgnlib"]
mime_types: []
platforms: []
developers: ["Intergraph", "Bentley Systems"]
first_released: "<=1985"
date_basis: "estimate, with a sourced limit of <=1985"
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

# DGN (MicroStation / Intergraph)

DGN ("design") is the drawing file of Intergraph's IGDS and Bentley's MicroStation CAD programs. Two quite different formats share the name: the older one Intergraph published as ISFF, now called V7, and the V8 format Bentley brought out in 2000. It is used for buildings, roads, plants and maps.

## How to recognise it

Extension `.dgn`; also `.cel` for cell libraries and `.dgnlib` for V8 libraries. From TrID:

- V7: starts with `08 09 FE 02`, or `C8 09 FE 02` in one variant; cell libraries start with `08 05 17 00`
- V8: a Microsoft compound file, starting with `D0 CF 11 E0 A1 B1 1A E1`

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| V7 (ISFF) | specification published in the late 1980s | drawing as a chain of numbered binary elements | [Wikipedia: DGN](https://en.wikipedia.org/wiki/DGN) |
| V8 | 2000 | new inner structure in a compound file, holding several models | [Wikipedia: DGN](https://en.wikipedia.org/wiki/DGN), TrID |

## What opens it

| Program | What it does |
|---|---|
| Bentley MicroStation | original program: reads and writes |
| DGNLib (C++, MIT/X licence) | V7: most 2D and 3D elements and colour tables; reads, with basic writing; no V8 |
| GDAL vector driver DGN | V7, built on DGNLib |
| GDAL vector driver DGNv8 | V8, reads and writes; needs the Open Design Alliance's closed library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ISFF/DGN file format](http://dgnlib.maptools.org/dgn.html), tidied and extended by Frank Warmerdam; also the [original text](http://dgnlib.maptools.org/isff.txt)
- [MicroStation 95 ISFF description](http://dgnlib.maptools.org/dl/ref18.pdf) (PDF)
- [Wikipedia: DGN](https://en.wikipedia.org/wiki/DGN)

## Samples

- [DiscMaster](https://discmaster.textfiles.com/search?format=bentleyMicroStationCAD): the search gives 200 files, though only 46 of them have the extension `.dgn`; the oldest is from 1989

## Original software

- MicroStation, Bentley Systems, commercial

## Related formats

None recorded yet.

## Technical specification

V7 is a sequence of binary elements of varying length. The first three hold the file's settings and drawing begins with the fourth. Each element has a type number: 3 for a line, 4 for a line string, 6 for a shape, 15 for an ellipse, 16 for an arc, 17 for text, 2 for a cell, 21 to 28 for B-splines, 87 and 88 for raster pictures. The layout of each is given in the ISFF document.

The limits of V7, from the same document:

| What | Limit |
|---|---|
| Coordinates | 32-bit whole numbers, in 2D or 3D; the file's settings say how many make a real unit |
| Levels | 64, numbered 0 to 63 |
| Colours | a table of 256 |
| Length of an element | 768 words of 16 bits |
| Points in a line string or shape | 101; longer ones are chained together |
| Points in a curve | 97, plus two extra ones at each end that set its direction |
| Poles of a B-spline | 101 |

Cells, its name for symbols, can hold other cells, and libraries of them are files of their own. A drawing can also show other drawings as reference files. The strokes of letters are not in the file.

V8 has no public layout that was found.

## Open questions and notes

The start year was not found. MicroStation 1.0 could already read DGN files in 1985 (Wikipedia), so the format is at least that old; Intergraph's IGDS used it before that.

## Sources

- Date: <https://en.wikipedia.org/wiki/MicroStation>
- <https://gdal.org/en/stable/drivers/vector/dgn.html>
- [DGNLib](http://dgnlib.maptools.org/)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Bentley MicroStation CAD drawing)
- [GDAL: DGNv8](https://gdal.org/en/stable/drivers/vector/dgnv8.html)

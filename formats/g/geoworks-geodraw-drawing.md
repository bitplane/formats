---
id: geoworks-geodraw-drawing
name: "GeoWorks GeoDraw drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["000"]
mime_types: []
platforms: ["PC/GEOS"]
developers: ["GeoWorks"]
first_released: "1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["geoWorksGeoDrawDrawing"]
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# GeoWorks GeoDraw drawing

The drawing format of GeoDraw, a program that came with GeoWorks Ensemble. That was a graphical system for DOS, also called PC/GEOS.

## How to recognise it

Extension `.000`, as for all GEOS files. Files begin with `C7 45 C1 53`, with `DDAT` at offset 56 (TrID, from 8 files).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GeoDraw (original program, open source, Apache-2.0) | decodes the picture: the program that makes the files, published with PC/GEOS; it runs only inside PC/GEOS and no standalone converter exists |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PC/GEOS: GeoDraw source code](https://github.com/bluewaysw/pcgeos/tree/master/Appl/GeoDraw)
- [PC/GEOS: `grobj.def`](https://github.com/bluewaysw/pcgeos/blob/master/Include/grobj.def): the drawing objects

## Samples

None recorded yet.

## Original software

- [PC/GEOS](https://github.com/bluewaysw/pcgeos), source code; writes the format

## Related formats

- [GeoWorks GEOS background](../g/geoworks-geos-background.md)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://github.com/bluewaysw/pcgeos/blob/master/Appl/GeoDraw/Document/documentDocument.asm>
- <https://github.com/bluewaysw/pcgeos/blob/master/Include/grobj.def>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (GeoWorks GeoDraw drawing)
- <https://github.com/bluewaysw/pcgeos>

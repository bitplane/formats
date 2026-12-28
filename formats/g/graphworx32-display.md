---
id: graphworx32-display
name: "GraphWorX32 display (GDF, TDF)"
also_known_as: []
kinds: ["vector"]
extensions: ["gdf", "tdf", "sdf"]
mime_types: []
platforms: ["Windows"]
developers: ["ICONICS"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "software that opens it", "original software"]
---

# GraphWorX32 display (GDF, TDF)

A picture of a plant or machine for a control room. Its parts move or change colour with measured values. GraphWorX32 is the drawing program of the GENESIS32 series.

## How to recognise it

The file is an OLE compound file with a stream called `Contents`.

## Versions and variants

- `.gdf`: display
- `.tdf`: template
- `.sdf`: symbol

## What opens it

| Program | What it does |
|---|---|
| [graphworx32-gdf-parser](https://github.com/fcastel2002/graphworx32-gdf-parser/tree/ab0fcab69f7e562a4470b2ef2a91306b9b9809c0) (Python, open, MIT) | takes out names, layers, moving objects and sources of data; it does not show the picture |

## Documentation

- [GraphWorX32 manual](http://larraioz.com/_lib/pdf/Iconics/GraphWorX32.pdf): the three kinds of files
- [graphworx32-gdf-parser](https://github.com/fcastel2002/graphworx32-gdf-parser/tree/ab0fcab69f7e562a4470b2ef2a91306b9b9809c0): how the file is built

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Mink GDF picture](../m/mink-gdf.md): another `.gdf`
- [Geographic Data Files (GDF)](../g/geographic-data-files.md): another `.gdf`

## Technical specification

The stream `Contents` was written with the archive functions of Microsoft's MFC library, one object after the other.

## Open questions and notes

- The list from which this name came gives the ending `.gdc`. The manual does not have it.

## Sources

- Date: no source
- [GraphWorX32 manual](http://larraioz.com/_lib/pdf/Iconics/GraphWorX32.pdf)
- [graphworx32-gdf-parser](https://github.com/fcastel2002/graphworx32-gdf-parser/tree/ab0fcab69f7e562a4470b2ef2a91306b9b9809c0)

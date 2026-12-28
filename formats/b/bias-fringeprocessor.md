---
id: bias-fringeprocessor
name: "BIAS FringeProcessor"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["msk", "img", "raw", "flt"]
mime_types: []
platforms: []
developers: []
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: about 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "specification", "samples", "original software"]
---

# BIAS FringeProcessor

By its name, pictures from FringeProcessor, a program by BIAS for measuring with light patterns (fringes). Only one line in XnView's format list was found about it.

## How to recognise it

Not found. XnView links the extensions `.msk`, `.img`, `.raw` and `.flt` with it.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView (closed) | listed; PNGCrushCS found that it reads these files as Windows bitmaps |
| PNGCrushCS | treats `.msk` and `.flt` as Windows bitmaps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles and texts on archive.org were searched for the name on 28 December 2026.

## Related formats

- [BMP](../b/bmp.md): what XnView seems to expect in these files

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS found that XnView's entry is only its Windows bitmap reader with other extensions. The program's own `.img` and `.raw` files may be something else.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- [PNGCrushCS: `BmpFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Bmp/BmpFile.cs)
- [XnView: NConvert](https://www.xnview.com/en/nconvert/), format list

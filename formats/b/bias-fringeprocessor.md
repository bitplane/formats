---
id: bias-fringeprocessor
name: "BIAS FringeProcessor"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["msk", "img", "raw", "flt"]
mime_types: []
platforms: ["Windows"]
developers: ["BIAS"]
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

By its name, pictures from FringeProcessor, a program by BIAS for measuring with light patterns (fringes). By the maker's site it works with pictures of 8, 16 or 32 bits, with floating-point and complex numbers, and with colours. For the files only one line in XnView's format list was found.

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

No description was found. [The download page of 2016](http://web.archive.org/web/20161204185437/http://fringeprocessor.de/downloads/) offers "MATLAB Scripts.zip", which loads and saves pictures in the format of Fringe Processor. The web archive has [its page](http://web.archive.org/web/20160304053927/http://www.fringeprocessor.de:80/downloads/matlab-scripts.zip/view); whether it kept the file is not known.

## Samples

None recorded yet.

## Original software

No copy was found. [The download page of 2016](http://web.archive.org/web/20161204185437/http://fringeprocessor.de/downloads/) offers version 6.7.1 for trial and older versions, but the web archive did not keep the program. The site itself is gone. The titles and texts on archive.org were searched as well, on 28 December 2026.

## Related formats

- [BMP](../b/bmp.md): what XnView seems to expect in these files

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS found that XnView's entry is only its Windows bitmap reader with other extensions. The program's own `.img` and `.raw` files may be something else.

## Sources

- The program: [the maker's site](http://web.archive.org/web/20161001213155/http://fringeprocessor.com/), archived 1 October 2016
- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- [PNGCrushCS: `BmpFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Bmp/BmpFile.cs)
- [XnView: NConvert](https://www.xnview.com/en/nconvert/), format list

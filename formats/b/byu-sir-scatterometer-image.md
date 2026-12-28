---
id: byu-sir-scatterometer-image
name: "BYU SIR scatterometer image"
also_known_as: ["BYU-MERS SIR"]
kinds: ["scientific or geospatial"]
extensions: ["sir"]
mime_types: []
platforms: []
developers: ["Brigham Young University"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# BYU SIR scatterometer image

Maps of the Earth made from radar and radio measurements by satellites (scatterometers and radiometers), with the data needed to find each pixel on the globe. A research group at Brigham Young University made the format.

## How to recognise it

Not found. The extension is `.sir`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| BYU SIR tools (C, Fortran, Python, MATLAB, IDL source) | decodes the picture: sir2png.py and loadsir read the files; seen through search results, the site itself did not answer a direct fetch |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Documentation of the BYU-MERS "SIR" image format](https://web.archive.org/web/20150906061244/http://www.scp.byu.edu/software/sir_readme.html), archived copy; the live page did not answer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [AVHRR NOAA Level 1b](../a/avhrr-noaa-level-1b.md): other satellite data

## Technical specification

From BYU's description. The file has one or more headers of 512 bytes, then the pixels without packing. A pixel is usually a whole number of 2 bytes, big-endian; one byte or a 4-byte decimal number is also possible. The header has the factors that turn it into the real value. The first pixel is at the bottom left, and rows go from left to right. The header also names the map projection: none, latitude and longitude, Lambert, polar or EASE grid. The exact header is described only in the source code of BYU's readers.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 68
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/ByuSir`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ByuSir)
- [Documentation of the BYU-MERS "SIR" image format](https://web.archive.org/web/20150906061244/http://www.scp.byu.edu/software/sir_readme.html), archived copy

---
id: ipl-scanalytics-image-sequence
name: "IPL (Scanalytics image sequence)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ipl"]
mime_types: []
platforms: []
developers: ["Scanalytics"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# IPL (Scanalytics image sequence)

IPL is ImageMagick's name for the microscope format of IPLab, by Scanalytics. It holds a series of pictures.

## How to recognise it

Files begin with `iiii` or `mmmm` and have `data` at offset 12 (ImageMagick).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| Bio-Formats (Java) | reads the pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ImageMagick: formats](https://imagemagick.org/script/formats.php)

## Samples

None recorded yet.

## Original software

- [ImageMagick](https://imagemagick.org/), open source; writes the format

## Related formats

- [IPLab](../i/iplab.md): the same format

## Technical specification

From Bio-Formats and ImageMagick: `iiii` for little-endian or `mmmm` for big-endian files, a version, and `data`. Then the length, width, height, number of colours, slices and times, and the type of the numbers. The plain pixels start at offset 44.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ImageMagick: `coders/ipl.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/ipl.c)

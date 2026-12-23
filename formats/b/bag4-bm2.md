---
id: bag4-bm2
name: "BAG4 BM2"
also_known_as: []
kinds: ["raster"]
extensions: ["bm2"]
mime_types: []
platforms: []
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bag4BM2Image"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# BAG4 BM2

A picture from the game Austerlitz.

## How to recognise it

The file starts with `BM`, as a Windows bitmap does. The extension is `.bm2`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| gameextractor | decodes the picture: its source reads 16-bit RGB pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GameExtractor: `BAG_4_BM2_BM.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/BAG_4_BM2_BM.java), a reader with notes on the layout

## Samples

- [dexvert samples: bag4BM2Image](https://sembiance.com/fileFormatSamples/image/bag4BM2Image/)

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the header is nearly the same

## Technical specification

From GameExtractor's source. The header is that of a Windows bitmap, with the width at offset 18 and the height at 22, 4 bytes each, little-endian. It claims 24 bits per pixel, but the reader takes the pixels as 16 bits, with 5 bits of red, 6 of green and 5 of blue, from offset 58.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source

---
id: dctv-digital-creations
name: "DCTV (Digital Creations)"
also_known_as: []
kinds: ["raster"]
extensions: ["dct", "dctv"]
mime_types: []
platforms: ["Amiga"]
developers: ["Digital Creations", "Progressive Image Technology"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of <=1990"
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

# DCTV (Digital Creations)

DCTV is a video box for the Amiga by Digital Creations and Progressive Image Technology. Its pictures are Amiga bitmaps whose pixels are really a coded composite video signal; the box recognises them on the screen and shows them with far more colours. Saved pictures are [ILBM](../i/ilbm.md) files.

## How to recognise it

Extensions `.dct` and `.dctv`, or any ILBM file. The mark is in the picture itself: the first line (the first two if interlaced) holds a fixed pattern of 256 pixels, made by a shift register that starts at `7D` and uses `C3`.

## Versions and variants

Pictures may be interlaced or not. No format versions are known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: finds the DCTV signature in the first line of an IFF picture and rebuilds the colours; read only, since version 4.3.1 (2018) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Amiga Hardware Database: DCTV](https://amiga.resource.cx/exp/dctv): what the box does, with adverts

## Samples

None recorded yet.

## Original software

- The [Amiga Hardware Database](https://amiga.resource.cx/exp/dctv) has the installation disk and two developer disks

## Related formats

- [ILBM](../i/ilbm.md): the file that carries the picture

## Technical specification

Everything outside the pixels is plain ILBM. From RECOIL's decoder:

- Each pixel's palette colour is reduced to four on/off signals (the lowest blue bit and the top red, blue and green bits).
- In a pixel's value the lowest blue bit has the weight 64, the top red bit 16, the top blue bit 4 and the top green bit 1.
- Two pixels next to each other make one 8-bit sample: twice the value of the left one plus that of the right one. In even rows the pairs start at the first pixel, in odd rows at the second. If the picture is interlaced, the rows count in pairs. Samples 64 to 224 cover black to white.
- Brightness is the average of neighbouring samples; colour is the difference between them, with its sign alternating along the line.
- The signature line or lines are not part of the picture.

## Open questions and notes

The Amiga Hardware Database dates the box 1991, but the same page shows a US advert from October 1990, so it was on sale or announced by then.

## Sources

- [recoil: `recoil.fu` line 15817](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15817)
- Date: [Amiga Hardware Database](https://amiga.resource.cx/exp/dctv)
- [RECOIL: `recoil.fu` line 15790](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15790) to 15860 (`GetDctvValue`, `IsDctv`, `DecodeDctv`)
- [RECOIL release news](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml)

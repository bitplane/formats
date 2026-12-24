---
id: atari-8-bit-graphic-arts-department
name: "Atari 8-bit Graphic Arts Department"
also_known_as: ["GAD"]
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~1984"
date_basis: "unsourced estimate"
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

# Atari 8-bit Graphic Arts Department

A picture of 160 × 96 pixels for Atari 8-bit computers, from the drawing program Graphic Arts Department. It has 4 colours at a time, which can change from row to row.

## How to recognise it

There is no signature. The file has 4,325 bytes. The extension `.pic` is shared with many other formats.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: told apart from other .pic files by its size of 4,325 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeGad`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The picture has 160 × 96 pixels in 4 colours.

| Offset | Size | Content |
|---|---|---|
| 0 | 5 | colours |
| 5 | 3,840 | the picture, two bits per pixel, 40 bytes per row |
| 3,845 | 96 | one byte per row; below 128 if the row changes the colours |
| 3,941 | 384 | new colours: four lists of 96 bytes, one value per row |

Pixel values 1, 2 and 3 use the first three colours and 0 uses the fifth. The four lists hold, in this order, the colours for 1, 2, 3 and 0. RECOIL makes the change after it has drawn the row, so it counts from the next row on.

## Open questions and notes

- The Polish site atarionline.pl lists the program. No page with its author or date was found.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 20901](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20901)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeGad`

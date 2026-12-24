---
id: c64-commodore-grafix
name: "C64 Commodore Grafix"
also_known_as: []
kinds: ["raster"]
extensions: ["cgx"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=2023"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# C64 Commodore Grafix

A set of one or more pictures for the Commodore 64 from the program Commodore Grafix, stored in a RIFF file.

## How to recognise it

The file starts with `RIFF`, with `CGFX` at offset 8. The extension is `.cgx`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: RIFF file of type CGFX with frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCgx`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the same mode of the computer, without the trick

## Technical specification

From RECOIL's source. The file is made of RIFF parts. `META` is skipped. `FRMT` has 12 bytes: how many frames there are down (at 0) and across (1), the number of frames (4), the height (8) and width (9) of a frame in squares of 8 × 8 pixels, and the mode (10). `DATA` holds the frames. Each has 8 bytes of pixels per square, then one byte with two colours per square, one more colour per square, one byte that RECOIL doesn't use, and last the background. RECOIL reads only mode 4, the multicolour mode, and joins the frames to one picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (reads it since version 6.4.0, 30 October 2023)
- [recoil: `recoil.fu` line 11643](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11643)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)

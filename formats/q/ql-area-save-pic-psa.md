---
id: ql-area-save-pic-psa
name: "Sinclair QL area save (PIC, PSA)"
also_known_as: ["Pointer Environment area save", "PIC file", "PSA file", "CUT file"]
kinds: ["raster"]
extensions: ["pic", "psa", "cut"]
mime_types: []
platforms: ["Sinclair QL"]
developers: []
first_released: ""
date_basis: "no source"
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

# Sinclair QL area save (PIC, PSA)

A rectangle cut out of the screen of a Sinclair QL, or of a later computer that runs its system. The window system of the QL, the Pointer Environment, saves and restores such areas, and paint programs share them for cutting and pasting. File names end in `_pic`, `_psa` or `_cut`; the QL uses an underscore where others write a dot.

## How to recognise it

- PIC and CUT: `4A FC` at the start.
- PSA: `4A FC` at offset 4, after four bytes that are usually 0.

The file is as long as the header, 10 or 14 bytes, plus the line length times the height.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| PIC (`_pic`) | the usual form with a header of 10 bytes | [Dilwyn Jones: pics.zip](https://www.sinclairql.net/djw/docs/formats/pics.zip) |
| PSA (`_psa`) | four more bytes at the start; George Gwilt's form | the same |
| CUT (`_cut`) | a PIC that the Xchange version of Psion's Easel writes: always the whole screen, 32,778 bytes | [Dilwyn Jones: easel.zip](https://www.sinclairql.net/djw/docs/formats/easel.zip) |

Easel also saves its charts as a plain screen of 32,768 bytes, without a header; Xchange Easel does so when the name ends in `_scr` or `_pic`. That is the [Sinclair QL screen](../s/sinclair-ql-screen.md).

## What opens it

| Program | What it does |
|---|---|
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/sinclair_ql.rs) | reads PIC and PSA files of modes 4 and 8 |
| unpic (QL) | turns `_pic` files into PNG, GIF, TIFF, BMP, PCX and PostScript, as its [listing](https://www.sinclairql.net/djw/graphics/index.html) says |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Dilwyn Jones: pics.zip](https://www.sinclairql.net/djw/docs/formats/pics.zip): both headers, the modes, and BASIC programs that save and load an area
- [Dilwyn Jones: easel.zip](https://www.sinclairql.net/djw/docs/formats/easel.zip): what Psion's Easel writes, found out from sample files
- [retro-image: sinclair_ql.rs](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/sinclair_ql.rs): a second reader

## Samples

None recorded yet.

## Original software

- [Sinclair QL graphics software](https://www.sinclairql.net/djw/graphics/index.html): among others PICer, which makes these files from screens

## Related formats

- [Sinclair QL screen](../s/sinclair-ql-screen.md): the whole screen without a header, and the order of the bits
- [SMSQ/E sprite](../s/smsqe-sprite.md): sprites of the same window system
- [QL Image Processor compressed picture](../q/ql-image-processor.md)

## Technical specification

All numbers have the high byte first. Offsets are for a PIC; add 4 for a PSA.

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | `4A FC` |
| 2 | 2 | width in pixels |
| 4 | 2 | height in pixels |
| 6 | 2 | bytes from one line to the next |
| 8 | 1 | screen mode |
| 9 | 1 | not used, 0 |
| 10 | | the picture, the top line first |

| Mode | Pixels |
|---|---|
| 0 or 4 | 4 colours, 8 pixels in two bytes |
| 8 | 8 colours, 4 pixels in two bytes; the width still counts the 512 points of the wide mode, so that a pixel is two of them |
| 16 | 256 colours, one byte each |
| 32, 33 | one 16-bit word for each pixel, in different forms: 33 is that of the Q40 and Q60, 32 that of the QXL, QPC2 and SMSQmulator |

In modes 4 and 8 the length of a line is the width divided by 8, rounded up, times 2. The bits in a word are as on the screen; see [Sinclair QL screen](../s/sinclair-ql-screen.md).

## Open questions and notes

- The author of retro-image found clip art of the program QDesign with 2 to 6 more zero bytes at the end than the header asks for, and accepts up to 7.
- The CUT files that Easel writes in modes 16 and 32 have the right mode number but 32 KB of wrong pixels, as Easel is older than these modes (easel.zip).

## Sources

- Date: no source
- [Dilwyn Jones: pics.zip](https://www.sinclairql.net/djw/docs/formats/pics.zip)
- [Dilwyn Jones: easel.zip](https://www.sinclairql.net/djw/docs/formats/easel.zip)
- [retro-image: sinclair_ql.rs](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/sinclair_ql.rs)

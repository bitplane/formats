---
id: qmk-qff
name: "QMK Quantum Font Format"
also_known_as: ["QFF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["qff"]
mime_types: []
platforms: ["QMK keyboards"]
developers: ["Nick Brassel", "QMK"]
first_released: "<=2021"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# QMK Quantum Font Format

Fonts for the small screens on keyboards that run the QMK firmware. A font can have shades of grey or colours. It belongs to QGF, the picture format of the same system, and is built from the same blocks.

## How to recognise it

The file starts with `00 FF 14 00 00 51 46 46 01`. The `QFF` is at offset 5.

## Versions and variants

Only version 1 was found.

## What opens it

| Program | What it does |
|---|---|
| [QMK firmware](https://github.com/qmk/qmk_firmware), Quantum Painter | draws text with it on the keyboard's screen |
| QMK's command line tool | makes it from a TrueType font or from a picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [QMK: QMK Font Format](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/docs/quantum_painter_qff.md)
- QMK, [`qff.c`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/quantum/painter/qff.c), [`qp_draw_text.c`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/quantum/painter/qp_draw_text.c) and [`painter_qff.py`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/lib/python/qmk/painter_qff.py)

## Samples

None recorded yet.

## Original software

- [QMK firmware](https://github.com/qmk/qmk_firmware) (open source)

## Related formats

- [QMK Quantum Graphics Format](../q/qmk-qgf.md): pictures and animations; the palette, the pixels and the packing are described there

## Technical specification

All numbers are low byte first. The file is a chain of blocks. Each starts with 5 bytes: type, the same with all bits turned over, and the length of what follows (3 bytes).

| Type | Holds |
|---|---|
| 0, font | 20 bytes, below |
| 1, ASCII | 285 bytes: 3 bytes for each of the 95 characters from `20` to `7E`. Only if the font has all of them |
| 2, Unicode | 6 bytes for each character: its code (3) and the same 3 bytes as in type 1. Only if there are any |
| 3, palette | 3 bytes for each colour: hue, saturation, value. Only for formats with a palette |
| 4, pixels | the pixels of all characters |

**Block 0**

| Offset in the file | Size | Meaning |
|---|---|---|
| 5 | 3 | `QFF` |
| 8 | 1 | version, 1 |
| 9 | 4 | size of the file |
| 13 | 4 | the same with all bits turned over |
| 17 | 1 | height of all characters |
| 18 | 1 | 1 if block 1 is there |
| 19 | 2 | number of characters in block 2 |
| 21 | 1 | pixel format, as in QGF |
| 22 | 1 | flags, as in QGF |
| 23 | 1 | 0 not packed, 1 packed |
| 24 | 1 | number of the transparent colour, not used yet |

**The 3 bytes of a character.** The lowest 6 bits are the width, so no character is wider than 63 pixels. The other 18 bits are the offset of its pixels, counted in bytes from the end of the head of block 4.

**Pixels.** Each character starts at a new byte, and if the font is packed, with a new control byte. Within a character the rows follow each other without a gap, as in QGF. In formats without a palette the firmware mixes the shades between the two colours that the caller chose.

## Open questions and notes

- The document gives 290 as the length of block 1. That is the size with the 5 bytes in front; the length in the block is 285.
- There is no space between characters in the format. QMK's tool makes it part of the picture.

## Sources

- Date: [`qff.h`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/quantum/painter/qff.h) has a 2021 copyright
- [QMK: QMK Font Format](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/docs/quantum_painter_qff.md)
- [`qff.c`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/quantum/painter/qff.c)
- [`qp_draw_text.c`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/quantum/painter/qp_draw_text.c)
- [`painter_qff.py`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/lib/python/qmk/painter_qff.py)

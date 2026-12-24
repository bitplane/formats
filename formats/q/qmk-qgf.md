---
id: qmk-qgf
name: "QMK Quantum Graphics Format"
also_known_as: ["QGF"]
kinds: ["raster", "animation"]
extensions: ["qgf"]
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

# QMK Quantum Graphics Format

Pictures and animations for the small screens on keyboards that run the QMK firmware. The files are kept simple, so that a small processor can draw them while it reads them.

## How to recognise it

The file starts with `00 FF 12 00 00 51 47 46 01`. The `QGF` is at offset 5.

## Versions and variants

Only version 1 was found.

## What opens it

| Program | What it does |
|---|---|
| [QMK firmware](https://github.com/qmk/qmk_firmware), Quantum Painter | draws them on the keyboard's screen |
| QMK's command line tool | writes them from other pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [QMK: Graphics Format](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/docs/quantum_painter_qgf.md): every block of the file. It has two slips, given below
- [QMK: RLE](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/docs/quantum_painter_rle.md): the compression

## Samples

None recorded yet.

## Original software

- [QMK firmware](https://github.com/qmk/qmk_firmware) (open source)

## Related formats

QFF is the font format of the same system. It is built from the same kind of blocks.

## Technical specification

All numbers are little-endian. The file is a chain of blocks. Each starts with 5 bytes: the type, the same byte with all bits flipped, and the length of what follows as a 3-byte number.

The order is: one type 0, one type 1, then for each frame a type 2, a type 3 if it has a palette, a type 4 if it covers only a part, and a type 5.

| Type | Holds |
|---|---|
| 0, file | `QGF`, version (1 byte), file size (4), file size with all bits flipped (4), width (2), height (2), number of frames (2) |
| 1, places | for each frame, the place of its type 2 block from the start of the file (4 bytes). A frame may be listed more than once |
| 2, frame | pixel format (1), flags (1), compression (1), transparent palette number (1), time in milliseconds (2) |
| 3, palette | three bytes per colour: hue, saturation, value, each from 0 to 255 |
| 4, part | left, top, right, bottom (2 bytes each); the right column and the bottom row still belong to the part |
| 5, pixels | the pixel data |

| Pixel format | Meaning |
|---|---|
| 0 to 3 | grey, 1, 2, 4 or 8 bits per pixel, 0 is black |
| 4 to 7 | palette, 1, 2, 4 or 8 bits per pixel |
| 8 | RGB565, in the order the screen takes it; QMK's tool writes the high byte first, with red on top |
| 9 | RGB888, in the order the screen takes it; the tool writes red, green, blue |

Formats 8 and 9 are in the code but not in the document. Where a byte holds several pixels, the first is in the lowest bits. Rows run from the top and are not filled up: the next row goes on in the same byte.

In the flags, bit 0 means that the transparent palette number is valid and bit 1 that the frame covers only a part of the picture. The document says that transparency is not implemented yet, and QMK's own tool never sets that flag.

Compression 0 is none and 1 is a run-length code. In that code a byte below 128 means: repeat the next byte that many times. A byte from 128 up means: copy the next bytes, as many as the value minus 127.

### Where the document is wrong

- It says a byte from 128 up copies the value minus 128. Both the firmware and the tool use minus 127, so `80` stands for one byte.
- It gives 5 as the length of block 2, but its own list of fields adds up to 6, and the code uses 6.

## Open questions and notes

- For a still picture the tool writes 1,000 milliseconds as the time.

## Sources

- Date: [QMK: `qgf.h`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/quantum/painter/qgf.h) has a 2021 copyright
- [QMK: `qp_internal_formats.h`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/quantum/painter/qp_internal_formats.h)
- [QMK: `qp_draw_codec.c`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/quantum/painter/qp_draw_codec.c)
- [QMK: `painter_qgf.py`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/lib/python/qmk/painter_qgf.py) and [`painter.py`](https://github.com/qmk/qmk_firmware/blob/8994cbebf5784968a835ca128e154bf2ea82a5c5/lib/python/qmk/painter.py)

---
id: azpainter-apd
name: "AzPainter picture (APD)"
also_known_as: ["APD", "AZPDATA"]
kinds: ["raster image"]
extensions: ["apd"]
mime_types: []
platforms: ["Linux", "Windows"]
developers: ["Azel"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# AzPainter picture (APD)

Pictures of AzPainter, a paint program for Linux by the Japanese author Azel. A file keeps every layer with its blend mode. There are four versions, and each has its own layout.

## How to recognise it

The file starts with the letters `AZPDATA`, then the version byte, 0 to 3.

## Versions and variants

| Version byte | Written by | Byte order |
|---|---|---|
| 0 | AzPainter for Windows; also the export of AzDrawing | low byte first |
| 1 | AzPainter 1 for Linux | high byte first |
| 2 | AzPainter 2 | high byte first |
| 3 | AzPainter 3 | high byte first |

Below they are called version 1 to 4, as in the program's source. AzPainter 3 reads all four.

## What opens it

| Program | What it does |
|---|---|
| [AzPainter](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/ReadMe_en) | paint program for Linux; the link leads to a changed copy of version 3 |
| [AzDrawing](https://github.com/andeon/azdrawing/blob/12a33953390843b134f3a4f9ffef85c1a965a27b/README) | line drawing program for Linux; reads and writes version 1 only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [draw_load_apd_v1v2.c](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/src/draw/draw_load_apd_v1v2.c), reader for versions 1 and 2
- [draw_load_apd_v3.c](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/src/draw/draw_load_apd_v3.c), reader for version 3, and [file_apd_v3.c](https://github.com/probonopd/azpainter/blob/7c8854fed5d7ae32630bf879a3a6fa0a194a0ca5/src/other/file_apd_v3.c), its writer in AzPainter 2
- [apd_v4_format.c](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/src/other/apd_v4_format.c), reader and writer for version 4, and [pv_apd_format.h](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/src/include/pv_apd_format.h), the names of the blend modes
- [CDraw_file.cpp](https://github.com/andeon/azdrawing/blob/12a33953390843b134f3a4f9ffef85c1a965a27b/src/draw/CDraw_file.cpp), reader and writer for version 1 in AzDrawing

## Samples

None recorded yet.

## Original software

- AzPainter, for Linux and earlier for Windows

## Related formats

- [AzDrawing picture (ADW)](../a/azdrawing-adw.md): the format of the same author's program for line drawings

## Technical specification

Where a stream is "packed", it is a zlib stream. In version 4 it is bare deflate data without the zlib header.

**Version 1** (sizes in bytes)

| Size | Content |
|---|---|
| 4 | size of the next block, 10 or more |
| 2 + 2 | width, height |
| 2 | number of layers |
| 2 | counter of layers made so far |
| 2 | selected layer |
| 2 + 2 + 4 | small preview: width, height, packed size, then its data. AzDrawing writes zeros here |
| 4 | size of the information on one layer, 35 or more |

Then the layers, the bottom one first:

| Size | Content |
|---|---|
| 32 | name, Shift-JIS |
| 1 | blend mode |
| 1 | opacity, 0 to 128 |
| 1 | flags; bit 0: visible |
| 4 | packed size |
| | packed pixels: 4 bytes each, blue, green, red, alpha; the bottom row first |

Blend modes from 0: normal, multiply, add, subtract, screen, overlay, soft light, hard light, dodge, burn, linear burn, vivid light, linear light, pin light, difference, lighten, darken. AzPainter 3 reads higher numbers as normal.

**Tiles.** From version 2 on, a layer is cut into tiles of 64 × 64 pixels, and empty tiles are left out. A tile holds one plane after the other: red, green, blue, alpha, or grey and alpha, or alpha only. Samples have 16 bits, the high byte first; 32768 is full. The exceptions are the 8-bit tiles, and the 1-bit alpha tiles of 8 bytes per row.

**Version 2** is a row of blocks: one letter and, except for `L`, a size (4). `I` holds width, height and dots per inch, 2 bytes each. `L` holds the number of layers (2), then for each layer:

| Size | Content |
|---|---|
| 2 | number of the folder it lies in; `FFFF` for none; `FFFE` ends the list |
| 1 | bit 0: folder; bit 1: selected |
| | name, its length first |
| 1 | kind: 0 colour, 1 grey, 2 alpha only, 3 alpha with 1 bit |
| 1 + 1 + 1 | opacity, blend mode, alpha mask |
| 4 | line colour |
| 4 | flags: bit 0 visible, 1 folder open, 2 locked, 3 reference for filling, 5 masks the layer below, 7 marked |

A layer that isn't a folder goes on with the offset x and y (4 each), the number of tiles across and down (2 each) and the number of stored tiles (4). Each tile has its position (4; tiles are counted row by row), its size (4) and its data. Data as long as a whole tile isn't packed.

**Version 3** starts with width and height (4 each), a unit byte (1: dots per inch) and the resolution (4). Then follow blocks with a name of 4 letters and a size (4):

| Name | Content |
|---|---|
| `BIMG` | the finished picture: 2 bytes that the reader skips, packed size (4), then packed rows of red, green, blue, the top row first |
| `LYHD` | number of layers (2), selected layer (2) |
| `LYTR` | for each layer the number of its folder (2), `FFFF` for none |
| `LYIF` | information on the layers |
| `LYTL` | tile size (2), always 64, and packing (1), always 0; then for each layer the number of tiles (4), the packed size (4) and one packed stream. In it each tile has its column (2), row (2) and pixels |
| `END ` | end |

Layers run from the top one down. In `LYIF`, after a version number (2), each layer has: kind of samples (1; 0: 8 bits, 1: 1 bit, 2: 16 bits, 255: folder), channels (1; 1, 2 or 4), left, top, right and bottom edge (4 each; the last two lie just outside), opacity (1; 128 is full), blend mode (4 letters), flags (4), alpha mask (1), line colour (3). Then follow extra blocks with a name (4) and a size (2), until a name of zero: `name`, and `texr` for the path of a texture. The 8-bit colour tiles hold red, green, blue and alpha pixel by pixel, not in planes.

**Version 4** starts with:

| Size | Content |
|---|---|
| 2 | size of the rest, 19 |
| 4 + 4 + 4 | width, height, dots per inch |
| 1 | bits per sample, 8 or 16 |
| 1 | colour type, 0 |
| 3 | background: red, green, blue |
| 2 | number of layers |

Then come blocks with a name (4) and a size (4), until a name of zero. `thum` is a small preview: width, height (2 each), packed size (4), packed rows of red, green, blue. `pict` is the finished picture in parts, each with its number of rows (2), packed size (4) and packed data.

The layers follow, from the top one down:

| Size | Content |
|---|---|
| 2 | folder; `FFFE` for none; `FFFF` ends the list |
| 1 | bit 0: folder; bit 1: selected |
| 1 | kind, as in version 2 |
| 4 × 4 | left, top, right, bottom |
| 1 + 1 | opacity (128 is full), alpha mask |
| 4 | blend mode, 4 letters |
| 4 | line colour |
| 4 | flags: bit 0 visible, 1 folder open, 2 locked, 3 reference for filling, 4 masks the layer below, 5 marked, 6 screen tone, 7 text, 8 tone on white |
| 2 + 2 + 1 | screen tone: lines, angle, density |

Extra blocks with a name (4) and a size (4) follow until a name of zero: `name`, `texp` (path of a texture) and `text`. Then, if it isn't a folder, the picture: packing (1), always 0, and the number of tiles (4). The tiles come in groups with a count (2), a packed size (4) and the packed data; in it each tile has its column (2), row (2) and planes.

**Blend modes of versions 3 and 4:** `norm`, `mul `, `add `, `sub `, `scrn`, `ovrl`, `hdlg`, `stlg`, `dodg`, `burn`, `lbun`, `vivl`, `linl`, `pinl`, `ligt`, `dark`, `diff`, `lmad`, `lmdg`.

## Open questions and notes

- All the programs read here are by the same author, so nobody else has confirmed the layout.
- AzPainter 3 can also save a single layer as an APD file. Such a file has no `thum` and `pict` blocks.

## Sources

- Date: no source
- [draw_load_apd_v1v2.c](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/src/draw/draw_load_apd_v1v2.c)
- [draw_load_apd_v3.c](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/src/draw/draw_load_apd_v3.c)
- [file_apd_v3.c](https://github.com/probonopd/azpainter/blob/7c8854fed5d7ae32630bf879a3a6fa0a194a0ca5/src/other/file_apd_v3.c)
- [apd_v4_format.c](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/src/other/apd_v4_format.c)
- [pv_apd_format.h](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/src/include/pv_apd_format.h)
- [CDraw_file.cpp](https://github.com/andeon/azdrawing/blob/12a33953390843b134f3a4f9ffef85c1a965a27b/src/draw/CDraw_file.cpp)

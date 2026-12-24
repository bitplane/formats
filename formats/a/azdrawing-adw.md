---
id: azdrawing-adw
name: "AzDrawing picture (ADW)"
also_known_as: ["ADW", "AZDWDAT"]
kinds: ["raster image"]
extensions: ["adw"]
mime_types: []
platforms: ["Linux"]
developers: ["Azel"]
first_released: "<=2013"
date_basis: "AzDrawing's copyright line starts in 2013"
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

# AzDrawing picture (ADW)

Pictures of AzDrawing, a paint program by the Japanese author Azel for line drawings and black-and-white manga. A layer has one colour and stores only how opaque each pixel is.

## How to recognise it

The file starts with the letters `AZDWDAT`, then the version byte, 0 or 1.

## Versions and variants

- **Version 1** (byte 0): each layer is one packed picture as large as the canvas
- **Version 2** (byte 1): each layer is cut into tiles

## What opens it

| Program | What it does |
|---|---|
| [AzDrawing](https://github.com/andeon/azdrawing/blob/12a33953390843b134f3a4f9ffef85c1a965a27b/README) | the program itself, for Linux. It writes version 2 |
| [AzPainter](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/ReadMe_en) | paint program for Linux by the same author, reads both versions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CDraw_file.cpp](https://github.com/andeon/azdrawing/blob/12a33953390843b134f3a4f9ffef85c1a965a27b/src/draw/CDraw_file.cpp), AzDrawing's reader and writer
- [draw_load_adw.c](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/src/draw/draw_load_adw.c), AzPainter's reader

## Samples

None recorded yet.

## Original software

- AzDrawing, for Linux

## Related formats

- [AzPainter picture (APD)](../a/azpainter-apd.md): the format of the same author's AzPainter

## Technical specification

Numbers have the low byte first. Pixels are single bytes: 0 is empty, 255 is full. The layers come from the bottom one up.

**Version 1**

| Size | Content |
|---|---|
| 2 + 2 | width, height |
| 2 | number of layers |
| 2 | counter of layers made so far |
| 2 | selected layer |
| 1 | packing; both readers want 0 |
| 4 | size of the preview, then its data |

Each layer:

| Size | Content |
|---|---|
| 32 | name |
| 1 | opacity, 0 to 128 |
| 1 | flags; bit 0: visible |
| 4 | colour |
| 4 | packed size |
| | zlib stream with the rows, the top one first, each filled up to a multiple of 4 bytes |

**Version 2**

| Size | Content |
|---|---|
| 2 + 2 + 4 | preview: width, height, size, then its data. AzDrawing for Linux writes zeros |
| 2 | size of the next block, 12 or more |
| 2 + 2 + 2 | width, height, dots per inch |
| 2 | number of layers |
| 2 | selected layer |
| 2 | size of the information on one layer, 79 or more |

Each layer:

| Size | Content |
|---|---|
| 4 × 4 | left, top, right, bottom of the area that holds tiles |
| 4 | number of tiles |
| 50 | name, 25 characters in UTF-16, the last one zero |
| 1 | opacity, 0 to 128 |
| 4 | colour |
| 1 | flags: bit 0 visible, 1 chosen for painting, 2 mask, 3 masks the layer below, 4 group, 5 group with the layer below, 6 highlighted, 7 marked |
| 1 | kind of animation |
| 2 | number of frames in the animation |

A tile covers 64 × 64 pixels. It has its column and row within the area (2 each), the size of its data (2) and the data. A size of 4096 means that the data isn't packed; a smaller one means a zlib stream.

## Open questions and notes

- AzPainter reads the name in version 1 as Shift-JIS, AzDrawing for Linux as UTF-8.
- Both readers are by the same author, so nobody else has confirmed the layout.

## Sources

- [CDraw_file.cpp](https://github.com/andeon/azdrawing/blob/12a33953390843b134f3a4f9ffef85c1a965a27b/src/draw/CDraw_file.cpp)
- [draw_load_adw.c](https://github.com/syusui-s/azpainter3-customized/blob/3a796679b3779be3f5b3afeaa2fbceb0e768764e/src/draw/draw_load_adw.c)

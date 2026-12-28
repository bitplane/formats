---
id: llc2-hires-picture
name: "LLC2 HIRES picture"
also_known_as: []
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: ["LLC2"]
developers: []
first_released: ">=1985"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# LLC2 HIRES picture

A bare copy of the high-resolution screen of the LLC2, a computer for home building that Gerd Maudrich designed in 1985: 512 × 256 pixels, black and white.

## How to recognise it

There is no signature. The file is exactly 16,384 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [JKCEMU](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/tools/imageviewer.htm) | an emulator with a picture viewer: reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JKCEMU help: picture viewer](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/tools/imageviewer.htm) and [LLC2](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/llc2.htm) (German): the file and the screen mode
- [JKCEMU: `ImageLoader.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageLoader.java): the reader

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the computer, and the web for its picture files; neither gave a program that writes them.

## Related formats

- [KC 85 picture (PIC, PIP/PIF, HIP/HIF)](../k/kc85-picture.md): picture files of another East German computer
- [Robotron A 5105 screen](../r/robotron-a5105-screen.md): another one that JKCEMU reads

## Technical specification

No header, nothing is packed. One bit is one pixel, the top bit is the left one, and a set bit is white. A line has 64 bytes.

The lines are mixed, as on many computers with characters of 8 lines. Of the position of a byte, bits 0 to 5 are the column, bits 6 to 10 the row of characters, and bits 11 to 13 the line in that row. So the file first has line 0 of all 32 rows, then line 1 of all rows, and so on.

## Open questions and notes

None recorded yet.

## Sources

- Date: [JKCEMU help: LLC2](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/llc2.htm) (Gerd Maudrich developed the computer in 1985)
- [JKCEMU help: picture viewer](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/tools/imageviewer.htm)
- [JKCEMU: `ImageLoader.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageLoader.java)

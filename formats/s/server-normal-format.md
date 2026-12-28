---
id: server-normal-format
name: "Server Normal Format (SNF)"
also_known_as: ["SNF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["snf"]
mime_types: []
platforms: ["X Window System", "Unix"]
developers: ["X Consortium"]
first_released: "<=1991"
date_basis: "sourced limit: the format that followed it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "specification"]
---

# Server Normal Format (SNF)

The first binary bitmap font of the X Window System. The program `bdftosnf` made it from BDF text files. It is no more than the X server's own memory written to a file. So its layout depends on the computer and on the compiler, and each kind of machine needed its own fonts. PCF replaced it in 1991.

## How to recognise it

There is no signature. The first number and the number at offset 104 are both 4, which is the version. Each has 4 bytes in the order of the computer that made the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| libXfont | reads it. From version 1.5.0 (2014) on, this part is left out unless it is asked for when the library is built |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- libXfont, [`snfread.c`](https://github.com/qtmlabs/libXfont/blob/ef471591e6c3e185fef907c34b7aa8cf6ab204fe/src/bitmap/snfread.c) and [`snfstr.h`](https://github.com/qtmlabs/libXfont/blob/ef471591e6c3e185fef907c34b7aa8cf6ab204fe/src/bitmap/snfstr.h), in a copy of the library

## Samples

None recorded yet.

## Original software

- [X11R3](https://www.x.org/archive/X11R3/): the source of the X Window System, release 3, at its own site
- [X11R4](https://www.x.org/archive/X11R4/): release 4
- [X11R1](https://www.x.org/archive/X11R1/): release 1
- [X11R4 and X386 for Xenix](https://archive.org/details/x-11-r-4-x-386.7z): release 4, compiled by a user

## Related formats

- [Glyph Bitmap Distribution Format (BDF)](../g/glyph-bitmap-distribution-format.md): the text form it is made from
- [Portable Compiled Format (PCF)](../p/portable-compiled-format.md): the format that followed it

## Technical specification

The offsets below hold for a computer on which these numbers have 4 bytes. The byte order is that of the computer. The parts follow each other without gaps:

1. header
2. one record of 16 bytes for each code
3. the pixels
4. the properties
5. the text for the properties
6. only if the font has ink sizes: smallest, largest, and one more record for each code

**Header, 108 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version, 4 |
| 4 | 4 | not 0: there is a glyph for every code |
| 8 | 4 | direction of writing |
| 12 | 4 | glyphs do not overlap |
| 16 | 4 | all glyphs have the same measures |
| 20 | 4 | all glyphs fill their cell exactly |
| 24 | 4 | single bits: only one row of codes, same width, ink inside the cell, ink sizes follow |
| 28 | 4 | first column |
| 32 | 4 | last column |
| 36 | 4 | first row |
| 40 | 4 | last row |
| 44 | 4 | number of properties |
| 48 | 4 | size of the text in bytes |
| 52 | 4 | code for missing characters |
| 56 | 4 | depth below the baseline |
| 60 | 4 | height above the baseline |
| 64 | 16 | smallest measures, a glyph record |
| 80 | 16 | largest measures, a glyph record |
| 96 | 4 | bits for a pixel |
| 100 | 4 | number of sets of glyphs |
| 104 | 4 | version again, 4 |

A code with two bytes has the row in its high byte and the column in its low byte. The number of codes is (last row − first row + 1) × (last column − first column + 1), and the records go along the columns first.

**Glyph record, 16 bytes.** Left edge, right edge, width to the next character, rows above the baseline, rows below it, attributes: 2 bytes each, all but the last with a sign. Then 4 bytes with 24 bits for the offset of the picture from the start of the pixels, one bit that says if the glyph exists, and 7 bits that are 0. The compiler decides at which end of the 4 bytes the offset is.

**Pixels.** One bit each. The size of this part is the offset in the record of the largest measures, rounded up to a multiple of 4. A glyph has right edge minus left edge pixels in a row, and rows above plus rows below. To how many bytes a row is filled up, and which bit is on the left, is not in the file: the reader takes what is usual on its own computer.

**Property, 12 bytes.** Place of the name in the text, value or place of a text, and whether it is a text (4 bytes each).

## Open questions and notes

- This page rests on one reader, the one in libXfont.
- Which way the order of the bits goes can only be found by looking at the picture, or by knowing the computer.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Server_Normal_Format): X11 left it in 1991. [Just Solve](http://fileformats.archiveteam.org/wiki/SNF) adds that it came with X11R1 and names `bdftosnf`
- [`snfread.c`](https://github.com/qtmlabs/libXfont/blob/ef471591e6c3e185fef907c34b7aa8cf6ab204fe/src/bitmap/snfread.c)
- [`snfstr.h`](https://github.com/qtmlabs/libXfont/blob/ef471591e6c3e185fef907c34b7aa8cf6ab204fe/src/bitmap/snfstr.h)

---
id: u8g2-font
name: "U8g2 font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["small computers with monochrome screens", "Arduino"]
developers: ["olikraus"]
first_released: "<=2016"
date_basis: "sourced limit: the copyright in the reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# U8g2 font

The packed bitmap font of U8g2, a program library for small monochrome screens. The fonts are made from BDF files. They normally stand as a list of bytes in the source code of a program and not in a file of their own. Every value has only as many bits as the font needs, which saves memory.

## How to recognise it

There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [U8g2](https://github.com/olikraus/u8g2) | draws text with it. Its tool `bdfconv` makes it from BDF files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [U8g2 wiki: font format](https://github.com/olikraus/u8g2/wiki/u8g2fontformat)
- U8g2, [`u8g2_font.c`](https://github.com/olikraus/u8g2/blob/761f68c0858aa370b4361d81ab8c4c452e76582e/csrc/u8g2_font.c)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Glyph Bitmap Distribution Format (BDF)](../g/glyph-bitmap-distribution-format.md): the source of the fonts

## Technical specification

Numbers of two bytes have the high byte first.

**Header, 23 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of characters |
| 1 | 1 | how the boxes were cut: tight, all of the same height, or all of the same size. Not needed for reading |
| 2 | 1 | bits for a run of paper |
| 3 | 1 | bits for a run of ink |
| 4 | 1 | bits for the width |
| 5 | 1 | bits for the height |
| 6 | 1 | bits for the left edge |
| 7 | 1 | bits for the lower edge |
| 8 | 1 | bits for the step to the next character |
| 9 | 4 × 1 | box around all characters: width, height, x, y |
| 13 | 1 | height of `A` above the baseline |
| 14 | 1 | depth of `g` below it |
| 15 | 2 × 1 | the same for `(` |
| 17 | 2 | offset of `A` |
| 19 | 2 | offset of `a` |
| 21 | 2 | offset of the part with characters from 256 up |

These offsets count from the end of the header.

**Characters below 256.** Each has its code (1 byte), its size with these two bytes (1) and its data. The next one starts that many bytes after this one. A size of 0 ends the list.

**Characters from 256 up.** First there is a table with entries of 4 bytes: a distance and the last character of a group. The first distance leads from the start of the table to the first group, each later one from the start of a group to the next. The last entry has `FFFF` as its character. In a group each character has its code (2 bytes), its size with these three bytes (1) and its data. A code of 0 ends the list. The table came with version 2.23 of the library.

**Data.** This is a stream of bits. It starts at the lowest bit of each byte, and the first bit read is the lowest of a value. Width and height come first, without a sign. Then left edge, lower edge and step follow. From each of these, half of the range has to be taken off: with 4 bits, 8.

Then come the pixels, from the top left, row after row:

1. a run of paper
2. a run of ink
3. bits of 1, each of which repeats the two runs once more
4. a bit of 0

This goes on until all rows are full. A run can go on into the next row. The lower edge counts from the baseline upwards, so the top row lies height plus lower edge above it.

## Open questions and notes

- This page rests on one library and its own description. The two agree.

## Sources

- Date: `u8g2_font.c` has a 2016 copyright
- [U8g2 wiki: font format](https://github.com/olikraus/u8g2/wiki/u8g2fontformat)
- [`u8g2_font.c`](https://github.com/olikraus/u8g2/blob/761f68c0858aa370b4361d81ab8c4c452e76582e/csrc/u8g2_font.c)

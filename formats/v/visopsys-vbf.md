---
id: visopsys-vbf
name: "Visopsys VBF font"
also_known_as: ["Visopsys Bitmap Font"]
kinds: ["font"]
extensions: ["vbf"]
mime_types: []
platforms: ["Visopsys"]
developers: ["J. Andrew McLaughlin"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "MIME type"]
---

# Visopsys VBF font

Bitmap font of Visopsys, a small open operating system for PCs. All letters of a font have the same width and height, and each dot is one bit.

## How to recognise it

Begins with the four bytes `VBF` and `00` (hex `56 42 46 00`), then the version as a 4-byte number, low byte first: hex `00010000` for version 1, `00020000` for version 2.

Other programs use the ending `.vbf` for other fonts, so check the first bytes.

## Versions and variants

| Version | What is different |
|---|---|
| 1 | a font name of 32 bytes; letters listed by their value in a code page |
| 2 | a font family of 32 bytes and a field for the style; letters listed by their Unicode value |

## What opens it

| Program | What it does |
|---|---|
| Visopsys | the system itself; its kernel loads the fonts |
| [Fontutil](https://github.com/vyfido/visopsys/blob/45ff2b640c53944c8a658eaa5b193b5f96751bf5/src/programs/fontutil.c) | a program of Visopsys: edits these fonts, turns them into pictures and back, and brings a version 1 file up to version 2 (`-x`) |

## Documentation

- [`vbf.h`](https://github.com/vyfido/visopsys/blob/45ff2b640c53944c8a658eaa5b193b5f96751bf5/src/include/sys/vbf.h): both headers, with comments
- [`kernelFontVbf.c`](https://github.com/vyfido/visopsys/blob/45ff2b640c53944c8a658eaa5b193b5f96751bf5/src/kernel/kernelFontVbf.c): the reader in the kernel
- [`fontutil.c`](https://github.com/vyfido/visopsys/blob/45ff2b640c53944c8a658eaa5b193b5f96751bf5/src/programs/fontutil.c): the editor

## Samples

None recorded yet.

## Original software

- [Visopsys 0.9](https://archive.org/details/visopsys-0.9): disc and floppy pictures, with source
- [Visopsys 0.91](https://archive.org/details/visopsys-0.91): the same for the later version

## Related formats

None known.

## Technical specification

From `vbf.h`. Numbers have 4 bytes, low byte first.

**Version 2**

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `VBF` and `00` |
| 4 | 4 | version |
| 8 | 32 | font family |
| 40 | 4 | style, as flags |
| 44 | 4 | size in points |
| 48 | 16 | character set, such as `ISO-8859-15` |
| 64 | 4 | number of letters |
| 68 | 4 | width of every letter |
| 72 | 4 | height of every letter |
| 76 | 4 each | the Unicode value of each letter |
| after that | | the letters, one after another |

Version 1 has no style field, so everything from the size in points on lies 4 bytes earlier.

A letter is a run of bits, row by row, without a break between rows. Only the end of the letter is filled up to a full byte. One letter takes (width × height + 7) / 8 bytes, rounded down.

## Open questions and notes

- The source files carry the years 1998 to 2021. When the font format came in was not found.

## Sources

- Date: no source
- [`vbf.h`](https://github.com/vyfido/visopsys/blob/45ff2b640c53944c8a658eaa5b193b5f96751bf5/src/include/sys/vbf.h)
- [`kernelFontVbf.c`](https://github.com/vyfido/visopsys/blob/45ff2b640c53944c8a658eaa5b193b5f96751bf5/src/kernel/kernelFontVbf.c)
- [`fontutil.c`](https://github.com/vyfido/visopsys/blob/45ff2b640c53944c8a658eaa5b193b5f96751bf5/src/programs/fontutil.c)

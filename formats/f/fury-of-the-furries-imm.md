---
id: fury-of-the-furries-imm
name: "Fury of the Furries picture (IMM)"
also_known_as: ["LIBN"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["imm", "pam", "blk"]
mime_types: []
platforms: ["DOS"]
developers: ["Kalisto"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Fury of the Furries picture (IMM)

A picture from the introduction and the language menu of the DOS game Fury of the Furries. The colours are in a second file, `.pam`, and a third one, `.blk`, says which parts of the picture are used.

## How to recognise it

The first four bytes are the letters `LIBN`. The file is 9 bytes longer than width times height.

## Versions and variants

| Extension | Holds |
|---|---|
| `.imm` | the pixels |
| `.pam` | the colours |
| `.blk` | rectangles in the picture |

## What opens it

| Program | What it does |
|---|---|
| [FuryUtils](https://github.com/david-c14/FuryUtils) (open source; Windows and Linux) | turns `.imm` with `.pam` into BMP, and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Nothing from the maker was found. The first two pages and the source code are by the same person:

- [ModdingWiki: IMM Format](https://moddingwiki.shikadi.net/wiki/IMM_Format_(Fury_of_the_Furries))
- [FuryUtils: `Imm.cpp`](https://github.com/david-c14/FuryUtils/blob/ddff9bbba67c078f87b35f009513859a912a0cf0/src/Imm.cpp)
- [ModdingWiki: BLK Format](https://moddingwiki.shikadi.net/wiki/BLK_Format_(Fury_of_the_Furries))

## Samples

FuryUtils has small test files of its own, made from BMP pictures: [testassets](https://github.com/david-c14/FuryUtils/tree/ddff9bbba67c078f87b35f009513859a912a0cf0/testassets).

## Original software

- [Fury of the Furries](https://archive.org/details/msdos_Fury_of_the_Furries_1993): 1993, for DOS, `Fury_of_the_Furries_1993.zip` (2,712,630 bytes)

The folder `Furyofth` has `INTRO.EXE` with `INTRO.DAT` (1,351,205 bytes) and `LANG.EXE` with `LANG.DAT` (27,405 bytes). The pictures have no files of their own there; that these two data files hold them is likely, but not proven.

## Related formats

None known.

## Technical specification

Numbers are 2 bytes, low byte first.

**`.imm`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `LIBN` |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 1 | always `20`; what it means is not known |
| 9 | width x height | pixels, a byte each, rows from the top |

**`.pam`:** 768 bytes, red, green and blue for 256 colours, 0 to 63 each. There is no header.

**`.blk`:** the number of rectangles, then left, top, right and bottom for each. Right and bottom are the last column and row that belong to it.

## Open questions and notes

None recorded yet.

## Sources

- [ModdingWiki: Fury of the Furries](https://moddingwiki.shikadi.net/wiki/Fury_of_the_Furries) (year and maker)
- [ModdingWiki: IMM Format](https://moddingwiki.shikadi.net/wiki/IMM_Format_(Fury_of_the_Furries))
- [FuryUtils: `Imm.cpp`](https://github.com/david-c14/FuryUtils/blob/ddff9bbba67c078f87b35f009513859a912a0cf0/src/Imm.cpp)
- [ModdingWiki: BLK Format](https://moddingwiki.shikadi.net/wiki/BLK_Format_(Fury_of_the_Furries))

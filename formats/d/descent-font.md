---
id: descent-font
name: "Descent font (FNT)"
also_known_as: ["Parallax font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Parallax Software"]
first_released: "<=1995"
date_basis: "sourced limit: the game came out in March 1995, [Wikipedia](https://en.wikipedia.org/wiki/Descent_%28video_game%29)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Descent font (FNT)

The fonts of the game Descent. A font has either one colour, which the program chooses, or its own palette with 256 colours.

## How to recognise it

The file starts with `PSFN`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [DXX-Rebirth](https://github.com/dxx-rebirth/dxx-rebirth) | the game's own source, carried on by others |
| [LibDescent](https://github.com/InsanityBringer/LibDescent) | library for the files of the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- DXX-Rebirth, [`font.cpp`](https://github.com/dxx-rebirth/dxx-rebirth/blob/5bdea2b5a41e71a9e5315ed559f1b2021e1c0a98/common/2d/font.cpp)
- LibDescent, [`Font.cs`](https://github.com/InsanityBringer/LibDescent/blob/dedb461a467bb136beb8b698ba75b73b2cb7b273/Data/Font.cs)

## Samples

None recorded yet.

## Original software

- [Descent](https://archive.org/details/descent_202209), for DOS, with `DESCENT.HOG`, the archive of the game
- [Descent: Anniversary Edition](https://archive.org/details/descentanniversaryeditionusa), March 1996, for DOS
- [Descent: Destination Saturn 1.0](https://archive.org/details/DESTSAT), 1995, for DOS, sold with 3D glasses
- [Descent for the Mac](https://archive.org/details/Descent_Parallax_MacPLay_CD-MCR-118-0_1995), MacPlay, 1995, for Classic Mac OS
- [Descent at Steam](https://store.steampowered.com/app/273570/Descent/), for sale

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PSFN` |
| 4 | 4 | size of all that follows, without the palette |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | flags: 1 colours, 2 letters have their own widths, 4 kerning |
| 14 | 2 | baseline, counted from the top |
| 16 | 1 | first character |
| 17 | 1 | last character |
| 18 | 2 | bytes per row, not used |
| 20 | 4 | place of the pixels |
| 24 | 4 | not used |
| 28 | 4 | place of the widths |
| 32 | 4 | place of the kerning |
| 36 | | pixels and tables |

The places count from byte 8, so 28 stands for byte 36.

**Widths.** 2 bytes for each character. Without flag 2, all have the width from the header, there is no table, and the game takes the pixels from byte 36 on.

**Pixels.** The characters follow each other, with the top row first. With colours, a pixel has one byte, and 255 is transparent. Without, it has one bit: each row starts at a new byte, the highest bit is the left pixel, and 1 is ink.

**Kerning.** Entries of 3 bytes: first character, second character, and the step to use between them **instead** of the width. Characters are counted from the first one of the font. `FF` ends the list.

**Palette.** Only with colours: 256 × 3 bytes, red, green and blue, at the end of the file.

A character that is not in the font takes the space of half the width in the header if the letters have their own widths, else the whole width.

## Open questions and notes

- LibDescent looks up the kerning with the character's own code, not with its number in the font.

## Sources

- Date: the game came out in March 1995, [Wikipedia](https://en.wikipedia.org/wiki/Descent_%28video_game%29)
- DXX-Rebirth, [`font.cpp`](https://github.com/dxx-rebirth/dxx-rebirth/blob/5bdea2b5a41e71a9e5315ed559f1b2021e1c0a98/common/2d/font.cpp), with the copyright line of Parallax
- LibDescent, [`Font.cs`](https://github.com/InsanityBringer/LibDescent/blob/dedb461a467bb136beb8b698ba75b73b2cb7b273/Data/Font.cs) (field at 18, values of the flags)

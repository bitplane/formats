---
id: cryo-font
name: "Cryo font (CRF)"
also_known_as: ["CRYOFONT", "Cryo Omni3D font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["crf", "cri"]
mime_types: []
platforms: ["Windows"]
developers: ["Cryo Interactive"]
first_released: "<=1996"
date_basis: "sourced limit: the dates of the fonts on the discs of Versailles 1685"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Cryo font (CRF)

A font from adventure games by Cryo Interactive with their Omni3D engine, such as Versailles 1685 (1997). The usual kind has 223 letters in one file. A second kind for Chinese has many more, and a second file that says where each is.

## How to recognise it

The file starts with `CRYOFONT`.

## Versions and variants

| Kind | Pixels | Where the letters are |
|---|---|---|
| usual | 1 byte each | one after another |
| Chinese (Big5) | 1 bit each | places in a second file |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays Versailles 1685 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`cryofont.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cryomni3d/fonts/cryofont.cpp) and [`cryoextfont.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cryomni3d/fonts/cryoextfont.cpp)

## Samples

- [Versailles 1685](https://archive.org/details/Versailles_1685_CRYO_1996): `DATAS_V/FONTS/ARIAL11.CRF`, `FRUITL9.CRF` to `FRUITL18.CRF`, `GARAMB18.CRF` and `GENEVA9.CRF` of 4 November 1996, on both discs (not opened)

## Original software

- [Versailles 1685](https://archive.org/details/Versailles_1685_CRYO_1996), Cryo, two CDs with files of November 1996
- [Versailles 1685, Chinese edition](https://archive.org/details/versaill-cht), 1997, two CDs

None of them was opened for this page.

## Related formats

- [Cryo Omni3D sprites (SPR)](../c/cryo-omni3d-spr.md): sprites of the same games
- [Cryo HLZ](../c/cryo-hlz.md): pictures of the same games

## Technical specification

Numbers have the **high** byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `CRYOFONT` |
| 8 | 6 | three unknown numbers |
| 14 | 2 | height, with sign |
| 16 | 32 | comment |
| 48 | | the letters |

A letter has a header of 10 bytes: height, width, x offset (with sign), y offset (with sign), and how far to move on. Note that the height comes before the width. Then come the pixels, by rows from the top.

**Usual kind:** 223 letters for the characters 0x20 to 0xFE, one after another. A pixel is a byte; anything but 0 is drawn, in one colour.

**Chinese kind:** a pixel is a bit, highest first, and each row is filled up to a whole byte. The second file has the same name, with the last letter changed to `I`. It has only places in the first file, 4 bytes each. The number of a letter is:

- for characters 0x20 to 0x7F: character − 0x20
- for two bytes h and l of Big5: 0xC0 × (h − 0x80) + (l − 0x40) + 0x60

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- ScummVM draws the usual kind at y + y offset + height − 2, and the Chinese kind without the − 2.

## Sources

- Date: the list of files of [Versailles 1685](https://archive.org/details/Versailles_1685_CRYO_1996); year of the game (1997): <https://en.wikipedia.org/wiki/Versailles_1685>
- [`cryofont.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cryomni3d/fonts/cryofont.cpp)
- [`cryoextfont.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cryomni3d/fonts/cryoextfont.cpp)

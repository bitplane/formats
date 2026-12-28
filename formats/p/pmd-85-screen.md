---
id: pmd-85-screen
name: "PMD 85 screen"
also_known_as: ["ColorACE picture"]
kinds: ["raster"]
extensions: ["bin", "85a", "85b", "85c", "85d", "85e", "85f", "85h"]
mime_types: []
platforms: ["PMD 85"]
developers: []
first_released: "1985"
date_basis: "sourced limit: the year the computer came out"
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

# PMD 85 screen

A copy of the screen memory of the PMD 85, a Czechoslovak home computer of 1985. The screen is 288 by 256 pixels.

## How to recognise it

There is no signature. The file is exactly 16,384 bytes long, and bytes 48 to 63 of every 64 are not part of the picture.

## Versions and variants

- **ColorACE**: two rows share their colour bits, which gives seven colours and black. ColorACE is an extension of the computer's video output.
- **RGB**: each byte chooses one of four colours for itself.
- **Black and white**: the colour bits only change the brightness, or are not used.

The file doesn't say which of the three is meant.

DaDither, a converter for Windows, lists seven endings for this computer: `.85a` to `.85f`, and `.85h`. Its author has not published what tells them apart.

## What opens it

| Program | What it does |
|---|---|
| [ColorACE Editor](https://pmd85.borik.net/colorace/) | picture editor in the web browser; reads and writes the 16,384-byte file (`screen.bin`) |
| [DaDither](https://www.dadither.com/) | converts pictures for this computer, Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pixelator.ts](https://github.com/mborik/ColorAceEditor/blob/fd7bbc6ef9ffdda00818d53ee544d8efe6d16eb5/src/editor/Pixelator.ts), the editor's code that reads and writes the screen
- [FileOps.ts](https://github.com/mborik/ColorAceEditor/blob/fd7bbc6ef9ffdda00818d53ee544d8efe6d16eb5/src/editor/FileOps.ts), its code for opening and saving files
- [pmd85.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/tesla/pmd85.cpp), the emulator MAME: function `screen_update`
- [Wikipedia: PMD 85](https://en.wikipedia.org/wiki/PMD_85), the computer

## Samples

None recorded yet.

## Original software

No single program: a screen is a copy of the memory. Programs for the computer:

- [PMD 85 Infoserver, downloads](https://pmd85.borik.net/wiki/Download): a package of drawing programs ("Grafické programy", 2 March 2008) by Petr Tůma, Karel Šuhajda, S. Kneifl, Vlastimil Veselý and Milan Smolík, and QuidoScr 1.1, a tool that packs pictures of the PMD 85
- [TOSEC: Tesla PMD 85](https://archive.org/details/Tesla_PMD_85_TOSEC_2012_04_23), 2012, a collection of programs for the computer

## Related formats

- [Electronika BK screen](../e/electronika-bk-screen.md), the same kind of file for a Soviet computer

## Technical specification

The file is the memory from `C000` to `FFFF` (hexadecimal). It holds 256 rows of 64 bytes, top row first. The first 48 bytes of a row are the picture, the other 16 belong to the system.

| Bits | Use |
|---|---|
| 0 to 5 | six pixels, bit 0 is the leftmost |
| 6 and 7 | colour bits for these six pixels |

A pixel bit of 0 is black.

**ColorACE.** Rows go in pairs: 0 and 1, 2 and 3, and so on. For the same column, take the colour bits *a* and *b* of the two rows. The colour number is `a or b`, plus 4 if `a and b` is 0. It is valid for both rows.

| Number | Colour |
|---|---|
| 1 | red |
| 2 | blue |
| 3 | magenta |
| 4 | green |
| 5 | yellow |
| 6 | cyan |
| 7 | white |

**RGB.** Colour bits 0 mean green, 1 red, 2 blue and 3 magenta.

MAME shows the plain computer with a single-colour monitor: bit 7 chooses between two brightnesses, and bit 6 is not used.

The editor can also save a part of the picture as a sprite (`sprite.bin`). That file has one byte for every six pixels of width, row after row, and no header.

## Open questions and notes

- The order of the pixels and rows is the same in ColorACE Editor and in MAME. The rules for the colours come from the editor alone.

## Sources

- Programs: [PMD 85 Infoserver, downloads](https://pmd85.borik.net/wiki/Download)
- Date: [Wikipedia: PMD 85](https://en.wikipedia.org/wiki/PMD_85)
- [Pixelator.ts](https://github.com/mborik/ColorAceEditor/blob/fd7bbc6ef9ffdda00818d53ee544d8efe6d16eb5/src/editor/Pixelator.ts)
- [FileOps.ts](https://github.com/mborik/ColorAceEditor/blob/fd7bbc6ef9ffdda00818d53ee544d8efe6d16eb5/src/editor/FileOps.ts)
- [pmd85.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/tesla/pmd85.cpp)

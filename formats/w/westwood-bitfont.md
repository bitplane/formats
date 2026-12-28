---
id: westwood-bitfont
name: "Westwood BitFont"
also_known_as: ["FoNt", "tNoF", "fonT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Windows"]
developers: ["Westwood Studios"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the games"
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

# Westwood BitFont

Bitmap fonts with one bit for each pixel from the games Nox and Command & Conquer: Red Alert 2 of 2000. The last variant has room for all characters with 16-bit numbers in Unicode.

## How to recognise it

The first four bytes tell the variants apart. Capital letters matter: `FoNt`, `tNoF` or `fonT`.

## Versions and variants

| First bytes | Used in | Characters |
|---|---|---|
| `FoNt` | Red Alert 2, only by the makers' map editor | one range |
| `tNoF` | Nox | one range |
| `fonT` | Red Alert 2, the file `game.fnt` | table for 65,536 |

## What opens it

| Program | What it does |
|---|---|
| [Westwood Font Editor](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileWsBf.cs) (Windows) | opens, saves and converts all variants |
| OS Font Editor (Windows) | opens and writes `fonT`, and can fill it from TrueType fonts, says ModdingWiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [Westwood BitFont Format](https://moddingwiki.shikadi.net/wiki/Westwood_BitFont_Format) and [Westwood Unicode BitFont Format](https://moddingwiki.shikadi.net/wiki/Westwood_Unicode_BitFont_Format)
- Westwood Font Editor: [`FontFileWsBf.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileWsBf.cs) and [`FontFileWsBfUni.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileWsBfUni.cs), the readers

## Samples

None recorded yet.

## Original software

- [Nox, demo](https://archive.org/details/NoxDemo), Westwood Studios, 2000, Windows, installer
- [Nox](https://archive.org/details/Nox_Europe), 2000, Windows, images of the two discs
- [Command & Conquer: Red Alert 2](https://archive.org/details/CC_Red_Alert_2_Europe_201708), 2000, Windows, images of the two discs

## Related formats

[Westwood font](../w/westwood-font.md) is the format of Westwood's other games.

## Technical specification

Numbers have the low byte first, and 4 bytes unless something else is said.

| Meaning | `FoNt` | `tNoF` | `fonT` |
|---|---|---|---|
| always 1 | | 0x04 | |
| probably a default width | 0x04 | 0x08 | 0x04 |
| bytes in a row, B | 0x08 | 0x0C | 0x08 |
| stored rows, H | 0x0C | 0x10 | 0x0C |
| height of the font, may be more than H | 0x10 | | 0x10 |
| number of characters | | | 0x14 |
| always 1 | 0x14 | 0x14 | |
| size of a character, 1 + B × H | 0x18 | 0x18 | 0x18 |
| 0x24, 0x30, 0 | 0x1C to 0x27 | | |
| 0 | | 0x1C | |
| first character | 0x28 | 0x20, 2 bytes | |
| last character | 0x2C | 0x22, 2 bytes | |
| table | | | 0x1C, 65,536 numbers of 2 bytes |
| characters start at | 0x30 | 0x24 | 0x2001C |

A character has one byte for its width, then B × H bytes of pixels. The highest bit is on the left, and the top row comes first. All characters have the same size in the file, whatever their width. If the font is higher than H, the missing rows are empty and at the bottom.

In `fonT` the table gives for each Unicode number the picture to use, plus 1. 0 means that there is none. Several numbers can share a picture.

## Open questions and notes

- In `game.fnt` the characters 0x80 to 0x9F are those of Windows-1252, not those of Unicode.
- In `fonT` the default width is for the wide space 0x3000 in the Japanese version of the game, says ModdingWiki.

## Sources

- Date: Wikipedia, [Nox](https://en.wikipedia.org/wiki/Nox_(video_game)) and [Red Alert 2](https://en.wikipedia.org/wiki/Command_%26_Conquer:_Red_Alert_2): both games came out in 2000. The format is at least as old
- [Westwood BitFont Format](https://moddingwiki.shikadi.net/wiki/Westwood_BitFont_Format)
- [Westwood Unicode BitFont Format](https://moddingwiki.shikadi.net/wiki/Westwood_Unicode_BitFont_Format)
- [`FontFileWsBf.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileWsBf.cs)
- [`FontFileWsBfUni.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileWsBfUni.cs)

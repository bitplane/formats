---
id: kings-of-the-beach-font
name: "Kings of the Beach font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Electronic Arts"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the game"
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

# Kings of the Beach font

The bitmap font of the volleyball game Kings of the Beach, with one bit for each pixel. It isn't a file of the game but a part of its programs `VBCGA` and `VBEGA`, which are packed with EXEPACK. The Westwood Font Editor works with a font that was cut out, and gives it the ending `.fnt`.

## How to recognise it

There is no signature. The font has exactly 637 bytes, and none of the first 91 is above 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Westwood Font Editor](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileKotB.cs) (Windows) | opens, saves and converts the font |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki, Kings of the Beach Font](https://moddingwiki.shikadi.net/wiki/Kings_of_the_Beach_Font): the format, with an example
- [Westwood Font Editor, `FontFileKotB.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileKotB.cs): the reader

## Samples

- The game [Kings of the Beach](https://archive.org/details/msdos_Kings_of_the_Beach_1988) has the programs with the font in the folder `Kingsoft` of its ZIP file: `VBCGA` and `VBEGA`

## Original software

- [Kings of the Beach](https://archive.org/details/msdos_Kings_of_the_Beach_1988) (Electronic Arts, 1988, DOS)
- [Kings of the Beach, disk images](https://archive.org/details/000495-KingsOfTheBeach) (1988, DOS), and [a second set](https://archive.org/details/003362-KingsOfTheBeach)

None of them was opened for this page.

## Related formats

[Centurion: Defender of Rome font](../c/centurion-font.md) is built in a similar way.

## Technical specification

There is no header. There are always 91 characters, from 0 to the capital Z (90). Small letters are missing.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 91 | width of each character in pixels, up to 8 |
| 0x5B | 546 | the characters, 6 bytes each |

A character has 6 rows of one byte, the top row first. The highest bit is on the left. The space between letters is part of their width.

The A is at 0x1E1: `60 90 F0 90 90 00`, with the width 5.

## Open questions and notes

- ModdingWiki says that the widths of `=` and `-` seem to be one pixel too small in the game's font.

## Sources

- Date: [Wikipedia, Kings of the Beach](https://en.wikipedia.org/wiki/Kings_of_the_Beach): the game came out in 1988. The format is at least as old
- [ModdingWiki, Kings of the Beach Font](https://moddingwiki.shikadi.net/wiki/Kings_of_the_Beach_Font)
- [Westwood Font Editor, `FontFileKotB.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileKotB.cs)

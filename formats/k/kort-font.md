---
id: kort-font
name: "King Arthur's K.O.R.T. font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1993"
date_basis: "sourced limit: the date of the file `KORT.FNT` in the shareware package, 30 September 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# King Arthur's K.O.R.T. font

The bitmap font of the game King Arthur's K.O.R.T. (Knights of the Round Table), with one bit for each pixel and a width for each letter.

## How to recognise it

There is no signature. The length less 2 can be divided by 96.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Westwood Font Editor](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileKort.cs) (Windows) | opens, saves and converts the font |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki, KORT Font](https://moddingwiki.shikadi.net/wiki/KORT_Font): the format
- [Westwood Font Editor, `FontFileKort.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileKort.cs): the reader

## Samples

- `KORT.FNT` (2,306 bytes, 30 September 1993) in `kort.zip` of the first item below

## Original software

- [King Arthur's K.O.R.T.](https://archive.org/details/KingArthursKORT_1020), DOS, shareware, MVP Software
- [King Arthur's K.O.R.T. Deluxe](https://archive.org/details/msdos_King_Arthurs_KORT_1994), DOS, 1994, runs in the browser
- [King Arthur's K.O.R.T.](https://archive.org/details/cdrinc_King_Arthurs_Kort_ESX_Interactive), image of a disc by ESX Interactive

None of them was opened for this page.

## Related formats

[Centurion: Defender of Rome font](../c/centurion-font.md) is a similar font without a header.

## Technical specification

There are always 96 characters, starting with the space (32).

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | bytes kept for a row, B |
| 0x01 | 1 | height in rows, H |
| 0x02 | 96 | width of each character in pixels, up to 8 × B |
| 0x62 | 96 | place of each character, counted **from the bottom**. H is the normal place, a smaller number moves the character down |
| 0xC2 | 96 × B × H | the characters |

Each character has room for B × H bytes, but its rows are only as long as its own width needs: (width + 7) / 8 bytes, rounded down. So with B = 2 a character 8 or less wide uses the first half of its room, and the rest is empty.

The highest bit is on the left, and the top row comes first.

## Open questions and notes

None recorded yet.

## Sources

- Date: [the shareware package at archive.org](https://archive.org/details/KingArthursKORT_1020)
- [ModdingWiki, KORT Font](https://moddingwiki.shikadi.net/wiki/KORT_Font)
- [Westwood Font Editor, `FontFileKort.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileKort.cs)

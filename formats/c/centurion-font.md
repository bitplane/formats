---
id: centurion-font
name: "Centurion: Defender of Rome font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Bits of Magic"]
first_released: "<=1990"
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

# Centurion: Defender of Rome font

The bitmap font of the strategy game Centurion: Defender of Rome, with one bit for each pixel. The game keeps its two fonts inside the file `OVL0.OVL`. The Westwood Font Editor works with a font that was cut out of it, and gives it the ending `.fnt`.

## How to recognise it

There is no signature. The length less 192 can be divided by 96, and none of the first 96 bytes is above 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Westwood Font Editor](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileCent.cs) (Windows) | opens, saves and converts the font |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki, Centurion Font](https://moddingwiki.shikadi.net/wiki/Centurion_Font): the format, and where the fonts are in the game
- [Westwood Font Editor, `FontFileCent.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileCent.cs): the reader

## Samples

- [Centurion: Defender of Rome](https://archive.org/details/centurion-defender-of-rome): `OVL0.OVL` of 25 May 1990, 96,272 bytes (not opened)

## Original software

- [Centurion: Defender of Rome](https://archive.org/details/centurion-defender-of-rome), 1990, for DOS
- [Centurion: Defender of Rome, disks](https://archive.org/details/CDOR-DOS), Electronic Arts, 1990, disks for VGA and for EGA and Tandy, with the manual

None of them was opened for this page.

## Related formats

[Kings of the Beach font](../k/kings-of-the-beach-font.md) and [King Arthur's K.O.R.T. font](../k/kort-font.md) are similar small fonts of other games.

## Technical specification

There is no header, and there are always 96 characters, starting with the space (32).

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 96 | width of each character in pixels, up to 8 |
| 0x60 | 96 | for each character, how many rows it is moved down |
| 0xC0 | 96 × height | the characters |

The height isn't stored. It is (length − 192) / 96.

A row of a character is one byte. The highest bit is on the left, and the top row comes first. The game leaves one pixel free between characters.

In the game the font with 6 rows has 768 bytes and is at 0x154B4. The one with 8 rows has 960 bytes and is at 0x1509C.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Centurion: Defender of Rome](https://en.wikipedia.org/wiki/Centurion:_Defender_of_Rome): the game came out in 1990. The format is at least as old
- [ModdingWiki, Centurion Font](https://moddingwiki.shikadi.net/wiki/Centurion_Font)
- [Westwood Font Editor, `FontFileCent.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileCent.cs)

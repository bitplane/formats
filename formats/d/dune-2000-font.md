---
id: dune-2000-font
name: "Dune 2000 font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Intelligent Games"]
first_released: "<=1998"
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

# Dune 2000 font

The font format of the strategy game Dune 2000, with 256 colours and a size for each character. Intelligent Games made the game for Westwood Studios. The format has nothing in common with Westwood's own fonts.

## How to recognise it

There is no signature. The first byte is 1, the third is normally 21 (hexadecimal), and the bytes 5 to 7 are 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Westwood Font Editor](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileD2K.cs) (Windows) | opens, saves and converts the font |
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) (Windows) | makes font sheets, says ModdingWiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki, Dune 2000 Font](https://moddingwiki.shikadi.net/wiki/Dune_2000_Font): the format, from research by Roman "Siberian GRemlin" Lotchenov
- [Westwood Font Editor, `FontFileD2K.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileD2K.cs): the reader

## Samples

- [Installed copy of Dune 2000](https://archive.org/details/dune-2000-europe) with files by others added: `Dune 2000/Data/FONT.FNT` and `FONTCOL.FNT`, fonts by their names (not opened)

## Original software

- [Dune 2000](https://archive.org/details/dune-2000.iso), the CD-ROM of August 1998, for Windows
- [Dune 2000](https://archive.org/details/rootifera-dune-2000-1998), another CD-ROM of 1998
- [Dune 2000, German edition](https://archive.org/details/dune-2000-windows-german), 1998
- [Dune 2000, Italian edition](https://archive.org/details/dune-2000_20240131), 1998

## Related formats

[Westwood font](../w/westwood-font.md) and [Westwood BitFont](../w/westwood-bitfont.md) are the fonts of Westwood's own games.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x000 | 1 | 1 |
| 0x001 | 1 | width of the space |
| 0x002 | 1 | first character, 0x21 |
| 0x003 | 1 | pixels between characters |
| 0x004 | 1 | height of the font |
| 0x005 | 3 | 0 |
| 0x008 | 1,024 | 256 leftover addresses in memory, without a use |
| 0x408 | | 256 characters, one after the other |

A character has its width and its height with 4 bytes each, then width × height pixels with one byte each.

The characters start with the one named at offset 2. After 255 they go on with 0, and the last one is the space (32). Its entry is empty, 0 × 0, as its width is in the header.

The numbers of the characters don't follow a known text encoding. The game looks up each byte of a text in the file `FONT.BIN`, whose 256 bytes give the number to use in the font. The texts are in Windows-1252.

## Open questions and notes

- An older analysis said that the first byte must be 0. ModdingWiki and the reader say that it is 1.

## Sources

- Date: [Wikipedia, Dune 2000](https://en.wikipedia.org/wiki/Dune_2000): the game came out in 1998. The format is at least as old
- [ModdingWiki, Dune 2000 Font](https://moddingwiki.shikadi.net/wiki/Dune_2000_Font)
- [Westwood Font Editor, `FontFileD2K.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileD2K.cs)

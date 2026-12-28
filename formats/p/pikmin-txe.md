---
id: pikmin-txe
name: "TXE texture (Pikmin)"
also_known_as: []
kinds: ["texture"]
extensions: ["txe"]
mime_types: []
platforms: ["GameCube"]
developers: ["Nintendo"]
first_released: "<=2001"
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

# TXE texture (Pikmin)

A small texture file of the first Pikmin game: a header of 32 bytes and the pixels as the GameCube's graphics chip reads them.

## How to recognise it

There is no signature. The ending is the only sign, with sizes up to 1024 and a format number up to 7.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | shows, exports and replaces the texture |
| [DolphinTextureExtraction](https://github.com/Venomalia/DolphinTextureExtraction-tool) (Windows) | takes out the texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Switch Toolbox, [`TXE.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Pikmin1/TXE.cs)
- DolphinTextureExtraction, [`TXE.cs`](https://github.com/Venomalia/DolphinTextureExtraction-tool/blob/2b9619ced977277ad0be11dae7a1e13c031df822/lib/AuroraLip/Texture/Formats/TXE.cs): knows two kinds of the file

## Samples

None recorded yet.

## Original software

- [Pikmin](https://archive.org/details/pikmin-usa) (Nintendo, GameCube): the American disc
- [Pikmin for Windows](https://archive.org/details/pikmin-windows-exe.-7z): a Windows version with developer tools that was left on the disc by mistake, by the item's description

## Related formats

- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): the same kinds of pixels

## Technical specification

The high byte comes first. The pixels begin at 0x20 in both kinds.

| Offset | Size | Old kind | New kind |
|---|---|---|---|
| 0x00 | 2 | width | width |
| 0x02 | 2 | height | height |
| 0x04 | 2 | 2 | 0 |
| 0x06 | 2 | format | format |
| 0x08 | 4 | size of the pixels, or 0 | limit for the mipmaps, in floating point |
| 0x0C | 16 | unused | unused |
| 0x1C | 4 | unused | size of the pixels |

| Format | Old kind | New kind |
|---|---|---|
| 0 | RGB5A3 | RGB565 |
| 1 | CMPR | CMPR |
| 2 | RGB565 | RGB5A3 |
| 3, 4 | grey of 4 and 8 bits | the same |
| 5, 6 | grey and alpha of 4 and 8 bits each | the same |
| 7 | red, green, blue, alpha of 8 bits each | the same |

If the size is 0, the pixels go up to the end of the file. The pixels are in the usual blocks of the GameCube, and mipmaps follow the full picture.

## Open questions and notes

- Switch Toolbox knows only the old kind.
- A third description, for [Kaitai](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/games/pikmin_txe.ksy), has the format at 0x04 and an unknown number at 0x06, the other way round from the two programs.

## Sources

- Date: <https://en.wikipedia.org/wiki/Pikmin_(video_game)>
- [`TXE.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Pikmin1/TXE.cs)
- [`TXE.cs`](https://github.com/Venomalia/DolphinTextureExtraction-tool/blob/2b9619ced977277ad0be11dae7a1e13c031df822/lib/AuroraLip/Texture/Formats/TXE.cs)

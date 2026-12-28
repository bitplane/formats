---
id: game-com-icon
name: "game.com cartridge icon"
also_known_as: ["Tiger game.com ROM icon"]
kinds: ["raster", "icon or cursor"]
extensions: ["bin", "tgc"]
mime_types: []
platforms: ["game.com"]
developers: ["Tiger Electronics"]
first_released: ">=1997"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation", "original software"]
---

# game.com cartridge icon

The icon of a cartridge for Tiger's hand-held console game.com. It is a part of the game's ROM: the header names a place in one of the ROM's large picture pages.

## How to recognise it

The nine characters `TigerDMGC` at 05h of the header. The header starts at 0 or at 40000h of the ROM file.

## Versions and variants

The icon is stored plainly or packed; a bit in the header tells which.

## What opens it

| Program | What it does |
|---|---|
| [ROM Properties Page shell extension](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Handheld/GameCom.cpp) | shows the icon of a ROM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ROM Properties: gcom_structs.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Handheld/gcom_structs.h): the header
- [ROM Properties: GameCom.cpp](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Handheld/GameCom.cpp): how the icon is read and unpacked

## Samples

- [Hopman, homebrew game by Inufuto](https://archive.org/details/hopman_tgc): 3 November 2024, a whole cartridge, `hopman.bin` (262,144 bytes). That its header names an icon was not checked
- [Cracky, by the same author](https://archive.org/details/cracky_tgc): 2024

## Original software

No program of Tiger for making the cartridges is known here. The games above were made by a private author.

## Related formats

- [Game Boy tile data (2bpp)](../g/game-boy-tile-data.md): graphics of another hand-held console

## Technical specification

Numbers have the low byte first. The header has 32 bytes; the ones that matter for the icon:

| Offset | Size | Content |
|---|---|---|
| 04h | 1 | bit 1: there is an icon; bit 3: it is packed |
| 05h | 9 | `TigerDMGC` |
| 0Eh | 1 | number of the bank |
| 0Fh | 1 | column of the icon in the bank |
| 10h | 1 | row of the icon in the bank |
| 11h | 9 | title of the game |
| 1Ah | 2 | number of the game |

The ROM is divided into banks of 16,384 bytes, and each is a picture of 256 by 256 pixels with 2 bits per pixel. It is stored column by column, from the left: 64 bytes for a column, four pixels in a byte from top to bottom, the highest bits first. The values 0 to 3 go from white to black. The icon has 64 by 64 pixels.

- **Plain:** the icon starts at bank × 4000h + column × 64 + row ÷ 4, and the next column is 64 bytes further.
- **Packed:** the data starts at bank × 2000h + column × 256 + row. If the result is 6000h or more, 6000h is taken off. It unpacks to 1,024 bytes, 16 for each column of the icon.

Packing: a byte below C0h stands for itself. C0h is followed by a count of two bytes and the byte to repeat. A byte from C1h to FFh has a count in its low six bits, followed by the byte to repeat. The counts are used as they are, with nothing added.

ROM files that lack a part of the chip need a correction of the bank number, which the reader makes from the size of the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Game.com>
- [ROM Properties: gcom_structs.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Handheld/gcom_structs.h)
- [ROM Properties: GameCom.cpp](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Handheld/GameCom.cpp)

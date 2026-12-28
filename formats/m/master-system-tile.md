---
id: master-system-tile
name: "Master System and Game Gear tile"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Sega Master System", "Sega Game Gear", "WonderSwan Color"]
developers: ["Sega"]
first_released: "<=1985"
date_basis: "sourced limit: the year the first of the consoles came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Master System and Game Gear tile

The way Sega's Master System and Game Gear keep small pieces of pictures, called tiles, with 16 colours. The WonderSwan Color uses the same layout as one of its two ways. Programs for making games save tiles in files as they are.

## How to recognise it

No signature. A file is only tiles, 32 bytes each, so its kind has to be known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SuperFamiconv](https://github.com/Optiroc/SuperFamiconv) | makes tiles, maps and palettes from pictures, in the modes `sms`, `gg` and `wsc` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Console Graphics Document](https://mrclick.zophar.net/TilEd/download/consolegfx.txt), chapter 11
- SuperFamiconv, [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs) and [`color.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/color.rs)
- Genesis Plus GX, [`vdp_render.c`](https://github.com/ekeeke/Genesis-Plus-GX/blob/6f6d34f43e4bb691588361f99f0733b78424c698/core/vdp_render.c): the colours

## Samples

None recorded yet.

## Original software

The maker's own kits for games were not found on archive.org on 28 December 2026. Later programs by others that edit such tiles:

- [Tile Layer Pro 1.1](https://archive.org/details/tlp11), Windows, 2001
- [Tile Molester](https://archive.org/details/tm_20230212), 2005

## Related formats

- [WonderSwan Color packed tile](../w/wonderswan-color-packed-tile.md): the other way of the WonderSwan Color
- [SNES tile graphics (4bpp / mode 7)](../s/snes-tile-graphics.md), [NES CHR](../n/nes-chr.md), [Game Boy tile data (2bpp)](../g/game-boy-tile-data.md): tiles of other consoles

## Technical specification

A tile is 8x8 pixels in 32 bytes. Each row has 4 bytes, the top row first. The first byte holds bit 0 of the 8 pixels, the second bit 1, the third bit 2 and the fourth bit 3. In every byte the highest bit is the pixel on the left.

The colours are not in the tiles. Where a palette is saved as the console has it:

| Console | Bytes for a colour | Bits, highest first |
|---|---|---|
| Master System | 1 | 2 unused, 2 blue, 2 green, 2 red |
| Game Gear | 2, low byte first | 4 unused, 4 blue, 4 green, 4 red |
| WonderSwan Color | 2, low byte first | 4 unused, 4 red, 4 green, 4 blue |

## Open questions and notes

- For the Game Gear, SuperFamiconv writes red in the highest bits, as for the WonderSwan Color. The emulator Genesis Plus GX has blue there, and the table follows it.

## Sources

- Date: <https://en.wikipedia.org/wiki/Master_System>
- [Console Graphics Document](https://mrclick.zophar.net/TilEd/download/consolegfx.txt)
- [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs)
- [`color.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/color.rs)
- [`vdp_render.c`](https://github.com/ekeeke/Genesis-Plus-GX/blob/6f6d34f43e4bb691588361f99f0733b78424c698/core/vdp_render.c)
- Developer: [Wikipedia: Master System](https://en.wikipedia.org/wiki/Master_System), the maker of the console

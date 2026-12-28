---
id: game-boy-advance-tile
name: "Game Boy Advance tile"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Game Boy Advance"]
developers: ["Nintendo"]
first_released: "<=2001"
date_basis: "sourced limit: the year the console came out"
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

# Game Boy Advance tile

The ways Nintendo's Game Boy Advance keeps small pieces of pictures, called tiles, with 16 or 256 colours. Backgrounds that the console can turn and scale ("affine") always use 256.

## How to recognise it

No signature. A file is only tiles, 32 or 64 bytes each, so its kind has to be known.

## Versions and variants

| Kind | Colours | Bytes for a tile | Bytes for a place in the map |
|---|---|---|---|
| normal | 16 | 32 | 2 |
| normal | 256 | 64 | 2 |
| affine | 256 | 64 | 1 |

## What opens it

| Program | What it does |
|---|---|
| [SuperFamiconv](https://github.com/Optiroc/SuperFamiconv) | makes tiles, maps and palettes from pictures, in the modes `gba` and `gba_affine` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GBATEK](https://problemkaputt.de/gbatek.htm), "LCD VRAM Character Data" and "LCD VRAM BG Screen Data Format"
- SuperFamiconv, [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs)

## Samples

None recorded yet.

## Original software

Nintendo's kits for makers of games, which hold the tools and examples:

- [Game Boy Advance SDK 2.0](https://archive.org/details/gba-sdk-v2.0_agb-cpu-ts2), July 2000
- [Game Boy Advance SDK 3.0](https://archive.org/details/game-boy-advance-sdk-v-3.0)
- [AGB devkit 1.0](https://archive.org/details/game-boy-advance-agb-devkit-1.0)
- [Samples and demos of SDK 3.0](https://archive.org/details/gbasdksampledemo), 2001, with source code

None of them was opened for this page.

## Related formats

- [Mega Drive tile](../m/mega-drive-tile.md): 16 colours with the two halves of a byte swapped
- [SNES tile graphics (4bpp / mode 7)](../s/snes-tile-graphics.md): Mode 7 has the same tiles of 64 bytes

## Technical specification

A tile is 8x8 pixels, the top row first.

- **16 colours:** 4 bytes for a row. A byte holds two pixels, and the one on the left is in the low 4 bits.
- **256 colours:** 8 bytes for a row, one for each pixel.

**Maps.** A normal map has 2 bytes for each place, low byte first: bits 0 to 9 are the number of the tile, bit 10 mirrors it across, bit 11 mirrors it up and down, and bits 12 to 15 choose the palette when there are 16 colours. An affine map has 1 byte, the number of the tile. It can't mirror tiles, and only 256 tiles can be used.

A colour in a palette has 2 bytes, low byte first. Red is in the lowest 5 bits, then 5 bits of green and 5 of blue.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Game_Boy_Advance>
- [`color.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/color.rs)
- [GBATEK](https://problemkaputt.de/gbatek.htm)
- [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs)

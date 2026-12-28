---
id: mega-drive-tile
name: "Mega Drive tile"
also_known_as: ["Genesis tile"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Sega Mega Drive"]
developers: ["Sega"]
first_released: "<=1988"
date_basis: "sourced limit: the year the console came out"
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

# Mega Drive tile

The way Sega's Mega Drive (called Genesis in North America) keeps small pieces of pictures, called tiles, with 16 colours. By the Console Graphics Document, the X68000 computer uses the same layout.

## How to recognise it

No signature. A file is only tiles, 32 bytes each, so its kind has to be known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SuperFamiconv](https://github.com/Optiroc/SuperFamiconv) | makes tiles, maps and palettes from pictures, in the mode `md`; see the note below |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Console Graphics Document](https://mrclick.zophar.net/TilEd/download/consolegfx.txt), chapter 12
- Genesis Plus GX, [`vdp_render.c`](https://github.com/ekeeke/Genesis-Plus-GX/blob/6f6d34f43e4bb691588361f99f0733b78424c698/core/vdp_render.c): an emulator
- SuperFamiconv, [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs) and [`color.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/color.rs)

## Samples

None recorded yet.

## Original software

The maker's own kits for games were not found on archive.org on 28 December 2026. Later programs by others that edit such tiles:

- [Tile Layer Pro 1.1](https://archive.org/details/tlp11), Windows, 2001
- [Tile Molester](https://archive.org/details/tm_20230212), 2005

## Related formats

- [Master System and Game Gear tile](../m/master-system-tile.md): the older consoles of the same maker
- [Game Boy Advance tile](../g/game-boy-advance-tile.md): the same but with the two halves of a byte swapped

## Technical specification

A tile is 8x8 pixels in 32 bytes, 4 bytes for a row, the top row first. A byte holds two pixels. The one on the left is in the high 4 bits.

A colour in a palette has 2 bytes, high byte first. From the highest bit: 4 unused, 3 blue, 1 unused, 3 green, 1 unused, 3 red, 1 unused.

## Open questions and notes

- SuperFamiconv puts the left pixel in the low 4 bits, as on the Game Boy Advance. The document and the emulator have it in the high ones, and this page follows them.
- The table in the Console Graphics Document has slips in its numbers of rows and pixels. The text above it gives the size.

## Sources

- Date: <https://en.wikipedia.org/wiki/Sega_Genesis>
- [Console Graphics Document](https://mrclick.zophar.net/TilEd/download/consolegfx.txt)
- [`vdp_render.c`](https://github.com/ekeeke/Genesis-Plus-GX/blob/6f6d34f43e4bb691588361f99f0733b78424c698/core/vdp_render.c)
- [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs)
- [`color.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/color.rs)
- Developer: [Wikipedia: Sega Genesis](https://en.wikipedia.org/wiki/Sega_Genesis), the maker of the console

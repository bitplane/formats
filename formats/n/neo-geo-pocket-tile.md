---
id: neo-geo-pocket-tile
name: "Neo Geo Pocket Color tile"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Neo Geo Pocket", "Neo Geo Pocket Color"]
developers: []
first_released: "<=1999"
date_basis: "sourced limit: the year the console with colours came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "original software"]
---

# Neo Geo Pocket Color tile

The way SNK's small game consoles Neo Geo Pocket and Neo Geo Pocket Color keep small pieces of pictures, called tiles, with 4 colours.

## How to recognise it

No signature. A file is only tiles, 16 bytes each, so its kind has to be known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SuperFamiconv](https://github.com/Optiroc/SuperFamiconv) | makes tiles, maps and palettes from pictures, in the modes `ngp` and `ngpc` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Console Graphics Document](https://mrclick.zophar.net/TilEd/download/consolegfx.txt), chapter 9
- SuperFamiconv, [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs) and [`color.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/color.rs)
- Beetle NeoPop, [`gfx.c`](https://github.com/libretro/beetle-ngp-libretro/blob/a50d5ac288a81f2104ddf43195a4efdd15c72227/mednafen/ngp/gfx.c): an emulator that reads the pixels in the same way

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Virtual Boy tile](../v/virtual-boy-tile.md): the same, mirrored

## Technical specification

A tile is 8x8 pixels in 16 bytes, 2 bytes for a row, the top row first. The two bytes are one number with the low byte first. Each pixel has 2 bits of it, and the pixel on the left has the highest two. So the first byte in the file holds the right half of the row.

On the Neo Geo Pocket Color, a colour in a palette has 2 bytes, low byte first: 4 unused bits, then 4 bits each of blue, green and red.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Neo_Geo_Pocket_Color>
- [Console Graphics Document](https://mrclick.zophar.net/TilEd/download/consolegfx.txt)
- [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs)
- [`color.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/color.rs)
- [`gfx.c`](https://github.com/libretro/beetle-ngp-libretro/blob/a50d5ac288a81f2104ddf43195a4efdd15c72227/mednafen/ngp/gfx.c)

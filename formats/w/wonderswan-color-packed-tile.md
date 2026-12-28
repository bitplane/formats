---
id: wonderswan-color-packed-tile
name: "WonderSwan Color packed tile"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["WonderSwan Color"]
developers: []
first_released: "<=2000"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# WonderSwan Color packed tile

One of the two ways the WonderSwan Color game console keeps small pieces of pictures (tiles) with 16 colours. In this one, the bits of a pixel are together.

## How to recognise it

No signature. A file is only tiles, 32 bytes each, so its kind has to be known.

## Versions and variants

| Kind | Bytes for a tile | Layout |
|---|---|---|
| 4 colours, also on the older WonderSwan | 16 | as in [Game Boy tile data (2bpp)](../g/game-boy-tile-data.md) |
| 16 colours, planes | 32 | as in [Master System and Game Gear tile](../m/master-system-tile.md) |
| 16 colours, packed | 32 | see below |

## What opens it

| Program | What it does |
|---|---|
| [SuperFamiconv](https://github.com/Optiroc/SuperFamiconv) | makes tiles, maps and palettes from pictures, in the mode `wsc_packed` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- SuperFamiconv, [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs)
- Beetle WonderSwan, [`tcache.c`](https://github.com/libretro/beetle-wswan-libretro/blob/4b01295838ea89e3f1355bbe4cb5cf98aa6108cd/mednafen/wswan/tcache.c): an emulator that reads the pixels in the same way

## Samples

None recorded yet.

## Original software

The tiles are data for the console, and no single program wrote them. Qute's WonderWitch was a kit with which owners of the console could write programs for it:

- [WonderWitch Magical CD-ROM 112](https://archive.org/details/magical-cdrom-112): 18 February 2001, disc image; it also has entries of a contest, with fonts and pictures
- [WonderWitch SDK, update](https://archive.org/details/wonderwitch-wwupdate-20020713): 13 July 2002, with the tool bmpsaver 2.03

Whether the kit writes this packed kind of tile was not checked.

None of them was opened for this page.

## Related formats

- [Master System and Game Gear tile](../m/master-system-tile.md): the layout with planes

## Technical specification

A tile is 8x8 pixels in 32 bytes, 4 bytes for a row, the top row first. A byte holds two pixels. The one on the left is in the high 4 bits.

A colour in a palette has 2 bytes, low byte first: 4 unused bits, then 4 bits each of red, green and blue.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/WonderSwan_Color>
- [`color.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/color.rs)
- [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs)
- [`tcache.c`](https://github.com/libretro/beetle-wswan-libretro/blob/4b01295838ea89e3f1355bbe4cb5cf98aa6108cd/mednafen/wswan/tcache.c)

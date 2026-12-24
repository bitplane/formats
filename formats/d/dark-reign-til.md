---
id: dark-reign-til
name: "TIL ground tiles (Dark Reign)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "texture"]
extensions: [".til"]
mime_types: []
platforms: ["Windows"]
developers: ["Auran"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# TIL ground tiles (Dark Reign)

The ground of the maps in the strategy game Dark Reign. A file has all tiles for one kind of landscape. They are 24×24 pixels.

## How to recognise it

The file starts with `TILE` and the bytes `40 02 00 00`. This number, 576, is the number of pixels in a tile.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Dark Reign mod for OpenRA](https://github.com/drogoganor/DarkReign) | newer version of the game on the OpenRA engine; reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`DrTilLoader.cs`](https://github.com/drogoganor/DarkReign/blob/98079a904746440433795fe7f21c4b35eb6b3959/OpenRA.Mods.Dr/SpriteLoaders/DrTilLoader.cs), the mod's reader
- [TrID's list](https://mark0.net/soft-trid-deflist-t.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the mod's reader. After the 8 bytes above come 24×24 blocks of one byte per pixel, row by row:

| Number of blocks | Contents |
|---|---|
| 8 × 16 | tiles: 16 kinds of ground in a first form, then in a second, up to 8. One byte stands before each tile |
| 64 | masks for water |
| 4 × 16 | shores. One byte stands before each. The first and the last of each 16 are empty |
| 256 | masks for the edges between two kinds of ground. Four bytes stand before every fourth one |
| 4 | masks for the map editor |

Tiles and shores are numbers into a palette in a `.PAL` file of the same name. Masks say how much of a tile is seen: the value × 4 is the alpha from 0 to 255.

## Open questions and notes

- The meaning of the single bytes and the four bytes is not known.
- The palette's values are small. The mod multiplies them by 4 to 6, depending on the set of tiles.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Dark_Reign:_The_Future_of_War)
- [`DrTilLoader.cs`](https://github.com/drogoganor/DarkReign/blob/98079a904746440433795fe7f21c4b35eb6b3959/OpenRA.Mods.Dr/SpriteLoaders/DrTilLoader.cs)
- [TrID's list](https://mark0.net/soft-trid-deflist-t.html)

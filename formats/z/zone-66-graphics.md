---
id: zone-66-graphics
name: "Zone 66 graphics"
also_known_as: ["Z66", "Zone 66 Tileset"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["z66"]
mime_types: []
platforms: ["DOS"]
developers: ["Renaissance"]
first_released: "<=1993"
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

# Zone 66 graphics

The pictures of Zone 66, a DOS game from 1993 in which you fly over enemy land. A file has many pictures of any size, with 256 colours and clear parts. The tiles of the maps are in simpler files.

## How to recognise it

No signature. The file starts with a 4-byte count and then as many 4-byte offsets, of which the first is 0.

## Versions and variants

| Kind | Content |
|---|---|
| pictures | any size, with runs of clear pixels |
| screens | an entry of exactly 64,000 bytes is a plain picture of 320 × 200 |
| map tiles | 32 × 32, plain, in a file without a header |

## What opens it

| Program | What it does |
|---|---|
| [Camoto (libgamegraphics)](https://github.com/Malvineous/libgamegraphics) | reads and writes all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Zone 66 Tileset Format](https://moddingwiki.shikadi.net/wiki/Zone_66_Tileset_Format), worked out by john_doe
- Camoto: [`tls-zone66.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-zone66.cpp), [`img-zone66_tile.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/img-zone66_tile.cpp) and [`tls-zone66-map.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-zone66-map.cpp)

## Samples

None recorded yet.

## Original software

Zone 66, published by Epic MegaGames. RGB Classic Games has a [page about it](https://www.classicdosgames.com/game/Zone_66.html).

## Related formats

None known.

## Technical specification

Numbers are little-endian. The file has a 4-byte count and then the offsets, 4 bytes each, counted from the end of this list. A picture has its width and height, 2 bytes each, and then codes:

| Code | Meaning |
|---|---|
| 1 to 252 | that many plain pixels follow |
| 253 | the next byte is a number of clear pixels |
| 254 | the next row starts |
| 255 | the picture ends |

The code 0 isn't used.

**Map tiles.** No header: 1,024 bytes for each tile, row by row.

**Palette.** `MPAL.Z66` or `TPAL.Z66`: 256 colours of three bytes, 0 to 63. Clear pixels have colour 0 in Camoto.

## Open questions and notes

- In some files, such as `MAINGRFX.Z66`, the codes go past the width of a row. A reader must cut the row there.

## Sources

- Date: [RGB Classic Games](https://www.classicdosgames.com/game/Zone_66.html)
- [ModdingWiki: Zone 66 Tileset Format](https://moddingwiki.shikadi.net/wiki/Zone_66_Tileset_Format)
- [`tls-zone66.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-zone66.cpp)
- [`img-zone66_tile.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/img-zone66_tile.cpp)
- [`tls-zone66-map.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-zone66-map.cpp)

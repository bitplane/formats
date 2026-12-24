---
id: heroes-2-bmp
name: "Heroes of Might and Magic II BMP cursor"
also_known_as: ["Heroes II BMP"]
kinds: ["icon or cursor", "game graphics, sprite or bitmap font"]
extensions: ["bmp"]
mime_types: []
platforms: ["MS-DOS", "Windows"]
developers: ["New World Computing"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Heroes of Might and Magic II BMP cursor

Black and white mouse cursors of the strategy game Heroes of Might and Magic II. They lie in the game's `.agg` archive beside the coloured cursors. In spite of the ending they aren't Windows bitmaps.

## How to recognise it

There is no signature. The file has exactly 6 + width × height bytes, with width and height from offsets 2 and 4. It doesn't start with `BM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| fheroes2 | the rebuilt game engine (C++); uses them for its black and white cursor |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fheroes2, `image_tool.cpp`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/engine/image_tool.cpp): the reader, `decodeBMPFile`
- [fheroes2, `game_assets.cpp`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/fheroes2/game/game_assets.cpp): which files it is used for

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Heroes of Might and Magic II ICN](../h/heroes-2-icn.md): the sprites of the same game, with the coloured cursors
- [Heroes of Might and Magic II TIL](../h/heroes-2-til.md): the ground pieces

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 1 | colour number that the reader takes as black |
| 1 | 1 | not known; the reader passes over it |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | … | pixels, one byte each, row by row from the top left |

A pixel of 1 is white (the reader draws it with colour 11 of the game's palette), 2 is black, and anything else is clear.

## Open questions and notes

- The files have names such as `ADVMBW01.BMP`, `SPELBW00.BMP` and `CMSEBW01.BMP`, one picture per cursor.

## Sources

- [Wikipedia, "Heroes of Might and Magic II"](https://en.wikipedia.org/wiki/Heroes_of_Might_and_Magic_II): maker and release date
- [fheroes2, `image_tool.cpp`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/engine/image_tool.cpp)
- [fheroes2, `game_assets.cpp`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/fheroes2/game/game_assets.cpp)
